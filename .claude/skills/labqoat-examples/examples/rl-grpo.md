# RL for language models: GRPO on one GPU

A small model learns to write Python functions that pass hidden tests. One
worker holds the model for the whole run: Unsloth's vLLM engine generates every
prompt's samples at once while TRL's `AsyncGRPOTrainer` trains a LoRA adapter on
the previous batch on the same GPU, and only the adapter moves between them.
The model writes code, so warm verifier sandboxes (`labqoat.rl.Verifiers`) run
it as each completion arrives; a trusted checker (a math answer) would run in
the reward function itself. Held-out tasks are evaluated on the same worker
before and after training, and adapters are saved to a volume so a relaunch
with the same `name` resumes.

On an A10G the defaults (Qwen3-0.6B with thinking) ran 400 steps in an hour:
33 episodes per second at 93% measured GPU utilization, about $0.01 per
thousand episodes, and the held-out pass rate rose from 0.34 to 0.76.

```sh
lab run app.py::train                                  # defaults: 200 steps
lab run app.py::train --steps 600 --name code          # longer; relaunching with the name resumes
lab run app.py::train --model-id Qwen/Qwen3-1.7B --revision 70d244cc86ccca08cf5af4e1e306ecf908b1ad5e --no-thinking
```

Adapting it:

- Pick tasks the starting model solves 20-80% of the time (the 1.7B model
  without thinking already solved 77% of these, and learned nothing).
- Generation length and batch size decide GPU use: short completions or small
  batches leave it idle. Watch `lab run machine` and the `GPUs underused`
  warning.
- Multi-turn episodes with tools (agents, environments): keep the same worker,
  run the episodes yourself against the in-process vLLM server and hand TRL one
  sample per turn through `AsyncGRPOTrainer(rollout_worker=...)`, as the
  rl-swarm reproduction did; this keeps vLLM awake between turns.

#### `app.py`

```python
"""GRPO on one GPU: generation (vLLM) and training (Unsloth + TRL) share it, verification runs beside them.

- One long-lived worker holds the model. Generating the next batch overlaps training on the current one
  (TRL's AsyncGRPOTrainer) and only the LoRA adapter moves between them, in memory.
- Each completion is checked as soon as it is produced, by warm verifier sandboxes (`labqoat.rl.Verifiers`):
  the model writes code, so the code runs in a sandbox, never in the trainer.
- Evaluations run on the same worker, before and after training, on held-out tasks.
- The adapter is saved to a volume every `save_steps` and a relaunch with the same `name` resumes from it.
"""

import json
import subprocess
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from pathlib import Path

from labqoat import Artifact, RunContext, Secret, compute
from labqoat.rl import VerifierClient, Verifiers

from tasks import code, tasks

VERIFIER_IMAGE = "python:3.12-slim"
app = compute.App("rl-grpo", image=compute.Image.rl())
state = compute.Volume("rl-grpo-state")
GPU_DOLLARS_PER_HOUR = 1.21  # g5.2xlarge, an A10G; read your run's cost with `lab run attempts list`
VERIFIER = b"""
import http.server, json, subprocess, sys
class Check(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    wbufsize = 65536
    def do_POST(self):
        task = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        try:
            ran = subprocess.run([sys.executable, "-c", task["code"] + "\\n" + task["tests"]], capture_output=True, timeout=5)
            passed = ran.returncode == 0
        except subprocess.TimeoutExpired:
            passed = False
        answer = json.dumps({"reward": 1.0 if passed else 0.0}).encode()
        self.send_response(200); self.send_header("Content-Length", str(len(answer))); self.end_headers()
        self.wfile.write(answer)
    def log_message(self, *args): pass
http.server.ThreadingHTTPServer(("0.0.0.0", 8000), Check).serve_forever()
"""


@dataclass(frozen=True)
class GrpoResult:
    adapter: Artifact
    pass_rate_before: float
    pass_rate_after: float
    episodes: int
    episodes_per_second: float
    gpu_utilization: float
    dollars_per_thousand_episodes: float


class CodeReward:
    """1.0 when the completion's code passes the task's hidden tests in a verifier sandbox; picklable."""

    __name__ = "code_reward"

    def __init__(self, verifiers: VerifierClient) -> None:
        self.verifiers = verifiers

    def __call__(self, prompts, completions, tests, **kwargs) -> list[float]:
        texts = [c[-1]["content"] if isinstance(c, list) else c for c in completions]
        with ThreadPoolExecutor(32) as pool:
            answers = pool.map(
                lambda pair: self.verifiers.check({"code": code(pair[0]), "tests": pair[1]}),
                zip(texts, tests, strict=True),
            )
            return [float(answer["reward"]) for answer in answers]


def gpu_sampler(samples: list[float], stop: threading.Event) -> None:
    while not stop.wait(5):
        out = subprocess.run(
            [
                "nvidia-smi",
                "--query-gpu=utilization.gpu",
                "--format=csv,noheader,nounits",
            ],
            capture_output=True,
            text=True,
            check=False,
        ).stdout.split()
        if out and out[0].isdigit():
            samples.append(float(out[0]))


def pass_rate(
    model,
    tokenizer,
    rows,
    verifiers: VerifierClient,
    adapter: Path | None,
    thinking: bool,
    length: int,
) -> float:
    """Greedy pass@1 on held-out tasks, generated in one vLLM call on this worker."""
    from vllm import SamplingParams

    prompts = [
        tokenizer.apply_chat_template(
            r["prompt"],
            tokenize=False,
            add_generation_prompt=True,
            enable_thinking=thinking,
        )
        for r in rows
    ]
    lora = None if adapter is None else model.load_lora(str(adapter))
    outputs = model.fast_generate(
        prompts,
        sampling_params=SamplingParams(temperature=0, max_tokens=length),
        lora_request=lora,
    )
    rewards = CodeReward(verifiers)(prompts, [o.outputs[0].text for o in outputs], [r["tests"] for r in rows])
    return sum(rewards) / len(rewards)


# The trainer keeps 2 cores and 18 GiB; the verifier sandboxes share the other 4 cores and 6 GiB.
VERIFIERS = compute.Sandboxes([VERIFIER_IMAGE], driver_cpu=2, driver_memory=18432)


@app.function(
    gpu="any",
    gpu_memory=22000,
    cpu=6,
    memory=24576,
    timeout=21600,
    queue_timeout=1800,
    sandboxes=VERIFIERS,
    volumes={"/state": state},
    secrets=[Secret.from_name("HF_TOKEN")],
)
def train(
    context: RunContext,
    name: str = "code",
    model_id: str = "Qwen/Qwen3-0.6B",
    revision: str = "c1899de289a04d12100db370d81485cdf75e47ca",
    steps: int = 200,
    batch: int = 256,
    generations: int = 16,
    length: int = 1024,
    verifiers: int = 4,
    save_steps: int = 50,
    thinking: bool = True,
) -> GrpoResult:
    import unsloth  # noqa: F401 -- patches TRL before it is imported
    from datasets import Dataset
    from transformers import TrainerCallback
    from trl.experimental.async_grpo import AsyncGRPOConfig, AsyncGRPOTrainer
    from unsloth import FastLanguageModel

    output = Path("/state") / name
    checkpoints = sorted(output.glob("checkpoint-*"), key=lambda p: int(p.name.split("-")[1]))
    model, tokenizer = FastLanguageModel.from_pretrained(
        model_id,
        revision=revision,
        max_seq_length=length + 256,
        load_in_4bit=False,
        fast_inference=True,
        max_lora_rank=32,
        gpu_memory_utilization=0.5,
    )
    model = FastLanguageModel.get_peft_model(
        model,
        r=32,
        lora_alpha=64,
        use_gradient_checkpointing="unsloth",
        target_modules=[
            "q_proj",
            "k_proj",
            "v_proj",
            "o_proj",
            "gate_proj",
            "up_proj",
            "down_proj",
        ],
    )
    held_out = tasks(128, seed=10_000)

    with Verifiers(
        ["python3", "/srv/check.py"],
        8000,
        size=verifiers,
        files={"/srv/check.py": VERIFIER},
        cpu=1,
        memory=1536,
    ) as pool:
        checker = pool.client()
        before = pass_rate(model, tokenizer, held_out, checker, None, thinking, length)
        context.log_metrics({"val/pass_rate": before}, step=0)

        class Report(TrainerCallback):
            def on_log(self, args, trainer_state, control, logs=None, **kwargs):
                if logs and "reward" in logs and "loss" in logs:
                    measured = {
                        "train/reward": float(logs["reward"]),
                        "train/loss": float(logs["loss"]),
                    }
                    context.log_metrics(measured, step=trainer_state.global_step)

        config = AsyncGRPOConfig(
            output_dir=str(output),
            max_steps=steps,
            learning_rate=1e-5,
            per_device_train_batch_size=batch,
            num_generations=generations,
            max_completion_length=length,
            logging_steps=1,
            save_strategy="steps",
            save_steps=save_steps,
            report_to=[],
            chat_template_kwargs={"enable_thinking": thinking},
            bf16=True,
        )
        trainer = AsyncGRPOTrainer(
            model=model,
            reward_funcs=[CodeReward(checker)],
            args=config,
            train_dataset=Dataset.from_list(tasks(20_000, seed=context.seed)),
            processing_class=tokenizer,
            callbacks=[Report()],
        )
        samples: list[float] = []
        stop = threading.Event()
        threading.Thread(target=gpu_sampler, args=(samples, stop), daemon=True).start()
        started = time.monotonic()
        trainer.train(resume_from_checkpoint=str(checkpoints[-1]) if checkpoints else None)
        seconds = time.monotonic() - started
        stop.set()
        adapter = context.scratch / "adapter"
        model.save_lora(str(adapter))
        after = pass_rate(model, tokenizer, held_out, checker, adapter, thinking, length)
        context.log_metrics({"val/pass_rate": after}, step=steps)
    episodes = steps * batch
    utilization = sum(samples) / max(len(samples), 1)
    print(
        json.dumps(
            {
                "pass_rate_after": after,
                "episodes_per_second": episodes / seconds,
                "gpu_utilization": utilization,
            }
        ),
        flush=True,
    )
    archive = context.scratch / "adapter.tar"
    subprocess.run(["tar", "-cf", str(archive), "-C", str(adapter), "."], check=True)
    return GrpoResult(
        adapter=context.assets.publish(archive, name=f"{name}-adapter.tar"),
        pass_rate_before=before,
        pass_rate_after=after,
        episodes=episodes,
        episodes_per_second=episodes / seconds,
        gpu_utilization=utilization,
        dollars_per_thousand_episodes=GPU_DOLLARS_PER_HOUR * seconds / 3600 / episodes * 1000,
    )
```

#### `tasks.py`

```python
"""Small Python programming tasks with hidden tests, generated from a seed so every run sees the same ones."""

import random
import re

FAMILIES = (
    (
        "sum_divisible",
        "returns the sum of the numbers in `xs` that are divisible by {k}",
        "def f(xs):\n    return sum(x for x in xs if x % {k} == 0)",
    ),
    (
        "count_above",
        "returns how many numbers in `xs` are greater than {k}",
        "def f(xs):\n    return sum(1 for x in xs if x > {k})",
    ),
    (
        "max_gap",
        "returns the largest difference between two neighbouring numbers in `xs`, or 0 for fewer than two",
        "def f(xs):\n    return max((abs(a - b) for a, b in zip(xs, xs[1:])), default=0)",
    ),
    (
        "rotate",
        "returns `xs` rotated left by {k} places (wrapping around), as a new list",
        "def f(xs):\n    if not xs:\n        return []\n    n = {k} % len(xs)\n    return xs[n:] + xs[:n]",
    ),
    (
        "running_max",
        "returns the list of running maxima of `xs`",
        "def f(xs):\n    out, best = [], None\n    for x in xs:\n        best = x if best is None else max(best, x)\n"
        "        out.append(best)\n    return out",
    ),
    (
        "dedupe",
        "returns `xs` without repeated numbers, keeping each number's first occurrence",
        "def f(xs):\n    seen, out = set(), []\n    for x in xs:\n        if x not in seen:\n            seen.add(x)\n"
        "            out.append(x)\n    return out",
    ),
    (
        "alternating",
        "returns the sum of `xs` with every second number (from the second) subtracted instead of added",
        "def f(xs):\n    return sum(x if i % 2 == 0 else -x for i, x in enumerate(xs))",
    ),
    (
        "clip",
        "returns `xs` with every number limited to the range -{k} to {k}",
        "def f(xs):\n    return [max(-{k}, min({k}, x)) for x in xs]",
    ),
)


def tasks(count: int, seed: int) -> list[dict]:
    """`count` tasks: a prompt, and tests computed from a reference solution the model never sees."""
    rng = random.Random(seed)
    rows = []
    for _ in range(count):
        name, spec, reference = rng.choice(FAMILIES)
        k = rng.randint(2, 9)
        solution = reference.format(k=k)
        namespace: dict = {}
        exec(solution, namespace)  # noqa: S102 -- our own reference solution, never model output.
        cases = [[rng.randint(-20, 20) for _ in range(rng.randint(0, 8))] for _ in range(6)]
        tests = "\n".join(f"assert f({case!r}) == {namespace['f'](list(case))!r}" for case in cases)
        prompt = (
            f"Write a Python function `f(xs)` that {spec.format(k=k)}. `xs` is a list of integers. "
            "Answer with only the function in one ```python code block."
        )
        rows.append(
            {
                "prompt": [{"role": "user", "content": prompt}],
                "tests": tests,
                "family": name,
            }
        )
    return rows


def code(completion: str) -> str:
    """The last fenced code block of a completion, or the whole completion."""
    blocks = re.findall(r"```(?:python)?\n(.*?)```", completion, flags=re.DOTALL)
    return blocks[-1] if blocks else completion
```

# vLLM workers from a memory snapshot

The first worker builds a vLLM engine (imports, weights, `torch.compile`, CUDA
graphs) and saves its memory, GPU memory included. Later workers of the class
on the same kind of machine continue from that snapshot: they skip the minutes
of start-up and go straight to the per-worker initializer and their inputs.

```sh
lab run app.py
```

The first answer comes from the worker that built the engine; the later ones
come from workers whose `loaded_on` is that worker's host while `started_on` is
their own. `lab run logs` shows `Continuing from a memory snapshot.` for them.

#### `app.py`

```python
"""Build a vLLM engine once per kind of machine and let every later worker continue from its memory."""

import socket

from labqoat import Client, RunContext, Secret, compute

app = compute.App("memory-snapshot", image=compute.Image.rl())


@app.cls(
    gpu="l40s",
    secrets=[Secret.from_name("HF_TOKEN")],
    workers=compute.Workers(
        memory_snapshot=True,
        scaling=compute.Scaling(max_containers=2, scaledown_window=30),
    ),
)
class Generator:
    """One engine per worker, built once per snapshot."""

    def __init__(self, model: str = "Qwen/Qwen2.5-0.5B-Instruct") -> None:
        """Bind the model; nothing loads on the host."""
        self.model = model

    @compute.enter(snap=True)
    def load(self, _context: RunContext) -> None:
        """What the snapshot keeps: the imported libraries, the weights and the compiled engine."""
        from vllm import LLM

        self.llm = LLM(self.model, gpu_memory_utilization=0.3, max_model_len=2048)
        self.loaded_on = socket.gethostname()

    @compute.enter()
    def start(self, _context: RunContext) -> None:
        """Runs on every worker, after a restore too."""
        self.started_on = socket.gethostname()

    @compute.method()
    def generate(self, _context: RunContext, prompt: str) -> dict[str, str]:
        """Answer one prompt and say where the engine was built and where it serves."""
        from vllm import SamplingParams

        output = self.llm.generate([prompt], SamplingParams(max_tokens=16, temperature=0))
        return {
            "text": output[0].outputs[0].text,
            "loaded_on": self.loaded_on,
            "started_on": self.started_on,
        }


@app.local_entrypoint()
def main(client: Client) -> list[dict[str, str]]:
    """Send prompts; once the snapshot exists, new workers restore it instead of building the engine."""
    prompts = ["The capital of France is", "Two plus two is", "The color of the sky is"]
    return list(Generator().generate.with_client(client).map(prompts, max_in_flight=2))
```

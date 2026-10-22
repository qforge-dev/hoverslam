"""Train boosters to land on Labqoat.

    lab run --detach app.py::train --name pop1 --minutes 60          # a small population on one GPU
    lab run --detach app.py::sweep --prefix wave2 --gpus 4           # VARIANTS spread over several GPUs
    lab run --detach app.py::continue_best --prefix cont1            # keep training the best model
    lab run --detach app.py::scratch --prefix scratch1                # SCRATCH pilots from scratch, one GPU each
    lab run --detach app.py::benchmark --run NAME                    # the final check, as a run of its own
    lab run --detach app.py::benchmark_runs --runs '["A", "B"]'      # one benchmark run per training run

Each agent's exam flights land in the `rocket-flights` volume as NAME-AGENT; fetch them for the
viewer with `bun run fetch NAME-AGENT` (in apps/falcon-9-hoverslam).

The shared training code (packages/rl, the `rud_rl` package) travels in the image beside this project.
"""

import asyncio
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from labqoat import Artifact, Checkpoint, Resources, RunContext, compute

# Where the shared code is (packages/rl: training; packages/world: world physics): in the image, and in this checkout.
_PACKAGES = Path(__file__).resolve().parents[3] / "packages"
_SHARED = ("/opt/rud", str(_PACKAGES / "rl"), str(_PACKAGES / "world"))
for _path in _SHARED:
    if Path(_path).is_dir() and _path not in sys.path:
        sys.path.insert(0, _path)

image = (
    compute.Image.debian_slim(python_version="3.13")
    .uv_sync(".")
    .add_local_dir("../../../packages/rl/rud_rl", "/opt/rud/rud_rl", ignore=("__pycache__",))
    .add_local_dir("../../../packages/world/rud_world", "/opt/rud/rud_world", ignore=("__pycache__",))
)
app = compute.App("labqoat-rl-rocket", image=image)
flights = compute.Volume("rocket-flights")

# Variants a sweep spreads over its GPUs, a few per GPU: one GPU's throughput is shared by its agents,
# so few agents per GPU train deep and many GPUs train wide.
VARIANTS: dict[str, dict[str, float]] = {
    # Wave 2's best: faster curricula and a slightly higher learning rate; the rest explore around them.
    "cur30fast-lr5": {"curriculum_threshold": 0.3, "curriculum_step": 0.02, "learning_rate": 5e-4},
    "cur25fast": {"curriculum_threshold": 0.25, "curriculum_step": 0.02},
    "cur30fast": {"curriculum_threshold": 0.3, "curriculum_step": 0.02},
    "cur25fast-lr5": {"curriculum_threshold": 0.25, "curriculum_step": 0.02, "learning_rate": 5e-4},
    "cur20fast": {"curriculum_threshold": 0.2, "curriculum_step": 0.02},
    "cur30fast-lr7": {"curriculum_threshold": 0.3, "curriculum_step": 0.02, "learning_rate": 7e-4},
    "cur35-lr5": {"curriculum_threshold": 0.35, "curriculum_step": 0.015, "learning_rate": 5e-4},
    "cur25faster": {"curriculum_threshold": 0.25, "curriculum_step": 0.03},
}
POPULATION = dict(list(VARIANTS.items())[:2])

# Pilots trained from scratch, one per GPU: label -> (PPO settings, network width). The curriculum steps up at
# 30% landings (wave 2's best); `decay` eases the learning rate to a tenth by the end; `big` has a 512-wide
# network; `decay-seed2` repeats `decay` with another seed, to tell real differences from luck.
_CURRICULUM = {"curriculum_threshold": 0.3, "curriculum_step": 0.02}
SCRATCH: dict[str, tuple[dict[str, float], int]] = {
    "base": (_CURRICULUM, 256),
    "decay": (_CURRICULUM | {"lr_decay": 0.1}, 256),
    "big": (_CURRICULUM | {"lr_decay": 0.1}, 512),
    "decay-seed2": (_CURRICULUM | {"lr_decay": 0.1}, 256),
    # The two curricula side by side: one dial for the whole world (spread, a notch ahead, the whole range now and
    # then), and a dial per group of the world moving as a band.
    "simple": (_CURRICULUM | {"dials": 0.0}, 256),
    "dials": (_CURRICULUM | {"dials": 1.0}, 256),
    # dials with its learning rate easing down to a tenth by the end: the 2-3 h runs plateau at a constant rate.
    "dials-decay": (_CURRICULUM | {"dials": 1.0, "lr_decay": 0.1}, 256),
    # dials-decay with the exploration noise held at or below std 0.2. On 6.4 s and 12.8 s slices at lambda 0.99 the
    # noise of 9 of 10 actions rose to the 0.5 cap within an hour (scratch10): 94% of half-difficulty worlds landed,
    # only 4 to 7% at full difficulty against scratch9's 16%. Super Heavy's capped test held it at 0.2.
    "dials-decay-capped": (_CURRICULUM | {"dials": 1.0, "lr_decay": 0.1, "max_noise": 0.2}, 256),
}

# Settings to continue the best model with, one per GPU.
CONTINUE: dict[str, dict[str, float]] = {
    "base": {},  # as it was trained
    "lr1": {"learning_rate": 1e-4},  # gentler steps: fine-tuning
    "cur30fast": {"curriculum_threshold": 0.3, "curriculum_step": 0.02},  # harder weather sooner
    "lr1-cur30": {"learning_rate": 1e-4, "curriculum_threshold": 0.3, "curriculum_step": 0.01},
    # A from-scratch pilot carried on gently: its own curriculum, smaller steps that ease down to a tenth.
    "simple-gentle": _CURRICULUM | {"dials": 0.0, "learning_rate": 1e-4, "lr_decay": 0.1},
    "dials-gentle": _CURRICULUM | {"dials": 1.0, "learning_rate": 1e-4, "lr_decay": 0.1},
    # A gentle continuation's best carried on more gently still: at 1e-4 cont7s peaked within its first hour, then
    # drifted down on the full range.
    "simple-polish": _CURRICULUM | {"dials": 0.0, "learning_rate": 3e-5, "lr_decay": 0.1},
    # A dials-decay-capped pilot carried on at the rate its schedule ended on (3e-4 x 0.1), easing to a tenth again:
    # Super Heavy's continuations only improved at about a third of the rate they had diverged at.
    "dials-capped-gentle": _CURRICULUM | {"dials": 1.0, "learning_rate": 3e-5, "lr_decay": 0.1, "max_noise": 0.2},
}


@dataclass(frozen=True)
class Meta:
    """Where a saved training state stands."""

    iteration: int
    steps: int
    seconds: float
    next_exam: int


@dataclass(frozen=True)
class Benchmarked:
    """A training run's checkpoints through the benchmark (rocket/benchmark.py), and its winner."""

    run: str
    best: str  # RUN/EXAM
    score: float
    ci95: list[float]  # 95% confidence interval of the score
    scores: dict[str, float]  # every benchmarked checkpoint
    results: Artifact  # benchmark.json: every result in full


@dataclass(frozen=True)
class Trained:
    """The best agent's final policy and every agent's last exam score."""

    policy: Artifact
    best: str  # flight-log directory of the best agent in the rocket-flights volume
    steps: int
    landing_rates: dict[str, float] = field(default_factory=dict)


@app.function(
    gpu="any",
    gpu_memory=20000,
    memory=16384,
    timeout=86400,
    queue_timeout=21600,
    volumes={"/flights": flights},
)
def train(
    context: RunContext,
    name: str = "pop1",
    minutes: float = 60.0,
    max_steps: int = 0,
    num_envs: int = 8192,
    rollout: int = 32,
    lam: float = 0.95,
    hidden: int = 256,
    agents: dict[str, dict[str, float]] | None = None,
    ranges: dict[str, list[float]] | None = None,
    fixed: dict[str, float] | None = None,
    resume: Checkpoint[Meta] | None = None,
    warm_run: str = "",
    warm_exam: str = "",
    warm_checkpoint: str = "",
    exam_growth: float = 1.12,
    focus: dict[str, list[float]] | None = None,
    focus_share: float = 0.0,
) -> Trained:
    """Train a population of agents with PPO on one GPU, recording every agent's exam flights."""
    import logging
    import math

    import jax
    from rud_rl.recorder import Recorder

    from rocket import train as trainer

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    logging.getLogger("rocket").info("JAX devices: %s", jax.devices())
    population = agents or POPULATION
    out = Path("/flights") / name
    settings = trainer.Settings(
        minutes=minutes,
        max_steps=max_steps,
        num_envs=num_envs,
        rollout=rollout,
        lam=lam,
        hidden=hidden,
        seed=context.seed,
        agents=population,
        ranges=ranges or {},
        fixed=fixed or {},
        exam_growth=exam_growth,
        focus=focus or {},
        focus_share=focus_share,
    )
    state_path = context.scratch / "state.pkl"

    # Continue a trained model: its weights from the exam files in the volume (WARM_RUN/WARM_EXAM), its
    # exploration noise from a full training checkpoint, which the exam files leave out.
    warm = None
    if warm_run:
        log_std = None
        if warm_checkpoint:
            try:
                path, _ = context.checkpoints.restore(
                    warm_checkpoint, metadata_type=Meta, destination=context.scratch / "warm.pkl"
                )
                log_std = trainer.find_log_std(path.read_bytes())
            except Exception as error:  # noqa: BLE001 - any unreadable older state falls back to a typical trained noise
                logging.getLogger("rocket").warning("No exploration noise from %s: %s", warm_checkpoint, error)
        warm = trainer.load_warm_start(Path("/flights") / warm_run, warm_exam, log_std)
        logging.getLogger("rocket").info("Warm start from %s/%s, log_std %s", warm_run, warm_exam, log_std)
    dirs = dict(zip(population, trainer.agent_dirs(out, list(population))))

    restored = None
    if resume is not None:
        path, meta = context.checkpoints.restore(resume.id, metadata_type=Meta, destination=state_path)
        restored = trainer.load_state(path)
        for d in dirs.values():  # exams recorded after this checkpoint will be flown again
            recorder = Recorder(d, d.name, {}, {})
            recorder.index["exams"] = [e for e in recorder.index["exams"] if e["steps"] <= meta.steps]
            recorder.flush()

    track = context.training()
    pending: dict[str, float] = {}

    # Every Labqoat step below is the training iteration: environment steps pass 2^31 within an hour,
    # beyond what a metric or checkpoint step can hold, so they are reported as a value instead.
    def log_metrics(agent: str, metrics: dict[str, float], step: int) -> None:
        context.log_metrics({f"train/{agent}/{k}": v for k, v in metrics.items() if not math.isnan(v)}, step=step)

    def on_exam(agent: str, headline: dict[str, float], step: int) -> None:
        track.validation(step, headline, group=agent)
        pending[agent] = headline["landing_rate"]
        if len(pending) == len(population):  # every agent flew this exam: rank the run by its best
            track.validation(step, {"landing_rate": max(pending.values())})
            pending.clear()
            # The volume commits in the background every 30 s; no blocking commit per exam.

    def save(ts, progress) -> None:
        trainer.save_state(state_path, ts, progress)
        meta = Meta(progress.iteration, progress.steps, progress.seconds, progress.next_exam)
        context.checkpoints.publish(state_path, meta, step=progress.iteration, key=f"checkpoint-{progress.iteration}")

    _, progress, heads = trainer.run(
        settings, out, log_metrics=log_metrics, on_exam=on_exam, save=save, resume=restored, warm=warm
    )
    flights.commit()
    stats = jax.devices()[0].memory_stats() or {}
    if "peak_bytes_in_use" in stats:
        logging.getLogger("rocket").info(
            "GPU memory: peak %.1f GiB of %.1f GiB",
            stats["peak_bytes_in_use"] / 2**30,
            stats.get("bytes_limit", 0) / 2**30,
        )
    best = max(heads, key=lambda k: heads[k]["landing_rate"])
    last = max(dirs[best].glob("exam_*.policy.bin"))
    policy = context.assets.publish(
        last, media_type="application/octet-stream", name="policy.bin", step=progress.iteration
    )
    return Trained(
        policy=policy,
        best=dirs[best].name,
        steps=progress.steps,
        landing_rates={k: h["landing_rate"] for k, h in heads.items()},
    )


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def sweep(
    context: RunContext, prefix: str = "wave3", gpus: int = 4, per_gpu: int = 2, minutes: float = 120.0
) -> dict[str, float]:
    """Spread VARIANTS over several GPUs, PER_GPU agents on each, all training at the same time."""
    names = list(VARIANTS)

    async def one(i: int) -> Trained:
        chosen = {n: VARIANTS[n] for n in (names[(i * per_gpu + j) % len(names)] for j in range(per_gpu))}
        handle = await context.runs.with_options(key=f"{prefix}/{i}", seed=int(context.seed) + 1000 * i).submit_async(
            train, name=f"{prefix}g{i}", minutes=minutes, agents=chosen
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i) for i in range(gpus)), return_exceptions=True)
    results: dict[str, float] = {}
    for i, r in enumerate(done):
        if not isinstance(r, BaseException):
            results.update({f"{prefix}g{i}-{agent}": rate for agent, rate in r.landing_rates.items()})
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def continue_best(
    context: RunContext,
    prefix: str = "cont1",
    gpu_model: str = "a10g",
    minutes: float = 120.0,
    warm_run: str = "first-flight",
    warm_exam: str = "exam_0052",
    warm_checkpoint: str = "491db808-4fd6-4349-915e-f046badbe2c4",
    only: list[str] | None = None,
) -> dict[str, float]:
    """Keep training the best model on one GPU per CONTINUE setting (or ONLY some), all at the same time."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)

    async def one(i: int, label: str) -> Trained:
        handle = await context.runs.with_options(
            key=f"{prefix}/{label}", seed=int(context.seed) + 1000 * i, resources=gpu
        ).submit_async(
            train,
            name=f"{prefix}-{label}",
            minutes=minutes,
            agents={label: CONTINUE[label]},
            warm_run=warm_run,
            warm_exam=warm_exam,
            warm_checkpoint=warm_checkpoint,
            exam_growth=1.05,  # the continuation starts at billions of steps: exams every 5% keep the timeline dense
        )
        return await handle.result_async()

    labels = only or list(CONTINUE)
    done = await asyncio.gather(*(one(i, label) for i, label in enumerate(labels)), return_exceptions=True)
    results = {
        f"{prefix}-{label}": r.landing_rates[label]
        for label, r in zip(labels, done)
        if not isinstance(r, BaseException)
    }
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


def benchmark_metrics(result: dict) -> list[tuple[str | None, dict[str, float]]]:
    """Every number of one benchmark result as (slice, scores) for Labqoat's test metrics: test/<name> for the
    headline, test/<slice>/<name> for each part, ladder level, scenario and sweep."""

    def details(r: dict) -> dict[str, float]:
        keep = ("landing_rate", "legs_torn", "miss_distance", "touchdown_speed", "fuel_left")
        scores = {k: v for k, v in r.items() if k.startswith("rate_") or k in keep}
        return scores | {"ci95_low": r["ci95"][0], "ci95_high": r["ci95"][1]}

    headline = {
        "score": result["score"],
        "score_ci95_low": result["ci95"][0],
        "score_ci95_high": result["ci95"][1],
        "realistic": result["realistic"]["landing_rate"],
        "ladder": result["ladder_rate"],
        "scenarios": result["scenario_rate"],
    }
    rows: list[tuple[str | None, dict[str, float]]] = [(None, headline), ("realistic", details(result["realistic"]))]
    rows += [(f"ladder_{k}", details(v)) for k, v in result["ladder"].items()]
    rows += [(f"scenario_{k}", details(v)) for k, v in result["scenarios"].items()]
    for name, sweep in result["sweeps"].items():
        rows.append((f"sweep_{name}", {f"level_{i}": r for i, r in enumerate(sweep["landing_rate"])}))
    return rows


@app.function(
    gpu="any", gpu_memory=16000, memory=16384, timeout=4 * 3600, queue_timeout=21600, volumes={"/flights": flights}
)
def benchmark(
    context: RunContext, run: str, exams: list[str] | None = None, top: int = 8, scale: float = 1.0, mark: bool = True
) -> Benchmarked:
    """The final check of a finished training run, as a run of its own: its best checkpoints by their training
    exams (or EXAMS) fly the fixed benchmark (rocket/benchmark.py; SCALE < 1 shrinks it for a quick check).
    Every number is recorded as test metrics, step = the checkpoint's exam number, with the suite and the
    winner as milestones; the winner becomes the run's best model (MARK) and every result is kept in the run's
    benchmark.json in the volume."""
    import json
    import logging

    import jax

    from rocket import benchmark as bench

    log = logging.getLogger("rocket")
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    log.info("JAX devices: %s", jax.devices())
    flights.reload()
    run_dir = Path("/flights") / run
    index = json.loads((run_dir / "index.json").read_text())
    chosen = exams or bench.candidates(index, top)
    numbers = {e["name"]: i for i, e in enumerate(index["exams"])}
    tester = bench.Benchmark(scale)
    groups = tester.suite.groups
    suite: dict[str, Any] = {
        "run": run,
        "version": bench.VERSION,
        "attempts": tester.suite.attempts,
        "fingerprints": tester.fingerprints,
        "parts": {
            p: sum(g.stop - g.start for g in groups if g.part == p)
            for p in ("realistic", "ladder", "sweep", "scenario")
        },
        "sweep_levels": {
            n: [g.level for g in groups if g.part == "sweep" and g.key.startswith(f"{n}@")] for n in bench.SWEEPS
        },
        "checkpoints": chosen,
    }
    context.milestone("Benchmark suite", suite)
    log.info("Benchmark %s on %s: %s", bench.VERSION, run, json.dumps(suite))
    track = context.training()
    results = []
    for done, name in enumerate(chosen):
        result = tester.policy(run_dir / f"{name}.policy.bin")
        results.append(result)
        for group, scores in benchmark_metrics(result):
            track.test(scores, group=group, step=numbers[name])
        context.progress(done + 1, total=len(chosen))
        log.info("%s", bench.table([result]).splitlines()[-1])
        log.info("where it breaks:\n%s", bench.sweep_report(result))
    log.info("\n%s", bench.table(sorted(results, key=lambda r: -r["score"])))
    winner = max(results, key=lambda r: r["score"])
    exam_number = numbers[winner["policy"].split("/")[-1]]
    context.milestone(
        "Benchmark winner",
        {"checkpoint": winner["policy"], "exam": exam_number, "score": winner["score"], "ci95": winner["ci95"]},
    )
    if mark:
        bench.mark_best(run_dir, results)
        flights.commit()
        source = run_dir / "benchmark.json"
    else:
        source = context.scratch / "benchmark.json"
        source.write_text(json.dumps({"best": winner["policy"], "results": results}))
    artifact = context.assets.publish(source, media_type="application/json", name="benchmark.json", step=len(results))
    return Benchmarked(
        run=run,
        best=winner["policy"],
        score=winner["score"],
        ci95=list(winner["ci95"]),
        scores={r["policy"]: r["score"] for r in results},
        results=artifact,
    )


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def benchmark_runs(
    context: RunContext, runs: list[str], gpu_model: str = "a10g", top: int = 8, scale: float = 1.0
) -> dict[str, Benchmarked]:
    """One benchmark run per training run, side by side; returns each run's result (winner, score, every score)."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=16000, gpu_model=gpu_model)

    async def one(i: int, run: str) -> Benchmarked:
        handle = await context.runs.with_options(
            key=f"benchmark/{run}", seed=int(context.seed) + i, resources=gpu
        ).submit_async(benchmark, run=run, top=top, scale=scale)
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, run) for i, run in enumerate(runs)), return_exceptions=True)
    results = {r.run: r for r in done if not isinstance(r, BaseException)}
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def scratch(
    context: RunContext,
    prefix: str = "scratch1",
    gpu_model: str = "a10g",
    minutes: float = 480.0,
    only: list[str] | None = None,
    rollout: int = 32,
    num_envs: int = 8192,
    lam: float = 0.95,
) -> dict[str, float]:
    """Train SCRATCH pilots from scratch (or ONLY some of them), each on its own GPU for MINUTES, side by side.
    Their flight logs land in the volume as PREFIX-LABEL; benchmark them afterwards with benchmark_runs. ROLLOUT,
    NUM_ENVS and LAM go to every pilot: 128, 2048 and 0.99 (6.4 s of each attempt per update, the same batch) are what
    let Super Heavy learn without collapsing; the defaults are the earlier 1.6 s."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    labels = only or list(SCRATCH)

    async def one(i: int, label: str) -> Trained:
        agent, hidden = SCRATCH[label]
        handle = await context.runs.with_options(
            key=f"{prefix}/{label}", seed=int(context.seed) + 1000 * i, resources=gpu
        ).submit_async(
            train,
            name=f"{prefix}-{label}",
            minutes=minutes,
            hidden=hidden,
            agents={label: agent},
            rollout=rollout,
            num_envs=num_envs,
            lam=lam,
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, label) for i, label in enumerate(labels)), return_exceptions=True)
    results = {
        f"{prefix}-{label}": r.landing_rates[label]
        for label, r in zip(labels, done)
        if not isinstance(r, BaseException)
    }
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


# scratch1's pilots continued from their last clean exam snapshot after the NaN fix (3abc1f7): label ->
# (snapshot, minutes into the 8 hours at that snapshot, Labqoat checkpoint of the same run for the noise level).
RESUME_SCRATCH1: dict[str, tuple[str, float, str]] = {
    "base": ("exam_0072", 175.0, "10bf668b-cad4-4f0a-8561-ae7e212acda3"),
    "decay": ("exam_0072", 175.0, "bc1c8508-f0d4-4891-88f8-d3c6717c767e"),
    "decay-seed2": ("exam_0073", 197.0, "afb23065-df53-40a6-84a9-5cd8516d0e76"),
    "big": ("exam_0067", 212.0, "d9173633-17e2-4b8d-b28f-d24b1a18aeeb"),
}


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def resume_scratch(
    context: RunContext,
    source: str = "scratch1",
    prefix: str = "scratch1r",
    gpu_model: str = "a10g",
    total_minutes: float = 480.0,
    only: list[str] | None = None,
) -> dict[str, float]:
    """Continue SCRATCH pilots from their snapshots in RESUME_SCRATCH1 for the rest of TOTAL_MINUTES, each on its own
    GPU. A pilot with a decaying learning rate resumes at the rate its schedule had reached and still eases down
    to the same end rate."""
    import math

    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    labels = only or list(RESUME_SCRATCH1)

    async def one(i: int, label: str) -> Trained:
        agent, hidden = SCRATCH[label]
        exam_name, done, checkpoint = RESUME_SCRATCH1[label]
        agent = dict(agent)
        if "lr_decay" in agent:
            through = done / total_minutes
            reached = agent["lr_decay"] + (1 - agent["lr_decay"]) * 0.5 * (1 + math.cos(math.pi * through))
            agent["lr_decay"] = agent["lr_decay"] / reached  # the same end rate, from where the schedule was
            agent["learning_rate"] = agent.get("learning_rate", 3e-4) * reached
        handle = await context.runs.with_options(
            key=f"{prefix}/{label}", seed=int(context.seed) + 2000 + 1000 * i, resources=gpu
        ).submit_async(
            train,
            name=f"{prefix}-{label}",
            minutes=total_minutes - done,
            hidden=hidden,
            agents={label: agent},
            warm_run=f"{source}-{label}",
            warm_exam=exam_name,
            warm_checkpoint=checkpoint,
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, label) for i, label in enumerate(labels)), return_exceptions=True)
    results = {
        f"{prefix}-{label}": r.landing_rates[label]
        for label, r in zip(labels, done)
        if not isinstance(r, BaseException)
    }
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


# Continue the site's pilot (scratch1r-base exam_0002) gently, with and without practice on the weak spots its
# benchmark sweeps found: far starts, wind and big waves (each 0% landings at the hard end).
WEAK_SPOTS: dict[str, list[float]] = {
    "start_offset": [200.0, 300.0],
    "wind_speed": [8.0, 12.0],
    "wave_height": [2.5, 3.5],
}
GENTLE = {"learning_rate": 1e-4, "lr_decay": 0.1, "curriculum_threshold": 0.3, "curriculum_step": 0.01}
# Wind alone: the benchmark's weakest factor for the realistic-envelope pilots (52% at 8.6 m/s, 38% at 11.4 m/s).
WIND_SPOT: dict[str, list[float]] = {"wind_speed": [8.0, 12.0]}
# The 0.767 pilot lands 44% of realistic missions at 10-12 m/s, the top of its training range: practice reaching past it,
# so 10-12 m/s sits mid-range. Only the practice share goes there; the training ranges and the benchmark stay as they are.
STRONG_WIND: dict[str, list[float]] = {"wind_speed": [9.0, 15.0]}


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def continue_targeted(
    context: RunContext,
    prefix: str = "target1",
    gpu_model: str = "a10g",
    minutes: float = 240.0,
    warm_run: str = "scratch1r-base",
    warm_exam: str = "exam_0002",
    share: float = 0.25,
    only: list[str] | None = None,
    setting: str = "",
    rollout: int = 32,
    num_envs: int = 8192,
    lam: float = 0.95,
) -> dict[str, float]:
    """Continue one pilot side by side on one GPU each: `plain` as before, `focus` with SHARE of its practice
    attempts on WEAK_SPOTS, `wind` with SHARE on WIND_SPOT, `wind15` with SHARE on STRONG_WIND. SETTING names a CONTINUE setting to continue with (it
    should match the pilot's curriculum, e.g. simple-gentle for a simple pilot); GENTLE otherwise. Benchmark them
    afterwards to see whether the targeted practice helped."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    variants = {
        "plain": ({}, 0.0),
        "focus": (WEAK_SPOTS, share),
        "wind": (WIND_SPOT, share),
        "wind15": (STRONG_WIND, share),
    }
    agent = CONTINUE[setting] if setting else GENTLE
    labels = only or list(variants)

    async def one(i: int, label: str) -> Trained:
        focus, focus_share = variants[label]
        handle = await context.runs.with_options(
            key=f"{prefix}/{label}", seed=int(context.seed) + 1000 * i, resources=gpu
        ).submit_async(
            train,
            name=f"{prefix}-{label}",
            minutes=minutes,
            agents={label: agent},
            warm_run=warm_run,
            warm_exam=warm_exam,
            focus=focus,
            focus_share=focus_share,
            rollout=rollout,
            num_envs=num_envs,
            lam=lam,
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, label) for i, label in enumerate(labels)), return_exceptions=True)
    results = {
        f"{prefix}-{label}": r.landing_rates[label]
        for label, r in zip(labels, done)
        if not isinstance(r, BaseException)
    }
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results

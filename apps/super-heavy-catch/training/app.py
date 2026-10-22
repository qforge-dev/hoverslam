"""Train Super Heavy catch pilots on Labqoat.

    lab run --detach app.py::train --name smoke --minutes 15                 # one pilot on one GPU
    lab run --detach app.py::scratch --prefix catch1 --minutes 480           # SCRATCH pilots, one L40S each, side by side
    lab run --detach app.py::benchmark --run NAME                            # the final check, as a run of its own
    lab run --detach app.py::benchmark_runs --runs '["A", "B"]'              # one benchmark run per training run
    lab run --detach app.py::tower --booster RUN/EXAM --prefix tower1         # the tower's pilot, that booster frozen
    lab run --detach app.py::tower_fade --booster RUN/EXAM --prefix tower4     # the same, the scripted tower faded out
    lab run --detach app.py::rerecord --run RUN --tower RUN/EXAM --name NAME   # a run's exams filmed again with that tower

Each pilot's exam flights land in the `catch-flights` volume as NAME (or NAME-AGENT for a population); fetch them
for the viewer with `bun run fetch NAME` (in apps/super-heavy-catch).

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
app = compute.App("super-heavy-catch", image=image)
flights = compute.Volume("catch-flights")

# A catch attempt runs 30 to 90 s of 50 ms steps. No discount within it (gamma 1): the reward charges nothing per step
# and the pilot sees the clock, so its ending is what counts, however far ahead (catch/env.py reward).
_CURRICULUM = {"curriculum_threshold": 0.3, "curriculum_step": 0.02, "gamma": 1.0}
# Pilots trained from scratch, one per GPU: label -> (PPO settings, network width). Both step the curriculum up at
# 30% successes and ease the learning rate to a tenth by the end; `wide` has a 512-wide network. At a learning rate
# of 3e-4, two of three `base` pilots collapsed about 35 minutes in (catch15), unlearning what they had mastered.
SCRATCH: dict[str, tuple[dict[str, float], int]] = {
    "base": (_CURRICULUM | {"learning_rate": 2e-4, "lr_decay": 0.1}, 256),
    "wide": (_CURRICULUM | {"learning_rate": 2e-4, "lr_decay": 0.1}, 512),
    # Pilots still unlearned 30-45 minutes in, with the sliders as a band and the noise bounded (catch17): two
    # candidates against it, run side by side with `base`. `slow` takes smaller steps; `near` discounts slightly
    # (gamma 0.999 looks about 50 s ahead) for steadier value targets over 90 s attempts.
    "slow": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1}, 256),
    "near": (_CURRICULUM | {"learning_rate": 2e-4, "lr_decay": 0.1, "gamma": 0.999}, 256),
    # Every `slow` pilot still unlearned once its sliders passed about 0.6 (catch18, 40-160 minutes in): where real
    # missions reach their full 10% share of attempts, more of the flying (they are the longest attempts), and the
    # pilot crashes 84% of them into the ground. `frontier` flies none; `rare` a 3% share. Both climbed higher than
    # `slow` (61% and 59% of the 50% exam worlds at 67 minutes, against `slow`'s best 52%), but `frontier` unlearned
    # all the same at 83 minutes (catch20): real missions are not the cause of the unlearning.
    "frontier": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.0}, 256),
    "rare": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03}, 256),
    # What does unlearn: in every pilot checked, the entropy bonus pushed one or two of the three grid-fin commands
    # (the sideways steering) to the noise ceiling of 0.5 within the hour, while the pilots that collapsed came to
    # miss the slot drifting sideways (catch20-22). `quiet` drops the entropy bonus, `capped` caps the noise at 0.2,
    # `steady` does both.
    "quiet": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "entropy": 0.0}, 256),
    "capped": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "max_noise": 0.2}, 256),
    "steady": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "entropy": 0.0, "max_noise": 0.2}, 256),
    # `steady` unlearned all the same (catch23, 20 minutes in), while every update moved the policy a lot (probability
    # ratios 10% off on average, each batch flown four times over). `short` passes over each batch twice.
    "short": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "epochs": 2.0}, 256),
    # `short` unlearned too (36 minutes in). What every pilot shares: its grid-fin means sit beyond the +-1 the fins
    # take for most of the flight (up to +-9), where noisy attempts carry no lesson about them, and more so as it
    # unlearns. `bounded` and `hard` cost the policy's mean back inside, a little or firmly.
    "bounded": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "bounds": 0.1}, 256),
    "hard": (_CURRICULUM | {"learning_rate": 1e-4, "lr_decay": 0.1, "full_missions": 0.03, "bounds": 1.0}, 256),
}


@dataclass(frozen=True)
class Meta:
    """Where a saved training state stands."""

    iteration: int
    steps: int
    seconds: float
    next_exam: int


@dataclass(frozen=True)
class Trained:
    """The best agent's final policy and every agent's last exam score."""

    policy: Artifact
    best: str  # flight-log directory of the best agent in the catch-flights volume
    steps: int
    catch_rates: dict[str, float] = field(default_factory=dict)
    exam: str = ""  # the best agent's last exam, e.g. exam_0081: where training can go on from (warm_exam)


@dataclass(frozen=True)
class Benchmarked:
    """A training run's checkpoints through the benchmark (catch/benchmark.py), and its winner."""

    run: str
    best: str  # RUN/EXAM
    score: float
    ci95: list[float]
    scores: dict[str, float]
    results: Artifact


def _task(tower_of: str, script_share: float = 0.0, with_tower: str = ""):
    """Who learns: the booster's pilot (TOWER_OF empty), or the tower's, the booster flown by the pilot TOWER_OF
    (RUN/EXAM in the flights volume) frozen (catch/tower.py), on its own or added to SCRIPT_SHARE of the scripted tower.
    WITH_TOWER (RUN/EXAM of a tower's pilot): the booster's pilot learns beside that learned tower, frozen, instead of
    the scripted one."""
    from rud_rl import bench

    from catch import env as E
    from catch import tower

    if with_tower:
        return tower.booster_task(*bench.load_policy(Path("/flights") / f"{with_tower}.policy.bin", E.TOWER_OBS_SIZE))
    if not tower_of:
        return E.TASK
    return tower.make_task(*bench.load_policy(Path("/flights") / f"{tower_of}.policy.bin", E.OBS_SIZE), script_share=script_share)


@app.function(cpu=1, memory=4096, timeout=1800, queue_timeout=1800)
def check(context: RunContext) -> str:
    """A cheap check that the image holds the shared training code and the physics flies: one attempt's first steps."""
    import jax
    import jax.numpy as jnp

    from catch import env as E
    from catch.params import vector

    e, obs = E.reset(jax.random.PRNGKey(context.seed), jnp.asarray(vector()))
    for i in range(20):
        e, obs, reward, _ = jax.jit(E.step)(e, jnp.zeros(E.ACTION_SIZE), jax.random.PRNGKey(i))
    return f"jax {jax.__version__} on {jax.devices()}: obs {obs.shape}, reward {float(reward):.3f}, height {float(e.world.pos[2]):.0f} m"


@app.function(gpu="any", gpu_memory=20000, memory=16384, timeout=86400, queue_timeout=21600, volumes={"/flights": flights})
def train(
    context: RunContext,
    name: str = "catch",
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
    exam_growth: float = 1.12,
    tower_of: str = "",
    script_share: float = 0.0,
    with_tower: str = "",
    critic_warmup: int = 0,
    bonus_sink_limit: float = 0.0,
    propellant_weight: float = 6.0,
) -> Trained:
    """Train catch pilots with PPO on one GPU, recording every agent's exam flights. With TOWER_OF (RUN/EXAM), the
    pilots learn to drive the tower instead, against that booster pilot frozen."""
    import dataclasses
    import logging
    import math

    import jax
    import numpy as np
    from rud_rl import loop

    from catch import env as E
    from catch import tower
    from catch.exam import CatchExam
    from catch.params import columns

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    log = logging.getLogger("rud")
    log.info("JAX devices: %s", jax.devices())
    population = agents or {"base": dict(_CURRICULUM)}
    out = Path("/flights") / name
    # Reward settings for this run (catch/env.py), before any step is traced.
    E.BONUS_SINK_LIMIT, E.PROPELLANT_WEIGHT = float(bonus_sink_limit), float(propellant_weight)
    settings = loop.Settings(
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
        critic_warmup=critic_warmup,
    )
    flights.reload()
    task = _task(tower_of, script_share, with_tower)
    exam = CatchExam(task)
    state_path = context.scratch / "state.pkl"
    warm = loop.load_warm_start(Path("/flights") / warm_run, warm_exam, None, task.action_size) if warm_run else None
    if warm is not None and with_tower:
        # Beside a learned tower the carriage moves: a booster trained beside the scripted one never saw it, and its
        # normaliser must give those inputs a spread (catch/tower.py steady) before they reach it. Its count is the
        # steps it trained, so the spread given stays.
        warm = dataclasses.replace(warm, norm_var=np.where(warm.norm_var < tower.STILL, 1.0, warm.norm_var))
    dirs = dict(zip(population, loop.agent_dirs(out, list(population))))

    restored = None
    if resume is not None:
        path, meta = context.checkpoints.restore(resume.id, metadata_type=Meta, destination=state_path)
        restored = loop.load_state(path)
        for d in dirs.values():  # exams recorded after this checkpoint will be flown again
            recorder = exam.recorder(d, d.name, {})
            recorder.index["exams"] = [e for e in recorder.index["exams"] if e["steps"] <= meta.steps]
            recorder.flush()

    track = context.training()
    pending: dict[str, float] = {}

    # Every Labqoat step below is the training iteration: environment steps pass 2^31 within hours.
    def log_metrics(agent: str, metrics: dict[str, float], step: int) -> None:
        context.log_metrics({f"train/{agent}/{k}": v for k, v in metrics.items() if not math.isnan(v)}, step=step)

    def on_exam(agent: str, headline: dict[str, float], step: int) -> None:
        track.validation(step, headline, group=agent)
        pending[agent] = headline["catch_rate"]
        if len(pending) == len(population):  # every agent flew this exam: rank the run by its best
            track.validation(step, {"catch_rate": max(pending.values())})
            pending.clear()

    def save(ts, progress) -> None:
        loop.save_state(state_path, ts, progress)
        meta = Meta(progress.iteration, progress.steps, progress.seconds, progress.next_exam)
        context.checkpoints.publish(state_path, meta, step=progress.iteration, key=f"checkpoint-{progress.iteration}")

    _, progress, heads = loop.run(
        task, exam, columns(settings.ranges, settings.fixed), settings, out,
        log_metrics=log_metrics, on_exam=on_exam, save=save, resume=restored, warm=warm,
    )  # fmt: skip
    flights.commit()
    stats = jax.devices()[0].memory_stats() or {}
    if "peak_bytes_in_use" in stats:
        log.info("GPU memory: peak %.1f GiB of %.1f GiB", stats["peak_bytes_in_use"] / 2**30, stats.get("bytes_limit", 0) / 2**30)
    best = max(heads, key=lambda k: heads[k]["catch_rate"])
    last = max(dirs[best].glob("exam_*.policy.bin"))
    policy = context.assets.publish(last, media_type="application/octet-stream", name="policy.bin", step=progress.iteration)
    return Trained(
        policy=policy, best=dirs[best].name, steps=progress.steps, catch_rates={k: h["catch_rate"] for k, h in heads.items()}, exam=last.name.split(".")[0]
    )


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def scratch(
    context: RunContext,
    prefix: str = "catch1",
    gpu_model: str = "l40s",
    minutes: float = 480.0,
    only: list[str] | None = None,
    resume: list[Checkpoint[Meta]] | None = None,
    resume_labels: list[str] | None = None,
    rollout: int = 32,
    num_envs: int = 8192,
    lam: float = 0.95,
) -> dict[str, float]:
    """Train SCRATCH pilots from scratch (or ONLY some of them), each on its own GPU for MINUTES, side by side. Their
    flight logs land in the volume as PREFIX-LABEL; benchmark them afterwards with benchmark_runs. RESUME picks up
    pilots stopped by accident (the ones named in RESUME_LABELS, in order) from their saved training state, within the
    same MINUTES. ROLLOUT, NUM_ENVS and LAM go to every pilot: 128, 2048 and 0.99 (6.4 s of each attempt per update)
    are what learnt the catch without collapsing (catch31); the defaults are the earlier 1.6 s."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    labels = only or ["base", "wide"]
    restart = dict(zip(resume_labels or [], resume or []))

    async def one(i: int, label: str) -> Trained:
        agent, hidden = SCRATCH[label]
        handle = await context.runs.with_options(key=f"{prefix}/{label}", seed=int(context.seed) + 1000 * i, resources=gpu).submit_async(
            train, name=f"{prefix}-{label}", minutes=minutes, hidden=hidden, agents={label: agent}, resume=restart.get(label),
            rollout=rollout, num_envs=num_envs, lam=lam,
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, label) for i, label in enumerate(labels)), return_exceptions=True)
    results = {f"{prefix}-{label}": r.catch_rates[label] for label, r in zip(labels, done) if not isinstance(r, BaseException)}
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def tower(
    context: RunContext,
    booster: str,
    prefix: str = "tower1",
    gpu_model: str = "l40s",
    minutes: float = 180.0,
    rollout: int = 128,
    num_envs: int = 2048,
    lam: float = 0.99,
    script_share: float = 0.0,
    warm_run: str = "",
    warm_exam: str = "",
    learning_rate: float = 0.0,
    critic_warmup: int = 0,
) -> dict[str, float]:
    """Train the tower's pilot against the booster pilot BOOSTER (RUN/EXAM in the flights volume), frozen, on one GPU
    of GPU_MODEL for MINUTES, with the settings the booster's own best pilot learnt with ("rare", 6.4 s per update).
    It drives the tower on its own (SCRIPT_SHARE 0), or added to that share of the scripted tower's command. Its flight
    log lands as PREFIX-tower; benchmark it with benchmark_runs --tower-of BOOSTER. WARM_RUN/WARM_EXAM: go on from a
    tower's pilot already trained, at LEARNING_RATE (a continued pilot needs far less than the 1e-4 it learnt with: the
    booster unlearnt at 1e-4 and at 3e-5, joint1 and joint3), its critic alone learning for CRITIC_WARMUP iterations."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    agent, hidden = SCRATCH["rare"]
    if learning_rate:
        agent = agent | {"learning_rate": learning_rate}
    handle = await context.runs.with_options(key=f"{prefix}/tower", seed=int(context.seed), resources=gpu).submit_async(
        train, name=f"{prefix}-tower", minutes=minutes, hidden=hidden, agents={"tower": agent},
        rollout=rollout, num_envs=num_envs, lam=lam, tower_of=booster, script_share=script_share,
        warm_run=warm_run, warm_exam=warm_exam, critic_warmup=critic_warmup,
    )
    result = await handle.result_async()
    return {f"{prefix}-tower": result.catch_rates["tower"]}


@app.function(gpu="l40s", memory=16384, timeout=4 * 3600, queue_timeout=21600, volumes={"/flights": flights})
def rerecord(context: RunContext, run: str, tower: str, name: str) -> int:
    """Film a booster run's exams again with a learned tower driving the tower (TOWER, RUN/EXAM of a tower's pilot)
    instead of the scripted one: every checkpoint flies the same exam, the same seeds, and the recordings land in a new
    flight log NAME, beside the run's own policy files and everything else its index keeps (best model, training's
    totals), so the viewer's Supercut and Watch training show the learned tower at work. Returns the exams filmed."""
    import json
    import logging

    import jax
    from rud_rl import bench

    from catch import env as E
    from catch import tower as T
    from catch.exam import CatchExam

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    log = logging.getLogger("rud")
    log.info("JAX devices: %s", jax.devices())
    flights.reload()
    src = Path("/flights") / run
    index = json.loads((src / "index.json").read_text())
    exam = CatchExam(T.booster_task(*bench.load_policy(Path("/flights") / f"{tower}.policy.bin", E.TOWER_OBS_SIZE)))
    fly = exam.make()
    dst = Path("/flights") / name
    recorder = exam.recorder(dst, name, {**index.get("config", {}), "rerecorded": {"run": run, "tower": tower}})
    if recorder.index["exams"]:
        raise ValueError(f"{name} already holds exams; choose a new name")
    for i, entry in enumerate(index["exams"]):
        params, norm = bench.load_policy(src / f"{entry['name']}.policy.bin", E.OBS_SIZE)
        frames, stats, worlds = exam.report(fly(params, T.steady(norm)))
        recorder.write(
            iteration=entry["iteration"], steps=entry["steps"], seconds=entry["seconds"], difficulty=entry["difficulty"],
            difficulties=entry.get("difficulties"), frames=frames, stats=stats, params=params, norm=norm, worlds=worlds,
        )
        if "totals" in entry:
            recorder.index["exams"][-1]["totals"] = entry["totals"]
        context.progress(i + 1, total=len(index["exams"]))
        log.info("%s: catch %.3f", entry["name"], exam.headline(stats, worlds)["catch_rate"])
    for key in ("best_exam", "benchmark"):
        if key in index:
            recorder.index[key] = index[key]
    recorder.flush()
    flights.commit()
    return len(index["exams"])


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def booster_round(
    context: RunContext,
    tower: str,
    warm_run: str,
    warm_exam: str,
    prefix: str = "joint1",
    seeds: list[int] | None = None,
    gpu_model: str = "l40s",
    minutes: float = 180.0,
    rollout: int = 128,
    num_envs: int = 2048,
    lam: float = 0.99,
    critic_warmup: int = 2000,
    learning_rate: float = 0.0,
    bonus_sink_limit: float = 0.0,
    propellant_weight: float = 6.0,
) -> dict[str, float]:
    """One round of the two pilots taking turns: the booster's pilot goes on from WARM_RUN/WARM_EXAM beside the
    learned tower TOWER (RUN/EXAM; empty: the scripted tower), frozen, one pilot per seed (SEEDS) each on its own GPU of GPU_MODEL for MINUTES,
    with the settings it learnt with ("rare"), LEARNING_RATE instead of its own if given. Only its critic learns for the
    first CRITIC_WARMUP iterations: carried on without that beside the learned tower, it fell from 0.696 to 0.415 in an
    hour (joint1), its values still those of the scripted tower's world. Each lands as PREFIXsSEED; benchmark them with
    benchmark_runs --with-tower TOWER."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    agent, hidden = SCRATCH["rare"]
    if learning_rate:
        agent = agent | {"learning_rate": learning_rate}

    async def one(seed: int) -> Trained:
        handle = await context.runs.with_options(key=f"{prefix}/s{seed}", seed=seed, resources=gpu).submit_async(
            train, name=f"{prefix}s{seed}", minutes=minutes, hidden=hidden, agents={"rare": agent}, rollout=rollout,
            num_envs=num_envs, lam=lam, warm_run=warm_run, warm_exam=warm_exam, with_tower=tower, critic_warmup=critic_warmup,
            bonus_sink_limit=bonus_sink_limit, propellant_weight=propellant_weight,
        )
        return await handle.result_async()

    chosen = seeds or [188, 1186]
    done = await asyncio.gather(*(one(s) for s in chosen), return_exceptions=True)
    results = {f"{prefix}s{s}": r.catch_rates["rare"] for s, r in zip(chosen, done) if not isinstance(r, BaseException)}
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def tower_fade(
    context: RunContext,
    booster: str,
    prefix: str = "tower4",
    gpu_model: str = "l40s",
    shares: list[float] | None = None,
    minutes: float = 30.0,
    rollout: int = 128,
    num_envs: int = 2048,
    lam: float = 0.99,
) -> dict[str, float]:
    """The tower's pilot trained in stages, MINUTES each, its command added to a share of the scripted tower's that
    falls stage by stage (SHARES, 1 to 0 by default), each stage going on from the last one's final exam: it starts from
    a tower that catches and ends commanding the tower alone. Stage I's flight log lands as PREFIX-sI; the last is the
    fully learned tower (benchmark it with benchmark_runs --tower-of BOOSTER)."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=20000, gpu_model=gpu_model)
    agent, hidden = SCRATCH["rare"]
    rates: dict[str, float] = {}
    warm_run = warm_exam = ""
    for i, share in enumerate(shares or [1.0, 0.67, 0.33, 0.0]):
        name = f"{prefix}-s{i}"
        handle = await context.runs.with_options(key=f"{prefix}/s{i}", seed=int(context.seed), resources=gpu).submit_async(
            train, name=name, minutes=minutes, hidden=hidden, agents={"tower": agent}, rollout=rollout, num_envs=num_envs,
            lam=lam, tower_of=booster, script_share=share, warm_run=warm_run, warm_exam=warm_exam,
        )
        result = await handle.result_async()
        rates[name] = result.catch_rates["tower"]
        warm_run, warm_exam = result.best, result.exam
    return rates


@app.function(gpu="any", gpu_memory=16000, memory=16384, timeout=4 * 3600, queue_timeout=21600, volumes={"/flights": flights})
def benchmark(
    context: RunContext,
    run: str,
    exams: list[str] | None = None,
    top: int = 8,
    scale: float = 1.0,
    mark: bool = True,
    tower_of: str = "",
    script_share: float = 0.0,
    with_tower: str = "",
) -> Benchmarked:
    """The final check of a finished training run, as a run of its own: its best checkpoints by their training exams
    (or EXAMS) fly the fixed benchmark (catch/benchmark.py; SCALE < 1 shrinks it). Every number is recorded as test
    metrics, step = the checkpoint's exam number; the winner becomes the run's best model (MARK). A tower's pilots fly
    it with the booster pilot they trained against (TOWER_OF, RUN/EXAM)."""
    import json
    import logging

    import jax

    from catch import benchmark as bench

    log = logging.getLogger("rud")
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    log.info("JAX devices: %s", jax.devices())
    flights.reload()
    run_dir = Path("/flights") / run
    index = json.loads((run_dir / "index.json").read_text())
    chosen = exams or bench.candidates(index, top)
    numbers = {e["name"]: i for i, e in enumerate(index["exams"])}
    tester = bench.Benchmark(scale, task=_task(tower_of, script_share, with_tower), steady=bool(with_tower))
    groups = tester.suite.groups
    suite: dict[str, Any] = {
        "run": run,
        "version": bench.VERSION,
        "attempts": tester.suite.attempts,
        "fingerprints": tester.fingerprints,
        "parts": {p: sum(g.stop - g.start for g in groups if g.part == p) for p in ("realistic", "ladder", "sweep", "scenario")},
        "checkpoints": chosen,
    }
    context.milestone("Benchmark suite", suite)
    track = context.training()
    results = []
    for done, name in enumerate(chosen):
        result = tester.policy(run_dir / f"{name}.policy.bin")
        results.append(result)
        for group, scores in bench.metrics(result):
            track.test(scores, group=group, step=numbers[name])
        context.progress(done + 1, total=len(chosen))
        log.info("%s", bench.table([result]).splitlines()[-1])
        log.info("where it breaks:\n%s", bench.sweep_report(result))
    log.info("\n%s", bench.table(sorted(results, key=lambda r: -r["score"])))
    winner = max(results, key=lambda r: r["score"])
    context.milestone("Benchmark winner", {"checkpoint": winner["policy"], "score": winner["score"], "ci95": winner["ci95"]})
    if mark:
        bench.mark_best(run_dir, results)
        flights.commit()
        source = run_dir / "benchmark.json"
    else:
        source = context.scratch / "benchmark.json"
        source.write_text(json.dumps({"best": winner["policy"], "results": results}))
    artifact = context.assets.publish(source, media_type="application/json", name="benchmark.json", step=len(results))
    return Benchmarked(run, winner["policy"], winner["score"], list(winner["ci95"]), {r["policy"]: r["score"] for r in results}, artifact)


@app.function(cpu=0.25, memory=512, timeout=86400).with_workflow_replay()
async def benchmark_runs(
    context: RunContext,
    runs: list[str],
    gpu_model: str = "l40s",
    top: int = 8,
    scale: float = 1.0,
    tower_of: str = "",
    script_share: float = 0.0,
    with_tower: str = "",
) -> dict[str, float]:
    """One benchmark run per training run, side by side; returns each run's winner's score (each child run holds the
    winner and every checkpoint's score). TOWER_OF: the runs are towers' pilots, flown with that booster pilot."""
    gpu = Resources(cpu_millicores=3500, memory_mb=12000, gpu_count=1, gpu_memory_mb=16000, gpu_model=gpu_model)

    async def one(i: int, run: str) -> Benchmarked:
        handle = await context.runs.with_options(key=f"benchmark/{run}", seed=int(context.seed) + i, resources=gpu).submit_async(
            benchmark, run=run, top=top, scale=scale, tower_of=tower_of, script_share=script_share, with_tower=with_tower
        )
        return await handle.result_async()

    done = await asyncio.gather(*(one(i, run) for i, run in enumerate(runs)), return_exceptions=True)
    results = {r.run: r.score for r in done if not isinstance(r, BaseException)}
    errors = [r for r in done if isinstance(r, BaseException)]
    if errors and not results:
        raise errors[0]
    return results

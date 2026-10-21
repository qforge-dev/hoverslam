"""The training loop, shared by every mission's Labqoat app and local runs.

A run trains a population: every agent has its own seed and PPO settings, and all of them step together inside one
compiled program, so one GPU trains many agents at once. Exams (the mission's fixed test flights) are queued on the
device between iterations and written to disk by a background thread, so the GPU never waits.
"""

import io
import json
import logging
import pickle
import time
from collections.abc import Callable
from concurrent.futures import Future, ThreadPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Protocol

import jax
import jax.numpy as jnp
import numpy as np

from rud_rl import ppo
from rud_rl.recorder import Recorder
from rud_rl.task import Task

log = logging.getLogger("rud")


class Exam(Protocol):
    """A mission's fixed exam: the same scenarios and seeds for every checkpoint."""

    def make(self, population: bool) -> Callable[[ppo.Params, ppo.Normalizer], Any]:
        """A jitted function (params, norm) -> the exam's raw output (with a population axis when asked)."""
        ...

    def report(self, out: Any) -> tuple[np.ndarray, dict[str, dict[str, float]], dict[str, dict[str, float]]]:
        """One agent's raw output on the host -> (recorded frames, per-scenario stats, random-world stats)."""
        ...

    def headline(self, stats: dict[str, dict[str, float]], worlds: dict[str, dict[str, float]]) -> dict[str, float]:
        """The numbers logged as val/*; holds `<success>_rate`."""
        ...

    def recorder(self, root: Path, run: str, config: dict) -> Recorder: ...


@dataclass
class Settings:
    minutes: float = 60.0
    max_steps: int = 0  # per agent; 0: no limit besides time
    num_envs: int = 8192  # per agent: large batches keep the GPU busy
    rollout: int = 32
    # GAE's lambda: how far back within a rollout an attempt's real outcome reaches (0.95: about a second of 50 ms
    # steps; 0.99: about five). Super Heavy's 30-60 s attempts unlearnt the catch with 32-step rollouts at 0.95: on
    # high starts most of each batch was descent judged on the critic's guess (catch18-30). 128 steps x 2048
    # environments at 0.99, the same batch, climbed past every earlier pilot without collapsing (catch31).
    lam: float = 0.95
    hidden: int = 256
    seed: int = 0
    # label -> PPO settings (ppo.HYPER_DEFAULTS, or the mission's Task.hyper)
    agents: dict[str, dict[str, float]] = field(default_factory=lambda: {"base": {}})
    exam_growth: float = 1.12  # next exam after this factor more steps...
    exam_min_gap: int = 1_500_000  # ...but at least this many steps later
    # ...and at most this many minutes later: exam files are the only checkpoints a separate benchmark run can
    # choose the best model from.
    exam_every_minutes: float = 30.0
    log_every: int = 5
    # The mission draws its training table from these (and records them with the run)...
    ranges: dict[str, list[float]] = field(default_factory=dict)
    fixed: dict[str, float] = field(default_factory=dict)
    # ...and its practice on weak spots (Task.practice), where it has one: FOCUS_SHARE of new attempts draw one of
    # FOCUS's parameters from its given hard range (Falcon 9).
    focus: dict[str, list[float]] = field(default_factory=dict)
    focus_share: float = 0.0
    # A continued model: for this many iterations only its critic learns, re-learning its values when the reward
    # or the discount changed since the model was trained, before the pilot itself trains again.
    critic_warmup: int = 0


@dataclass
class Progress:
    """What the loop carries between iterations, and what a checkpoint restores."""

    iteration: int = 0
    steps: int = 0  # per agent
    seconds: float = 0.0
    next_exam: int = 0


def save_state(path: Path, ts: ppo.TrainState, progress: Progress) -> None:
    path.write_bytes(pickle.dumps({"state": jax.device_get(ts), "progress": progress.__dict__}))


class _Renamed(pickle.Unpickler):
    """Reads a training state saved before the shared packages were renamed (hoverslam_* -> rud_*)."""

    def find_class(self, module: str, name: str):
        for former, now in (("hoverslam_rl", "rud_rl"), ("hoverslam_world", "rud_world")):
            if module == former or module.startswith(former + "."):
                module = now + module[len(former) :]
        return super().find_class(module, name)


def load_state(path: Path) -> tuple[ppo.TrainState, Progress]:
    blob = _Renamed(io.BytesIO(path.read_bytes())).load()
    return jax.device_put(blob["state"]), Progress(**blob["progress"])


@dataclass
class WarmStart:
    """A trained model to continue from instead of a fresh network, and where its training stood."""

    params: ppo.Params
    norm_mean: np.ndarray
    norm_var: np.ndarray
    difficulty: float
    steps: int
    seconds: float


class _Loose(pickle.Unpickler):
    """Reads a saved training state from older code: the project's own classes become plain tuples."""

    def find_class(self, module: str, name: str):
        return _Fields if module.startswith(("rocket", "catch", "rud_rl", "hoverslam_rl")) else super().find_class(module, name)


class _Fields(tuple):
    def __new__(cls, *args, **kwargs):
        return tuple.__new__(cls, args)

    def __setstate__(self, state):
        pass


def find_log_std(state_bytes: bytes, action_size: int) -> np.ndarray | None:
    """The policy's exploration noise from a saved training state, which the exam files leave out."""

    def search(x):
        if isinstance(x, dict):
            if "log_std" in x:
                return np.asarray(x["log_std"]).reshape(-1, action_size)[0]
            x = list(x.values())
        if isinstance(x, (list, tuple)):
            for y in x:
                found = search(y)
                if found is not None:
                    return found
        return None

    return search(_Loose(io.BytesIO(state_bytes)).load())


def load_warm_start(run_dir: Path, exam_name: str, log_std: np.ndarray | None, action_size: int) -> WarmStart:
    """A checkpoint's model from its exam files (weights and observation normaliser), plus log_std."""
    index = json.loads((run_dir / "index.json").read_text())
    entry = next(e for e in index["exams"] if e["name"] == exam_name)
    blob = np.frombuffer((run_dir / f"{exam_name}.policy.bin").read_bytes(), dtype=np.float32)
    parts = {
        p["name"]: blob[p["offset"] : p["offset"] + int(np.prod(p["shape"]))].reshape(p["shape"])
        for p in index["policy_layout"]
    }
    params: dict[str, Any] = {
        net: [{"w": jnp.asarray(parts[f"{net}.{i}.w"]), "b": jnp.asarray(parts[f"{net}.{i}.b"])} for i in range(3)]
        for net in ("actor", "critic")
    }
    # The noise the exam file saved, if it saved one (Recorder's noise); otherwise -2.2, which holds a trained model's
    # level: the -1.0 a fresh network starts from adds so much noise that continued training first unlearns what it
    # could do.
    if log_std is None and "log_std" in parts:
        log_std = np.asarray(parts["log_std"])
    params["log_std"] = jnp.asarray(log_std if log_std is not None else np.full(action_size, -2.2), jnp.float32)
    return WarmStart(params, parts["norm_mean"], parts["norm_var"], float(entry["difficulty"]), int(entry["steps"]), float(entry["seconds"]))


def agent_dirs(out: Path, labels: list[str]) -> list[Path]:
    """One flight log per agent: NAME for a single agent, NAME-LABEL for a population."""
    if len(labels) == 1:
        return [out]
    return [out.parent / f"{out.name}-{label}" for label in labels]


def run(
    task: Task,
    exam: Exam,
    table: np.ndarray,
    settings: Settings,
    out: Path,
    log_metrics: Callable[[str, dict[str, float], int], None] = lambda agent, metrics, step: None,
    on_exam: Callable[[str, dict[str, float], int], None] = lambda agent, headline, step: None,
    save: Callable[[ppo.TrainState, Progress], None] | None = None,
    save_every_minutes: float = 30.0,  # a full training state for resuming; exams are separate
    resume: tuple[ppo.TrainState, Progress] | None = None,
    warm: WarmStart | None = None,
) -> tuple[ppo.TrainState, Progress, dict[str, dict[str, float]]]:
    """Train `task` on `table` (the mission's (easy, lo, hi) columns) until the time or step budget runs out."""
    success = f"{task.success}_rate"
    labels = list(settings.agents)
    variants = [settings.agents[k] for k in labels]
    count = len(labels)
    cfg = ppo.Config(num_envs=settings.num_envs, rollout=settings.rollout, lam=settings.lam, hidden=settings.hidden)
    defaults = ppo.hyper_defaults(task)
    hyper = ppo.hyper_stack(variants, defaults)
    table_j = jnp.asarray(table)
    recorders = [
        exam.recorder(d, d.name, {"ppo": cfg._asdict(), "agent": label, "hyper": {**defaults, **v}, "settings": settings.__dict__})
        for d, label, v in zip(agent_dirs(out, labels), labels, variants)
    ]
    iteration_fn = ppo.make_iteration(cfg, table_j, task)
    exam_fn = exam.make(population=True)
    batch = cfg.num_envs * cfg.rollout

    if resume is not None:
        ts, progress = resume
        log.info("Resuming at iteration %d, %d steps per agent", progress.iteration, progress.steps)
    else:
        keys = jax.random.split(jax.random.PRNGKey(settings.seed), count)
        ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table_j, task))(keys)
        progress = Progress()
        if warm is not None:
            # Every agent continues from the same trained model with a fresh optimizer, at the curriculum level it had
            # reached; its counts carry on so the run's charts continue where it left off.
            stack = lambda x: jnp.broadcast_to(jnp.asarray(x, jnp.float32), (count,) + jnp.shape(x))
            params = jax.tree.map(stack, warm.params)
            norm = ppo.Normalizer(jnp.full(count, float(warm.steps)), stack(warm.norm_mean), stack(warm.norm_var))
            sliders = len(task.group_names)
            ts = ts._replace(
                params=params,
                opt_state=jax.vmap(ppo.make_optimizer(cfg, task.guards).init)(params),
                norm=norm,
                difficulty=jnp.full((count, sliders), warm.difficulty, jnp.float32),
                peak=jnp.full((count, sliders), warm.difficulty, jnp.float32),
            )
            progress = Progress(steps=warm.steps, seconds=warm.seconds, next_exam=warm.steps)
            log.info("Continuing from a trained model at %d steps, curriculum %.2f", warm.steps, warm.difficulty)
    log.info("Training %d agents x %d environments: %s", count, cfg.num_envs, ", ".join(labels))

    writer = ThreadPoolExecutor(max_workers=1)
    writes: list[Future] = []

    def dispatch_exam():
        """Queue an exam on the device without waiting for it; returns what finish_exam needs."""
        return (exam_fn(ts.params, ts.norm), ts.params, ts.norm, ts.difficulty, progress.iteration, progress.steps, progress.seconds)

    def finish_exam(pending) -> dict[str, dict[str, float]]:
        t0 = time.time()
        raw, params, norm, difficulty, iteration, steps, seconds = pending
        raw, params, norm, difficulty = jax.device_get((raw, params, norm, difficulty))
        heads = {}
        for a, label in enumerate(labels):
            frames, stats, worlds = exam.report(jax.tree.map(lambda x, a=a: x[a], raw))
            writes.append(
                writer.submit(
                    recorders[a].write,
                    iteration=iteration,
                    steps=steps,
                    seconds=seconds,
                    difficulty=float(np.mean(difficulty[a])),
                    difficulties=dict(zip(task.group_names, map(float, np.atleast_1d(difficulty[a])))),
                    frames=frames,
                    stats=stats,
                    params=jax.tree.map(lambda x, a=a: x[a], params),
                    norm=jax.tree.map(lambda x, a=a: x[a], norm),
                    worlds=worlds,
                )
            )
            heads[label] = exam.headline(stats, worlds)
            # Labqoat steps are 32-bit: use the iteration as the step and report environment steps as a value.
            on_exam(label, {**heads[label], "env_steps_millions": steps / 1e6}, iteration)
        log.info(
            "exam at %.1fM steps/agent (%.1fs on the host): %s",
            steps / 1e6,
            time.time() - t0,
            "  ".join(f"{k}={100 * h[success]:.0f}%" for k, h in heads.items()),
        )
        return heads

    def report(metrics, steps: int, iteration: int, steps_per_second: float) -> None:
        metrics = jax.device_get(metrics)
        for a, label in enumerate(labels):
            flat = {k: float(v[a]) for k, v in metrics.items() if k not in ("outcomes", "info") and not k.endswith("_")}
            for k in (k for k in metrics if k.endswith("_")):  # one value per slider (Curriculum.judge)
                for i, name in enumerate(task.group_names):
                    flat[f"{k}{name}"] = float(metrics[k][a][i])
            flat["fps"] = steps_per_second / count
            flat["env_steps_millions"] = steps / 1e6
            for code, name in enumerate(task.outcomes[1:]):
                flat[f"rate_{name}"] = float(metrics["outcomes"][a][code])
            for i, name in enumerate(task.info_names):
                flat[name] = float(metrics["info"][a][i])
            log_metrics(label, flat, iteration)
        full = f"{success}_full_mission"
        log.info(
            "%.1fM steps/agent  %.0f steps/s total  %s %s%s  sliders %s",
            steps / 1e6,
            steps_per_second,
            task.success,
            " ".join(f"{x:.2f}" for x in metrics[success]),
            f"  full mission {' '.join(f'{x:.2f}' for x in metrics[full])}" if full in metrics else "",
            " | ".join(" ".join(f"{n[:4]}={x:.2f}" for n, x in zip(task.group_names, d)) for d in metrics[task.curriculum.levels_metric]),
        )

    heads: dict[str, dict[str, float]] = {}
    start = time.time() - progress.seconds
    # A continued model's earlier training does not count against this run's time budget.
    budget_offset = warm.seconds if warm is not None else 0.0
    last_save = time.time()
    last_exam = progress.seconds
    last_report, last_report_steps = time.time(), progress.steps
    pending_exam = None
    pending_metrics = None
    while True:
        progress.seconds = time.time() - start
        overdue = progress.seconds - last_exam >= settings.exam_every_minutes * 60
        if progress.steps >= progress.next_exam or overdue:
            last_exam = progress.seconds
            pending_exam = dispatch_exam()
            progress.next_exam = max(progress.steps + settings.exam_min_gap, int(progress.steps * settings.exam_growth))
        out_of_time = progress.seconds - budget_offset >= settings.minutes * 60
        out_of_steps = settings.max_steps and progress.steps >= settings.max_steps
        if out_of_time or out_of_steps:
            break

        # Queue the next iteration first, then read back what the previous one produced while it runs.
        through = (progress.seconds - budget_offset) / (settings.minutes * 60)
        if settings.max_steps:
            through = max(through, progress.steps / settings.max_steps)
        train_actor = warm is None or progress.iteration >= settings.critic_warmup
        ts, metrics = iteration_fn(ts, hyper, jnp.float32(min(max(through, 0.0), 1.0)), train_actor)
        progress.iteration += 1
        progress.steps += batch
        if pending_exam is not None:
            heads = finish_exam(pending_exam)
            pending_exam = None
        if pending_metrics is not None:
            now = time.time()
            report(*pending_metrics, count * (pending_metrics[1] - last_report_steps) / (now - last_report))
            last_report, last_report_steps = now, pending_metrics[1]
            pending_metrics = None
        if progress.iteration % settings.log_every == 0:
            pending_metrics = (metrics, progress.steps, progress.iteration)
        if save is not None and time.time() - last_save > save_every_minutes * 60:
            save(ts, progress)
            last_save = time.time()

    if pending_exam is not None:
        heads = finish_exam(pending_exam)
    for w in writes:
        w.result()
    if not recorders[0].index["exams"] or recorders[0].index["exams"][-1]["steps"] != progress.steps:
        heads = finish_exam(dispatch_exam())
    for w in writes:
        w.result()
    writer.shutdown()
    return ts, progress, heads

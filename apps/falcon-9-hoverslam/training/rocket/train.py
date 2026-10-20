"""The training loop, shared by the Labqoat app and local runs.

A run trains a population: every agent has its own seed and PPO settings, and all of them
step together inside one compiled program, so one GPU trains many agents at once.

    PYTHONPATH=.:../../../packages/world uv run python -m rocket.train --minutes 2 --num-envs 256 --agents 2 --out ../public/runs/local
"""

import argparse
import logging
import pickle
import time
from collections.abc import Callable
from concurrent.futures import Future, ThreadPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env as E
from rocket import exam, ppo
from rocket.params import columns

log = logging.getLogger("rocket")


@dataclass
class Settings:
    minutes: float = 60.0
    max_steps: int = 0  # per agent; 0: no limit besides time
    num_envs: int = 8192  # per agent: large batches keep the GPU busy
    rollout: int = 32
    hidden: int = 256
    seed: int = 0
    # label -> PPO settings (learning_rate, entropy, gamma, curriculum_threshold, curriculum_step)
    agents: dict[str, dict[str, float]] = field(default_factory=lambda: {"base": {}})
    exam_growth: float = 1.12  # next exam after this factor more steps...
    exam_min_gap: int = 1_500_000  # ...but at least this many steps later
    # ...and at most this many minutes later: late in a long run the step factor spaces exams up to an hour apart, and
    # exam files are the only checkpoints a separate benchmark run can choose the best model from.
    exam_every_minutes: float = 30.0
    log_every: int = 5
    ranges: dict[str, list[float]] = field(default_factory=dict)
    fixed: dict[str, float] = field(default_factory=dict)
    # Practice on weak spots: FOCUS_SHARE of new attempts draw one of FOCUS's parameters from its given hard range.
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


def load_state(path: Path) -> tuple[ppo.TrainState, Progress]:
    blob = pickle.loads(path.read_bytes())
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
        return _Fields if module.startswith("rocket") else super().find_class(module, name)


class _Fields(tuple):
    def __new__(cls, *args, **kwargs):
        return tuple.__new__(cls, args)

    def __setstate__(self, state):
        pass


def find_log_std(state_bytes: bytes) -> np.ndarray | None:
    """The policy's exploration noise from a saved training state, which the exam files leave out."""

    def search(x):
        if isinstance(x, dict):
            if "log_std" in x:
                return np.asarray(x["log_std"]).reshape(-1, E.ACTION_SIZE)[0]
            x = list(x.values())
        if isinstance(x, (list, tuple)):
            for y in x:
                found = search(y)
                if found is not None:
                    return found
        return None

    return search(_Loose(__import__("io").BytesIO(state_bytes)).load())


def load_warm_start(run_dir: Path, exam_name: str, log_std: np.ndarray | None) -> WarmStart:
    """A checkpoint's model from its exam files (weights and observation normaliser), plus log_std."""
    import json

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
    # The noise the exam file saved; otherwise -2.2, which holds a trained model's level (the -1.0 a fresh network
    # starts from adds so much noise that continued training first unlearns its landings).
    if log_std is None and "log_std" in parts:
        log_std = np.asarray(parts["log_std"])
    params["log_std"] = jnp.asarray(log_std if log_std is not None else np.full(E.ACTION_SIZE, -2.2), jnp.float32)
    return WarmStart(
        params,
        parts["norm_mean"],
        parts["norm_var"],
        float(entry["difficulty"]),
        int(entry["steps"]),
        float(entry["seconds"]),
    )


def agent_dirs(out: Path, labels: list[str]) -> list[Path]:
    """One flight log per agent: NAME for a single agent, NAME-LABEL for a population."""
    if len(labels) == 1:
        return [out]
    return [out.parent / f"{out.name}-{label}" for label in labels]


def run(
    settings: Settings,
    out: Path,
    log_metrics: Callable[[str, dict[str, float], int], None] = lambda agent, metrics, step: None,
    on_exam: Callable[[str, dict[str, float], int], None] = lambda agent, headline, step: None,
    save: Callable[[ppo.TrainState, Progress], None] | None = None,
    save_every_minutes: float = 30.0,  # a full training state to Labqoat for resuming; exams are separate
    resume: tuple[ppo.TrainState, Progress] | None = None,
    warm: WarmStart | None = None,
) -> tuple[ppo.TrainState, Progress, dict[str, dict[str, float]]]:
    labels = list(settings.agents)
    variants = [settings.agents[k] for k in labels]
    count = len(labels)
    cfg = ppo.Config(num_envs=settings.num_envs, rollout=settings.rollout, hidden=settings.hidden)
    hyper = ppo.hyper_stack(variants)
    table = jnp.asarray(columns(settings.ranges, settings.fixed))
    recorders = [
        exam.Recorder(
            d,
            d.name,
            {"ppo": cfg._asdict(), "agent": label, "hyper": {**ppo.HYPER_DEFAULTS, **v}, "settings": settings.__dict__},
        )
        for d, label, v in zip(agent_dirs(out, labels), labels, variants)
    ]
    focus = E.make_focus(settings.focus, settings.focus_share) if settings.focus and settings.focus_share > 0 else None
    iteration_fn = ppo.make_iteration(cfg, table, focus)
    exam_fn = exam.make_exam(population=True)
    exam_table = exam.scenario_params()
    batch = cfg.num_envs * cfg.rollout

    if resume is not None:
        ts, progress = resume
        log.info("Resuming at iteration %d, %d steps per agent", progress.iteration, progress.steps)
    else:
        keys = jax.random.split(jax.random.PRNGKey(settings.seed), count)
        ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table))(keys)
        progress = Progress()
        if warm is not None:
            # Every agent continues from the same trained model with a fresh optimizer, at the curriculum
            # level it had reached; its counts carry on so the run's charts continue where it left off.
            stack = lambda x: jnp.broadcast_to(jnp.asarray(x, jnp.float32), (count,) + jnp.shape(x))
            params = jax.tree.map(stack, warm.params)
            norm = ppo.Normalizer(jnp.full(count, float(warm.steps)), stack(warm.norm_mean), stack(warm.norm_var))
            ts = ts._replace(
                params=params,
                opt_state=jax.vmap(ppo.make_optimizer(cfg).init)(params),
                norm=norm,
                difficulty=jnp.full((count, len(E.CURRICULUM)), warm.difficulty, jnp.float32),
            )
            progress = Progress(steps=warm.steps, seconds=warm.seconds, next_exam=warm.steps)
            log.info("Continuing from a trained model at %d steps, curriculum %.2f", warm.steps, warm.difficulty)
    log.info("Training %d agents x %d environments: %s", count, cfg.num_envs, ", ".join(labels))

    # Exam files are written by one background thread so the GPU never waits for the disk.
    writer = ThreadPoolExecutor(max_workers=1)
    writes: list[Future] = []

    def dispatch_exam():
        """Queue an exam on the device without waiting for it; returns what finish_exam needs."""
        return (
            exam_fn(ts.params, ts.norm),
            ts.params,
            ts.norm,
            ts.difficulty,
            progress.iteration,
            progress.steps,
            progress.seconds,
        )

    def finish_exam(pending) -> dict[str, dict[str, float]]:
        t0 = time.time()
        out, params, norm, difficulty, iteration, steps, seconds = pending
        frames, outcome, info, ignition_alt, ignitions = jax.device_get(out)
        params, norm, difficulty = jax.device_get((params, norm, difficulty))
        heads = {}
        for a, label in enumerate(labels):
            stats = exam.summarise(outcome[a], info[a], ignition_alt[a], ignitions[a], exam_table)
            worlds = exam.summarise_range(outcome[a])
            writes.append(
                writer.submit(
                    recorders[a].write,
                    iteration=iteration,
                    steps=steps,
                    seconds=seconds,
                    difficulty=float(difficulty[a].mean()),
                    levels={name: float(difficulty[a][g]) for g, name in enumerate(E.CURRICULUM)},
                    frames=frames[a],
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
            "  ".join(f"{k}={100 * h['landing_rate']:.0f}%" for k, h in heads.items()),
        )
        return heads

    def report(metrics, steps: int, iteration: int, steps_per_second: float) -> None:
        metrics = jax.device_get(metrics)
        for a, label in enumerate(labels):
            flat = {k: float(v[a]) for k, v in metrics.items() if k != "outcomes"}
            flat["fps"] = steps_per_second / count
            flat["env_steps_millions"] = steps / 1e6
            for code, name in enumerate(E.OUTCOMES[1:]):
                flat[f"rate_{name}"] = float(metrics["outcomes"][a][code])
            log_metrics(label, flat, iteration)
        log.info(
            "%.1fM steps/agent  %.0f steps/s total  landing %s  difficulty %s",
            steps / 1e6,
            steps_per_second,
            " ".join(f"{x:.2f}" for x in metrics["landing_rate"]),
            " ".join(f"{x:.2f}" for x in metrics["difficulty"]),
        )
        for a, label in enumerate(labels):
            log.info(
                "  %s dials: %s",
                label,
                " ".join(f"{name} {float(metrics[f'level_{name}'][a]):.2f}" for name in E.CURRICULUM),
            )

    heads: dict[str, dict[str, float]] = {}
    start = time.time() - progress.seconds
    # A continued model's earlier training does not count against this run's time budget (also when the
    # platform resumes this run from its own checkpoint, whose clock includes it).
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
        ts, metrics = iteration_fn(ts, hyper, jnp.float32(min(max(through, 0.0), 1.0)), jnp.bool_(train_actor))
        progress.iteration += 1
        progress.steps += batch
        if pending_exam is not None:
            heads = finish_exam(pending_exam)
            pending_exam = None
        if pending_metrics is not None:
            now = time.time()
            report(
                pending_metrics[0],
                pending_metrics[1],
                pending_metrics[2],
                count * (pending_metrics[1] - last_report_steps) / (now - last_report),
            )
            last_report, last_report_steps = now, pending_metrics[1]
            pending_metrics = None
        if progress.iteration % settings.log_every == 0:
            pending_metrics = (metrics, progress.steps, progress.iteration)
        if save is not None and time.time() - last_save > save_every_minutes * 60:
            save(ts, progress)
            last_save = time.time()
    last_exam = progress.seconds

    if pending_exam is not None:
        heads = finish_exam(pending_exam)
    if progress.steps != (recorders[0].index["exams"][-1]["steps"] if recorders[0].index["exams"] else -1):
        for w in writes:
            w.result()
        if not recorders[0].index["exams"] or recorders[0].index["exams"][-1]["steps"] != progress.steps:
            heads = finish_exam(dispatch_exam())
    for w in writes:
        w.result()
    writer.shutdown()
    return ts, progress, heads


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--minutes", type=float, default=2.0)
    parser.add_argument("--max-steps", type=int, default=0)
    parser.add_argument("--num-envs", type=int, default=256)
    parser.add_argument("--rollout", type=int, default=64)
    parser.add_argument("--agents", type=int, default=1, help="population size (seeds of the default settings)")
    parser.add_argument("--seed", type=int, default=0)
    parser.add_argument("--out", type=Path, default=Path("../public/runs/local"))
    parser.add_argument(
        "--warm", default="", help="continue a trained model: RUN_DIR/EXAM, e.g. ../public/runs/first-flight/exam_0052"
    )
    parser.add_argument(
        "--warm-log-std", type=float, default=None, help="its exploration noise, when no checkpoint holds it"
    )
    parser.add_argument(
        "--critic-warmup", type=int, default=0, help="a continued model: iterations of critic-only learning"
    )
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    settings = Settings(
        minutes=args.minutes,
        max_steps=args.max_steps,
        num_envs=args.num_envs,
        rollout=args.rollout,
        seed=args.seed,
        agents={f"s{i}": {} for i in range(args.agents)},
        exam_min_gap=max(args.num_envs * args.rollout * 4, 100_000),
        critic_warmup=args.critic_warmup,
    )
    noise = None if args.warm_log_std is None else np.full(E.ACTION_SIZE, args.warm_log_std)
    warm = load_warm_start(Path(args.warm).parent, Path(args.warm).name, noise) if args.warm else None
    _, progress, heads = run(settings, args.out, warm=warm)
    rates = {k: round(h["landing_rate"], 2) for k, h in heads.items()}
    print(f"done: {progress.steps} steps per agent in {progress.seconds:.0f}s, exam landing rates {rates}")


if __name__ == "__main__":
    main()

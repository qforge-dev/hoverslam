"""Train Falcon 9 pilots, through the shared training loop (hoverslam_rl.loop): the Labqoat app and local runs.

A run trains a population: every agent has its own seed and PPO settings, and all of them step together inside one
compiled program, so one GPU trains many agents at once.

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python -m rocket.train --minutes 2 --num-envs 256 --agents 2 --out ../public/runs/local
"""

import argparse
import logging
from pathlib import Path

import numpy as np
from hoverslam_rl import loop
from hoverslam_rl.loop import Progress, Settings, WarmStart, agent_dirs, load_state, save_state  # noqa: F401 (for app.py)

from rocket import env as E
from rocket.exam import LandingExam
from rocket.params import columns
from rocket.task import make_task


def run(settings: Settings, out: Path, **kwargs):
    """loop.run for the landing (rocket.task), with its practice on weak spots when the settings ask for it."""
    focus = E.make_focus(settings.focus, settings.focus_share) if settings.focus and settings.focus_share > 0 else None
    return loop.run(make_task(focus), LandingExam(), columns(settings.ranges, settings.fixed), settings, out, **kwargs)


def find_log_std(state_bytes: bytes) -> np.ndarray | None:
    """The policy's exploration noise from a saved training state, which older exam files leave out."""
    return loop.find_log_std(state_bytes, E.ACTION_SIZE)


def load_warm_start(run_dir: Path, exam_name: str, log_std: np.ndarray | None) -> WarmStart:
    """A checkpoint's model from its exam files (weights, observation normaliser and, if saved, noise), or LOG_STD."""
    return loop.load_warm_start(run_dir, exam_name, log_std, E.ACTION_SIZE)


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

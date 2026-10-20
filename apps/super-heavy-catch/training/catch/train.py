"""Train catch pilots locally, through the shared training loop (hoverslam_rl.loop).

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python -m catch.train --minutes 2 --num-envs 256 --out ../public/runs/local
"""

import argparse
import logging
from pathlib import Path

import numpy as np
from hoverslam_rl import loop

log = logging.getLogger("hoverslam")

from catch import env as E
from catch.exam import CatchExam
from catch.params import columns


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--minutes", type=float, default=2.0)
    parser.add_argument("--max-steps", type=int, default=0)
    parser.add_argument("--num-envs", type=int, default=256)
    parser.add_argument("--rollout", type=int, default=64)
    parser.add_argument("--agents", type=int, default=1, help="population size (seeds of the default settings)")
    parser.add_argument("--seed", type=int, default=0)
    parser.add_argument("--out", type=Path, default=Path("../public/runs/local"))
    parser.add_argument("--warm", default="", help="continue a trained model: RUN_DIR/EXAM")
    parser.add_argument("--warm-log-std", type=float, default=None)
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    settings = loop.Settings(
        minutes=args.minutes,
        max_steps=args.max_steps,
        num_envs=args.num_envs,
        rollout=args.rollout,
        seed=args.seed,
        agents={f"s{i}": {"curriculum_threshold": 0.3, "curriculum_step": 0.02, "gamma": 0.998} for i in range(args.agents)},
        exam_min_gap=max(args.num_envs * args.rollout * 4, 100_000),
    )
    noise = None if args.warm_log_std is None else np.full(E.ACTION_SIZE, args.warm_log_std)
    warm = loop.load_warm_start(Path(args.warm).parent, Path(args.warm).name, noise, E.ACTION_SIZE) if args.warm else None
    def show(agent: str, m: dict[str, float], step: int) -> None:
        """What the training attempts end in, so a local run shows its progress."""
        if step % 20 == 0:
            rates = "  ".join(f"{k[5:]} {v:.2f}" for k, v in m.items() if k.startswith("rate_") and v > 0.005)
            sliders = " ".join(f"{k[11:15]}={v:.2f}" for k, v in m.items() if k.startswith("difficulty_"))
            log.info("%s it %d  return %.1f  catch %.3f  full %.3f  [%s] | %s", agent, step, m["return"], m["catch_rate"], m["catch_rate_full_mission"], sliders, rates)

    _, progress, heads = loop.run(E.TASK, CatchExam(), columns(settings.ranges, settings.fixed), settings, args.out, log_metrics=show, warm=warm)
    rates = {k: round(h["catch_rate"], 2) for k, h in heads.items()}
    print(f"done: {progress.steps} steps per agent in {progress.seconds:.0f}s, exam catch rates {rates}")


if __name__ == "__main__":
    main()

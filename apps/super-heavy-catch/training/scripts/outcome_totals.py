"""How all of training's flights ended, per checkpoint, written into a run's index.json (each exam's `totals`).

Training logs, every few iterations, how many flights the last iteration finished and the share of each ending
(Labqoat metrics train/<agent>/episodes and rate_<outcome>). Each report stands for the iterations since the one
before it, so the flights in between are steps / (envs x rollout) x episodes, split by the rates: an estimate,
sampled every log_every iterations, but over tens of thousands of reports.

    PYTHONPATH=.:../../../packages/world:../../../packages/rl uv run python scripts/outcome_totals.py ../public/runs/RUN LABQOAT_RUN_ID [LABQOAT_RUN_ID@FROM_STEPS ...]

LABQOAT_RUN_ID is the training child that wrote RUN (its `name` argument), not the scratch parent. A run resumed
from another's checkpoint names both: the continuation takes over at FROM_STEPS, the environment steps of the
checkpoint it continued from. --metrics FILE.json reads already fetched metrics instead (a list of {name, step,
value}), one file per run in the same order. The same as Falcon 9's script of the name.
"""

import argparse
import json
import subprocess
from collections import defaultdict
from pathlib import Path

from catch.env import OUTCOMES


def fetch(run: str) -> list[dict]:
    """Every training metric of a finished Labqoat run. Streaming its metric log is far faster than paging
    through `lab run metrics` (200 a page)."""
    # A cancelled run's watch ends with a non-zero code; its metrics are all there regardless.
    p = subprocess.run(
        ["lab", "run", "watch", run, "--json", "--source", "metric", "--timeout", "30m"],
        check=False,
        capture_output=True,
        text=True,
    )
    rows: list[dict] = []
    for line in p.stdout.splitlines():
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            continue
        metric = record.get("data") if record.get("stream") == "metric" else None
        if metric and str(metric.get("name", "")).startswith("train/"):
            rows.append({"name": metric["name"], "step": metric["step"], "value": metric["value"]})
    return rows


def agent_of(rows: list[dict]) -> str:
    """The pilot a training run logged under (train/<agent>/...): each source run has its own, e.g. base or plain."""
    agents = {r["name"].split("/")[1] for r in rows if r["name"].startswith("train/") and r["name"].endswith("/episodes")}
    if len(agents) != 1:
        raise SystemExit(f"expected one pilot in the metrics, found {sorted(agents) or 'none'}")
    return agents.pop()


def reports(rows: list[dict], agent: str) -> list[dict[str, float]]:
    """One record per report: env_steps_millions, episodes and the rates, sorted by steps."""
    by_step: dict[int, dict[str, float]] = defaultdict(dict)
    prefix = f"train/{agent}/"
    for r in rows:
        if r["name"].startswith(prefix):
            by_step[r["step"]][r["name"][len(prefix) :]] = r["value"]
    keys = ["env_steps_millions", "episodes"] + [f"rate_{o}" for o in OUTCOMES[1:]]
    return sorted((v for v in by_step.values() if all(k in v for k in keys)), key=lambda v: v["env_steps_millions"])


def totals_at(segments: list[tuple[float, float, dict[str, float]]], steps: float) -> dict[str, int]:
    """Cumulative flights and endings up to STEPS; segments are (from, to, flights and endings per step)."""
    out: dict[str, float] = defaultdict(float)
    for lo, hi, per_step in segments:
        span = min(hi, steps) - lo
        if span <= 0:
            break
        for k, v in per_step.items():
            out[k] += v * span
    return {k: round(v) for k, v in out.items()}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("run_dir", type=Path)
    parser.add_argument("sources", nargs="+", help="Labqoat run ids, the continuations as ID@FROM_STEPS")
    parser.add_argument("--metrics", type=Path, nargs="*", help="already fetched metrics, one file per source")
    args = parser.parse_args()
    index_path = args.run_dir / "index.json"
    index = json.loads(index_path.read_text())
    per_iteration = index["config"]["ppo"]["num_envs"] * index["config"]["ppo"]["rollout"]

    starts = [float(s.split("@")[1]) if "@" in s else 0.0 for s in args.sources]
    segments: list[tuple[float, float, dict[str, float]]] = []
    for i, source in enumerate(args.sources):
        rows = json.loads(args.metrics[i].read_text()) if args.metrics else fetch(source.split("@")[0])
        start, stop = starts[i], starts[i + 1] if i + 1 < len(starts) else float("inf")
        previous = start
        logged = reports(rows, agent_of(rows))
        if not logged:
            raise SystemExit(f"{source}: no complete training reports in its metrics")
        for rep in logged:
            steps = rep["env_steps_millions"] * 1e6
            if steps <= previous:
                continue
            steps = min(steps, stop)
            # This report's iteration stands for every iteration since the last report.
            flights = rep["episodes"] / per_iteration
            per_step = {"flights": flights} | {o: flights * rep[f"rate_{o}"] for o in OUTCOMES[1:]}
            segments.append((previous, steps, per_step))
            previous = steps
            if steps >= stop:
                break
        print(f"{source}: {len(segments)} segments up to {previous / 1e9:.2f}B steps")

    for exam in index["exams"]:
        exam["totals"] = totals_at(segments, exam["steps"])
    index_path.write_text(json.dumps(index))
    best = index["exams"][index.get("best_exam", len(index["exams"]) - 1)]
    print(f"best model ({best['name']}):", {k: f"{v / 1e6:.2f}M" for k, v in best["totals"].items()})


if __name__ == "__main__":
    main()

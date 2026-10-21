"""Run the benchmark (rocket/benchmark.py) locally, on policies or on a run's best checkpoints.

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python scripts/benchmark.py ../public/runs/RUN/exam_0052.policy.bin ...
    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python scripts/benchmark.py --run ../public/runs/RUN [--top 6] [--mark]

With --mark, the winner of a run becomes its best model (best_exam in index.json, results in
benchmark.json): the viewer opens that run first and its test mode flies that model.
"""

import argparse
import json
from pathlib import Path

from rocket import benchmark


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("policies", nargs="*", type=Path)
    parser.add_argument("--run", type=Path, help="benchmark this run's best checkpoints by their training exams")
    parser.add_argument("--top", type=int, default=6)
    parser.add_argument("--scale", type=float, default=1.0, help="shrink every part of the suite, for a quick look")
    parser.add_argument("--mark", action="store_true", help="mark the winner of --run as its best model")
    args = parser.parse_args()
    paths = list(args.policies)
    if args.run:
        index = json.loads((args.run / "index.json").read_text())
        paths += [args.run / f"{name}.policy.bin" for name in benchmark.candidates(index, args.top)]
    if not paths:
        parser.error("give policies or --run")
    bench = benchmark.Benchmark(args.scale)
    print(
        f"benchmark {benchmark.VERSION}, {bench.suite.attempts} attempts per pilot, fingerprints {bench.fingerprints}"
    )
    results = []
    for path in paths:
        results.append(bench.policy(path))
        print(benchmark.table(results[-1:]).splitlines()[-1], flush=True)
        print(benchmark.sweep_report(results[-1]), flush=True)
    print()
    print(benchmark.table(sorted(results, key=lambda r: -r["score"])))
    if args.mark:
        if not args.run:
            parser.error("--mark needs --run")
        winner = benchmark.mark_best(args.run, results)
        print(f"Best model: {winner['policy']} ({winner['score']:.3f})")


if __name__ == "__main__":
    main()

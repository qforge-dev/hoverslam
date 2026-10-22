"""The benchmark: the fixed final check every trained catch pilot takes before it is called the best.

About 41,000 attempts per pilot, always the same ones (fixed worlds, fixed seeds), in four parts (rud_rl.bench):

    realistic   4,000  worlds drawn around the real catches (Flights 5, 7, 8): a sea breeze, real start conditions,
                       realistic sensor noise and engine faults; the headline "would it catch a real booster"
    ladder     20,000  worlds drawn from the whole training range at difficulty 0.25, 0.5, 0.75 and 1
    sweeps     11,200  one factor at a time across its full training range (14 factors × 8 levels × 100)
    scenarios   5,000  the 10 named exam scenarios (500 each)

The score is the mean of the realistic and the ladder success rates (a catch, or setting down at the abort site when the
catch is called off), with its 95% confidence interval.

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python scripts/benchmark.py --run ../public/runs/RUN [--mark]
    lab run --detach app.py::benchmark --run RUN            # on Labqoat, as a run of its own
"""

from pathlib import Path
from typing import Any

import numpy as np
from rud_rl import bench, ppo
from rud_rl.task import Task

from catch import env as E
from catch import exam, physics
from catch.params import BY_NAME, INDEX, columns, vector

VERSION = "v1"
SEED = 20261020
CHUNK = 8192

SWEEPS = (
    "wind_speed", "gust_strength", "tower_wake", "start_offset", "start_speed", "start_altitude", "start_roll",
    "propellant", "relight_failure", "engine_out_chance", "gps_noise", "sensor_latency", "arm_close_time", "catch_sink_speed",
)  # fmt: skip

# Conditions around the real catches (RESEARCH.md §4, §6, §7): each drawn uniformly per attempt, the rest nominal.
REALISTIC: dict[str, tuple[float, float]] = {
    "wind_speed": (0, 10),
    "wind_direction": (90, 180),
    "wind_shear": (0.1, 0.2),
    "gust_strength": (0, 3),
    "turbulence": (0, 0.8),
    "tower_wake": (0.2, 0.4),
    "propellant": (50000, 75000),
    "start_altitude": (6000, 8000),
    "start_speed": (300, 380),
    "start_offset": (800, 2500),
    "start_bearing": (-20, 20),
    "start_lateral_speed": (10, 40),
    "start_tilt": (0, 5),
    "start_spin": (0, 1),
    "start_roll": (0, 30),
    "gps_noise": (0.1, 0.5),
    "velocity_noise": (0.05, 0.2),
    "attitude_noise": (0.05, 0.2),
    "sensor_latency": (0.03, 0.08),
    "gyro_bias": (0, 0.1),
    "accel_bias": (0, 0.05),
    "thrust_noise": (0.005, 0.015),
    "actuator_noise": (0.005, 0.02),
    "relight_failure": (0, 0.08),
    "engine_out_chance": (0, 0.1),
}


def design() -> bench.Design:
    return bench.Design(
        seed=SEED,
        nominal=vector(),
        columns=columns(),
        sweep_columns=columns(full=True),
        index=INDEX,
        sample_params=E.sample_params,
        realistic=REALISTIC,
        sweeps=SWEEPS,
        scenarios=[(s.key, p) for s, p in zip(exam.SCENARIOS, exam.scenario_params()) if s.in_training],
    )


def build_suite(scale: float = 1.0) -> bench.Suite:
    return bench.build_suite(design(), scale)


def _details(outcome, success, info) -> dict[str, Any]:
    result = bench.rate(success, outcome, E.OUTCOMES, "catch")
    if success.any():
        result |= {
            "miss_across": float(info[success, 0].mean()),
            "contact_sink": float(info[success, 1].mean()),
            "propellant_left": float(info[success, 2].mean()),
        }
    return result


def score(suite: bench.Suite, outcome, success, info) -> dict[str, Any]:
    """Every part's results and the headline: the mean of the realistic and the ladder success rates."""
    outcome, success, info = np.asarray(outcome), np.asarray(success).astype(bool), np.asarray(info)
    rows = lambda g: slice(g.start, g.stop)
    part = lambda g: (outcome[rows(g)], success[rows(g)], info[rows(g)])
    realistic_group = suite.rows("realistic")[0]
    ladder_groups = suite.rows("ladder")
    ladder_all = np.concatenate([success[rows(g)] for g in ladder_groups])
    sweeps = {}
    for name in SWEEPS:
        levels = [g for g in suite.groups if g.part == "sweep" and g.key.startswith(f"{name}@")]
        rates = [bench.rate(success[rows(g)], outcome[rows(g)], E.OUTCOMES, "catch") for g in levels]
        sweeps[name] = {
            "unit": BY_NAME[name].unit,
            "levels": [g.level for g in levels],
            "catch_rate": [r["catch_rate"] for r in rates],
            "ci95": [r["ci95"] for r in rates],
        }
    scenarios = {g.key: _details(*part(g)) for g in suite.rows("scenario")}
    headline, ci95 = bench.headline(success[rows(realistic_group)], ladder_all)
    return {
        "score": headline,
        "ci95": ci95,
        "realistic": _details(*part(realistic_group)),
        "ladder": {g.key: _details(*part(g)) for g in ladder_groups},
        "ladder_rate": float(ladder_all.mean()),
        "sweeps": sweeps,
        "scenarios": scenarios,
        "scenario_rate": float(np.mean([s["catch_rate"] for s in scenarios.values()])),
        "worst_scenario": min(scenarios, key=lambda k: scenarios[k]["catch_rate"]),
    }


class Benchmark:
    """The suite compiled once, then any number of pilots flown through exactly the same attempts."""

    def __init__(self, scale: float = 1.0, chunk: int = CHUNK, task: Task = E.TASK, steady: bool = False):
        """TASK is who flies: the booster's pilot by default, or the tower's (catch.tower) with the booster's frozen.
        STEADY: pilots' never-varying inputs get a spread of 1 (catch.tower.steady), for a booster beside a learned tower."""
        self.task = task
        self.steady = steady
        self.suite = build_suite(scale)
        here = Path(__file__).parent
        self.fingerprints = bench.fingerprints(VERSION, self.suite, [here / f for f in ("physics.py", "env.py", "params.py")])
        steps = round(physics.MAX_TIME / physics.CONTROL_DT) + 1
        chunk = min(chunk, self.suite.attempts)
        self.runner = bench.Runner(self.suite, bench.make_flight(task, steps, chunk, lambda e: E.final_info(e.world)), chunk, SEED)

    def __call__(self, params: ppo.Params, norm: ppo.Normalizer) -> dict[str, Any]:
        outcome, success, info = self.runner(params, norm)
        return {"version": VERSION, "attempts": self.suite.attempts, "fingerprints": self.fingerprints, **score(self.suite, outcome, success, info)}

    def policy(self, path: Path) -> dict[str, Any]:
        params, norm = bench.load_policy(path, self.task.obs_size)
        if self.steady:
            from catch.tower import steady

            norm = steady(norm)
        return {"policy": f"{path.parent.name}/{path.name.split('.')[0]}", **self(params, norm)}


def candidates(index: dict[str, Any], top: int) -> list[str]:
    return bench.candidates(index, top, "catch_rate")


def summary(winner: dict[str, Any]) -> dict[str, Any]:
    """What the run's index.json keeps of its benchmark winner."""
    return {k: winner[k] for k in ("version", "attempts", "fingerprints", "score", "ci95", "ladder_rate", "scenario_rate")} | {
        "realistic_rate": winner["realistic"]["catch_rate"],
        "ladder": {k: v["catch_rate"] for k, v in winner["ladder"].items()},
    }


def mark_best(run_dir: Path, results: list[dict[str, Any]]) -> dict[str, Any]:
    return bench.mark_best(run_dir, results, summary)


def table(results: list[dict[str, Any]]) -> str:
    """Results side by side, one pilot per line."""
    ladder = ("0.25", "0.5", "0.75", "1")
    head = f"{'pilot':36s} {'score':>6s} {'95% CI':>13s} {'real':>6s} " + " ".join(f"{'L' + k:>6s}" for k in ladder)
    lines = [head + f" {'named':>6s}  worst"]
    for r in results:
        lo, hi = r["ci95"]
        cells = " ".join(f"{r['ladder'][k]['catch_rate']:6.3f}" for k in ladder)
        lines.append(
            f"{r['policy']:36s} {r['score']:6.3f} {lo:6.3f}-{hi:5.3f} {r['realistic']['catch_rate']:6.3f} {cells} {r['scenario_rate']:6.3f}  {r['worst_scenario']}"
        )
    return "\n".join(lines)


def sweep_report(result: dict[str, Any]) -> str:
    """Catch rate along each swept factor: where the pilot breaks."""
    lines = []
    for name, s in result["sweeps"].items():
        cells = "  ".join(f"{lv:g}:{r:.2f}" for lv, r in zip(s["levels"], s["catch_rate"]))
        lines.append(f"  {name:20s} [{s['unit']}]  {cells}")
    return "\n".join(lines)


def metrics(result: dict) -> list[tuple[str | None, dict[str, float]]]:
    """Every number of one benchmark result as (slice, scores) for Labqoat's test metrics."""

    def details(r: dict) -> dict[str, float]:
        keep = ("catch_rate", "miss_across", "contact_sink", "propellant_left")
        return {k: v for k, v in r.items() if k.startswith("rate_") or k in keep} | {"ci95_low": r["ci95"][0], "ci95_high": r["ci95"][1]}

    head = {
        "score": result["score"],
        "score_ci95_low": result["ci95"][0],
        "score_ci95_high": result["ci95"][1],
        "realistic": result["realistic"]["catch_rate"],
        "ladder": result["ladder_rate"],
        "scenarios": result["scenario_rate"],
    }
    rows: list[tuple[str | None, dict[str, float]]] = [(None, head), ("realistic", details(result["realistic"]))]
    rows += [(f"ladder_{k}", details(v)) for k, v in result["ladder"].items()]
    rows += [(f"scenario_{k}", details(v)) for k, v in result["scenarios"].items()]
    for name, sweep in result["sweeps"].items():
        rows.append((f"sweep_{name}", {f"level_{i}": r for i, r in enumerate(sweep["catch_rate"])}))
    return rows

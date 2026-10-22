"""The benchmark: the fixed final check every trained pilot takes before it is called the best.

About 40,000 attempts per pilot, always the same ones (fixed worlds, fixed seeds), in four parts:

    realistic   4,000  worlds drawn around real Falcon 9 landing conditions: moderate wind and sea,
                       realistic sensor noise; the headline "would it land a real mission"
    ladder     20,000  worlds drawn from the whole training range at difficulty 0.25, 0.5, 0.75 and 1
                       (5,000 each; at 1 every parameter spans its full training range): a skill curve
    sweeps     11,200  one factor at a time across its full training range, edge to edge, everything
                       else nominal (14 factors × 8 levels × 100): where the pilot breaks
    scenarios   4,500  the 9 named exam scenarios (500 each), as in the training exams and the viewer

The score is the mean of the realistic landing rate and the ladder's, with its 95% confidence interval.
A score only compares with scores of the same suite and physics: each result carries their fingerprints,
and `comparable` checks them.

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python scripts/benchmark.py --run ../public/runs/RUN [--mark]
    lab run --detach app.py::benchmark --run RUN            # on Labqoat, as a run of its own
"""

from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np
from rud_rl import bench, ppo
from rud_rl.bench import Suite, wilson  # noqa: F401 (part of this module's interface)

from rocket import env as E
from rocket import exam, physics
from rocket.params import BY_NAME, INDEX, PARAMS, columns, vector
from rocket.task import TASK

VERSION = "v2"
SEED = 20261020
CHUNK = 8192  # attempts flown at once; the suite is flown chunk by chunk to bound memory

REALISTIC_ATTEMPTS = 4000
LADDER = (0.25, 0.5, 0.75, 1.0)
LADDER_ATTEMPTS = 5000
SWEEP_LEVELS = 8
SWEEP_ATTEMPTS = 100
SCENARIO_ATTEMPTS = 500

# The ladder of suite v2 draws from the training table and starts as they were when v2 was fixed, so widening
# training (072f776: offsets to 450 m within 0.3 x altitude) leaves the benchmark, and every score on it, as it was.
LADDER_RANGES: dict[str, list[float]] = {
    "start_offset": [0, 300],
    "start_lateral_speed": [0, 25],
    "wind_shear": [0.08, 0.16],
}
LADDER_AIM_SLOPE = 0.15


def _ladder_params(key: jax.Array, table: jax.Array, difficulty: jax.Array) -> jax.Array:
    params = E.sample_params(key, table, difficulty)
    offset = jnp.minimum(params[INDEX["start_offset"]], LADDER_AIM_SLOPE * params[INDEX["start_altitude"]])
    return params.at[INDEX["start_offset"]].set(offset)


# One factor at a time, across the whole range the world can take (past the training envelope).
SWEEPS = (
    "wind_speed",
    "gust_strength",
    "wave_height",
    "start_speed",
    "start_offset",
    "start_tilt",
    "fuel_mass",
    "gps_noise",
    "gyro_bias",
    "sensor_latency",
    "fin_stall_angle",
    "leg_max_q",
    "deck_half_width",
    "thrust_misalignment",
)

# Conditions around real Falcon 9 droneship landings: each drawn uniformly per attempt, the rest nominal.
REALISTIC: dict[str, tuple[float, float]] = {
    "wind_speed": (0, 12),
    "wind_direction": (0, 360),
    "wind_shear": (0.1, 0.2),
    "gust_strength": (0, 4),
    "turbulence": (0, 1),
    "wave_height": (0.5, 2.5),
    "wave_direction": (0, 360),
    "swell_height": (0.3, 1.5),
    "ship_drift": (0, 0.8),
    "ship_station_error": (0, 3),
    "fuel_mass": (3800, 6000),
    "start_altitude": (1500, 3000),
    "start_speed": (150, 230),
    "start_offset": (50, 400),
    "start_lateral_speed": (5, 30),
    "start_tilt": (0, 6),
    "start_spin": (0, 2),
    "gps_noise": (0.3, 1.5),
    "velocity_noise": (0.05, 0.3),
    "attitude_noise": (0.05, 0.3),
    "sensor_latency": (0.03, 0.1),
    "gyro_bias": (0, 0.1),
    "accel_bias": (0, 0.05),
    "thrust_noise": (0.005, 0.02),
    "actuator_noise": (0.005, 0.02),
}


def design() -> bench.Design:
    return bench.Design(
        seed=SEED,
        nominal=vector(),
        columns=columns(LADDER_RANGES),
        # The sweeps run across the world's whole range, past the training envelope.
        sweep_columns=np.array([[p.easy, p.lo, p.hi] for p in PARAMS], dtype=np.float64),
        index=INDEX,
        sample_params=_ladder_params,
        realistic=REALISTIC,
        sweeps=SWEEPS,
        scenarios=[(s.key, p) for s, p in zip(exam.SCENARIOS, exam.scenario_params()) if s.in_training],
        realistic_attempts=REALISTIC_ATTEMPTS,
        ladder=LADDER,
        ladder_attempts=LADDER_ATTEMPTS,
        sweep_levels=SWEEP_LEVELS,
        sweep_attempts=SWEEP_ATTEMPTS,
        scenario_attempts=SCENARIO_ATTEMPTS,
    )


def build_suite(scale: float = 1.0) -> Suite:
    """Every attempt's world, fixed. SCALE shrinks every part (for tests), keeping its structure."""
    return bench.build_suite(design(), scale)


def fingerprints(suite: Suite) -> dict[str, str]:
    """What a score depends on besides the pilot: the suite's worlds and seeds, and the physics source."""
    here = Path(__file__).parent
    return bench.fingerprints(VERSION, suite, [here / f for f in ("physics.py", "env.py", "params.py")])


def comparable(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return a["fingerprints"] == b["fingerprints"]


def load_policy(path: Path) -> tuple[ppo.Params, ppo.Normalizer]:
    """A pilot from an exam's policy file and its run's index.json."""
    return bench.load_policy(path, E.OBS_SIZE)


def final(env: E.Env) -> jax.Array:
    """(miss distance, impact speed, fuel left, seconds, legs) of a finished attempt."""
    return jnp.concatenate([exam.final_info(env), physics.legs_seen(env.world)[None]])


def _rate(outcome: np.ndarray) -> dict[str, Any]:
    return bench.rate(outcome == E.LANDED, outcome, E.OUTCOMES, "landing")


def _details(outcome, info, legs, fuel0) -> dict[str, Any]:
    result = _rate(outcome) | {"legs_torn": float((legs < 0).mean())}
    landed = outcome == E.LANDED
    if landed.any():
        result |= {
            "miss_distance": float(info[landed, 0].mean()),
            "touchdown_speed": float(info[landed, 1].mean()),
            "fuel_left": float((info[landed, 2] / fuel0[landed]).mean()),
        }
    return result


def score(suite: Suite, outcome, info, legs) -> dict[str, Any]:
    """Every part's results and the headline: the mean of the realistic and the ladder landing rates."""
    outcome, info, legs = np.asarray(outcome), np.asarray(info), np.asarray(legs)
    fuel0 = suite.table[:, INDEX["fuel_mass"]]
    by = {g.key: g for g in suite.groups}
    rows = lambda g: slice(g.start, g.stop)

    realistic = _details(
        outcome[rows(by["realistic"])],
        info[rows(by["realistic"])],
        legs[rows(by["realistic"])],
        fuel0[rows(by["realistic"])],
    )
    ladder_groups = [g for g in suite.groups if g.part == "ladder"]
    ladder = {g.key: _details(outcome[rows(g)], info[rows(g)], legs[rows(g)], fuel0[rows(g)]) for g in ladder_groups}
    ladder_all = np.concatenate([outcome[rows(g)] for g in ladder_groups])
    sweeps = {}
    for name in SWEEPS:
        levels = [g for g in suite.groups if g.part == "sweep" and g.key.startswith(f"{name}@")]
        rates = [_rate(outcome[rows(g)]) for g in levels]
        sweeps[name] = {
            "unit": BY_NAME[name].unit,
            "levels": [g.level for g in levels],
            "landing_rate": [r["landing_rate"] for r in rates],
            "ci95": [r["ci95"] for r in rates],
        }
    scenarios = {
        g.key: _details(outcome[rows(g)], info[rows(g)], legs[rows(g)], fuel0[rows(g)])
        for g in suite.groups
        if g.part == "scenario"
    }

    headline, ci95 = bench.headline(outcome[rows(by["realistic"])] == E.LANDED, ladder_all == E.LANDED)
    return {
        "score": headline,
        "ci95": ci95,
        "realistic": realistic,
        "ladder": ladder,
        "ladder_rate": float((ladder_all == E.LANDED).mean()),
        "sweeps": sweeps,
        "scenarios": scenarios,
        "scenario_rate": float(np.mean([s["landing_rate"] for s in scenarios.values()])),
        "worst_scenario": min(scenarios, key=lambda k: scenarios[k]["landing_rate"]),
    }


class Benchmark:
    """The suite compiled once, then any number of pilots flown through exactly the same attempts."""

    def __init__(self, scale: float = 1.0, chunk: int = CHUNK):
        self.suite = build_suite(scale)
        self.fingerprints = fingerprints(self.suite)
        steps = round(physics.MAX_TIME / physics.CONTROL_DT) + 1
        chunk = min(chunk, self.suite.attempts)
        self.runner = bench.Runner(self.suite, bench.make_flight(TASK, steps, chunk, final), chunk, SEED)

    def __call__(self, params: ppo.Params, norm: ppo.Normalizer) -> dict[str, Any]:
        outcome, _, info = self.runner(params, norm)
        result = score(self.suite, outcome, info[:, :4], info[:, 4])
        return {"version": VERSION, "attempts": self.suite.attempts, "fingerprints": self.fingerprints, **result}

    def policy(self, path: Path) -> dict[str, Any]:
        return {"policy": f"{path.parent.name}/{path.name.split('.')[0]}", **self(*load_policy(path))}


def exam_score(e: dict[str, Any], inside: list[str], key: str = "landing_rate") -> float:
    """A checkpoint's training-exam score: its trained scenarios, and its random worlds when it flew them."""
    scenarios = float(np.mean([e["stats"][k][key] for k in inside]))
    worlds = [r[key] for r in (e.get("range") or {}).values()]
    return (scenarios + float(np.mean(worlds))) / 2 if worlds else scenarios


def candidates(index: dict[str, Any], top: int) -> list[str]:
    """The checkpoints of a run worth benchmarking: the best by their training exams (each scored with its
    neighbours, as one exam is small and noisy), plus the last one."""
    return bench.candidates(index, top, "landing_rate", exam_score)


def summary(winner: dict[str, Any]) -> dict[str, Any]:
    """What the run's index.json keeps of its benchmark winner."""
    return {
        k: winner[k] for k in ("version", "attempts", "fingerprints", "score", "ci95", "ladder_rate", "scenario_rate")
    } | {
        "realistic_rate": winner["realistic"]["landing_rate"],
        "ladder": {k: v["landing_rate"] for k, v in winner["ladder"].items()},
    }


def mark_best(run_dir: Path, results: list[dict[str, Any]]) -> dict[str, Any]:
    """Record the results in the run (benchmark.json) and mark the winner as its best model (best_exam)."""
    return bench.mark_best(run_dir, results, summary)


def table(results: list[dict[str, Any]]) -> str:
    """Results side by side, one pilot per line."""
    head = f"{'pilot':36s} {'score':>6s} {'95% CI':>13s} {'real':>6s} " + " ".join(
        f"{'L' + k:>6s}" for k in map(str, LADDER)
    )
    lines = [head + f" {'named':>6s}  worst"]
    for r in results:
        lo, hi = r["ci95"]
        ladder = " ".join(f"{r['ladder'][f'{d:g}']['landing_rate']:6.3f}" for d in LADDER)
        lines.append(
            f"{r['policy']:36s} {r['score']:6.3f} {lo:6.3f}-{hi:5.3f} {r['realistic']['landing_rate']:6.3f} {ladder}"
            f" {r['scenario_rate']:6.3f}  {r['worst_scenario']}"
        )
    return "\n".join(lines)


def sweep_report(result: dict[str, Any]) -> str:
    """Landing rate along each swept factor: where the pilot breaks."""
    lines = []
    for name, s in result["sweeps"].items():
        cells = "  ".join(f"{lv:g}:{r:.2f}" for lv, r in zip(s["levels"], s["landing_rate"]))
        lines.append(f"  {name:20s} [{s['unit']}]  {cells}")
    return "\n".join(lines)

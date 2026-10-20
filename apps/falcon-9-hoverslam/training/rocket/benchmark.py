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

    PYTHONPATH=.:../../../packages/world uv run python scripts/benchmark.py --run ../public/runs/RUN [--mark]
    lab run --detach app.py::benchmark --run RUN            # on Labqoat, as a run of its own
"""

import hashlib
import json
import math
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env as E
from rocket import exam, physics, ppo
from rocket.params import BY_NAME, INDEX, columns, vector

VERSION = "v2"
SEED = 20261020
CHUNK = 8192  # attempts flown at once; the suite is flown chunk by chunk to bound memory

REALISTIC_ATTEMPTS = 4000
LADDER = (0.25, 0.5, 0.75, 1.0)
LADDER_ATTEMPTS = 5000
SWEEP_LEVELS = 8
SWEEP_ATTEMPTS = 100
SCENARIO_ATTEMPTS = 500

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


@dataclass(frozen=True)
class Group:
    """A block of rows of the suite that are scored together."""

    part: str  # realistic, ladder, sweep, scenario
    key: str  # e.g. "0.5" for the ladder, "wind_speed@3" for a sweep level, "calm" for a scenario
    start: int
    stop: int
    level: float = math.nan  # the swept factor's value, or the ladder's difficulty


@dataclass(frozen=True)
class Suite:
    table: np.ndarray  # [attempts, parameters]
    groups: tuple[Group, ...]

    @property
    def attempts(self) -> int:
        return self.table.shape[0]


def _count(n: int, scale: float) -> int:
    return max(1, round(n * scale))


def build_suite(scale: float = 1.0) -> Suite:
    """Every attempt's world, fixed. SCALE shrinks every part (for tests), keeping its structure."""
    rows: list[np.ndarray] = []
    groups: list[Group] = []
    key = jax.random.PRNGKey(SEED + 1)
    train = columns()

    def add(part: str, name: str, block: np.ndarray, level: float = math.nan) -> None:
        start = sum(len(r) for r in rows)
        rows.append(block.astype(np.float32))
        groups.append(Group(part, name, start, start + len(block), level))

    # Realistic: each listed parameter uniform in its band, per attempt.
    n = _count(REALISTIC_ATTEMPTS, scale)
    key, k = jax.random.split(key)
    block = np.repeat(vector()[None], n, axis=0)
    u = np.asarray(jax.random.uniform(k, (n, len(REALISTIC))))
    for j, (name, (lo, hi)) in enumerate(REALISTIC.items()):
        block[:, INDEX[name]] = lo + (hi - lo) * u[:, j]
    add("realistic", "realistic", block)

    # Ladder: the training distribution itself, at fixed difficulties.
    table = jnp.asarray(train)
    for difficulty in LADDER:
        n = _count(LADDER_ATTEMPTS, scale)
        key, k = jax.random.split(key)
        block = np.asarray(
            jax.vmap(lambda kk, d=difficulty: E.sample_params(kk, table, jnp.float32(d)))(jax.random.split(k, n))
        )
        add("ladder", f"{difficulty:g}", block, difficulty)

    # Sweeps: one factor across the world's whole range, edge to edge.
    for name in SWEEPS:
        lo, hi = BY_NAME[name].lo, BY_NAME[name].hi
        for i, value in enumerate(np.linspace(lo, hi, SWEEP_LEVELS)):
            block = np.repeat(vector({name: float(value)})[None], _count(SWEEP_ATTEMPTS, scale), axis=0)
            add("sweep", f"{name}@{i}", block, float(value))

    # The named exam scenarios the model trains for.
    for s, params in zip(exam.SCENARIOS, exam.scenario_params()):
        if s.in_training:
            add("scenario", s.key, np.repeat(params[None], _count(SCENARIO_ATTEMPTS, scale), axis=0))

    return Suite(np.concatenate(rows), tuple(groups))


def fingerprints(suite: Suite) -> dict[str, str]:
    """What a score depends on besides the pilot: the suite's worlds and seeds, and the physics source."""
    here = Path(__file__).parent
    physics_src = b"".join((here / f).read_bytes() for f in ("physics.py", "env.py", "params.py"))
    return {
        "suite": f"{VERSION}-{suite.attempts}-" + hashlib.sha256(suite.table.tobytes()).hexdigest()[:12],
        "physics": hashlib.sha256(physics_src).hexdigest()[:12],
    }


def comparable(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return a["fingerprints"] == b["fingerprints"]


def wilson(successes: int, n: int, z: float = 1.96) -> tuple[float, float]:
    """95% confidence interval of a rate (Wilson score interval: sound near 0 and 1 too)."""
    if n == 0:
        return 0.0, 1.0
    p = successes / n
    centre = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return max(centre - half, 0.0), min(centre + half, 1.0)


def load_policy(path: Path) -> tuple[ppo.Params, ppo.Normalizer]:
    """A pilot from an exam's policy file and its run's index.json."""
    layout = json.loads((path.parent / "index.json").read_text())["policy_layout"]
    blob = np.frombuffer(path.read_bytes(), dtype=np.float32)
    parts = {
        p["name"]: jnp.asarray(blob[p["offset"] : p["offset"] + int(np.prod(p["shape"]))].reshape(p["shape"]))
        for p in layout
    }
    if parts["norm_mean"].shape[0] != E.OBS_SIZE:
        raise ValueError(f"{path} was trained with {parts['norm_mean'].shape[0]} inputs; this physics has {E.OBS_SIZE}")
    nets = {
        net: [{"w": parts[f"{net}.{i}.w"], "b": parts[f"{net}.{i}.b"]} for i in range(3)] for net in ("actor", "critic")
    }
    return nets, ppo.Normalizer(jnp.array(1.0), parts["norm_mean"], parts["norm_var"])


def make_flight(chunk: int):
    """A jitted function (params, norm, worlds [chunk, parameters], keys [chunk]) -> (outcome, info, legs)."""
    steps = round(physics.MAX_TIME / physics.CONTROL_DT) + 1

    @jax.jit
    def fly(params: ppo.Params, norm: ppo.Normalizer, table: jax.Array, keys: jax.Array):
        envs, obs = jax.vmap(E.reset)(keys, table)

        def body(carry, i):
            envs, obs, ended = carry
            action = ppo.policy_mean(params, ppo.normalize(norm, obs))
            step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
            new_envs, new_obs, _, _ = jax.vmap(E.step)(envs, action, step_keys)
            keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
            envs2 = jax.tree.map(keep, new_envs, envs)
            return (envs2, keep(new_obs, obs), ended | (envs2.outcome != E.FLYING)), None

        (envs, _, _), _ = jax.lax.scan(body, (envs, obs, jnp.zeros(chunk, bool)), jnp.arange(steps))
        return envs.outcome, jax.vmap(exam.final_info)(envs), jax.vmap(physics.legs_seen)(envs.world)

    return fly


def _rate(outcome: np.ndarray) -> dict[str, Any]:
    landed = int((outcome == E.LANDED).sum())
    lo, hi = wilson(landed, outcome.size)
    result: dict[str, Any] = {"landing_rate": landed / outcome.size, "ci95": [lo, hi], "attempts": int(outcome.size)}
    for code, name in enumerate(E.OUTCOMES):
        if code:
            result[f"rate_{name}"] = float((outcome == code).mean())
    return result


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

    # The headline: two independent rates averaged, with a normal-approximation interval.
    p1, n1 = realistic["landing_rate"], realistic["attempts"]
    p2, n2 = float((ladder_all == E.LANDED).mean()), ladder_all.size
    headline = (p1 + p2) / 2
    half = 1.96 * math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2) / 2
    return {
        "score": headline,
        "ci95": [max(headline - half, 0.0), min(headline + half, 1.0)],
        "realistic": realistic,
        "ladder": ladder,
        "ladder_rate": p2,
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
        self.chunk = min(chunk, self.suite.attempts)
        self._fly = make_flight(self.chunk)
        n = self.suite.attempts
        padded = -(-n // self.chunk) * self.chunk
        self._table = np.concatenate([self.suite.table, np.repeat(self.suite.table[-1:], padded - n, axis=0)])
        self._keys = jax.random.split(jax.random.PRNGKey(SEED), padded)

    def __call__(self, params: ppo.Params, norm: ppo.Normalizer) -> dict[str, Any]:
        parts = []
        for start in range(0, len(self._table), self.chunk):
            stop = start + self.chunk
            parts.append(self._fly(params, norm, jnp.asarray(self._table[start:stop]), self._keys[start:stop]))
        n = self.suite.attempts
        outcome, info, legs = (np.concatenate([np.asarray(p[i]) for p in parts])[:n] for i in range(3))
        result = score(self.suite, outcome, info, legs)
        return {"version": VERSION, "attempts": n, "fingerprints": self.fingerprints, **result}

    def policy(self, path: Path) -> dict[str, Any]:
        return {"policy": f"{path.parent.name}/{path.name.split('.')[0]}", **self(*load_policy(path))}


def exam_score(e: dict[str, Any], inside: list[str]) -> float:
    """A checkpoint's training-exam score: its trained scenarios, and its random worlds when it flew them."""
    scenarios = float(np.mean([e["stats"][k]["landing_rate"] for k in inside]))
    worlds = [r["landing_rate"] for r in (e.get("range") or {}).values()]
    return (scenarios + float(np.mean(worlds))) / 2 if worlds else scenarios


def candidates(index: dict[str, Any], top: int) -> list[str]:
    """The checkpoints of a run worth benchmarking: the best by their training exams (each scored with its
    neighbours, as one exam is small and noisy), plus the last one."""
    exams = index["exams"]
    if not exams:
        return []
    inside = [s["key"] for s in index["scenarios"] if s.get("in_training", True)]
    raw = [exam_score(e, inside) for e in exams]
    smooth = [float(np.mean(raw[max(i - 1, 0) : i + 2])) for i in range(len(raw))]
    best = sorted(range(len(exams)), key=lambda i: (-smooth[i], -i))[:top]
    return sorted({exams[i]["name"] for i in best} | {exams[-1]["name"]})


def mark_best(run_dir: Path, results: list[dict[str, Any]]) -> dict[str, Any]:
    """Record the results in the run (benchmark.json) and mark the winner as its best model (best_exam)."""
    winner = max(results, key=lambda r: r["score"])
    (run_dir / "benchmark.json").write_text(json.dumps({"best": winner["policy"], "results": results}))
    index_path = run_dir / "index.json"
    index = json.loads(index_path.read_text())
    name = winner["policy"].split("/")[-1]
    index["best_exam"] = next(i for i, e in enumerate(index["exams"]) if e["name"] == name)
    index["benchmark"] = {
        k: winner[k] for k in ("version", "attempts", "fingerprints", "score", "ci95", "ladder_rate", "scenario_rate")
    } | {
        "realistic_rate": winner["realistic"]["landing_rate"],
        "ladder": {k: v["landing_rate"] for k, v in winner["ladder"].items()},
    }
    index_path.write_text(json.dumps(index))
    return winner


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

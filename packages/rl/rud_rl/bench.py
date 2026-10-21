"""The benchmark's core, for any mission: a fixed suite of attempts (fixed worlds, fixed seeds) in four parts, flown
by any number of pilots, with honest confidence intervals. Generalised from Falcon 9's rocket/benchmark.py; the
mission supplies its realistic conditions, its sweeps, its scenarios and how a result is scored in detail.

    realistic   worlds drawn around real mission conditions: the headline "would it do the real thing"
    ladder      worlds drawn from the whole training range at fixed difficulties: a skill curve
    sweeps      one factor at a time across its full training range, edge to edge, everything else nominal
    scenarios   the mission's named exam scenarios

The headline score is the mean of the realistic and the ladder success rates.
"""

import hashlib
import json
import math
from collections.abc import Callable, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np

from rud_rl import ppo
from rud_rl.task import Task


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

    def rows(self, part: str, key: str | None = None) -> list[Group]:
        return [g for g in self.groups if g.part == part and (key is None or g.key == key)]


@dataclass(frozen=True)
class Design:
    """What a mission's suite is made of."""

    seed: int
    nominal: np.ndarray  # the nominal parameter vector
    columns: np.ndarray  # training table [parameters, 3] of (easy, lo, hi): the ladder draws from it
    index: dict[str, int]  # parameter name -> position
    sample_params: Callable[[jax.Array, jax.Array, jax.Array], jax.Array]
    realistic: dict[str, tuple[float, float]]  # name -> (lo, hi), each drawn uniformly per attempt
    sweeps: tuple[str, ...]
    scenarios: Sequence[tuple[str, np.ndarray]]  # (key, parameter vector) of the named scenarios trained for
    realistic_attempts: int = 4000
    ladder: tuple[float, ...] = (0.25, 0.5, 0.75, 1.0)
    ladder_attempts: int = 5000
    sweep_levels: int = 8
    sweep_attempts: int = 100
    scenario_attempts: int = 500
    # The table the sweeps run edge to edge across, when wider than training's: a mission's full envelope.
    sweep_columns: np.ndarray | None = None


def _count(n: int, scale: float) -> int:
    return max(1, round(n * scale))


def build_suite(d: Design, scale: float = 1.0) -> Suite:
    """Every attempt's world, fixed. SCALE shrinks every part (for tests), keeping its structure."""
    rows: list[np.ndarray] = []
    groups: list[Group] = []
    key = jax.random.PRNGKey(d.seed + 1)

    def add(part: str, name: str, block: np.ndarray, level: float = math.nan) -> None:
        start = sum(len(r) for r in rows)
        rows.append(block.astype(np.float32))
        groups.append(Group(part, name, start, start + len(block), level))

    n = _count(d.realistic_attempts, scale)
    key, k = jax.random.split(key)
    block = np.repeat(d.nominal[None], n, axis=0)
    u = np.asarray(jax.random.uniform(k, (n, len(d.realistic))))
    for j, (name, (lo, hi)) in enumerate(d.realistic.items()):
        block[:, d.index[name]] = lo + (hi - lo) * u[:, j]
    add("realistic", "realistic", block)

    table = jnp.asarray(d.columns)
    for difficulty in d.ladder:
        n = _count(d.ladder_attempts, scale)
        key, k = jax.random.split(key)
        block = np.asarray(jax.vmap(lambda kk, dd=difficulty: d.sample_params(kk, table, jnp.float32(dd)))(jax.random.split(k, n)))
        add("ladder", f"{difficulty:g}", block, difficulty)

    sweep_table = d.columns if d.sweep_columns is None else d.sweep_columns
    for name in d.sweeps:
        lo, hi = float(sweep_table[d.index[name], 1]), float(sweep_table[d.index[name], 2])
        for i, value in enumerate(np.linspace(lo, hi, d.sweep_levels)):
            block = np.repeat(d.nominal[None], _count(d.sweep_attempts, scale), axis=0)
            block[:, d.index[name]] = value
            add("sweep", f"{name}@{i}", block, float(value))

    for key_name, params in d.scenarios:
        add("scenario", key_name, np.repeat(np.asarray(params)[None], _count(d.scenario_attempts, scale), axis=0))
    return Suite(np.concatenate(rows), tuple(groups))


# The shared packages' names before they were renamed (hoverslam_* -> rud_*). The physics source is hashed as it read
# then, so the rename alone leaves scores comparable.
FORMER_NAMES = ((b"rud_world", b"hoverslam_world"), (b"rud_rl", b"hoverslam_rl"))


def fingerprints(version: str, suite: Suite, sources: Sequence[Path]) -> dict[str, str]:
    """What a score depends on besides the pilot: the suite's worlds and seeds, and the physics source."""
    physics = b"".join(p.read_bytes() for p in sources)
    for name, former in FORMER_NAMES:
        physics = physics.replace(name, former)
    return {
        "suite": f"{version}-{suite.attempts}-" + hashlib.sha256(suite.table.tobytes()).hexdigest()[:12],
        "physics": hashlib.sha256(physics).hexdigest()[:12],
    }


def wilson(successes: int, n: int, z: float = 1.96) -> tuple[float, float]:
    """95% confidence interval of a rate (Wilson score interval: sound near 0 and 1 too)."""
    if n == 0:
        return 0.0, 1.0
    p = successes / n
    centre = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return max(centre - half, 0.0), min(centre + half, 1.0)


def rate(success: np.ndarray, outcome: np.ndarray, outcomes: Sequence[str], label: str) -> dict[str, Any]:
    """`<label>_rate` with its interval, and the share of every ending."""
    won = int(success.sum())
    lo, hi = wilson(won, success.size)
    result: dict[str, Any] = {f"{label}_rate": won / success.size, "ci95": [lo, hi], "attempts": int(success.size)}
    for code, name in enumerate(outcomes):
        if code:
            result[f"rate_{name}"] = float((outcome == code).mean())
    return result


def headline(realistic: np.ndarray, ladder: np.ndarray) -> tuple[float, list[float]]:
    """The score, the mean of two independent success rates, with a normal-approximation interval."""
    p1, n1 = float(realistic.mean()), realistic.size
    p2, n2 = float(ladder.mean()), ladder.size
    score = (p1 + p2) / 2
    half = 1.96 * math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2) / 2
    return score, [max(score - half, 0.0), min(score + half, 1.0)]


def load_policy(path: Path, obs_size: int) -> tuple[ppo.Params, ppo.Normalizer]:
    """A pilot from an exam's policy file and its run's index.json."""
    layout = json.loads((path.parent / "index.json").read_text())["policy_layout"]
    blob = np.frombuffer(path.read_bytes(), dtype=np.float32)
    parts = {p["name"]: jnp.asarray(blob[p["offset"] : p["offset"] + int(np.prod(p["shape"]))].reshape(p["shape"])) for p in layout}
    if parts["norm_mean"].shape[0] != obs_size:
        raise ValueError(f"{path} was trained with {parts['norm_mean'].shape[0]} inputs; this physics has {obs_size}")
    nets = {net: [{"w": parts[f"{net}.{i}.w"], "b": parts[f"{net}.{i}.b"]} for i in range(3)] for net in ("actor", "critic")}
    return nets, ppo.Normalizer(jnp.array(1.0), parts["norm_mean"], parts["norm_var"])


def make_flight(task: Task, steps: int, chunk: int, final: Callable[[Any], jax.Array]):
    """A jitted function (params, norm, worlds [chunk, parameters], keys [chunk]) -> (outcome, success, final info)."""

    @jax.jit
    def fly(params: ppo.Params, norm: ppo.Normalizer, table: jax.Array, keys: jax.Array):
        envs, obs = jax.vmap(task.reset)(keys, table)

        def body(carry, i):
            envs, obs, ended = carry
            action = ppo.policy_mean(params, ppo.normalize(norm, obs))
            step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
            new_envs, new_obs, _, _ = jax.vmap(task.step)(envs, action, step_keys)
            keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
            envs2 = jax.tree.map(keep, new_envs, envs)
            return (envs2, keep(new_obs, obs), ended | (jax.vmap(task.outcome)(envs2) != 0)), None

        (envs, _, _), _ = jax.lax.scan(body, (envs, obs, jnp.zeros(chunk, bool)), jnp.arange(steps))
        return jax.vmap(task.outcome)(envs), jax.vmap(task.succeeded)(envs), jax.vmap(final)(envs)

    return fly


class Runner:
    """The suite compiled once, then any number of pilots flown through exactly the same attempts, chunk by chunk."""

    def __init__(self, suite: Suite, fly: Callable, chunk: int, seed: int):
        self.suite = suite
        self.chunk = min(chunk, suite.attempts)
        self._fly = fly
        n = suite.attempts
        padded = -(-n // self.chunk) * self.chunk
        self._table = np.concatenate([suite.table, np.repeat(suite.table[-1:], padded - n, axis=0)])
        self._keys = jax.random.split(jax.random.PRNGKey(seed), padded)

    def __call__(self, params: ppo.Params, norm: ppo.Normalizer) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        """(outcome, success, final info) of every attempt of the suite."""
        parts = []
        for start in range(0, len(self._table), self.chunk):
            stop = start + self.chunk
            parts.append(self._fly(params, norm, jnp.asarray(self._table[start:stop]), self._keys[start:stop]))
        n = self.suite.attempts
        outcome, success, info = (np.concatenate([np.asarray(p[i]) for p in parts])[:n] for i in range(3))
        return outcome, success, info


def exam_score(e: dict[str, Any], inside: list[str], key: str) -> float:
    """A checkpoint's training-exam score: its random worlds, drawn from the training ranges as training draws them.
    The named scenarios are presets for filming and for users, not for judging training; only an exam without random
    worlds (an older run) falls back to them."""
    worlds = [r[key] for r in (e.get("range") or {}).values()]
    return float(np.mean(worlds)) if worlds else float(np.mean([e["stats"][k][key] for k in inside]))


def candidates(
    index: dict[str, Any], top: int, key: str, score: Callable[[dict[str, Any], list[str], str], float] = exam_score
) -> list[str]:
    """The checkpoints of a run worth benchmarking: the best by their training exams (each scored with its neighbours,
    as one exam is small and noisy, by SCORE: exam_score unless the mission has its own), plus the last one."""
    exams = index["exams"]
    if not exams:
        return []
    inside = [s["key"] for s in index["scenarios"] if s.get("in_training", True)]
    raw = [score(e, inside, key) for e in exams]
    smooth = [float(np.mean(raw[max(i - 1, 0) : i + 2])) for i in range(len(raw))]
    best = sorted(range(len(exams)), key=lambda i: (-smooth[i], -i))[:top]
    return sorted({exams[i]["name"] for i in best} | {exams[-1]["name"]})


def mark_best(run_dir: Path, results: list[dict[str, Any]], summary: Callable[[dict[str, Any]], dict[str, Any]]) -> dict[str, Any]:
    """Record the results in the run (benchmark.json) and mark the winner as its best model (best_exam)."""
    winner = max(results, key=lambda r: r["score"])
    (run_dir / "benchmark.json").write_text(json.dumps({"best": winner["policy"], "results": results}))
    index_path = run_dir / "index.json"
    index = json.loads(index_path.read_text())
    name = winner["policy"].split("/")[-1]
    index["best_exam"] = next(i for i, e in enumerate(index["exams"]) if e["name"] == name)
    index["benchmark"] = summary(winner)
    index_path.write_text(json.dumps(index))
    return winner

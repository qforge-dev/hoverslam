"""The benchmark: the fixed final check every trained pilot takes before it is called the best.

Many more attempts than the training exams, always the same ones: each exam scenario the model trains
for, plus `full_range`, attempts drawn from the whole training range at full difficulty, which no
hand-picked scenario can game. Every attempt has a fixed seed, so two pilots meet exactly the same
flights, and a score comes with its 95% confidence interval.

A score only compares with scores of the same suite and physics: each result carries their
fingerprints, and `comparable` checks them.

    PYTHONPATH=. uv run python scripts/benchmark.py ../public/runs/RUN/exam_0052.policy.bin ...
    lab run --detach app.py::benchmark --run RUN            # on Labqoat, best checkpoints of a run
"""

import hashlib
import json
import math
from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env as E
from rocket import exam, physics, ppo
from rocket.params import NAMES, columns

VERSION = "v1"
ATTEMPTS = 500  # per scenario: a landing rate to within about ±4 points
SEED = 20261020
FULL_RANGE = "full_range"


def suite() -> list[tuple[str, str]]:
    """(key, title) of every benchmark scenario, in order."""
    trained = [(s.key, s.title) for s in exam.SCENARIOS if s.in_training]
    return [*trained, (FULL_RANGE, "Anything in the training range")]


def suite_params(attempts: int = ATTEMPTS) -> np.ndarray:
    """The world of every attempt, [scenarios × attempts, parameters]: each exam scenario as it is, and for
    full_range one draw per attempt from the training ranges at difficulty 1."""
    fixed = [exam.scenario_params()[i] for i, s in enumerate(exam.SCENARIOS) if s.in_training]
    rows = [np.repeat(p[None], attempts, axis=0) for p in fixed]
    keys = jax.random.split(jax.random.PRNGKey(SEED + 1), attempts)
    table = jnp.asarray(columns())
    rows.append(np.asarray(jax.vmap(lambda k: E.sample_params(k, table, jnp.float32(1.0)))(keys)))
    return np.concatenate(rows).astype(np.float32)


def fingerprints(attempts: int = ATTEMPTS) -> dict[str, str]:
    """What a score depends on besides the pilot: the suite's worlds and seeds, and the physics source."""
    here = Path(__file__).parent
    physics_src = b"".join((here / f).read_bytes() for f in ("physics.py", "env.py", "params.py"))
    return {
        "suite": f"{VERSION}-{attempts}-" + hashlib.sha256(suite_params(attempts).tobytes()).hexdigest()[:12],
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


def make_benchmark(attempts: int = ATTEMPTS):
    """A jitted function (params, norm) -> (outcome, info, legs seen at the end, ignitions) for every attempt."""
    table = jnp.asarray(suite_params(attempts))
    n = table.shape[0]
    keys = jax.random.split(jax.random.PRNGKey(SEED), n)
    steps = round(physics.MAX_TIME / physics.CONTROL_DT) + 1

    @jax.jit
    def run(params: ppo.Params, norm: ppo.Normalizer):
        envs, obs = jax.vmap(E.reset)(keys, table)

        def body(carry, i):
            envs, obs, ended, ignitions = carry
            action = ppo.policy_mean(params, ppo.normalize(norm, obs))
            step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
            new_envs, new_obs, _, _ = jax.vmap(E.step)(envs, action, step_keys)
            keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
            lit = (new_envs.world.engine_on > 0) & (envs.world.engine_on == 0) & ~ended
            envs2 = jax.tree.map(keep, new_envs, envs)
            return (envs2, keep(new_obs, obs), ended | (envs2.outcome != E.FLYING), ignitions + lit), None

        init = (envs, obs, jnp.zeros(n, bool), jnp.zeros(n))
        (envs, _, _, ignitions), _ = jax.lax.scan(body, init, jnp.arange(steps))
        legs = jax.vmap(physics.legs_seen)(envs.world)
        return envs.outcome, jax.vmap(exam.final_info)(envs), legs, ignitions

    return run


def score(outcome, info, legs, ignitions, attempts: int = ATTEMPTS) -> dict[str, Any]:
    """Per-scenario results and the headline: the mean landing rate over every scenario."""
    names = suite()
    shape = (len(names), attempts)
    outcome = np.asarray(outcome).reshape(shape)
    info = np.asarray(info).reshape(*shape, 4)
    legs = np.asarray(legs).reshape(shape)
    ignitions = np.asarray(ignitions).reshape(shape)
    fuel0 = suite_params(attempts)[:, NAMES.index("fuel_mass")].reshape(shape)
    scenarios = {}
    for i, (key, title) in enumerate(names):
        landed = outcome[i] == E.LANDED
        lo, hi = wilson(int(landed.sum()), attempts)
        result: dict[str, Any] = {
            "title": title,
            "landing_rate": float(landed.mean()),
            "ci95": [lo, hi],
            "legs_torn": float((legs[i] < 0).mean()),
            "ignitions": float(ignitions[i].mean()),
        }
        if landed.any():
            result |= {
                "miss_distance": float(info[i, landed, 0].mean()),
                "touchdown_speed": float(info[i, landed, 1].mean()),
                "fuel_left": float((info[i, landed, 2] / fuel0[i, landed]).mean()),
            }
        for code, name in enumerate(E.OUTCOMES):
            if code:
                result[f"rate_{name}"] = float((outcome[i] == code).mean())
        scenarios[key] = result
    landed_all = int((outcome == E.LANDED).sum())
    lo, hi = wilson(landed_all, outcome.size)
    return {
        "score": float(np.mean([s["landing_rate"] for s in scenarios.values()])),
        "ci95": [lo, hi],
        "worst": min(scenarios, key=lambda k: scenarios[k]["landing_rate"]),
        "scenarios": scenarios,
    }


class Benchmark:
    """Compiled once, then flies any number of pilots through the same attempts."""

    def __init__(self, attempts: int = ATTEMPTS):
        self.attempts = attempts
        self.fingerprints = fingerprints(attempts)
        self._run = make_benchmark(attempts)

    def __call__(self, params: ppo.Params, norm: ppo.Normalizer) -> dict[str, Any]:
        result = score(*self._run(params, norm), attempts=self.attempts)
        return {"version": VERSION, "attempts": self.attempts, "fingerprints": self.fingerprints, **result}

    def policy(self, path: Path) -> dict[str, Any]:
        return {"policy": f"{path.parent.name}/{path.name.split('.')[0]}", **self(*load_policy(path))}


def candidates(index: dict[str, Any], top: int) -> list[str]:
    """The checkpoints of a run worth benchmarking: the best by their training exams (each scored with its
    neighbours, as one exam of 24 attempts per scenario is noisy), plus the last one."""
    exams = index["exams"]
    if not exams:
        return []
    inside = [s["key"] for s in index["scenarios"] if s.get("in_training", True)]
    raw = [float(np.mean([e["stats"][k]["landing_rate"] for k in inside])) for e in exams]
    smooth = [float(np.mean(raw[max(i - 1, 0) : i + 2])) for i in range(len(raw))]
    best = sorted(range(len(exams)), key=lambda i: (-smooth[i], -i))[:top]
    return sorted({exams[i]["name"] for i in best} | {exams[-1]["name"]})


def mark_best(run_dir: Path, results: list[dict[str, Any]]) -> dict[str, Any]:
    """Record the results in the run (benchmark.json) and mark the winner as its best model (best_exam)."""
    winner = max(results, key=lambda r: r["score"])
    (run_dir / "benchmark.json").write_text(json.dumps({"best": winner["policy"], "results": results}, indent=1))
    index_path = run_dir / "index.json"
    index = json.loads(index_path.read_text())
    name = winner["policy"].split("/")[-1]
    index["best_exam"] = next(i for i, e in enumerate(index["exams"]) if e["name"] == name)
    index["benchmark"] = {k: winner[k] for k in ("version", "attempts", "fingerprints", "score", "ci95", "worst")}
    index["benchmark"]["scenarios"] = {k: v["landing_rate"] for k, v in winner["scenarios"].items()}
    index_path.write_text(json.dumps(index))
    return winner


def table(results: list[dict[str, Any]]) -> str:
    """Results side by side, one pilot per line."""
    keys = [k for k, _ in suite()]
    lines = [f"{'pilot':40s} {'score':>6s} {'95% CI':>13s}  " + " ".join(f"{k[:8]:>8s}" for k in keys)]
    for r in results:
        lo, hi = r["ci95"]
        rates = " ".join(f"{r['scenarios'][k]['landing_rate']:8.2f}" for k in keys)
        lines.append(f"{r['policy']:40s} {r['score']:6.3f} {lo:6.3f}-{hi:5.3f}  {rates}")
    return "\n".join(lines)

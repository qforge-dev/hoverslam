"""Fly saved policies through the exam scenarios with many more attempts than the training exams, on the
current physics, to pick the best model reliably.

    PYTHONPATH=. uv run python scripts/evaluate.py [--mark] ../public/runs/RUN/exam_0058.policy.bin ...

With --mark, the winner's run index records it as `best_exam`: the viewer opens that run first and its
test mode flies that model.
"""

import json
import sys
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env as E
from rocket import exam, ppo

ATTEMPTS = 200


def load(path: Path) -> tuple[ppo.Params, ppo.Normalizer]:
    layout = json.loads((path.parent / "index.json").read_text())["policy_layout"]
    blob = np.frombuffer(path.read_bytes(), dtype=np.float32)
    parts = {p["name"]: jnp.asarray(blob[p["offset"] : p["offset"] + int(np.prod(p["shape"]))].reshape(p["shape"])) for p in layout}
    nets = {
        net: [{"w": parts[f"{net}.{i}.w"], "b": parts[f"{net}.{i}.b"]} for i in range(3)] for net in ("actor", "critic")
    }
    return nets, ppo.Normalizer(jnp.array(1.0), parts["norm_mean"], parts["norm_var"])


def make_eval():
    table = jnp.asarray(np.repeat(exam.scenario_params(), ATTEMPTS, axis=0))
    n = table.shape[0]
    keys = jax.random.split(jax.random.PRNGKey(7), n)

    @jax.jit
    def run(params, norm):
        envs, obs = jax.vmap(E.reset)(keys, table)

        def body(carry, i):
            envs, obs, ended = carry
            action = ppo.policy_mean(params, ppo.normalize(norm, obs))
            step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
            new_envs, new_obs, _, _ = jax.vmap(E.step)(envs, action, step_keys)
            keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
            envs2 = jax.tree.map(keep, new_envs, envs)
            return (envs2, keep(new_obs, obs), ended | (envs2.outcome != E.FLYING)), None

        (envs, _, _), _ = jax.lax.scan(body, (envs, obs, jnp.zeros(n, bool)), jnp.arange(exam.STEPS))
        return envs.outcome.reshape(len(exam.SCENARIOS), ATTEMPTS) == E.LANDED

    return run


def main() -> None:
    run = make_eval()
    names = [s.key for s in exam.SCENARIOS]
    trained = [i for i, s in enumerate(exam.SCENARIOS) if s.in_training]
    mark = "--mark" in sys.argv
    paths = [Path(a) for a in sys.argv[1:] if a != "--mark"]
    print(f"{'policy':48s} {'trained':>8s}  " + " ".join(f"{k[:8]:>8s}" for k in names))
    scores = {}
    for path in paths:
        rates = np.asarray(run(*load(path))).mean(1)
        scores[path] = rates[trained].mean()
        label = f"{path.parent.name}/{path.name.split('.')[0]}"
        print(f"{label:48s} {scores[path]:8.3f}  " + " ".join(f"{r:8.2f}" for r in rates), flush=True)
    if mark and scores:
        mark_best(max(scores, key=lambda p: scores[p]))


def mark_best(path: Path) -> None:
    index_path = path.parent / "index.json"
    index = json.loads(index_path.read_text())
    name = path.name.split(".")[0]
    index["best_exam"] = next(i for i, e in enumerate(index["exams"]) if e["name"] == name)
    index_path.write_text(json.dumps(index))
    print(f"Best model: {path.parent.name} checkpoint {index['best_exam'] + 1}")


if __name__ == "__main__":
    main()

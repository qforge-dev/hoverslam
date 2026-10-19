"""The shared training code on a toy mission: a cart that must stop on a mark. Any mission's PPO, curriculum,
recorder and benchmark scoring rest on these."""

import json
import math
from pathlib import Path
from typing import NamedTuple

import jax
import jax.numpy as jnp
import numpy as np
from hoverslam_rl import bench, ppo
from hoverslam_rl.recorder import Recorder, policy_blob
from hoverslam_rl.task import Task, sample_params, step_autoreset


class Cart(NamedTuple):
    x: jax.Array
    v: jax.Array
    t: jax.Array
    outcome: jax.Array


def reset(key, params):
    x = params[0] * jax.random.uniform(key, minval=-1, maxval=1)
    env = Cart(x, jnp.zeros(()), jnp.zeros(()), jnp.zeros((), jnp.int32))
    return env, jnp.stack([env.x, env.v])


def step(env, action, key):
    v = jnp.clip(action[0], -1, 1)
    x = env.x + 0.1 * v
    t = env.t + 1
    stopped = (jnp.abs(x) < 0.2) & (jnp.abs(v) < 0.2)
    outcome = jnp.where(stopped, 1, jnp.where(t >= 50, 2, 0)).astype(jnp.int32)
    new = Cart(x, v, t, outcome)
    reward = -0.1 * jnp.abs(x) + jnp.where(outcome == 1, 1.0, 0.0)
    return new, jnp.stack([x, v]), reward, jnp.stack([jnp.abs(x), t])


TOY = Task(
    obs_size=2, action_size=1, outcomes=("flying", "stopped", "timeout"), success="stop", info_names=("miss", "time"),
    reset=reset, step=step, outcome=lambda e: e.outcome, succeeded=lambda e: e.outcome == 1,
    sample_params=lambda k, t, d: sample_params(k, t, d),
)  # fmt: skip
TABLE = jnp.array([[0.5, 2.0, 3.0]])  # one parameter: how far off the mark a cart starts


def test_parameters_are_drawn_between_easy_and_the_range_with_whole_numbers_where_asked():
    table = jnp.array([[1.0, 2.0, 4.0], [1.0, 1.0, 3.0]])
    draws = jax.vmap(lambda k: sample_params(k, table, jnp.float32(0.5), (1,)))(jax.random.split(jax.random.PRNGKey(0), 500))
    assert float(draws[:, 0].min()) >= 1.5 - 1e-6 and float(draws[:, 0].max()) <= 2.5 + 1e-6
    assert np.all(np.asarray(draws[:, 1]) % 1 == 0)
    easy = jax.vmap(lambda k: sample_params(k, table, jnp.float32(0)))(jax.random.split(jax.random.PRNGKey(1), 10))
    assert np.allclose(easy, [1.0, 1.0])


def test_an_ended_episode_restarts_and_reports_its_ending():
    env, _ = reset(jax.random.PRNGKey(0), jnp.array([0.0]))
    out = step_autoreset(TOY, env, jnp.zeros(1), jax.random.PRNGKey(1), TABLE, jnp.float32(0))
    assert int(out.outcome) == 1 and bool(out.done) and float(out.success) == 1
    assert int(out.env.outcome) == 0  # a fresh one


def train_toy(curriculum_step: float, iterations: int = 60, table=TABLE):
    cfg = ppo.Config(num_envs=64, rollout=32, hidden=32)
    iteration = ppo.make_iteration(cfg, table, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    hyper = ppo.hyper_stack([{"learning_rate": 1e-3, "curriculum_threshold": 0.3, "curriculum_step": curriculum_step}])
    returns = []
    for _ in range(iterations):
        ts, m = iteration(ts, hyper, jnp.float32(0))
        returns.append(float(m["stop_rate"][0]))
    return ts, returns


def test_ppo_learns_the_toy():
    _, rates = train_toy(0.0, 80, jnp.array([[2.0, 2.0, 2.0]]))  # always far off the mark: it must drive there
    assert np.mean(rates[-10:]) > np.mean(rates[:10]) + 0.2


def test_the_curriculum_rises_once_enough_attempts_succeed():
    ts, _ = train_toy(0.05, 20)
    assert float(ts.difficulty[0]) > 0


def test_the_normaliser_tracks_mean_and_variance():
    n = ppo.normalizer_init(2)
    data = np.random.default_rng(0).normal([3.0, -1.0], [2.0, 0.5], (5000, 2))
    for chunk in np.split(data, 10):
        n = ppo.normalizer_update(n, jnp.asarray(chunk))
    assert np.allclose(n.mean, [3, -1], atol=0.1) and np.allclose(np.sqrt(n.var), [2, 0.5], atol=0.1)


def test_the_recorder_writes_an_index_and_a_policy_a_browser_can_read(tmp_path: Path):
    params = ppo.init_params(jax.random.PRNGKey(0), 8, 2, 1)
    norm = ppo.normalizer_init(2)
    rec = Recorder(tmp_path / "run", "run", {"a": 1}, {"frame_fields": ["x"]})
    rec.write(iteration=1, steps=10, seconds=1.0, difficulty=0.1, frames=np.zeros((2, 3, 4, 1)), stats={"s": {"r": float("nan")}}, params=params, norm=norm)
    index = json.loads((tmp_path / "run/index.json").read_text())
    assert index["frame_fields"] == ["x"] and index["exams"][0]["stats"]["s"]["r"] is None
    blob, layout = policy_blob(params, norm)
    assert sum(math.prod(p["shape"]) for p in layout) * 4 == len(blob) == (tmp_path / "run/exam_0000.policy.bin").stat().st_size
    loaded, _ = bench.load_policy(tmp_path / "run/exam_0000.policy.bin", 2)
    assert np.allclose(loaded["actor"][0]["w"], params["actor"][0]["w"])


def test_wilson_and_the_headline_interval():
    lo, hi = bench.wilson(50, 100)
    assert lo < 0.5 < hi and math.isclose(lo + hi, 1.0, abs_tol=1e-9)
    assert bench.wilson(0, 100)[0] == 0
    score, (low, high) = bench.headline(np.ones(100, bool), np.zeros(100, bool))
    assert score == 0.5 and low == high == 0.5


def test_candidates_are_the_best_checkpoints_by_their_exams_plus_the_last():
    exams = [{"name": f"exam_{i:04d}", "stats": {"a": {"rate": r}}} for i, r in enumerate([0.1, 0.9, 0.95, 0.2, 0.3])]
    index = {"exams": exams, "scenarios": [{"key": "a"}]}
    assert bench.candidates(index, 1, "rate") == ["exam_0002", "exam_0004"]

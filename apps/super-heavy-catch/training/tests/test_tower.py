"""The tower's pilot (catch/tower.py): the catch task seen from the tower, the booster flown by a frozen pilot."""

import math

import jax
import jax.numpy as jnp
import numpy as np
from rud_rl import ppo

from catch import benchmark, env, tower
from catch.params import vector


def booster_pilot():
    params = ppo.init_params(jax.random.PRNGKey(1), 32, env.OBS_SIZE, env.ACTION_SIZE)
    return params, ppo.normalizer_init(env.OBS_SIZE)


def test_the_tower_s_pilot_sees_and_commands_the_tower():
    task = tower.make_task(*booster_pilot())
    assert (task.obs_size, task.action_size) == (env.TOWER_OBS_SIZE, env.TOWER_ACTION_SIZE)
    assert task.outcomes == env.TASK.outcomes and task.group_names == env.TASK.group_names
    e, obs = task.reset(jax.random.PRNGKey(0), jnp.asarray(vector()))
    assert obs.shape == (env.TOWER_OBS_SIZE,)
    e, obs, reward, info = jax.jit(task.step)(e, jnp.zeros(env.TOWER_ACTION_SIZE), jax.random.PRNGKey(1))
    assert obs.shape == (env.TOWER_OBS_SIZE,) and np.isfinite(float(reward)) and info.shape == (len(env.TASK.info_names),)


def test_a_tower_pilot_that_does_what_the_scripted_tower_does_flies_exactly_as_the_booster_s_task():
    """The same world, the same booster pilot: whichever of the two learns, the flight is the same."""
    params, norm = booster_pilot()
    task = tower.make_task(params, norm)
    booster_step, tower_step = jax.jit(env.step), jax.jit(task.step)
    a, _ = env.reset(jax.random.PRNGKey(5), jnp.asarray(vector()))
    b = a
    for k in range(40):
        key = jax.random.PRNGKey(100 + k)
        a, *_ = booster_step(a, ppo.policy_mean(params, ppo.normalize(norm, tower.booster_observation(a))), key)
        b, *_ = tower_step(b, env.scripted_tower(env.tower_observation(b)), key)
    for x, y in zip(jax.tree.leaves(a), jax.tree.leaves(b)):
        assert np.array_equal(np.asarray(x), np.asarray(y))


def test_a_tiny_benchmark_flies_and_scores_a_tower_pilot():
    tester = benchmark.Benchmark(scale=0.002, chunk=64, task=tower.make_task(*booster_pilot()))
    params = ppo.init_params(jax.random.PRNGKey(0), 32, env.TOWER_OBS_SIZE, env.TOWER_ACTION_SIZE)
    result = tester(params, ppo.normalizer_init(env.TOWER_OBS_SIZE))
    assert 0 <= result["score"] <= 1
    assert math.isclose(result["score"], (result["realistic"]["catch_rate"] + result["ladder_rate"]) / 2)

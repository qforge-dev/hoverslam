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


def test_a_tower_pilot_that_adds_nothing_to_the_whole_scripted_tower_flies_exactly_as_the_booster_s_task():
    """The same world, the same booster pilot: a tower's pilot adding nothing to the scripted tower flies as that does."""
    params, norm = booster_pilot()
    task = tower.make_task(params, norm, script_share=1.0)
    booster_step, tower_step = jax.jit(env.step), jax.jit(task.step)
    a, _ = env.reset(jax.random.PRNGKey(5), jnp.asarray(vector()))
    b = a
    for k in range(40):
        key = jax.random.PRNGKey(100 + k)
        a, *_ = booster_step(a, ppo.policy_mean(params, ppo.normalize(norm, tower.booster_observation(a))), key)
        b, *_ = tower_step(b, jnp.zeros(env.TOWER_ACTION_SIZE), key)
    for x, y in zip(jax.tree.leaves(a), jax.tree.leaves(b)):
        assert np.array_equal(np.asarray(x), np.asarray(y))


def test_a_large_command_overrides_the_scripted_tower():
    """Arms told to open at full strength stay open, whatever the scripted tower says."""
    task = tower.make_task(*booster_pilot(), script_share=1.0)
    step = jax.jit(task.step)
    e, _ = env.place(jnp.asarray(vector()), pos=[0.0, 0.0, 3000.0], vel=(0.0, 0.0, -10.0), quat=[1.0, 0.0, 0.0, 0.0], arm_open=(0.5, 0.5))
    for k in range(20):
        e, *_ = step(e, jnp.array([0.0, -2.0, -2.0]), jax.random.PRNGKey(k))
    assert float(e.world.arm_open.min()) > 0.5


def test_a_tower_pilot_on_its_own_commands_the_tower_itself():
    """By default the pilot commands the tower alone: commanding nothing leaves the arms open, where they start."""
    step = jax.jit(tower.make_task(*booster_pilot()).step)
    e, _ = env.place(jnp.asarray(vector()), pos=[0.0, 0.0, 3000.0], vel=(0.0, 0.0, -10.0), quat=[1.0, 0.0, 0.0, 0.0])
    for k in range(10):
        e, *_ = step(e, jnp.zeros(env.TOWER_ACTION_SIZE), jax.random.PRNGKey(k))
    assert float(e.world.arm_open.min()) > 0.99  # only the actuators' noise moves them


def test_the_frozen_booster_is_not_thrown_by_inputs_it_never_saw_change():
    """A booster pilot whose carriage inputs never varied (a spread of 1e-8) is barely moved by the carriage moving."""
    _, norm = booster_pilot()
    still = ppo.Normalizer(norm.count, norm.mean, norm.var.at[50:52].set(1e-8))
    steady = tower.steady(still)
    obs = jnp.zeros(env.OBS_SIZE)
    moved = obs.at[50].set(0.01).at[51].set(0.0025)  # the carriage 10 cm up, rising at 2.5 mm/s
    assert float(jnp.abs(ppo.normalize(still, moved) - ppo.normalize(still, obs)).max()) == 10  # clipped: the trouble
    assert float(jnp.abs(ppo.normalize(steady, moved) - ppo.normalize(steady, obs)).max()) < 0.02


def test_a_tiny_benchmark_flies_and_scores_a_tower_pilot():
    tester = benchmark.Benchmark(scale=0.002, chunk=64, task=tower.make_task(*booster_pilot()))
    params = ppo.init_params(jax.random.PRNGKey(0), 32, env.TOWER_OBS_SIZE, env.TOWER_ACTION_SIZE)
    result = tester(params, ppo.normalizer_init(env.TOWER_OBS_SIZE))
    assert 0 <= result["score"] <= 1
    assert math.isclose(result["score"], (result["realistic"]["catch_rate"] + result["ladder_rate"]) / 2)


def test_a_booster_flies_beside_a_learned_tower_as_it_flew_in_that_tower_s_training():
    """The same world, the same two pilots: whichever of them the task is for, the flight is the same."""
    booster, booster_norm = booster_pilot()
    tower_params = ppo.init_params(jax.random.PRNGKey(2), 32, env.TOWER_OBS_SIZE, env.TOWER_ACTION_SIZE)
    tower_norm = ppo.normalizer_init(env.TOWER_OBS_SIZE)
    towers, boosters = jax.jit(tower.make_task(booster, booster_norm).step), jax.jit(tower.booster_task(tower_params, tower_norm).step)
    steady = tower.steady(booster_norm)
    a, _ = env.reset(jax.random.PRNGKey(7), jnp.asarray(vector()))
    b = a
    for k in range(30):
        key = jax.random.PRNGKey(200 + k)
        a, *_ = towers(a, ppo.policy_mean(tower_params, ppo.normalize(tower_norm, env.tower_observation(a))), key)
        b, *_ = boosters(b, ppo.policy_mean(booster, ppo.normalize(steady, tower.booster_observation(b))), key)
    for x, y in zip(jax.tree.leaves(a), jax.tree.leaves(b)):
        assert np.allclose(np.asarray(x), np.asarray(y))

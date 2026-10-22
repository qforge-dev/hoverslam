"""The tower's pilot: it drives the carriage and both arms (TOWER_ACTIONS) to meet a booster flown by a trained
booster pilot, frozen. The first step towards two pilots learning together (docs/plans/super-heavy-catch.md, Phase 3):
one pilot learns at a time, with the shared trainer, against the other held fixed.

The tower's task is the catch task seen from the tower: it sees what the tower's computer sees (TOWER_OBSERVATION),
commands the tower, and is paid the same as the booster, endings and all, so both want the same catch. Its world, its
curriculum and its exam are the booster's; only who learns changes.

The pilot commands the tower itself: the tower it learns is fully its own. Started from nothing, moving the carriage
and arms at random, it struck the arms in two attempts of three and caught nothing in its first minutes (tower1smoke,
2026-10-22). To start it from a tower that catches, its command can be added to SCRIPT_SHARE of the scripted tower's
(env.scripted_tower; the sum clipped to the tower's -1..1), a share trained down from 1 to 0 in stages
(app.py::tower_fade), so that the pilot finishes on its own.
"""

import dataclasses

import jax
import jax.numpy as jnp
from rud_rl import ppo
from rud_rl.task import Task

from catch import env as E
from catch.physics import CONTROL_DT, LATENCY_SLOTS, p_

# Inputs the booster's pilot never saw change while it trained keep a near-zero spread in its normaliser: the carriage
# (6.6e-8) and its rate (1.4e-5), which the scripted tower always held still. Divided by that, a tower's pilot moving
# the carriage 2 mm/s handed the frozen booster inputs clipped at 10 standard deviations, and it flew off: no catch in
# the first 15 minutes of two runs (tower3alone, tower4, 2026-10-22). Such inputs are given a spread of 1 instead.
STILL = 1e-4


def steady(norm: ppo.Normalizer) -> ppo.Normalizer:
    """The frozen booster's normaliser with every input it never saw vary given a spread of 1."""
    return ppo.Normalizer(norm.count, norm.mean, jnp.where(norm.var < STILL, 1.0, norm.var))


def booster_observation(env: E.Env) -> jax.Array:
    """What the booster's computer sees now, after its sensors' latency (as `env.step` returns it)."""
    delay = jnp.clip(jnp.round(p_(env.world.params, "sensor_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    return E.observe(env.obs_buffer, env.tick, env.steps, delay)


def make_task(booster: ppo.Params, booster_norm: ppo.Normalizer, script_share: float = 0.0) -> Task:
    """The tower's task, the booster flown by the given pilot's mean action (as its exams and the benchmark fly it);
    the tower's pilot commands the tower itself, its command added to SCRIPT_SHARE of the scripted tower's if not 0."""
    booster_norm = steady(booster_norm)

    def booster_action(env: E.Env) -> jax.Array:
        return ppo.policy_mean(booster, ppo.normalize(booster_norm, booster_observation(env)))

    def command(env: E.Env, correction: jax.Array) -> jax.Array:
        return jnp.clip(script_share * E.scripted_tower(E.tower_observation(env)) + correction, -1.0, 1.0)

    def reset(key: jax.Array, params: jax.Array) -> tuple[E.Env, jax.Array]:
        env, _ = E.reset(key, params)
        return env, E.tower_observation(env)

    def step(env: E.Env, action: jax.Array, key: jax.Array) -> tuple[E.Env, jax.Array, jax.Array, jax.Array]:
        new_env, _, reward, info = E.step_with_tower(env, booster_action(env), command(env, action), key)
        return new_env, E.tower_observation(new_env), reward, info

    return dataclasses.replace(E.TASK, obs_size=E.TOWER_OBS_SIZE, action_size=E.TOWER_ACTION_SIZE, reset=reset, step=step)


def booster_task(tower: ppo.Params, tower_norm: ppo.Normalizer) -> Task:
    """The booster's task with the tower driven by a learned tower's pilot (its mean command), frozen: how a booster
    pilot flies beside the tower trained to catch it (app.py::rerecord films a run's exams this way). A booster pilot
    flying it should see its never-moving inputs at their own scale (steady), as the tower's training gave them."""

    def tower_command(env: E.Env) -> jax.Array:
        return jnp.clip(ppo.policy_mean(tower, ppo.normalize(tower_norm, E.tower_observation(env))), -1.0, 1.0)

    def step(env: E.Env, action: jax.Array, key: jax.Array) -> tuple[E.Env, jax.Array, jax.Array, jax.Array]:
        return E.step_with_tower(env, action, tower_command(env), key)

    return dataclasses.replace(E.TASK, step=step)

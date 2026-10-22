"""The tower's pilot: it drives the carriage and both arms (TOWER_ACTIONS) to meet a booster flown by a trained
booster pilot, frozen. The first step towards two pilots learning together (docs/plans/super-heavy-catch.md, Phase 3):
one pilot learns at a time, with the shared trainer, against the other held fixed.

The tower's task is the catch task seen from the tower: it sees what the tower's computer sees (TOWER_OBSERVATION),
commands the tower, and is paid the same as the booster, endings and all, so both want the same catch. Its world, its
curriculum and its exam are the booster's; only who learns changes.

Its command is a correction to the scripted tower's (env.scripted_tower), not a command of its own: a new pilot, its
output near zero, flies the scripted tower and catches as often as that does, then learns where to do better. Started
from nothing, moving the carriage and arms at random, it struck the arms in two attempts of three and caught nothing
(tower1smoke, 2026-10-22). It can still override the rule wholly: the sum is clipped to the tower's -1..1. With
SCRIPTED off the pilot's command is the tower's own, as a fully learned tower's would be.
"""

import dataclasses

import jax
import jax.numpy as jnp
from rud_rl import ppo
from rud_rl.task import Task

from catch import env as E
from catch.physics import CONTROL_DT, LATENCY_SLOTS, p_


def booster_observation(env: E.Env) -> jax.Array:
    """What the booster's computer sees now, after its sensors' latency (as `env.step` returns it)."""
    delay = jnp.clip(jnp.round(p_(env.world.params, "sensor_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    return E.observe(env.obs_buffer, env.tick, env.steps, delay)


def make_task(booster: ppo.Params, booster_norm: ppo.Normalizer, scripted: bool = True) -> Task:
    """The tower's task, the booster flown by the given pilot's mean action (as its exams and the benchmark fly it);
    the tower's pilot corrects the scripted tower (SCRIPTED) or commands the tower itself."""

    def booster_action(env: E.Env) -> jax.Array:
        return ppo.policy_mean(booster, ppo.normalize(booster_norm, booster_observation(env)))

    def command(env: E.Env, correction: jax.Array) -> jax.Array:
        base = E.scripted_tower(E.tower_observation(env)) if scripted else jnp.zeros_like(correction)
        return jnp.clip(base + correction, -1.0, 1.0)

    def reset(key: jax.Array, params: jax.Array) -> tuple[E.Env, jax.Array]:
        env, _ = E.reset(key, params)
        return env, E.tower_observation(env)

    def step(env: E.Env, action: jax.Array, key: jax.Array) -> tuple[E.Env, jax.Array, jax.Array, jax.Array]:
        new_env, _, reward, info = E.step_with_tower(env, booster_action(env), command(env, action), key)
        return new_env, E.tower_observation(new_env), reward, info

    return dataclasses.replace(E.TASK, obs_size=E.TOWER_OBS_SIZE, action_size=E.TOWER_ACTION_SIZE, reset=reset, step=step)

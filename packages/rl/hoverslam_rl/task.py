"""A mission as the trainer sees it: the sizes of its observations and actions, and its environment's functions.

Every function works on ONE environment and is `vmap`ed by the trainer. An environment is any pytree.
"""

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any, NamedTuple

import jax
import jax.numpy as jnp


@dataclass(frozen=True)
class Task:
    obs_size: int
    action_size: int
    # How an attempt can end; index 0 is "still flying".
    outcomes: tuple[str, ...]
    # What a successful attempt is called in the metrics, e.g. "landing" or "catch": logged as <success>_rate.
    success: str
    # The fields of the info vector each step returns, averaged over successful attempts in the metrics.
    info_names: tuple[str, ...]
    # (key, params) -> (env, obs)
    reset: Callable[[jax.Array, jax.Array], tuple[Any, jax.Array]]
    # (env, action, key) -> (env, obs, reward, info)
    step: Callable[[Any, jax.Array, jax.Array], tuple[Any, jax.Array, jax.Array, jax.Array]]
    # env -> outcome code (0 while flying)
    outcome: Callable[[Any], jax.Array]
    # env -> 1 when the attempt that just ended succeeded
    succeeded: Callable[[Any], jax.Array]
    # (key, table [params, 3], difficulty) -> params
    sample_params: Callable[[jax.Array, jax.Array, jax.Array], jax.Array]


class Step(NamedTuple):
    env: Any
    obs: jax.Array
    reward: jax.Array
    done: jax.Array
    outcome: jax.Array  # outcome of the episode that just ended (0 if none ended)
    success: jax.Array  # 1 on a successful ending
    info: jax.Array


def step_autoreset(task: Task, env, action: jax.Array, key: jax.Array, table: jax.Array, difficulty: jax.Array) -> Step:
    """Step, and start a fresh episode with newly drawn parameters when this one ended.

    Each new episode draws its own difficulty: mostly spread from easy up to the curriculum level, so earlier
    skills keep being practised, and sometimes a notch above it, as a preview of what comes next.
    """
    k_step, k_params, k_reset, k_mix, k_level = jax.random.split(key, 5)
    env, obs, reward, info = task.step(env, action, k_step)
    outcome = task.outcome(env)
    done = outcome != 0
    stretch = jax.random.uniform(k_mix) < 0.15
    spread = difficulty * jnp.sqrt(jax.random.uniform(k_level))
    episode_difficulty = jnp.where(stretch, jnp.minimum(difficulty + 0.25, 1.0), spread)
    fresh, fresh_obs = task.reset(k_reset, task.sample_params(k_params, table, episode_difficulty))
    out_env = jax.tree.map(lambda a, b: jnp.where(done, a, b), fresh, env)
    out_obs = jnp.where(done, fresh_obs, obs)
    return Step(
        env=out_env,
        obs=out_obs,
        reward=reward,
        done=done,
        outcome=outcome,
        success=(done & task.succeeded(env)).astype(jnp.float32),
        info=info,
    )


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array, integers: tuple[int, ...] = ()) -> jax.Array:
    """Draw one parameter vector: easy + difficulty * (U(lo, hi) - easy); INTEGERS (indices) are rounded."""
    easy, lo, hi = table[:, 0], table[:, 1], table[:, 2]
    u = lo + (hi - lo) * jax.random.uniform(key, (table.shape[0],))
    value = easy + difficulty * (u - easy)
    for i in integers:
        value = value.at[i].set(jnp.round(value[i]))
    return value

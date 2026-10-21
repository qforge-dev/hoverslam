"""A mission as the trainer sees it: the sizes of its observations and actions, its environment's functions, and how
its parameters group into curriculum sliders.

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
    # (key, table [params, 3], difficulty: scalar or one per parameter) -> params
    sample_params: Callable[[jax.Array, jax.Array, jax.Array], jax.Array]
    # The curriculum's sliders: each parameter's slider index, and the sliders' names. One slider moves every
    # parameter together; several let each part of the world (where attempts start, the weather, faults...) grow
    # harder on its own, as the pilot masters it.
    # (done, fresh env, env) -> the env to go on with: FRESH where the attempt ended. None: every leaf selected
    # whole, which copies all of an env's state every step; a task with a long observation history can write just
    # what changed.
    restart: Callable[[jax.Array, Any, Any], Any] | None = None
    groups: tuple[int, ...] = ()
    group_names: tuple[str, ...] = ("all",)
    # How far each slider's probe and step reach, as a share of the trainer's (1 each when empty). A slider whose
    # range spans far more than the others' moves in finer steps, so its next notch is never out of reach.
    paces: tuple[float, ...] = ()


@dataclass(frozen=True)
class Mix:
    """How a curriculum draws each new attempt.

    full    up to this share flies the whole real mission, every slider at 1, so the pilot learns what it is working
            towards and nothing it masters later comes as a surprise. The share grows with what the pilot has learnt:
            none before any slider has moved, all of it once the sliders' peaks average `full_from`. Real missions
            the pilot cannot yet fly only crash, and their returns drown the easier attempts' lessons: let in at a
            fifth of the way (a 20% share once the peaks averaged 0.2), they stalled every slider of a Super Heavy
            pilot within the hour;
    review  this share draws each slider anywhere below its level, so earlier skills keep being practised;
    rest    the frontier: every slider at its level, one of them (the probe) a notch above (times the slider's pace).
            How often probe attempts of a slider succeed decides whether that slider moves on.
    """

    full: float = 0.1
    full_from: float = 0.6
    review: float = 0.3
    probe: float = 0.05

    def full_share(self, peak: jax.Array, full: jax.Array | float | None = None) -> jax.Array:
        """The share of full missions for sliders that have reached these peaks (up to FULL, by default `full`)."""
        return (self.full if full is None else full) * jnp.clip(jnp.mean(peak) / self.full_from, 0.0, 1.0)


class Step(NamedTuple):
    env: Any
    obs: jax.Array
    reward: jax.Array
    done: jax.Array
    outcome: jax.Array  # outcome of the episode that just ended (0 if none ended)
    success: jax.Array  # 1 on a successful ending
    info: jax.Array
    tag: jax.Array  # what the episode that just ended was: a probed slider, -1 review, len(sliders) full mission
    next_tag: jax.Array  # the same for the episode now flying


def group_index(task: Task, count: int) -> jax.Array:
    """Each parameter's slider (all on slider 0 when the task names none)."""
    return jnp.asarray(task.groups if task.groups else (0,) * count, jnp.int32)


def slider_paces(task: Task) -> jax.Array:
    """Each slider's pace (Task.paces), 1 for every slider when the task sets none."""
    return jnp.asarray(task.paces if task.paces else (1.0,) * len(task.group_names), jnp.float32)


def draw_levels(
    key: jax.Array, levels: jax.Array, mix: Mix, full: jax.Array, paces: jax.Array | None = None
) -> tuple[jax.Array, jax.Array]:
    """(difficulty per slider, tag) for a new attempt, drawn as Mix describes, with this share of full missions."""
    k_mode, k_spread, k_probe = jax.random.split(key, 3)
    sliders = levels.shape[0]
    paces = jnp.ones(sliders) if paces is None else paces
    u = jax.random.uniform(k_mode)
    probe = jax.random.randint(k_probe, (), 0, sliders)
    frontier = levels.at[probe].set(jnp.minimum(levels[probe] + mix.probe * paces[probe], 1.0))
    review = levels * jnp.sqrt(jax.random.uniform(k_spread, (sliders,)))
    whole = jnp.ones_like(levels)
    is_full = u < full
    is_review = (u >= full) & (u < full + mix.review)
    chosen = jnp.where(is_full, whole, jnp.where(is_review, review, frontier))
    tag = jnp.where(is_full, sliders, jnp.where(is_review, -1, probe))
    return chosen, tag.astype(jnp.int32)


def step_autoreset(
    task: Task, env, tag: jax.Array, action: jax.Array, key: jax.Array, table: jax.Array, levels: jax.Array, mix: Mix, full: jax.Array
) -> Step:
    """Step, and start a fresh attempt, drawn by the curriculum (draw_levels), when this one ended."""
    k_step, k_params, k_reset, k_levels = jax.random.split(key, 4)
    env, obs, reward, info = task.step(env, action, k_step)
    outcome = task.outcome(env)
    done = outcome != 0
    chosen, fresh_tag = draw_levels(k_levels, levels, mix, full, slider_paces(task))
    per_param = chosen[group_index(task, table.shape[0])]
    fresh, fresh_obs = task.reset(k_reset, task.sample_params(k_params, table, per_param))
    out_env = task.restart(done, fresh, env) if task.restart else jax.tree.map(lambda a, b: jnp.where(done, a, b), fresh, env)
    out_obs = jnp.where(done, fresh_obs, obs)
    return Step(
        env=out_env,
        obs=out_obs,
        reward=reward,
        done=done,
        outcome=outcome,
        success=(done & task.succeeded(env)).astype(jnp.float32),
        info=info,
        tag=tag,
        next_tag=jnp.where(done, fresh_tag, tag),
    )


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array, integers: tuple[int, ...] = ()) -> jax.Array:
    """Draw one parameter vector: easy + difficulty * (U(lo, hi) - easy), the difficulty one for all parameters or one
    per parameter; INTEGERS (indices) are rounded."""
    easy, lo, hi = table[:, 0], table[:, 1], table[:, 2]
    u = lo + (hi - lo) * jax.random.uniform(key, (table.shape[0],))
    value = easy + difficulty * (u - easy)
    for i in integers:
        value = value.at[i].set(jnp.round(value[i]))
    return value

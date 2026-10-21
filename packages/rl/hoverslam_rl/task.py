"""A mission as the trainer sees it: the sizes of its observations and actions, its environment's functions, how its
parameters group into curriculum sliders, and where its training differs from the package's defaults.

Every function works on ONE environment and is `vmap`ed by the trainer. An environment is any pytree.
"""

from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any, NamedTuple

import jax
import jax.numpy as jnp

from hoverslam_rl.curriculum import Curriculum, Mix, Sliders, draw_levels, slider_paces  # noqa: F401 (re-exported)


@dataclass(frozen=True)
class Guards:
    """How the trainer keeps non-finite numbers out of a pilot. The defaults are this package's; Falcon 9 keeps the
    update it trained with before the package existed (its environment cleans its own output)."""

    clean_inputs: bool = True  # clip and clean the observations, rewards and info an environment returns
    zero_nan_gradients: bool = True  # a NaN gradient (a bad minibatch) is zeroed before it can reach the weights
    bound_ratios: bool = True  # an update's probability ratios come from log-ratios clipped to ±20
    skip_nonfinite: bool = False  # an update with any non-finite step is skipped whole
    # The loss sees the exploration noise clipped into its range (ppo.LOG_STD_RANGE). Off, it sees the noise as it is:
    # kept in range by the projection after each update alone, the loss's gradient reaches noise at the cap in full.
    clip_noise_in_loss: bool = True


@dataclass(frozen=True)
class Task:
    obs_size: int
    action_size: int
    # How an attempt can end; index 0 is "still flying".
    outcomes: tuple[str, ...]
    # What a successful attempt is called in the metrics, e.g. "landing" or "catch": logged as <success>_rate.
    success: str
    # The fields of the info vector each step returns (its first ones), averaged over successful attempts in the
    # metrics.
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
    # (done, fresh env, env) -> the env to go on with: FRESH where the attempt ended. None: every leaf selected
    # whole, which copies all of an env's state every step; a task with a long observation history can write just
    # what changed.
    restart: Callable[[jax.Array, Any, Any], Any] | None = None
    # The curriculum's sliders: each parameter's slider index, and the sliders' names. One slider moves every
    # parameter together; several let each part of the world (where attempts start, the weather, faults...) grow
    # harder on its own, as the pilot masters it.
    groups: tuple[int, ...] = ()
    group_names: tuple[str, ...] = ("all",)
    # How far each slider's probe and step reach, as a share of the trainer's (1 each when empty). A slider whose
    # range spans far more than the others' moves in finer steps, so its next notch is never out of reach.
    paces: tuple[float, ...] = ()
    curriculum: Curriculum = field(default_factory=Sliders)
    # (key, params) -> params: a change to every training attempt's drawn parameters (not the exams'), e.g. practice
    # on weak spots. None: none.
    practice: Callable[[jax.Array, jax.Array], jax.Array] | None = None
    # The settings every agent starts from, which its own override (ppo.HYPER_DEFAULTS when None). Every setting the
    # curriculum reads must be here.
    hyper: dict[str, float] | None = None
    guards: Guards = field(default_factory=Guards)


class Step(NamedTuple):
    env: Any
    obs: jax.Array
    reward: jax.Array
    done: jax.Array
    outcome: jax.Array  # outcome of the episode that just ended (0 if none ended)
    success: jax.Array  # 1 on a successful ending
    info: jax.Array
    tag: jax.Array  # what the episode that just ended was for (the curriculum's tag: a probed slider, -1 for none...)
    next_tag: jax.Array  # the same for the episode now flying


def group_index(task: Task, count: int) -> jax.Array:
    """Each parameter's slider (all on slider 0 when the task names none)."""
    return jnp.asarray(task.groups if task.groups else (0,) * count, jnp.int32)


def step_autoreset(task: Task, env, tag: jax.Array, action: jax.Array, key: jax.Array, table: jax.Array, levels: jax.Array, setting: jax.Array) -> Step:
    """Step, and start a fresh attempt, drawn by the curriculum (with this iteration's SETTING), when this one ended."""
    k_step, k_params, k_reset, k_levels = jax.random.split(key, 4)
    env, obs, reward, info = task.step(env, action, k_step)
    outcome = task.outcome(env)
    done = outcome != 0
    chosen, fresh_tag = task.curriculum.draw(k_levels, levels, setting, task)
    per_param = chosen[group_index(task, table.shape[0])]
    params = task.sample_params(k_params, table, per_param)
    if task.practice is not None:
        params = task.practice(jax.random.fold_in(k_params, 1), params)
    fresh, fresh_obs = task.reset(k_reset, params)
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

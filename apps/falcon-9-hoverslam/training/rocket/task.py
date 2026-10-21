"""The landing as the shared trainer (rud_rl) sees it: the environment's functions, the curriculum's dials, and
the PPO settings and guards Falcon 9 pilots train with.

The environment itself (rocket/env.py, with rocket/physics.py and rocket/params.py) is left as it is: the benchmark's
physics fingerprint is taken from those files' source.
"""

from dataclasses import dataclass
from typing import Any

import jax
import jax.numpy as jnp
from rud_rl.curriculum import Levels
from rud_rl.task import Guards, Task
from rud_rl.task import sample_params as _sample

from rocket import env as E
from rocket.params import INDEX, INTEGERS

HYPER_DEFAULTS = {
    "learning_rate": 3e-4,
    "entropy": 1e-3,
    "gamma": E.GAMMA,  # the shaping in env.step is built for this discount
    "curriculum_threshold": 0.5,  # raise a curriculum dial when this share of its probe attempts lands
    "curriculum_step": 0.01,
    "lr_decay": 1.0,  # the learning rate eases down to this share of itself by the end of the run (1: constant)
    "dials": 1.0,  # 1: a curriculum dial per group of the world (env.CURRICULUM); 0: one dial for all of it
    "max_noise": 1.0,  # a ceiling on the exploration noise (action std); above 0.5 the projection's own cap holds
}

# The update Falcon 9 pilots have always trained with. Its environment cleans its own output (env.step), so the
# trainer takes it as it is; an update with any non-finite step is skipped whole; and the loss sees the exploration
# noise as it is, kept in range by the projection after each update. A clip inside the loss has no gradient beyond
# its bound: cont7s's best had six of its ten actions (the gimbal and the fins among them) stuck at the cap for good,
# and continued training only declined from there.
GUARDS = Guards(clean_inputs=False, zero_nan_gradients=False, bound_ratios=False, skip_nonfinite=True, clip_noise_in_loss=False)

PROBE_ATTEMPTS = 500  # probe attempts that end before a curriculum dial is judged
# The dials move as a band: none may be more than this above the slowest. A dial that runs ahead makes every other
# group's probe a test of everything at once: with the start easy, the sea, sensors, engine and booster raced to the
# top and start probes met them all at full strength; with the start leading, it raced to the top and sea probes
# met full-range starts. Either way the dial left behind never moved, and its group was never practised.
DIAL_BAND = 0.25


def update_dials(
    levels: jax.Array,
    probes: jax.Array,
    done: jax.Array,
    landed: jax.Array,
    probe: jax.Array,
    threshold: jax.Array,
    step: jax.Array,
    attempts: int = 0,
) -> tuple[jax.Array, jax.Array]:
    """The curriculum dials after a rollout: (levels, probe counts [dials, 2] of ended and landed). Each dial is judged
    on its own probes alone, attempts with its group a notch above its level and every other group at or below theirs,
    once PROBE_ATTEMPTS (or ATTEMPTS) of them have ended: up a step when more than `threshold` of them land, down half
    a step when landings fall well short (below threshold - 0.15), so a pilot the conditions outran can recover instead
    of collapsing. The dials stay in a band: none more than DIAL_BAND above the slowest."""
    groups = jnp.arange(levels.shape[0])
    mine = done[..., None] & (probe[..., None] == groups)
    ended = mine.reshape(-1, levels.shape[0]).sum(0)
    won = (mine & landed[..., None]).reshape(-1, levels.shape[0]).sum(0)
    probes = probes + jnp.stack([ended, won], axis=-1)
    judged = probes[:, 0] >= (attempts or PROBE_ATTEMPTS)
    rate = probes[:, 1] / jnp.maximum(probes[:, 0], 1)
    up = judged & (rate > threshold)
    down = judged & (rate < threshold - 0.15)
    levels = jnp.where(up, jnp.minimum(levels + step, 1.0), levels)
    levels = jnp.where(down, jnp.maximum(levels - 0.5 * step, 0.0), levels)
    levels = jnp.minimum(levels, levels.min() + DIAL_BAND)
    return levels, jnp.where(judged[:, None], 0.0, probes)


@dataclass(frozen=True)
class Dials:
    """Falcon 9's curriculum (rud_rl.curriculum.Curriculum): a dial per group of the world (env.CURRICULUM), each
    judged on its own probes (update_dials), with previews and whole-range draws (env.curriculum_levels); or, with the
    `dials` setting at 0, one dial for all of it, up when enough of every attempt lands, down when landings fall well
    short. Reads the agent settings dials, curriculum_threshold and curriculum_step."""

    levels_metric: str = "level_"

    def setting(self, peak: jax.Array, hyper: dict[str, jax.Array]) -> jax.Array:
        return hyper["dials"]

    def draw(self, key: jax.Array, levels: jax.Array, setting: jax.Array, task: Task) -> tuple[jax.Array, jax.Array]:
        return E.curriculum_levels(key, levels, setting)

    def judge(
        self, levels: Levels, done: jax.Array, success: jax.Array, tag: jax.Array, hyper: dict[str, jax.Array], task: Task, evidence: int
    ) -> tuple[Levels, dict[str, Any]]:
        landed = success > 0
        threshold, step = hyper["curriculum_threshold"], hyper["curriculum_step"]
        dial_levels, probes = update_dials(
            levels.difficulty, jnp.stack([levels.flown, levels.won], axis=-1), done, landed, tag, threshold, step, evidence
        )
        # One dial for all: up when enough of every attempt lands, down when landings fall well short.
        finished = done.sum()
        landing_rate = landed.sum() / jnp.maximum(finished, 1)
        one = levels.difficulty.mean()
        up = (finished > 0) & (landing_rate > threshold)
        down = (finished > 0) & (landing_rate < threshold - 0.15)
        one = jnp.where(up, jnp.minimum(one + step, 1.0), one)
        one = jnp.where(down, jnp.maximum(one - 0.5 * step, 0.0), one)
        difficulty = jnp.where(hyper["dials"] > 0.5, dial_levels, jnp.full_like(levels.difficulty, one))
        new = Levels(difficulty, jnp.maximum(levels.peak, difficulty), probes[:, 1], probes[:, 0])
        return new, {"level_": levels.difficulty}


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array) -> jax.Array:
    """env.sample_params with one difficulty for every parameter or one per parameter (as the trainer draws them)."""
    return E.feasible_start(_sample(key, table, difficulty, tuple(INDEX[n] for n in INTEGERS)))


def restart(done: jax.Array, fresh: E.Env, env: E.Env) -> E.Env:
    """The environment to go on with after a step: FRESH where the attempt ended, else ENV (as env.step_autoreset).
    A new attempt starts its ring with its first frame in slot 0: one frame written, not a whole fresh buffer."""
    pick = lambda a, b: jnp.where(done, a, b)
    slot = jnp.where(done, 0, env.steps % E.BUFFER_SLOTS)
    frame = pick(fresh.obs_buffer[0], env.obs_buffer[env.steps % E.BUFFER_SLOTS])
    return E.Env(
        world=jax.tree.map(pick, fresh.world, env.world),
        obs_buffer=env.obs_buffer.at[slot].set(frame),
        potential=pick(fresh.potential, env.potential),
        outcome=pick(fresh.outcome, env.outcome),
        steps=pick(fresh.steps, env.steps),
        probe=pick(fresh.probe, env.probe),
    )


def make_task(focus: E.Focus | None = None) -> Task:
    """The landing, with practice on weak spots (env.make_focus) when FOCUS is given."""
    return Task(
        obs_size=E.OBS_SIZE,
        action_size=E.ACTION_SIZE,
        outcomes=E.OUTCOMES,
        success="landing",
        info_names=("miss_distance", "touchdown_speed"),
        reset=E.reset,
        step=E.step,
        outcome=lambda env: env.outcome,
        succeeded=lambda env: env.outcome == E.LANDED,
        sample_params=sample_params,
        restart=restart,
        groups=tuple(int(g) for g in E.GROUP),
        group_names=E.CURRICULUM,
        curriculum=Dials(),
        practice=None if focus is None else (lambda key, params: E.focus_params(key, params, focus)),
        hyper=HYPER_DEFAULTS,
        guards=GUARDS,
    )


TASK = make_task()

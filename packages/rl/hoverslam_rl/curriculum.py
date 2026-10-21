"""Self-paced curricula: how hard each new training attempt is, and how that moves with what the pilot masters.

A curriculum keeps a level per slider (a group of the world's parameters, Task.groups). It draws each new attempt's
difficulty per slider, tagged with what the attempt is for (a probed slider, or -1 for none), and after every rollout
judges the sliders on how their attempts fared. `Sliders` is this package's; a mission may bring its own (Falcon 9
keeps the dials it trained with before this package existed).
"""

from dataclasses import dataclass
from typing import TYPE_CHECKING, Any, NamedTuple, Protocol

import jax
import jax.numpy as jnp

if TYPE_CHECKING:
    from hoverslam_rl.task import Task

# Sliders never fall below this share of the highest level they reached: a bad stretch slows the curriculum instead
# of sending the pilot back to the start, where it would unlearn what it had mastered.
CURRICULUM_FLOOR = 0.8
# No slider may run more than this above the slowest: they move as a band. From short, easy starts the weather, the
# vehicle and the catch's limits barely matter, so their sliders raced to 1 while the start lagged; every attempt then
# met everything at full strength at once and pilots collapsed, unlearning what they had mastered (three Super Heavy
# pilots, 20-35 minutes in). A slider left behind now holds the others back (as Falcon 9's dials).
CURRICULUM_BAND = 0.25
# Probe attempts a slider pools, over as many iterations as it takes, before its level may move. With the few dozen
# an iteration brings, chance alone cleared the bar many times a minute (a few iterations run every second): sliders
# ratcheted up past what the pilot could fly, up to 1 within minutes, and the pilot unlearnt what it had mastered. A
# thousand attempts measure a success rate to about ±1.5%.
CURRICULUM_EVIDENCE = 1000


class Levels(NamedTuple):
    """A curriculum's state, one value per slider."""

    difficulty: jax.Array  # the level
    peak: jax.Array  # the highest level reached
    won: jax.Array  # probe attempts that succeeded since the slider was last judged
    flown: jax.Array  # probe attempts flown since the slider was last judged


class Curriculum(Protocol):
    @property
    def levels_metric(self) -> str:
        """The metrics that hold each slider's level are named <levels_metric><slider>, e.g. difficulty_start."""
        ...

    def setting(self, peak: jax.Array, hyper: dict[str, jax.Array]) -> jax.Array:
        """What one agent's new attempts are drawn with during an iteration (draw's SETTING), from its settings."""
        ...

    def draw(self, key: jax.Array, levels: jax.Array, setting: jax.Array, task: "Task") -> tuple[jax.Array, jax.Array]:
        """(difficulty per slider, tag) for a new attempt."""
        ...

    def judge(
        self, levels: Levels, done: jax.Array, success: jax.Array, tag: jax.Array, hyper: dict[str, jax.Array], task: "Task", evidence: int
    ) -> tuple[Levels, dict[str, Any]]:
        """The levels after a rollout ([steps, envs] of endings, successes and the ended attempts' tags), and metrics.
        A metric whose name ends in "_" holds one value per slider; the trainer logs it as <name><slider>. EVIDENCE,
        when not 0, overrides how many probe attempts a slider pools before it is judged."""
        ...


@dataclass(frozen=True)
class Mix:
    """How the Sliders curriculum draws each new attempt.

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


def slider_paces(task: "Task") -> jax.Array:
    """Each slider's pace (Task.paces), 1 for every slider when the task sets none."""
    return jnp.asarray(task.paces if task.paces else (1.0,) * len(task.group_names), jnp.float32)


def keep_in_band(difficulty: jax.Array, peak: jax.Array) -> tuple[jax.Array, jax.Array]:
    """(difficulty, peak) per slider, each held within CURRICULUM_BAND of the slowest slider."""
    cap = jnp.min(difficulty) + CURRICULUM_BAND
    return jnp.minimum(difficulty, cap), jnp.minimum(peak, cap)


def draw_levels(
    key: jax.Array, levels: jax.Array, mix: Mix, full: jax.Array, paces: jax.Array | None = None
) -> tuple[jax.Array, jax.Array]:
    """(difficulty per slider, tag) for a new attempt, drawn as Mix describes, with this share of full missions. The
    tag is the probed slider, -1 for review, len(levels) for a full mission."""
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


@dataclass(frozen=True)
class Sliders:
    """The package's curriculum: attempts drawn as `mix` describes. Each slider moves on its own, by how its probe
    attempts (its level a notch above, the others at theirs) fare, pooled until CURRICULUM_EVIDENCE of them have
    flown: up when enough succeed, a little down when they fall well short, but never below CURRICULUM_FLOOR of its
    peak. Then its count starts again. The full-mission attempts show how the pilot does on the real thing. Reads the
    agent settings full_missions, curriculum_threshold and curriculum_step."""

    mix: Mix = Mix()
    levels_metric: str = "difficulty_"

    def setting(self, peak: jax.Array, hyper: dict[str, jax.Array]) -> jax.Array:
        return self.mix.full_share(peak, hyper["full_missions"])

    def draw(self, key: jax.Array, levels: jax.Array, setting: jax.Array, task: "Task") -> tuple[jax.Array, jax.Array]:
        return draw_levels(key, levels, self.mix, setting, slider_paces(task))

    def judge(
        self, levels: Levels, done: jax.Array, success: jax.Array, tag: jax.Array, hyper: dict[str, jax.Array], task: "Task", evidence: int
    ) -> tuple[Levels, dict[str, Any]]:
        sliders = levels.difficulty.shape[0]

        def rate_of(t):
            mine = done & (tag == t)
            return (mine & (success > 0)).sum() / jnp.maximum(mine.sum(), 1), mine.sum()

        def won_of(t):
            return (done & (tag == t) & (success > 0)).sum()

        probe_rates, probe_counts = jax.vmap(rate_of)(jnp.arange(sliders))
        pooled_won = levels.won + jax.vmap(won_of)(jnp.arange(sliders))
        pooled_flown = levels.flown + probe_counts
        judged = pooled_flown >= (evidence or CURRICULUM_EVIDENCE)
        pooled = pooled_won / jnp.maximum(pooled_flown, 1)
        up = judged & (pooled > hyper["curriculum_threshold"])
        down = judged & (pooled < hyper["curriculum_threshold"] - 0.1)
        step = hyper["curriculum_step"] * slider_paces(task)
        difficulty = jnp.where(up, jnp.minimum(levels.difficulty + step, 1.0), levels.difficulty)
        difficulty = jnp.where(down, jnp.maximum(levels.difficulty - 0.5 * step, CURRICULUM_FLOOR * levels.peak), difficulty)
        difficulty, peak = keep_in_band(difficulty, jnp.maximum(levels.peak, difficulty))
        pooled_won, pooled_flown = jnp.where(judged, 0.0, pooled_won), jnp.where(judged, 0.0, pooled_flown)
        full_rate, full_count = rate_of(sliders)
        metrics = {
            f"{task.success}_rate_full_mission": full_rate,
            "full_mission_attempts": full_count,
            "full_mission_share": self.setting(levels.peak, hyper),
            "difficulty_": levels.difficulty,
            "probe_rate_": probe_rates,
        }
        return Levels(difficulty, peak, pooled_won, pooled_flown), metrics

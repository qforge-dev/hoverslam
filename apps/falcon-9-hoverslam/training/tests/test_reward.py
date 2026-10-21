"""The reward: every landing beats every failure, nearly making it beats never coming close, nothing can be farmed,
neither giving up early nor waiting out the clock pays, and the shaping sums to the same whatever the pilot does."""

import itertools

import jax
import jax.numpy as jnp
import numpy as np
import pytest

from rocket import env, physics
from rocket.task import HYPER_DEFAULTS
from tests.world import UPRIGHT, action, quiet

FAILURES = (env.CRASHED, env.TIPPED, env.SPLASHED)
GRID_MISS = np.array([0.0, 2.0, 5.0, 20.0, 50.0, 150.0, 500.0, 2000.0])
GRID_SPEED = np.array([0.0, 0.5, 2.0, 6.0, 15.0, 40.0, 150.0])


def worth(outcome: int, miss: float = 0.0, speed: float = 0.0, impact: float = 0.0, fuel: float = 0.0) -> float:
    return float(
        env.ending(jnp.int32(outcome), jnp.float32(miss), jnp.float32(speed), jnp.float32(impact), jnp.float32(fuel))
    )


def failures() -> list[float]:
    return [worth(o, m, s, s) for o, m, s in itertools.product(FAILURES, GRID_MISS, GRID_SPEED)]


def test_every_landing_beats_every_failure_by_a_wide_margin():
    worst_landing = min(worth(env.LANDED, m, 0, i, f) for m in (0, 5, 26, 40) for i in (0, 3, 6) for f in (0, 0.5, 1))
    best_failure = max(failures())
    assert worst_landing >= env.LANDING_REWARD
    assert worst_landing - best_failure >= 20


def test_a_better_landing_is_worth_more():
    assert worth(env.LANDED, miss=0) > worth(env.LANDED, miss=5) > worth(env.LANDED, miss=20)
    assert worth(env.LANDED, impact=0.5) > worth(env.LANDED, impact=2) > worth(env.LANDED, impact=5)
    assert worth(env.LANDED, fuel=0.5) > worth(env.LANDED, fuel=0.1)


@pytest.mark.parametrize("outcome", FAILURES)
def test_a_failure_is_less_bad_the_nearer_and_slower_it_ended(outcome):
    for s in GRID_SPEED:
        by_miss = [worth(outcome, m, s, s) for m in GRID_MISS]
        assert by_miss == sorted(by_miss, reverse=True)
    for m in GRID_MISS:
        by_speed = [worth(outcome, m, s, s) for s in GRID_SPEED]
        assert by_speed == sorted(by_speed, reverse=True)
    assert worth(outcome, 5, 1, 1) - worth(outcome, 500, 1, 1) > 3  # nearly making it is clearly better


def test_losing_control_or_running_out_the_clock_is_worst_of_all():
    for outcome in (env.LOST, env.TIMEOUT):
        assert worth(outcome) == env.WORST_REWARD
        assert worth(outcome) < min(failures())


def test_flying_on_is_no_ending():
    assert worth(env.FLYING, 10, 10, 10, 1) == 0.0


def test_an_ending_is_worth_the_same_whenever_it_comes():
    # Nothing is discounted within an attempt, so neither putting off a failure nor ending it early changes its
    # worth: waiting out the clock can't pay, and a long attempt that nearly made it is never worth less than a
    # short one that gave up.
    assert env.GAMMA == 1.0


@pytest.mark.parametrize("outcome", FAILURES)
def test_trying_and_nearly_making_it_always_beats_giving_up(outcome):
    """Giving up: falling into the sea far off and fast. Trying: ending anywhere nearer or slower. With no cost per
    step or per kilogram, trying can only score the same or better, whatever the odds of landing."""
    gave_up = worth(env.SPLASHED, miss=300, speed=165, impact=0)
    for m, s in itertools.product(GRID_MISS[GRID_MISS <= 300], GRID_SPEED[GRID_SPEED <= 165]):
        assert worth(outcome, m, s, s) >= gave_up


def test_ppo_discounts_with_the_gamma_the_shaping_is_built_for():
    assert HYPER_DEFAULTS["gamma"] == env.GAMMA


def test_the_potential_is_bounded():
    """Bounded potential keeps the shaping's last-step refund (minus the potential) no larger than the endings."""
    for pos, vel, tilt in [
        ((0, 0, 3000), (0, 0, -260), 0.0),
        ((2400, 0, 5900), (300, 0, 300), 1.5),
        ((0, 0, 30), (0, 0, 0), 0.0),
    ]:
        prm = quiet()
        q = (float(np.cos(tilt / 2)), float(np.sin(tilt / 2)), 0.0, 0.0)
        e, _ = env.place(
            prm, pos=jnp.array(pos, jnp.float32), vel=jnp.array(vel, jnp.float32), quat=jnp.array(q, jnp.float32)
        )
        assert -20.0 < float(e.potential) <= 2.0


def test_the_shaping_adds_up_to_minus_the_starting_potential_whatever_happens():
    """Free fall with the engine off: each step's reward is the shaping alone, plus the ending on the last (no cost
    per step, per kilogram or per thruster command). The shaping is potential(next) - potential(now), 0 for a
    finished attempt's potential, so over the attempt it sums to exactly -potential(start)."""
    prm = quiet()
    e, _ = env.place(
        prm, pos=jnp.array([120.0, 0.0, 1500.0]), vel=jnp.array([0.0, 0.0, -150.0]), quat=jnp.array(UPRIGHT)
    )
    start = float(e.potential)
    act = action(engine=-1, legs=-1, rcs=(0.5, -0.5, 0.2))
    total, t = 0.0, 0
    while int(e.outcome) == env.FLYING:
        before = float(e.potential)
        e, _, r, _ = env.step(e, act, jax.random.PRNGKey(t))
        s = e.world
        if int(e.outcome) == env.FLYING:
            assert float(r) == pytest.approx(float(e.potential) - before, abs=1e-4)
            shaping = float(r)
        else:
            deck = physics.deck_at(s.t, s)
            miss = jnp.linalg.norm((s.pos - deck.centre)[:2])
            speed = jnp.maximum(s.impact, jnp.linalg.norm(s.vel - deck.velocity))
            fuel = s.fuel / s.params[env.INDEX["fuel_mass"]]
            shaping = float(r) - float(env.ending(e.outcome, miss, speed, s.impact, fuel))
            assert shaping == pytest.approx(-before, abs=1e-4)
        total += shaping
        t += 1
        assert t < 2000, "the free fall should end"
    assert total == pytest.approx(-start, abs=1e-2)


def test_hovering_never_beats_trying_whatever_the_odds():
    """Hovering until the clock runs out ends as the worst there is, worse than failing at once at any distance and
    speed: so the pilot never learns to wait out the clock when it expects to fail."""
    assert worth(env.TIMEOUT) < min(failures())

"""The catch task on top of the physics (whose equality with the TypeScript simulator tests/parity.test.ts checks):
the parameter table, starting conditions, what both computers see, the scripted tower, the rewards and endings, the
exam, the benchmark and the Labqoat lineup."""

import json
import math
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np
import pytest
from rud_rl import ppo

from app import SCRATCH
from catch import benchmark, env, exam, physics
from catch.params import ENVELOPE, INDEX, PARAMS, columns, published, vector
from tests.world import QUIET, SETTLED, Flight, action, aligned, over_catch, quiet, tilted_x, yawed

ROOT = Path(__file__).resolve().parents[2]


def ts_list(name: str) -> list[str]:
    """A named list of strings from src/sim/catch.ts."""
    src = (ROOT / "src/sim/catch.ts").read_text()
    body = src[src.index(f"export const {name} = [") :]
    body = body[: body.index("] as const")]
    return [part.strip().strip('"') for part in body.split("[", 1)[1].replace("\n", " ").split(",") if part.strip()]


# ---------------------------------------------------------------- the interface


def test_the_simulator_reads_this_parameter_table():
    table = json.loads((ROOT / "public/params.json").read_text())
    assert table == json.loads(json.dumps(published()))


def test_both_computers_see_and_command_the_slots_the_simulator_names():
    assert env.FRAME_SIZE == len(ts_list("BOOSTER_OBSERVATION")) == 54
    assert env.TOWER_FRAME_SIZE == len(ts_list("TOWER_OBSERVATION")) == 35
    assert env.HISTORY == (0, 5, 10, 20, 40, 60)  # catch.ts HISTORY
    assert env.OBS_SIZE == 54 * 6 and env.TOWER_OBS_SIZE == 35 * 6
    assert env.ACTION_SIZE == len(ts_list("BOOSTER_ACTIONS")) == 10
    assert env.TOWER_ACTION_SIZE == len(ts_list("TOWER_ACTIONS")) == 3
    e, obs = env.reset(jax.random.PRNGKey(0), jnp.asarray(vector()))
    assert obs.shape == (env.OBS_SIZE,) and env.tower_observation(e).shape == (env.TOWER_OBS_SIZE,)


def test_outcome_names_follow_the_simulator():
    src = (ROOT / "src/sim/catch.ts").read_text()
    for code, name in enumerate(env.OUTCOMES[1:], start=1):
        assert f"{name.upper()}: {code}" in src


# ---------------------------------------------------------------- starting conditions


def starts(difficulty: float, n: int = 256):
    table = jnp.asarray(columns())
    keys = jax.random.split(jax.random.PRNGKey(3), n)
    prm = jax.vmap(lambda k: env.sample_params(k, table, jnp.float32(difficulty)))(keys)
    envs, _ = jax.vmap(env.reset)(jax.random.split(jax.random.PRNGKey(4), n), prm)
    return envs, prm


def test_the_easiest_attempts_drop_from_175_m_a_few_tens_of_metres_off_the_arms():
    envs, _ = starts(0.0)
    rel = np.asarray(jax.vmap(env.relative)(envs.world))
    off = np.hypot(rel[:, 0], rel[:, 1])
    assert off.min() > 10 * 0.6 - 1.5 and off.max() < 10 * 1.4 + 1.5  # the pins sit 62 m up: a 1° tilt moves them 1 m
    assert np.allclose(rel[:, 2], 200 + physics.PIN_HEIGHT - physics.RAIL_TOP, atol=0.5)
    assert np.allclose(envs.world.vel[:, 2], -20)
    assert float(np.degrees(np.asarray(jax.vmap(env.roll_error)(envs.world))).max()) <= 3.01
    assert float(envs.world.go.min()) == 1 and float(envs.world.dead.sum()) == 0


def test_the_hardest_attempts_come_from_kilometres_up_and_out_east():
    envs, prm = starts(1.0)
    rel = np.asarray(jax.vmap(env.relative)(envs.world))
    distance = np.hypot(rel[:, 0], rel[:, 1])
    assert distance.max() > 2000 and np.asarray(envs.world.pos[:, 2]).min() > 2900
    # Mostly out east, the way the real return comes in.
    assert (np.asarray(envs.world.pos[:, 0]) > 400).mean() > 0.8
    assert 0.03 < float(np.asarray(envs.world.dead).mean()) < 0.15  # up to 20% of engines fail to light
    assert float(np.asarray(envs.world.go).mean()) < 1  # some catches are called off
    assert float(np.asarray(prm[:, INDEX["max_ignitions"]] % 1).max()) == 0


# ---------------------------------------------------------------- the scripted tower


def test_the_scripted_tower_closes_the_arms_only_with_the_booster_close_above_the_catch_point():
    for gap, across, go, closing in ((5, 0, 1, True), (25, 0, 1, False), (5, 8, 1, False), (5, 0, 0, False)):
        f = Flight(quiet(gravity=0.01, air_density=0), pos=over_catch(gap, across), vel=(0, 0, 0), quat=aligned(), go=go).fly(1)
        assert (float(f.s.arm_open[0]) < 1) == closing, (gap, across, go)


# ---------------------------------------------------------------- rewards and endings


def test_a_clean_catch_succeeds_and_earns_the_catch_bonus():
    f = Flight(quiet(), pos=over_catch(0.05), vel=(0, 0, -0.5), quat=aligned(), arm_open=(0.0, 0.0)).fly(1)
    assert f.outcome == env.CAUGHT and bool(env.succeeded(f.env))
    assert f.rewards[-1] > 10 + 5 + 2 + 2  # centred, over the mount, gentle, upright, propellant left
    worse = Flight(quiet(), pos=over_catch(0.05, 0.0, 4.0), vel=(0, 0, -0.9), quat=aligned(), arm_open=(0.0, 0.0)).fly(1)
    assert worse.outcome == env.CAUGHT and worse.rewards[-1] < f.rewards[-1]


def test_a_catch_earns_less_for_drifting_or_turning_at_contact_even_within_the_limits():
    def bonus(vel=(0, 0, -0.5), omega=(0, 0, 0)):
        f = Flight(quiet(), pos=over_catch(0.05), vel=vel, quat=aligned(), omega=omega, arm_open=(0.0, 0.0)).fly(1)
        assert f.outcome == env.CAUGHT
        return f.rewards[-1]

    still = bonus()
    assert bonus(vel=(0.6, 0, -0.5)) < still - 0.5
    assert bonus(omega=(0.02, 0, 0)) < still - 0.3


def test_the_catch_is_judged_against_this_world_s_own_limits():
    def bonus(**limits):
        return Flight(quiet(**limits), pos=over_catch(0.05), vel=(0, 0, -0.9), quat=aligned(), arm_open=(0.0, 0.0)).fly(1).rewards[-1]

    # The same 0.9 m/s sink is a gentler catch where the arms' dampers take 2.5 m/s than where they take 1.
    assert bonus(catch_sink_speed=2.5) > bonus(catch_sink_speed=1.0) + 0.5


def test_nothing_is_charged_per_step_only_the_potential_moves():
    """Burning engines, starting rings and leaving the approach profile cost nothing by themselves: before the end,
    the rewards add up to exactly the change in potential."""
    f = Flight(quiet(**SETTLED), pos=(3000, 0, 5000), vel=(0, 0, -100), quat=aligned())
    start = float(f.env.potential)
    f.fly(3.0, centre=1, inner=1, throttle=1, gimbal=(0.3, 0.0, 0.0))
    assert f.outcome == env.FLYING
    assert sum(f.rewards) == pytest.approx(float(f.env.potential) - start, abs=1e-3)


def test_the_final_descent_aims_for_half_the_sink_the_arms_take():
    def vertical_error(sink: float, limit: float) -> float:
        s = env.place(jnp.asarray(vector(QUIET | {"catch_sink_speed": limit})), pos=over_catch(0.0), vel=(0, 0, -sink), quat=aligned())[0].world
        rel = env.upright_relative(s)
        return float(env.profile_error(s, rel[:2], rel[2], jnp.asarray(True))[1])

    assert vertical_error(0.5, 1.0) == pytest.approx(0.0, abs=1e-6)
    assert vertical_error(1.25, 2.5) == pytest.approx(0.0, abs=1e-6)


def test_off_the_middle_the_arms_meet_it_on_both_sides_and_it_is_caught():
    pos = over_catch(0.05, 2.0)
    up = jnp.array([0.0, 0.0, 1.0])
    stall = [float(physics.body_stall(jnp.asarray(pos), up, k, jnp.zeros(()), jnp.ones(()))) for k in (0, 1)]
    assert stall[0] > 0 > stall[1] > physics.MIN_OPEN  # one arm stops early, the other swings in past closed
    assert Flight(quiet(), pos=pos, vel=(0, 0, -0.5), quat=aligned(), arm_open=stall).fly(1).outcome == env.CAUGHT


def test_an_arm_the_booster_drifts_against_gives_way_as_fast_as_it_swings():
    def drift(speed: float) -> Flight:
        pos = over_catch(6.0)
        up = jnp.array([0.0, 0.0, 1.0])
        hug = [float(physics.body_stall(jnp.asarray(pos), up, k, jnp.zeros(()), jnp.ones(()))) for k in (0, 1)]
        v = (speed * physics.TOWER_V[0], speed * physics.TOWER_V[1], 0.0)
        return Flight(quiet(gravity=0.01, air_density=0.0), pos=pos, vel=v, quat=aligned(), arm_open=hug).fly(1.0)

    slow = drift(0.5)
    assert slow.outcome == env.FLYING and float(slow.s.arm_open[0]) > 0.02
    assert drift(3.0).outcome == env.STRUCK


def test_a_catch_earns_more_with_more_propellant_left():
    def bonus(propellant):
        return Flight(quiet(), pos=over_catch(0.05), vel=(0, 0, -0.5), quat=aligned(), arm_open=(0.0, 0.0), propellant=propellant).fly(1).rewards[-1]

    assert bonus(60000) > bonus(20000)


def test_failures_cost_more_the_faster_they_happen_and_less_at_the_arms():
    ground = Flight(quiet(), pos=(-200, 0, 2), vel=(0, 0, -10), quat=yawed(0)).fly(2)
    hard = Flight(quiet(), pos=(-200, 0, 2), vel=(0, 0, -40), quat=yawed(0)).fly(2)
    assert ground.outcome == hard.outcome == env.GROUND
    assert hard.rewards[-1] < ground.rewards[-1] < -10
    # Coming down on the mount, right under the catch point, costs less than the same crash far from it.
    mount = Flight(quiet(), pos=over_catch(-62.5 + 0.5), vel=(0, 0, -10), quat=aligned()).fly(2)
    assert mount.outcome == env.MOUNT and mount.rewards[-1] > ground.rewards[-1]


def test_losing_control_and_hovering_out_the_clock_are_never_a_cheap_way_out():
    lost = Flight(quiet(), pos=(3000, 0, 3000), vel=(0, 0, -10), quat=tilted_x(1.25)).fly(1)
    ground = Flight(quiet(), pos=(-200, 0, 2), vel=(0, 0, -10), quat=yawed(0)).fly(2)
    assert lost.outcome == env.LOST and lost.rewards[-1] < ground.rewards[-1] - 8


def test_skidding_onto_the_rails_sideways_and_turning_earns_little_back():
    def slid(vel=(0, 0, -2.0), omega=(0, 0, 0)):
        f = Flight(quiet(), pos=over_catch(0.05), vel=vel, quat=aligned(), omega=omega, arm_open=(0.0, 0.0)).fly(1)
        assert f.outcome == env.SLID
        return f.rewards[-1]

    # Sinking a little fast but otherwise steady, against skidding in at 3 m/s sideways and turning 11°/s with a
    # gentler sink: by sink alone (the old credit) the skid earned more.
    gentle = slid()
    skid = slid(vel=(3.0, 0.0, -1.0), omega=(0.0, 0.0, 0.2))
    assert skid < gentle - 1
    # And no slide off is worth nearly as much as a catch.
    caught = Flight(quiet(), pos=over_catch(0.05), vel=(0, 0, -0.5), quat=aligned(), arm_open=(0.0, 0.0)).fly(1).rewards[-1]
    assert gentle < caught - 15


def test_sliding_off_gently_costs_less_than_crushing_a_pin():
    slid = Flight(quiet(), pos=over_catch(0.05), vel=(0, 0, -2.0), quat=aligned(), arm_open=(0.0, 0.0)).fly(1)
    crushed = Flight(quiet(), pos=over_catch(0.05), vel=(0, 0, -5.0), quat=aligned(), arm_open=(0.0, 0.0)).fly(1)
    assert (slid.outcome, crushed.outcome) == (env.SLID, env.CRUSHED)
    assert slid.rewards[-1] > crushed.rewards[-1]


def test_with_the_catch_called_off_setting_down_at_the_abort_site_succeeds_and_otherwise_fails():
    site = (*physics.ABORT_SITE, 0.05)
    off = Flight(quiet(), pos=site, vel=(0, 0, -2), quat=yawed(0), go=0).fly(2)
    assert off.outcome == env.SET_DOWN and bool(env.succeeded(off.env)) and off.rewards[-1] > 10
    on = Flight(quiet(), pos=site, vel=(0, 0, -2), quat=yawed(0), go=1).fly(2)
    assert on.outcome == env.SET_DOWN and not bool(env.succeeded(on.env)) and on.rewards[-1] < -5
    # Gently but away from the site, or hard at it: a crash on the ground.
    away = Flight(quiet(), pos=(2000, 0, 0.05), vel=(0, 0, -2), quat=yawed(0), go=0).fly(2)
    hard = Flight(quiet(), pos=(*physics.ABORT_SITE, 5), vel=(0, 0, -40), quat=yawed(0), go=0).fly(2)
    assert away.outcome == hard.outcome == env.GROUND and away.rewards[-1] < -5 and hard.rewards[-1] < -5


def test_the_shaping_prefers_the_pins_across_the_arms_and_centred_near_the_catch():
    P = jnp.asarray(vector(QUIET))
    at = lambda **kw: float(env.place(P, **kw)[0].potential)
    base = {"vel": (0, 0, -0.8), "quat": aligned()}
    assert at(pos=over_catch(3), **base) > at(pos=over_catch(3, 1.0), **base)
    assert at(pos=over_catch(3), **base) > at(pos=over_catch(3), vel=(0, 0, -0.8), quat=yawed(physics.PIN_HEADING + 0.6))
    # High up, falling fast is right: the target sink grows with height.
    high = over_catch(2000)
    assert at(pos=high, vel=(0, 0, -150), quat=aligned()) > at(pos=high, vel=(0, 0, -10), quat=aligned())


def test_off_the_catch_line_the_profile_holds_above_the_arms_and_lined_up_it_descends():
    P = jnp.asarray(vector(QUIET))

    def vertical_error(gap: float, across: float, sink: float) -> float:
        s = env.place(P, pos=over_catch(gap, across), vel=(0, 0, -sink), quat=aligned())[0].world
        rel = env.upright_relative(s)
        return float(env.profile_error(s, rel[:2], rel[2], jnp.asarray(True))[1])

    top = env.SLOT_TOP
    # 5 m off the line at the top of the slot: hold (the open arms leave about 6 m), never sink into it.
    assert vertical_error(top, 5.0, 0.0) == pytest.approx(0.0, abs=1e-6)
    assert vertical_error(top, 5.0, 3.0) > vertical_error(top, 5.0, 0.0)
    # Lined up, go on down.
    assert vertical_error(top, 0.0, 5.0) < vertical_error(top, 0.0, 0.0)
    # Well above the slot, falling fast is right whether lined up or not.
    assert vertical_error(600.0, 5.0, 90.0) < vertical_error(600.0, 5.0, 10.0)


def test_coming_down_beside_the_catch_line_strikes_even_open_arms():
    f = Flight(quiet(**SETTLED), pos=over_catch(30.0, 8.0), vel=(0, 0, -3), quat=aligned()).fly(15)
    assert f.outcome == env.STRUCK
    assert float(f.s.arm_open.min()) > 0.99  # the arms never closed: it struck them open


def test_a_hovering_booster_burns_propellant():
    f = Flight(quiet(**SETTLED), pos=(3000, 0, 5000), vel=(0, 0, 0), quat=yawed(0)).fly(3, centre=1, throttle=1)
    assert float(f.s.propellant) < float(vector()[INDEX["propellant"]])


# ---------------------------------------------------------------- exam, benchmark, lineup


def test_the_exam_flies_every_scenario_and_records_frames_in_the_simulator_s_layout(tmp_path):
    fr = exam.frame(env.reset(jax.random.PRNGKey(0), jnp.asarray(vector()))[0], jnp.zeros(()), jnp.zeros(()))
    assert fr.shape == (len(exam.FRAME_FIELDS),)
    src = (ROOT / "src/sim/catch.ts").read_text()
    for field in exam.FRAME_FIELDS:
        assert f"{field}:" in src, field
    rec = exam.CatchExam().recorder(tmp_path / "run", "run", {})
    assert rec.index["frame_fields"] == list(exam.FRAME_FIELDS) and len(rec.index["scenarios"]) == len(exam.SCENARIOS)


def test_training_stays_within_what_a_real_catch_is_flown_in():
    train, full = columns(), columns(full=True)
    for p in PARAMS:
        lo, hi = train[INDEX[p.name], 1:]
        assert p.lo <= lo <= hi <= p.hi, p.name  # within the full range
        if p.name in ENVELOPE:  # a narrowed range still holds where the curriculum starts and the nominal world
            assert lo - 1e-6 <= p.easy <= hi + 1e-6 and lo - 1e-6 <= p.nominal <= hi + 1e-6, p.name
    for name in ("microburst_chance", "gps_dropout"):
        assert train[INDEX[name], 2] == 0  # never in training, only in tests
    assert train[INDEX["wind_speed"], 2] < full[INDEX["wind_speed"], 2]


def test_the_benchmark_suite_has_its_four_parts_and_never_changes():
    suite = benchmark.build_suite()
    parts = {p: sum(g.stop - g.start for g in suite.groups if g.part == p) for p in ("realistic", "ladder", "sweep", "scenario")}
    assert parts == {"realistic": 4000, "ladder": 20000, "sweep": 14 * 8 * 100, "scenario": 10 * 500}
    assert np.array_equal(suite.table, benchmark.build_suite().table)
    top = np.concatenate([suite.table[g.start : g.stop] for g in suite.rows("ladder", "1")])
    for name in benchmark.SWEEPS:
        lo, hi = columns()[INDEX[name], 1:]
        assert top[:, INDEX[name]].min() >= lo - 1e-3 and top[:, INDEX[name]].max() <= hi + 1e-3


def test_a_tiny_benchmark_flies_and_scores_a_pilot():
    tester = benchmark.Benchmark(scale=0.002, chunk=64)
    params = ppo.init_params(jax.random.PRNGKey(0), 32, env.OBS_SIZE, env.ACTION_SIZE)
    result = tester(params, ppo.normalizer_init(env.OBS_SIZE))
    assert 0 <= result["score"] <= 1 and set(result["sweeps"]) == set(benchmark.SWEEPS)
    assert math.isclose(result["score"], (result["realistic"]["catch_rate"] + result["ladder_rate"]) / 2)


def test_the_scratch_lineup_uses_known_settings():
    assert list(SCRATCH)[:2] == ["base", "wide"]  # the lineup scratch trains by default
    for agent, hidden in SCRATCH.values():
        assert set(agent) <= set(ppo.HYPER_DEFAULTS) and hidden in (256, 512)


def test_scratch_passes_the_rollout_shape_and_lambda_on_with_trains_defaults():
    import inspect

    import app

    scratch = inspect.signature(app.scratch.local).parameters
    train = inspect.signature(app.train.local).parameters
    for name in ("rollout", "num_envs", "lam"):
        assert scratch[name].default == train[name].default


# ---------------------------------------------------------------- the task can be done


def autopilot(e: env.Env) -> jax.Array:
    """A plain autopilot: the three centre engines only; it holds 70 m above the arms, its whole body clear of them,
    while it leans across to the catch point, then sinks slower and slower onto the rails; gimbal for attitude."""
    s = e.world
    rel = np.asarray(env.relative(s))
    v = np.asarray(s.vel)
    up = np.asarray(physics.quat_to_mat(s.quat))[:, 2]
    w = np.asarray(s.omega)
    p = lambda name: float(s.params[INDEX[name]])
    mass, g, low = p("dry_mass") + float(s.propellant), p("gravity"), p("min_throttle")
    above = np.hypot(rel[0], rel[1]) < 1.5
    sink = -max(0.5, min(0.15 * rel[2], 25.0)) if above or rel[2] > 90 else 0.3 * (70 - rel[2])
    throttle = np.clip(mass * (g + 1.5 * (sink - v[2])) / (3 * p("max_thrust") * max(up[2], 0.5)), low, 1.0)
    lean = np.clip((-0.08 * rel[:2] - 0.5 * v[:2]) / g, -0.06, 0.06)  # lean the thrust towards the catch point
    gimbal = (float(np.clip(4 * (up[0] - lean[0]) + 8 * w[1], -1, 1)), float(np.clip(4 * (up[1] - lean[1]) - 8 * w[0], -1, 1)), 0.0)
    return action(centre=1, inner=-1, throttle=float(2 * (throttle - low) / (1 - low) - 1), gimbal=gimbal)


def test_a_plain_autopilot_catches_a_booster_dropped_above_the_arms():
    """The catch can be flown: a plain autopilot, no learning, catches a booster falling at 20 m/s from 175 m above."""
    step = jax.jit(env.step)
    e, _ = env.place(quiet(**SETTLED), pos=over_catch(175), vel=(0.0, 0.0, -20.0), quat=aligned())
    for k in range(1800):
        e, _, _, _ = step(e, autopilot(e), jax.random.PRNGKey(k))
        if int(e.outcome):
            break
    assert int(e.outcome) == env.CAUGHT, env.OUTCOMES[int(e.outcome)]


def test_trying_never_scores_below_giving_up():
    """For a pilot that tries, however the attempt ends (caught, sliding off after a long careful approach, running
    dry on the way down), the whole attempt scores above shutting everything down at once and falling. Nothing is
    discounted within an attempt, so these are the returns the trainer sees."""
    step = jax.jit(env.step)
    give_up = action(centre=-1, inner=-1, outer=-1, throttle=-1)

    def attempt(pilot, gap: float, sink: float, **params) -> tuple[int, float]:
        e, _ = env.place(quiet(**SETTLED, **params), pos=over_catch(gap), vel=(0.0, 0.0, -sink), quat=aligned())
        total = 0.0
        for k in range(1800):
            e, _, r, _ = step(e, pilot(e) if callable(pilot) else pilot, jax.random.PRNGKey(k))
            total += float(r)
            if int(e.outcome):
                break
        return int(e.outcome), total

    for gap, sink, params, ending in [
        (175, 20, {}, env.CAUGHT),
        (175, 20, {"catch_sink_speed": 0.2}, env.SLID),  # a careful approach, then too fast for these arms
        (400, 30, {"propellant": 12000.0}, env.MOUNT),  # runs dry on the way down
    ]:
        tried, tried_return = attempt(autopilot, gap, sink, **params)
        quit_, quit_return = attempt(give_up, gap, sink, **params)
        assert tried == ending and quit_ != env.FLYING
        assert tried_return > quit_return + 5, (gap, params, tried_return, quit_return)


def test_leaning_the_pins_over_the_catch_point_earns_nothing():
    """The pins sit 62.5 m up: leaning 9° would put them 10 m across at once. The shaping measures the approach as if
    the booster stood upright, so only flying there counts."""
    P = jnp.asarray(vector(QUIET))
    at = lambda **kw: float(env.place(P, **kw)[0].potential)
    base = over_catch(60, 0.0, 10.0)
    lean = math.asin(10 / physics.PIN_HEIGHT)  # tipped towards the tower: the pins come over the catch point
    u = physics.TOWER_U
    axis = (u[1], -u[0], 0.0)  # turning about this axis tips the top towards -u
    q = [math.cos(lean / 2), math.sin(lean / 2) * axis[0], math.sin(lean / 2) * axis[1], 0.0]
    leaning = env.place(P, pos=base, vel=(0, 0, -5), quat=physics.quat_mul(jnp.array(q), jnp.array(aligned())))[0]
    assert abs(float(env.relative(leaning.world)[0])) < abs(float(env.upright_relative(leaning.world)[0]))  # pins moved
    assert at(pos=base, vel=(0, 0, -5), quat=aligned()) > float(leaning.potential)


def test_closing_on_the_tower_is_discouraged():
    """The top of a booster drifting or leaning towards the tower meets it first; the shaping keeps it clear."""
    P = jnp.asarray(vector(QUIET))
    at = lambda along: float(env.place(P, pos=over_catch(40, 0.0, along), vel=(0, 0, -3), quat=aligned())[0].potential)
    assert at(0.0) > at(-8.0) > at(-14.0)
    assert float(env.tower_clearance(env.place(P, pos=over_catch(0), vel=(0, 0, 0), quat=aligned())[0].world)) > 15


def test_starts_lie_along_the_real_return():
    """Above the landing burn the booster falls at the start speed; inside it, it has already slowed; and the lower it
    starts, the less of the divert from out east is left."""

    def start(altitude: float, speed: float = 340.0, offset: float = 2000.0):
        prm = jnp.asarray(vector({"start_altitude": altitude, "start_speed": speed, "start_offset": offset, "start_lateral_speed": 30.0}))
        return [float(x) for x in env.along_the_return(prm)]

    assert start(7000)[1:] == pytest.approx([340.0, 2000.0, 30.0])  # the full return: nothing done yet
    assert start(2000)[1] == pytest.approx(340.0)  # still falling, above the burn
    assert start(650)[1] == pytest.approx(20 + 320 * 0.5)  # halfway through the burn
    assert start(2600)[2] == pytest.approx(1000.0)  # half the divert done
    assert start(200)[1:] == pytest.approx([20.0, 10.0, 1.0])  # just above the arms: the easy column's variety


def test_the_curriculum_has_its_five_sliders():
    assert env.TASK.group_names == ("start", "weather", "faults", "vehicle", "catch")
    assert env.TASK.paces == (0.4, 1.0, 1.0, 1.0, 1.0)  # the start, spanning 200 m to 8 km, in finer notches
    names = {p.name: env.TASK.group_names[g] for p, g in zip(PARAMS, env.TASK.groups)}
    assert names["start_altitude"] == names["propellant"] == "start"
    assert names["wind_speed"] == names["tower_wake"] == "weather"
    assert names["engine_out_chance"] == names["gps_noise"] == names["catch_abort_chance"] == "faults"
    assert names["dry_mass"] == names["max_thrust"] == "vehicle"
    assert names["catch_sink_speed"] == names["arm_close_time"] == "catch"


def test_a_state_gone_non_finite_ends_the_attempt_as_lost():
    e, _ = env.place(quiet(), pos=(3000, 0, 5000), vel=(0, 0, -100), quat=aligned())
    e = e._replace(world=e.world._replace(vel=e.world.vel.at[0].set(jnp.nan)))
    outcome, _ = env.judge(e.world)
    assert int(outcome) == env.LOST


def test_a_fast_roll_turns_a_pitch_wobble_around_the_axis_without_growing_it():
    f = Flight(quiet(air_density=0.0), pos=(3000, 0, 5000), vel=(0, 0, 0), quat=aligned(), omega=(0.05, 0, 9))
    f.fly(1.0)
    assert float(jnp.hypot(f.s.omega[0], f.s.omega[1])) == pytest.approx(0.05, abs=1e-6)  # float32
    assert f.outcome == env.FLYING


def test_spinning_past_ten_radians_a_second_loses_it():
    assert Flight(quiet(), pos=(3000, 0, 5000), vel=(0, 0, 0), quat=aligned(), omega=(0, 0, 11)).fly(0.1).outcome == env.LOST


def test_each_pilot_sees_the_latest_frame_and_those_up_to_three_seconds_before_it():
    P = quiet(sensor_latency=0.1, tower_latency=0.05)
    f = Flight(P, pos=(3000, 0, 5000), vel=(5, 0, -200), quat=aligned())
    seen, tower = [], []
    for _ in range(80):
        f.fly(physics.CONTROL_DT, fins=(0.5, 0.0, 0.0))
        seen.append(np.asarray(f.obs))
        tower.append(np.asarray(env.tower_observation(f.env)))
    n, m = env.FRAME_SIZE, env.TOWER_FRAME_SIZE
    for k, lag in enumerate(env.HISTORY):
        assert np.array_equal(seen[-1][k * n : (k + 1) * n], seen[-1 - lag][:n])
        assert np.array_equal(tower[-1][k * m : (k + 1) * m], tower[-1 - lag][:m])
    assert not np.array_equal(seen[-1][:n], seen[-61][:n])


def test_an_attempt_restarted_in_the_ring_sees_exactly_what_a_fresh_one_does():
    P = quiet(sensor_latency=0.1, tower_latency=0.05)
    a = action(fins=(0.3, 0.0, 0.0))
    old = Flight(P, pos=(3000, 0, 5000), vel=(5, 0, -200), quat=aligned()).fly(4.0, fins=(0.5, 0.0, 0.0)).env  # 80 steps in
    fresh, fresh_obs = env.place(P, pos=(2000, 100, 4000), vel=(0, 0, -150), quat=aligned())
    restarted = env.restart(jnp.asarray(True), fresh, old)
    assert int(restarted.tick) == int(old.tick) + 1
    np.testing.assert_array_equal(env.observe(restarted.obs_buffer, restarted.tick, restarted.steps, jnp.asarray(2)), fresh_obs)
    a_env, b_env = restarted, fresh
    for k in range(70):  # well past the 3 s of memory
        key = jax.random.PRNGKey(k)
        a_env, a_obs, a_r, _ = env.step(a_env, a, key)
        b_env, b_obs, b_r, _ = env.step(b_env, a, key)
        np.testing.assert_array_equal(a_obs, b_obs)
        np.testing.assert_array_equal(env.tower_observation(a_env), env.tower_observation(b_env))
        assert float(a_r) == float(b_r)
    # Not ended: nothing changes.
    kept = env.restart(jnp.asarray(False), fresh, old)
    for x, y in zip(jax.tree.leaves(kept), jax.tree.leaves(old)):
        np.testing.assert_array_equal(x, y)

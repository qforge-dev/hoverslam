"""What the droneship physics must get right, checked from exact starting states in a quiet world: falling,
the engine and its limits, steering, touchdown and every way an attempt ends. The viewer's
tests/physics.test.ts checks the same for its TypeScript port."""

import math

import jax
import jax.numpy as jnp
import numpy as np
import pytest

from rocket import env, physics
from rocket.params import INDEX, columns
from tests.world import FLAT_AIR, HIGH, UPRIGHT, VACUUM, Flight, height_above_deck, quiet, tilted_x

G0 = 9.80665
LEGS_SEEN = env.FRAME_SIZE - 3  # the legs as the flight computer sees them, in the latest frame
DT = physics.CONTROL_DT


def p(params, name: str) -> float:
    return float(params[INDEX[name]])


def vec(x) -> np.ndarray:
    return np.asarray(x, np.float64)


# ---------------------------------------------------------------- free flight


def test_falls_at_g_in_a_vacuum():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(3, -2, -50), quat=UPRIGHT).fly(10)
    g = p(P, "gravity")
    n, dt = 1000, physics.PHYSICS_DT
    assert float(f.s.vel[2]) == pytest.approx(-50 - g * n * dt, rel=1e-5)
    assert float(f.s.pos[2]) == pytest.approx(3000 - 50 * n * dt - g * dt * dt * n * (n + 1) / 2, rel=1e-5)
    assert vec(f.s.pos[:2]) == pytest.approx([30, -20], abs=1e-3)
    assert vec(f.s.quat) == pytest.approx(UPRIGHT)
    assert vec(f.s.omega) == pytest.approx([0, 0, 0])


def test_feels_weightless_in_free_fall_and_g_standing_on_the_deck():
    P = quiet(**VACUUM)
    falling = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(1)
    assert vec(falling.s.specific_force) == pytest.approx([0, 0, 0], abs=1e-4)
    standing = Flight(P, pos=(0, 0, height_above_deck(P, UPRIGHT, 0.01)), vel=(0, 0, 0), quat=UPRIGHT, legs=1.0).fly(1)
    assert float(standing.s.specific_force[2]) == pytest.approx(p(P, "gravity"), abs=0.01)


def test_holds_terminal_speed_and_slows_down_to_it():
    P = quiet(**FLAT_AIR)
    mass = p(P, "dry_mass") + 1000
    drag_area = p(P, "drag_coefficient") * physics.AXIAL_AREA + physics.FIN_DRAG_AREA  # body and grid fins
    terminal = math.sqrt(2 * mass * p(P, "gravity") / (p(P, "air_density") * drag_area))
    steady = Flight(P, pos=(0, 0, 5000), vel=(0, 0, -terminal), quat=UPRIGHT, fuel=1000).fly(2)
    assert -float(steady.s.vel[2]) == pytest.approx(terminal, rel=1e-4)
    fast = Flight(P, pos=(0, 0, 5000), vel=(0, 0, -1.5 * terminal), quat=UPRIGHT, fuel=1000).fly(5)
    assert terminal < -float(fast.s.vel[2]) < 1.5 * terminal


def test_thinner_air_higher_up_drags_less():
    P = quiet()

    def drop(z: float) -> float:
        return -200 - float(Flight(P, pos=(0, 0, z), vel=(0, 0, -200), quat=UPRIGHT).fly(1).s.vel[2])

    assert drop(1000) < drop(5000) < p(P, "gravity")


# ---------------------------------------------------------------- engine


@pytest.mark.parametrize("delay", [0.5, 1.0])
def test_lights_ignition_delay_after_the_command(delay: float):
    P = quiet(**VACUUM, ignition_delay=delay)
    f = Flight(P, pos=HIGH, vel=(0, 0, -50), quat=UPRIGHT).fly(DT, engine=1)
    assert float(f.s.ignitions_left) == p(P, "max_ignitions") - 1
    f.fly(delay - 2 * DT, engine=1)
    assert (float(f.s.engine_on), float(f.s.ignite_timer) > 0) == (0, True)
    f.fly(DT, engine=1)
    assert (float(f.s.engine_on), float(f.s.ignite_timer)) == (1, 0)


def test_engine_thrust_is_less_at_sea_level_than_in_vacuum():
    P = quiet()
    sea_level = float(physics.SEA_LEVEL_PRESSURE)
    loss = sea_level * physics.ENGINE_EXIT_AREA
    full_sea = float(physics.engine_thrust(jnp.float32(1.0), jnp.float32(sea_level), P))
    full_vacuum = float(physics.engine_thrust(jnp.float32(1.0), jnp.float32(0.0), P))
    assert full_sea == pytest.approx(p(P, "max_thrust"), rel=1e-6)
    assert full_vacuum == pytest.approx(p(P, "max_thrust") + loss, rel=1e-6)
    # Throttled down, the pressure loss weighs relatively more.
    low = p(P, "min_throttle")
    low_sea = float(physics.engine_thrust(jnp.float32(low), jnp.float32(sea_level), P))
    assert low_sea / full_sea < low
    # The propellant flow does not care about the air outside.
    assert float(physics.mass_flow(jnp.float32(1.0), P)) == pytest.approx(p(P, "max_thrust") / (p(P, "isp") * G0))


def test_the_air_presses_less_higher_up():
    P = quiet()
    assert float(physics.ambient_pressure(jnp.float32(0.0), P)) == pytest.approx(physics.SEA_LEVEL_PRESSURE, rel=1e-5)
    ratio = float(physics.ambient_pressure(jnp.float32(p(P, "scale_height")), P)) / physics.SEA_LEVEL_PRESSURE
    assert ratio == pytest.approx(1 / math.e, rel=1e-5)


def test_accelerates_at_vacuum_thrust_over_mass_and_burns_thrust_over_isp_g0():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, -100), quat=UPRIGHT).ignite(throttle=1).fly(3, throttle=1)
    assert float(f.s.throttle) == pytest.approx(1, abs=1e-4)
    fuel, vz = float(f.s.fuel), float(f.s.vel[2])
    f.fly(DT, throttle=1)
    burn = p(P, "max_thrust") / (p(P, "isp") * G0)
    assert (fuel - float(f.s.fuel)) / DT == pytest.approx(burn, rel=1e-3)
    mass = p(P, "dry_mass") + (fuel + float(f.s.fuel)) / 2
    vacuum = p(P, "max_thrust") + physics.SEA_LEVEL_PRESSURE * physics.ENGINE_EXIT_AREA
    assert (float(f.s.vel[2]) - vz) / DT == pytest.approx(vacuum / mass - p(P, "gravity"), rel=1e-3)


def test_throttles_down_to_min_throttle_never_below():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, -100), quat=UPRIGHT).ignite(throttle=-1).fly(3, throttle=-1)
    assert float(f.s.throttle) == pytest.approx(p(P, "min_throttle"), abs=1e-6)


def test_runs_dry_and_shuts_down():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, -50), quat=UPRIGHT, fuel=40).ignite(throttle=1).fly(2, throttle=1)
    assert (float(f.s.fuel), float(f.s.engine_on)) == (0, 0)
    f.fly(1, engine=1, throttle=1)
    assert float(f.s.engine_on) == 0


def test_allows_max_ignitions_starts_and_no_more():
    P = quiet(**VACUUM, max_ignitions=2)
    f = Flight(P, pos=HIGH, vel=(0, 0, 20), quat=UPRIGHT)
    for _ in range(2):
        f.ignite().fly(0.5).fly(0.2, engine=-1)
        assert float(f.s.engine_on) == 0
    assert float(f.s.ignitions_left) == 0
    f.fly(2, engine=1)
    assert (float(f.s.engine_on), float(f.s.ignite_timer)) == (0, 0)


def test_cannot_start_standing_on_its_legs():
    P = quiet()
    f = Flight(P, pos=(0, 0, height_above_deck(P, UPRIGHT, 0.01)), vel=(0, 0, 0), quat=UPRIGHT, legs=1.0).fly(0.2)
    f.fly(1, engine=1)
    assert (float(f.s.engine_on), float(f.s.ignitions_left)) == (0, p(P, "max_ignitions"))


# ---------------------------------------------------------------- mass and inertia


def test_the_dry_stage_split_puts_its_centre_of_mass_at_com_height():
    P = quiet(com_height=16.0)
    dry, c = p(P, "dry_mass"), 16.0
    engines = dry * (physics.LENGTH / 2 - c) / (physics.LENGTH / 2 - physics.ENGINE_SECTION_HEIGHT)
    tube = dry - engines
    assert (tube * physics.LENGTH / 2 + engines * physics.ENGINE_SECTION_HEIGHT) / dry == pytest.approx(c)
    # The empty stage's pitch inertia about its own centre of mass, worked out by hand.
    s, _ = env.place(P, pos=jnp.array(HIGH), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT), fuel=0.0)
    L, R, z_e = physics.LENGTH, physics.RADIUS, physics.ENGINE_SECTION_HEIGHT
    by_hand = tube * (R**2 / 2 + L**2 / 12 + (L / 2 - c) ** 2) + engines * (c - z_e) ** 2
    i_pitch, i_yaw, i_roll = (float(x) for x in physics.inertia_of(s.world))
    assert i_pitch == pytest.approx(by_hand, rel=1e-5)
    assert i_yaw == i_pitch
    # A hollow stage spins harder than a solid cylinder of its mass, easier than a bare shell.
    assert 0.5 * dry * R**2 < i_roll < dry * R**2


def test_propellant_adds_pitch_inertia_but_not_roll():
    P = quiet()

    def inertia(fuel: float) -> np.ndarray:
        s, _ = env.place(P, pos=jnp.array(HIGH), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT), fuel=fuel)
        return vec(physics.inertia_of(s.world))

    assert inertia(5000)[2] == inertia(0)[2]
    assert inertia(5000)[0] != inertia(0)[0]


# ---------------------------------------------------------------- the droneship


def test_the_deck_turns_at_the_rate_its_roll_and_pitch_change():
    P = quiet()
    s, _ = env.place(P, pos=jnp.array(HIGH), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT))
    roll, roll_rate, pitch, pitch_rate = 0.08, 0.3, -0.12, -0.2
    world = s.world._replace(ship=jnp.array([0.0, 0.0, roll, roll_rate, pitch, pitch_rate]))
    eps = 1e-3
    later = world._replace(
        ship=jnp.array([0.0, 0.0, roll + roll_rate * eps, roll_rate, pitch + pitch_rate * eps, pitch_rate])
    )
    now, then = physics.deck_at(world.t, world), physics.deck_at(world.t, later)
    spin = (vec(then.rotation) - vec(now.rotation)) / eps @ vec(now.rotation).T  # skew matrix of the angular velocity
    numeric = np.array([spin[2, 1], spin[0, 2], spin[1, 0]])
    assert vec(now.angular) == pytest.approx(numeric, abs=1e-3)


def test_the_ship_moves_every_physics_step():
    P = quiet(wave_height=3.0, swell_height=2.0)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT, phases=(0.3, 1.7, 4.1, 5.5, 2.2, 0.9)).fly(1)
    start = vec(f.s.ship)
    world = physics.physics_step(f.s, physics.decode(jnp.zeros(9), f.s, jax.random.PRNGKey(0)), jax.random.PRNGKey(0))
    assert not (vec(world.ship) == start).all()


# ---------------------------------------------------------------- propellant slosh


def test_the_liquid_lags_a_sudden_sideways_push():
    """The engine lights already gimballed: at first the push meets the stage without the sloshing mass."""

    def push(slosh_fraction: float) -> float:
        P = quiet(**VACUUM, slosh_fraction=slosh_fraction)
        f = Flight(P, pos=HIGH, vel=(0, 0, -50), quat=UPRIGHT).fly(p(P, "ignition_delay") - DT, engine=1, gimbal=(1, 0))
        before = float(f.s.vel[0])
        f.fly(DT, engine=1, gimbal=(1, 0))
        assert float(f.s.engine_on) == 1
        return float(f.s.vel[0]) - before

    P = quiet()
    mass = p(P, "dry_mass") + p(P, "fuel_mass")
    assert push(0.4) / push(0) == pytest.approx(mass / (mass - 0.4 * p(P, "fuel_mass")), rel=1e-2)


# ---------------------------------------------------------------- steering


def test_gimbal_turns_the_nose_away_from_the_deflection():
    P = quiet(**VACUUM)

    def turn(gimbal) -> np.ndarray:
        f = Flight(P, pos=HIGH, vel=(0, 0, -50), quat=UPRIGHT).ignite(throttle=1)
        return vec(f.fly(0.5, throttle=1, gimbal=gimbal).s.omega)

    x0, y0, _ = turn((1, 0))
    assert y0 < -0.01
    assert abs(x0) < 1e-6
    assert turn((-1, 0))[1] == pytest.approx(-y0, rel=1e-4)
    assert turn((0, 1))[0] == pytest.approx(-y0, rel=1e-4)


def test_grid_fins_steer_in_air_and_reverse_with_the_airflow():
    def omega(vz: float, **overrides) -> np.ndarray:
        return vec(Flight(quiet(**overrides), pos=HIGH, vel=(0, 0, vz), quat=UPRIGHT).fly(1, fins=(1, 0)).s.omega)

    assert omega(-150, **VACUUM) == pytest.approx([0, 0, 0], abs=1e-9)
    x, y, _ = omega(-150)
    assert y > 0.01
    assert abs(x) < 1e-6
    assert omega(150)[1] < -0.01  # tail first: the same deflection turns it the other way


def test_cold_gas_thrusters_turn_it_until_the_gas_runs_out():
    P = quiet(**VACUUM, rcs_gas=0.5)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(0.5, rcs=(1, 1, 1))
    assert float(f.s.rcs_gas) == pytest.approx(0, abs=1e-6)
    spin = vec(f.s.omega)
    assert (spin > 0).all()
    f.fly(1, rcs=(1, 1, 1))
    assert np.abs(vec(f.s.omega)) == pytest.approx(np.abs(spin), abs=0.01)


# ---------------------------------------------------------------- numerical safety


def test_a_fast_roll_does_not_grow_the_wobble():
    """Torque-free, the pitch/yaw rates only turn about the axis: their size stays put, even at a fast roll."""
    f = Flight(quiet(**VACUUM), pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT, omega=(0.05, 0.0, 9.0)).fly(2)
    assert float(np.hypot(*vec(f.s.omega[:2]))) == pytest.approx(0.05, rel=1e-3)
    assert float(f.s.omega[2]) == pytest.approx(9.0, rel=1e-4)


def test_spinning_faster_than_a_stage_survives_is_lost():
    f = Flight(quiet(**VACUUM), pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT, omega=(0.0, 0.0, env.MAX_SPIN + 1)).fly(DT)
    assert f.outcome == env.LOST


def test_foot_friction_does_not_spin_the_stage_up():
    P = quiet()
    quat = tilted_x(math.radians(8))
    f = Flight(P, pos=on_deck(P, quat), vel=(3, -2, -1), quat=quat, fuel=500, legs=1.0, omega=(0, 0, 2.0))
    peak = 0.0
    for _ in range(40):
        peak = max(peak, abs(float(f.fly(DT).s.omega[2])))
    assert peak <= 2.0 + 1e-3


def test_nothing_non_finite_leaves_an_environment():
    P = quiet()
    e, _ = env.place(P, pos=jnp.array(HIGH), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT))
    broken = e._replace(world=e.world._replace(omega=jnp.array([jnp.nan, 0.0, 0.0])))
    e2, obs, reward, info = env.step(broken, jnp.zeros(env.ACTION_SIZE), jax.random.PRNGKey(0))
    assert int(e2.outcome) == env.LOST
    assert bool(jnp.all(jnp.isfinite(obs))) and bool(jnp.isfinite(reward)) and bool(jnp.all(jnp.isfinite(info)))


def test_extreme_states_and_controls_stay_finite():
    """Any attitude, fast tumbling, 120 m/s in any direction, touching down at odd angles, bang-bang controls."""
    n, steps = 256, 300
    ks = jax.random.split(jax.random.PRNGKey(5), 8)
    table = jnp.asarray(columns())
    prm = jax.vmap(lambda k: env.sample_params(k, table, jnp.float32(1.0)))(jax.random.split(ks[0], n))
    q = jax.random.normal(ks[1], (n, 4))
    q = q / jnp.linalg.norm(q, axis=1, keepdims=True)
    omega = jax.random.normal(ks[2], (n, 3)) * jnp.array([1.5, 1.5, 3.0])
    vel = jax.random.normal(ks[3], (n, 3)) * 12.0
    pos = jnp.concatenate([jax.random.normal(ks[4], (n, 2)) * 20, 18 + jax.random.uniform(ks[5], (n, 1)) * 10], 1)
    legs = (jax.random.uniform(ks[6], (n,)) < 0.7).astype(jnp.float32)
    envs, _ = jax.vmap(lambda p, x, v, qq, w, lg: env.place(p, x, v, qq, w, legs=lg))(prm, pos, vel, q, omega, legs)

    @jax.jit
    def fly(envs):
        def body(envs, i):
            u = jax.random.uniform(jax.random.fold_in(ks[7], i), (n, env.ACTION_SIZE), minval=-1.0, maxval=1.0)
            new, *_ = jax.vmap(env.step)(envs, jnp.sign(u), jax.random.split(jax.random.fold_in(ks[7], i), n))
            return new, None

        return jax.lax.scan(body, envs, jnp.arange(steps))[0]

    world = fly(envs).world
    for name in ("pos", "vel", "quat", "omega"):
        assert bool(jnp.all(jnp.isfinite(getattr(world, name)))), name


# ---------------------------------------------------------------- legs, thrusters and sensors


def test_legs_deploy_over_leg_deploy_time_and_cannot_be_stowed_again():
    P = quiet(**VACUUM, leg_deploy_time=2.0)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(DT, legs=1)
    f.fly(1 - DT, legs=-1)  # asking to stow them changes nothing
    assert float(f.s.legs) == pytest.approx(0.5, abs=1e-5)
    assert float(f.obs[LEGS_SEEN]) == pytest.approx(0.5, abs=1e-5)  # the flight computer sees it
    f.fly(1.5)
    assert float(f.s.legs) == 1


def test_coming_down_on_the_deck_without_legs_is_a_crash():
    P = quiet()
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -1), quat=UPRIGHT, fuel=500).fly(5)
    assert f.outcome == env.CRASHED
    # Deploying but not yet locked when the base reaches the deck: they take no load.
    slow = quiet(leg_deploy_time=4.0)
    half = Flight(slow, pos=on_deck(slow), vel=(0, 0, -1), quat=UPRIGHT, fuel=500, legs=0.9).fly(5)
    assert half.outcome == env.CRASHED


def test_legs_out_in_too_strong_an_airflow_are_torn_off():
    P = quiet(leg_max_q=10.0)
    fast = Flight(P, pos=(0, 0, 500), vel=(0, 0, -150), quat=UPRIGHT, legs=1.0).fly(0.2)  # q ≈ 13 kPa
    assert float(fast.s.legs_broken) == 1
    assert float(fast.obs[LEGS_SEEN]) == -1  # the flight computer knows
    slow = Flight(P, pos=(0, 0, 500), vel=(0, 0, -60), quat=UPRIGHT).fly(0.2, legs=1)  # q ≈ 2 kPa
    assert float(slow.s.legs_broken) == 0


def test_the_flight_computer_ignores_a_leg_command_in_too_strong_an_airflow():
    P = quiet(leg_max_q=40.0)
    fast = Flight(P, pos=(0, 0, 500), vel=(0, 0, -150), quat=UPRIGHT).fly(0.2, legs=1)  # q ≈ 13 kPa, over 7 kPa
    assert float(fast.s.legs_cmd) == 0
    assert float(fast.s.legs) == 0
    slower = Flight(P, pos=(0, 0, 500), vel=(0, 0, -100), quat=UPRIGHT).fly(0.2, legs=1)  # q ≈ 6 kPa
    assert float(slower.s.legs_cmd) == 1
    assert float(slower.s.legs) > 0


def test_torn_off_legs_cannot_be_landed_on():
    P = quiet(leg_max_q=10.0)
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -1), quat=UPRIGHT, fuel=500, legs=1.0)
    f.env = f.env._replace(world=f.s._replace(legs_broken=jnp.ones(())))
    assert f.fly(5).outcome == env.CRASHED


def test_cold_gas_thrusters_push_as_well_as_turn():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(0.5, rcs=(0, 1, 0))
    assert float(f.s.vel[0]) > 0  # pushed sideways at the top...
    assert float(f.s.omega[1]) > 0  # ...which also turns it


def test_a_pitch_swing_dies_out_in_air_and_not_in_vacuum():
    def swing(**overrides) -> np.ndarray:
        f = Flight(quiet(**overrides), pos=HIGH, vel=(0, 0, -150), quat=UPRIGHT, omega=(0.1, 0, 0))
        return np.array([float(f.fly(DT).s.omega[0]) for _ in range(280)])

    assert swing(**VACUUM)[-1] == pytest.approx(0.1, rel=1e-3)
    # In air the stage weathervanes back and forth, ever less: the grid fins at the top damp it, about halving the
    # swing every 4 s at 150 m/s, as a lightly damped arrow does.
    in_air = np.abs(swing())
    assert in_air[120:160].max() < 0.3 * 0.1
    assert in_air[240:].max() < 0.1 * 0.1


def test_the_pilot_sees_the_latest_frame_and_those_a_quarter_half_and_whole_second_before():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT)
    heights = []
    for _ in range(25):
        f.fly(DT)
        heights.append(float(f.obs[2]))  # the latest frame's height, as it reads (scaled) at each step
    frames = np.asarray(f.obs).reshape(len(env.HISTORY), env.FRAME_SIZE)
    for k, lag in enumerate(env.HISTORY):
        assert float(frames[k, 2]) == pytest.approx(heights[-1 - lag], abs=1e-6)


def test_the_pilot_sees_how_the_deck_is_turning():
    P = quiet(wave_height=3.0)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(6)
    deck = physics.deck_at(f.s.t, f.s)
    assert np.asarray(f.obs[env.FRAME_SIZE - 2 : env.FRAME_SIZE]) == pytest.approx(
        np.asarray(deck.angular[:2]) * 10, abs=1e-5
    )


def test_the_flight_computer_reads_its_gyros_and_accelerometers_with_their_bias():
    P = quiet(**VACUUM)
    bias = (0.01, -0.02, 0.005, 0.3, -0.1, 0.2)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT, omega=(0.05, 0, 0), bias=bias)
    assert vec(f.obs[18:21]) == pytest.approx((np.array([0.05, 0, 0]) + bias[:3]) * 2, abs=1e-6)
    assert vec(f.obs[21:24]) == pytest.approx(np.array(bias[3:]) / 20, abs=1e-6)  # weightless: only the bias


# ---------------------------------------------------------------- touchdown and endings


def on_deck(P, quat=UPRIGHT, gap=0.05):
    return (0.0, 0.0, height_above_deck(P, quat, gap, fuel=500))


def test_a_gentle_touchdown_settles_and_counts_as_landed():
    P = quiet()
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -1), quat=UPRIGHT, fuel=500, legs=1.0).fly(10)
    assert f.outcome == env.LANDED
    assert float(f.s.contacts) == 4
    assert float(f.s.impact) < p(P, "leg_crush_speed")
    assert float(f.s.t) < 4


def test_touching_down_sliding_sideways_breaks_the_legs():
    P = quiet()
    slide = p(P, "leg_side_speed")
    ok = Flight(P, pos=on_deck(P), vel=(slide - 0.5, 0, -1), quat=UPRIGHT, fuel=500, legs=1.0).fly(10)
    assert ok.outcome != env.CRASHED
    broken = Flight(P, pos=on_deck(P), vel=(slide + 1.0, 0, -1), quat=UPRIGHT, fuel=500, legs=1.0).fly(10)
    assert broken.outcome == env.CRASHED


def test_touching_down_leaning_against_the_deck_breaks_the_legs():
    P = quiet()
    limit = math.radians(p(P, "leg_touch_tilt"))
    for lean, crashed in [(limit - math.radians(3), False), (limit + math.radians(3), True)]:
        quat = tilted_x(lean)
        f = Flight(P, pos=on_deck(P, quat), vel=(0, 0, -1), quat=quat, fuel=500, legs=1.0).fly(10)
        assert (f.outcome == env.CRASHED) == crashed
        assert float(f.s.touch_tilt) == pytest.approx(lean, abs=math.radians(1))


def test_touching_down_too_fast_is_a_crash():
    P = quiet()
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -(p(P, "leg_crush_speed") + 2)), quat=UPRIGHT, fuel=500, legs=1.0).fly(5)
    assert f.outcome == env.CRASHED


def tilt_limits(P) -> tuple[float, float]:
    """The lean (rad) at which the centre of mass passes beyond the feet: leaning towards one leg, and towards the gap
    between two (the line between neighbouring feet is LEG_SPAN / sqrt 2 from the axis)."""
    height = float(
        physics.com_height_of(
            env.place(P, pos=jnp.zeros(3), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT), fuel=500)[0].world
        )
    )
    height += physics.FOOT_DROP
    return math.atan(physics.LEG_SPAN / height), math.atan(physics.LEG_SPAN / math.sqrt(2) / height)


@pytest.mark.parametrize("towards", ["one leg", "two legs"])
def test_it_tips_over_once_its_centre_of_mass_passes_beyond_the_feet_and_not_before(towards):
    P = quiet(leg_touch_tilt=60)  # legs that take any lean at touchdown, to see the tipping alone
    one, two = tilt_limits(P)
    limit = one if towards == "one leg" else two
    axis = (1.0, 0.0, 0.0) if towards == "one leg" else (1 / math.sqrt(2), 1 / math.sqrt(2), 0.0)

    def lean(angle: float) -> Flight:
        quat = (math.cos(angle / 2), *(a * math.sin(angle / 2) for a in axis))
        return Flight(P, pos=on_deck(P, quat), vel=(0, 0, 0), quat=quat, fuel=500, legs=1.0).fly(15)

    within = lean(limit - math.radians(4))
    assert within.outcome != env.TIPPED  # it falls back onto its legs
    assert float(physics.tilt_of(within.s.quat)) < math.radians(3)
    assert lean(limit + math.radians(4)).outcome == env.TIPPED


def test_on_a_rolling_deck_a_booster_still_on_its_legs_is_at_rest():
    """The deck under the booster's centre of mass moves with the roll: riding the deck it is at rest, though it moves
    well over 0.5 m/s relative to the deck's centre."""
    P = quiet(wave_height=4.3, swell_height=0.8)
    e, _ = env.place(P, pos=jnp.array([0.0, 0.0, 500.0]), vel=jnp.zeros(3), quat=jnp.array(UPRIGHT))
    s, fastest = e.world, None
    for _ in range(1500):
        s = physics.advance_ship(s, physics.PHYSICS_DT)._replace(t=s.t + physics.PHYSICS_DT)
        rate = float(jnp.linalg.norm(physics.deck_at(s.t, s).angular))
        if fastest is None or rate > fastest[0]:
            fastest = (rate, s)
    s = fastest[1]
    deck = physics.deck_at(s.t, s)
    pos = deck.centre + jnp.array([0.0, 0.0, 16.2])
    vel = deck.velocity + jnp.cross(deck.angular, pos - deck.centre)
    riding = s._replace(pos=pos, vel=vel, omega=deck.angular, contacts=jnp.float32(4), settle=jnp.float32(0))
    assert float(jnp.linalg.norm(vel - deck.velocity)) > 0.5
    assert float(env.judge(riding)[1]) > 0  # settling, as at rest


def test_coming_down_beside_the_ship_is_a_splash():
    f = Flight(quiet(), pos=(200, 0, 40), vel=(0, 0, -10), quat=UPRIGHT).fly(10)
    assert f.outcome == env.SPLASHED


@pytest.mark.parametrize(
    ("pos", "quat"),
    [(HIGH, tilted_x(1.25)), ((2600, 0, 3000), UPRIGHT), ((0, 0, 6100), UPRIGHT)],
    ids=["tilted", "far", "high"],
)
def test_tilting_or_drifting_away_loses_it(pos, quat):
    assert Flight(quiet(), pos=pos, vel=(0, 0, 0), quat=quat).fly(1).outcome == env.LOST


def test_still_flying_after_a_minute_is_a_timeout():
    f = Flight(quiet(**VACUUM, gravity=1), pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(2 * physics.MAX_TIME)
    assert f.outcome == env.TIMEOUT
    assert float(f.s.t) == pytest.approx(physics.MAX_TIME, abs=1e-3)


def test_an_upright_booster_on_a_calm_sea_stays_put():
    P = quiet()
    f = Flight(P, pos=on_deck(P, gap=0.0), vel=(0, 0, 0), quat=UPRIGHT, fuel=500, legs=1.0).fly(1)
    assert float(f.s.pos[2]) > physics.DECK_HEIGHT
    assert np.linalg.norm(vec(f.s.vel)) < 0.05
    assert float(physics.quat_to_mat(f.s.quat)[2, 2]) == pytest.approx(1, abs=1e-6)


# ---------------------------------------------------------------- sensing


def test_the_flight_computer_sees_what_happened_sensor_latency_ago():
    def flight(latency: float) -> list[np.ndarray]:
        f = Flight(quiet(sensor_latency=latency), pos=HIGH, vel=(5, 0, -100), quat=UPRIGHT)
        seen = []
        for _ in range(40):
            seen.append(vec(f.fly(DT, fins=(0.5, 0)).obs))
        return seen

    now, late = flight(0), flight(0.1)
    for k in range(2, len(now)):
        assert late[k] == pytest.approx(now[k - 2])


# ---------------------------------------------------------------- determinism


def trace(P, seed: int) -> np.ndarray:
    f = Flight(P, seed=seed, pos=HIGH, vel=(5, 0, -100), quat=UPRIGHT).ignite(throttle=0.5)
    f.fly(3, throttle=0.5, gimbal=(0.3, -0.2))
    return np.concatenate([vec(f.s.pos), vec(f.s.vel), vec(f.s.quat), vec(f.obs)])


def test_the_same_key_flies_the_same_attempt():
    noisy = quiet(thrust_noise=0.02, actuator_noise=0.05, gust_strength=4, turbulence=2, gps_noise=2)
    assert (trace(noisy, 7) == trace(noisy, 7)).all()
    assert not (trace(noisy, 7) == trace(noisy, 8)).all()


def test_with_every_noise_off_the_key_has_no_say():
    assert (trace(quiet(), 7) == trace(quiet(), 8)).all()


def test_after_an_attempt_ends_the_next_one_sees_only_its_own_history():
    """Training starts a new attempt in place when one ends (step_autoreset): from then on the pilot must see exactly
    what a freshly reset attempt sees, nothing of the attempt before."""
    table = jnp.asarray(columns())
    difficulty = jnp.float32(0.5)
    levels_all = jnp.full(len(env.CURRICULUM), difficulty)
    # A drop straight into the sea beside the ship ends within a few steps.
    P = quiet()
    e, _ = env.place(P, pos=jnp.array([400.0, 0.0, 30.0]), vel=jnp.array([0.0, 0.0, -50.0]), quat=jnp.array(UPRIGHT))
    act = jnp.zeros(env.ACTION_SIZE)
    step = jax.jit(lambda e, k: env.step_autoreset(e, act, k, table, levels_all))
    key = jax.random.PRNGKey(5)
    for _ in range(200):
        key, k = jax.random.split(key)
        out = step(e, k)
        e = out.env
        if bool(out.done):
            break
    assert bool(out.done)
    # What reset gives for that key, then stepped by hand alongside.
    _, k_params, k_reset, k_level = jax.random.split(k, 4)
    levels = jnp.full(len(env.CURRICULUM), difficulty)
    level, _ = env.curriculum_levels(k_level, levels)
    params = env.sample_params(k_params, table, level)
    fresh, fresh_obs = env.reset(k_reset, params)
    assert np.asarray(out.obs) == pytest.approx(np.asarray(fresh_obs))
    reference = fresh
    for _ in range(30):
        key, k = jax.random.split(key)
        out = step(e, k)
        e = out.env
        k_step = jax.random.split(k, 5)[0]
        reference, ref_obs, _, _ = env.step(reference, act, k_step)
        if bool(out.done):
            break
        assert np.asarray(out.obs) == pytest.approx(np.asarray(ref_obs), abs=1e-6)

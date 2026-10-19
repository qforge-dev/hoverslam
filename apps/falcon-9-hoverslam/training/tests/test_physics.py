"""What the droneship physics must get right, checked from exact starting states in a quiet world: falling,
the engine and its limits, steering, touchdown and every way an attempt ends. The viewer's
tests/physics.test.ts checks the same for its TypeScript port."""

import math

import numpy as np
import pytest

from rocket import env, physics
from rocket.params import INDEX
from tests.world import FLAT_AIR, HIGH, UPRIGHT, VACUUM, Flight, height_above_deck, quiet, tilted_x

G0 = 9.80665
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
    standing = Flight(P, pos=(0, 0, height_above_deck(P, UPRIGHT, 0.01)), vel=(0, 0, 0), quat=UPRIGHT).fly(1)
    assert float(standing.s.specific_force[2]) == pytest.approx(p(P, "gravity"), abs=0.01)


def test_holds_terminal_speed_and_slows_down_to_it():
    P = quiet(**FLAT_AIR)
    mass = p(P, "dry_mass") + 1000
    terminal = math.sqrt(
        2 * mass * p(P, "gravity") / (p(P, "air_density") * p(P, "drag_coefficient") * physics.AXIAL_AREA)
    )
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


def test_accelerates_at_thrust_over_mass_and_burns_thrust_over_isp_g0():
    P = quiet(**VACUUM)
    f = Flight(P, pos=HIGH, vel=(0, 0, -100), quat=UPRIGHT).ignite(throttle=1).fly(3, throttle=1)
    assert float(f.s.throttle) == pytest.approx(1, abs=1e-4)
    fuel, vz = float(f.s.fuel), float(f.s.vel[2])
    f.fly(DT, throttle=1)
    burn = p(P, "max_thrust") / (p(P, "isp") * G0)
    assert (fuel - float(f.s.fuel)) / DT == pytest.approx(burn, rel=1e-3)
    mass = p(P, "dry_mass") + (fuel + float(f.s.fuel)) / 2
    assert (float(f.s.vel[2]) - vz) / DT == pytest.approx(p(P, "max_thrust") / mass - p(P, "gravity"), rel=1e-3)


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
    f = Flight(P, pos=(0, 0, height_above_deck(P, UPRIGHT, 0.01)), vel=(0, 0, 0), quat=UPRIGHT).fly(0.2)
    f.fly(1, engine=1)
    assert (float(f.s.engine_on), float(f.s.ignitions_left)) == (0, p(P, "max_ignitions"))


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


def test_grid_fins_steer_only_in_air_flowing_from_the_base():
    def omega(vz: float, **overrides) -> np.ndarray:
        return vec(Flight(quiet(**overrides), pos=HIGH, vel=(0, 0, vz), quat=UPRIGHT).fly(1, fins=(1, 0)).s.omega)

    assert omega(-150, **VACUUM) == pytest.approx([0, 0, 0], abs=1e-9)
    assert omega(150) == pytest.approx([0, 0, 0], abs=1e-9)
    x, y, _ = omega(-150)
    assert y > 0.01
    assert abs(x) < 1e-6


def test_cold_gas_thrusters_turn_it_until_the_gas_runs_out():
    P = quiet(**VACUUM, rcs_gas=0.5)
    f = Flight(P, pos=HIGH, vel=(0, 0, 0), quat=UPRIGHT).fly(0.5, rcs=(1, 1, 1))
    assert float(f.s.rcs_gas) == pytest.approx(0, abs=1e-6)
    spin = vec(f.s.omega)
    assert (spin > 0).all()
    f.fly(1, rcs=(1, 1, 1))
    assert np.abs(vec(f.s.omega)) == pytest.approx(np.abs(spin), abs=0.01)


# ---------------------------------------------------------------- touchdown and endings


def on_deck(P, quat=UPRIGHT, gap=0.05):
    return (0.0, 0.0, height_above_deck(P, quat, gap, fuel=500))


def test_a_gentle_touchdown_settles_and_counts_as_landed():
    P = quiet()
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -1), quat=UPRIGHT, fuel=500).fly(10)
    assert f.outcome == env.LANDED
    assert float(f.s.contacts) == 4
    assert float(f.s.impact) < p(P, "leg_crush_speed")
    assert float(f.s.t) < 4


def test_touching_down_too_fast_is_a_crash():
    P = quiet()
    f = Flight(P, pos=on_deck(P), vel=(0, 0, -(p(P, "leg_crush_speed") + 2)), quat=UPRIGHT, fuel=500).fly(5)
    assert f.outcome == env.CRASHED


def test_touching_down_leaning_over_tips_it():
    P = quiet()
    quat = tilted_x(math.radians(20))
    f = Flight(P, pos=on_deck(P, quat), vel=(0, 0, -1), quat=quat, fuel=500).fly(5)
    assert f.outcome == env.TIPPED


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
    f = Flight(P, pos=on_deck(P, gap=0.0), vel=(0, 0, 0), quat=UPRIGHT, fuel=500).fly(1)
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

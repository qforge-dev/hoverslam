"""The air loads on their own, for any airflow: packages/sim/tests/aerodynamics.test.ts checks the same
for the TypeScript port."""

import math
from typing import NamedTuple

import jax.numpy as jnp
import numpy as np
import pytest

from rocket import physics
from rocket.params import INDEX
from tests.world import quiet

P = quiet()
RHO = 1.2
SOUND = 340.0
H = 15.0  # centre of mass above the base, below the centre of pressure
STALL = math.radians(float(P[INDEX["fin_stall_angle"]]))


class Loads(NamedTuple):
    drag: np.ndarray
    drag_torque: np.ndarray
    fins: np.ndarray
    fins_torque: np.ndarray


def loads(
    v, fins=(0.0, 0.0), h=H, air=RHO, sound=SOUND, omega=(0.0, 0.0, 0.0), legs=0.0, thrust=0.0, com=(0, 0)
) -> Loads:
    out = physics.aerodynamics(
        jnp.asarray(v, jnp.float32),
        jnp.asarray(omega, jnp.float32),
        jnp.asarray(air),
        jnp.asarray(sound),
        jnp.asarray(fins, jnp.float32),
        jnp.asarray(legs),
        jnp.asarray(thrust),
        jnp.asarray(h),
        jnp.asarray(com, jnp.float32),
        P,
    )
    return Loads(*(np.asarray(x, np.float64) for x in out))


@pytest.fixture
def lift_only(monkeypatch):
    """Grid fins without their drag, to look at their lift alone."""
    monkeypatch.setattr(physics, "FIN_DRAG_AREA", 0.0)


def angled(deg: float, speed: float = 100.0) -> tuple[float, float, float]:
    """Air arriving `deg` degrees off the axis in the x plane, as when falling engine first."""
    a = math.radians(deg)
    return (speed * math.sin(a), 0.0, -speed * math.cos(a))


def q(speed: float) -> float:
    return 0.5 * RHO * speed**2


# ---------------------------------------------------------------- body drag


def test_no_air_no_loads():
    for x in loads((30, -20, -200), (1, 1), air=0.0):
        assert x == pytest.approx([0, 0, 0])


@pytest.mark.parametrize("v", [(0, 0, -100), (50, 0, -100), (-20, 35, 80), (10, 10, 0)])
def test_drag_opposes_the_airflow_and_grows_with_speed_squared(v):
    drag = loads(v).drag
    assert np.dot(drag, v) < 0
    assert np.linalg.norm(loads(np.multiply(v, 2)).drag) / np.linalg.norm(drag) == pytest.approx(4, rel=1e-5)


def test_straight_drag_is_q_cd_area_without_torque():
    cd = float(P[INDEX["drag_coefficient"]])
    assert loads((0, 0, -100)).drag[2] == pytest.approx(q(100) * cd * physics.AXIAL_AREA, rel=1e-5)
    assert loads((0, 0, -150)).drag_torque == pytest.approx([0, 0, 0])


def test_drag_rises_through_the_transonic_range():
    assert float(physics.drag_rise(jnp.float32(0.7))) == 1
    assert float(physics.drag_rise(jnp.float32(1.1))) == pytest.approx(1.6)
    subsonic = loads((0, 0, -0.7 * SOUND)).drag[2] / 0.7**2
    supersonic = loads((0, 0, -1.2 * SOUND)).drag[2] / 1.2**2
    assert supersonic / subsonic == pytest.approx(1.6, rel=1e-4)


# The slender-body side load (Allen & Perkins, NACA TR 1048; Jorgensen, NASA TR R-474): normal force coefficient
# C_N = (A_base / A_ref) sin 2a cos(a/2) + eta Cdc (A_plan / A_ref) sin^2 a.
PLAN = physics.LENGTH * 2 * physics.RADIUS


def normal_force(deg: float, speed: float = 100.0) -> float:
    a = math.radians(deg)
    pot = physics.BASE_AREA * math.sin(2 * a) * math.cos(a / 2)
    cross = physics.CROSSFLOW_FACTOR * physics.CROSSFLOW_DRAG * PLAN * math.sin(a) ** 2
    return q(speed) * (pot + cross)


def test_side_on_it_is_a_cylinder_in_crossflow_acting_halfway_up():
    side = loads((100, 0, 0))
    assert side.drag[0] == pytest.approx(-q(100) * physics.CROSSFLOW_FACTOR * physics.CROSSFLOW_DRAG * PLAN, rel=1e-5)
    assert side.drag_torque[1] == pytest.approx((physics.LENGTH / 2 - H) * side.drag[0], rel=1e-4)


@pytest.mark.parametrize("deg", [1, 2, 5, 10, 20, 45, 70])
def test_the_side_force_at_any_angle_is_the_slender_body_normal_force(deg):
    assert -loads(angled(deg)).drag[0] == pytest.approx(normal_force(deg), rel=1e-4)


def test_at_small_angles_it_pushes_several_times_less_than_the_whole_side_area_broadside_would():
    # The earlier model took the drag coefficient times the whole side area times speed times sideways speed.
    a = math.radians(4)
    whole_side = q(100) * float(P[INDEX["drag_coefficient"]]) * PLAN * math.sin(a)
    assert -loads(angled(4)).drag[0] < whole_side / 3


def test_a_crosswind_at_fall_speed_pushes_the_stage_about_as_much_as_the_published_model_says():
    # Falling at 150 m/s through an 11 m/s crosswind at sea level, the airflow is 4.2 degrees off the axis: about
    # 31 kN sideways on the body, about 1 m/s² on a 27 t stage, before the grid fins.
    side = -loads((11.0, 0.0, -150.0)).drag[0]
    assert side == pytest.approx(31e3, rel=0.1)


def test_drag_along_the_body_twists_a_stage_with_its_centre_of_mass_off_the_axis():
    out = loads((0.0, 0.0, -100.0), com=(0.2, -0.1))
    assert out.drag_torque == pytest.approx([0.1 * out.drag[2], 0.2 * out.drag[2], 0.0], rel=1e-5)


def test_a_bare_body_falling_flat_end_first_is_unstable_and_the_grid_fins_make_it_stable():
    """At small angles the potential-flow lift acts at the leading end, below the centre of mass, so the body alone
    turns further from the airflow; the grid fins at the top, far above the centre of mass, turn it back."""
    out = loads(angled(5))
    assert out.drag_torque[1] > 0  # the body alone: away from the flow
    assert out.drag_torque[1] + out.fins_torque[1] < 0  # with the fins: back into it
    # Broadside, the crossflow acts halfway up, above the centre of mass: it turns the top downwind.
    assert loads((100, 0, 0)).drag_torque[1] < 0


# ---------------------------------------------------------------- grid fins


def test_fins_follow_their_deflection_in_air_from_either_end(lift_only):
    falling = loads((0, 0, -100), (1, 0)).fins
    authority = float(P[INDEX["grid_fin_authority"]])
    assert falling[0] == pytest.approx(authority * q(100) * physics.FIN_AREA, rel=1e-5)
    assert falling[1] == 0
    assert loads((0, 0, -100), (-0.5, 0)).fins[0] == pytest.approx(-0.5 * falling[0], rel=1e-5)
    # Tail first, air from the top: the lattice works the same, so the same deflection pushes the other way.
    assert loads((0, 0, 100), (1, 0)).fins[0] == pytest.approx(-falling[0], rel=1e-5)
    assert loads((0, 0, -100), (1, 0)).fins_torque[1] > 0


def test_fin_lift_is_linear_up_to_the_stall_then_breaks_down():
    def lift(deg: float) -> float:
        return float(physics.fin_lift(jnp.float32(math.radians(deg)), jnp.float32(STALL)))

    slope = 1 / physics.FIN_MAX_DEFLECTION
    stall_deg = math.degrees(STALL)
    assert lift(10) == pytest.approx(slope * math.radians(10), rel=1e-5)
    peak = slope * STALL
    assert lift(stall_deg) == pytest.approx(peak, rel=1e-5)
    assert lift(stall_deg + 4) < 0.9 * peak
    assert 0.4 * peak < lift(stall_deg + 15) < 0.65 * peak
    assert lift(-(stall_deg + 8)) == pytest.approx(-lift(stall_deg + 8), rel=1e-5)


def test_sideways_airflow_adds_to_a_fins_angle_and_can_stall_it(lift_only):
    assert loads(angled(-10), (1, 0)).fins[0] < loads(angled(-10), (0.5, 0)).fins[0]
    assert loads(angled(10), (1, 0)).fins[0] > loads(angled(10), (0.5, 0)).fins[0]


def test_undeflected_fins_push_against_sideways_motion():
    assert loads(angled(10)).fins[0] < 0
    assert loads(angled(-10)).fins[0] > 0


def test_fin_lift_fades_out_broadside_leaving_their_drag():
    fins = loads((100, 0, 0), (1, 0)).fins
    assert fins == pytest.approx([-q(100) * physics.FIN_DRAG_AREA, 0, 0], rel=1e-5)


def test_fins_choke_near_mach_1():
    assert float(physics.fin_choke(jnp.float32(0.7))) == 1
    assert float(physics.fin_choke(jnp.float32(1.0))) == pytest.approx(0.5)
    assert float(physics.fin_choke(jnp.float32(1.5))) == 1

    def per(mach: float) -> float:
        return loads((0, 0, -mach * SOUND), (0.5, 0)).fins[0] / q(mach * SOUND)

    assert per(1.0) / per(0.6) == pytest.approx(0.5, rel=1e-4)


def test_speed_of_sound():
    assert float(physics.speed_of_sound(jnp.float32(0))) == pytest.approx(340.3, abs=0.1)
    assert float(physics.speed_of_sound(jnp.float32(11000))) == pytest.approx(295.1, abs=0.1)
    assert float(physics.speed_of_sound(jnp.float32(20000))) == float(physics.speed_of_sound(jnp.float32(11000)))


def test_reversed_flow_mirrors_sideways_airflow_too(lift_only):
    # Tail first and sliding sideways, undeflected fins still push against the sliding.
    assert loads((10, 0, 100)).fins[0] < 0
    assert loads((-10, 0, 100)).fins[0] > 0


# ---------------------------------------------------------------- what the newer effects add


def test_fin_drag_acts_along_the_flow_and_grows_with_lift():
    straight = loads((0, 0, -100)).fins
    assert straight == pytest.approx([0, 0, q(100) * physics.FIN_DRAG_AREA], rel=1e-5)
    deflected = loads((0, 0, -100), (0.5, 0)).fins
    assert deflected[2] == pytest.approx(straight[2] * (1 + physics.FIN_INDUCED_DRAG * 0.25), rel=1e-5)


def test_fins_at_the_top_steady_the_stage_like_an_arrows_feathers():
    # Sliding +x while falling engine first: fin drag at the top swings the nose against the motion.
    assert loads(angled(10)).fins_torque[1] < 0


def test_deployed_legs_add_drag():
    stowed, deployed = loads((0, 0, -100)).drag[2], loads((0, 0, -100), legs=1.0).drag[2]
    assert deployed - stowed == pytest.approx(q(100) * physics.LEG_DRAG_AREA, rel=1e-5)
    assert loads((0, 0, -100), legs=0.5).drag[2] - stowed == pytest.approx(0.5 * (deployed - stowed), rel=1e-5)


def test_the_plume_blanks_out_base_drag_when_firing_into_the_flow():
    base = loads((0, 0, -100)).drag[2]
    firing = loads((0, 0, -100), thrust=800e3).drag[2]
    assert firing < 0.3 * base
    assert loads((0, 0, -100), thrust=20e3).drag[2] > 0.5 * base  # a weak plume barely shields
    # With the air arriving from the top the plume points downstream and shields nothing.
    assert loads((0, 0, 100), thrust=800e3).drag[2] == pytest.approx(loads((0, 0, 100)).drag[2], rel=1e-5)


def test_turning_through_the_air_is_damped():
    spin = (0.1, -0.05, 0.0)
    still, turning = loads((0, 0, -150)), loads((0, 0, -150), omega=spin)
    damping = turning.drag_torque - still.drag_torque
    assert damping[0] < 0 < damping[1]  # against the turn
    # At least the potential-flow lift at the leading end, linear in the turn: -rho A_base |w| h² omega.
    linear = -RHO * physics.BASE_AREA * 150 * H**2
    assert damping[0] < linear * 0.1 * 0.999
    assert damping[1] > linear * -0.05 * 0.999
    # The fins sweeping through the air resist the turn too.
    assert (turning.fins_torque - still.fins_torque)[0] < 0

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


def loads(v, fins=(0.0, 0.0), h=H, air=RHO, sound=SOUND) -> Loads:
    v_air, f = jnp.asarray(v, jnp.float32), jnp.asarray(fins, jnp.float32)
    out = physics.aerodynamics(v_air, jnp.asarray(air), jnp.asarray(sound), f, jnp.asarray(h), jnp.zeros(2), P)
    return Loads(*(np.asarray(x, np.float64) for x in out))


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


def test_side_on_it_is_a_cylinder_in_crossflow_acting_halfway_up():
    side = loads((100, 0, 0))
    assert side.drag[0] == pytest.approx(-q(100) * physics.CROSSFLOW_DRAG * physics.LATERAL_AREA, rel=1e-5)
    assert side.drag_torque[1] == pytest.approx((physics.CP_BROADSIDE * physics.LENGTH - H) * side.drag[0], rel=1e-4)


def test_drag_along_the_body_twists_a_stage_with_its_centre_of_mass_off_the_axis():
    v_air = jnp.asarray((0.0, 0.0, -100.0), jnp.float32)
    out = physics.aerodynamics(
        v_air, jnp.asarray(RHO), jnp.asarray(SOUND), jnp.zeros(2), jnp.asarray(H), jnp.array([0.2, -0.1]), P
    )
    axial = float(out.drag[2])
    assert np.asarray(out.drag_torque) == pytest.approx([0.1 * axial, 0.2 * axial, 0.0], rel=1e-5)


def test_side_drag_turns_the_nose_against_the_motion():
    assert loads((20, 0, -100)).drag_torque[1] < 0
    assert loads((20, 0, -100), h=40.0).drag_torque[1] > 0


# ---------------------------------------------------------------- grid fins


def test_fins_follow_their_deflection_in_air_from_either_end():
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


def test_sideways_airflow_adds_to_a_fins_angle_and_can_stall_it():
    assert loads(angled(-10), (1, 0)).fins[0] < loads(angled(-10), (0.5, 0)).fins[0]
    assert loads(angled(10), (1, 0)).fins[0] > loads(angled(10), (0.5, 0)).fins[0]


def test_undeflected_fins_push_against_sideways_motion():
    assert loads(angled(10)).fins[0] < 0
    assert loads(angled(-10)).fins[0] > 0


def test_fins_fade_out_broadside():
    assert loads((100, 0, 0), (1, 0)).fins == pytest.approx([0, 0, 0])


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


def test_reversed_flow_mirrors_sideways_airflow_too():
    # Tail first and sliding sideways, undeflected fins still push against the sliding.
    assert loads((10, 0, 100)).fins[0] < 0
    assert loads((-10, 0, 100)).fins[0] > 0

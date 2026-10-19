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
H = 15.0  # centre of mass above the base, below the centre of pressure


class Loads(NamedTuple):
    drag: np.ndarray
    drag_torque: np.ndarray
    fins: np.ndarray
    fins_torque: np.ndarray


def loads(v, fins=(0.0, 0.0), h=H, air=RHO) -> Loads:
    v_air, f = jnp.asarray(v, jnp.float32), jnp.asarray(fins, jnp.float32)
    out = physics.aerodynamics(v_air, jnp.asarray(air), f, jnp.asarray(h), jnp.zeros(2), P)
    return Loads(*(np.asarray(x, np.float64) for x in out))


def test_no_air_no_loads():
    for x in loads((30, -20, -200), (1, 1), air=0.0):
        assert x == pytest.approx([0, 0, 0])


@pytest.mark.parametrize("v", [(0, 0, -100), (50, 0, -100), (-20, 35, 80), (10, 10, 0)])
def test_drag_opposes_the_airflow_and_grows_with_speed_squared(v):
    drag = loads(v).drag
    assert np.dot(drag, v) < 0
    assert np.linalg.norm(loads(np.multiply(v, 2)).drag) / np.linalg.norm(drag) == pytest.approx(4, rel=1e-5)


def test_straight_drag_is_q_cd_area():
    cd = float(P[INDEX["drag_coefficient"]])
    assert loads((0, 0, -100)).drag[2] == pytest.approx(0.5 * RHO * 100**2 * cd * physics.AXIAL_AREA, rel=1e-5)


def test_side_drag_turns_the_nose_against_the_motion():
    assert loads((0, 0, -150)).drag_torque == pytest.approx([0, 0, 0])
    assert loads((20, 0, -100)).drag_torque[1] < 0
    assert loads((20, 0, -100), h=40.0).drag_torque[1] > 0


def test_fins_bite_in_air_from_the_base_and_follow_their_deflection():
    falling = loads((0, 0, -100), (1, 0)).fins
    assert falling[0] > 0 and falling[1] == 0
    assert loads((0, 0, -100), (-0.5, 0)).fins[0] == pytest.approx(-0.5 * falling[0], rel=1e-5)
    assert loads((0, 0, 100), (1, 1)).fins == pytest.approx([0, 0, 0])
    assert loads((0, 0, -100), (1, 0)).fins_torque[1] > 0


def test_fins_lose_authority_with_the_flow_angle():
    straight = loads((0, 0, -100), (1, 0)).fins[0]
    a = math.pi / 3
    oblique = loads((100 * math.sin(a), 0, -100 * math.cos(a)), (1, 0)).fins[0]
    assert oblique / straight == pytest.approx(0.5, rel=1e-4)

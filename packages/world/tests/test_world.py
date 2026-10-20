"""The shared world physics on its own (each mission's parity test checks it against packages/sim in float64)."""

import math
from types import SimpleNamespace

import jax
import jax.numpy as jnp
import numpy as np
import pytest
from hoverslam_world import aerodynamics as aero
from hoverslam_world import atmosphere
from hoverslam_world.rotation import axis_angle, quat_mul, quat_to_mat, tilt_of

AIR = {
    "air_density": 1.2, "scale_height": 8500.0, "storm": 0.0, "wind_speed": 6.0, "wind_shear": 0.14,
    "wind_direction": 90.0, "wind_veer": 0.0, "microburst_strength": 10.0, "gust_timescale": 3.0,
    "gust_strength": 2.0, "turbulence": 0.5, "updraft": 0.3,
}  # fmt: skip


def param(name: str) -> jax.Array:
    return jnp.asarray(AIR[name])


def still(**w) -> SimpleNamespace:
    base = {"gust": jnp.zeros(2), "turb": jnp.zeros(3), "updraft": jnp.zeros(()), "micro": jnp.zeros(3)}
    return SimpleNamespace(**(base | w))


def test_rotations_compose_and_tilt():
    q = axis_angle(jnp.array([1.0, 0.0, 0.0]), jnp.asarray(0.3))
    r = quat_to_mat(q)
    np.testing.assert_allclose(r @ r.T, np.eye(3), atol=1e-6)
    np.testing.assert_allclose(quat_mul(q, q), axis_angle(jnp.array([1.0, 0.0, 0.0]), jnp.asarray(0.6)), atol=1e-6)
    assert float(tilt_of(q)) == pytest.approx(0.3, abs=1e-5)


def test_the_air_thins_with_height_and_sound_slows_as_it_cools():
    assert float(atmosphere.air_density(jnp.asarray(8500.0), param)) == pytest.approx(1.2 / math.e)
    assert float(atmosphere.ambient_pressure(jnp.asarray(0.0), param)) == pytest.approx(101325 * 1.2 / 1.225)
    assert float(atmosphere.speed_of_sound(jnp.asarray(0.0))) == pytest.approx(340.3, abs=0.1)
    assert float(atmosphere.speed_of_sound(jnp.asarray(20000.0))) == float(atmosphere.speed_of_sound(jnp.asarray(11000.0)))


def test_the_mean_wind_blows_from_its_heading_stronger_with_height():
    low = atmosphere.wind_at(jnp.asarray(10.0), jnp.asarray(0.0), still(), param)
    np.testing.assert_allclose(low, [0.0, 6.0, 0.0], atol=1e-5)  # 6 m/s towards 90°, 10 m up
    high = atmosphere.wind_at(jnp.asarray(1000.0), jnp.asarray(0.0), still(), param)
    assert float(high[1]) == pytest.approx(6.0 * 100**0.14, rel=1e-5)
    # A microburst at its peak pushes down by its strength, and out 0.4 of it.
    burst = atmosphere.wind_at(jnp.asarray(10.0), jnp.asarray(4.0), still(micro=jnp.array([1.0, 0.0, 0.0])), param)
    np.testing.assert_allclose(burst, [4.0, 6.0, -10.0], atol=1e-5)


def test_gusts_wander_with_their_set_strength_and_timescale():
    keys = jax.random.split(jax.random.PRNGKey(0), 4000)
    step = jax.vmap(lambda k: atmosphere.advance_weather(still(), param, k, 3.0))
    gust, turb, updraft = step(keys)
    # From rest, after one timescale: variance sigma^2 (1 - e^-2).
    assert float(jnp.std(gust)) == pytest.approx(2.0 * math.sqrt(1 - math.exp(-2)), rel=0.05)
    assert float(jnp.std(turb)) == pytest.approx(0.5, rel=0.05)  # 0.4 s timescale: fully mixed after 3 s
    assert gust.shape == (4000, 2) and turb.shape == (4000, 3) and updraft.shape == (4000,)


def test_drag_rises_through_the_transonic_range_and_grid_fins_choke_near_mach_1():
    assert float(aero.drag_rise(jnp.asarray(0.5))) == 1 and float(aero.drag_rise(jnp.asarray(1.2))) == pytest.approx(1.6)
    assert float(aero.fin_choke(jnp.asarray(0.95))) == pytest.approx(0.5)
    assert float(aero.fin_choke(jnp.asarray(2.0))) == pytest.approx(1.0)


def test_grid_fin_lift_is_linear_up_to_the_stall_then_drops():
    lift = lambda a: float(aero.grid_fin_lift(jnp.asarray(math.radians(a)), jnp.asarray(math.radians(15)), math.radians(20), math.radians(4)))
    assert lift(10) == pytest.approx(0.5) and lift(-10) == pytest.approx(-0.5)
    assert lift(25) < lift(15) * 0.7


def test_the_slender_body_side_load_is_jorgensens():
    # A 69 m, 9 m booster falling at 80 m/s through 5 m/s of crossflow, not turning, centre of mass on the axis.
    v = jnp.array([5.0, 0.0, -80.0])
    air, sound, axial, h = (jnp.asarray(x) for x in (1.2, 340.0, 0.0, 20.0))
    force, torque = aero.slender_body(v, jnp.zeros(3), air, sound, axial, h, jnp.zeros(2), 69.0, 9.0, math.pi * 4.5**2, 0.64, 1.2)
    speed = math.hypot(5, 80)
    alpha = math.asin(5 / speed)
    q = 0.5 * 1.2 * speed**2
    expected = q * (math.pi * 4.5**2 * math.sin(2 * alpha) * math.cos(alpha / 2) + 0.64 * 1.2 * 69 * 9 * math.sin(alpha) ** 2)
    assert -float(force[0]) == pytest.approx(expected, rel=1e-5)
    assert abs(float(force[1])) < 1e-6 and abs(float(torque[0])) < 1e-6
    # The potential-flow lift acts at the leading end, below the centre of mass falling base first: it turns the
    # nose into the flow's side (the bare body is unstable, the fins hold it).
    assert float(torque[1]) > 0

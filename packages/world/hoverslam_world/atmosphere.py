"""The air and the weather: packages/sim/src/atmosphere.ts.

Functions that read a mission's parameters take `param(name) -> value`, as each mission keeps its own table. The
weather functions take any state with the weather's fields: `gust` (2,), `turb` (3,), `updraft` and `micro`
(active, start time, direction).
"""

from collections.abc import Callable
from typing import Any

import jax
import jax.numpy as jnp

Param = Callable[[str], jax.Array]

SEA_LEVEL_PRESSURE = 101325.0  # Pa, at the standard density 1.225 kg/m³


def air_density(z: jax.Array, param: Param) -> jax.Array:
    """Density at height z: air_density at the ground, falling by e every scale_height (airDensity)."""
    return param("air_density") * jnp.exp(-jnp.maximum(z, 0.0) / param("scale_height"))


def ambient_pressure(z: jax.Array, param: Param) -> jax.Array:
    """Pressure falls with the density (an isothermal atmosphere) (ambientPressure)."""
    return SEA_LEVEL_PRESSURE * air_density(z, param) / 1.225


def speed_of_sound(z: jax.Array) -> jax.Array:
    """In the standard atmosphere: 340 m/s at sea level, falling as the air cools 6.5 K per km up to 11 km."""
    return jnp.sqrt(1.4 * 287.05 * (288.15 - 0.0065 * jnp.clip(z, 0.0, 11000.0)))


def wind_at(z: jax.Array, t: jax.Array, w: Any, param: Param) -> jax.Array:
    """Wind velocity at height z and time t: sheared, veering mean wind plus gusts, turbulence, updraft and a
    microburst (windAt, term for term)."""
    storm = param("storm")
    speed = (param("wind_speed") + 8 * storm) * jnp.minimum((jnp.maximum(z, 1.0) / 10) ** param("wind_shear"), 3.0)
    heading = jnp.deg2rad(param("wind_direction") + param("wind_veer") * z / 1000)
    active, start, direction = w.micro
    phase = jnp.clip((t - start) / 8, 0.0, 1.0)
    burst = param("microburst_strength") * active * jnp.sin(jnp.pi * phase) ** 2
    return jnp.array(
        [
            speed * jnp.cos(heading) + w.gust[0] + w.turb[0] + 0.4 * burst * jnp.cos(direction),
            speed * jnp.sin(heading) + w.gust[1] + w.turb[1] + 0.4 * burst * jnp.sin(direction),
            w.updraft + w.turb[2] - burst,
        ]
    )


def advance_weather(w: Any, param: Param, key: jax.Array, dt: float) -> tuple[jax.Array, jax.Array, jax.Array]:
    """(gust, turb, updraft) after dt: exact Ornstein-Uhlenbeck updates (advanceWeather)."""
    storm = param("storm")
    k1, k2, k3 = jax.random.split(key, 3)

    def ou(x, tau, sigma, k):
        a = jnp.exp(-dt / tau)
        return x * a + sigma * jnp.sqrt(1 - a * a) * jax.random.normal(k, jnp.shape(x))

    gust = ou(w.gust, param("gust_timescale"), param("gust_strength") * (1 + 2 * storm), k1)
    turb = ou(w.turb, 0.4, param("turbulence") * (1 + 2 * storm), k2)
    updraft = ou(w.updraft, 6.0, param("updraft") * (1 + storm), k3)
    return gust, turb, updraft

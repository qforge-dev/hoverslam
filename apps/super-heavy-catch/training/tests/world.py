"""Test helpers: a quiet world with every disturbance off, exact starting states and a flight driver.
A port of the simulator's tests/world.ts; keep the two in step."""

import math
from typing import Self

import jax
import jax.numpy as jnp

from catch import env, physics
from catch.params import vector

# Still air, a flat sea, perfect sensors and actuators, every engine healthy, the catch on: nothing random is left.
QUIET: dict[str, float] = {
    "wind_speed": 0, "gust_strength": 0, "turbulence": 0, "updraft": 0, "microburst_chance": 0, "storm": 0, "rain": 0,
    "wave_height": 0, "com_offset": 0, "thrust_misalignment": 0, "thrust_noise": 0, "actuator_noise": 0,
    "relight_failure": 0, "engine_out_chance": 0, "catch_abort_chance": 0, "tower_actuator_noise": 0,
    "tower_sensor_noise": 0, "tower_latency": 0, "gps_noise": 0, "velocity_noise": 0, "attitude_noise": 0,
    "sensor_latency": 0, "gps_dropout": 0,
}  # fmt: skip
VACUUM = {"air_density": 0.0}
SETTLED = {"ullage_min": -1.0}  # engines start whenever asked
UPRIGHT = (1.0, 0.0, 0.0, 0.0)
HIGH = (3000.0, 0.0, 5000.0)


def quiet(**overrides: float) -> jax.Array:
    return jnp.asarray(vector({**QUIET, **overrides}))


def yawed(angle: float) -> list[float]:
    return [math.cos(angle / 2), 0.0, 0.0, math.sin(angle / 2)]


def aligned() -> list[float]:
    """Upright with the pins across the arms, ready to be caught."""
    return yawed(physics.PIN_HEADING)


def over_catch(gap: float, across: float = 0.0, along: float = 0.0) -> list[float]:
    """Where to put the base so the pins' midpoint is `gap` above the catch point, shifted across and along the arms."""
    c = physics.catch_point(jnp.zeros(()))
    u, v = physics.TOWER_U, physics.TOWER_V
    return [float(c[0]) + across * v[0] + along * u[0], float(c[1]) + across * v[1] + along * u[1], float(c[2]) + gap - physics.PIN_HEIGHT]


def action(centre=0.0, inner=0.0, outer=0.0, throttle=0.0, gimbal=(0.0, 0.0, 0.0), fins=(0.0, 0.0, 0.0)) -> jax.Array:
    return jnp.array([centre, inner, outer, throttle, *gimbal, *fins], jnp.float32)


_step = jax.jit(env.step)


class Flight:
    """One attempt from an exact state, flown step by step."""

    def __init__(self, params: jax.Array, seed: int = 1, **at) -> None:
        self.env, self.obs = env.place(params, **at)
        self.key = jax.random.PRNGKey(seed)
        self.rewards: list[float] = []

    @property
    def s(self) -> physics.State:
        return self.env.world

    @property
    def outcome(self) -> int:
        return int(self.env.outcome)

    def fly(self, seconds: float, **command) -> Self:
        a = action(**command)
        for _ in range(round(seconds / physics.CONTROL_DT)):
            if self.outcome != env.FLYING:
                break
            self.key, k = jax.random.split(self.key)
            self.env, self.obs, r, _ = _step(self.env, a, k)
            self.rewards.append(float(r))
        return self


def tilted_x(angle: float) -> list[float]:
    """Tilted by `angle` radians about the world x axis."""
    return [math.cos(angle / 2), math.sin(angle / 2), 0.0, 0.0]

"""Test helpers: a quiet world with every disturbance off, exact starting states and a flight driver.
A port of the viewer's tests/world.ts; keep the two in step."""

from typing import Self

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env, physics
from rocket.params import INDEX, vector

# Still air, a flat sea, a ship holding station, perfect sensors and actuators: nothing random is left.
QUIET: dict[str, float] = {
    "wind_speed": 0,
    "gust_strength": 0,
    "turbulence": 0,
    "updraft": 0,
    "microburst_chance": 0,
    "storm": 0,
    "rain": 0,
    "wave_height": 0,
    "swell_height": 0,
    "ship_drift": 0,
    "ship_station_error": 0,
    "com_offset": 0,
    "thrust_misalignment": 0,
    "thrust_noise": 0,
    "actuator_noise": 0,
    "gps_noise": 0,
    "velocity_noise": 0,
    "attitude_noise": 0,
    "sensor_latency": 0,
    "gps_dropout": 0,
}
VACUUM = {"air_density": 0.0}
FLAT_AIR = {"scale_height": 1e12}  # the same density at every height, so drag only depends on speed
UPRIGHT = (1.0, 0.0, 0.0, 0.0)
HIGH = (0.0, 0.0, 3000.0)


def quiet(**overrides: float) -> jax.Array:
    return jnp.asarray(vector({**QUIET, **overrides}))


def tilted_x(angle: float) -> tuple[float, float, float, float]:
    """Tilted by `angle` radians about the world x axis."""
    return (float(np.cos(angle / 2)), float(np.sin(angle / 2)), 0.0, 0.0)


def action(
    engine: float = 0,
    throttle: float = 0,
    gimbal: tuple[float, float] = (0, 0),
    fins: tuple[float, float] = (0, 0),
    rcs: tuple[float, float, float] = (0, 0, 0),
    legs: float = 0,
) -> jax.Array:
    """Engine above 0.3 asks for an ignition, below -0.3 cuts it; throttle -1 is the minimum, 1 full; legs
    above 0.3 deploys them."""
    return jnp.array([engine, throttle, *gimbal, *fins, *rcs, legs], jnp.float32)


def height_above_deck(params: jax.Array, quat, gap: float, fuel: float | None = None) -> float:
    """Height of the centre of mass at which the lowest foot is `gap` metres above a still deck."""
    prm = np.asarray(params, np.float64)
    dry, com = prm[INDEX["dry_mass"]], prm[INDEX["com_height"]]
    fuel = prm[INDEX["fuel_mass"]] if fuel is None else fuel
    h = (dry * com + fuel * physics.PROPELLANT_HEIGHT) / (dry + fuel)
    rot = np.asarray(physics.quat_to_mat(jnp.asarray(quat, jnp.float32)), np.float64)
    feet = np.asarray(physics.FEET, np.float64)
    drop = max(-(rot[2, 0] * x + rot[2, 1] * y + rot[2, 2] * (-h - physics.FOOT_DROP)) for x, y in feet)
    return physics.DECK_HEIGHT + drop + gap


_step = jax.jit(env.step)


class Flight:
    """One attempt from an exact state, flown step by step."""

    def __init__(self, params: jax.Array, seed: int = 1, **at) -> None:
        self.env, self.obs = env.place(params, **at)
        self.key = jax.random.PRNGKey(seed)
        self.steps = 0

    @property
    def s(self) -> physics.State:
        return self.env.world

    @property
    def outcome(self) -> int:
        return int(self.env.outcome)

    def fly(self, seconds: float, **command) -> Self:
        """Fly for `seconds` (or until the attempt ends) holding one command."""
        a = action(**command)
        for _ in range(round(seconds / physics.CONTROL_DT)):
            if self.outcome != env.FLYING:
                break
            self.key, k = jax.random.split(self.key)
            self.env, self.obs, _, _ = _step(self.env, a, k)
            self.steps += 1
        return self

    def ignite(self, **command) -> Self:
        """Fly until the engine is lit, asking for it with this throttle and gimbal."""
        for _ in range(100):
            if float(self.s.engine_on) > 0 or self.outcome != env.FLYING:
                break
            self.fly(physics.CONTROL_DT, **{**command, "engine": 1})
        assert float(self.s.engine_on) > 0, "The engine did not light"
        return self

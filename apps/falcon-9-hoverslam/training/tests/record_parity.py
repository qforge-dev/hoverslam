"""Record deterministic flights of the Python physics in float64 for the viewer's parity test
(tests/parity.test.ts), which flies them again in the TypeScript port and compares every frame.

    PYTHONPATH=.:../../../packages/world uv run python tests/record_parity.py

Every random process is off (tests/world.py's QUIET), so what is left is the physics itself: thrust,
drag and fins in sheared, veering wind, the ship riding waves and drifting, slosh, an offset centre
of mass, a misaligned engine, sensor latency and touchdown on a moving deck.
"""

import json
import math
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import jax

jax.config.update("jax_enable_x64", True)

import jax.numpy as jnp
import numpy as np

from rocket import env, physics
from rocket.params import PARAMS
from tests.world import QUIET

OUT = Path(__file__).resolve().parents[2] / "tests" / "fixtures" / "python-parity.json"
STATE_FIELDS = (
    *("t", "pos", "vel", "quat", "omega", "fuel", "rcs_gas", "throttle", "engine_on", "ignite_timer"),
    *(
        "ignitions_left",
        "gimbal",
        "fins",
        "slosh",
        "ship",
        "specific_force",
        "contacts",
        "touched",
        "impact",
        "side_impact",
        "touch_tilt",
        "settle",
    ),
    *("legs", "legs_cmd", "legs_broken"),
)
WEATHER = {
    "wind_speed": 12,
    "wind_direction": 40,
    "wind_shear": 0.2,
    "wind_veer": 20,
    "wave_height": 3,
    "wave_direction": 70,
    "swell_height": 2,
    "ship_drift": 1,
    "ship_station_error": 3,
}
PHASES = (0.3, 1.7, 4.1, 5.5, 2.2, 0.9)


def params(overrides: dict[str, float]) -> jax.Array:
    """Parameters in float64 straight from the table's decimal values, as the viewer reads them."""
    values = {**{p.name: p.nominal for p in PARAMS}, **QUIET, **overrides}
    return jnp.array([values[p.name] for p in PARAMS], jnp.float64)


def scripted(t: float, engine_after: float, gain: float, legs_after: float) -> list[float]:
    """Ignite after `engine_after` seconds, deploy the legs after `legs_after` and sweep every control,
    steering by up to `gain`."""
    return [
        1.0 if t > engine_after else -1.0,
        math.sin(t),
        gain * 0.4 * math.sin(1.3 * t),
        gain * 0.4 * math.cos(0.7 * t),
        gain * 0.5 * math.sin(0.4 * t),
        gain * 0.5 * math.cos(0.5 * t),
        gain * 0.3 * math.sin(2 * t),
        gain * 0.3 * math.cos(2 * t),
        gain * 0.1,
        1.0 if t > legs_after else -1.0,
    ]


def tilt(angle_deg: float, axis_angle: float) -> list[float]:
    a = math.radians(angle_deg) / 2
    return [math.cos(a), math.sin(a) * math.cos(axis_angle), math.sin(a) * math.sin(axis_angle), 0.0]


@dataclass
class Case:
    at: dict[str, Any]  # what `env.place` takes; a height of None starts 0.4 m above the deck
    overrides: dict[str, float] = field(default_factory=dict)
    engine_after: float = 99.0
    gain: float = 0.0
    legs_after: float = 99.0
    seconds: float = 30.0


CASES = {
    "descent": Case(
        at={
            "pos": [120.0, -60.0, 1500.0],
            "vel": [-6.0, 3.0, -120.0],
            "quat": tilt(4, 0.7),
            "omega": [0.01, -0.02, 0.005],
        },
        engine_after=1.5,
        gain=1.0,
        legs_after=8.0,
    ),
    "transonic": Case(
        at={"pos": [0.0, 0.0, 5800.0], "vel": [25.0, 0.0, -330.0], "quat": tilt(3, 0.0), "omega": [0.0, 0.02, 0.0]},
        engine_after=6.0,
        gain=0.8,
        seconds=20.0,
    ),
    "gentle": Case(
        overrides={"wind_speed": 6, "wind_direction": 200},
        at={"pos": [40.0, 30.0, 2500.0], "vel": [-3.0, -2.0, -150.0], "quat": tilt(2, 4.0)},
        engine_after=12.0,
        gain=0.15,
        legs_after=10.0,
        seconds=40.0,
    ),
    "weather": Case(
        overrides={**WEATHER, "slosh_fraction": 0.4, "slosh_damping": 0.01, "sensor_latency": 0.15},
        at={
            "pos": [-200.0, 150.0, 900.0],
            "vel": [10.0, -8.0, -90.0],
            "quat": tilt(6, 2.0),
            "omega": [0.0, 0.03, -0.01],
            "fuel": 3500.0,
            "phases": PHASES,
            "drift_dir": 1.1,
            "misalign": [0.004, -0.003],
            "com_xy": [0.15, -0.1],
            "bias": [0.002, -0.001, 0.0005, 0.05, -0.03, 0.02],
        },
        engine_after=0.5,
        gain=0.5,
        legs_after=4.0,
    ),
    "touchdown": Case(
        overrides={**WEATHER, "wave_height": 1, "swell_height": 0.5},
        at={
            "pos": [2.0, -1.5, None],
            "vel": [0.4, -0.3, -2.0],
            "quat": tilt(2, 0.3),
            "omega": [0.0, 0.0, 0.0],
            "fuel": 600.0,
            "phases": PHASES,
            "drift_dir": 1.1,
            "legs": 1.0,
        },
        legs_after=0.0,
        seconds=8.0,
    ),
    # Rough seas: a firm touchdown on a rolling, heaving deck, judged relative to the deck where the booster is.
    "rough_touchdown": Case(
        overrides={**WEATHER, "wave_height": 4.3, "swell_height": 0.8},
        at={
            "pos": [-3.0, 2.0, None],
            "vel": [-0.5, 0.4, -2.5],
            "quat": tilt(4, 0.8),
            "omega": [0.0, 0.0, 0.0],
            "fuel": 500.0,
            "phases": PHASES,
            "drift_dir": 0.4,
            "legs": 1.0,
        },
        legs_after=0.0,
        seconds=12.0,
    ),
    # Leaning past the line between two feet: over it goes.
    "tipping": Case(
        overrides={"leg_touch_tilt": 60},  # legs that take the lean, to see the tipping alone
        at={"pos": [0.0, 0.0, None], "vel": [0.0, 0.0, -0.5], "quat": tilt(26, 0.785), "fuel": 500.0, "legs": 1.0},
        legs_after=0.0,
        seconds=4.0,
    ),
}


def fly(case: Case) -> dict:
    prm = params(case.overrides)
    if case.at["pos"][2] is None:
        # Just above the deck where it is at the start: place once to find it, then again.
        probe, _ = env.place(prm, **{k: jnp.asarray(v) for k, v in case.at.items() if k != "pos"}, pos=jnp.zeros(3))
        deck = physics.deck_at(probe.world.t, probe.world)
        h = float(physics.com_height_of(probe.world))
        case.at["pos"][2] = float(deck.centre[2]) + h + physics.FOOT_DROP + 0.4
    state, obs = env.place(prm, **{k: jnp.asarray(v, jnp.float64) for k, v in case.at.items()})
    step = jax.jit(env.step)
    key = jax.random.PRNGKey(0)
    actions, frames, observations = [], [], []

    def record() -> None:
        s = state.world
        frame = {f: np.asarray(getattr(s, f)).tolist() for f in STATE_FIELDS}
        frames.append({**frame, "outcome": int(state.outcome)})
        observations.append(np.asarray(obs).tolist())

    record()
    for k in range(round(case.seconds / env.CONTROL_DT)):
        if int(state.outcome) != env.FLYING:
            break
        a = scripted(k * env.CONTROL_DT, case.engine_after, case.gain, case.legs_after)
        actions.append(a)
        state, obs, _, _ = step(state, jnp.array(a, jnp.float64), key)
        record()
    print(f"{len(actions)} steps, outcome {env.OUTCOMES[int(state.outcome)]}")
    return {"params": case.overrides, "at": case.at, "actions": actions, "frames": frames, "observations": observations}


def main() -> None:
    cases = {}
    for name, case in CASES.items():
        print(name, end=": ")
        cases[name] = fly(case)
    OUT.write_text(json.dumps({"quiet": QUIET, "cases": cases}) + "\n")
    print(f"Wrote {OUT} ({OUT.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()

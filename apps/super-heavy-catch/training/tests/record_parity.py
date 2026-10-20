"""Record deterministic flights of the Python physics in float64 for the simulator's parity test
(tests/parity.test.ts), which flies them again in the TypeScript simulator and compares every step.

    PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python tests/record_parity.py

Every random process is off (tests/world.py's QUIET), so what is left is the physics: 13 engines lighting and
throttling, gimbal and roll gimbal, four grid fins through the transonic range, two sloshing tanks, sheared and
veering wind with the tower's wake, an offset centre of mass, a misaligned engine, a dead engine, sensor and tower
latency, the scripted tower closing its arms against the booster's skin, and every way an attempt ends.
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

from catch import env, physics
from catch.params import PARAMS
from tests.world import QUIET, aligned, over_catch

OUT = Path(__file__).resolve().parents[2] / "tests" / "fixtures" / "python-parity.json"
STATE_FIELDS = (
    *("t", "pos", "vel", "quat", "omega", "propellant", "throttle", "lit", "dead", "ignite_timer", "ignitions_left"),
    *("gimbal", "fins", "fin_command", "slosh", "specific_force", "carriage", "carriage_rate", "arm_open", "arm_rate", "contact"),
)
WIND = {"wind_speed": 9, "wind_direction": 135, "wind_shear": 0.2, "wind_veer": 20}


def params(overrides: dict[str, float]) -> jax.Array:
    """Parameters in float64 straight from the table's decimal values, as the simulator reads them."""
    values = {**{p.name: p.nominal for p in PARAMS}, **QUIET, **overrides}
    return jnp.array([values[p.name] for p in PARAMS], jnp.float64)


def scripted(t: float, light_at: float, inner_off_at: float, gain: float) -> list[float]:
    """Start both relightable rings at `light_at` (and ask for the outer one, which cannot light), shut the inner ring
    at `inner_off_at`, and sweep throttle, gimbal and fins, steering by up to `gain`."""
    on = 1.0 if t > light_at else 0.0
    return [
        on,
        -1.0 if t > inner_off_at else on,
        on,
        math.sin(0.8 * t),
        gain * 0.5 * math.sin(1.3 * t),
        gain * 0.5 * math.cos(0.7 * t),
        gain * 0.4 * math.sin(0.9 * t),
        gain * 0.6 * math.sin(0.4 * t),
        gain * 0.6 * math.cos(0.5 * t),
        gain * 0.3 * math.sin(0.6 * t),
    ]


def tilt(angle_deg: float, axis_angle: float, yaw: float = 0.0) -> list[float]:
    a = math.radians(angle_deg) / 2
    lean = jnp.array([math.cos(a), math.sin(a) * math.cos(axis_angle), math.sin(a) * math.sin(axis_angle), 0.0])
    turn = jnp.array([math.cos(yaw / 2), 0.0, 0.0, math.sin(yaw / 2)])
    return [float(x) for x in physics.quat_mul(lean, turn)]


@dataclass
class Case:
    at: dict[str, Any]  # what `env.place` takes
    overrides: dict[str, float] = field(default_factory=dict)
    light_at: float = 99.0
    inner_off_at: float = 99.0
    gain: float = 0.0
    seconds: float = 30.0


DEAD = [0.0] * physics.ENGINE_COUNT
DEAD[7] = 1.0  # one of the inner ten

CASES = {
    "transonic": Case(
        overrides=WIND,
        at={"pos": [1500.0, 200.0, 6500.0], "vel": [-40.0, 5.0, -340.0], "quat": tilt(3, 0.4, 1.0), "omega": [0.01, -0.02, 0.005]},
        light_at=12.0,
        gain=0.8,
        seconds=20.0,
    ),
    "landing burn": Case(
        overrides={**WIND, "slosh_damping": 0.02, "sensor_latency": 0.15, "tower_latency": 0.1, "tower_wake": 0.5},
        at={
            "pos": [400.0, -150.0, 1400.0],
            "vel": [-15.0, 6.0, -280.0],
            "quat": tilt(4, 2.0, 0.3),
            "omega": [0.0, 0.02, -0.01],
            "propellant": 60000.0,
            "misalign": [0.002, -0.001],
            "com_xy": [0.1, -0.05],
            "dead": DEAD,
            "bias": [0.002, -0.001, 0.0005, 0.05, -0.03, 0.02],
        },
        light_at=0.2,
        inner_off_at=6.0,
        gain=0.5,
        seconds=40.0,
    ),
    "arms close": Case(
        overrides={"gravity": 0.01, "air_density": 0.0},  # nearly weightless: it hangs while the arms close
        at={"pos": over_catch(6.0, 0.3), "vel": [0.0, 0.0, -0.5], "quat": aligned()},
        seconds=12.0,
    ),
    # Hugged by both arms, it drifts towards arm a, which gives way as fast as it swings.
    "arm gives way": Case(
        overrides={"gravity": 0.01, "air_density": 0.0},
        at={"pos": over_catch(6.0), "vel": [0.5 * physics.TOWER_V[0], 0.5 * physics.TOWER_V[1], 0.0], "quat": aligned(), "arm_open": "stall"},
        seconds=4.0,
    ),
    # Leaning 66° and turning further: past 1.2 rad it is lost.
    "lost": Case(at={"pos": [3000.0, 0.0, 5000.0], "vel": [0.0, 0.0, -100.0], "quat": tilt(66, 0.0), "omega": [0.3, 0.0, 0.0]}, seconds=5.0),
    "caught": Case(at={"pos": over_catch(0.05), "vel": [0.0, 0.0, -0.5], "quat": aligned(), "arm_open": [0.0, 0.0]}, seconds=2.0),
    # Off the middle, both arms meet it (one swung in past closed); it comes down too fast for the dampers.
    "slid": Case(at={"pos": over_catch(0.05, 0.6), "vel": [0.0, 0.0, -2.2], "quat": aligned(), "arm_open": "stall"}, seconds=2.0),
    "struck": Case(overrides=WIND, at={"pos": [8.0, 0.0, 70.0], "vel": [-6.0, 0.0, -2.0], "quat": tilt(1, 0.0)}, seconds=5.0),
    # With the catch called off: setting down gently at the abort site on land...
    "set down": Case(at={"pos": [*physics.ABORT_SITE, 0.5], "vel": [0.0, 0.0, -2.0], "quat": tilt(2, 1.0), "go": 0.0}, seconds=5.0),
    # ...and under power from 30 m, where it comes down too hard: a crash on the ground.
    "abort crash": Case(
        at={"pos": [*physics.ABORT_SITE, 30.0], "vel": [0.0, 0.0, -2.0], "quat": tilt(2, 1.0), "go": 0.0, "propellant": 3000.0},
        light_at=0.0,
        seconds=20.0,
    ),
}


def fly(case: Case) -> dict:
    prm = params(case.overrides)
    if case.at.get("arm_open") == "stall":  # each arm closed as far as the booster's skin lets it
        base, up = jnp.array(case.at["pos"]), jnp.array([0.0, 0.0, 1.0])
        case.at["arm_open"] = [float(physics.body_stall(base, up, k, jnp.zeros(()), jnp.ones(()))) for k in range(2)]
    state, obs = env.place(prm, **{k: jnp.asarray(v, jnp.float64) for k, v in case.at.items()})
    step = jax.jit(env.step)
    key = jax.random.PRNGKey(0)
    actions, frames, observations, tower = [], [], [], []

    def record() -> None:
        s = state.world
        frames.append({**{f: np.asarray(getattr(s, f)).tolist() for f in STATE_FIELDS}, "outcome": int(state.outcome)})
        observations.append(np.asarray(obs).tolist())
        tower.append(np.asarray(env.tower_observation(state)).tolist())

    record()
    for k in range(round(case.seconds / physics.CONTROL_DT)):
        if int(state.outcome) != env.FLYING:
            break
        a = scripted(k * physics.CONTROL_DT, case.light_at, case.inner_off_at, case.gain)
        actions.append(a)
        state, obs, _, _ = step(state, jnp.array(a, jnp.float64), key)
        record()
    print(f"{len(actions)} steps, outcome {env.OUTCOMES[int(state.outcome)]}")
    return {"params": case.overrides, "at": case.at, "actions": actions, "frames": frames, "observations": observations, "tower": tower}


def main() -> None:
    cases = {}
    for name, case in CASES.items():
        print(name, end=": ")
        cases[name] = fly(case)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"quiet": QUIET, "cases": cases}) + "\n")
    print(f"Wrote {OUT} ({OUT.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()

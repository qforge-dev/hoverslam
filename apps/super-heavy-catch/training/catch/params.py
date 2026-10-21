"""Every tweakable aspect of the catch: the world, the booster and the tower, in one table.

Each parameter has four values:

- `nominal`: the value a scenario starts from (what the viewer shows by default),
- `easy`: where the training curriculum starts,
- `lo`, `hi`: the range the world can take (the website's sliders, the exams' and the benchmark's sweeps).

Training samples inside ENVELOPE where it narrows (lo, hi): the conditions a real catch would be flown in, as Falcon
9's rocket/params.py. The tails beyond it (storms, microbursts, many engines failing, poor sensors, the strictest
catch limits) are for testing a pilot, not for training one: a pilot pushed by the curriculum into worlds nobody
could catch in learns nothing but failure, and two Super Heavy pilots collapsed doing so.

During training a parameter is drawn as `easy + difficulty * (U(lo, hi) - easy)`, so difficulty 0 is a drop from
about 175 m above the arms, 10 m off, in a light breeze with a little sensor noise (variety enough that a pilot learns
to fly, not one memorised trajectory), and difficulty 1 is the whole envelope, from 3 to 8 km up and kilometres out.
The "§" in each help text is the RESEARCH.md section the nominal value comes from.

Every parameter any phase of the plan needs is here from the start, those of later phases marked "(Phase 2)": a
pilot is trained against this table, and adding a parameter afterwards would mean training from scratch.
"""

from dataclasses import dataclass

import numpy as np


@dataclass(frozen=True)
class Param:
    name: str
    group: str
    unit: str
    nominal: float
    easy: float
    lo: float
    hi: float
    help: str


# fmt: off
PARAMS: tuple[Param, ...] = (
    # Planet
    Param('gravity', 'planet', 'm/s²', 9.81, 9.81, 9.81, 9.81, "Surface gravity: Earth's, fixed (§7)"),
    Param('air_density', 'planet', 'kg/m³', 1.18, 1.18, 1.13, 1.27, "Air density at the ground: Starbase from a humid 35 °C day to a 5 °C morning (§7)"),
    Param('scale_height', 'planet', 'm', 8650, 8650, 8100, 9000, "How fast the air thins with altitude: R T / g from 5 to 35 °C (§7)"),
    # Wind
    Param('wind_speed', 'wind', 'm/s', 5, 2, 0, 15, "Mean wind 10 m above the ground: the onshore sea breeze (§7)"),
    Param('wind_direction', 'wind', 'deg', 135, 135, 0, 360, "Where the wind blows towards, from east anticlockwise: 135 is from the south-east (§7)"),
    Param('wind_shear', 'wind', '-', 0.14, 0.14, 0.08, 0.3, "Power-law exponent: how much stronger wind gets aloft"),
    Param('wind_veer', 'wind', 'deg/km', 0, 0, -40, 40, "How much the wind direction turns per km of altitude"),
    Param('gust_strength', 'wind', 'm/s', 1, 0.5, 0, 6, "Spread of slow horizontal gusts"),
    Param('gust_timescale', 'wind', 's', 3, 3, 1, 8, "How long a gust lasts"),
    Param('turbulence', 'wind', 'm/s', 0.3, 0, 0, 2, "Fast, small 3D buffeting, more in the tower's wake"),
    Param('updraft', 'wind', 'm/s', 0, 0, 0, 2, "Spread of slow vertical air currents"),
    Param('microburst_chance', 'wind', '-', 0, 0, 0, 0.1, "Chance of a violent downdraft: catches are not attempted in storms (§7)"),
    Param('microburst_strength', 'wind', 'm/s', 12, 12, 6, 20, "Downdraft speed at the core of a microburst"),
    # Weather
    Param('rain', 'weather', '0-1', 0, 0, 0, 1, "Noisier sensors"),
    # Booster
    Param('dry_mass', 'booster', 'kg', 266000, 266000, 245000, 285000, "Empty booster after the hot-stage ring is jettisoned (§2)"),
    Param('propellant', 'booster', 'kg', 60000, 75000, 50000, 110000, "Landing propellant at the start, estimated from the landing burn's Δv: a real-length burn needs about 50 t (§2)"),
    Param('com_offset', 'booster', 'm', 0.05, 0, 0, 0.15, "Sideways offset of the centre of mass"),
    Param('slosh_damping', 'booster', '-', 0.05, 0.1, 0.02, 0.12, "Damping ratio of slosh: tank baffles, unpublished (§2)"),
    Param('drag_coefficient', 'booster', '-', 1.0, 1.0, 0.8, 1.25, "Body drag coefficient falling engines first, fitted to the landing-burn speed (§4)"),
    # Engine
    Param('max_thrust', 'engine', 'N', 2256000, 2256000, 2150000, 2300000, "Sea-level thrust of one Raptor 2, 230 tf (§3)"),
    Param('isp', 'engine', 's', 327, 327, 320, 335, "Sea-level specific impulse of Raptor 2 (§3)"),
    Param('min_throttle', 'engine', '-', 0.4, 0.4, 0.4, 0.5, "Lowest throttle: three engines at 40% about hold the empty booster (§3)"),
    Param('throttle_lag', 'engine', 's', 0.3, 0.2, 0.2, 0.6, "Time constant of throttle response (§3, estimated)"),
    Param('gimbal_range', 'engine', 'deg', 15, 15, 12, 15, "Largest deflection of a gimballed engine (§3)"),
    Param('gimbal_rate', 'engine', 'deg/s', 20, 25, 10, 25, "How fast the gimballed engines swivel (§3, estimated)"),
    Param('thrust_misalignment', 'engine', 'deg', 0.1, 0, 0, 0.4, "Fixed error in where the engines point"),
    Param('ignition_delay', 'engine', 's', 2, 1.5, 1.5, 3, "Time from a ring's start command to thrust (§3, estimated)"),
    Param('max_ignitions', 'engine', 'count', 2, 3, 1, 3, "Starts each ring has left for this attempt (§3)"),
    Param('relight_failure', 'engine', '-', 0.03, 0, 0, 0.2, "Chance each engine fails to light: 1 of 13 on Flight 8 (§6)"),
    Param('engine_out_chance', 'engine', '-', 0.05, 0, 0, 0.5, "Chance a lit engine shuts down during the burn (§6)"),
    Param('thrust_noise', 'engine', '-', 0.01, 0, 0, 0.03, "Random thrust fluctuation"),
    Param('ullage_min', 'engine', 'm/s²', 0.3, 0, 0, 1.0, "Settling push along the stage needed to start engines: the vented-gas settling thrusters are unpublished (§3, estimated)"),
    # Controls
    Param('grid_fin_authority', 'controls', 'x', 1, 1.1, 0.7, 1.3, "Grid fin effectiveness (§5)"),
    Param('fin_rate', 'controls', '1/s', 2, 3, 1, 3, "How fast the fins reach their commanded angle (§5, estimated)"),
    Param('fin_stall_angle', 'controls', 'deg', 22, 24, 18, 26, "Grid fin angle to the airflow where lift breaks down"),
    # Tower
    Param('arm_close_time', 'tower', 's', 6, 4, 4, 10, "Time for an arm to swing from fully open to closed (§8, estimated)"),
    Param('carriage_speed', 'tower', 'm/s', 0.25, 0.4, 0.2, 0.5, "Fastest the carriage climbs or descends: 120 m in 7 to 9 min (§8)"),
    Param('tower_sensor_noise', 'tower', 'm', 0.05, 0, 0, 0.3, "Noise of the tower's measurement of the booster (§8, estimated)"),
    Param('tower_latency', 'tower', 's', 0.1, 0, 0, 0.2, "Delay before the tower's measurements reach its computer"),
    Param('tower_actuator_noise', 'tower', '-', 0.01, 0, 0, 0.05, "Noise added to every arm and carriage command"),
    Param('tower_wake', 'tower', '-', 0.3, 0, 0, 0.6, "Share of the wind the tower's lattice takes away just behind it (§8, estimated)"),
    Param('rail_stiffness', 'tower', 'N/m', 7e6, 7e6, 3e6, 1.5e7, "Spring of each rail's shock absorber under a pin (Phase 2; §9, estimated)"),
    Param('rail_damping', 'tower', 'N·s/m', 1e6, 1e6, 5e5, 2e6, "Damping of each rail's shock absorber (Phase 2; §9, estimated)"),
    Param('rail_stroke', 'tower', 'm', 0.85, 0.85, 0.6, 1.0, "Travel of each rail's shock absorber (Phase 2; §9)"),
    Param('rail_friction', 'tower', '-', 0.3, 0.3, 0.15, 0.5, "Friction of a pin sliding along its rail (Phase 2; §9, estimated)"),
    Param('bumper_stiffness', 'tower', 'N/m', 2e6, 2e6, 1e6, 4e6, "Spring of the bumpers where an arm meets the skin (Phase 2; §9, estimated)"),
    Param('catch_hold_time', 'tower', 's', 3, 2, 2, 5, "Time the booster must rest on the rails to count as caught (Phase 2)"),
    Param('catch_abort_chance', 'tower', '-', 0, 0, 0, 0.3, "Chance the catch is called off and the booster must set down at the abort site on land, as Flight 6's was (§6)"),
    Param('set_down_speed', 'tower', 'm/s', 5, 8, 3, 8, "Fastest touchdown at the abort site that counts as setting down under control (§6, estimated)"),
    Param('catch_sink_speed', 'tower', 'm/s', 1.5, 2.5, 1, 2.5, "Fastest sink of the catch pins onto the rails that the arms' dampers absorb (§9, estimated)"),
    Param('catch_drift_speed', 'tower', 'm/s', 1.5, 2, 1, 2, "Fastest sideways speed at contact for the pins to stay on the rails (§9, estimated)"),
    Param('catch_tilt', 'tower', 'deg', 3, 5, 2, 5, "Largest lean at contact (§9, estimated)"),
    Param('catch_rate', 'tower', 'deg/s', 3, 5, 2, 5, "Largest turning rate at contact (§9, estimated)"),
    Param('pin_crush_speed', 'tower', 'm/s', 4, 6, 3, 6, "Sink speed onto the rails that breaks a catch pin (§9, estimated)"),
    # Start
    Param('start_altitude', 'start', 'm', 7000, 200, 3000, 8000, "Height of the booster's base at the start, about 20 s before the landing burn (§4)"),
    Param('start_speed', 'start', 'm/s', 340, 20, 220, 400, "Descent speed at the start: about Mach 1 (§4)"),
    Param('start_offset', 'start', 'm', 1500, 10, 200, 3000, "Horizontal distance out east from the catch point (§4, §10, estimated)"),
    Param('start_bearing', 'start', 'deg', 0, 0, -40, 40, "Bearing of the start from the tower, from east anticlockwise: the return comes in from the east (§10)"),
    Param('start_lateral_speed', 'start', 'm/s', 20, 1, 0, 60, "Horizontal speed at the start"),
    Param('start_tilt', 'start', 'deg', 3, 1, 0, 10, "Tilt from vertical at the start"),
    Param('start_spin', 'start', 'deg/s', 0.5, 0.2, 0, 3, "Tumble rate at the start"),
    Param('start_roll', 'start', 'deg', 10, 3, 0, 90, "Roll error at the start: how far the catch pins are turned from facing the arms"),
    # Sensors
    Param('gps_noise', 'sensors', 'm', 0.3, 0.1, 0, 3, "Position measurement noise"),
    Param('velocity_noise', 'sensors', 'm/s', 0.1, 0.05, 0, 0.8, "Velocity measurement noise"),
    Param('attitude_noise', 'sensors', 'deg', 0.1, 0.05, 0, 1, "Attitude measurement noise"),
    Param('sensor_latency', 'sensors', 's', 0.05, 0, 0, 0.2, "Delay before measurements reach the computer"),
    Param('gps_dropout', 'sensors', '1/s', 0, 0, 0, 0.05, "Rate of losing position fixes for a few seconds"),
    Param('gyro_bias', 'sensors', 'deg/s', 0.05, 0, 0, 0.3, "Constant error of the rate gyros, different every flight"),
    Param('accel_bias', 'sensors', 'm/s²', 0.02, 0, 0, 0.2, "Constant error of the accelerometers, different every flight"),
    Param('actuator_noise', 'sensors', '-', 0.01, 0, 0, 0.08, "Noise added to every actuator command"),
)
# fmt: on

NAMES: tuple[str, ...] = tuple(p.name for p in PARAMS)
INDEX: dict[str, int] = {name: i for i, name in enumerate(NAMES)}
COUNT = len(PARAMS)
BY_NAME: dict[str, Param] = {p.name: p for p in PARAMS}

# Parameters that hold whole numbers once sampled.
INTEGERS = ("max_ignitions",)

# The curriculum's sliders, each growing harder on its own as the pilot masters it (rud_rl.task):
#   start      where an attempt begins along the real return, from just above the arms to 7 km up and kilometres out;
#              propellant belongs here, as a later start has burnt less;
#   weather    wind, gusts, storms and the tower's wake;
#   faults     engines failing, the catch called off, sensor noise, delays and biases;
#   vehicle    how this booster differs from the nominal one: mass, drag, engines, fins, slosh;
#   catch      how strict the catch is: the sink, drift, lean and turning allowed onto the rails, the arms' speed.
CURRICULUM: tuple[str, ...] = ("start", "weather", "faults", "vehicle", "catch")
_SLIDER = {
    **dict.fromkeys(("start", "booster:propellant"), "start"),
    **dict.fromkeys(("planet", "wind", "weather", "tower:tower_wake"), "weather"),
    **dict.fromkeys(("sensors", "engine:relight_failure", "engine:engine_out_chance", "engine:thrust_noise", "engine:ullage_min",
                     "engine:thrust_misalignment", "tower:catch_abort_chance", "tower:tower_sensor_noise", "tower:tower_latency",
                     "tower:tower_actuator_noise"), "faults"),
    **dict.fromkeys(("booster", "engine", "controls"), "vehicle"),
    **dict.fromkeys(("tower",), "catch"),
}  # fmt: skip


def slider_of(p: Param) -> str:
    """A parameter's curriculum slider: by name where listed, else by its group."""
    return _SLIDER.get(f"{p.group}:{p.name}", _SLIDER[p.group])


SLIDERS: tuple[int, ...] = tuple(CURRICULUM.index(slider_of(p)) for p in PARAMS)
# How far each slider's probe and step reach, as a share of the trainer's (rud_rl Task.paces). The start spans
# 200 m to 8 km: a full notch there (+0.05, about 270 m higher and much faster) stayed out of reach, and the start held
# every pilot below 0.1 while the other sliders moved on; its finer notch is about 110 m.
PACES: tuple[float, ...] = tuple({"start": 0.4}.get(name, 1.0) for name in CURRICULUM)


# The catch envelope training stays in, where narrower than the full range: what a real catch would be flown in
# (RESEARCH.md §6, §7, §9). SpaceX publishes no catch limits: these are estimates. Trained pilots caught 23-35% of
# their attempts with the weather and catch sliders at 1 over the wider full ranges (catch15, 2026-10-20), so the
# envelope is flyable. Past it a catch would be called off; the benchmark still sweeps there to measure the edges.
ENVELOPE: dict[str, tuple[float, float]] = {
    # Weather: no catch is flown in a storm or a microburst; wind and gusts up to about Falcon 9's 30 kt limit.
    "wind_speed": (0, 12), "gust_strength": (0, 3), "turbulence": (0, 1), "updraft": (0, 1),
    "microburst_chance": (0, 0),
    # Faults: a few percent of engines failing, not half.
    "engine_out_chance": (0, 0.1), "relight_failure": (0, 0.1), "thrust_misalignment": (0, 0.25),
    # Propellant: a real-length burn (about 27 s, Flight 5) needs about 50 t, and 75 t left pilots 20 s of hovering on
    # three engines, which they spent on a burn lit three times higher than the real one (RESEARCH.md §2).
    "propellant": (50000, 75000),
    # Hardware: its slow tails left for testing.
    "throttle_lag": (0.2, 0.45), "ignition_delay": (1.5, 2.5), "gimbal_rate": (15, 25), "arm_close_time": (4, 8),
    # Sensing: flight-grade navigation and the tower's own precise tracking.
    "gps_noise": (0, 1), "velocity_noise": (0, 0.3), "attitude_noise": (0, 0.3), "sensor_latency": (0, 0.1),
    "gps_dropout": (0, 0), "gyro_bias": (0, 0.1), "accel_bias": (0, 0.05), "actuator_noise": (0, 0.03),
    "tower_sensor_noise": (0, 0.1), "tower_latency": (0, 0.1), "tower_actuator_noise": (0, 0.02),
    # The catch's limits, estimates all: trained from the nominal (the strict end of the evidence) to the lenient.
    "catch_sink_speed": (1.5, 2.5), "catch_drift_speed": (1.5, 2), "catch_tilt": (3, 5), "catch_rate": (3, 5),
    "pin_crush_speed": (4, 6),
}  # fmt: skip


def vector(values: dict[str, float] | None = None, base: str = "nominal") -> np.ndarray:
    """A parameter vector from the `nominal` (or `easy`) column, with overrides."""
    out = np.array([getattr(p, base) for p in PARAMS], dtype=np.float32)
    for name, value in (values or {}).items():
        if name not in INDEX:
            raise KeyError(f"Unknown environment parameter {name!r}")
        out[INDEX[name]] = value
    return out


def columns(ranges: dict[str, list[float]] | None = None, fixed: dict[str, float] | None = None, full: bool = False) -> np.ndarray:
    """The training table as an array [COUNT, 3] of (easy, lo, hi): each parameter inside ENVELOPE, or with FULL its
    whole range.

    `ranges` replaces (lo, hi) of a parameter; `fixed` pins it to one value everywhere.
    """
    bounds_of = lambda p: (p.lo, p.hi) if full else ENVELOPE.get(p.name, (p.lo, p.hi))
    table = np.array([[p.easy, *bounds_of(p)] for p in PARAMS], dtype=np.float32)
    for name, bounds in (ranges or {}).items():
        if len(bounds) != 2 or bounds[0] > bounds[1]:
            raise ValueError(f"Range of {name!r} must be [lo, hi], got {bounds}")
        table[INDEX[name], 1:] = bounds
    for name, value in (fixed or {}).items():
        table[INDEX[name]] = value
    return table


def trained_range(i: int) -> list[float]:
    """The values parameter I meets in training: from its easy start (curriculum level 0) to the far edge of its
    training range, so the viewer can mark what lies beyond."""
    easy, lo, hi = (float(x) for x in columns()[i])
    return [float(f"{min(easy, lo):.6g}"), float(f"{max(easy, hi):.6g}")]


def published() -> list[dict]:
    """The table as public/params.json carries it: every spec with its trained range."""
    return [p.__dict__ | {"train": trained_range(i)} for i, p in enumerate(PARAMS)]


if __name__ == "__main__":
    # Writes the table for the simulator and the viewer: `python -m catch.params > ../public/params.json`
    import json

    print(json.dumps(published(), indent=1, ensure_ascii=False))

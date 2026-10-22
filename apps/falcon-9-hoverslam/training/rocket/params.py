"""Every tweakable aspect of the world, in one table.

Each parameter has four values:

- `nominal`: the value a scenario starts from (what the viewer shows by default),
- `easy`: where the training curriculum starts,
- `lo`, `hi`: the range the world can take (the viewer's sliders, the benchmark's sweeps).

Training samples inside ENVELOPE where it narrows (lo, hi): the conditions a real recovery would fly in.
During training a parameter is drawn as `easy + difficulty * (U(lo, hi) - easy)`, so
difficulty 0 is a calm, short, forgiving drop and difficulty 1 is the whole envelope.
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
    # Planet and atmosphere
    Param('gravity', 'planet', 'm/s²', 9.81, 9.81, 9.81, 9.81, 'Surface gravity (Earth 9.81, Mars 3.71, Moon 1.62)'),
    # Sea-level air over the ocean: about 1.15 kg/m³ on a hot, humid day to 1.30 on a cold one.
    Param('air_density', 'planet', 'kg/m³', 1.225, 1.225, 1.15, 1.30, 'Air density at sea level'),
    Param('scale_height', 'planet', 'm', 8500, 8500, 8000, 9000, 'How fast the air thins with altitude'),
    # Wind
    Param('wind_speed', 'wind', 'm/s', 0, 0, 0, 20, 'Mean wind 10 m above the sea'),
    Param('wind_direction', 'wind', 'deg', 0, 0, 0, 360, 'Where the wind blows towards'),
    Param('wind_shear', 'wind', '-', 0.14, 0.14, 0.08, 0.3, 'Power-law exponent: how much stronger wind gets aloft'),
    Param('wind_veer', 'wind', 'deg/km', 0, 0, -40, 40, 'How much the wind direction turns per km of altitude'),
    Param('gust_strength', 'wind', 'm/s', 0, 0, 0, 9, 'Spread of slow horizontal gusts'),
    Param('gust_timescale', 'wind', 's', 3, 3, 1, 8, 'How long a gust lasts'),
    Param('turbulence', 'wind', 'm/s', 0, 0, 0, 3, 'Fast, small 3D buffeting'),
    Param('updraft', 'wind', 'm/s', 0, 0, 0, 4, 'Spread of slow vertical air currents'),
    Param('microburst_chance', 'wind', '-', 0, 0, 0, 0.3, 'Chance of a violent downdraft during the descent'),
    Param('microburst_strength', 'wind', 'm/s', 12, 12, 6, 25, 'Downdraft speed at the core of a microburst'),
    # Weather
    Param('rain', 'weather', '0-1', 0, 0, 0, 1, 'Wet deck (less friction) and noisier sensors'),
    # Sea and droneship
    Param('wave_height', 'sea', 'm', 0.5, 0, 0, 5, 'Significant height of wind waves'),
    Param('wave_period', 'sea', 's', 8, 8, 5, 12, 'Period of wind waves'),
    Param('wave_direction', 'sea', 'deg', 0, 0, 0, 360, "Direction waves travel, relative to the ship's bow"),
    Param('swell_height', 'sea', 'm', 0.3, 0, 0, 3, 'Height of long ocean swell'),
    Param('swell_period', 'sea', 's', 14, 14, 10, 20, 'Period of the swell'),
    Param('ship_roll_period', 'sea', 's', 5.5, 5.5, 4, 9, 'Natural roll period: a wide, flat barge is stiff and follows the wave slope'),
    Param('ship_heave_period', 'sea', 's', 5, 5, 4, 8, 'Natural heave and pitch period of the barge'),
    Param('ship_damping', 'sea', '-', 0.35, 0.45, 0.2, 0.5, 'How quickly the barge stops rocking (radiation and viscous damping)'),
    Param('ship_drift', 'sea', 'm/s', 0, 0, 0, 1.5, 'Steady drift of the droneship'),
    Param('ship_station_error', 'sea', 'm', 0, 0, 0, 5, 'How far the ship wanders while holding position'),
    Param('deck_half_width', 'sea', 'm', 26, 30, 20, 30, "Half the deck's width (its length is 1.75x)"),
    Param('deck_friction', 'sea', '-', 0.8, 0.8, 0.4, 1, 'Friction between landing feet and the dry deck'),
    # Booster structure
    Param('dry_mass', 'booster', 'kg', 25600, 25600, 23500, 27500, 'Empty booster mass'),
    Param('fuel_mass', 'booster', 'kg', 5000, 7000, 3200, 7000, 'Propellant left at the start'),
    Param('com_height', 'booster', 'm', 15, 15, 13, 18, 'Centre of mass above the engine'),
    Param('com_offset', 'booster', 'm', 0, 0, 0, 0.25, 'Sideways offset of the centre of mass'),
    Param('slosh_fraction', 'booster', '-', 0.25, 0.1, 0.1, 0.4, 'Share of the propellant that sloshes'),
    Param('slosh_damping', 'booster', '-', 0.03, 0.08, 0.01, 0.08, 'Damping of slosh (tank baffles)'),
    Param('drag_coefficient', 'booster', '-', 0.8, 0.8, 0.6, 1.1, 'Body drag coefficient'),
    Param('leg_stiffness', 'booster', 'N/m', 1500000, 1500000, 1000000, 2200000, 'Spring stiffness of each landing leg'),
    Param('leg_damping', 'booster', 'N·s/m', 200000, 200000, 130000, 280000, 'Shock absorber damping of each leg'),
    Param('leg_deploy_time', 'booster', 's', 2.5, 1.5, 1.5, 4, 'Time for the landing legs to swing down and lock'),
    Param('leg_max_q', 'booster', 'kPa', 10, 40, 7, 14, 'Dynamic pressure the deployed legs survive'),
    Param('leg_crush_speed', 'booster', 'm/s', 6, 8, 4.5, 7, 'Touchdown speed that crushes the legs'),
    # Falcon 9's leg limits sideways are not published: estimated for a stage designed to touch down near vertical.
    Param('leg_side_speed', 'booster', 'm/s', 2, 3, 1.5, 2.5, 'Sideways foot speed at touchdown the legs survive (estimated)'),
    Param('leg_touch_tilt', 'booster', 'deg', 10, 15, 7, 12, 'Lean against the deck at touchdown the legs survive (estimated)'),
    # Engine
    Param('max_thrust', 'engine', 'N', 854000, 854000, 800000, 935000, 'Full thrust of the centre engine'),
    Param('min_throttle', 'engine', '-', 0.4, 0.4, 0.35, 0.57, 'Lowest throttle: the booster cannot hover'),
    Param('throttle_lag', 'engine', 's', 0.25, 0.15, 0.1, 0.6, 'Time constant of throttle response'),
    Param('gimbal_range', 'engine', 'deg', 5, 6, 3.5, 6, 'Largest engine deflection'),
    Param('gimbal_rate', 'engine', 'deg/s', 20, 30, 10, 30, 'How fast the engine can swivel'),
    Param('thrust_misalignment', 'engine', 'deg', 0, 0, 0, 0.5, 'Fixed error in where the engine points'),
    Param('isp', 'engine', 's', 283, 283, 272, 290, 'Specific impulse: thrust per fuel burnt'),
    Param('ignition_delay', 'engine', 's', 0.5, 0.2, 0.2, 1.2, 'Time from ignition command to thrust'),
    Param('max_ignitions', 'engine', 'count', 2, 4, 1, 3, 'Engine ignitions available: TEA-TEB igniter fluid is limited'),
    Param('thrust_noise', 'engine', '-', 0.01, 0, 0, 0.04, 'Random thrust fluctuation'),
    # Control surfaces
    Param('grid_fin_authority', 'controls', 'x', 1, 1.2, 0.6, 1.4, 'Grid fin effectiveness'),
    Param('fin_rate', 'controls', '1/s', 3, 4, 1.5, 4, 'How fast the fins reach their commanded angle'),
    Param('fin_stall_angle', 'controls', 'deg', 22, 26, 16, 28, 'Grid fin angle to the airflow where lift breaks down'),
    Param('rcs_thrust', 'controls', 'N', 4000, 5000, 2000, 6000, 'Cold gas thruster force'),
    Param('rcs_gas', 'controls', 's', 30, 60, 10, 60, 'Cold gas budget, in seconds of full firing'),
    # Initial conditions
    Param('start_altitude', 'start', 'm', 2000, 250, 500, 3500, 'Height where the landing attempt begins'),
    Param('start_speed', 'start', 'm/s', 180, 25, 60, 260, 'Descent speed at the start'),
    Param('start_offset', 'start', 'm', 200, 0, 0, 700, 'Horizontal distance from the droneship'),
    Param('start_lateral_speed', 'start', 'm/s', 15, 0, 0, 50, 'Horizontal speed at the start'),
    Param('start_tilt', 'start', 'deg', 3, 0, 0, 12, 'Tilt from vertical at the start'),
    Param('start_spin', 'start', 'deg/s', 1, 0, 0, 5, 'Tumble rate at the start'),
    # Sensors and actuators
    Param('gps_noise', 'sensors', 'm', 0.5, 0, 0, 4, 'Position measurement noise'),
    Param('velocity_noise', 'sensors', 'm/s', 0.1, 0, 0, 0.8, 'Velocity measurement noise'),
    Param('attitude_noise', 'sensors', 'deg', 0.1, 0, 0, 1.2, 'Attitude measurement noise'),
    Param('sensor_latency', 'sensors', 's', 0.05, 0, 0, 0.2, 'Delay before measurements reach the computer'),
    Param('gps_dropout', 'sensors', '1/s', 0, 0, 0, 0.08, 'Rate of losing position fixes for a few seconds'),
    Param('gyro_bias', 'sensors', 'deg/s', 0.05, 0, 0, 0.3, 'Constant error of the rate gyros, different every flight'),
    Param('accel_bias', 'sensors', 'm/s²', 0.02, 0, 0, 0.2, 'Constant error of the accelerometers, different every flight'),
    Param('actuator_noise', 'sensors', '-', 0.01, 0, 0, 0.08, 'Noise added to every actuator command'),
)
# fmt: on

# The landing envelope Falcon 9 trains in. SpaceX does not publish its recovery limits: these are estimates,
# checked by flying the CEM autopilot at difficulty 1. Past them (gales, 5 m seas, 700 m misses) a recovery
# would be called off; the benchmark still sweeps there to measure the edges.
ENVELOPE: dict[str, tuple[float, float]] = {
    "wind_speed": (0, 12),
    "wind_shear": (0.08, 0.2),  # open sea: the wind aloft is ~2x the 10 m wind at 1 km, not 3x; to 0.2 as the benchmark tests
    "gust_strength": (0, 5),
    "turbulence": (0, 2),
    "updraft": (0, 2),
    "microburst_chance": (0, 0.05),
    "microburst_strength": (6, 12),
    "wave_height": (0, 3.5),
    "swell_height": (0, 2),
    "ship_drift": (0, 1),
    "ship_station_error": (0, 3),
    "deck_half_width": (24, 28),  # the real deck is about 52 m wide
    "start_altitude": (1200, 3500),  # lower and fast cannot stop: ~2 km to brake from 250 m/s
    "start_speed": (60, 240),
    "start_offset": (0, 450),  # past the benchmark's realistic 400 m
    "start_lateral_speed": (0, 30),
    "start_tilt": (0, 6),
    "start_spin": (0, 2),
}

NAMES: tuple[str, ...] = tuple(p.name for p in PARAMS)
INDEX: dict[str, int] = {name: i for i, name in enumerate(NAMES)}
COUNT = len(PARAMS)
BY_NAME: dict[str, Param] = {p.name: p for p in PARAMS}

# Parameters that hold whole numbers once sampled.
INTEGERS = ("max_ignitions",)


def vector(values: dict[str, float] | None = None, base: str = "nominal") -> np.ndarray:
    """A parameter vector from the `nominal` (or `easy`) column, with overrides."""
    out = np.array([getattr(p, base) for p in PARAMS], dtype=np.float32)
    for name, value in (values or {}).items():
        if name not in INDEX:
            raise KeyError(f"Unknown environment parameter {name!r}")
        out[INDEX[name]] = value
    return out


def columns(ranges: dict[str, list[float]] | None = None, fixed: dict[str, float] | None = None) -> np.ndarray:
    """The training table as an array [COUNT, 3] of (easy, lo, hi).

    Ranges start from ENVELOPE; `ranges` replaces (lo, hi) of a parameter; `fixed` pins it to one value everywhere.
    """
    table = np.array([[p.easy, *ENVELOPE.get(p.name, (p.lo, p.hi))] for p in PARAMS], dtype=np.float32)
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


if __name__ == "__main__":
    # Writes the table for the viewer's live sandbox: `python -m rocket.params > ../public/params.json`
    import json

    print(json.dumps([p.__dict__ | {"train": trained_range(i)} for i, p in enumerate(PARAMS)], indent=1))

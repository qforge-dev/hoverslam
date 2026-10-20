"""The world: a 3D rigid-body booster, the air around it and the droneship under it.

Everything here works on ONE environment and is `vmap`ed by the caller. Units are SI,
the world frame is z-up with the droneship's mean position at the origin, and the
booster's body frame has +z pointing from the engine to the grid fins.
"""

import math
from typing import NamedTuple

import jax
import jax.numpy as jnp

from rocket.params import INDEX

# Fixed geometry of a Falcon-9-like first stage.
LENGTH = 47.7  # engine plane to the top of the interstage (41.2 m stage + 6.5 m interstage), m
RADIUS = 1.83  # 3.66 m diameter
LEG_SPAN = 9.0  # foot distance from the axis (about 18 m across), m
FOOT_DROP = 1.2  # feet below the engine plane, m
FIN_AREA = 6.0  # effective grid fin area, m²
AXIAL_AREA = 12.0  # frontal area with legs folded, m²
CROSSFLOW_DRAG = 1.2  # drag coefficient of a cylinder in crossflow, subsonic
# The body's side load is the slender-body model (Allen & Perkins, NACA TR 1048, 1951; Jorgensen, NASA TR R-474,
# 1977): potential-flow lift at the leading end plus viscous crossflow drag along the length, summed over slices.
CROSSFLOW_FACTOR = 0.68  # Jorgensen's crossflow drag factor eta at length/diameter about 13
BASE_AREA = math.pi * RADIUS**2  # cross-section met by the potential-flow lift at the leading end, m²
SLICES = 8
FIN_MAX_DEFLECTION = math.radians(20)  # grid fin deflection at a command of 1
FIN_STALL_FALLOFF = math.radians(4)  # how quickly lift drops past the stall
FIN_DRAG_AREA = 3.0  # drag area (Cd × A) of the four grid fins in line with the flow, m²
FIN_INDUCED_DRAG = 1.0  # extra fin drag at full lift, as a share of that
LEG_DRAG_AREA = 4.0  # drag area of the four deployed legs, m²
PLUME_SHIELD = 0.8  # share of the base drag the exhaust plume can blank out when firing into the flow
PLUME_THRUST_SCALE = 0.5  # thrust coefficient T / (q A) at which the shielding is two-thirds established
DECK_HEIGHT = 3.0  # deck above the barge's still waterline (freeboard), m
G0 = 9.80665
# Propellant left for landing lies at the bottoms of the RP-1 (low) and LOX (higher) tanks.
PROPELLANT_HEIGHT = 13.8  # their combined centre of mass above the engine plane (LOX:RP-1 ≈ 2.36:1), m
SLOSH_PIVOT = 18.0  # where the sloshing liquid acts, above the engine plane, m
SLOSH_LENGTH = 1.0  # equivalent pendulum length of the first slosh mode (≈ tank radius / 1.84), m
SHIP_LENGTH_FACTOR = 1.75  # deck length / deck width
# The dry stage as a thin-walled tube (tanks, interstage) plus the engine section at its base, split so the
# two put the dry centre of mass at com_height.
ENGINE_SECTION_HEIGHT = 1.0  # engines and octaweb above the engine plane, m
ENGINE_RING_RADIUS = 1.2  # root-mean-square distance of the nine engines from the axis, m
# Ambient pressure on the nozzle exit costs thrust: max_thrust is the sea-level figure, vacuum is higher.
ENGINE_EXIT_AREA = 0.65  # Merlin 1D nozzle exit, m² (vacuum thrust ≈ sea level + 66 kN)
SEA_LEVEL_PRESSURE = 101325.0  # Pa, at the standard density 1.225 kg/m³

PHYSICS_DT = 0.01
SUBSTEPS = 5
CONTROL_DT = PHYSICS_DT * SUBSTEPS  # 20 Hz flight computer
MAX_TIME = 60.0
LATENCY_SLOTS = 5

FEET = jnp.array(
    [[LEG_SPAN, 0.0], [-LEG_SPAN, 0.0], [0.0, LEG_SPAN], [0.0, -LEG_SPAN]],
    dtype=jnp.float32,
)


def p_(params: jax.Array, name: str) -> jax.Array:
    return params[INDEX[name]]


class State(NamedTuple):
    """Everything that changes during one landing attempt."""

    t: jax.Array
    pos: jax.Array  # centre of mass, world
    vel: jax.Array
    quat: jax.Array  # body-to-world, (w, x, y, z)
    omega: jax.Array  # body frame angular velocity
    fuel: jax.Array
    rcs_gas: jax.Array
    throttle: jax.Array  # actual throttle fraction
    engine_on: jax.Array  # 1 while producing thrust
    ignite_timer: jax.Array  # >0 while the engine is starting
    ignitions_left: jax.Array
    gimbal: jax.Array  # (2,) rad
    fins: jax.Array  # (2,) -1..1
    gust: jax.Array  # (2,) slow horizontal gust, m/s
    turb: jax.Array  # (3,) fast turbulence, m/s
    updraft: jax.Array  # () slow vertical air, m/s
    phases: jax.Array  # (6,) wave and wander phases
    drift_dir: jax.Array  # () rad
    misalign: jax.Array  # (2,) thrust misalignment, rad
    com_xy: jax.Array  # (2,) centre-of-mass offset in the body frame
    micro: jax.Array  # (3,) active flag, start time, outflow direction
    gps_out: jax.Array  # 1 while the position fix is lost
    gps_hold: jax.Array  # (3,) last good relative position
    specific_force: jax.Array  # (3,) body frame, what an accelerometer reads
    contacts: jax.Array  # number of feet on the deck
    touched: jax.Array  # 1 once any foot has touched the deck
    impact: jax.Array  # largest touchdown speed so far
    side_impact: jax.Array  # fastest a foot has slid across the deck while pressing into it, m/s
    touch_tilt: jax.Array  # lean against the deck when the legs first touched, rad
    settle: jax.Array  # seconds spent resting on the deck with the engine off
    fuel_used: jax.Array  # kg this control step
    slosh: jax.Array  # (4,) sloshing propellant: body-frame lateral offset (x, y) and its velocity
    ship: jax.Array  # (6,) droneship heave, heave rate, roll, roll rate, pitch, pitch rate
    legs: jax.Array  # () how far the landing legs are deployed, 0..1; they take load only at 1
    legs_cmd: jax.Array  # () 1 once deployment has been commanded (it cannot be undone)
    legs_broken: jax.Array  # () 1 once the airflow has torn the legs off, out above leg_max_q
    bias: jax.Array  # (6,) this attempt's gyro (rad/s) and accelerometer (m/s²) biases
    params: jax.Array  # (COUNT,)


# ---------------------------------------------------------------- rotations


def quat_to_mat(q: jax.Array) -> jax.Array:
    w, x, y, z = q
    return jnp.array(
        [
            [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
            [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
            [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
        ]
    )


def quat_mul(a: jax.Array, b: jax.Array) -> jax.Array:
    aw, ax, ay, az = a
    bw, bx, by, bz = b
    return jnp.array(
        [
            aw * bw - ax * bx - ay * by - az * bz,
            aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw,
        ]
    )


def axis_angle(axis: jax.Array, angle: jax.Array) -> jax.Array:
    axis = axis / (jnp.linalg.norm(axis) + 1e-9)
    return jnp.concatenate([jnp.cos(angle / 2)[None], jnp.sin(angle / 2) * axis])


def tilt_of(quat: jax.Array) -> jax.Array:
    """Angle between the booster axis and world up."""
    return jnp.arccos(jnp.clip(quat_to_mat(quat)[2, 2], -1.0, 1.0))


# ---------------------------------------------------------------- the sea


def com_height_of(s: State) -> jax.Array:
    """Centre of mass above the engine plane: the dry stage plus the propellant still on board."""
    dry = p_(s.params, "dry_mass")
    return (dry * p_(s.params, "com_height") + s.fuel * PROPELLANT_HEIGHT) / (dry + s.fuel)


def wave_trains(s: State) -> tuple[jax.Array, jax.Array, jax.Array, jax.Array]:
    """(amplitude, wavenumber, angular frequency, direction) of the four wave trains on the sea.

    Three wind-sea trains around the wave direction and one swell from its own direction, each a
    deep-water wave: omega² = g k.
    """
    prm = s.params
    storm = p_(prm, "storm")
    wave_h = p_(prm, "wave_height") * (1 + storm)
    swell_h = p_(prm, "swell_height") * (1 + 0.5 * storm)
    period = p_(prm, "wave_period")
    amp = jnp.array([0.35 * wave_h, 0.2 * wave_h, 0.15 * wave_h, 0.4 * swell_h])
    periods = jnp.array([period, 0.77 * period, 1.25 * period, p_(prm, "swell_period")])
    omega = 2 * jnp.pi / periods
    k = omega**2 / 9.81
    heading = jnp.deg2rad(p_(prm, "wave_direction")) + jnp.array([0.0, 0.4, -0.5, 0.6])
    return amp, k, omega, heading


def sea_level(x: jax.Array, y: jax.Array, t: jax.Array, s: State) -> jax.Array:
    """Height of the sea surface at (x, y)."""
    amp, k, omega, heading = wave_trains(s)
    along = x * jnp.cos(heading) + y * jnp.sin(heading)
    return jnp.sum(amp * jnp.cos(k * along - omega * t + s.phases[:4]))


def ship_xy(t: jax.Array, s: State) -> tuple[jax.Array, jax.Array]:
    """Horizontal position and velocity: steady drift plus a slow wander while holding station."""
    prm = s.params
    fa, fb = s.phases[4], s.phases[5]
    wander = p_(prm, "ship_station_error")
    wa, wb = 2 * jnp.pi / 47.0, 2 * jnp.pi / 61.0
    drift = p_(prm, "ship_drift") * jnp.array([jnp.cos(s.drift_dir), jnp.sin(s.drift_dir)])
    xy = drift * t + wander * jnp.array([jnp.sin(wa * t + fa), jnp.sin(wb * t + fb)])
    vxy = drift + wander * jnp.array([wa * jnp.cos(wa * t + fa), wb * jnp.cos(wb * t + fb)])
    return xy, vxy


def ship_forcing(t: jax.Array, s: State) -> jax.Array:
    """(heave, roll, pitch) the water under the hull pushes the ship towards: the mean surface under
    the hull and its slope across the beam and along the length."""
    xy, _ = ship_xy(t, s)
    half_w = p_(s.params, "deck_half_width")
    half_l = SHIP_LENGTH_FACTOR * half_w
    level = lambda dx, dy: sea_level(xy[0] + dx, xy[1] + dy, t, s)
    bow, stern = level(half_l, 0.0), level(-half_l, 0.0)
    port, starboard = level(0.0, half_w), level(0.0, -half_w)
    heave = (level(0.0, 0.0) + bow + stern + port + starboard) / 5
    roll = jnp.arctan((port - starboard) / (2 * half_w))
    pitch = jnp.arctan((stern - bow) / (2 * half_l))
    return jnp.array([heave, roll, pitch])


def ship_at_rest(t: jax.Array, s: State) -> jax.Array:
    """Ship state sitting exactly on the water, used at the start of an attempt."""
    heave, roll, pitch = ship_forcing(t, s)
    return jnp.array([heave, 0.0, roll, 0.0, pitch, 0.0])


def advance_ship(s: State, dt: float) -> State:
    """Buoyancy and wave damping: heave, roll and pitch are damped oscillators chasing the water
    under the hull, with the barge's own natural periods (semi-implicit Euler)."""
    prm = s.params
    target = ship_forcing(s.t, s)
    zeta = p_(prm, "ship_damping")
    w_heave = 2 * jnp.pi / p_(prm, "ship_heave_period")
    w_roll = 2 * jnp.pi / p_(prm, "ship_roll_period")
    omegas = jnp.array([w_heave, w_roll, w_heave * 1.1])
    pos, rate = s.ship[0::2], s.ship[1::2]
    acc = -(omegas**2) * (pos - target) - 2 * zeta * omegas * rate
    rate = rate + acc * dt
    pos = pos + rate * dt
    return s._replace(ship=jnp.stack([pos, rate], axis=1).reshape(6))


class Deck(NamedTuple):
    centre: jax.Array  # (3,)
    velocity: jax.Array  # (3,)
    rotation: jax.Array  # (3, 3) deck-to-world
    angular: jax.Array  # (3,) world angular velocity
    roll: jax.Array
    pitch: jax.Array
    half_length: jax.Array
    half_width: jax.Array


def deck_at(t: jax.Array, s: State) -> Deck:
    """Droneship deck pose: horizontal drift and wander, heave, roll and pitch from its own dynamics."""
    xy, vxy = ship_xy(t, s)
    heave, heave_rate, roll, roll_rate, pitch, pitch_rate = s.ship
    cr, sr, cp, sp = jnp.cos(roll), jnp.sin(roll), jnp.cos(pitch), jnp.sin(pitch)
    rx = jnp.array([[1, 0, 0], [0, cr, -sr], [0, sr, cr]])
    ry = jnp.array([[cp, 0, sp], [0, 1, 0], [-sp, 0, cp]])
    half_width = p_(s.params, "deck_half_width")
    return Deck(
        centre=jnp.array([xy[0], xy[1], DECK_HEIGHT + heave]),
        velocity=jnp.array([vxy[0], vxy[1], heave_rate]),
        rotation=ry @ rx,
        # Of rotation = Ry(pitch) Rx(roll): the pitch rate about y plus the roll rate about the pitched x axis.
        angular=jnp.array([roll_rate * cp, pitch_rate, -roll_rate * sp]),
        roll=roll,
        pitch=pitch,
        half_length=SHIP_LENGTH_FACTOR * half_width,
        half_width=half_width,
    )


# ---------------------------------------------------------------- the air


def air_density(z: jax.Array, prm: jax.Array) -> jax.Array:
    return p_(prm, "air_density") * jnp.exp(-jnp.maximum(z, 0.0) / p_(prm, "scale_height"))


def ambient_pressure(z: jax.Array, prm: jax.Array) -> jax.Array:
    """Pressure falls with the density (an isothermal atmosphere)."""
    return SEA_LEVEL_PRESSURE * air_density(z, prm) / 1.225


def speed_of_sound(z: jax.Array) -> jax.Array:
    """In the standard atmosphere: 340 m/s at sea level, falling as the air cools 6.5 K per km up to 11 km."""
    temperature = 288.15 - 0.0065 * jnp.clip(z, 0.0, 11000.0)
    return jnp.sqrt(1.4 * 287.05 * temperature)


def wind_at(z: jax.Array, t: jax.Array, s: State) -> jax.Array:
    """Wind velocity at altitude z: sheared, veering mean wind plus gusts, turbulence, updrafts, microburst."""
    prm = s.params
    storm = p_(prm, "storm")
    speed = (p_(prm, "wind_speed") + 8.0 * storm) * jnp.minimum(
        (jnp.maximum(z, 1.0) / 10.0) ** p_(prm, "wind_shear"), 3.0
    )
    heading = jnp.deg2rad(p_(prm, "wind_direction") + p_(prm, "wind_veer") * z / 1000.0)
    mean = jnp.array([speed * jnp.cos(heading), speed * jnp.sin(heading), 0.0])

    active, start, direction = s.micro
    phase = jnp.clip((t - start) / 8.0, 0.0, 1.0)
    envelope = active * jnp.sin(jnp.pi * phase) ** 2
    burst = p_(prm, "microburst_strength") * envelope
    micro = jnp.array([0.4 * burst * jnp.cos(direction), 0.4 * burst * jnp.sin(direction), -burst])

    gust = jnp.array([s.gust[0], s.gust[1], s.updraft])
    return mean + gust + s.turb + micro


def advance_weather(s: State, key: jax.Array, dt: float) -> State:
    """Exact Ornstein-Uhlenbeck updates for gusts, turbulence and updrafts."""
    prm = s.params
    storm = p_(prm, "storm")
    k1, k2, k3 = jax.random.split(key, 3)

    def ou(x, tau, sigma, k):
        a = jnp.exp(-dt / tau)
        return x * a + sigma * jnp.sqrt(1 - a * a) * jax.random.normal(k, x.shape)

    gust = ou(
        s.gust,
        p_(prm, "gust_timescale"),
        p_(prm, "gust_strength") * (1 + 2 * storm),
        k1,
    )
    turb = ou(s.turb, 0.4, p_(prm, "turbulence") * (1 + 2 * storm), k2)
    updraft = ou(s.updraft, 6.0, p_(prm, "updraft") * (1 + storm), k3)
    return s._replace(gust=gust, turb=turb, updraft=updraft)


# ---------------------------------------------------------------- aerodynamics


class AeroLoads(NamedTuple):
    """Air loads on the stage in the body frame; torques are about the centre of mass."""

    drag: jax.Array  # (3,) axial and lateral drag of the body and legs
    drag_torque: jax.Array  # (3,) of that drag at the centre of pressure, and the body's pitch damping
    fins: jax.Array  # (3,) grid fin lift and drag
    fins_torque: jax.Array  # (3,)


def smoothstep(x: jax.Array) -> jax.Array:
    """0 below 0, 1 above 1, an S-curve between."""
    x = jnp.clip(x, 0.0, 1.0)
    return x * x * (3 - 2 * x)


def drag_rise(mach: jax.Array) -> jax.Array:
    """Body drag relative to subsonic: it climbs 60% through the transonic range, M 0.75 to 1.1."""
    return 1 + 0.6 * smoothstep((mach - 0.75) / 0.35)


def fin_choke(mach: jax.Array) -> jax.Array:
    """Grid fin effectiveness relative to subsonic: the cells choke near Mach 1 and lose half their bite."""
    return 1 - 0.5 * smoothstep((mach - 0.75) / 0.15) * (1 - smoothstep((mach - 1.1) / 0.2))


def crossflow_rise(mach_cross: jax.Array) -> jax.Array:
    """A cylinder's crossflow drag relative to subsonic, by crossflow Mach number: it climbs half again from
    Mc 0.4 to 1 (Jorgensen, NASA TR R-474, fig. 3)."""
    return 1 + 0.5 * smoothstep((mach_cross - 0.4) / 0.6)


def fin_lift(alpha: jax.Array, stall: jax.Array) -> jax.Array:
    """Lift of a grid fin at angle of attack `alpha` (rad), 1 at full deflection: linear up to `stall`,
    then it drops to 60% within a few degrees and fades towards broadside."""
    slope = 1 / FIN_MAX_DEFLECTION
    beyond = jnp.abs(alpha) - stall
    post = slope * stall * (0.6 + 0.4 * jnp.exp(-beyond / FIN_STALL_FALLOFF)) * jnp.maximum(jnp.cos(beyond), 0.0)
    return jnp.where(beyond <= 0, slope * alpha, jnp.sign(alpha) * post)


def aerodynamics(
    v_air_b: jax.Array,
    omega_b: jax.Array,
    air: jax.Array,
    sound: jax.Array,
    fins: jax.Array,
    legs: jax.Array,
    thrust: jax.Array,
    h: jax.Array,
    com_xy: jax.Array,
    prm: jax.Array,
) -> AeroLoads:
    """Drag and grid fin loads, in the body frame, for the stage moving through the air at v_air_b and turning
    at omega_b, in air of density `air` and speed of sound `sound`, with the fins deflected by `fins` (-1..1),
    the legs `legs` deployed (0..1), the engine giving `thrust` and the centre of mass h above the engine plane.
    A port of packages/sim/src/aerodynamics.ts; keep the two in step."""
    cx, cy = com_xy
    speed = jnp.linalg.norm(v_air_b) + 1e-6
    mach = speed / sound
    q = 0.5 * air * speed**2
    w = -v_air_b  # the air as the stage feels it
    from_base = jnp.clip(4 * w[2] / speed, 0.0, 1.0)  # 1 with the air arriving from the engine end
    cd = p_(prm, "drag_coefficient") * drag_rise(mach)
    # Axial drag: the base, which the exhaust plume blanks out when the engine fires into the oncoming air,
    # plus the deployed legs.
    thrust_coefficient = thrust / (q * AXIAL_AREA + 1.0)
    shield = PLUME_SHIELD * (1 - jnp.exp(-thrust_coefficient / PLUME_THRUST_SCALE)) * from_base
    axial_area = cd * AXIAL_AREA * (1 - shield) + LEG_DRAG_AREA * legs * drag_rise(mach)
    axial = -0.5 * air * axial_area * speed * v_air_b[2]
    # Side load, the slender-body model. Potential-flow lift at the leading end (the engine end falling engine
    # first, the top climbing): -rho * A_base * |axial airspeed| * (its sideways airspeed) * cos(alpha / 2), which is
    # Jorgensen's q * A_base * sin(2 alpha) * cos(alpha / 2). Crossflow drag on each slice:
    # -1/2 rho * eta * Cdc * diameter * length * |u| u for its own sideways airspeed u, the stage's turning included,
    # so turning through the air is damped by the same physics.
    lead = jnp.array([-cx, -cy, jnp.where(v_air_b[2] < 0, 0.0, LENGTH) - h])
    v_lead = v_air_b + jnp.cross(omega_b, lead)
    cos_alpha = jnp.abs(v_air_b[2]) / speed
    potential = -air * BASE_AREA * jnp.abs(v_air_b[2]) * jnp.sqrt((1 + cos_alpha) / 2)
    f_lead = jnp.array([potential * v_lead[0], potential * v_lead[1], 0.0])
    dz = LENGTH / SLICES
    r = jnp.stack([jnp.full(SLICES, -cx), jnp.full(SLICES, -cy), (jnp.arange(SLICES) + 0.5) * dz - h], axis=1)
    v = v_air_b + jnp.cross(omega_b, r)
    u = jnp.sqrt(v[:, 0] ** 2 + v[:, 1] ** 2)
    c = -0.5 * air * CROSSFLOW_FACTOR * CROSSFLOW_DRAG * crossflow_rise(u / sound) * (2 * RADIUS) * dz * u
    f_slices = jnp.stack([c * v[:, 0], c * v[:, 1], jnp.zeros(SLICES)], axis=1)
    drag_b = jnp.array([0.0, 0.0, axial]) + f_lead + f_slices.sum(axis=0)
    drag_torque = (
        jnp.cross(jnp.array([-cx, -cy, 0.0]), jnp.array([0.0, 0.0, axial]))
        + jnp.cross(lead, f_lead)
        + jnp.cross(r, f_slices).sum(axis=0)
    )

    # Grid fins meet the air as it passes them, the stage's turning included. Each pair meets it at its
    # deflection plus the airflow's sideways angle in its plane, and stalls past fin_stall_angle. The lattice
    # works with air from either end: from the top (tail first) the same deflection pushes the other way. Lift
    # fades as the flow turns broadside; drag, more with lift, acts along the flow.
    fin_r = jnp.array([-cx, -cy, LENGTH - h - 1.0])
    v_fin = v_air_b + jnp.cross(omega_b, fin_r)
    fin_speed = jnp.linalg.norm(v_fin) + 1e-6
    fin_mach = fin_speed / sound
    fin_q = 0.5 * air * fin_speed**2
    w_fin = -v_fin
    inflow = jnp.arctan2(w_fin[:2], w_fin[2])
    alpha = fins * FIN_MAX_DEFLECTION + inflow
    alpha = alpha - jnp.pi * jnp.floor((alpha + jnp.pi / 2) / jnp.pi)  # a fin is a line: either end alike
    lift = fin_lift(alpha, jnp.deg2rad(p_(prm, "fin_stall_angle"))) * jnp.sign(w_fin[2])
    reach = jnp.clip(4 * jnp.abs(w_fin[2]) / fin_speed, 0.0, 1.0)
    fin_force = p_(prm, "grid_fin_authority") * fin_q * FIN_AREA * reach * fin_choke(fin_mach)
    made = lift * reach  # the lift the fins actually make, for their induced drag
    fin_drag = fin_q * FIN_DRAG_AREA * drag_rise(fin_mach) * (1 + FIN_INDUCED_DRAG * (made[0] ** 2 + made[1] ** 2))
    fins_b = jnp.array([lift[0] * fin_force, lift[1] * fin_force, 0.0]) - fin_drag * v_fin / fin_speed
    return AeroLoads(drag_b, drag_torque, fins_b, jnp.cross(fin_r, fins_b))


# ---------------------------------------------------------------- the booster


class Command(NamedTuple):
    """Actuator commands decoded from the policy's action."""

    throttle: jax.Array  # min_throttle..1
    gimbal: jax.Array  # (2,) rad
    fins: jax.Array  # (2,) -1..1
    rcs: jax.Array  # (3,) -1..1


def decode(action: jax.Array, s: State, key: jax.Array) -> Command:
    prm = s.params
    noisy = action + p_(prm, "actuator_noise") * jax.random.normal(key, action.shape)
    a = jnp.clip(noisy, -1.0, 1.0)
    low = p_(prm, "min_throttle")
    return Command(
        throttle=low + (1 - low) * (a[1] + 1) / 2,
        gimbal=a[2:4] * jnp.deg2rad(p_(prm, "gimbal_range")),
        fins=a[4:6],
        rcs=a[6:9],
    )


def engine_thrust(throttle: jax.Array, ambient: jax.Array, prm: jax.Array) -> jax.Array:
    """Thrust at a throttle setting and ambient pressure: the vacuum thrust less the air pushing on the
    nozzle exit, so max_thrust at sea level and full throttle, more in thin air, relatively less throttled down."""
    vacuum = p_(prm, "max_thrust") + SEA_LEVEL_PRESSURE * ENGINE_EXIT_AREA
    return jnp.maximum(throttle * vacuum - ambient * ENGINE_EXIT_AREA, 0.0)


def mass_flow(throttle: jax.Array, prm: jax.Array) -> jax.Array:
    """Propellant flow, kg/s: set by the throttle alone; isp is the sea-level figure at full thrust."""
    return throttle * p_(prm, "max_thrust") / (p_(prm, "isp") * G0)


def inertia_of(s: State) -> jax.Array:
    """Principal moments of inertia about the centre of mass (pitch, yaw, roll). The dry stage is a thin-walled
    tube plus the engine section at its base; the propellant is a point mass in pitch and yaw, and in roll the
    liquid barely turns with the tank."""
    prm = s.params
    dry = p_(prm, "dry_mass")
    c = p_(prm, "com_height")
    h = com_height_of(s)
    engines = dry * (LENGTH / 2 - c) / (LENGTH / 2 - ENGINE_SECTION_HEIGHT)
    tube = dry - engines
    i_lat = tube * (RADIUS**2 / 2 + LENGTH**2 / 12 + (LENGTH / 2 - h) ** 2) + engines * (ENGINE_SECTION_HEIGHT - h) ** 2
    i_lat = i_lat + s.fuel * (PROPELLANT_HEIGHT - h) ** 2
    i_ax = tube * RADIUS**2 + engines * ENGINE_RING_RADIUS**2
    return jnp.array([i_lat, i_lat, i_ax])


def engine_logic(s: State, action: jax.Array, dt: float) -> State:
    """Ignitions, shutdowns and the start-up delay, once per control step.

    The switch has hysteresis (on above +0.3, off below -0.3) and a start sequence,
    once begun, runs to the end, as a real TEA-TEB ignition does.
    """
    prm = s.params
    starting = s.ignite_timer > 0
    running = s.engine_on > 0
    want_on, want_off = action[0] > 0.3, action[0] < -0.3
    can_start = want_on & ~running & ~starting & (s.ignitions_left > 0) & (s.fuel > 0) & (s.contacts == 0)
    timer = jnp.where(can_start, p_(prm, "ignition_delay"), s.ignite_timer)
    ignitions = s.ignitions_left - can_start.astype(prm.dtype)
    lit = (timer > 0) & (timer - dt <= 1e-4)  # tolerance keeps float32 and float64 ports in step
    timer = jnp.where(lit, 0.0, jnp.maximum(timer - dt, 0.0))  # no rounding crumbs: it lights once
    on = jnp.where(lit, 1.0, s.engine_on)
    throttle = jnp.where(lit, p_(prm, "min_throttle"), s.throttle)
    # Flight software cuts the engine as soon as a leg senses touchdown.
    stop = (running & want_off) | (s.fuel <= 0) | (s.contacts > 0)
    on = jnp.where(stop, 0.0, on)
    return s._replace(engine_on=on, ignite_timer=timer, ignitions_left=ignitions, throttle=throttle)


def legs_seen(s: State) -> jax.Array:
    """What the flight computer and the recordings see of the legs: deployed share, or -1 once torn off."""
    return jnp.where(s.legs_broken > 0, -1.0, s.legs)


def leg_logic(s: State, action: jax.Array, dt: float) -> State:
    """Landing legs: commanded once (action 9 above +0.3), they swing down over leg_deploy_time and lock.
    Out above leg_max_q of dynamic pressure, the airflow tears them off (see physics_step)."""
    cmd = jnp.maximum(s.legs_cmd, (action[9] > 0.3).astype(s.params.dtype))
    legs = jnp.minimum(s.legs + cmd * dt / p_(s.params, "leg_deploy_time"), 1.0)
    return s._replace(legs=legs, legs_cmd=cmd)


def physics_step(s: State, cmd: Command, key: jax.Array) -> State:
    """One 10 ms integration step of the whole booster, and of the droneship under it."""
    s = advance_ship(s, PHYSICS_DT)
    prm = s.params
    dt = PHYSICS_DT
    dry = p_(prm, "dry_mass")
    mass = dry + s.fuel
    h = com_height_of(s)  # moves down as propellant drains
    inertia = inertia_of(s)
    rot = quat_to_mat(s.quat)
    g = p_(prm, "gravity")
    cx, cy = s.com_xy

    # Actuators move towards their commands.
    lag = p_(prm, "throttle_lag")
    throttle = s.throttle + (cmd.throttle - s.throttle) * (1 - jnp.exp(-dt / lag))
    max_step = jnp.deg2rad(p_(prm, "gimbal_rate")) * dt
    gimbal = s.gimbal + jnp.clip(cmd.gimbal - s.gimbal, -max_step, max_step)
    fins = s.fins + (cmd.fins - s.fins) * (1 - jnp.exp(-dt * p_(prm, "fin_rate")))

    force = jnp.array([0.0, 0.0, -mass * g])
    torque_b = jnp.zeros(3)

    # Engine.
    noise = 1 + p_(prm, "thrust_noise") * jax.random.normal(key)
    has_fuel = (s.fuel > 0).astype(prm.dtype)
    running = s.engine_on * has_fuel * noise
    thrust = running * engine_thrust(throttle, ambient_pressure(s.pos[2], prm), prm)
    direction = jnp.array([jnp.tan(gimbal[0]) + s.misalign[0], jnp.tan(gimbal[1]) + s.misalign[1], 1.0])
    thrust_b = thrust * direction / jnp.linalg.norm(direction)
    engine_r = jnp.array([-cx, -cy, -h])
    force = force + rot @ thrust_b
    torque_b = torque_b + jnp.cross(engine_r, thrust_b)
    burnt = jnp.minimum(running * mass_flow(throttle, prm) * dt, s.fuel)

    # Aerodynamics: drag and grid fins.
    v_air_b = rot.T @ (s.vel - wind_at(s.pos[2], s.t, s))
    air = air_density(s.pos[2], prm)
    # Legs out in too strong an airflow are torn off: no more drag from them, nothing to land on.
    q = 0.5 * air * jnp.dot(v_air_b, v_air_b)
    torn = (s.legs > 0) & (q > p_(prm, "leg_max_q") * 1000.0)
    legs_broken = jnp.maximum(s.legs_broken, torn.astype(prm.dtype))
    legs_out = s.legs * (1 - legs_broken)
    aero = aerodynamics(v_air_b, s.omega, air, speed_of_sound(s.pos[2]), fins, legs_out, thrust, h, s.com_xy, prm)
    force = force + rot @ aero.drag
    torque_b = torque_b + aero.drag_torque
    force = force + rot @ aero.fins
    torque_b = torque_b + aero.fins_torque

    # Cold gas thrusters near the top, while gas lasts: pitch and yaw pods push sideways (turning the stage and
    # nudging it), the roll pair is a couple.
    gas = (s.rcs_gas > 0).astype(prm.dtype)
    rcs_force = p_(prm, "rcs_thrust") * gas
    rcs_b = rcs_force * jnp.array([cmd.rcs[1], -cmd.rcs[0], 0.0])
    force = force + rot @ rcs_b
    torque_b = torque_b + jnp.cross(jnp.array([-cx, -cy, LENGTH - h - 2.0]), rcs_b)
    torque_b = torque_b + jnp.array([0.0, 0.0, rcs_force * cmd.rcs[2] * 2 * RADIUS])
    rcs_gas = jnp.maximum(s.rcs_gas - jnp.sum(jnp.abs(cmd.rcs)) / 3 * dt, 0.0)

    # Propellant slosh: the first sloshing mode as a damped spring-mass, its frequency set by how hard
    # the liquid is pressed into the tank bottoms, pushed by the stage's sideways acceleration.
    sx, sy, svx, svy = s.slosh
    settle_acc = jnp.maximum(s.specific_force[2], 0.5)
    w_slosh = jnp.sqrt(settle_acc / SLOSH_LENGTH)
    zeta_slosh = p_(prm, "slosh_damping")
    slosh_mass = p_(prm, "slosh_fraction") * s.fuel
    s_acc = (
        -(w_slosh**2) * jnp.array([sx, sy]) - 2 * zeta_slosh * w_slosh * jnp.array([svx, svy]) - s.specific_force[:2]
    )
    s_vel = jnp.array([svx, svy]) + s_acc * dt
    s_pos = jnp.clip(jnp.array([sx, sy]) + s_vel * dt, -0.9 * RADIUS, 0.9 * RADIUS)
    slosh_b = slosh_mass * (w_slosh**2 * s_pos + 2 * zeta_slosh * w_slosh * s_vel)
    slosh_f = jnp.array([slosh_b[0], slosh_b[1], 0.0])
    force = force + rot @ slosh_f
    torque_b = torque_b + jnp.cross(jnp.array([-cx, -cy, SLOSH_PIVOT - h]), slosh_f)

    # Landing legs against the moving, tilting deck.
    deck = deck_at(s.t, s)
    rain = jnp.maximum(p_(prm, "rain"), p_(prm, "storm"))
    friction = p_(prm, "deck_friction") * (1 - 0.4 * rain)
    k, c = p_(prm, "leg_stiffness"), p_(prm, "leg_damping")
    normal = deck.rotation[:, 2]
    # Spin about the booster's own axis is the stiffest mode against foot friction and would make
    # explicit integration unstable; it is left out here and damped implicitly below.
    omega_w = rot @ jnp.array([s.omega[0], s.omega[1], 0.0])

    def foot(xy):
        r_b = jnp.array([xy[0] - cx, xy[1] - cy, -h - FOOT_DROP])
        r_w = rot @ r_b
        p = s.pos + r_w
        rel = p - deck.centre
        local = deck.rotation.T @ rel
        inside = (jnp.abs(local[0]) < deck.half_length) & (jnp.abs(local[1]) < deck.half_width)
        depth = -local[2]
        touching = inside & (depth > 0) & (depth < 3.0) & (legs_out >= 1.0)  # legs take load once locked
        v_rel = s.vel + jnp.cross(omega_w, r_w) - (deck.velocity + jnp.cross(deck.angular, rel))
        vn = jnp.dot(v_rel, normal)
        fn = jnp.maximum(k * depth - c * vn, 0.0)
        vt = v_rel - vn * normal
        ft = -friction * fn * vt / (jnp.linalg.norm(vt) + 0.3)
        f = jnp.where(touching, fn * normal + ft, 0.0)
        return (
            f,
            jnp.cross(r_b, rot.T @ f),
            touching,
            jnp.where(touching, jnp.maximum(-vn, 0.0), 0.0),
            # A foot sliding across the deck as it presses in loads its leg sideways.
            jnp.where(touching & (vn < -0.2), jnp.linalg.norm(vt), 0.0),
        )

    f_feet, t_feet, touching, impacts, slides = jax.vmap(foot)(FEET)
    force = force + f_feet.sum(0)
    # Foot friction does not twist the stage about its own axis: that spin is left out of the feet's sliding speed
    # (above) and damped implicitly below, so a twisting torque here could only pump it up, never resist it.
    torque_b = torque_b + t_feet.sum(0).at[2].set(0.0)

    # Integrate (semi-implicit Euler). Sideways, the sloshing liquid is carried by its spring and damper, not
    # rigidly, so the stage's own sideways inertia leaves it out; along the axis everything moves together.
    gravity_w = jnp.array([0.0, 0.0, -g])
    pushed_b = rot.T @ (force - mass * gravity_w)  # everything but gravity, body frame
    specific = pushed_b / jnp.array([mass - slosh_mass, mass - slosh_mass, mass])
    acc = gravity_w + rot @ specific
    vel = s.vel + acc * dt
    pos = s.pos + vel * dt
    # The torques, then the gyroscopic coupling exactly: for a stage symmetric about its axis, the pitch and yaw
    # rates turn about that axis at (I_axial - I_lateral) / I_lateral times the roll rate. A plain explicit step
    # overshoots that turn and grows the wobble at high roll rates, until the numbers overflow.
    omega = s.omega + torque_b / inertia * dt
    turn = (inertia[2] - inertia[0]) / inertia[0] * s.omega[2] * dt
    c, sn = jnp.cos(turn), jnp.sin(turn)
    omega = jnp.array([c * omega[0] - sn * omega[1], sn * omega[0] + c * omega[1], omega[2]])
    contacts = touching.sum().astype(prm.dtype)
    omega = omega.at[2].multiply(jnp.exp(-dt * 8.0 * friction * contacts / 4))
    quat = s.quat + 0.5 * quat_mul(s.quat, jnp.concatenate([jnp.zeros(1), omega])) * dt
    quat = quat / jnp.linalg.norm(quat)

    return s._replace(
        t=jnp.round((s.t + dt) / dt) * dt,  # on the 10 ms grid: float32 sums drift 0.05 s a minute
        pos=pos,
        vel=vel,
        quat=quat,
        omega=omega,
        fuel=s.fuel - burnt,
        rcs_gas=rcs_gas,
        throttle=throttle,
        gimbal=gimbal,
        fins=fins,
        specific_force=specific,
        contacts=contacts,
        touched=jnp.maximum(s.touched, (contacts > 0).astype(prm.dtype)),
        impact=jnp.maximum(s.impact, impacts.max()),
        side_impact=jnp.maximum(s.side_impact, slides.max()),
        # The lean against the deck at the first touch, kept from then on.
        touch_tilt=jnp.where(
            (s.touched == 0) & (contacts > 0), jnp.arccos(jnp.clip(jnp.dot(rot[:, 2], normal), -1.0, 1.0)), s.touch_tilt
        ),
        fuel_used=s.fuel_used + burnt,
        slosh=jnp.concatenate([s_pos, s_vel]),
        legs_broken=legs_broken,
    )

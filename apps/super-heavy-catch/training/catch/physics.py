"""The world of the catch: Super Heavy Block 1 coming home, the air around it, and Starbase Pad 1's tower and arms.

A line-by-line JAX port of the TypeScript simulator (src/sim/booster.ts, tower.ts, catch.ts and packages/sim's
aerodynamics and grid fins); tests/parity.test.ts flies both in float64 and compares every step, so keep them in
step. Everything here works on ONE environment and is `vmap`ed by the caller. Units are SI; the world frame has its
origin at the foot of the tower's centre, x east, y north, z up; the booster's body frame has +z from the engines to
the grid fins and its catch pins along ±x. Every figure comes from RESEARCH.md (section named beside it).
"""

import math
from typing import NamedTuple

import jax
import jax.numpy as jnp
import numpy as np

from catch.params import INDEX

G0 = 9.80665

# ---------------------------------------------------------------- the booster (RESEARCH.md §1-§5)

LENGTH = 69.0  # after the hot-stage ring is jettisoned
RADIUS = 4.5

# Engine rings: count, radius (estimated from how the 1.3 m nozzles pack), first engine's azimuth, gimballed, can
# relight (Block 1's outer 20 are spun up by the launch mount and cannot).
RINGS = (
    (3, 0.95, math.pi / 2, True, True),
    (10, 2.45, 0.0, True, True),
    (20, 4.16, math.pi / 20, False, False),
)
_engines = [(r, ring[1] * math.cos(ring[2] + 2 * math.pi * i / ring[0]), ring[1] * math.sin(ring[2] + 2 * math.pi * i / ring[0]), ring[2] + 2 * math.pi * i / ring[0], ring[3])
            for r, ring in enumerate(RINGS) for i in range(ring[0])]  # fmt: skip
ENGINE_RING = jnp.array([e[0] for e in _engines], jnp.int32)
ENGINE_POS = jnp.array([[e[1], e[2]] for e in _engines])
ENGINE_TANGENT = jnp.array([[-math.sin(e[3]), math.cos(e[3])] for e in _engines])
ENGINE_GIMBALLED = jnp.array([1.0 if e[4] else 0.0 for e in _engines])
ENGINE_COUNT = len(_engines)
RING_RELIGHT = (True, True, False)
RING_COUNT = tuple(ring[0] for ring in RINGS)
ENGINE_EXIT_AREA = math.pi * 0.65**2  # Raptor 2 sea-level nozzle, 1.3 m across
ENGINE_MASS = 1630.0
ENGINE_HEIGHT = 1.6  # half the 3.1 m engine length
SEA_LEVEL_PRESSURE = 101325.0

FIN_COUNT = 4
FIN_MASS = 3000.0
FIN_HEIGHT = LENGTH - 3.0
FIN_SPAN = 2.4
FIN_AZIMUTHS = (0.0, math.pi / 2, math.pi, 3 * math.pi / 2)
FIN_RADIUS = RADIUS + FIN_SPAN / 2
FIN_AREA = 4.9 * FIN_SPAN
FIN_MAX_DEFLECTION = math.radians(20)
FIN_STALL_FALLOFF = math.radians(4)
FIN_DRAG_AREA = 2.5
FIN_INDUCED_DRAG = 1.0

PIN_AZIMUTHS = (0.0, math.pi)
PIN_HEIGHT = FIN_HEIGHT - 3.5
PIN_REACH = 5.0

MIXTURE_RATIO = 3.6
LOX_DENSITY = 1141.0
CH4_DENSITY = 422.6
LOX_FLOOR = 6.0
CH4_FLOOR = 40.0
TANK_RADIUS = RADIUS - 0.004
SLOSH_ROOT = 1.8412

# The body as the air sees it (the fins are separate, below).
AXIAL_AREA = math.pi * RADIUS**2
CROSSFLOW_DRAG = 1.2
CROSSFLOW_FACTOR = 0.64  # Jorgensen's crossflow factor eta at length/diameter 7.7 (catch.ts BODY)
BASE_AREA = math.pi * RADIUS**2  # cross-section met by the potential-flow lift at the leading end, m²
SLICES = 8
PLUME_SHIELD = 0.8
PLUME_THRUST_SCALE = 0.5

PHYSICS_DT = 0.01
SUBSTEPS = 5
CONTROL_DT = PHYSICS_DT * SUBSTEPS
MAX_TIME = 90.0
MAX_SPIN = 10.0  # rad/s: spinning faster, a real booster breaks up (catch.ts)
LATENCY_SLOTS = 5
ROLL_GIMBAL_SHARE = 1 / 3
CONTACT_BAND = 1.0
AXIS_PROBES = 47

# ---------------------------------------------------------------- the tower: Pad 1 (RESEARCH.md §8-§10)

TOWER_HEADING = math.radians(-34)
TOWER_HALF_WIDTH = 6.2
TOWER_HEIGHT = 143.0
MOUNT_DISTANCE = 30.0
MOUNT_HALF_WIDTH = 10.0
MOUNT_TOP = 22.0
MOUNT_CLEARANCE = 4.0
ARM_LENGTH = 36.0
ARM_WIDTH = 2.5
ARM_DEPTH = 7.0
ARM_BUMPER = 0.1
BUMPER_TRAVEL = 0.4  # how far the bumpers give before the skin meets the arm's steel (estimated, RESEARCH.md §8)
CLOSED_FACE = RADIUS + 0.1
OPEN_ANGLE = math.radians(15)
CLOSE_ANGLE = math.radians(10)  # how far an arm swings in past closed, to meet an off-centre booster (tower.ts)
MIN_OPEN = -CLOSE_ANGLE / OPEN_ANGLE
RAIL_TOP = MOUNT_TOP + MOUNT_CLEARANCE + PIN_HEIGHT
CARRIAGE_RANGE = (-60.0, 30.0)
SHORE_DISTANCE = 420.0
SHORE_HEADING = math.radians(4)
GROUND_ELEVATION = 2.5
TOWER_U = (math.cos(TOWER_HEADING), math.sin(TOWER_HEADING))
TOWER_V = (-math.sin(TOWER_HEADING), math.cos(TOWER_HEADING))
PIN_HEADING = TOWER_HEADING + math.pi / 2


def p_(params: jax.Array, name: str) -> jax.Array:
    return params[INDEX[name]]


class State(NamedTuple):
    """Everything that changes during one attempt."""

    t: jax.Array
    pos: jax.Array  # (3,) centre of the booster's base, world
    vel: jax.Array
    quat: jax.Array  # body-to-world, (w, x, y, z)
    omega: jax.Array  # body frame angular velocity
    propellant: jax.Array
    throttle: jax.Array
    lit: jax.Array  # (33,) 1 while an engine burns
    dead: jax.Array  # (33,) 1 once an engine has failed, for good
    ignite_timer: jax.Array  # (3,) per ring, >0 while its engines start
    ignitions_left: jax.Array  # (3,) per ring
    gimbal: jax.Array  # (3,) pitch and yaw deflection and roll tilt of the gimballed engines, rad
    fins: jax.Array  # (4,) each fin's deflection, -1..1
    fin_command: jax.Array  # (3,) the pilot's fin command: x push, y push, roll
    engine_out_at: jax.Array  # when a lit engine shuts down by itself, s, or -1
    gust: jax.Array  # (2,)
    turb: jax.Array  # (3,)
    updraft: jax.Array
    micro: jax.Array  # (3,) active flag, start time, outflow direction
    misalign: jax.Array  # (2,) thrust misalignment, rad
    com_xy: jax.Array  # (2,) centre-of-mass offset in the body frame
    gps_out: jax.Array
    gps_hold: jax.Array  # (3,) last good relative position
    specific_force: jax.Array  # (3,) body frame, what an accelerometer reads
    slosh: jax.Array  # (8,) per tank (LOX, methane): lateral offset x, y and its velocity
    go: jax.Array  # 1 while the catch is on, 0 when called off (splash down offshore)
    carriage: jax.Array  # offset of the carriage from its catch position, m
    carriage_rate: jax.Array
    arm_open: jax.Array  # (2,) each arm's opening, 0 closed .. 1 open
    arm_rate: jax.Array  # (2,)
    rail_load: jax.Array  # (2,) load on each rail as a share of the weight (Phase 2; 0 until then)
    contact: jax.Array  # 1 once the pins have reached the rails
    propellant_used: jax.Array  # kg this control step
    bias: jax.Array  # (6,) gyro (rad/s) and accelerometer (m/s²) biases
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


def tilt_of(quat: jax.Array) -> jax.Array:
    return jnp.arccos(jnp.clip(quat_to_mat(quat)[2, 2], -1.0, 1.0))


def body_point(s: State, p) -> jax.Array:
    """World position of a point given in the body frame from the centre of the base."""
    return s.pos + quat_to_mat(s.quat) @ jnp.asarray(p, s.pos.dtype)


def pin_tips(s: State) -> jax.Array:
    """(2, 3) world positions of the catch pins' tips."""
    return jnp.stack([body_point(s, [PIN_REACH * math.cos(a), PIN_REACH * math.sin(a), PIN_HEIGHT]) for a in PIN_AZIMUTHS])


def pin_centre(s: State) -> jax.Array:
    """The pins' midpoint, on the axis at pin height: what is brought to the catch point."""
    return body_point(s, [0.0, 0.0, PIN_HEIGHT])


def lit_in(s: State, ring: int) -> jax.Array:
    return jnp.sum(jnp.where(ENGINE_RING == ring, s.lit, 0.0))


# ---------------------------------------------------------------- mass properties


def puddles(propellant: jax.Array) -> tuple[tuple[jax.Array, float, jax.Array], tuple[jax.Array, float, jax.Array]]:
    """The landing propellant as two puddles, (mass, floor, depth): LOX in the aft tank, methane on the common dome."""
    lox = propellant * MIXTURE_RATIO / (1 + MIXTURE_RATIO)
    ch4 = propellant - lox
    area = math.pi * TANK_RADIUS**2
    return (lox, LOX_FLOOR, lox / (LOX_DENSITY * area)), (ch4, CH4_FLOOR, ch4 / (CH4_DENSITY * area))


def slosh_mode(floor: float, depth: jax.Array, settling: jax.Array) -> tuple[jax.Array, jax.Array, jax.Array]:
    """(share, frequency, height) of a flat-bottomed cylinder's first slosh mode (NASA SP-106)."""
    R = TANK_RADIUS
    d = jnp.maximum(depth, 1e-3)
    x = SLOSH_ROOT * d / R
    share = 2 * jnp.tanh(x) / (SLOSH_ROOT * (SLOSH_ROOT**2 - 1) * (d / R))
    omega = jnp.sqrt(settling * SLOSH_ROOT / R * jnp.tanh(x))
    height = floor + depth - 2 * R / SLOSH_ROOT * jnp.tanh(x / 2)
    return share, omega, height


def dry_parts(dry: jax.Array) -> tuple[float, float, jax.Array]:
    engines = ENGINE_COUNT * ENGINE_MASS
    fins = FIN_COUNT * FIN_MASS
    return engines, fins, dry - engines - fins


def dry_com_height(dry: jax.Array) -> jax.Array:
    engines, fins, tube = dry_parts(dry)
    return (engines * ENGINE_HEIGHT + fins * FIN_HEIGHT + tube * (LENGTH / 2)) / dry


def com_height(dry: jax.Array, propellant: jax.Array) -> jax.Array:
    (lox, lf, ld), (ch4, cf, cd) = puddles(propellant)
    return (dry * dry_com_height(dry) + lox * (lf + ld / 2) + ch4 * (cf + cd / 2)) / (dry + propellant)


def com_height_of(s: State) -> jax.Array:
    return com_height(p_(s.params, "dry_mass"), s.propellant)


_ENGINE_R2 = float(np.mean(np.sum(np.asarray(ENGINE_POS, np.float64) ** 2, axis=1)))


def inertia(dry: jax.Array, propellant: jax.Array) -> jax.Array:
    """Principal moments of inertia about the centre of mass (pitch, yaw, roll); the liquid adds nothing in roll."""
    engines, fins, tube = dry_parts(dry)
    h = com_height(dry, propellant)
    (lox, lf, ld), (ch4, cf, cd) = puddles(propellant)
    i_lat = (
        tube * (RADIUS**2 / 2 + LENGTH**2 / 12 + (LENGTH / 2 - h) ** 2)
        + engines * (_ENGINE_R2 / 2 + (ENGINE_HEIGHT - h) ** 2)
        + fins * (FIN_RADIUS**2 / 2 + (FIN_HEIGHT - h) ** 2)
        + lox * (lf + ld / 2 - h) ** 2
        + ch4 * (cf + cd / 2 - h) ** 2
    )
    i_ax = tube * RADIUS**2 + engines * _ENGINE_R2 + fins * FIN_RADIUS**2
    return jnp.array([i_lat, i_lat, i_ax])


# ---------------------------------------------------------------- the engines


def engine_thrust(throttle: jax.Array, ambient: jax.Array, sea_level_thrust: jax.Array) -> jax.Array:
    """One Raptor: the vacuum thrust less the air pushing on the nozzle exit."""
    vacuum = sea_level_thrust + SEA_LEVEL_PRESSURE * ENGINE_EXIT_AREA
    return jnp.maximum(throttle * vacuum - ambient * ENGINE_EXIT_AREA, 0.0)


def engine_flow(throttle: jax.Array, sea_level_thrust: jax.Array, isp: jax.Array) -> jax.Array:
    return throttle * sea_level_thrust / (isp * G0)


# ---------------------------------------------------------------- the air (as packages/sim/src/atmosphere.ts)


def air_density(z: jax.Array, prm: jax.Array) -> jax.Array:
    return p_(prm, "air_density") * jnp.exp(-jnp.maximum(z, 0.0) / p_(prm, "scale_height"))


def ambient_pressure(z: jax.Array, prm: jax.Array) -> jax.Array:
    return SEA_LEVEL_PRESSURE * air_density(z, prm) / 1.225


def speed_of_sound(z: jax.Array) -> jax.Array:
    return jnp.sqrt(1.4 * 287.05 * (288.15 - 0.0065 * jnp.clip(z, 0.0, 11000.0)))


def wind_at(z: jax.Array, t: jax.Array, s: State) -> jax.Array:
    prm = s.params
    storm = p_(prm, "storm")
    speed = (p_(prm, "wind_speed") + 8 * storm) * jnp.minimum((jnp.maximum(z, 1.0) / 10) ** p_(prm, "wind_shear"), 3.0)
    heading = jnp.deg2rad(p_(prm, "wind_direction") + p_(prm, "wind_veer") * z / 1000)
    active, start, direction = s.micro
    phase = jnp.clip((t - start) / 8, 0.0, 1.0)
    burst = p_(prm, "microburst_strength") * active * jnp.sin(jnp.pi * phase) ** 2
    return jnp.array(
        [
            speed * jnp.cos(heading) + s.gust[0] + s.turb[0] + 0.4 * burst * jnp.cos(direction),
            speed * jnp.sin(heading) + s.gust[1] + s.turb[1] + 0.4 * burst * jnp.sin(direction),
            s.updraft + s.turb[2] - burst,
        ]
    )


def advance_weather(s: State, key: jax.Array, dt: float) -> State:
    prm = s.params
    storm = p_(prm, "storm")
    k1, k2, k3 = jax.random.split(key, 3)

    def ou(x, tau, sigma, k):
        a = jnp.exp(-dt / tau)
        return x * a + sigma * jnp.sqrt(1 - a * a) * jax.random.normal(k, jnp.shape(x))

    gust = ou(s.gust, p_(prm, "gust_timescale"), p_(prm, "gust_strength") * (1 + 2 * storm), k1)
    turb = ou(s.turb, 0.4, p_(prm, "turbulence") * (1 + 2 * storm), k2)
    updraft = ou(s.updraft, 6.0, p_(prm, "updraft") * (1 + storm), k3)
    return s._replace(gust=gust, turb=turb, updraft=updraft)


def wake_shadow(p: jax.Array, wind_heading: jax.Array) -> jax.Array:
    """How much of the wind the tower's wake takes away at a point (tower.ts wakeShadow)."""
    down = p[0] * jnp.cos(wind_heading) + p[1] * jnp.sin(wind_heading)
    across = -p[0] * jnp.sin(wind_heading) + p[1] * jnp.cos(wind_heading)
    width = 2 * TOWER_HALF_WIDTH
    spread = width * (1 + down / (5 * width))
    shade = jnp.exp(-down / (10 * width)) * jnp.exp(-((across / spread) ** 2))
    return jnp.where((p[2] > TOWER_HEIGHT) | (down < 0), 0.0, shade)


def booster_wind(s: State) -> jax.Array:
    """The wind on the booster at its middle, less what the tower's wake takes away."""
    mid = body_point(s, [0.0, 0.0, LENGTH / 2])
    w = wind_at(mid[2], s.t, s)
    shade = 1 - p_(s.params, "tower_wake") * wake_shadow(mid, jnp.deg2rad(p_(s.params, "wind_direction")))
    return jnp.array([w[0] * shade, w[1] * shade, w[2]])


# ---------------------------------------------------------------- aerodynamics


def smoothstep(x: jax.Array) -> jax.Array:
    c = jnp.clip(x, 0.0, 1.0)
    return c * c * (3 - 2 * c)


def drag_rise(mach: jax.Array) -> jax.Array:
    return 1 + 0.6 * smoothstep((mach - 0.75) / 0.35)


def fin_choke(mach: jax.Array) -> jax.Array:
    return 1 - 0.5 * smoothstep((mach - 0.75) / 0.15) * (1 - smoothstep((mach - 1.1) / 0.2))


def grid_fin_lift(alpha: jax.Array, stall: jax.Array) -> jax.Array:
    """packages/sim gridFinLift: linear up to the stall, then down to 60% and fading towards broadside."""
    slope = 1 / FIN_MAX_DEFLECTION
    beyond = jnp.abs(alpha) - stall
    post = jnp.sign(alpha) * slope * stall * (0.6 + 0.4 * jnp.exp(-beyond / FIN_STALL_FALLOFF)) * jnp.maximum(jnp.cos(beyond), 0.0)
    return jnp.where(beyond <= 0, slope * alpha, post)


def crossflow_rise(mach_cross: jax.Array) -> jax.Array:
    """packages/sim crossflowRise: a cylinder's crossflow drag climbs half again from crossflow Mach 0.4 to 1."""
    return 1 + 0.5 * smoothstep((mach_cross - 0.4) / 0.6)


def body_loads(v_air: jax.Array, omega: jax.Array, air, sound, thrust, h, com_xy, prm) -> tuple[jax.Array, jax.Array]:
    """Drag of the body and its torque about the centre of mass (packages/sim Aerodynamics.loads, body part, with
    the slender-body side load: potential-flow lift at the leading end, crossflow drag slice by slice)."""
    cx, cy = com_xy
    speed = jnp.linalg.norm(v_air) + 1e-6
    mach = speed / sound
    q = 0.5 * air * speed**2
    from_base = jnp.clip(4 * -v_air[2] / speed, 0.0, 1.0)
    cd = p_(prm, "drag_coefficient") * drag_rise(mach)
    thrust_coefficient = thrust / (q * AXIAL_AREA + 1)
    shield = PLUME_SHIELD * (1 - jnp.exp(-thrust_coefficient / PLUME_THRUST_SCALE)) * from_base
    axial_area = cd * AXIAL_AREA * (1 - shield)
    axial = -0.5 * air * axial_area * speed * v_air[2]
    lead = jnp.array([-cx, -cy, jnp.where(v_air[2] < 0, 0.0, LENGTH) - h])
    v_lead = v_air + jnp.cross(omega, lead)
    cos_alpha = jnp.abs(v_air[2]) / speed
    potential = -air * BASE_AREA * jnp.abs(v_air[2]) * jnp.sqrt((1 + cos_alpha) / 2)
    f_lead = jnp.array([potential * v_lead[0], potential * v_lead[1], 0.0])
    dz = LENGTH / SLICES
    r = jnp.stack([jnp.full(SLICES, -cx), jnp.full(SLICES, -cy), (jnp.arange(SLICES) + 0.5) * dz - h], axis=1)
    v = v_air + jnp.cross(omega, r)
    u = jnp.sqrt(v[:, 0] ** 2 + v[:, 1] ** 2)
    c = -0.5 * air * CROSSFLOW_FACTOR * CROSSFLOW_DRAG * crossflow_rise(u / sound) * (2 * RADIUS) * dz * u
    f_slices = jnp.stack([c * v[:, 0], c * v[:, 1], jnp.zeros(SLICES)], axis=1)
    drag = jnp.array([0.0, 0.0, axial]) + f_lead + f_slices.sum(axis=0)
    torque = (
        jnp.cross(jnp.array([-cx, -cy, 0.0]), jnp.array([0.0, 0.0, axial]))
        + jnp.cross(lead, f_lead)
        + jnp.cross(r, f_slices).sum(axis=0)
    )
    return drag, torque


def _mixer() -> np.ndarray:
    """packages/sim GridFins mixer: least-deflection, each column scaled so its largest entry is 1. (4, 3)"""
    A = np.array([[-math.sin(a), math.cos(a), 1.0] for a in FIN_AZIMUTHS])
    M = [[sum(row[i] * row[j] for row in A) for j in range(3)] for i in range(3)]
    a, b, c = M
    det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
    inv = [
        [(b[1] * c[2] - b[2] * c[1]) / det, (a[2] * c[1] - a[1] * c[2]) / det, (a[1] * b[2] - a[2] * b[1]) / det],
        [(b[2] * c[0] - b[0] * c[2]) / det, (a[0] * c[2] - a[2] * c[0]) / det, (a[2] * b[0] - a[0] * b[2]) / det],
        [(b[0] * c[1] - b[1] * c[0]) / det, (a[1] * c[0] - a[0] * c[1]) / det, (a[0] * b[1] - a[1] * b[0]) / det],
    ]
    raw = [[row[0] * inv[0][j] + row[1] * inv[1][j] + row[2] * inv[2][j] for j in range(3)] for row in A]
    largest = [max(abs(r[j]) for r in raw) for j in range(3)]
    return np.array([[r[0] / largest[0], r[1] / largest[1], r[2] / largest[2]] for r in raw])


MIXER = jnp.asarray(_mixer())
_FIN_AZ = np.array(FIN_AZIMUTHS)
FIN_TANGENT = jnp.asarray(np.stack([-np.sin(_FIN_AZ), np.cos(_FIN_AZ), np.zeros(4)], axis=1))
FIN_XY = jnp.asarray(np.stack([FIN_RADIUS * np.cos(_FIN_AZ), FIN_RADIUS * np.sin(_FIN_AZ)], axis=1))


def mix(command: jax.Array) -> jax.Array:
    m = MIXER
    return jnp.clip(m[:, 0] * command[0] + m[:, 1] * command[1] + m[:, 2] * command[2], -1.0, 1.0)


def fin_loads(v_air, omega, air, sound, deflections, h, com_xy, prm) -> tuple[jax.Array, jax.Array]:
    """packages/sim GridFins.loads: each fin meets its own airflow, steers and rolls."""
    cx, cy = com_xy
    stall = jnp.deg2rad(p_(prm, "fin_stall_angle"))

    def one(xy, t, deflection):
        r = jnp.array([xy[0] - cx, xy[1] - cy, FIN_HEIGHT - h])
        v_fin = v_air + jnp.cross(omega, r)
        speed = jnp.linalg.norm(v_fin) + 1e-6
        mach = speed / sound
        q = 0.5 * air * speed**2
        w = -v_fin
        across = w[0] * t[0] + w[1] * t[1]
        alpha = deflection * FIN_MAX_DEFLECTION + jnp.arctan2(across, w[2])
        alpha = alpha - jnp.pi * jnp.floor((alpha + jnp.pi / 2) / jnp.pi)  # a fin is a line: either end alike
        lift = grid_fin_lift(alpha, stall) * jnp.sign(w[2])
        reach = jnp.clip(4 * jnp.abs(w[2]) / speed, 0.0, 1.0)
        push = p_(prm, "grid_fin_authority") * q * FIN_AREA * reach * fin_choke(mach) * lift
        drag = q * FIN_DRAG_AREA * drag_rise(mach) * (1 + FIN_INDUCED_DRAG * (lift * reach) ** 2)
        f = t * push + v_fin * (-drag / speed)
        return f, jnp.cross(r, f)

    f, torque = jax.vmap(one)(FIN_XY, FIN_TANGENT, deflections)
    return f.sum(0), torque.sum(0)


# ---------------------------------------------------------------- the tower and its arms


def local(p: jax.Array) -> jax.Array:
    """A world point in the tower frame: along u (towards the mount), across v, and up."""
    return jnp.array([p[0] * TOWER_U[0] + p[1] * TOWER_U[1], p[0] * TOWER_V[0] + p[1] * TOWER_V[1], p[2]])


def catch_point(carriage: jax.Array) -> jax.Array:
    return jnp.array([MOUNT_DISTANCE * TOWER_U[0], MOUNT_DISTANCE * TOWER_U[1], RAIL_TOP + carriage])


def arm_poses(arm_open: jax.Array) -> jax.Array:
    """(2, 3, 2): each arm's hinge, along and out directions, horizontal, world frame."""

    def world(v):
        return jnp.array([v[0] * TOWER_U[0] + v[1] * TOWER_V[0], v[0] * TOWER_U[1] + v[1] * TOWER_V[1]])

    poses = []
    for k, side in enumerate((1.0, -1.0)):
        angle = jnp.clip(arm_open[k], MIN_OPEN, 1.0) * OPEN_ANGLE
        hinge = world(jnp.array([TOWER_HALF_WIDTH, side * (CLOSED_FACE + ARM_WIDTH / 2)]))
        along = world(jnp.array([jnp.cos(angle), side * jnp.sin(angle)]))
        out = world(jnp.array([-jnp.sin(angle), side * jnp.cos(angle)]))
        poses.append(jnp.stack([hinge, along, out]))
    return jnp.stack(poses)


def arm_coordinates(p: jax.Array, pose: jax.Array) -> tuple[jax.Array, jax.Array]:
    dx = p[0] - pose[0, 0]
    dy = p[1] - pose[0, 1]
    return dx * pose[1, 0] + dy * pose[1, 1], dx * pose[2, 0] + dy * pose[2, 1]


def touches_arm(p: jax.Array, r: float, pose: jax.Array, rail_top: jax.Array) -> jax.Array:
    along, out = arm_coordinates(p, pose)
    inside = (along > -r) & (along < ARM_LENGTH + r) & (jnp.abs(out) < ARM_WIDTH / 2 + r)
    return (p[2] <= rail_top) & (p[2] >= rail_top - ARM_DEPTH) & inside


def over_rail(p: jax.Array, pose: jax.Array) -> jax.Array:
    along, out = arm_coordinates(p, pose)
    return (along >= 0) & (along <= ARM_LENGTH) & (jnp.abs(out) <= ARM_WIDTH / 2)


def touches_tower(p: jax.Array, r: float) -> jax.Array:
    a, b, z = local(p)
    w = TOWER_HALF_WIDTH + r
    return (z < TOWER_HEIGHT) & (jnp.abs(a) < w) & (jnp.abs(b) < w)


# What lies under a point: 0 air, 1 the launch mount, 2 the ground of the pad, 3 the Gulf.
AIR, MOUNT, GROUND, SEA = 0, 1, 2, 3


def terrain_at(p: jax.Array, r: float, sea_surface: jax.Array) -> jax.Array:
    a, b, z = local(p)
    w = MOUNT_HALF_WIDTH + r
    mount = (z < MOUNT_TOP) & (jnp.abs(a - MOUNT_DISTANCE) < w) & (jnp.abs(b) < w)
    offshore = p[0] * math.cos(SHORE_HEADING) + p[1] * math.sin(SHORE_HEADING) > SHORE_DISTANCE
    sea = offshore & (z < sea_surface - GROUND_ELEVATION)
    ground = ~offshore & (z < 0)
    return jnp.where(mount, MOUNT, jnp.where(offshore, jnp.where(sea, SEA, AIR), jnp.where(ground, GROUND, AIR)))


def stall_opening(axis: jax.Array, side: int, open_: jax.Array) -> jax.Array:
    """Opening at which a closing arm's bumper meets the booster's skin, else MIN_OPEN (tower.ts stallOpening)."""
    s = 1.0 if side == 0 else -1.0
    pa, pb, _ = local(axis)
    a = pa - TOWER_HALF_WIDTH
    d = CLOSED_FACE + ARM_WIDTH / 2 - s * pb
    c = ARM_WIDTH / 2 + RADIUS + ARM_BUMPER
    r = jnp.hypot(a, d)
    theta = jnp.arcsin(jnp.clip(c / r, -1.0, 1.0)) - jnp.arctan2(d, a)
    free = (a < -RADIUS) | (a > ARM_LENGTH + RADIUS)
    return jnp.where(free, MIN_OPEN, jnp.where(c > r, open_, jnp.clip(theta / OPEN_ANGLE, MIN_OPEN, open_)))


def body_stall(base: jax.Array, up: jax.Array, side: int, carriage: jax.Array, open_: jax.Array) -> jax.Array:
    """Opening at which a closing arm first meets the booster anywhere in its depth (tower.ts bodyStall)."""
    top = RAIL_TOP + carriage
    stall = jnp.full((), MIN_OPEN)
    for z in (top, top - ARM_DEPTH):
        t = (z - base[2]) / jnp.maximum(up[2], 0.1)
        point = jnp.array([base[0] + up[0] * t, base[1] + up[1] * t, z])
        stall = jnp.where((t < 0) | (t > LENGTH), stall, jnp.maximum(stall, stall_opening(point, side, open_)))
    return stall


def probes(s: State) -> tuple[jax.Array, jax.Array]:
    """The booster as collision probes: (axis points every 1.5 m as a 9 m tube (47, 3), fin tips (4, 3))."""
    rot = quat_to_mat(s.quat)
    heights = jnp.linspace(0.0, LENGTH, AXIS_PROBES)
    axis = s.pos[None] + heights[:, None] * rot[:, 2][None]
    tips = jnp.stack([body_point(s, [(RADIUS + FIN_SPAN) * math.cos(a), (RADIUS + FIN_SPAN) * math.sin(a), FIN_HEIGHT]) for a in FIN_AZIMUTHS])
    return axis, tips


def sea_surface(x: jax.Array, t: jax.Array, prm: jax.Array) -> jax.Array:
    """One train of waves running onshore (westward)."""
    omega = 2 * jnp.pi / p_(prm, "wave_period")
    return 0.5 * p_(prm, "wave_height") * (1 + p_(prm, "storm")) * jnp.sin(omega * omega * x / p_(prm, "gravity") + omega * t)


# ---------------------------------------------------------------- the booster's commands and its engines


class Command(NamedTuple):
    rings: jax.Array  # (3,)
    throttle: jax.Array
    gimbal: jax.Array  # (3,) rad
    fins: jax.Array  # (4,) per fin
    fin_command: jax.Array  # (3,)


def decode(action: jax.Array, s: State, key: jax.Array) -> Command:
    prm = s.params
    a = jnp.clip(action + p_(prm, "actuator_noise") * jax.random.normal(key, action.shape), -1.0, 1.0)
    low = p_(prm, "min_throttle")
    rng = jnp.deg2rad(p_(prm, "gimbal_range"))
    fin_command = a[7:10]
    return Command(
        rings=a[0:3],
        throttle=low + (1 - low) * (a[3] + 1) / 2,
        gimbal=jnp.array([a[4] * rng, a[5] * rng, a[6] * ROLL_GIMBAL_SHARE * rng]),
        fins=mix(fin_command),
        fin_command=fin_command,
    )


def engine_logic(s: State, cmd: Command, key: jax.Array, dt: float) -> State:
    """Rings are started (+0.3) and shut down (-0.3) as Super Heavy's are flown (catch.ts engineLogic)."""
    prm = s.params
    settled = s.specific_force[2] >= p_(prm, "ullage_min")
    lit, timer, left, throttle = s.lit, s.ignite_timer, s.ignitions_left, s.throttle
    for r in range(3):
        in_ring = ENGINE_RING == r
        running = jnp.sum(jnp.where(in_ring, lit, 0.0)) > 0
        starting = timer[r] > 0
        can_start = (
            RING_RELIGHT[r] & (cmd.rings[r] > 0.3) & ~running & ~starting & (left[r] > 0) & (s.propellant > 0) & (s.contact == 0)
        )
        left = left.at[r].add(-can_start.astype(prm.dtype))
        tr = jnp.where(can_start & settled, p_(prm, "ignition_delay"), timer[r])
        light = (tr > 0) & (tr - dt <= 1e-4)
        timer = timer.at[r].set(jnp.where(light, 0.0, jnp.maximum(tr - dt, 0.0)))
        throttle = jnp.where(light & (jnp.sum(lit) == 0), p_(prm, "min_throttle"), throttle)
        lit = jnp.where(light & in_ring & (s.dead == 0), 1.0, lit)
        lit = jnp.where(running & (cmd.rings[r] < -0.3) & in_ring, 0.0, lit)
    # One engine may quit while burning.
    burning = jnp.sum(lit)
    due = (s.engine_out_at >= 0) & (s.t >= s.engine_out_at) & (burning > 0)
    k = jnp.minimum(jnp.floor(jax.random.uniform(key) * burning), burning - 1)
    chosen = (lit > 0) & (jnp.cumsum(lit) - 1 == k) & due
    lit = jnp.where(chosen, 0.0, lit)
    dead = jnp.where(chosen, 1.0, s.dead)
    out_at = jnp.where(due, -1.0, s.engine_out_at)
    lit = jnp.where((s.propellant <= 0) | (s.contact > 0), 0.0, lit)
    return s._replace(lit=lit, dead=dead, ignite_timer=timer, ignitions_left=left, throttle=throttle, engine_out_at=out_at)


def tower_logic(s: State, action: jax.Array, key: jax.Array, dt: float) -> State:
    """The tower moves as its pilot commands, within its limits (catch.ts towerLogic)."""
    prm = s.params
    a = jnp.clip(action + p_(prm, "tower_actuator_noise") * jax.random.normal(key, (3,)), -1.0, 1.0)
    carriage = jnp.clip(s.carriage + a[0] * p_(prm, "carriage_speed") * dt, CARRIAGE_RANGE[0], CARRIAGE_RANGE[1])
    rate = (carriage - s.carriage) / dt
    up = quat_to_mat(s.quat)[:, 2]
    opens = []
    for k in range(2):
        wanted = jnp.where(s.go > 0, -a[k + 1], 1.0)
        swing = dt / p_(prm, "arm_close_time")
        o = jnp.clip(s.arm_open[k] + wanted * swing, MIN_OPEN, 1.0)
        # Stops at the skin closing; gives way as fast as it swings to a booster drifting against it (catch.ts).
        clear = body_stall(s.pos, up, k, carriage, jnp.ones(()))
        opens.append(jnp.maximum(o, jnp.minimum(clear, s.arm_open[k] + swing)))
    arm_open = jnp.array(opens)
    return s._replace(carriage=carriage, carriage_rate=rate, arm_open=arm_open, arm_rate=(arm_open - s.arm_open) / dt)


# ---------------------------------------------------------------- one physics step


def physics_step(s: State, cmd: Command, key: jax.Array) -> State:
    """One 10 ms integration step (catch.ts physicsStep)."""
    prm = s.params
    dt = PHYSICS_DT
    dry = p_(prm, "dry_mass")
    mass = dry + s.propellant
    h = com_height_of(s)
    I = inertia(dry, s.propellant)
    rot = quat_to_mat(s.quat)
    g = p_(prm, "gravity")
    cx, cy = s.com_xy

    throttle = s.throttle + (cmd.throttle - s.throttle) * (1 - jnp.exp(-dt / p_(prm, "throttle_lag")))
    max_step = jnp.deg2rad(p_(prm, "gimbal_rate")) * dt
    gimbal = s.gimbal + jnp.clip(cmd.gimbal - s.gimbal, -max_step, max_step)
    fins = s.fins + (cmd.fins - s.fins) * (1 - jnp.exp(-dt * p_(prm, "fin_rate")))

    force = jnp.array([0.0, 0.0, -mass * g])
    torque = jnp.zeros(3)

    # Each burning engine pushes from its place in the base along its own direction.
    noise = 1 + p_(prm, "thrust_noise") * jax.random.normal(key)
    per_engine = (s.propellant > 0).astype(prm.dtype) * noise * engine_thrust(throttle, ambient_pressure(s.pos[2], prm), p_(prm, "max_thrust"))
    roll = jnp.tan(gimbal[2])
    gx = jnp.where(ENGINE_GIMBALLED > 0, jnp.tan(gimbal[0]) + roll * ENGINE_TANGENT[:, 0] + s.misalign[0], s.misalign[0])
    gy = jnp.where(ENGINE_GIMBALLED > 0, jnp.tan(gimbal[1]) + roll * ENGINE_TANGENT[:, 1] + s.misalign[1], s.misalign[1])
    d = jnp.stack([gx, gy, jnp.ones_like(gx)], axis=1)
    f = d * (per_engine / jnp.linalg.norm(d, axis=1))[:, None] * s.lit[:, None]
    arms = jnp.stack([ENGINE_POS[:, 0] - cx, ENGINE_POS[:, 1] - cy, jnp.full(ENGINE_COUNT, -h)], axis=1)
    force = force + rot @ f.sum(0)
    torque = torque + jnp.cross(arms, f).sum(0)
    burning = s.lit.sum()
    thrust = burning * per_engine
    burnt = jnp.minimum(burning * engine_flow(throttle, p_(prm, "max_thrust"), p_(prm, "isp")) * dt, s.propellant)

    v_air = rot.T @ (s.vel - booster_wind(s))
    air = air_density(s.pos[2], prm)
    sound = speed_of_sound(s.pos[2])
    drag, drag_torque = body_loads(v_air, s.omega, air, sound, thrust, h, s.com_xy, prm)
    force = force + rot @ drag
    torque = torque + drag_torque
    fin_force, fin_torque = fin_loads(v_air, s.omega, air, sound, fins, h, s.com_xy, prm)
    force = force + rot @ fin_force
    torque = torque + fin_torque

    # Propellant slosh in each tank: the first slosh mode of the puddle as it is now, as a damped spring-mass.
    settling = jnp.maximum(s.specific_force[2], 0.5)
    zeta = p_(prm, "slosh_damping")
    slosh_mass = jnp.zeros(())
    slosh = []
    for k, (m_tank, floor, depth) in enumerate(puddles(s.propellant)):
        share, w, height = slosh_mode(floor, depth, settling)
        m = share * m_tank
        o = 4 * k
        sp, sv = s.slosh[o : o + 2], s.slosh[o + 2 : o + 4]
        acc = -(w * w) * sp - 2 * zeta * w * sv - s.specific_force[:2]
        vel = sv + acc * dt
        pos = jnp.clip(sp + vel * dt, -0.9 * RADIUS, 0.9 * RADIUS)
        sf = jnp.array([m * (w * w * pos[0] + 2 * zeta * w * vel[0]), m * (w * w * pos[1] + 2 * zeta * w * vel[1]), 0.0])
        force = force + rot @ sf
        torque = torque + jnp.cross(jnp.array([-cx, -cy, height - h]), sf)
        slosh += [pos, vel]
        slosh_mass = slosh_mass + m

    pushed = rot.T @ (force + jnp.array([0.0, 0.0, mass * g]))
    specific = pushed / jnp.array([mass - slosh_mass, mass - slosh_mass, mass])
    acc = jnp.array([0.0, 0.0, -g]) + rot @ specific
    vel = s.vel + acc * dt
    pos = s.pos + vel * dt
    # The torques, then the gyroscopic coupling exactly: the pitch and yaw rates turn about the axis (catch.ts).
    w = s.omega + torque / I * dt
    turn = (I[2] - I[0]) / I[0] * s.omega[2] * dt
    c, sn = jnp.cos(turn), jnp.sin(turn)
    omega = jnp.array([c * w[0] - sn * w[1], sn * w[0] + c * w[1], w[2]])
    quat = s.quat + 0.5 * quat_mul(s.quat, jnp.concatenate([jnp.zeros(1), omega])) * dt
    quat = quat / jnp.linalg.norm(quat)
    return s._replace(
        t=jnp.round((s.t + dt) / dt) * dt,
        pos=pos,
        vel=vel,
        quat=quat,
        omega=omega,
        propellant=s.propellant - burnt,
        throttle=throttle,
        gimbal=gimbal,
        fins=fins,
        fin_command=cmd.fin_command,
        specific_force=specific,
        slosh=jnp.concatenate(slosh),
        propellant_used=s.propellant_used + burnt,
    )

"""The landing task on top of the physics: resets, observations, rewards and endings.

Action (10 numbers in -1..1):
    0 engine on/off, 1 throttle, 2-3 engine gimbal, 4-5 grid fins, 6-8 cold gas thrusters, 9 deploy the legs.
"""

from typing import NamedTuple

import jax
import jax.numpy as jnp

from rocket import physics
from rocket.params import COUNT, INDEX, INTEGERS, PARAMS
from rocket.physics import (
    CONTROL_DT,
    FOOT_DROP,
    LATENCY_SLOTS,
    MAX_TIME,
    SUBSTEPS,
    State,
    p_,
)

ACTION_SIZE = 10
# What the flight computer measures at one moment (`sense`)...
FRAME_SIZE = 45
# ...and what the pilot sees: the latest frame and those 0.25, 0.5 and 1 s before it, each as late as the sensors
# deliver it. A short memory, as a real flight computer's estimator has, from which trends show: drift in the wind,
# the deck's swing, a sensor's bias.
HISTORY = (0, 5, 10, 20)  # control steps back
OBS_SIZE = FRAME_SIZE * len(HISTORY)
BUFFER_SLOTS = LATENCY_SLOTS + max(HISTORY)

# Spinning faster than this (rad/s, about 570 deg/s) a real stage breaks up: the attempt is lost.
MAX_SPIN = 10.0

# The feet in order around the stage (anticlockwise seen from above): physics.FEET's indices.
FOOT_RING = (0, 2, 1, 3)

# How an episode ended. 0 means it is still flying.
FLYING, LANDED, CRASHED, TIPPED, SPLASHED, LOST, TIMEOUT = range(7)
OUTCOMES = ("flying", "landed", "crashed", "tipped", "splashed", "lost", "timeout")


class Env(NamedTuple):
    """One environment: physics state plus what the flight computer has seen."""

    world: State
    obs_buffer: (
        jax.Array
    )  # (BUFFER_SLOTS, FRAME_SIZE) frames as measured: a ring, step n's frame in slot n mod BUFFER_SLOTS
    potential: jax.Array
    outcome: jax.Array  # one of the outcome codes
    steps: jax.Array
    probe: jax.Array  # the curriculum group this attempt probes a notch above its level, -1 for practice


class Step(NamedTuple):
    env: Env
    obs: jax.Array
    reward: jax.Array
    done: jax.Array
    outcome: jax.Array  # outcome of the episode that just ended (0 if none ended)
    landed_ok: jax.Array  # 1 on a successful landing
    info: jax.Array  # (4,) miss distance, impact speed, fuel left fraction, episode seconds
    probe: jax.Array  # the curriculum group the attempt that just ended probed, -1 for practice


# ---------------------------------------------------------------- curriculum
#
# The world's parameters fall into six groups, each with its own difficulty dial: how the attempt starts (height,
# speed, offset, tilt, spin), the weather (air, wind, gusts, microbursts, rain), the sea (waves, swell, the ship's
# motion, the deck), the booster (masses, centre of mass, slosh, drag, legs), the engine and controls (thrust,
# throttle, gimbal, ignition, grid fins, cold gas) and the sensors (noise, latency, dropouts, bias).
# Most attempts practise: every group drawn at or below the level the pilot has mastered. A probe raises exactly one
# group a notch above its level and keeps the others where they are, so what it learns about that group is not
# lost among others changing too; each dial moves only on its own probes' results (ppo.py).

CURRICULUM = ("start", "weather", "sea", "booster", "engine", "sensors")
_CURRICULUM_OF = {
    "start": "start",
    "planet": "weather",
    "wind": "weather",
    "weather": "weather",
    "sea": "sea",
    "booster": "booster",
    "engine": "engine",
    "controls": "engine",
    "sensors": "sensors",
}
GROUP = jnp.array([CURRICULUM.index(_CURRICULUM_OF[p.group]) for p in PARAMS], jnp.int32)  # each parameter's group
PROBE_SHARE = 0.5  # of the attempts that are not previews or whole-range draws
# Variety in both curricula: a share of attempts with every group a notch (0.25) ahead of its level, and a share drawn
# from the whole training range, so the hardest worlds and the full real profile are never out of sight. Without
# them a pilot practising one group's notch at a time never met a long divert from 2 km and landed none of the real
# scenarios, while landing three quarters of half-difficulty worlds.
PREVIEW_SHARE = 0.15
WHOLE_RANGE_SHARE = 0.10
PROBE_AHEAD = 0.25  # how far above its level a probed group is drawn


# A real landing burn starts where the booster can still stop and still reach the ship, so a drawn start keeps
# its speed and offset within what its altitude allows. Braking: about 15 m/s² net from one engine (a heavy,
# low-thrust booster manages ~13, drag adds some), 1.5 s to light and spool up, the last 100 m for the final
# approach. Aim: the ship within about 17° of straight below (offset ≤ 0.3 × altitude): the benchmark's realistic
# missions start up to 400 m out from 1.5 km, and with 0.15 a third of them lay outside anything trained.
BRAKE_ACCEL = 15.0
BRAKE_REACTION = 1.5
BRAKE_FLARE = 100.0
AIM_SLOPE = 0.3


def feasible_start(params: jax.Array) -> jax.Array:
    """Cap the start speed and offset at what the start altitude leaves room to brake and steer."""
    altitude = params[INDEX["start_altitude"]]
    a, t = BRAKE_ACCEL, BRAKE_REACTION
    room = jnp.maximum(altitude - BRAKE_FLARE, 0.0)
    top_speed = -a * t + jnp.sqrt((a * t) ** 2 + 2 * a * room)  # v·t + v²/2a = room
    speed = jnp.minimum(params[INDEX["start_speed"]], top_speed)
    offset = jnp.minimum(params[INDEX["start_offset"]], AIM_SLOPE * altitude)
    return params.at[INDEX["start_speed"]].set(speed).at[INDEX["start_offset"]].set(offset)


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array) -> jax.Array:
    """Draw one parameter vector: easy + difficulty * (U(lo, hi) - easy), with one difficulty for every parameter
    or one per curriculum group (CURRICULUM), its start kept feasible (feasible_start)."""
    easy, lo, hi = table[:, 0], table[:, 1], table[:, 2]
    u = lo + (hi - lo) * jax.random.uniform(key, (COUNT,))
    level = difficulty[GROUP] if jnp.ndim(difficulty) == 1 else difficulty
    value = easy + level * (u - easy)
    for name in INTEGERS:
        value = value.at[INDEX[name]].set(jnp.round(value[INDEX[name]]))
    return feasible_start(value)


def reset(key: jax.Array, params: jax.Array) -> tuple[Env, jax.Array]:
    """Start a landing attempt with the given parameter vector."""
    ks = jax.random.split(key, 13)
    prm = params
    angle = jax.random.uniform(ks[0], (), minval=0, maxval=2 * jnp.pi)
    offset = p_(prm, "start_offset")
    altitude = p_(prm, "start_altitude")
    dry, fuel = p_(prm, "dry_mass"), p_(prm, "fuel_mass")
    h = (dry * p_(prm, "com_height") + fuel * physics.PROPELLANT_HEIGHT) / (dry + fuel)
    pos = jnp.array(
        [
            offset * jnp.cos(angle),
            offset * jnp.sin(angle),
            physics.DECK_HEIGHT + altitude + h + FOOT_DROP,
        ]
    )
    # Lateral velocity points loosely back towards the ship, as after a boostback burn.
    heading = angle + jnp.pi + jax.random.normal(ks[1]) * 0.8
    lateral = p_(prm, "start_lateral_speed")
    vel = jnp.array(
        [
            lateral * jnp.cos(heading),
            lateral * jnp.sin(heading),
            -p_(prm, "start_speed"),
        ]
    )
    tilt_axis = jnp.concatenate([jax.random.normal(ks[2], (2,)), jnp.zeros(1)])
    quat = physics.axis_angle(tilt_axis, jnp.deg2rad(p_(prm, "start_tilt")))
    spin_dir = jax.random.normal(ks[3], (3,))
    omega = jnp.deg2rad(p_(prm, "start_spin")) * spin_dir / (jnp.linalg.norm(spin_dir) + 1e-9)

    micro_on = (jax.random.uniform(ks[4]) < p_(prm, "microburst_chance")).astype(prm.dtype)
    micro = jnp.array(
        [
            micro_on,
            jax.random.uniform(ks[5], minval=3.0, maxval=25.0),
            jax.random.uniform(ks[6]) * 6.283,
        ]
    )
    mis_angle = jax.random.uniform(ks[7]) * 6.283
    mis = jnp.deg2rad(p_(prm, "thrust_misalignment")) * jnp.array([jnp.cos(mis_angle), jnp.sin(mis_angle)])
    com_angle = jax.random.uniform(ks[8]) * 6.283
    com = p_(prm, "com_offset") * jnp.array([jnp.cos(com_angle), jnp.sin(com_angle)])
    gusts = jax.random.normal(ks[9], (6,))
    # This flight's sensor biases: rate gyros, then accelerometers.
    bias = jax.random.normal(ks[12], (6,)) * jnp.concatenate(
        [jnp.full(3, jnp.deg2rad(p_(prm, "gyro_bias"))), jnp.full(3, p_(prm, "accel_bias"))]
    )
    return place(
        prm,
        pos=pos,
        vel=vel,
        quat=quat,
        omega=omega,
        phases=jax.random.uniform(ks[10], (6,)) * 6.283,
        drift_dir=jax.random.uniform(ks[11]) * 6.283,
        gust=gusts[:2] * p_(prm, "gust_strength"),
        turb=gusts[2:5] * p_(prm, "turbulence"),
        updraft=gusts[5] * p_(prm, "updraft"),
        micro=micro,
        misalign=mis,
        com_xy=com,
        bias=bias,
        key=key,
    )


def place(
    params: jax.Array,
    pos: jax.Array,
    vel: jax.Array,
    quat: jax.Array,
    omega: jax.Array | None = None,
    *,
    fuel: jax.Array | float | None = None,
    phases: jax.Array | None = None,
    drift_dir: jax.Array | float = 0.0,
    gust: jax.Array | None = None,
    turb: jax.Array | None = None,
    updraft: jax.Array | float = 0.0,
    micro: jax.Array | None = None,
    misalign: jax.Array | None = None,
    com_xy: jax.Array | None = None,
    legs: jax.Array | float = 0.0,
    bias: jax.Array | None = None,
    key: jax.Array | None = None,
) -> tuple[Env, jax.Array]:
    """Start an attempt from an exact state: what `reset` draws at random is given here, and anything
    left out is calm (no gusts, no microburst, no misalignment, no sensor bias, the ship's phases at zero; a
    full propellant load, legs stowed). With the noise parameters at zero the attempt is fully determined, which is what
    the tests use. A port of DroneshipSimulator.place in the viewer."""
    prm = params
    world = State(
        t=jnp.zeros(()),
        pos=jnp.asarray(pos, prm.dtype),
        vel=jnp.asarray(vel, prm.dtype),
        quat=jnp.asarray(quat, prm.dtype),
        omega=jnp.zeros(3, prm.dtype) if omega is None else jnp.asarray(omega, prm.dtype),
        fuel=p_(prm, "fuel_mass") if fuel is None else jnp.asarray(fuel, prm.dtype),
        rcs_gas=p_(prm, "rcs_gas"),
        throttle=jnp.zeros(()),
        engine_on=jnp.zeros(()),
        ignite_timer=jnp.zeros(()),
        ignitions_left=p_(prm, "max_ignitions"),
        gimbal=jnp.zeros(2),
        fins=jnp.zeros(2),
        gust=jnp.zeros(2) if gust is None else gust,
        turb=jnp.zeros(3) if turb is None else turb,
        updraft=jnp.asarray(updraft, prm.dtype),
        phases=jnp.zeros(6, prm.dtype) if phases is None else jnp.asarray(phases, prm.dtype),
        drift_dir=jnp.asarray(drift_dir, prm.dtype),
        misalign=jnp.zeros(2) if misalign is None else misalign,
        com_xy=jnp.zeros(2) if com_xy is None else com_xy,
        micro=jnp.zeros(3) if micro is None else micro,
        gps_out=jnp.zeros(()),
        gps_hold=jnp.zeros(3),
        specific_force=jnp.zeros(3),
        contacts=jnp.zeros(()),
        touched=jnp.zeros(()),
        impact=jnp.zeros(()),
        side_impact=jnp.zeros(()),
        touch_tilt=jnp.zeros(()),
        settle=jnp.zeros(()),
        fuel_used=jnp.zeros(()),
        slosh=jnp.zeros(4),
        ship=jnp.zeros(6),
        legs=jnp.asarray(legs, prm.dtype),
        legs_cmd=(jnp.asarray(legs, prm.dtype) > 0).astype(prm.dtype),
        legs_broken=jnp.zeros((), prm.dtype),
        bias=jnp.zeros(6, prm.dtype) if bias is None else jnp.asarray(bias, prm.dtype),
        params=prm,
    )
    world = world._replace(ship=physics.ship_at_rest(world.t, world))
    deck = physics.deck_at(world.t, world)
    world = world._replace(gps_hold=world.pos - deck.centre)
    frame = sense(world, jax.random.PRNGKey(0) if key is None else key)
    buffer = jnp.zeros((BUFFER_SLOTS, FRAME_SIZE), frame.dtype).at[0].set(frame)
    obs = observe(buffer, jnp.zeros((), jnp.int32), jnp.zeros((), jnp.int32))
    env = Env(
        world=world,
        obs_buffer=buffer,
        potential=potential(world),
        outcome=jnp.zeros((), jnp.int32),
        steps=jnp.zeros((), jnp.int32),
        probe=jnp.full((), -1, jnp.int32),
    )
    return env, obs


# ---------------------------------------------------------------- sensing


def observe(buffer: jax.Array, steps: jax.Array, delay: jax.Array) -> jax.Array:
    """What the pilot sees after `steps` steps of an attempt: the frames HISTORY steps apart, each `delay` steps late,
    and the attempt's first frame for any moment before it began. The buffer is a ring (step n's frame in slot
    n mod BUFFER_SLOTS), so a step writes one frame instead of shifting them all."""
    ages = jnp.minimum(delay + jnp.array(HISTORY), steps)
    return buffer[(steps - ages) % BUFFER_SLOTS].reshape(-1)


def sense(s: State, key: jax.Array) -> jax.Array:
    """What the flight computer measures, with noise, before latency."""
    prm = s.params
    k1, k2, k3 = jax.random.split(key, 3)
    rain = p_(prm, "rain")
    deck = physics.deck_at(s.t, s)
    rot = physics.quat_to_mat(s.quat)

    rel = jnp.where(s.gps_out > 0, s.gps_hold, s.pos - deck.centre)
    rel = rel + p_(prm, "gps_noise") * (1 + 2 * rain) * jax.random.normal(k1, (3,))
    vrel = s.vel - deck.velocity + p_(prm, "velocity_noise") * (1 + rain) * jax.random.normal(k2, (3,))
    att = jnp.deg2rad(p_(prm, "attitude_noise")) * jax.random.normal(k3, (6,))
    mass = p_(prm, "dry_mass") + s.fuel
    g = p_(prm, "gravity")
    return jnp.concatenate(
        [
            jnp.clip(rel / jnp.array([300.0, 300.0, 1000.0]), -5, 5),
            jnp.clip(rel / 20.0, -3, 3),
            vrel / jnp.array([50.0, 50.0, 150.0]),
            jnp.clip(vrel / 5.0, -3, 3),
            rot[:, 2] + att[:3],
            rot[:, 0] + att[3:],
            (s.omega + s.bias[:3]) * 2.0,
            (s.specific_force + s.bias[3:]) / 20.0,
            jnp.array(
                [
                    s.fuel / 7000.0,
                    s.rcs_gas / 60.0,
                    s.throttle,
                    s.engine_on,
                    (s.ignite_timer > 0).astype(prm.dtype),
                    jnp.minimum(s.ignitions_left, 3.0) / 3.0,
                ]
            ),
            s.gimbal / 0.1,
            s.fins,
            jnp.array(
                [
                    deck.roll * 10,
                    deck.pitch * 10,
                    deck.velocity[2] / 2.0,
                    s.contacts / 4.0,
                    s.t / MAX_TIME,
                    p_(prm, "min_throttle"),
                    p_(prm, "max_thrust") / (mass * g) / 3.0,
                    g / 10.0,
                    physics.legs_seen(s),
                    # The ship reports how its deck is turning: roll and pitch rates.
                    deck.angular[0] * 10,
                    deck.angular[1] * 10,
                ]
            ),
        ]
    )


# ---------------------------------------------------------------- reward
#
# Only how an attempt ends counts (`ending`), and every step costs nothing: with any cost per step or per kilogram,
# a pilot that judges a landing unlikely learns to give up early, since a short failure then scores better than a
# long attempt that nearly made it. Propellant still matters, through what the landing earns for what is left.
# On top of the ending, potential-based shaping guides the pilot every step without changing which behaviour is
# best: each step adds potential(next) - potential(now), with the potential of a finished attempt taken as 0, so
# over a whole attempt the shaping sums to -potential(start) whatever the pilot does. Nothing is discounted within
# an attempt (GAMMA = 1; attempts end within MAX_TIME, and the pilot sees the clock), so an ending is worth the same
# whenever it comes: neither waiting out the clock nor giving up early can pay.

# PPO's default discount (a test keeps the two equal): the shaping above is exact for it.
GAMMA = 1.0

LANDING_REWARD = 20.0  # a landing, before the extras for precision, softness and propellant left (up to +10)
FAILURE_REWARD = -10.0  # any failed ending, up to FAILURE_CREDIT better the closer and slower it ended
FAILURE_CREDIT = 6.0
WORST_REWARD = -12.0  # losing control, or hovering until the clock runs out: never better than trying to land

# How fast the booster may still be closing on the deck sideways, m/s, at a given distance: as if braking at
# DIVERT_ACCEL, so it heads for the ship briskly when far out and arrives with nothing left.
DIVERT_ACCEL = 2.5
DIVERT_MAX = 50.0


def potential(s: State) -> jax.Array:
    """How good the current situation looks, roughly -10 (far off, wrong speeds, leaning, spinning) to +2 (on
    the deck on all four legs). Only its changes are rewarded (see above).

    The vertical target follows a constant-deceleration profile, so falling fast high up is fine and the shaping
    asks for a late, hard landing burn; the sideways target closes on the ship at what the booster can brake from.
    Leaning is cheap high up, where diverting needs it, and costly near the deck, where it must stand upright.
    """
    deck = physics.deck_at(s.t, s)
    rel = s.pos - deck.centre
    vrel = s.vel - deck.velocity
    height = jnp.maximum(rel[2] - physics.com_height_of(s) - FOOT_DROP, 0.0)
    dist = jnp.linalg.norm(rel[:2])
    toward = -rel[:2] / jnp.maximum(dist, 1e-3)
    v_target_z = -jnp.minimum(jnp.sqrt(2 * 6.0 * height) + 1.0, 250.0)
    v_target_h = toward * jnp.minimum(jnp.sqrt(2 * DIVERT_ACCEL * dist), DIVERT_MAX)
    v_err = jnp.linalg.norm(vrel[:2] - v_target_h) / 20.0 + jnp.abs(vrel[2] - v_target_z) / 30.0
    tilt_weight = 0.25 + 3.75 * jnp.exp(-height / 80.0)
    tilt = physics.tilt_of(s.quat)
    legs_down = s.contacts / 4.0
    cost = (
        jnp.minimum(dist, 500.0) / 50.0
        + jnp.minimum(v_err, 6.0)
        + tilt_weight * jnp.minimum(tilt, 1.2) / 0.6
        + jnp.minimum(jnp.linalg.norm(s.omega), 2.0) * 0.5
        + jnp.sqrt(jnp.minimum(height, 6000.0)) / 25.0
    )
    return -cost + 2.0 * legs_down


def ending(outcome: jax.Array, miss: jax.Array, speed: jax.Array, impact: jax.Array, fuel_left: jax.Array) -> jax.Array:
    """What an ending is worth. miss: horizontal distance from the deck centre, m; speed: how fast it was going
    relative to the deck when it ended, m/s; impact: the hardest touchdown, m/s; fuel_left: share of the load.

    Every landing beats every failure by a wide margin (at least +20 against at most -4). Among failures, the
    nearer and slower the better, so an attempt that nearly made it teaches more than one that never came close;
    losing control or running out the clock is worst of all.
    """
    landed = (
        LANDING_REWARD + 5.0 * jnp.exp(-miss / 5.0) + 3.0 * jnp.exp(-impact / 1.5) + 2.0 * jnp.clip(fuel_left, 0, 1)
    )
    close = jnp.exp(-miss / 50.0) * jnp.exp(-speed / 15.0)
    failed = FAILURE_REWARD + FAILURE_CREDIT * close
    value = jnp.where(outcome == LANDED, landed, failed)
    value = jnp.where((outcome == LOST) | (outcome == TIMEOUT), WORST_REWARD, value)
    return jnp.where(outcome == FLYING, 0.0, value)


def judge(s: State) -> tuple[jax.Array, jax.Array]:
    """(outcome, settle seconds) after a control step."""
    prm = s.params
    deck = physics.deck_at(s.t, s)
    rel = s.pos - deck.centre
    rot = physics.quat_to_mat(s.quat)
    up = rot[:, 2]
    tilt = jnp.arccos(jnp.clip(up[2], -1.0, 1.0))
    # Resting means still relative to the deck where the booster stands: on a rolling deck the deck under its centre
    # of mass moves with the roll too, and the booster turns with the deck.
    vrel = s.vel - (deck.velocity + jnp.cross(deck.angular, rel))
    omega_rel = rot @ s.omega - deck.angular
    resting = (s.contacts >= 3) & (jnp.linalg.norm(vrel) < 0.5) & (jnp.linalg.norm(omega_rel) < 0.1)
    resting = resting & (s.engine_on == 0) & (s.ignite_timer == 0)
    settle = jnp.where(resting, s.settle + CONTROL_DT, 0.0)
    # Tipping over: seen square to the deck, the centre of mass has passed beyond the line between two neighbouring
    # feet, so gravity can only take the stage further over.
    cx, cy = s.com_xy
    h = physics.com_height_of(s)
    feet_b = jnp.stack([physics.FEET[:, 0] - cx, physics.FEET[:, 1] - cy, jnp.full(4, -h - FOOT_DROP)], axis=1)
    feet = ((s.pos + feet_b @ rot.T) - deck.centre) @ deck.rotation  # deck frame
    centre = rel @ deck.rotation
    ring = feet[jnp.array(FOOT_RING)][:, :2]
    edge = jnp.roll(ring, -1, axis=0) - ring
    to_com = centre[:2] - ring
    beyond = jnp.any(edge[:, 0] * to_com[:, 1] - edge[:, 1] * to_com[:, 0] < 0)

    bottom = s.pos + rot @ jnp.array([0.0, 0.0, -physics.com_height_of(s)])
    local = deck.rotation.T @ (bottom - deck.centre)
    over_deck = (jnp.abs(local[0]) < deck.half_length + 5) & (jnp.abs(local[1]) < deck.half_width + 5)

    outcome = jnp.zeros((), jnp.int32)
    outcome = jnp.where(s.t >= MAX_TIME - 1e-3, TIMEOUT, outcome)
    outcome = jnp.where(
        (jnp.linalg.norm(rel[:2]) > 2500) | (rel[2] > 6000) | (tilt > 1.2) | (jnp.linalg.norm(s.omega) > MAX_SPIN),
        LOST,
        outcome,
    )
    sea = physics.sea_level(bottom[0], bottom[1], s.t, s)
    outcome = jnp.where((bottom[2] < sea + 0.3) & ~over_deck, SPLASHED, outcome)
    outcome = jnp.where((s.touched > 0) & beyond, TIPPED, outcome)
    # The legs give way: touching down too fast, sliding sideways, or leaning against the deck.
    broke = (
        (s.impact > p_(prm, "leg_crush_speed"))
        | (s.side_impact > p_(prm, "leg_side_speed"))
        | (s.touch_tilt > jnp.deg2rad(p_(prm, "leg_touch_tilt")))
    )
    outcome = jnp.where(broke, CRASHED, outcome)
    outcome = jnp.where((local[2] < 0.5) & over_deck & (s.contacts == 0), CRASHED, outcome)
    outcome = jnp.where(settle >= 1.5, LANDED, outcome)
    # A state the numbers can no longer describe ends the attempt as lost, whatever else it looked like.
    broken = ~jnp.all(jnp.isfinite(jnp.concatenate([s.pos, s.vel, s.quat, s.omega])))
    outcome = jnp.where(broken, LOST, outcome)
    return outcome, settle


# ---------------------------------------------------------------- stepping


def step(env: Env, action: jax.Array, key: jax.Array) -> tuple[Env, jax.Array, jax.Array, jax.Array]:
    """One control step (50 ms) of a single environment. Returns (env, obs, reward, info)."""
    k_cmd, k_weather, k_phys, k_sense, k_gps = jax.random.split(key, 5)
    s = env.world._replace(fuel_used=jnp.zeros(()))
    prm = s.params
    cmd = physics.decode(action, s, k_cmd)
    s = physics.engine_logic(s, action, CONTROL_DT)
    s = physics.leg_logic(s, action, CONTROL_DT)
    s = physics.advance_weather(s, k_weather, CONTROL_DT)

    def sub(state, k):
        return physics.physics_step(state, cmd, k), None

    s, _ = jax.lax.scan(sub, s, jax.random.split(k_phys, SUBSTEPS), unroll=SUBSTEPS)

    # GPS dropouts start at the given rate and last about two seconds.
    ku, kd = jax.random.split(k_gps)
    lose = jax.random.uniform(ku) < p_(prm, "gps_dropout") * CONTROL_DT
    regain = jax.random.uniform(kd) < 0.5 * CONTROL_DT
    gps_out = jnp.where(s.gps_out > 0, jnp.where(regain, 0.0, 1.0), lose.astype(prm.dtype))
    deck = physics.deck_at(s.t, s)
    gps_hold = jnp.where(gps_out > 0, s.gps_hold, s.pos - deck.centre)
    s = s._replace(gps_out=gps_out, gps_hold=gps_hold)

    outcome, settle = judge(s)
    s = s._replace(settle=settle)

    new_potential = potential(s)
    finished = outcome != FLYING
    # Shaping: a finished attempt's potential is 0, so the shaping of a whole attempt is -potential(start).
    reward = GAMMA * jnp.where(finished, 0.0, new_potential) - env.potential
    miss = jnp.linalg.norm((s.pos - deck.centre)[:2])
    fuel_left = s.fuel / jnp.maximum(p_(prm, "fuel_mass"), 1.0)
    speed = jnp.maximum(s.impact, jnp.linalg.norm(s.vel - deck.velocity))
    reward = reward + ending(outcome, miss, speed, s.impact, fuel_left)

    # Nothing non-finite may leave an environment: one bad value would poison the observation normaliser and,
    # through it, every weight of the network.
    reward = jnp.where(jnp.isfinite(reward), reward, -5.0)
    obs_now = sense(s, k_sense)
    obs_now = jnp.where(jnp.isfinite(obs_now), obs_now, 0.0)
    steps = env.steps + 1
    buffer = env.obs_buffer.at[steps % BUFFER_SLOTS].set(obs_now)
    delay = jnp.clip(jnp.round(p_(prm, "sensor_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    obs = observe(buffer, steps, delay)
    info = jnp.nan_to_num(jnp.array([miss, s.impact, fuel_left, s.t]), nan=0.0, posinf=0.0, neginf=0.0)
    new_env = Env(
        world=s,
        obs_buffer=buffer,
        potential=new_potential,
        outcome=outcome,
        steps=steps,
        probe=env.probe,
    )
    return new_env, obs, reward, info


def curriculum_levels(
    key: jax.Array, levels: jax.Array, dials: jax.Array | float = 1.0
) -> tuple[jax.Array, jax.Array]:
    """A new attempt's difficulty per group from the dials' levels: (difficulties, probed group or -1).

    With `dials` (a dial per group): practice draws each group anywhere up to its level, more often near it; a probe
    raises one group, picked at random, PROBE_AHEAD above its level. Without (one dial for the whole world, all
    levels equal): every group at one difficulty, spread up to the level. Either way PREVIEW_SHARE of attempts have
    every group a notch (0.25) ahead and WHOLE_RANGE_SHARE draw from the whole training range. Every world is drawn
    from the training ranges: no hand-picked presets."""
    k_probe, k_which, k_spread, k_mix, k_one = jax.random.split(key, 5)
    groups = levels.shape[0]
    # A dial per group.
    spread = levels * jnp.sqrt(jax.random.uniform(k_spread, levels.shape))
    probing = jax.random.uniform(k_probe) < PROBE_SHARE
    probed = jnp.where(probing, jax.random.randint(k_which, (), 0, groups), -1)
    ahead = jnp.minimum(levels + PROBE_AHEAD, 1.0)
    per_group = jnp.where(jnp.arange(groups) == probed, ahead, spread)
    # One dial for the whole world.
    level = levels.mean()
    one = jnp.full(groups, level * jnp.sqrt(jax.random.uniform(k_one)))
    use_dials = jnp.asarray(dials) > 0.5
    chosen = jnp.where(use_dials, per_group, one)
    # Variety, in both: previews of every group a notch ahead, and whole-range draws.
    mix = jax.random.uniform(k_mix)
    whole = mix < WHOLE_RANGE_SHARE
    preview = ~whole & (mix < WHOLE_RANGE_SHARE + PREVIEW_SHARE)
    chosen = jnp.where(whole, 1.0, jnp.where(preview, jnp.minimum(levels + 0.25, 1.0), chosen))
    return chosen, jnp.where(use_dials & ~whole & ~preview, probed, -1)


class Focus(NamedTuple):
    """Practice on weak spots: with probability `share`, a new attempt has one of `factors` (parameter indices,
    picked at random) drawn from its hard range [lo, hi], instead of the curriculum's value."""

    factors: jax.Array  # (F,) parameter indices
    lo: jax.Array  # (F,)
    hi: jax.Array  # (F,)
    share: jax.Array  # ()


def make_focus(ranges: dict[str, list[float]], share: float) -> Focus:
    for name, (lo, hi) in ranges.items():
        if name not in INDEX:
            raise KeyError(f"Unknown environment parameter {name!r}")
        if lo > hi:
            raise ValueError(f"Focus range of {name!r} must be [lo, hi], got {[lo, hi]}")
    return Focus(
        factors=jnp.array([INDEX[n] for n in ranges], jnp.int32),
        lo=jnp.array([r[0] for r in ranges.values()], jnp.float32),
        hi=jnp.array([r[1] for r in ranges.values()], jnp.float32),
        share=jnp.float32(share),
    )


def focus_params(key: jax.Array, params: jax.Array, focus: Focus) -> jax.Array:
    k_on, k_pick, k_value = jax.random.split(key, 3)
    on = jax.random.uniform(k_on) < focus.share
    i = jax.random.randint(k_pick, (), 0, focus.factors.shape[0])
    value = focus.lo[i] + (focus.hi[i] - focus.lo[i]) * jax.random.uniform(k_value)
    return jnp.where(on, params.at[focus.factors[i]].set(value.astype(params.dtype)), params)


def step_autoreset(
    env: Env,
    action: jax.Array,
    key: jax.Array,
    table: jax.Array,
    levels: jax.Array,
    focus: Focus | None = None,
    dials: jax.Array | float = 1.0,
) -> Step:
    """Step, and start a fresh episode with newly drawn parameters when this one ended, its difficulty per
    curriculum group drawn from the dials' `levels` (curriculum_levels): practice or a probe of one group."""
    k_step, k_params, k_reset, k_level = jax.random.split(key, 4)
    env, obs, reward, info = step(env, action, k_step)
    done = env.outcome != FLYING
    difficulty, probed = curriculum_levels(k_level, levels, dials)
    params = sample_params(k_params, table, difficulty)
    if focus is not None:
        params = focus_params(jax.random.fold_in(k_params, 1), params, focus)
    fresh, fresh_obs = reset(k_reset, params)
    pick = lambda a, b: jnp.where(done, a, b)
    # A new attempt starts its ring with its first frame in slot 0: one frame written, not a whole fresh buffer.
    slot = jnp.where(done, 0, env.steps % BUFFER_SLOTS)
    frame = pick(fresh_obs[:FRAME_SIZE], env.obs_buffer[env.steps % BUFFER_SLOTS])
    out_env = Env(
        world=jax.tree.map(pick, fresh.world, env.world),
        obs_buffer=env.obs_buffer.at[slot].set(frame),
        potential=pick(fresh.potential, env.potential),
        outcome=pick(fresh.outcome, env.outcome),
        steps=pick(fresh.steps, env.steps),
        probe=pick(probed, env.probe),
    )
    out_obs = pick(fresh_obs, obs)
    return Step(
        env=out_env,
        obs=out_obs,
        reward=reward,
        done=done,
        outcome=env.outcome,
        landed_ok=(env.outcome == LANDED).astype(jnp.float32),
        info=info,
        probe=env.probe,
    )

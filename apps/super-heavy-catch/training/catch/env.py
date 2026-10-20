"""The catch task on top of the physics: resets, what both computers see, the scripted tower, rewards and endings.

A port of catch.ts (CatchSimulator) for everything but the reward, which only training needs.

Booster action (10 numbers in -1..1), BOOSTER_ACTIONS in catch.ts:
    0-2 start (+) or shut down (-) the centre, inner and outer engine rings, 3 throttle,
    4-6 gimbal pitch, yaw and roll of the 13 gimballed engines, 7-9 grid fins: push in x, push in y, roll.
Tower action (3 numbers in -1..1), TOWER_ACTIONS: 0 carriage up/down, 1-2 each arm closing (+) or opening (-).
"""

import math
from typing import NamedTuple

import jax
import jax.numpy as jnp
from hoverslam_rl.task import Task
from hoverslam_rl.task import sample_params as _sample

from catch import physics as ph
from catch.params import CURRICULUM, INDEX, INTEGERS, PACES, SLIDERS
from catch.physics import CONTROL_DT, LATENCY_SLOTS, MAX_TIME, SUBSTEPS, State, p_

ACTION_SIZE = 10
TOWER_ACTION_SIZE = 3
FRAME_SIZE = 54  # BOOSTER_OBSERVATION in catch.ts: one frame of what the booster's computer measures
TOWER_FRAME_SIZE = 35  # TOWER_OBSERVATION
# Both pilots see the latest frame and those 0.25, 0.5, 1, 2 and 3 s before it, each as late as their sensors deliver
# it: a memory from which trends show, longer than Falcon 9's as a catch turns on slower things (the arms closing, the
# booster's sway and drift by the tower, a gust building in its wake). catch.ts HISTORY.
HISTORY = (0, 5, 10, 20, 40, 60)  # control steps back
BUFFER_SLOTS = LATENCY_SLOTS + max(HISTORY)
OBS_SIZE = FRAME_SIZE * len(HISTORY)
TOWER_OBS_SIZE = TOWER_FRAME_SIZE * len(HISTORY)

# How an attempt ended (catch.ts Outcome). 0 means it is still flying.
FLYING, CAUGHT, SLID, CRUSHED, STRUCK, MOUNT, GROUND, GULF, SPLASHDOWN, LOST, TIMEOUT = range(11)
OUTCOMES = ("flying", "caught", "slid", "crushed", "struck", "mount", "ground", "gulf", "splashdown", "lost", "timeout")

# With the catch called off, the booster aims for an offshore point 600 m beyond the waterline (an estimate:
# SpaceX's offshore landing points are unpublished, RESEARCH.md §6, §10).
ABORT_XY = ((ph.SHORE_DISTANCE + 600) * math.cos(ph.SHORE_HEADING), (ph.SHORE_DISTANCE + 600) * math.sin(ph.SHORE_HEADING))


class Env(NamedTuple):
    """One environment: physics state plus what both computers have seen."""

    world: State
    # The frames as measured, kept in a ring: the frame of control step `tick` sits in row tick % BUFFER_SLOTS. Each
    # step writes one row (shifting the whole history every step made training 2-3x slower on the GPU).
    obs_buffer: jax.Array  # (BUFFER_SLOTS, FRAME_SIZE)
    tower_buffer: jax.Array  # (BUFFER_SLOTS, TOWER_FRAME_SIZE)
    potential: jax.Array
    outcome: jax.Array
    steps: jax.Array  # control steps since this attempt began
    tick: jax.Array  # control steps since the ring began, carried over from one attempt to the next


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array) -> jax.Array:
    return _sample(key, table, difficulty, tuple(INDEX[n] for n in INTEGERS))


# ---------------------------------------------------------------- starting an attempt


# Where the real return's landing burn begins (about 1 km up, RESEARCH.md §4) and where the curriculum's easiest
# attempts begin, just above the arms.
BURN_TOP = 1100.0
EASY_ALTITUDE = 200.0
DIVERT_TOP = 5000.0


def along_the_return(prm: jax.Array) -> tuple[jax.Array, jax.Array, jax.Array, jax.Array]:
    """(altitude, descent speed, offshore distance, sideways speed) of a start on the real return.

    The curriculum's start slider moves start_altitude from just above the arms up to 3-8 km; the rest of the start
    follows from where on the return that is, as on the real flights. Above the landing burn the booster falls at
    start_speed; inside it (below 1.1 km) it has already slowed, down to 20 m/s at 200 m. And the lower it starts, the
    more of the divert to the tower is behind it: the offshore distance and sideways speed still to cover shrink from
    all of start_offset and start_lateral_speed at 5 km to the easy column's 10 m and 1 m/s just above the arms.
    """
    altitude = p_(prm, "start_altitude")
    in_burn = jnp.clip((altitude - EASY_ALTITUDE) / (BURN_TOP - EASY_ALTITUDE), 0.0, 1.0)
    speed = 20.0 + (p_(prm, "start_speed") - 20.0) * in_burn
    to_go = jnp.clip((altitude - EASY_ALTITUDE) / (DIVERT_TOP - EASY_ALTITUDE), 0.0, 1.0)
    offset = jnp.maximum(to_go * p_(prm, "start_offset"), jnp.minimum(p_(prm, "start_offset"), 10.0))
    lateral = jnp.maximum(to_go * p_(prm, "start_lateral_speed"), jnp.minimum(p_(prm, "start_lateral_speed"), 1.0))
    return altitude, jnp.maximum(speed, 0.0), offset, lateral


def reset(key: jax.Array, params: jax.Array) -> tuple[Env, jax.Array]:
    """A new attempt with the given parameters, drawn as CatchSimulator.reset draws them."""
    ks = jax.random.split(key, 16)
    prm = params
    altitude, speed, offset, lateral = along_the_return(prm)
    bearing = jnp.deg2rad(p_(prm, "start_bearing")) + jax.random.normal(ks[0]) * 0.15
    offset = offset * (0.6 + 0.8 * jax.random.uniform(ks[1]))
    heading = bearing + jnp.pi + jax.random.normal(ks[2]) * 0.8  # coming back roughly towards the coast
    tilt_axis = jnp.concatenate([jax.random.normal(ks[3], (2,)), jnp.zeros(1)])
    tilt_axis = tilt_axis / (jnp.linalg.norm(tilt_axis) + 1e-9)
    tilt = jnp.deg2rad(p_(prm, "start_tilt"))
    sign = jnp.where(jax.random.uniform(ks[4]) < 0.5, -1.0, 1.0)
    roll = ph.PIN_HEADING + sign * jnp.deg2rad(p_(prm, "start_roll")) * jax.random.uniform(ks[5])
    spin_dir = jax.random.normal(ks[6], (3,))
    lean = jnp.concatenate([jnp.cos(tilt / 2)[None], jnp.sin(tilt / 2) * tilt_axis])
    yaw = jnp.array([jnp.cos(roll / 2), 0.0, 0.0, jnp.sin(roll / 2)])
    target = ph.catch_point(jnp.zeros(()))
    storm = p_(prm, "storm")
    gusts = jax.random.normal(ks[7], (6,))
    mis_angle = jax.random.uniform(ks[8]) * 6.283
    com_angle = jax.random.uniform(ks[9]) * 6.283
    micro_on = (jax.random.uniform(ks[10]) < p_(prm, "microburst_chance") * (1 + storm)).astype(prm.dtype)
    micro_k = jax.random.split(ks[11])
    micro = jnp.array([micro_on, 3 + jax.random.uniform(micro_k[0]) * 22, jax.random.uniform(micro_k[1]) * 6.283])
    out_k = jax.random.split(ks[13])
    engine_out_at = jnp.where(jax.random.uniform(out_k[0]) < p_(prm, "engine_out_chance"), jax.random.uniform(out_k[1]) * 40, -1.0)
    return place(
        prm,
        pos=jnp.array([target[0] + offset * jnp.cos(bearing), target[1] + offset * jnp.sin(bearing), altitude]),
        vel=jnp.array(
            [
                lateral * jnp.cos(heading),
                lateral * jnp.sin(heading),
                -speed,
            ]
        ),
        quat=ph.quat_mul(lean, yaw),
        omega=jnp.deg2rad(p_(prm, "start_spin")) * spin_dir / (jnp.linalg.norm(spin_dir) + 1e-9),
        gust=gusts[:2] * p_(prm, "gust_strength") * (1 + 2 * storm),
        turb=gusts[2:5] * p_(prm, "turbulence") * (1 + 2 * storm),
        updraft=gusts[5] * p_(prm, "updraft") * (1 + storm),
        micro=micro,
        misalign=jnp.deg2rad(p_(prm, "thrust_misalignment")) * jnp.array([jnp.cos(mis_angle), jnp.sin(mis_angle)]),
        com_xy=p_(prm, "com_offset") * jnp.array([jnp.cos(com_angle), jnp.sin(com_angle)]),
        dead=(jax.random.uniform(ks[12], (ph.ENGINE_COUNT,)) < p_(prm, "relight_failure")).astype(prm.dtype),
        engine_out_at=engine_out_at,
        go=jnp.where(jax.random.uniform(ks[14]) < p_(prm, "catch_abort_chance"), 0.0, 1.0),
        bias=jax.random.normal(ks[15], (6,))
        * jnp.concatenate([jnp.full(3, jnp.deg2rad(p_(prm, "gyro_bias"))), jnp.full(3, p_(prm, "accel_bias"))]),
        key=key,
    )


def place(
    params: jax.Array,
    pos,
    vel,
    quat,
    omega=None,
    *,
    propellant=None,
    gust=None,
    turb=None,
    updraft=0.0,
    micro=None,
    misalign=None,
    com_xy=None,
    dead=None,
    engine_out_at=-1.0,
    go=1.0,
    arm_open=None,
    carriage=0.0,
    bias=None,
    key: jax.Array | None = None,
) -> tuple[Env, jax.Array]:
    """An attempt from an exact state: what `reset` draws at random is given here, and anything left out is calm (no
    gusts, no microburst, no misalignment, no failed engines, no sensor bias, the catch on, arms open, carriage at its
    catch position). With the noise parameters at zero it is fully determined. A port of CatchSimulator.place."""
    prm = params
    f = lambda x: jnp.asarray(x, prm.dtype)
    world = State(
        t=jnp.zeros((), prm.dtype),
        pos=f(pos),
        vel=f(vel),
        quat=f(quat),
        omega=jnp.zeros(3, prm.dtype) if omega is None else f(omega),
        propellant=p_(prm, "propellant") if propellant is None else f(propellant),
        throttle=jnp.zeros((), prm.dtype),
        lit=jnp.zeros(ph.ENGINE_COUNT, prm.dtype),
        dead=jnp.zeros(ph.ENGINE_COUNT, prm.dtype) if dead is None else f(dead),
        ignite_timer=jnp.zeros(3, prm.dtype),
        ignitions_left=jnp.array([jnp.round(p_(prm, "max_ignitions"))] * 2 + [0.0]).astype(prm.dtype),
        gimbal=jnp.zeros(3, prm.dtype),
        fins=jnp.zeros(ph.FIN_COUNT, prm.dtype),
        fin_command=jnp.zeros(3, prm.dtype),
        engine_out_at=f(engine_out_at),
        gust=jnp.zeros(2, prm.dtype) if gust is None else f(gust),
        turb=jnp.zeros(3, prm.dtype) if turb is None else f(turb),
        updraft=f(updraft),
        micro=jnp.zeros(3, prm.dtype) if micro is None else f(micro),
        misalign=jnp.zeros(2, prm.dtype) if misalign is None else f(misalign),
        com_xy=jnp.zeros(2, prm.dtype) if com_xy is None else f(com_xy),
        gps_out=jnp.zeros((), prm.dtype),
        gps_hold=jnp.zeros(3, prm.dtype),
        specific_force=jnp.zeros(3, prm.dtype),
        slosh=jnp.zeros(8, prm.dtype),
        go=f(go),
        carriage=f(carriage),
        carriage_rate=jnp.zeros((), prm.dtype),
        arm_open=jnp.ones(2, prm.dtype) if arm_open is None else f(arm_open),
        arm_rate=jnp.zeros(2, prm.dtype),
        rail_load=jnp.zeros(2, prm.dtype),
        contact=jnp.zeros((), prm.dtype),
        propellant_used=jnp.zeros((), prm.dtype),
        bias=jnp.zeros(6, prm.dtype) if bias is None else f(bias),
        params=prm,
    )
    world = world._replace(gps_hold=relative(world))
    k1, k2 = jax.random.split(jax.random.PRNGKey(0) if key is None else key)
    frame, tower_frame = sense(world, k1), tower_sense(world, k2)
    zero = jnp.zeros((), jnp.int32)
    env = Env(
        world=world,
        obs_buffer=jnp.zeros((BUFFER_SLOTS, FRAME_SIZE), frame.dtype).at[0].set(frame),
        tower_buffer=jnp.zeros((BUFFER_SLOTS, TOWER_FRAME_SIZE), tower_frame.dtype).at[0].set(tower_frame),
        potential=potential(world),
        outcome=zero,
        steps=zero,
        tick=zero,
    )
    return env, observe(env.obs_buffer, zero, zero, zero)


def restart(done: jax.Array, fresh: Env, env: Env) -> Env:
    """The environment to go on with after a step (hoverslam_rl Task.restart): FRESH where the attempt ended, else ENV.
    The fresh attempt's first frames go into the ring's next row; the rest of the ring is left as it is, as the new
    attempt never looks further back than its own start."""
    tick = env.tick + done.astype(env.tick.dtype)
    row = tick % BUFFER_SLOTS
    keep = lambda a, b: jnp.where(done, a, b)
    return Env(
        world=jax.tree.map(keep, fresh.world, env.world),
        obs_buffer=env.obs_buffer.at[row].set(keep(fresh.obs_buffer[0], env.obs_buffer[row])),
        tower_buffer=env.tower_buffer.at[row].set(keep(fresh.tower_buffer[0], env.tower_buffer[row])),
        potential=keep(fresh.potential, env.potential),
        outcome=keep(fresh.outcome, env.outcome),
        steps=keep(fresh.steps, env.steps),
        tick=tick,
    )


# ---------------------------------------------------------------- what the two computers see


def observe(buffer: jax.Array, tick: jax.Array, steps: jax.Array, delay: jax.Array) -> jax.Array:
    """What a pilot sees: the frames HISTORY steps apart, each `delay` steps late, newest first (catch.ts observe),
    from the ring whose latest frame is `tick`'s, `steps` into the attempt: before its start, its first frame."""
    return jnp.concatenate([buffer[(tick - jnp.minimum(delay + lag, steps)) % BUFFER_SLOTS] for lag in HISTORY])


def relative(s: State) -> jax.Array:
    """The pins' midpoint relative to the catch point at the carriage's present height."""
    return ph.pin_centre(s) - ph.catch_point(s.carriage)


def tower_state(s: State) -> jax.Array:
    """The tower as both computers know it: go, both arms, the carriage, the rails' loads."""
    return jnp.concatenate([jnp.stack([s.go, s.arm_open[0], s.arm_open[1], s.arm_rate[0], s.arm_rate[1], s.carriage / 10, s.carriage_rate]), s.rail_load])


def lit_shares(s: State) -> jax.Array:
    return jnp.stack([ph.lit_in(s, r) / ph.RING_COUNT[r] for r in range(3)])


def sense(s: State, key: jax.Array) -> jax.Array:
    """BOOSTER_OBSERVATION: the booster's navigation, its engines and fins, and what the tower tells it."""
    prm = s.params
    k1, k2, k3 = jax.random.split(key, 3)
    rain = jnp.maximum(p_(prm, "rain"), p_(prm, "storm"))
    rot = ph.quat_to_mat(s.quat)
    held = jnp.where(s.gps_out > 0, s.gps_hold, relative(s))
    rel = held + p_(prm, "gps_noise") * (1 + 2 * rain) * jax.random.normal(k1, (3,))
    v = s.vel + p_(prm, "velocity_noise") * (1 + rain) * jax.random.normal(k2, (3,))
    att = jnp.deg2rad(p_(prm, "attitude_noise")) * jax.random.normal(k3, (6,))
    mass = p_(prm, "dry_mass") + s.propellant
    rng = jnp.deg2rad(p_(prm, "gimbal_range"))
    return jnp.concatenate(
        [
            jnp.clip(rel / jnp.array([1000.0, 1000.0, 3000.0]), -5, 5),
            jnp.clip(rel / 20, -3, 3),
            v / jnp.array([50.0, 50.0, 200.0]),
            jnp.clip(v / 5, -3, 3),
            rot[:, 2] + att[:3],
            rot[:, 0] + att[3:],
            (s.omega + s.bias[:3]) * 2,
            (s.specific_force + s.bias[3:]) / 20,
            jnp.stack([s.propellant / 100000, s.throttle]),
            lit_shares(s),
            (s.ignite_timer > 0).astype(prm.dtype),
            jnp.minimum(s.ignitions_left, 3) / 3,
            jnp.stack([s.gimbal[0] / rng, s.gimbal[1] / rng, s.gimbal[2] / (ph.ROLL_GIMBAL_SHARE * rng)]),
            s.fin_command,
            jnp.stack([s.t / MAX_TIME, p_(prm, "min_throttle"), 13 * p_(prm, "max_thrust") / (mass * p_(prm, "gravity")) / 10, p_(prm, "gravity") / 10]),
            tower_state(s),
        ]
    )


def tower_sense(s: State, key: jax.Array) -> jax.Array:
    """TOWER_OBSERVATION: the tower's own tracking of the booster (noisy, without the booster's sensors), and itself."""
    prm = s.params
    k1, k2 = jax.random.split(key)
    rot = ph.quat_to_mat(s.quat)
    noise = p_(prm, "tower_sensor_noise")
    rel = relative(s) + noise * jax.random.normal(k1, (3,))
    v = s.vel + noise * jax.random.normal(k2, (3,))
    return jnp.concatenate(
        [
            jnp.clip(rel / jnp.array([50.0, 50.0, 100.0]), -5, 5),
            jnp.clip(rel / 5, -3, 3),
            v / jnp.array([50.0, 50.0, 200.0]),
            jnp.clip(v / 5, -3, 3),
            rot[:, 2],
            rot[:, 0],
            s.omega * 2,
            lit_shares(s),
            jnp.stack([s.throttle, s.t / MAX_TIME]),
            tower_state(s),
        ]
    )


def scripted_tower(o: jax.Array) -> jax.Array:
    """ScriptedTower in catch.ts: the carriage holds its catch position, and with the catch on the arms close once the
    pins are within 4 m sideways and 20 m above their catch point."""
    sideways = jnp.hypot(o[0] * 50, o[1] * 50)
    above = o[2] * 100
    close = (o[26] > 0.5) & (sideways < 4.0) & (above > 0) & (above < 20.0)
    arm = jnp.where(close, 1.0, -1.0)
    return jnp.stack([jnp.clip(-o[31], -1.0, 1.0), arm, arm])


# ---------------------------------------------------------------- the judge


def judge(s: State) -> tuple[jax.Array, State]:
    """How the attempt stands after a control step (catch.ts judge); cuts the engines at contact with the rails."""
    prm = s.params
    rot = ph.quat_to_mat(s.quat)
    tilt = jnp.arccos(jnp.clip(rot[2, 2], -1.0, 1.0))
    rel = relative(s)
    poses = ph.arm_poses(s.arm_open)
    rail_top = ph.RAIL_TOP + s.carriage
    axis, fin_tips = ph.probes(s)
    pins = ph.pin_tips(s)
    outcome = jnp.zeros((), jnp.int32)
    outcome = jnp.where(s.t >= MAX_TIME - 1e-3, TIMEOUT, outcome)
    lost = (jnp.hypot(rel[0], rel[1]) > 12000) | (rel[2] > 12000) | (tilt > 1.2) | (jnp.linalg.norm(s.omega) > ph.MAX_SPIN)
    outcome = jnp.where(lost, LOST, outcome)

    # Where the booster came down, if it did: the first probe from the base up that is not in the air.
    surface = ph.sea_surface(s.pos[0], s.t, prm)
    where = jnp.concatenate(
        [jax.vmap(lambda p: ph.terrain_at(p, ph.RADIUS, surface))(axis), jax.vmap(lambda p: ph.terrain_at(p, 0.0, surface))(fin_tips)]
    )
    first = where[jnp.argmax(where != ph.AIR)]
    soft = (jnp.linalg.norm(s.vel) <= p_(prm, "splashdown_speed")) & (tilt <= jnp.deg2rad(10.0))
    down = jnp.where(first == ph.MOUNT, MOUNT, jnp.where(first == ph.GROUND, GROUND, jnp.where(soft, SPLASHDOWN, GULF)))
    outcome = jnp.where(first != ph.AIR, down, outcome)

    hit_arm = lambda p, r, top: jnp.any(jax.vmap(lambda pose: ph.touches_arm(p, r, pose, top))(poses))
    # The arms' bumpers give a little before the skin meets their steel.
    struck = jnp.any(jax.vmap(lambda p: ph.touches_tower(p, ph.RADIUS) | hit_arm(p, ph.RADIUS - ph.BUMPER_TRAVEL, rail_top))(axis))
    struck = struck | jnp.any(jax.vmap(lambda p: ph.touches_tower(p, 0.0) | hit_arm(p, 0.0, rail_top))(fin_tips))
    struck = struck | jnp.any(jax.vmap(lambda p: ph.touches_tower(p, 0.0) | hit_arm(p, 0.0, rail_top - ph.CONTACT_BAND))(pins))
    outcome = jnp.where(struck, STRUCK, outcome)

    # The moment of the catch: a pin over a rail comes down onto its top. The engines are cut at contact, as on
    # every catch; then it is judged on how it arrived.
    over = jax.vmap(lambda p: jnp.any(jax.vmap(lambda pose: ph.over_rail(p, pose))(poses)))(pins)
    on_rail = (pins[:, 2] <= rail_top) & (pins[:, 2] > rail_top - ph.CONTACT_BAND) & over
    touching = jnp.any(on_rail)
    sink = -s.vel[2]
    drift = jnp.hypot(s.vel[0], s.vel[1])
    up = rot[:, 2]
    one = jnp.ones(())
    held = (s.arm_open[0] <= ph.body_stall(s.pos, up, 0, s.carriage, one) + 0.02) & (s.arm_open[1] <= ph.body_stall(s.pos, up, 1, s.carriage, one) + 0.02)
    steady = (
        (sink <= p_(prm, "catch_sink_speed"))
        & (drift <= p_(prm, "catch_drift_speed"))
        & (tilt <= jnp.deg2rad(p_(prm, "catch_tilt")))
        & (jnp.linalg.norm(s.omega) <= jnp.deg2rad(p_(prm, "catch_rate")))
    )
    landed = jnp.where(sink > p_(prm, "pin_crush_speed"), CRUSHED, jnp.where(jnp.all(on_rail) & steady & held, CAUGHT, SLID))
    outcome = jnp.where(touching, landed, outcome)
    # A state that is no longer finite (it never should be) ends the attempt as lost rather than poisoning training.
    finite = jnp.all(jnp.isfinite(jnp.concatenate([s.pos, s.vel, s.quat, s.omega, s.slosh])))
    outcome = jnp.where(finite, outcome, LOST)
    s = s._replace(contact=jnp.where(touching, 1.0, s.contact), lit=jnp.where(touching, 0.0, s.lit))
    return outcome.astype(jnp.int32), s


def succeeded(env: Env) -> jax.Array:
    """A clean catch, or with the catch called off, a soft splashdown offshore."""
    go = env.world.go > 0
    return (go & (env.outcome == CAUGHT)) | (~go & (env.outcome == SPLASHDOWN))


# ---------------------------------------------------------------- reward


def roll_error(s: State) -> jax.Array:
    """How far the catch pins are turned from lying across the arms, 0..π/2 (the pins are symmetric)."""
    x = ph.quat_to_mat(s.quat)[:, 0]
    across = jnp.abs(x[0] * ph.TOWER_V[0] + x[1] * ph.TOWER_V[1]) / (jnp.hypot(x[0], x[1]) + 1e-9)
    return jnp.arccos(jnp.clip(across, 0.0, 1.0))


def upright_relative(s: State) -> jax.Array:
    """Where the pins' midpoint would be relative to the catch point if the booster stood upright on its base. The
    shaping measures the approach by this: the pins sit 62.5 m up the booster, and leaning would move them across in
    an instant; the catch itself is judged by the real pins."""
    return s.pos + jnp.array([0.0, 0.0, ph.PIN_HEIGHT]) - ph.catch_point(s.carriage)


def tower_clearance(s: State) -> jax.Array:
    """How far the top of the booster, fins included, is from the tower's steel, sideways: the part of a booster that
    meets the tower first when it drifts or leans towards it."""
    top = ph.body_point(s, [0.0, 0.0, ph.LENGTH])
    a, b, _ = ph.local(top)
    return jnp.maximum(jnp.abs(a), jnp.abs(b)) - ph.TOWER_HALF_WIDTH - (ph.RADIUS + ph.FIN_SPAN)


# The booster's body is between the arms for the last 62.5 m of its descent (the pins sit that high up it), where even
# open arms leave only about 6 m either side of the catch line. It lines up above that slot before descending into it.
SLOT_TOP = ph.PIN_HEIGHT + 10.0


def profile_error(s: State, target_rel: jax.Array, height: jax.Array, go: jax.Array) -> jax.Array:
    """(sideways, vertical) error from the approach the real catches fly: a hover-slam down to 30 m above the rails,
    then a slow final descent (half the catch's sink limit at the rails, 4.5 m/s faster at 30 m), closing on the target
    sideways meanwhile.

    For a catch it lines up first: off the catch line (1 m, fully from 4 m) the descent aims to stop at the top of the
    slot between the arms (SLOT_TOP) and hold there; only lined up does it go on down between them. Coming down into
    the slot 2 to 13 m off the line is how a Super Heavy pilot struck the arms in most of its attempts."""
    across = jnp.abs(target_rel[0] * ph.TOWER_V[0] + target_rel[1] * ph.TOWER_V[1])
    off_line = jnp.where(go, jnp.clip((across - 1.0) / 3.0, 0.0, 1.0), 0.0)
    to_go = jnp.maximum(height - SLOT_TOP * off_line, 0.0)
    # The last metres aim for half the sink the arms' dampers (or, offshore, the water) take, whatever this world's limit.
    final = (1 - off_line) * jnp.where(go, 0.5 * p_(s.params, "catch_sink_speed"), 0.3 * p_(s.params, "splashdown_speed"))
    v_target_z = -jnp.minimum(final + 0.15 * jnp.minimum(to_go, 30.0) + jnp.sqrt(2 * 10.0 * jnp.maximum(to_go - 30.0, 0.0)), 350.0)
    v_target_h = -target_rel * 0.12
    v_target_h = v_target_h * jnp.minimum(1.0, 80.0 / (jnp.linalg.norm(v_target_h) + 1e-6))
    # Right at the rails a metre per second too fast decides between a catch and a crushed pin: the vertical error
    # weighs ten times more there than high up.
    vertical_scale = 30 - 27 * jnp.exp(-height / 10)
    return jnp.stack([jnp.linalg.norm(s.vel[:2] - v_target_h) / 20, jnp.abs(s.vel[2] - v_target_z) / vertical_scale])


def potential(s: State) -> jax.Array:
    """How good the situation looks; rewards are its improvements (potential shaping), as Falcon 9's.

    The vertical target follows a constant-deceleration profile down to 30 m above the rails, then slows to a gentle
    0.8 m/s at the rails, so falling fast high up is fine and the reward teaches a late, hard landing burn, then a
    slow, precise descent onto the arms, as the real catches fly; off the catch line, it holds above the arms until
    lined up (profile_error).
    Down the slot between the arms the pins must lie across them and be centred between them; the catch box is tight across the arms
    (the pins overhang the rails by 0.4 m) and loose along them. Arms closed around the booster count as progress:
    they only close around a booster waiting in the catch zone. With the catch called off, the target is a soft
    touchdown on the water offshore instead.
    """
    go = s.go > 0
    rel = upright_relative(s)
    across = rel[0] * ph.TOWER_V[0] + rel[1] * ph.TOWER_V[1]
    along = rel[0] * ph.TOWER_U[0] + rel[1] * ph.TOWER_U[1]
    abort_rel = s.pos[:2] - jnp.array(ABORT_XY)
    target_rel = jnp.where(go, rel[:2], abort_rel)
    height = jnp.where(go, jnp.maximum(rel[2], 0.0), jnp.maximum(s.pos[2] + ph.GROUND_ELEVATION, 0.0))
    dist = jnp.linalg.norm(target_rel)
    v_err = profile_error(s, target_rel, height, go).sum()
    near = 1 + 3 * jnp.exp(-height / 50)
    tilt = ph.tilt_of(s.quat)
    roll = jnp.where(go, (0.3 + 2 * jnp.exp(-height / 150)) * roll_error(s) / 0.5, 0.0)
    # Precision counts fully all the way down the slot between the arms, and fades above it.
    in_slot = jnp.exp(-jnp.maximum(height - SLOT_TOP, 0.0) / 30)
    precise = jnp.where(go, in_slot * (jnp.minimum(jnp.abs(across), 5.0) + jnp.minimum(jnp.abs(along), 10.0) / 5), 0.0)
    # The arms close only around a booster waiting in the catch zone, in 4 to 10 s: holding it there until they have is
    # progress, worth more than the time and propellant it costs.
    embraced = jnp.where(go, 3.0 * (1 - 0.5 * jnp.sum(jnp.clip(s.arm_open, 0.0, 1.0))), 0.0)
    # Keep clear of the tower: a 69 m booster leaning a few degrees towards it closes metres of clearance at its top.
    keep_out = 3 * jnp.exp(-jnp.maximum(tower_clearance(s), 0.0) / 5)
    upright = near * tilt / 0.2
    return embraced - (dist / 100 + v_err + upright + jnp.linalg.norm(s.omega) * 0.5 + jnp.sqrt(height) / 5 + roll + precise + keep_out)


def final_info(s: State) -> jax.Array:
    """(miss across the arms, sink speed, propellant left as a share of the start, seconds) of an attempt."""
    rel = relative(s)
    across = jnp.abs(rel[0] * ph.TOWER_V[0] + rel[1] * ph.TOWER_V[1])
    return jnp.stack([across, -s.vel[2], s.propellant / jnp.maximum(p_(s.params, "propellant"), 1.0), s.t])


# How far off the middle across the arms a catch still counts as centred: the pins' 0.4 m overhang beyond the arms'
# faces. The arms meet an off-centre booster and the rails' sleds centre it, but a centred arrival is the clean one.
ACROSS_TOLERANCE = ph.PIN_REACH - ph.CLOSED_FACE
# What starting a ring costs: every start uses up one of its few relights and may fail to light (relight_failure).
START_COST = 0.3


def reward(s: State, outcome: jax.Array, new_potential: jax.Array, old_potential: jax.Array, starts: jax.Array) -> jax.Array:
    """Potential improvement, small costs for propellant, time and every engine start (STARTS this step), and at the
    end, as Falcon 9's: a bonus for a clean catch growing with precision, gentleness, steadiness and propellant left, or
    graded costs for every failure. The catch is judged against this world's own limits (catch_sink_speed,
    catch_drift_speed, catch_tilt, catch_rate, splashdown_speed), so the reward means the same at every difficulty."""
    prm = s.params
    go = s.go > 0
    r = new_potential - old_potential - 0.3 * s.propellant_used / 10000 - 0.01 - START_COST * starts
    # Every step spent off the approach profile costs: potential shaping alone cannot make a pilot that looks ~25 s
    # ahead prefer an attempt to hovering out the clock. Waiting in the catch zone, below 25 m and within the 4 m where
    # the arms close around it, is free only until they have; then the booster must settle onto the rails, as the
    # real ones do.
    go_ = s.go > 0
    rel_ = upright_relative(s)
    height_ = jnp.where(go_, jnp.maximum(rel_[2], 0.0), jnp.maximum(s.pos[2] + ph.GROUND_ELEVATION, 0.0))
    target_ = jnp.where(go_, rel_[:2], s.pos[:2] - jnp.array(ABORT_XY))
    err = profile_error(s, target_, height_, go_)
    closing = jnp.hypot(rel_[0], rel_[1]) < 4.0  # where the arms close around it (the scripted tower's rule)
    waiting = go_ & (height_ <= 25.0) & closing & (s.arm_open[0] + s.arm_open[1] > 0.2)
    r = r - jnp.where(waiting, 0.0, 0.01 * jnp.minimum(err[1], 1.0) + 0.005 * jnp.minimum(err[0], 1.0))
    rel = relative(s)
    across = jnp.abs(rel[0] * ph.TOWER_V[0] + rel[1] * ph.TOWER_V[1])
    along = jnp.abs(rel[0] * ph.TOWER_U[0] + rel[1] * ph.TOWER_U[1])
    sink = jnp.maximum(-s.vel[2], 0.0)
    drift = jnp.hypot(s.vel[0], s.vel[1])
    left = s.propellant / jnp.maximum(p_(prm, "propellant"), 1.0)
    tilt_deg = jnp.rad2deg(ph.tilt_of(s.quat))
    rate_deg = jnp.rad2deg(jnp.linalg.norm(s.omega))
    speed = jnp.linalg.norm(s.vel)
    # Each part of the catch earns most well inside its limit (e^-3 at the limit itself).
    within = lambda x, limit: jnp.exp(-3 * x / limit)
    catch_bonus = (
        10
        + 5 * within(across, ACROSS_TOLERANCE)
        + 2 * jnp.exp(-along / 1.0)
        + 3 * within(sink, p_(prm, "catch_sink_speed"))
        + 2 * within(drift, p_(prm, "catch_drift_speed"))
        + 2 * within(tilt_deg, p_(prm, "catch_tilt"))
        + 1 * within(rate_deg, p_(prm, "catch_rate"))
        + 3 * left
    )
    splash_bonus = 10 + 3 * within(speed, p_(prm, "splashdown_speed")) + 3 * left
    caught = go & (outcome == CAUGHT)
    splashed = ~go & (outcome == SPLASHDOWN)
    # Failures cost more the faster they happen, and losing control or hovering until the clock runs out cost most:
    # neither may ever look like a cheap way out of an attempt. A failure on the rails earns some of its cost back the
    # nearer to the catch point it ended, so the pilot keeps coming back to the arms; falling through arms that had no
    # time to close, or striking the tower 30 m away, earns nothing. How much comes back also depends on how near the
    # arrival was to a catch on every one of the catch's limits (sink, drift, lean, turning), and only sliding off
    # earns the rest: a pilot that reliably skids across the rails sideways and turning must not find that a cheaper
    # failure worth repeating (one did, and never caught a booster).
    worst = (outcome == TIMEOUT) | (outcome == LOST)
    cost = 10.0 + jnp.minimum(speed, 40.0) / 4 + jnp.where(worst, 10.0, 0.0)
    at_catch = (outcome == SLID) | (outcome == CRUSHED)
    gentle = (
        jnp.exp(-sink / p_(prm, "catch_sink_speed"))
        * jnp.exp(-drift / p_(prm, "catch_drift_speed"))
        * jnp.exp(-tilt_deg / p_(prm, "catch_tilt"))
        * jnp.exp(-rate_deg / p_(prm, "catch_rate"))
    )
    near_catch = jnp.where(go & at_catch, 4 * jnp.exp(-jnp.hypot(rel[0], rel[1]) / 10) * jnp.exp(-jnp.maximum(rel[2], 0.0) / 30), 0.0)
    nearly = near_catch * (0.25 + 0.75 * gentle) + jnp.where(go & (outcome == SLID), 3 * gentle, 0.0)
    failed = (outcome != FLYING) & ~caught & ~splashed
    return r + jnp.where(caught, catch_bonus, 0.0) + jnp.where(splashed, splash_bonus, 0.0) + jnp.where(failed, nearly - cost, 0.0)


# ---------------------------------------------------------------- stepping


def step(env: Env, action: jax.Array, key: jax.Array) -> tuple[Env, jax.Array, jax.Array, jax.Array]:
    """One control step (50 ms) of a single environment, the scripted tower flying the tower. (env, obs, reward, info)"""
    s = env.world
    delay = jnp.clip(jnp.round(p_(s.params, "tower_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    return step_with_tower(env, action, scripted_tower(observe(env.tower_buffer, env.tick, env.steps, delay)), key)


def step_with_tower(env: Env, action: jax.Array, tower_action: jax.Array, key: jax.Array) -> tuple[Env, jax.Array, jax.Array, jax.Array]:
    """One control step with both pilots' commands (catch.ts CatchSimulator.step)."""
    k_cmd, k_engine, k_tower, k_weather, k_phys, k_sense, k_tsense, k_gps = jax.random.split(key, 8)
    s = env.world._replace(propellant_used=jnp.zeros_like(env.world.propellant))
    prm = s.params
    cmd = ph.decode(action, s, k_cmd)
    s = ph.engine_logic(s, cmd, k_engine, CONTROL_DT)
    s = ph.tower_logic(s, tower_action, k_tower, CONTROL_DT)
    s = ph.advance_weather(s, k_weather, CONTROL_DT)
    s, _ = jax.lax.scan(lambda st, k: (ph.physics_step(st, cmd, k), None), s, jax.random.split(k_phys, SUBSTEPS), unroll=SUBSTEPS)

    ku, kd = jax.random.split(k_gps)
    lose = jax.random.uniform(ku) < p_(prm, "gps_dropout") * CONTROL_DT
    regain = jax.random.uniform(kd) < 0.5 * CONTROL_DT
    gps_out = jnp.where(s.gps_out > 0, jnp.where(regain, 0.0, 1.0), lose.astype(prm.dtype))
    s = s._replace(gps_out=gps_out, gps_hold=jnp.where(gps_out > 0, s.gps_hold, relative(s)))

    outcome, s = judge(s)
    new_potential = potential(s)
    starts = jnp.sum(env.world.ignitions_left - s.ignitions_left)
    r = reward(s, outcome, new_potential, env.potential, starts)

    tick, steps = env.tick + 1, env.steps + 1
    row = tick % BUFFER_SLOTS
    buffer = env.obs_buffer.at[row].set(sense(s, k_sense))
    tower_buffer = env.tower_buffer.at[row].set(tower_sense(s, k_tsense))
    delay = jnp.clip(jnp.round(p_(prm, "sensor_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    new_env = Env(world=s, obs_buffer=buffer, tower_buffer=tower_buffer, potential=new_potential, outcome=outcome, steps=steps, tick=tick)
    return new_env, observe(buffer, tick, steps, delay), r, final_info(s)


def tower_observation(env: Env) -> jax.Array:
    """What the tower's computer sees now, after its latency."""
    delay = jnp.clip(jnp.round(p_(env.world.params, "tower_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    return observe(env.tower_buffer, env.tick, env.steps, delay)


TASK = Task(
    obs_size=OBS_SIZE,
    action_size=ACTION_SIZE,
    outcomes=OUTCOMES,
    success="catch",
    info_names=("miss_across", "contact_sink", "propellant_left", "flight_time"),
    reset=reset,
    step=step,
    outcome=lambda env: env.outcome,
    succeeded=succeeded,
    sample_params=sample_params,
    restart=restart,
    groups=SLIDERS,
    group_names=CURRICULUM,
    paces=PACES,
)

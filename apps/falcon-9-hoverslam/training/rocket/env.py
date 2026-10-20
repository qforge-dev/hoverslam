"""The landing task on top of the physics: resets, observations, rewards and endings.

Action (10 numbers in -1..1):
    0 engine on/off, 1 throttle, 2-3 engine gimbal, 4-5 grid fins, 6-8 cold gas thrusters, 9 deploy the legs.
"""

from typing import NamedTuple

import jax
import jax.numpy as jnp

from rocket import physics
from rocket.params import COUNT, INDEX, INTEGERS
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
OBS_SIZE = 43

# Spinning faster than this (rad/s, about 570 deg/s) a real stage breaks up: the attempt is lost.
MAX_SPIN = 10.0

# How an episode ended. 0 means it is still flying.
FLYING, LANDED, CRASHED, TIPPED, SPLASHED, LOST, TIMEOUT = range(7)
OUTCOMES = ("flying", "landed", "crashed", "tipped", "splashed", "lost", "timeout")


class Env(NamedTuple):
    """One environment: physics state plus what the flight computer has seen."""

    world: State
    obs_buffer: jax.Array  # (LATENCY_SLOTS, OBS_SIZE), newest first
    potential: jax.Array
    outcome: jax.Array  # one of the outcome codes
    steps: jax.Array


class Step(NamedTuple):
    env: Env
    obs: jax.Array
    reward: jax.Array
    done: jax.Array
    outcome: jax.Array  # outcome of the episode that just ended (0 if none ended)
    landed_ok: jax.Array  # 1 on a successful landing
    info: jax.Array  # (4,) miss distance, impact speed, fuel left fraction, episode seconds


# ---------------------------------------------------------------- sampling


def sample_params(key: jax.Array, table: jax.Array, difficulty: jax.Array) -> jax.Array:
    """Draw one parameter vector: easy + difficulty * (U(lo, hi) - easy)."""
    easy, lo, hi = table[:, 0], table[:, 1], table[:, 2]
    u = lo + (hi - lo) * jax.random.uniform(key, (COUNT,))
    value = easy + difficulty * (u - easy)
    for name in INTEGERS:
        value = value.at[INDEX[name]].set(jnp.round(value[INDEX[name]]))
    return value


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

    storm = p_(prm, "storm")
    micro_on = (jax.random.uniform(ks[4]) < p_(prm, "microburst_chance") * (1 + storm)).astype(prm.dtype)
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
        gust=gusts[:2] * p_(prm, "gust_strength") * (1 + 2 * storm),
        turb=gusts[2:5] * p_(prm, "turbulence") * (1 + 2 * storm),
        updraft=gusts[5] * p_(prm, "updraft") * (1 + storm),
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
    obs = sense(world, jax.random.PRNGKey(0) if key is None else key)
    env = Env(
        world=world,
        obs_buffer=jnp.tile(obs, (LATENCY_SLOTS, 1)),
        potential=potential(world),
        outcome=jnp.zeros((), jnp.int32),
        steps=jnp.zeros((), jnp.int32),
    )
    return env, obs


# ---------------------------------------------------------------- sensing


def sense(s: State, key: jax.Array) -> jax.Array:
    """What the flight computer measures, with noise, before latency."""
    prm = s.params
    k1, k2, k3 = jax.random.split(key, 3)
    rain = jnp.maximum(p_(prm, "rain"), p_(prm, "storm"))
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
                ]
            ),
        ]
    )


# ---------------------------------------------------------------- reward


def potential(s: State) -> jax.Array:
    """How good the current situation looks; rewards are its improvements (potential shaping).

    The vertical target follows a constant-deceleration profile, so falling fast high up
    is fine and the reward naturally teaches a late, hard landing burn.
    """
    deck = physics.deck_at(s.t, s)
    rel = s.pos - deck.centre
    vrel = s.vel - deck.velocity
    height = jnp.maximum(rel[2] - physics.com_height_of(s) - FOOT_DROP, 0.0)
    dist = jnp.linalg.norm(rel[:2])
    v_target_z = -jnp.minimum(jnp.sqrt(2 * 6.0 * height) + 1.0, 250.0)
    v_target_h = -rel[:2] * 0.12
    v_target_h = v_target_h * jnp.minimum(1.0, 40.0 / (jnp.linalg.norm(v_target_h) + 1e-6))
    v_err = jnp.linalg.norm(vrel[:2] - v_target_h) / 20.0 + jnp.abs(vrel[2] - v_target_z) / 30.0
    near = 1 + 3 * jnp.exp(-height / 50.0)
    tilt = physics.tilt_of(s.quat)
    legs_down = s.contacts / 4.0
    return (
        -(dist / 50.0 + v_err + near * tilt / 0.6 + jnp.linalg.norm(s.omega) * 0.5 + jnp.sqrt(height) / 5.0)
        + 2.0 * legs_down
    )


def judge(s: State) -> tuple[jax.Array, jax.Array]:
    """(outcome, settle seconds) after a control step."""
    prm = s.params
    deck = physics.deck_at(s.t, s)
    rel = s.pos - deck.centre
    rot = physics.quat_to_mat(s.quat)
    up = rot[:, 2]
    tilt_to_deck = jnp.arccos(jnp.clip(jnp.dot(up, deck.rotation[:, 2]), -1.0, 1.0))
    tilt = jnp.arccos(jnp.clip(up[2], -1.0, 1.0))
    vrel = s.vel - deck.velocity
    resting = (s.contacts >= 3) & (jnp.linalg.norm(vrel) < 0.5) & (jnp.linalg.norm(s.omega) < 0.1)
    resting = resting & (s.engine_on == 0) & (s.ignite_timer == 0)
    settle = jnp.where(resting, s.settle + CONTROL_DT, 0.0)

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
    outcome = jnp.where((s.touched > 0) & (tilt_to_deck > jnp.deg2rad(14.0)), TIPPED, outcome)
    outcome = jnp.where(s.impact > p_(prm, "leg_crush_speed"), CRASHED, outcome)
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
    reward = new_potential - env.potential
    reward = reward - 0.3 * s.fuel_used / 1000.0 - 0.002 * jnp.sum(jnp.abs(cmd.rcs)) - 0.01
    landed = outcome == LANDED
    miss = jnp.linalg.norm((s.pos - deck.centre)[:2])
    fuel_left = s.fuel / jnp.maximum(p_(prm, "fuel_mass"), 1.0)
    bonus = 10 + 5 * jnp.exp(-miss / 4.0) + 3 * jnp.exp(-s.impact / 1.5) + 3 * fuel_left
    reward = reward + jnp.where(landed, bonus, 0.0)
    crash_cost = 5.0 + jnp.minimum(jnp.maximum(s.impact, jnp.linalg.norm(s.vel - deck.velocity)), 40.0) / 4.0
    reward = reward + jnp.where((outcome != FLYING) & ~landed, -crash_cost, 0.0)
    first_touch = (env.world.touched == 0) & (s.touched > 0) & (s.impact <= p_(prm, "leg_crush_speed"))
    reward = reward + jnp.where(first_touch, 3.0 * jnp.exp(-s.impact / 2.0), 0.0)

    # Nothing non-finite may leave an environment: one bad value would poison the observation normaliser and,
    # through it, every weight of the network.
    reward = jnp.where(jnp.isfinite(reward), reward, -5.0)
    obs_now = sense(s, k_sense)
    obs_now = jnp.where(jnp.isfinite(obs_now), obs_now, 0.0)
    buffer = jnp.concatenate([obs_now[None], env.obs_buffer[:-1]])
    delay = jnp.clip(jnp.round(p_(prm, "sensor_latency") / CONTROL_DT), 0, LATENCY_SLOTS - 1).astype(jnp.int32)
    obs = buffer[delay]
    info = jnp.nan_to_num(jnp.array([miss, s.impact, fuel_left, s.t]), nan=0.0, posinf=0.0, neginf=0.0)
    new_env = Env(
        world=s,
        obs_buffer=buffer,
        potential=new_potential,
        outcome=outcome,
        steps=env.steps + 1,
    )
    return new_env, obs, reward, info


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
    env: Env, action: jax.Array, key: jax.Array, table: jax.Array, difficulty: jax.Array, focus: Focus | None = None
) -> Step:
    """Step, and start a fresh episode with newly drawn parameters when this one ended.

    Each new episode draws its own difficulty: mostly spread from easy up to the curriculum level, so
    earlier skills keep being practised, and sometimes a notch above it, as a preview of what comes next.
    """
    k_step, k_params, k_reset, k_mix, k_level = jax.random.split(key, 5)
    env, obs, reward, info = step(env, action, k_step)
    done = env.outcome != FLYING
    stretch = jax.random.uniform(k_mix) < 0.15
    spread = difficulty * jnp.sqrt(jax.random.uniform(k_level))
    episode_difficulty = jnp.where(stretch, jnp.minimum(difficulty + 0.25, 1.0), spread)
    params = sample_params(k_params, table, episode_difficulty)
    if focus is not None:
        params = focus_params(jax.random.fold_in(k_params, 1), params, focus)
    fresh, fresh_obs = reset(k_reset, params)
    out_env = jax.tree.map(lambda a, b: jnp.where(done, a, b), fresh, env)
    out_obs = jnp.where(done, fresh_obs, obs)
    return Step(
        env=out_env,
        obs=out_obs,
        reward=reward,
        done=done,
        outcome=env.outcome,
        landed_ok=(env.outcome == LANDED).astype(jnp.float32),
        info=info,
    )

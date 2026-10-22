"""The fixed exam every checkpoint flies, and the flight recordings the viewer replays.

Every checkpoint meets exactly the same scenarios with exactly the same random seeds, so differences between
checkpoints come from the model alone. Besides the named scenarios, random worlds from the training range at fixed
difficulties (statistics only, not filmed) show progress beyond the hand-picked cases.
"""

from dataclasses import dataclass
from pathlib import Path

import jax
import jax.numpy as jnp
import numpy as np
from rud_rl import ppo
from rud_rl.recorder import Recorder
from rud_rl.task import Task

from catch import env as E
from catch import physics as ph
from catch.params import NAMES, PARAMS, columns, vector


@dataclass(frozen=True)
class Scenario:
    key: str
    title: str
    overrides: dict[str, float]
    in_training: bool = True


SCENARIOS: tuple[Scenario, ...] = (
    Scenario("calm", "Calm morning", {"wind_speed": 0, "gust_strength": 0, "turbulence": 0}),
    Scenario("sea_breeze", "Sea breeze", {"wind_speed": 7, "wind_direction": 135, "gust_strength": 2, "turbulence": 0.5, "tower_wake": 0.4}),
    Scenario("gusty", "Gusty", {"wind_speed": 12, "wind_shear": 0.25, "wind_veer": 25, "gust_strength": 4, "turbulence": 1.2}),
    Scenario("engine_out", "Engine out", {"engine_out_chance": 1.0, "relight_failure": 0.1}),
    Scenario("low_propellant", "Short of propellant", {"propellant": 50000}),
    Scenario("late_divert", "Late divert", {"start_offset": 3000, "start_lateral_speed": 50, "start_bearing": 30}),
    Scenario("roll_error", "Turned the wrong way", {"start_roll": 90, "start_spin": 2, "start_tilt": 8}),
    Scenario(
        "degraded",
        "Degraded sensors",
        {
            "gps_noise": 2.5, "attitude_noise": 0.8, "sensor_latency": 0.15, "gps_dropout": 0.04, "thrust_noise": 0.03,
            "actuator_noise": 0.05, "tower_sensor_noise": 0.25, "tower_latency": 0.2,
        },
    ),
    Scenario("abort", "Catch called off", {"catch_abort_chance": 1.0}),
    Scenario("slow_arms", "Slow arms, heavy booster", {"arm_close_time": 10, "dry_mass": 285000, "catch_sink_speed": 1.0}),
)

SEEDS = 24  # attempts per scenario for the statistics
RANGE_DIFFICULTIES = (0.5, 1.0)
RANGE_SEEDS = 120
RECORDED = 2  # attempts per scenario saved frame by frame
FRAME_EVERY = 2  # control steps per recorded frame (10 Hz)
STEPS = round(ph.MAX_TIME / ph.CONTROL_DT) + FRAME_EVERY
FRAMES = STEPS // FRAME_EVERY

# The recorded frame: CatchFrame in src/sim/catch.ts, in this order.
FRAME_FIELDS = (
    "x", "y", "z", "qw", "qx", "qy", "qz", "vx", "vy", "vz",
    "thrust", "engine_on", "starting", "gimbal_x", "gimbal_y", "fin_x", "fin_y", "rcs_x", "rcs_y", "rcs_z",
    "fuel", "wind_x", "wind_y", "wind_z", "contacts", "value", "confidence", "t", "outcome", "gps_out",
    "centre_lit", "inner_lit", "outer_lit", "fin_roll", "gimbal_roll", "go", "carriage", "arm_a", "arm_b", "com_z",
)  # fmt: skip


def scenario_params() -> np.ndarray:
    return np.stack([vector(s.overrides) for s in SCENARIOS])


def range_key(difficulty: float) -> str:
    return f"d{round(difficulty * 100)}"


def range_params() -> np.ndarray:
    """The random worlds of the exam, [len(RANGE_DIFFICULTIES) × RANGE_SEEDS, parameters], always the same."""
    table = jnp.asarray(columns())
    keys = jax.random.split(jax.random.PRNGKey(20261021), len(RANGE_DIFFICULTIES) * RANGE_SEEDS)
    difficulty = jnp.repeat(jnp.asarray(RANGE_DIFFICULTIES, jnp.float32), RANGE_SEEDS)
    return np.asarray(jax.vmap(lambda k, d: E.sample_params(k, table, d))(keys, difficulty))


def frame(env: E.Env, value: jax.Array, confidence: jax.Array) -> jax.Array:
    """CatchSimulator.frameOf: the state as the viewer replays it."""
    s = env.world
    prm = s.params
    wind = ph.booster_wind(s)
    lit = s.lit.sum()
    rng = jnp.deg2rad(ph.p_(prm, "gimbal_range"))
    return jnp.concatenate(
        [
            s.pos,
            s.quat,
            s.vel,
            jnp.stack(
                [
                    jnp.where(lit > 0, s.throttle, 0.0),
                    (lit > 0).astype(prm.dtype),
                    jnp.any(s.ignite_timer > 0).astype(prm.dtype),
                    s.gimbal[0] / rng,
                    s.gimbal[1] / rng,
                    s.fin_command[0],
                    s.fin_command[1],
                    0.0,
                    0.0,
                    0.0,
                    s.propellant / jnp.maximum(ph.p_(prm, "propellant"), 1.0),
                ]
            ),
            wind,
            jnp.stack(
                [
                    jnp.where(s.contact > 0, 2.0, 0.0),
                    value,
                    confidence,
                    s.t,
                    env.outcome.astype(prm.dtype),
                    s.gps_out,
                    ph.lit_in(s, 0),
                    ph.lit_in(s, 1),
                    ph.lit_in(s, 2),
                    s.fin_command[2],
                    s.gimbal[2] / (ph.ROLL_GIMBAL_SHARE * rng),
                    s.go,
                    s.carriage,
                    s.arm_open[0],
                    s.arm_open[1],
                    ph.com_height_of(s),
                ]
            ),
        ]
    )


def first_light_height(env: E.Env) -> jax.Array:
    """Height of the pins above the rails, for the landing burn's start."""
    return E.relative(env.world)[2]


class CatchExam:
    """The exam as the shared training loop (rud_rl.loop) runs it. TASK is who flies it: the booster's pilot by default,
    or the tower's (catch.tower) with the booster's frozen; either way the same worlds, seeds and recordings."""

    def __init__(self, task: Task = E.TASK):
        self.task = task

    def make(self, population: bool = False):
        """A jitted function (params, norm) -> (frames, outcome, success, info, burn height, starts)."""
        named = len(SCENARIOS) * SEEDS
        table = jnp.asarray(np.concatenate([np.repeat(scenario_params(), SEEDS, axis=0), range_params()]))
        n = table.shape[0]
        keys = jnp.concatenate(
            [jax.random.split(jax.random.PRNGKey(20261019), named), jax.random.split(jax.random.PRNGKey(20261022), n - named)]
        )

        def run(params: ppo.Params, norm: ppo.Normalizer):
            envs, obs = jax.vmap(self.task.reset)(keys, table)

            def body(carry, i):
                envs, obs, ended, burn_height, starts = carry
                obs_n = ppo.normalize(norm, obs)
                action = ppo.policy_mean(params, obs_n)
                value, logit = ppo.critic(params, obs_n)
                step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
                new_envs, new_obs, _, _ = jax.vmap(self.task.step)(envs, action, step_keys)
                keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
                envs2 = jax.tree.map(keep, new_envs, envs)
                obs2 = keep(new_obs, obs)
                lit = (new_envs.world.lit.sum(-1) > 0) & (envs.world.lit.sum(-1) == 0) & ~ended
                burn_height = jnp.where(lit & (burn_height < 0), jax.vmap(first_light_height)(new_envs), burn_height)
                starts = starts + lit
                ended2 = ended | (envs2.outcome != E.FLYING)
                fr = jax.vmap(frame)(envs, value, jax.nn.sigmoid(logit))
                return (envs2, obs2, ended2, burn_height, starts), fr

            init = (envs, obs, jnp.zeros(n, bool), -jnp.ones(n), jnp.zeros(n))
            (envs, _, _, burn_height, starts), frames = jax.lax.scan(body, init, jnp.arange(STEPS))
            recorded = frames[::FRAME_EVERY, :named].reshape(FRAMES, len(SCENARIOS), SEEDS, -1)[:, :, :RECORDED]
            return (
                recorded.transpose(1, 2, 0, 3),
                envs.outcome,
                jax.vmap(E.succeeded)(envs),
                jax.vmap(lambda e: E.final_info(e.world))(envs),
                burn_height,
                starts,
            )

        return jax.jit(jax.vmap(run) if population else run)

    def report(self, out) -> tuple[np.ndarray, dict, dict]:
        frames, outcome, success, info, burn, starts = (np.asarray(x) for x in out)
        return frames, summarise(outcome, success, info, burn, starts), summarise_range(outcome, success)

    def headline(self, stats, worlds) -> dict[str, float]:
        return headline(stats, worlds)

    def recorder(self, root: Path, run: str, config: dict) -> Recorder:
        # Who learnt: a tower's pilot's policy drives the tower, not the booster, so the viewer must not fly it as one.
        return Recorder(root, run, config, recorder_meta() | {"pilot": "booster" if self.task.action_size == E.ACTION_SIZE else "tower"})


def recorder_meta() -> dict:
    """The mission's part of a flight log's index.json."""
    return {
        "mission": "super-heavy-catch",
        "frame_fields": list(FRAME_FIELDS),
        "frame_hz": 1.0 / (ph.CONTROL_DT * FRAME_EVERY),
        "frames": FRAMES,
        "recorded": RECORDED,
        "seeds": SEEDS,
        "range_exam": {"difficulties": list(RANGE_DIFFICULTIES), "seeds": RANGE_SEEDS},
        "outcomes": list(E.OUTCOMES),
        "params": [p.__dict__ for p in PARAMS],
        "scenarios": [
            {"key": s.key, "title": s.title, "in_training": s.in_training, "params": dict(zip(NAMES, map(float, v)))}
            for s, v in zip(SCENARIOS, scenario_params())
        ],
    }


def summarise(outcome, success, info, burn, starts) -> dict[str, dict[str, float]]:
    """Per-scenario statistics over all SEEDS attempts."""
    named = len(SCENARIOS) * SEEDS
    shape = (len(SCENARIOS), SEEDS)
    outcome, success = outcome[:named].reshape(shape), success[:named].reshape(shape).astype(bool)
    info = info[:named].reshape(*shape, -1)
    burn, starts = burn[:named].reshape(shape), starts[:named].reshape(shape)
    out: dict[str, dict[str, float]] = {}
    for i, sc in enumerate(SCENARIOS):
        won = success[i]
        mean = lambda x: float(x.mean()) if x.size else float("nan")
        stats = {
            "catch_rate": float(won.mean()),
            "miss_across": mean(info[i, :, 0][won]),
            "contact_sink": mean(info[i, :, 1][won]),
            "propellant_left": mean(info[i, :, 2][won]),
            "flight_time": float(info[i, :, 3].mean()),
            "burn_height": mean(burn[i][burn[i] >= 0]),
            "starts": float(starts[i].mean()),
        }
        for code, name in enumerate(E.OUTCOMES):
            if code:
                stats[f"rate_{name}"] = float((outcome[i] == code).mean())
        out[sc.key] = stats
    return out


def summarise_range(outcome, success) -> dict[str, dict[str, float]]:
    named = len(SCENARIOS) * SEEDS
    outcome = outcome[named:].reshape(len(RANGE_DIFFICULTIES), RANGE_SEEDS)
    success = success[named:].reshape(len(RANGE_DIFFICULTIES), RANGE_SEEDS)
    out = {}
    for i, difficulty in enumerate(RANGE_DIFFICULTIES):
        stats = {"catch_rate": float(success[i].mean())}
        for code, name in enumerate(E.OUTCOMES):
            if code:
                stats[f"rate_{name}"] = float((outcome[i] == code).mean())
        out[range_key(difficulty)] = stats
    return out


def headline(stats: dict[str, dict[str, float]], worlds: dict[str, dict[str, float]] | None = None) -> dict[str, float]:
    """The numbers logged as val/*: means over in-training scenarios, plus one per scenario."""
    inside = [s.key for s in SCENARIOS if s.in_training]
    result = {"catch_rate": float(np.mean([stats[k]["catch_rate"] for k in inside]))}
    for key in ("miss_across", "contact_sink", "propellant_left"):
        vals = [stats[k][key] for k in inside if not np.isnan(stats[k][key])]
        if vals:
            result[key] = float(np.mean(vals))
    for sc in SCENARIOS:
        result[f"catch_rate_{sc.key}"] = stats[sc.key]["catch_rate"]
    if worlds:
        for key, w in worlds.items():
            result[f"catch_rate_range_{key}"] = w["catch_rate"]
        result["catch_rate_range"] = float(np.mean([w["catch_rate"] for w in worlds.values()]))
    return result

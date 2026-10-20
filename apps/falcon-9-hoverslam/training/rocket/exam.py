"""The fixed exam every checkpoint flies, and the flight recordings the viewer replays.

Every checkpoint meets exactly the same scenarios with exactly the same random seeds,
so differences between checkpoints come from the model alone.
"""

import json
from dataclasses import dataclass, replace
from pathlib import Path
from typing import Any

import jax
import jax.numpy as jnp
import numpy as np

from rocket import env as E
from rocket import physics, ppo
from rocket.params import COUNT, INDEX, NAMES, PARAMS, columns, vector


@dataclass(frozen=True)
class Scenario:
    key: str
    title: str
    overrides: dict[str, float]
    in_training: bool = True  # set from the training ranges below: False for conditions it never trains on


SCENARIOS: tuple[Scenario, ...] = (
    Scenario("calm", "Calm day", {"wind_speed": 0, "wave_height": 0.5, "swell_height": 0.3}),
    Scenario(
        "breezy",
        "Breezy",
        {"wind_speed": 9, "gust_strength": 3, "wave_height": 1.5, "turbulence": 0.8},
    ),
    Scenario(
        "shear",
        "Wind shear",
        {
            "wind_speed": 14,
            "wind_shear": 0.28,
            "wind_veer": 35,
            "gust_strength": 2,
            "wave_height": 1.5,
        },
    ),
    Scenario(
        "rough_sea",
        "Rough sea",
        {
            "wave_height": 4.5,
            "swell_height": 2.5,
            "wave_direction": 70,
            "wind_speed": 6,
        },
    ),
    Scenario(
        "storm",
        "Storm",
        {
            "rain": 0.9,
            "wind_speed": 18,
            "gust_strength": 9,
            "turbulence": 3,
            "updraft": 2,
            "wave_height": 5,
            "swell_height": 1,
        },
    ),
    Scenario(
        "microburst",
        "Microburst",
        {"microburst_chance": 1.0, "microburst_strength": 18, "wind_speed": 6},
    ),
    Scenario("low_fuel", "Low fuel", {"fuel_mass": 3300}),
    Scenario(
        "hot_approach",
        "Hot approach",
        {
            "start_offset": 650,
            "start_lateral_speed": 45,
            "start_tilt": 10,
            "start_spin": 4,
            "start_speed": 240,
        },
    ),
    Scenario(
        "degraded",
        "Degraded sensors",
        {
            "gps_noise": 3.5,
            "attitude_noise": 1.0,
            "sensor_latency": 0.15,
            "gps_dropout": 0.08,
            "thrust_noise": 0.04,
            "thrust_misalignment": 0.5,
            "actuator_noise": 0.06,
        },
    ),
    Scenario(
        "mars",
        "Mars (never trained)",
        {
            "gravity": 3.71,
            "air_density": 0.02,
            "scale_height": 11100,
            "start_speed": 120,
            "wave_height": 0,
        },
    ),
)


def inside_training(overrides: dict[str, float]) -> bool:
    """Whether a preset lies inside the training ranges (rocket.params.columns): training samples ranges only,
    so presets past them (gales, 4.5 m seas, a storm) are user and stress tests, not what the model trains for."""
    table = columns()
    return all(table[INDEX[n], 1] - 1e-6 <= v <= table[INDEX[n], 2] + 1e-6 for n, v in overrides.items())


SCENARIOS = tuple(replace(s, in_training=inside_training(s.overrides)) for s in SCENARIOS)

SEEDS = 24  # attempts per scenario for the statistics
# Besides the named scenarios, random worlds from the training range at fixed difficulties (statistics only,
# not filmed): progress beyond the hand-picked cases. Each checkpoint meets the same worlds.
RANGE_DIFFICULTIES = (0.5, 1.0)
RANGE_SEEDS = 120
RECORDED = 2  # attempts per scenario saved frame by frame
FRAME_EVERY = 2  # control steps per recorded frame (10 Hz)
STEPS = round(physics.MAX_TIME / physics.CONTROL_DT) + FRAME_EVERY
FRAMES = STEPS // FRAME_EVERY

FRAME_FIELDS = (
    "x", "y", "z", "qw", "qx", "qy", "qz", "vx", "vy", "vz",
    "thrust", "engine_on", "starting", "gimbal_x", "gimbal_y", "fin_x", "fin_y",
    "rcs_x", "rcs_y", "rcs_z", "fuel", "wind_x", "wind_y", "wind_z",
    "deck_x", "deck_y", "deck_z", "deck_roll", "deck_pitch", "contacts",
    "value", "confidence", "t", "outcome", "gps_out",
    "com_z", "phase0", "phase1", "phase2", "phase3", "slosh_x", "slosh_y", "legs",
)  # fmt: skip


def scenario_params() -> np.ndarray:
    return np.stack([vector(s.overrides) for s in SCENARIOS])


def range_key(difficulty: float) -> str:
    """How a random-world set is named in the records: d50 for difficulty 0.5."""
    return f"d{round(difficulty * 100)}"


def range_params() -> np.ndarray:
    """The random worlds of the exam, [len(RANGE_DIFFICULTIES) × RANGE_SEEDS, parameters], always the same."""
    table = jnp.asarray(columns())
    keys = jax.random.split(jax.random.PRNGKey(20261021), len(RANGE_DIFFICULTIES) * RANGE_SEEDS)
    difficulty = jnp.repeat(jnp.asarray(RANGE_DIFFICULTIES, jnp.float32), RANGE_SEEDS)
    return np.asarray(jax.vmap(lambda k, d: E.sample_params(k, table, d))(keys, difficulty))


def frame(env: E.Env, action: jax.Array, value: jax.Array, confidence: jax.Array) -> jax.Array:
    s = env.world
    deck = physics.deck_at(s.t, s)
    prm = s.params
    command = jnp.clip(action, -1, 1)
    wind = physics.wind_at(s.pos[2], s.t, s)
    return jnp.concatenate(
        [
            s.pos,
            s.quat,
            s.vel,
            jnp.array(
                [
                    s.engine_on * s.throttle,
                    s.engine_on,
                    (s.ignite_timer > 0).astype(jnp.float32),
                ]
            ),
            s.gimbal / jnp.deg2rad(physics.p_(prm, "gimbal_range")),
            s.fins,
            command[6:9] * (s.rcs_gas > 0),
            jnp.array([s.fuel / jnp.maximum(physics.p_(prm, "fuel_mass"), 1.0)]),
            wind,
            deck.centre,
            jnp.array(
                [
                    deck.roll,
                    deck.pitch,
                    s.contacts,
                    value,
                    confidence,
                    s.t,
                    env.outcome,
                    s.gps_out,
                ]
            ),
            jnp.array([physics.com_height_of(s)]),
            s.phases[:4],
            s.slosh[:2],
            jnp.array([physics.legs_seen(s)]),
        ]
    )


def final_info(env: E.Env) -> jax.Array:
    """(miss distance, impact speed, fuel left, seconds) of a finished attempt."""
    s = env.world
    deck = physics.deck_at(s.t, s)
    return jnp.array([jnp.linalg.norm((s.pos - deck.centre)[:2]), s.impact, s.fuel, s.t])


def make_exam(population: bool = False):
    """A jitted function (params, norm) -> (frames, outcome, info, ignition altitude, ignitions)."""
    named = len(SCENARIOS) * SEEDS
    table = jnp.asarray(np.concatenate([np.repeat(scenario_params(), SEEDS, axis=0), range_params()]))
    n = table.shape[0]
    keys = jnp.concatenate(
        [
            jax.random.split(jax.random.PRNGKey(20261019), named),
            jax.random.split(jax.random.PRNGKey(20261022), n - named),
        ]
    )

    def run(params: ppo.Params, norm: ppo.Normalizer):
        envs, obs = jax.vmap(E.reset)(keys, table)

        def body(carry, i):
            envs, obs, ended, ignition_alt, ignitions = carry
            obs_n = ppo.normalize(norm, obs)
            action = ppo.policy_mean(params, obs_n)
            value, logit = ppo.critic(params, obs_n)
            step_keys = jax.vmap(lambda k: jax.random.fold_in(k, i))(keys)
            new_envs, new_obs, _, _ = jax.vmap(E.step)(envs, action, step_keys)
            keep = lambda new, old: jnp.where(ended.reshape((-1,) + (1,) * (new.ndim - 1)), old, new)
            envs2 = jax.tree.map(keep, new_envs, envs)
            obs2 = keep(new_obs, obs)
            lit = (new_envs.world.engine_on > 0) & (envs.world.engine_on == 0) & ~ended
            height = new_envs.world.pos[:, 2] - physics.DECK_HEIGHT
            ignition_alt = jnp.where(lit & (ignition_alt < 0), height, ignition_alt)
            ignitions = ignitions + lit
            ended2 = ended | (envs2.outcome != E.FLYING)
            fr = jax.vmap(frame)(envs, action, value, jax.nn.sigmoid(logit))
            return (envs2, obs2, ended2, ignition_alt, ignitions), fr

        init = (envs, obs, jnp.zeros(n, bool), -jnp.ones(n), jnp.zeros(n))
        (envs, _, _, ignition_alt, ignitions), frames = jax.lax.scan(body, init, jnp.arange(STEPS))
        # Frames are [steps, envs, fields]; keep every FRAME_EVERY-th step of the recorded attempts.
        recorded = frames[::FRAME_EVERY, :named].reshape(FRAMES, len(SCENARIOS), SEEDS, -1)[:, :, :RECORDED]
        return (
            recorded.transpose(1, 2, 0, 3),
            envs.outcome,
            jax.vmap(final_info)(envs),
            ignition_alt,
            ignitions,
        )

    return jax.jit(jax.vmap(run) if population else run)


def summarise(outcome, info, ignition_alt, ignitions, table: np.ndarray) -> dict[str, dict[str, float]]:
    """Per-scenario statistics over all SEEDS attempts."""
    named = len(SCENARIOS) * SEEDS
    outcome = np.asarray(outcome)[:named].reshape(len(SCENARIOS), SEEDS)
    miss = np.asarray(info)[:named, 0].reshape(len(SCENARIOS), SEEDS)
    secs = np.asarray(info)[:named, 3].reshape(len(SCENARIOS), SEEDS)
    impact = np.asarray(info)[:named, 1].reshape(len(SCENARIOS), SEEDS)
    fuel = np.asarray(info)[:named, 2].reshape(len(SCENARIOS), SEEDS)
    ign_alt = np.asarray(ignition_alt)[:named].reshape(len(SCENARIOS), SEEDS)
    ign = np.asarray(ignitions)[:named].reshape(len(SCENARIOS), SEEDS)
    fuel0 = table[:, NAMES.index("fuel_mass")]  # one row per scenario
    out: dict[str, dict[str, float]] = {}
    for i, sc in enumerate(SCENARIOS):
        landed = outcome[i] == E.LANDED
        stats = {
            "landing_rate": float(landed.mean()),
            "miss_distance": float(miss[i][landed].mean()) if landed.any() else float("nan"),
            "touchdown_speed": float(impact[i][landed].mean()) if landed.any() else float("nan"),
            "fuel_left": float((fuel[i][landed] / fuel0[i]).mean()) if landed.any() else float("nan"),
            "flight_time": float(secs[i].mean()),
            "burn_altitude": float(ign_alt[i][ign_alt[i] >= 0].mean()) if (ign_alt[i] >= 0).any() else float("nan"),
            "ignitions": float(ign[i].mean()),
        }
        for code, name in enumerate(E.OUTCOMES):
            if code:
                stats[f"rate_{name}"] = float((outcome[i] == code).mean())
        out[sc.key] = stats
    return out


def summarise_range(outcome) -> dict[str, dict[str, float]]:
    """Landing and outcome rates of each random-world set."""
    outcome = np.asarray(outcome)[len(SCENARIOS) * SEEDS :].reshape(len(RANGE_DIFFICULTIES), RANGE_SEEDS)
    out = {}
    for i, difficulty in enumerate(RANGE_DIFFICULTIES):
        stats = {"landing_rate": float((outcome[i] == E.LANDED).mean())}
        for code, name in enumerate(E.OUTCOMES):
            if code:
                stats[f"rate_{name}"] = float((outcome[i] == code).mean())
        out[range_key(difficulty)] = stats
    return out


def headline(stats: dict[str, dict[str, float]], worlds: dict[str, dict[str, float]] | None = None) -> dict[str, float]:
    """The numbers logged as val/*: means over in-training scenarios, plus one per scenario."""
    inside = [s.key for s in SCENARIOS if s.in_training]
    result = {"landing_rate": float(np.mean([stats[k]["landing_rate"] for k in inside]))}
    for key in ("miss_distance", "touchdown_speed", "fuel_left"):
        vals = [stats[k][key] for k in inside if not np.isnan(stats[k][key])]
        if vals:
            result[key] = float(np.mean(vals))
    for sc in SCENARIOS:
        result[f"landing_rate_{sc.key}"] = stats[sc.key]["landing_rate"]
    if worlds:
        for key, w in worlds.items():
            result[f"landing_rate_range_{key}"] = w["landing_rate"]
        result["landing_rate_range"] = float(np.mean([w["landing_rate"] for w in worlds.values()]))
    return result


def policy_blob(params: ppo.Params, norm: ppo.Normalizer) -> tuple[bytes, list[dict]]:
    """Weights as one float32 blob plus a layout, so a browser can run the policy and critic."""
    parts: list[tuple[str, np.ndarray]] = [
        ("norm_mean", np.asarray(norm.mean)),
        ("norm_var", np.asarray(norm.var)),
    ]
    for net in ("actor", "critic"):
        for i, layer in enumerate(params[net]):
            parts.append((f"{net}.{i}.w", np.asarray(layer["w"])))
            parts.append((f"{net}.{i}.b", np.asarray(layer["b"])))
    # The exploration noise too, so a continued model starts from it, not from a guess (the browser ignores it).
    parts.append(("log_std", np.asarray(ppo.log_std_of(params))))
    layout, offset, blobs = [], 0, []
    for name, arr in parts:
        arr = arr.astype(np.float32)
        layout.append({"name": name, "shape": list(arr.shape), "offset": offset})
        offset += arr.size
        blobs.append(arr.ravel())
    return np.concatenate(blobs).tobytes(), layout


class Recorder:
    """Writes the flight log of one training run: index.json plus one binary file per exam."""

    def __init__(self, root: Path, run: str, config: dict):
        self.root = root
        self.root.mkdir(parents=True, exist_ok=True)
        self.index_path = root / "index.json"
        self.index: dict[str, Any]
        if self.index_path.exists():
            self.index = json.loads(self.index_path.read_text())
        else:
            self.index = {
                "run": run,
                "config": config,
                "frame_fields": list(FRAME_FIELDS),
                "frame_hz": 1.0 / (physics.CONTROL_DT * FRAME_EVERY),
                "frames": FRAMES,
                "recorded": RECORDED,
                "seeds": SEEDS,
                "range_exam": {"difficulties": list(RANGE_DIFFICULTIES), "seeds": RANGE_SEEDS},
                "params": [p.__dict__ for p in PARAMS],
                "scenarios": [
                    {
                        "key": s.key,
                        "title": s.title,
                        "in_training": s.in_training,
                        "params": dict(zip(NAMES, map(float, v))),
                    }
                    for s, v in zip(SCENARIOS, scenario_params())
                ],
                "exams": [],
            }
        assert len(NAMES) == COUNT

    def write(
        self,
        *,
        iteration: int,
        steps: int,
        seconds: float,
        difficulty: float,
        frames,
        stats,
        params,
        norm,
        worlds=None,
        levels: dict[str, float] | None = None,
    ):
        name = f"exam_{len(self.index['exams']):04d}"
        flights = np.asarray(frames, dtype=np.float32)
        (self.root / f"{name}.flights.bin").write_bytes(flights.tobytes())
        blob, layout = policy_blob(params, norm)
        (self.root / f"{name}.policy.bin").write_bytes(blob)
        self.index["policy_layout"] = layout
        self.index["exams"].append(
            {
                "name": name,
                "iteration": iteration,
                "steps": steps,
                "seconds": seconds,
                "difficulty": difficulty,
                **({"levels": levels} if levels else {}),
                "shape": list(flights.shape),
                "stats": clean(stats),
                **({"range": clean(worlds)} if worlds else {}),
            }
        )
        self.flush()

    def flush(self) -> None:
        tmp = self.index_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.index, allow_nan=False))
        tmp.replace(self.index_path)


def clean(stats: dict) -> dict:
    """Replace NaN by None so the index stays valid JSON."""
    return {
        k: {kk: (None if isinstance(vv, float) and np.isnan(vv) else vv) for kk, vv in v.items()}
        for k, v in stats.items()
    }

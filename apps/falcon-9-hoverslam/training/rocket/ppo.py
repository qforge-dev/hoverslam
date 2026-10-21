"""PPO for the landing task, entirely on the accelerator.

The critic has two heads: the usual value, and the model's own estimate of the chance
that this attempt ends in a landing ("confidence"), which the viewer shows live.
"""

from typing import Any, NamedTuple, cast

import jax
import jax.numpy as jnp
import optax

from rocket import env as E

Params = dict[str, Any]


class Config(NamedTuple):
    num_envs: int = 2048
    rollout: int = 64
    epochs: int = 4
    minibatches: int = 8
    lam: float = 0.95
    clip: float = 0.2
    value_coef: float = 0.5
    success_coef: float = 0.5
    reward_scale: float = 0.1
    max_grad_norm: float = 0.5
    hidden: int = 256


class Hyper(NamedTuple):
    """Settings that may differ between the agents of a population trained side by side on one GPU."""

    learning_rate: jax.Array
    entropy: jax.Array
    gamma: jax.Array
    curriculum_threshold: jax.Array  # raise a curriculum dial when this share of its probe attempts lands
    curriculum_step: jax.Array
    lr_decay: jax.Array  # the learning rate eases down to this share of itself by the end of the run (1: constant)
    dials: jax.Array  # 1: a curriculum dial per group of the world (env.CURRICULUM); 0: one dial for all of it


WARMUP_UPDATES = 1000  # optimizer updates (32 per iteration) before the full learning rate
PROBE_ATTEMPTS = 500  # probe attempts that end before a curriculum dial is judged
# The dials move as a band: none may be more than this above the slowest. A dial that runs ahead makes every other
# group's probe a test of everything at once: with the start easy, the sea, sensors, engine and booster raced to the
# top and start probes met them all at full strength; with the start leading, it raced to the top and sea probes
# met full-range starts. Either way the dial left behind never moved, and its group was never practised.
DIAL_BAND = 0.25

HYPER_DEFAULTS = {
    "learning_rate": 3e-4,
    "entropy": 1e-3,
    "gamma": E.GAMMA,  # the shaping in env.step is built for this discount
    "curriculum_threshold": 0.5,
    "curriculum_step": 0.01,
    "lr_decay": 1.0,
    "dials": 1.0,
}


def hyper_stack(variants: list[dict[str, float]]) -> Hyper:
    """One Hyper with a leading population axis, defaults filled in."""
    return Hyper(**{k: jnp.array([v.get(k, d) for v in variants], jnp.float32) for k, d in HYPER_DEFAULTS.items()})


# ---------------------------------------------------------------- networks


def _dense(key: jax.Array, n_in: int, n_out: int, scale: float) -> Params:
    w = jax.random.normal(key, (n_in, n_out)) * scale / jnp.sqrt(n_in)
    return {"w": w, "b": jnp.zeros(n_out)}


def init_params(key: jax.Array, hidden: int) -> Params:
    ks = jax.random.split(key, 6)
    return {
        "actor": [
            _dense(ks[0], E.OBS_SIZE, hidden, 1.4),
            _dense(ks[1], hidden, hidden, 1.4),
            _dense(ks[2], hidden, E.ACTION_SIZE, 0.01),
        ],
        "log_std": jnp.full(E.ACTION_SIZE, -1.0),
        "critic": [
            _dense(ks[3], E.OBS_SIZE, hidden, 1.4),
            _dense(ks[4], hidden, hidden, 1.4),
            _dense(ks[5], hidden, 2, 1.0),
        ],
    }


def mlp(layers: list[Params], x: jax.Array) -> jax.Array:
    for layer in layers[:-1]:
        x = jax.nn.silu(x @ layer["w"] + layer["b"])
    return x @ layers[-1]["w"] + layers[-1]["b"]


def policy_mean(params: Params, obs: jax.Array) -> jax.Array:
    return mlp(params["actor"], obs)


# The exploration noise is kept between 5% and half of the action range (actions are clipped to ±1). Unbounded above,
# an action the reward barely depends on let the entropy bonus grow its noise without limit: scratch6 reached a mean
# std of 1e8, the pilot learned to fly on saturated random actions, and its noise-free exams collapsed (74% to 2%).
# Below, too little noise lets an update's probability ratios overflow (a Super Heavy pilot's NaN; packages/rl).
# The bound is a projection after each update, not a clip inside the loss: a clip has no gradient, so a noise the
# entropy bonus had pushed to the cap could never come down again. cont7s's best had six of its ten actions (the
# gimbal and the fins among them) stuck at 0.5 for good, and continued training only declined from there.
LOG_STD_RANGE = (-3.0, -0.69)


def log_std_of(params: Params) -> jax.Array:
    return jnp.clip(params["log_std"], *LOG_STD_RANGE)


def critic(params: Params, obs: jax.Array) -> tuple[jax.Array, jax.Array]:
    """(value, success logit)."""
    out = mlp(params["critic"], obs)
    return out[..., 0], out[..., 1]


def log_prob(mean: jax.Array, log_std: jax.Array, action: jax.Array) -> jax.Array:
    z = (action - mean) / jnp.exp(log_std)
    return jnp.sum(-0.5 * z**2 - log_std - 0.5 * jnp.log(2 * jnp.pi), axis=-1)


# ---------------------------------------------------------------- observation normaliser


class Normalizer(NamedTuple):
    count: jax.Array
    mean: jax.Array
    var: jax.Array


def normalizer_init() -> Normalizer:
    return Normalizer(jnp.array(1e-4), jnp.zeros(E.OBS_SIZE), jnp.ones(E.OBS_SIZE))


def normalizer_update(n: Normalizer, batch: jax.Array) -> Normalizer:
    batch = batch.reshape(-1, E.OBS_SIZE)
    b_count = batch.shape[0]
    b_mean, b_var = batch.mean(0), batch.var(0)
    delta = b_mean - n.mean
    total = n.count + b_count
    mean = n.mean + delta * b_count / total
    m2 = n.var * n.count + b_var * b_count + delta**2 * n.count * b_count / total
    return Normalizer(total, mean, m2 / total)


def normalize(n: Normalizer, obs: jax.Array) -> jax.Array:
    return jnp.clip((obs - n.mean) / jnp.sqrt(n.var + 1e-8), -10, 10)


# ---------------------------------------------------------------- training state


class TrainState(NamedTuple):
    params: Params
    opt_state: Any
    norm: Normalizer
    envs: E.Env
    obs: jax.Array
    key: jax.Array
    difficulty: jax.Array  # (len(E.CURRICULUM),) the level of each curriculum dial
    probes: jax.Array  # (len(E.CURRICULUM), 2) probe attempts finished and landed since each dial was last judged
    ep_return: jax.Array  # running return of each environment's current episode


def make_optimizer(cfg: Config) -> optax.GradientTransformation:
    """Adam without its learning rate, which is applied per agent in the update."""
    return optax.chain(optax.clip_by_global_norm(cfg.max_grad_norm), optax.scale_by_adam(eps=1e-5))


def init_state(key: jax.Array, cfg: Config, table: jax.Array) -> TrainState:
    k_params, k_envs, k_sample, k_next = jax.random.split(key, 4)
    params = init_params(k_params, cfg.hidden)
    difficulty = jnp.zeros(len(E.CURRICULUM))
    prms = jax.vmap(E.sample_params, in_axes=(0, None, None))(
        jax.random.split(k_sample, cfg.num_envs), table, difficulty
    )
    envs, obs = jax.vmap(E.reset)(jax.random.split(k_envs, cfg.num_envs), prms)
    return TrainState(
        params=params,
        opt_state=make_optimizer(cfg).init(params),
        norm=normalizer_update(normalizer_init(), obs),
        envs=envs,
        obs=obs,
        key=k_next,
        difficulty=difficulty,
        probes=jnp.zeros((len(E.CURRICULUM), 2)),
        ep_return=jnp.zeros(cfg.num_envs),
    )


class Transition(NamedTuple):
    obs: jax.Array
    action: jax.Array
    logp: jax.Array
    value: jax.Array
    success_logit: jax.Array
    reward: jax.Array
    done: jax.Array
    landed: jax.Array


def update_dials(
    levels: jax.Array,
    probes: jax.Array,
    done: jax.Array,
    outcome: jax.Array,
    probe: jax.Array,
    threshold: jax.Array,
    step: jax.Array,
) -> tuple[jax.Array, jax.Array]:
    """The curriculum dials after a rollout: (levels, probe counts). Each dial is judged on its own probes alone,
    attempts with its group a notch above its level and every other group at or below theirs, once PROBE_ATTEMPTS
    of them have ended: up a step when more than `threshold` of them land, down half a step when landings fall
    well short (below threshold - 0.15), so a pilot the conditions outran can recover instead of collapsing. The dials
    stay in a band: none more than DIAL_BAND above the slowest."""
    groups = jnp.arange(levels.shape[0])
    mine = done[..., None] & (probe[..., None] == groups)
    ended = mine.reshape(-1, levels.shape[0]).sum(0)
    landed = (mine & (outcome == E.LANDED)[..., None]).reshape(-1, levels.shape[0]).sum(0)
    probes = probes + jnp.stack([ended, landed], axis=-1)
    judged = probes[:, 0] >= PROBE_ATTEMPTS
    rate = probes[:, 1] / jnp.maximum(probes[:, 0], 1)
    up = judged & (rate > threshold)
    down = judged & (rate < threshold - 0.15)
    levels = jnp.where(up, jnp.minimum(levels + step, 1.0), levels)
    levels = jnp.where(down, jnp.maximum(levels - 0.5 * step, 0.0), levels)
    levels = jnp.minimum(levels, levels.min() + DIAL_BAND)
    return levels, jnp.where(judged[:, None], 0.0, probes)


def make_iteration(cfg: Config, table: jax.Array, focus: E.Focus | None = None):
    """One PPO iteration for a whole population: each agent collects a rollout, then updates.

    The returned function takes (TrainState, Hyper) with a leading population axis on both.
    """
    optimizer = make_optimizer(cfg)
    step_all = jax.vmap(
        lambda env, action, key, table, difficulty, dials: E.step_autoreset(
            env, action, key, table, difficulty, focus, dials
        ),
        in_axes=(0, 0, 0, None, None, None),
    )

    def rollout_step(carry, _, dials):
        ts: TrainState = carry
        key, k_act, k_env = jax.random.split(ts.key, 3)
        obs_n = normalize(ts.norm, ts.obs)
        mean = policy_mean(ts.params, obs_n)
        log_std = log_std_of(ts.params)
        action = mean + jnp.exp(log_std) * jax.random.normal(k_act, mean.shape)
        logp = log_prob(mean, log_std, action)
        value, s_logit = critic(ts.params, obs_n)
        out = step_all(ts.envs, action, jax.random.split(k_env, cfg.num_envs), table, ts.difficulty, dials)
        ep_return = ts.ep_return + out.reward
        record = (
            Transition(
                obs_n,
                action,
                logp,
                value,
                s_logit,
                out.reward * cfg.reward_scale,
                out.done,
                out.landed_ok,
            ),
            (out.done, out.outcome, ep_return, out.info, ts.obs, out.probe),
        )
        ts = ts._replace(
            envs=out.env,
            obs=out.obs,
            key=key,
            ep_return=jnp.where(out.done, 0.0, ep_return),
        )
        return ts, record

    def advantages(tr: Transition, last_value: jax.Array, last_success: jax.Array, gamma: jax.Array):
        def back(carry, x):
            gae, next_value, s_gae, next_success = carry
            t: Transition = x
            not_done = 1.0 - t.done
            delta = t.reward + gamma * next_value * not_done - t.value
            gae = delta + gamma * cfg.lam * not_done * gae
            p = jax.nn.sigmoid(t.success_logit)
            s_delta = t.landed + next_success * not_done - p
            s_gae = s_delta + cfg.lam * not_done * s_gae
            return (gae, t.value, s_gae, p), (gae, s_gae + p)

        init = (
            jnp.zeros_like(last_value),
            last_value,
            jnp.zeros_like(last_value),
            last_success,
        )
        _, (adv, success_target) = jax.lax.scan(back, init, tr, reverse=True)
        return adv, adv + tr.value, jnp.clip(success_target, 0.0, 1.0)

    def loss_fn(params, batch, entropy_coef):
        tr, adv, ret, s_target = batch
        mean = policy_mean(params, tr.obs)
        logp = log_prob(mean, params["log_std"], tr.action)
        ratio = jnp.exp(logp - tr.logp)
        adv_n = (adv - adv.mean()) / (adv.std() + 1e-8)
        policy_loss = -jnp.minimum(ratio * adv_n, jnp.clip(ratio, 1 - cfg.clip, 1 + cfg.clip) * adv_n).mean()
        value, s_logit = critic(params, tr.obs)
        value_loss = 0.5 * ((value - ret) ** 2).mean()
        success_loss = optax.sigmoid_binary_cross_entropy(s_logit, s_target).mean()
        entropy = jnp.sum(params["log_std"] + 0.5 * jnp.log(2 * jnp.pi * jnp.e))
        total = policy_loss + cfg.value_coef * value_loss + cfg.success_coef * success_loss - entropy_coef * entropy
        return total, (
            policy_loss,
            value_loss,
            success_loss,
            entropy,
            jnp.abs(ratio - 1).mean(),
        )

    def iteration(ts: TrainState, hyper: Hyper, progress: jax.Array, train_actor: jax.Array):
        """One rollout and update; `progress` (0..1) is how far through its budget the run is. With `train_actor`
        false only the critic learns: a continued model's critic first re-learns its values under a new reward
        or discount, so its misjudgements don't knock the pilot off what it can already do."""
        # A cosine from the full learning rate down to lr_decay of it at the end of the run.
        schedule = hyper.lr_decay + (1 - hyper.lr_decay) * 0.5 * (1 + jnp.cos(jnp.pi * jnp.clip(progress, 0.0, 1.0)))
        ts, (tr, (done, outcome, ep_return, info, raw_obs, probe)) = jax.lax.scan(
            lambda c, x: rollout_step(c, x, hyper.dials), ts, None, cfg.rollout
        )
        last_value, last_logit = critic(ts.params, normalize(ts.norm, ts.obs))
        adv, ret, s_target = advantages(tr, last_value, jax.nn.sigmoid(last_logit), hyper.gamma)

        batch_size = cfg.rollout * cfg.num_envs
        flat = jax.tree.map(lambda x: x.reshape((batch_size,) + x.shape[2:]), (tr, adv, ret, s_target))

        def epoch(carry, key):
            params, opt_state = carry
            perm = jax.random.permutation(key, batch_size).reshape(cfg.minibatches, -1)

            def minibatch(carry, idx):
                params, opt_state = carry
                mb = jax.tree.map(lambda x: x[idx], flat)
                grads, aux = jax.grad(loss_fn, has_aux=True)(params, mb, hyper.entropy)
                on = train_actor.astype(jnp.float32)
                grads = {
                    **grads,
                    "actor": jax.tree.map(lambda g: g * on, grads["actor"]),
                    "log_std": grads["log_std"] * on,
                }
                updates, opt_state = optimizer.update(grads, opt_state, params)
                # Ramp the step size up over the first updates: a fresh Adam state takes full-size steps at
                # once, which knocks a trained network (a continued model) off its peak.
                warmup = jnp.minimum(optax.tree_utils.tree_get(opt_state, "count") / WARMUP_UPDATES, 1.0)
                updates = jax.tree.map(lambda u: -hyper.learning_rate * schedule * warmup * u, updates)
                # Never apply a non-finite step: skip it, keeping the network as it was.
                finite = jnp.all(jnp.array([jnp.all(jnp.isfinite(u)) for u in jax.tree.leaves(updates)]))
                updates = jax.tree.map(lambda u: jnp.where(finite, u, 0.0), updates)
                params = cast(Params, optax.apply_updates(params, updates))
                params = {**params, "log_std": log_std_of(params)}  # projected back into its range
                return (params, opt_state), aux

            return jax.lax.scan(minibatch, (params, opt_state), perm)

        key, k_epochs = jax.random.split(ts.key)
        (params, opt_state), aux = jax.lax.scan(
            epoch, (ts.params, ts.opt_state), jax.random.split(k_epochs, cfg.epochs)
        )
        policy_loss, value_loss, success_loss, entropy, ratio_dev = jax.tree.map(jnp.mean, aux)

        finished = done.sum()
        landed = (outcome == E.LANDED).sum()
        landing_rate = landed / jnp.maximum(finished, 1)
        # Self-paced curriculum: a dial per group of the world's parameters, each judged on its own probes.
        dial_levels, probes = update_dials(
            ts.difficulty, ts.probes, done, outcome, probe, hyper.curriculum_threshold, hyper.curriculum_step
        )
        # One dial for all: up when enough of every attempt lands, down when landings fall well short.
        one = ts.difficulty.mean()
        up = (finished > 0) & (landing_rate > hyper.curriculum_threshold)
        down = (finished > 0) & (landing_rate < hyper.curriculum_threshold - 0.15)
        one = jnp.where(up, jnp.minimum(one + hyper.curriculum_step, 1.0), one)
        one = jnp.where(down, jnp.maximum(one - 0.5 * hyper.curriculum_step, 0.0), one)
        difficulty = jnp.where(hyper.dials > 0.5, dial_levels, jnp.full_like(ts.difficulty, one))
        outcomes = jnp.stack([(outcome == code).sum() for code in range(1, len(E.OUTCOMES))]) / jnp.maximum(finished, 1)
        metrics = {
            "episodes": finished,
            "landing_rate": landing_rate,
            "return": jnp.where(done, ep_return, 0.0).sum() / jnp.maximum(finished, 1),
            "miss_distance": jnp.where(done & (outcome == E.LANDED), info[..., 0], 0.0).sum() / jnp.maximum(landed, 1),
            "touchdown_speed": jnp.where(done & (outcome == E.LANDED), info[..., 1], 0.0).sum()
            / jnp.maximum(landed, 1),
            "difficulty": ts.difficulty.mean(),
            **{f"level_{name}": ts.difficulty[g] for g, name in enumerate(E.CURRICULUM)},
            "policy_loss": policy_loss,
            "value_loss": value_loss,
            "success_loss": success_loss,
            "entropy": entropy,
            "ratio_deviation": ratio_dev,
            "action_std": jnp.exp(log_std_of(params)).mean(),
            "learning_rate": hyper.learning_rate * schedule,
            "outcomes": outcomes,
        }
        ts = ts._replace(
            params=params,
            opt_state=opt_state,
            norm=normalizer_update(ts.norm, raw_obs),
            key=key,
            difficulty=difficulty,
            probes=probes,
        )
        return ts, metrics

    return jax.jit(jax.vmap(iteration, in_axes=(0, 0, None, None)))

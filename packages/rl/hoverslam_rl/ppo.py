"""PPO for any mission, entirely on the accelerator. Generalised from Falcon 9's rocket/ppo.py.

The critic has two heads: the usual value, and the model's own estimate of the chance that this attempt succeeds
("confidence"), which the viewer shows live.
"""

import math
from typing import Any, NamedTuple, cast

import jax
import jax.numpy as jnp
import optax

from hoverslam_rl.task import Mix, Task, slider_paces, step_autoreset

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
    curriculum_evidence: int = 0  # probe attempts a slider pools before it is judged (0: CURRICULUM_EVIDENCE)


class Hyper(NamedTuple):
    """Settings that may differ between the agents of a population trained side by side on one GPU."""

    learning_rate: jax.Array
    entropy: jax.Array
    gamma: jax.Array
    curriculum_threshold: jax.Array  # raise difficulty when this share of training attempts succeeds
    curriculum_step: jax.Array
    lr_decay: jax.Array  # the learning rate eases down to this share of itself by the end of the run (1: constant)
    full_missions: jax.Array  # up to this share of attempts fly the whole real mission (Mix.full; 0: none)
    max_noise: jax.Array  # the exploration noise's ceiling (action standard deviation), at most LOG_STD_RANGE's
    epochs: jax.Array  # passes over each batch, at most Config.epochs: fewer move the policy less per batch
    bounds: jax.Array  # weight of the cost on the policy's mean action beyond the +-1 the actuators take


WARMUP_UPDATES = 1000  # optimizer updates (32 per iteration) before the full learning rate
# The exploration noise stays within this range (log of the action standard deviation, 0.05 to 0.5). Unbounded, it
# can shrink until a policy update's probability ratios overflow, and one such update fills the network with NaN (it
# happened to a Super Heavy pilot four hours into training). Above 0.5 on actions clipped to +-1, a pilot can come to
# fly on saturated random actions: the noisy training attempts still succeed while the noise-free pilot (the one the
# exams and the website fly) falls apart (Falcon 9: 74% -> 2% in 30 minutes, its noise grown without bound).
LOG_STD_RANGE = (-3.0, -0.69)
# Sliders never fall below this share of the highest level they reached: a bad stretch slows the curriculum instead
# of sending the pilot back to the start, where it would unlearn what it had mastered.
CURRICULUM_FLOOR = 0.8
# No slider may run more than this above the slowest: they move as a band. From short, easy starts the weather, the
# vehicle and the catch's limits barely matter, so their sliders raced to 1 while the start lagged; every attempt then
# met everything at full strength at once and pilots collapsed, unlearning what they had mastered (three Super Heavy
# pilots, 20-35 minutes in). A slider left behind now holds the others back (as Falcon 9's dials).
CURRICULUM_BAND = 0.25


def keep_in_band(difficulty: jax.Array, peak: jax.Array) -> tuple[jax.Array, jax.Array]:
    """(difficulty, peak) per slider, each held within CURRICULUM_BAND of the slowest slider."""
    cap = jnp.min(difficulty) + CURRICULUM_BAND
    return jnp.minimum(difficulty, cap), jnp.minimum(peak, cap)
DEFAULT_MIX = Mix()
# Probe attempts a slider pools, over as many iterations as it takes, before its level may move. With the few dozen
# an iteration brings, chance alone cleared the bar many times a minute (a few iterations run every second): sliders
# ratcheted up past what the pilot could fly, up to 1 within minutes, and the pilot unlearnt what it had mastered. A
# thousand attempts measure a success rate to about ±1.5%.
CURRICULUM_EVIDENCE = 1000

HYPER_DEFAULTS = {
    "learning_rate": 3e-4,
    "entropy": 1e-3,
    "gamma": 0.995,
    "curriculum_threshold": 0.5,
    "curriculum_step": 0.01,
    "lr_decay": 1.0,
    "full_missions": DEFAULT_MIX.full,
    "max_noise": math.exp(LOG_STD_RANGE[1]),
    "epochs": float(Config().epochs),
    "bounds": 0.0,
}


def hyper_stack(variants: list[dict[str, float]]) -> Hyper:
    """One Hyper with a leading population axis, defaults filled in."""
    return Hyper(**{k: jnp.array([v.get(k, d) for v in variants], jnp.float32) for k, d in HYPER_DEFAULTS.items()})


# ---------------------------------------------------------------- networks


def _dense(key: jax.Array, n_in: int, n_out: int, scale: float) -> Params:
    w = jax.random.normal(key, (n_in, n_out)) * scale / jnp.sqrt(n_in)
    return {"w": w, "b": jnp.zeros(n_out)}


def init_params(key: jax.Array, hidden: int, obs_size: int, action_size: int) -> Params:
    ks = jax.random.split(key, 6)
    return {
        "actor": [
            _dense(ks[0], obs_size, hidden, 1.4),
            _dense(ks[1], hidden, hidden, 1.4),
            _dense(ks[2], hidden, action_size, 0.01),
        ],
        "log_std": jnp.full(action_size, -1.0),
        "critic": [
            _dense(ks[3], obs_size, hidden, 1.4),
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


def normalizer_init(obs_size: int) -> Normalizer:
    return Normalizer(jnp.array(1e-4), jnp.zeros(obs_size), jnp.ones(obs_size))


def normalizer_update(n: Normalizer, batch: jax.Array) -> Normalizer:
    batch = batch.reshape(-1, n.mean.shape[-1])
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
    envs: Any
    obs: jax.Array
    key: jax.Array
    difficulty: jax.Array  # (sliders,) the curriculum's level on each slider
    peak: jax.Array  # (sliders,) the highest level each slider reached
    tags: jax.Array  # (num_envs,) what each environment's attempt is: a probed slider, -1 review, sliders full mission
    ep_return: jax.Array  # running return of each environment's current episode
    probe_won: jax.Array  # (sliders,) probe attempts that succeeded since each slider was last judged
    probe_flown: jax.Array  # (sliders,) probe attempts flown since each slider was last judged


def make_optimizer(cfg: Config) -> optax.GradientTransformation:
    """Adam without its learning rate, which is applied per agent in the update. A NaN gradient (a bad minibatch) is
    zeroed before it can reach the weights."""
    return optax.chain(optax.zero_nans(), optax.clip_by_global_norm(cfg.max_grad_norm), optax.scale_by_adam(eps=1e-5))


def clean(x: jax.Array, bound: float) -> jax.Array:
    """Finite values only, whatever an environment produced."""
    return jnp.clip(jnp.nan_to_num(x, nan=0.0, posinf=bound, neginf=-bound), -bound, bound)


def init_state(key: jax.Array, cfg: Config, table: jax.Array, task: Task) -> TrainState:
    k_params, k_envs, k_sample, k_next = jax.random.split(key, 4)
    params = init_params(k_params, cfg.hidden, task.obs_size, task.action_size)
    sliders = len(task.group_names)
    prms = jax.vmap(task.sample_params, in_axes=(0, None, None))(jax.random.split(k_sample, cfg.num_envs), table, jnp.zeros(()))
    envs, obs = jax.vmap(task.reset)(jax.random.split(k_envs, cfg.num_envs), prms)
    return TrainState(
        params=params,
        opt_state=make_optimizer(cfg).init(params),
        norm=normalizer_update(normalizer_init(task.obs_size), clean(obs, 1e3)),
        envs=envs,
        obs=obs,
        key=k_next,
        difficulty=jnp.zeros(sliders),
        peak=jnp.zeros(sliders),
        tags=jnp.full(cfg.num_envs, -1, jnp.int32),
        ep_return=jnp.zeros(cfg.num_envs),
        probe_won=jnp.zeros(sliders),
        probe_flown=jnp.zeros(sliders),
    )


class Transition(NamedTuple):
    obs: jax.Array
    action: jax.Array
    logp: jax.Array
    value: jax.Array
    success_logit: jax.Array
    reward: jax.Array
    done: jax.Array
    success: jax.Array


def make_iteration(cfg: Config, table: jax.Array, task: Task, mix: Mix = DEFAULT_MIX):
    """One PPO iteration for a whole population: each agent collects a rollout, then updates.

    The returned function takes (TrainState, Hyper, progress) with a leading population axis on the first two.
    """
    optimizer = make_optimizer(cfg)
    sliders = len(task.group_names)
    step_all = jax.vmap(lambda e, g, a, k, t, d, f: step_autoreset(task, e, g, a, k, t, d, mix, f), in_axes=(0, 0, 0, 0, None, None, None))

    def rollout_step(carry, full):
        ts: TrainState = carry
        key, k_act, k_env = jax.random.split(ts.key, 3)
        raw = clean(ts.obs, 1e3)
        obs_n = normalize(ts.norm, raw)
        mean = policy_mean(ts.params, obs_n)
        log_std = log_std_of(ts.params)
        action = mean + jnp.exp(log_std) * jax.random.normal(k_act, mean.shape)
        logp = log_prob(mean, log_std, action)
        value, s_logit = critic(ts.params, obs_n)
        out = step_all(ts.envs, ts.tags, action, jax.random.split(k_env, cfg.num_envs), table, ts.difficulty, full)
        reward = clean(out.reward, 1e3)
        ep_return = ts.ep_return + reward
        record = (
            Transition(obs_n, action, logp, value, s_logit, reward * cfg.reward_scale, out.done, out.success),
            (out.done, out.outcome, out.success, ep_return, clean(out.info, 1e6), raw, out.tag),
        )
        ts = ts._replace(envs=out.env, obs=out.obs, key=key, tags=out.next_tag, ep_return=jnp.where(out.done, 0.0, ep_return))
        return ts, record

    def advantages(tr: Transition, last_value: jax.Array, last_success: jax.Array, gamma: jax.Array):
        def back(carry, x):
            gae, next_value, s_gae, next_success = carry
            t: Transition = x
            not_done = 1.0 - t.done
            delta = t.reward + gamma * next_value * not_done - t.value
            gae = delta + gamma * cfg.lam * not_done * gae
            p = jax.nn.sigmoid(t.success_logit)
            s_delta = t.success + next_success * not_done - p
            s_gae = s_delta + cfg.lam * not_done * s_gae
            return (gae, t.value, s_gae, p), (gae, s_gae + p)

        init = (jnp.zeros_like(last_value), last_value, jnp.zeros_like(last_value), last_success)
        _, (adv, success_target) = jax.lax.scan(back, init, tr, reverse=True)
        return adv, adv + tr.value, jnp.clip(success_target, 0.0, 1.0)

    def loss_fn(params, batch, entropy_coef, bounds_coef):
        tr, adv, ret, s_target = batch
        mean = policy_mean(params, tr.obs)
        log_std = log_std_of(params)
        logp = log_prob(mean, log_std, tr.action)
        ratio = jnp.exp(jnp.clip(logp - tr.logp, -20.0, 20.0))
        adv_n = (adv - adv.mean()) / (adv.std() + 1e-8)
        policy_loss = -jnp.minimum(ratio * adv_n, jnp.clip(ratio, 1 - cfg.clip, 1 + cfg.clip) * adv_n).mean()
        value, s_logit = critic(params, tr.obs)
        value_loss = 0.5 * ((value - ret) ** 2).mean()
        success_loss = optax.sigmoid_binary_cross_entropy(s_logit, s_target).mean()
        entropy = jnp.sum(log_std + 0.5 * jnp.log(2 * jnp.pi * jnp.e))
        # Actions are clipped to +-1. A mean beyond that makes every noisy sample the same clipped command, so the
        # attempts say nothing about it: it drifts on unchecked, and the steering it stands for is lost (Super Heavy
        # pilots' grid-fin means wandered to +-9 and the pilots unlearned their sideways control). Cost it back in.
        beyond = jnp.maximum(jnp.abs(mean) - 1.0, 0.0)
        bounds = jnp.sum(beyond**2, axis=-1).mean()
        total = policy_loss + cfg.value_coef * value_loss + cfg.success_coef * success_loss - entropy_coef * entropy + bounds_coef * bounds
        saturated = (beyond > 0).mean()
        return total, (policy_loss, value_loss, success_loss, entropy, jnp.abs(ratio - 1).mean(), saturated)

    def iteration(ts: TrainState, hyper: Hyper, progress: jax.Array):
        """One rollout and update; `progress` (0..1) is how far through its budget the run is."""
        # A cosine from the full learning rate down to lr_decay of it at the end of the run.
        schedule = hyper.lr_decay + (1 - hyper.lr_decay) * 0.5 * (1 + jnp.cos(jnp.pi * jnp.clip(progress, 0.0, 1.0)))
        ts, (tr, (done, outcome, success, ep_return, info, raw_obs, tag)) = jax.lax.scan(rollout_step, ts, jnp.full(cfg.rollout, mix.full_share(ts.peak, hyper.full_missions)))
        last_value, last_logit = critic(ts.params, normalize(ts.norm, clean(ts.obs, 1e3)))
        adv, ret, s_target = advantages(tr, last_value, jax.nn.sigmoid(last_logit), hyper.gamma)

        batch_size = cfg.rollout * cfg.num_envs
        flat = jax.tree.map(lambda x: x.reshape((batch_size,) + x.shape[2:]), (tr, adv, ret, s_target))

        def epoch(carry, x):
            params, opt_state = carry
            key, number = x
            perm = jax.random.permutation(key, batch_size).reshape(cfg.minibatches, -1)

            def minibatch(carry, idx):
                params, opt_state = carry
                before = (params, opt_state)
                mb = jax.tree.map(lambda x: x[idx], flat)
                grads, aux = jax.grad(loss_fn, has_aux=True)(params, mb, hyper.entropy, hyper.bounds)
                updates, opt_state = optimizer.update(grads, opt_state, params)
                # Ramp the step size up over the first updates: a fresh Adam state takes full-size steps at once,
                # which knocks a trained network (a continued model) off its peak.
                warmup = jnp.minimum(optax.tree_utils.tree_get(opt_state, "count") / WARMUP_UPDATES, 1.0)
                updates = jax.tree.map(lambda u: -hyper.learning_rate * schedule * warmup * u, updates)
                updated = cast(Params, optax.apply_updates(params, updates))
                # Keep the noise parameter itself in range, so it can always be pulled back from its bound.
                ceiling = jnp.minimum(jnp.log(hyper.max_noise), LOG_STD_RANGE[1])
                updated = {**updated, "log_std": jnp.clip(updated["log_std"], LOG_STD_RANGE[0], ceiling)}
                # Passes beyond this agent's own number change nothing (the population shares one compiled loop).
                kept = jax.tree.map(lambda new, old: jnp.where(number < hyper.epochs, new, old), (updated, opt_state), before)
                return kept, aux

            return jax.lax.scan(minibatch, (params, opt_state), perm)

        key, k_epochs = jax.random.split(ts.key)
        passes = (jax.random.split(k_epochs, cfg.epochs), jnp.arange(cfg.epochs, dtype=jnp.float32))
        (params, opt_state), aux = jax.lax.scan(epoch, (ts.params, ts.opt_state), passes)
        policy_loss, value_loss, success_loss, entropy, ratio_dev, saturated = jax.tree.map(jnp.mean, aux)

        finished = done.sum()
        succeeded = success.sum()
        success_rate = succeeded / jnp.maximum(finished, 1)
        # Each slider moves on its own, by how its probe attempts (its level a notch above, the others at theirs)
        # fare, pooled until CURRICULUM_EVIDENCE of them have flown: up when enough succeed, a little down when they
        # fall well short, but never below CURRICULUM_FLOOR of its peak. Then its count starts again. The
        # full-mission attempts show how the pilot does on the real thing.
        def rate_of(t):
            mine = done & (tag == t)
            return (mine & (success > 0)).sum() / jnp.maximum(mine.sum(), 1), mine.sum()

        def won_of(t):
            return (done & (tag == t) & (success > 0)).sum()

        probe_rates, probe_counts = jax.vmap(rate_of)(jnp.arange(sliders))
        pooled_won = ts.probe_won + jax.vmap(won_of)(jnp.arange(sliders))
        pooled_flown = ts.probe_flown + probe_counts
        judged = pooled_flown >= (cfg.curriculum_evidence or CURRICULUM_EVIDENCE)
        pooled = pooled_won / jnp.maximum(pooled_flown, 1)
        up = judged & (pooled > hyper.curriculum_threshold)
        down = judged & (pooled < hyper.curriculum_threshold - 0.1)
        step = hyper.curriculum_step * slider_paces(task)
        difficulty = jnp.where(up, jnp.minimum(ts.difficulty + step, 1.0), ts.difficulty)
        difficulty = jnp.where(down, jnp.maximum(ts.difficulty - 0.5 * step, CURRICULUM_FLOOR * ts.peak), difficulty)
        difficulty, peak = keep_in_band(difficulty, jnp.maximum(ts.peak, difficulty))
        pooled_won, pooled_flown = jnp.where(judged, 0.0, pooled_won), jnp.where(judged, 0.0, pooled_flown)
        full_rate, full_count = rate_of(sliders)
        outcomes = jnp.stack([(outcome == code).sum() for code in range(1, len(task.outcomes))]) / jnp.maximum(finished, 1)
        won = (done & (success > 0))[..., None]
        info_means = jnp.where(won, info, 0.0).sum((0, 1)) / jnp.maximum(succeeded, 1)
        metrics = {
            "episodes": finished,
            f"{task.success}_rate": success_rate,
            f"{task.success}_rate_full_mission": full_rate,
            "full_mission_attempts": full_count,
            "full_mission_share": mix.full_share(ts.peak, hyper.full_missions),
            "return": jnp.where(done, ep_return, 0.0).sum() / jnp.maximum(finished, 1),
            "difficulty": ts.difficulty.mean(),
            "difficulties": ts.difficulty,
            "probe_rates": probe_rates,
            "policy_loss": policy_loss,
            "value_loss": value_loss,
            "success_loss": success_loss,
            "entropy": entropy,
            "ratio_deviation": ratio_dev,
            "saturated": saturated,
            "action_std": jnp.exp(log_std_of(params)).mean(),
            "learning_rate": hyper.learning_rate * schedule,
            "outcomes": outcomes,
            "info": info_means,
        }
        ts = ts._replace(
            params=params,
            opt_state=opt_state,
            norm=normalizer_update(ts.norm, raw_obs),
            key=key,
            difficulty=difficulty,
            peak=peak,
            probe_won=pooled_won,
            probe_flown=pooled_flown,
        )
        return ts, metrics

    return jax.jit(jax.vmap(iteration, in_axes=(0, 0, None)))

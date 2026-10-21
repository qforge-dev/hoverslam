"""PPO for any mission, entirely on the accelerator.

The critic has two heads: the usual value, and the model's own estimate of the chance that this attempt succeeds
("confidence"), which the viewer shows live.
"""

import math
from typing import Any, NamedTuple, cast

import jax
import jax.numpy as jnp
import optax

from hoverslam_rl.curriculum import (  # noqa: F401 (the curriculum's constants, re-exported)
    CURRICULUM_BAND,
    CURRICULUM_EVIDENCE,
    CURRICULUM_FLOOR,
    Levels,
    Mix,
    keep_in_band,
)
from hoverslam_rl.task import Guards, Task, step_autoreset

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
    curriculum_evidence: int = 0  # probe attempts a slider pools before it is judged (0: the curriculum's own)


# Settings that may differ between the agents of a population trained side by side on one GPU: name -> one value per
# agent. Which there are is the mission's (Task.hyper; HYPER_DEFAULTS by default); the optional ones below change the
# update only when present.
Hyper = dict[str, jax.Array]


WARMUP_UPDATES = 1000  # optimizer updates (32 per iteration) before the full learning rate
# The exploration noise stays within this range (log of the action standard deviation, 0.05 to 0.5). Unbounded, it
# can shrink until a policy update's probability ratios overflow, and one such update fills the network with NaN (it
# happened to a Super Heavy pilot four hours into training). Above 0.5 on actions clipped to +-1, a pilot can come to
# fly on saturated random actions: the noisy training attempts still succeed while the noise-free pilot (the one the
# exams and the website fly) falls apart (Falcon 9: 74% -> 2% in 30 minutes, its noise grown without bound).
LOG_STD_RANGE = (-3.0, -0.69)
DEFAULT_MIX = Mix()

HYPER_DEFAULTS = {
    "learning_rate": 3e-4,
    "entropy": 1e-3,
    "gamma": 0.995,
    "curriculum_threshold": 0.5,  # raise difficulty when this share of training attempts succeeds
    "curriculum_step": 0.01,
    "lr_decay": 1.0,  # the learning rate eases down to this share of itself by the end of the run (1: constant)
    "full_missions": DEFAULT_MIX.full,  # up to this share of attempts fly the whole real mission (Mix.full; 0: none)
    # Optional:
    "max_noise": math.exp(LOG_STD_RANGE[1]),  # the exploration noise's ceiling (action standard deviation), at most LOG_STD_RANGE's
    "epochs": float(Config().epochs),  # passes over each batch, at most Config.epochs: fewer move the policy less per batch
    "bounds": 0.0,  # weight of the cost on the policy's mean action beyond the +-1 the actuators take
}


def hyper_defaults(task: Task) -> dict[str, float]:
    """The settings the agents of TASK start from."""
    return HYPER_DEFAULTS if task.hyper is None else task.hyper


def hyper_stack(variants: list[dict[str, float]], defaults: dict[str, float] | None = None) -> Hyper:
    """One Hyper with a leading population axis, DEFAULTS (HYPER_DEFAULTS when None) filled in."""
    return {k: jnp.array([v.get(k, d) for v in variants], jnp.float32) for k, d in (defaults or HYPER_DEFAULTS).items()}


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


def make_optimizer(cfg: Config, guards: Guards | None = None) -> optax.GradientTransformation:
    """Adam without its learning rate, which is applied per agent in the update; NaN gradients zeroed first when the
    guards (the package's by default) ask."""
    nans = (optax.zero_nans(),) if (guards or Guards()).zero_nan_gradients else ()
    return optax.chain(*nans, optax.clip_by_global_norm(cfg.max_grad_norm), optax.scale_by_adam(eps=1e-5))


def clean(x: jax.Array, bound: float) -> jax.Array:
    """Finite values only, whatever an environment produced."""
    return jnp.clip(jnp.nan_to_num(x, nan=0.0, posinf=bound, neginf=-bound), -bound, bound)


def cleaner(guards: Guards):
    """clean, when the guards clean what environments return; else nothing."""
    return clean if guards.clean_inputs else lambda x, bound: x


def init_state(key: jax.Array, cfg: Config, table: jax.Array, task: Task) -> TrainState:
    k_params, k_envs, k_sample, k_next = jax.random.split(key, 4)
    params = init_params(k_params, cfg.hidden, task.obs_size, task.action_size)
    sliders = len(task.group_names)
    prms = jax.vmap(task.sample_params, in_axes=(0, None, None))(jax.random.split(k_sample, cfg.num_envs), table, jnp.zeros(()))
    envs, obs = jax.vmap(task.reset)(jax.random.split(k_envs, cfg.num_envs), prms)
    return TrainState(
        params=params,
        opt_state=make_optimizer(cfg, task.guards).init(params),
        norm=normalizer_update(normalizer_init(task.obs_size), cleaner(task.guards)(obs, 1e3)),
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


def make_iteration(cfg: Config, table: jax.Array, task: Task):
    """One PPO iteration for a whole population: each agent collects a rollout, then updates.

    The returned function takes (TrainState, Hyper, progress, train_actor=True) with a leading population axis on the
    first two.
    """
    guards = task.guards
    optimizer = make_optimizer(cfg, guards)
    clean_ = cleaner(guards)
    curriculum = task.curriculum
    step_all = jax.vmap(lambda e, g, a, k, t, d, s: step_autoreset(task, e, g, a, k, t, d, s), in_axes=(0, 0, 0, 0, None, None, None))

    def rollout_step(carry, setting):
        ts: TrainState = carry
        key, k_act, k_env = jax.random.split(ts.key, 3)
        raw = clean_(ts.obs, 1e3)
        obs_n = normalize(ts.norm, raw)
        mean = policy_mean(ts.params, obs_n)
        log_std = log_std_of(ts.params)
        action = mean + jnp.exp(log_std) * jax.random.normal(k_act, mean.shape)
        logp = log_prob(mean, log_std, action)
        value, s_logit = critic(ts.params, obs_n)
        out = step_all(ts.envs, ts.tags, action, jax.random.split(k_env, cfg.num_envs), table, ts.difficulty, setting)
        reward = clean_(out.reward, 1e3)
        ep_return = ts.ep_return + reward
        record = (
            Transition(obs_n, action, logp, value, s_logit, reward * cfg.reward_scale, out.done, out.success),
            (out.done, out.outcome, out.success, ep_return, clean_(out.info, 1e6), raw, out.tag),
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

    def loss_fn(params, batch, hyper: Hyper):
        tr, adv, ret, s_target = batch
        mean = policy_mean(params, tr.obs)
        log_std = log_std_of(params) if guards.clip_noise_in_loss else params["log_std"]
        logp = log_prob(mean, log_std, tr.action)
        ratio = jnp.exp(jnp.clip(logp - tr.logp, -20.0, 20.0) if guards.bound_ratios else logp - tr.logp)
        adv_n = (adv - adv.mean()) / (adv.std() + 1e-8)
        policy_loss = -jnp.minimum(ratio * adv_n, jnp.clip(ratio, 1 - cfg.clip, 1 + cfg.clip) * adv_n).mean()
        value, s_logit = critic(params, tr.obs)
        value_loss = 0.5 * ((value - ret) ** 2).mean()
        success_loss = optax.sigmoid_binary_cross_entropy(s_logit, s_target).mean()
        entropy = jnp.sum(log_std + 0.5 * jnp.log(2 * jnp.pi * jnp.e))
        total = policy_loss + cfg.value_coef * value_loss + cfg.success_coef * success_loss - hyper["entropy"] * entropy
        # Actions are clipped to +-1. A mean beyond that makes every noisy sample the same clipped command, so the
        # attempts say nothing about it: it drifts on unchecked, and the steering it stands for is lost (Super Heavy
        # pilots' grid-fin means wandered to +-9 and the pilots unlearned their sideways control). Cost it back in.
        beyond = jnp.maximum(jnp.abs(mean) - 1.0, 0.0)
        if "bounds" in hyper:
            total = total + hyper["bounds"] * jnp.sum(beyond**2, axis=-1).mean()
        saturated = (beyond > 0).mean()
        return total, (policy_loss, value_loss, success_loss, entropy, jnp.abs(ratio - 1).mean(), saturated)

    def iteration(ts: TrainState, hyper: Hyper, progress: jax.Array, train_actor: jax.Array):
        """One rollout and update; `progress` (0..1) is how far through its budget the run is. With `train_actor`
        false only the critic learns: a continued model's critic first re-learns its values under a new reward or
        discount, so its misjudgements don't knock the pilot off what it can already do."""
        # A cosine from the full learning rate down to lr_decay of it at the end of the run.
        schedule = hyper["lr_decay"] + (1 - hyper["lr_decay"]) * 0.5 * (1 + jnp.cos(jnp.pi * jnp.clip(progress, 0.0, 1.0)))
        setting = jnp.full(cfg.rollout, curriculum.setting(ts.peak, hyper))
        ts, (tr, (done, outcome, success, ep_return, info, raw_obs, tag)) = jax.lax.scan(rollout_step, ts, setting)
        last_value, last_logit = critic(ts.params, normalize(ts.norm, clean_(ts.obs, 1e3)))
        adv, ret, s_target = advantages(tr, last_value, jax.nn.sigmoid(last_logit), hyper["gamma"])

        batch_size = cfg.rollout * cfg.num_envs
        flat = jax.tree.map(lambda x: x.reshape((batch_size,) + x.shape[2:]), (tr, adv, ret, s_target))
        # The noise parameter is kept in its range after every update, so it can always be pulled back from its bound.
        ceiling = jnp.minimum(jnp.log(hyper["max_noise"]), LOG_STD_RANGE[1]) if "max_noise" in hyper else LOG_STD_RANGE[1]

        def epoch(carry, x):
            params, opt_state = carry
            key, number = x
            perm = jax.random.permutation(key, batch_size).reshape(cfg.minibatches, -1)

            def minibatch(carry, idx):
                params, opt_state = carry
                before = (params, opt_state)
                mb = jax.tree.map(lambda x: x[idx], flat)
                grads, aux = jax.grad(loss_fn, has_aux=True)(params, mb, hyper)
                on = train_actor.astype(jnp.float32)
                grads = {**grads, "actor": jax.tree.map(lambda g: g * on, grads["actor"]), "log_std": grads["log_std"] * on}
                updates, opt_state = optimizer.update(grads, opt_state, params)
                # Ramp the step size up over the first updates: a fresh Adam state takes full-size steps at once,
                # which knocks a trained network (a continued model) off its peak.
                warmup = jnp.minimum(optax.tree_utils.tree_get(opt_state, "count") / WARMUP_UPDATES, 1.0)
                updates = jax.tree.map(lambda u: -hyper["learning_rate"] * schedule * warmup * u, updates)
                if guards.skip_nonfinite:
                    finite = jnp.all(jnp.array([jnp.all(jnp.isfinite(u)) for u in jax.tree.leaves(updates)]))
                    updates = jax.tree.map(lambda u: jnp.where(finite, u, 0.0), updates)
                updated = cast(Params, optax.apply_updates(params, updates))
                updated = {**updated, "log_std": jnp.clip(updated["log_std"], LOG_STD_RANGE[0], ceiling)}
                if "epochs" not in hyper:
                    return (updated, opt_state), aux
                # Passes beyond this agent's own number change nothing (the population shares one compiled loop).
                kept = jax.tree.map(lambda new, old: jnp.where(number < hyper["epochs"], new, old), (updated, opt_state), before)
                return kept, aux

            return jax.lax.scan(minibatch, (params, opt_state), perm)

        key, k_epochs = jax.random.split(ts.key)
        passes = (jax.random.split(k_epochs, cfg.epochs), jnp.arange(cfg.epochs, dtype=jnp.float32))
        (params, opt_state), aux = jax.lax.scan(epoch, (ts.params, ts.opt_state), passes)
        policy_loss, value_loss, success_loss, entropy, ratio_dev, saturated = jax.tree.map(jnp.mean, aux)

        finished = done.sum()
        succeeded = success.sum()
        levels, judged = curriculum.judge(
            Levels(ts.difficulty, ts.peak, ts.probe_won, ts.probe_flown), done, success, tag, hyper, task, cfg.curriculum_evidence
        )
        outcomes = jnp.stack([(outcome == code).sum() for code in range(1, len(task.outcomes))]) / jnp.maximum(finished, 1)
        won = (done & (success > 0))[..., None]
        info_means = jnp.where(won, info, 0.0).sum((0, 1)) / jnp.maximum(succeeded, 1)
        metrics = {
            "episodes": finished,
            f"{task.success}_rate": succeeded / jnp.maximum(finished, 1),
            "return": jnp.where(done, ep_return, 0.0).sum() / jnp.maximum(finished, 1),
            "difficulty": ts.difficulty.mean(),
            **judged,
            "policy_loss": policy_loss,
            "value_loss": value_loss,
            "success_loss": success_loss,
            "entropy": entropy,
            "ratio_deviation": ratio_dev,
            **({"saturated": saturated} if "bounds" in hyper else {}),
            "action_std": jnp.exp(log_std_of(params)).mean(),
            "learning_rate": hyper["learning_rate"] * schedule,
            "outcomes": outcomes,
            "info": info_means,
        }
        ts = ts._replace(
            params=params,
            opt_state=opt_state,
            norm=normalizer_update(ts.norm, raw_obs),
            key=key,
            difficulty=levels.difficulty,
            peak=levels.peak,
            probe_won=levels.won,
            probe_flown=levels.flown,
        )
        return ts, metrics

    compiled = jax.jit(jax.vmap(iteration, in_axes=(0, 0, None, None)))

    def run(ts: TrainState, hyper: Hyper, progress: jax.Array, train_actor: jax.Array | bool = True):
        return compiled(ts, hyper, progress, jnp.asarray(train_actor, jnp.bool_))

    return run

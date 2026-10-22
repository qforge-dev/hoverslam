"""The Labqoat entry points' settings: every pilot asks only for settings the trainer knows."""

from app import CONTINUE, SCRATCH, VARIANTS
from rocket.task import HYPER_DEFAULTS


def test_every_lineup_uses_known_settings():
    for agent in [*VARIANTS.values(), *CONTINUE.values(), *(a for a, _ in SCRATCH.values())]:
        assert set(agent) <= set(HYPER_DEFAULTS), agent


def test_the_scratch_lineup():
    assert list(SCRATCH) == [
        "base",
        "decay",
        "big",
        "decay-seed2",
        "simple",
        "dials",
        "dials-decay",
        "dials-decay-capped",
    ]
    assert {label: hidden for label, (_, hidden) in SCRATCH.items()} == {
        "base": 256,
        "decay": 256,
        "big": 512,
        "decay-seed2": 256,
        "simple": 256,
        "dials": 256,
        "dials-decay": 256,
        "dials-decay-capped": 256,
    }
    assert SCRATCH["dials-decay"][0] == SCRATCH["dials"][0] | {"lr_decay": 0.1}  # dials, easing down
    assert SCRATCH["dials-decay-capped"][0] == SCRATCH["dials-decay"][0] | {"max_noise": 0.2}  # and the noise held low
    assert SCRATCH["decay"] == SCRATCH["decay-seed2"]  # the same pilot, another seed
    assert "lr_decay" not in SCRATCH["base"][0]
    for agent, _ in SCRATCH.values():
        assert agent["curriculum_threshold"] == 0.3 and agent["curriculum_step"] == 0.02


def test_scratch_passes_the_rollout_shape_and_lambda_on_with_trains_defaults():
    import inspect

    import app

    scratch = inspect.signature(app.scratch.local).parameters
    targeted = inspect.signature(app.continue_targeted.local).parameters
    train = inspect.signature(app.train.local).parameters
    for name in ("rollout", "num_envs", "lam"):
        assert scratch[name].default == train[name].default
        assert targeted[name].default == train[name].default


def test_the_gentle_capped_continuation_matches_the_capped_pilot_at_its_final_rate():
    import pytest

    import app

    trained, _ = SCRATCH["dials-decay-capped"]
    gentle = app.CONTINUE["dials-capped-gentle"]
    assert {k: v for k, v in gentle.items() if k != "learning_rate"} == trained
    assert gentle["learning_rate"] == pytest.approx(3e-4 * trained["lr_decay"])
    assert app.STRONG_WIND["wind_speed"][1] > 12.0  # past the training range, which stays as it is


def test_the_capped_pilot_keeps_its_noise_at_or_below_its_ceiling():
    import jax
    import jax.numpy as jnp
    import numpy as np
    from rud_rl import ppo

    from rocket import task as falcon
    from rocket.params import columns

    agent, _ = SCRATCH["dials-decay-capped"]
    cfg = ppo.Config(num_envs=16, rollout=4, minibatches=2, hidden=8)
    table = jnp.asarray(columns())
    iteration = ppo.make_iteration(cfg, table, falcon.TASK)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, falcon.TASK))(jax.random.split(jax.random.PRNGKey(0), 1))
    hyper = ppo.hyper_stack([agent | {"entropy": 10.0}], falcon.HYPER_DEFAULTS)  # a strong push towards more noise
    for _ in range(3):
        ts, _ = iteration(ts, hyper, jnp.float32(0.0), jnp.bool_(True))
    assert np.all(np.exp(np.asarray(ts.params["log_std"][0])) <= agent["max_noise"] + 1e-5)

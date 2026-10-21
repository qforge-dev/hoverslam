"""The Labqoat entry points' settings: every pilot asks only for settings the trainer knows."""

from app import CONTINUE, SCRATCH, VARIANTS
from rocket.task import HYPER_DEFAULTS


def test_every_lineup_uses_known_settings():
    for agent in [*VARIANTS.values(), *CONTINUE.values(), *(a for a, _ in SCRATCH.values())]:
        assert set(agent) <= set(HYPER_DEFAULTS), agent


def test_the_scratch_lineup():
    assert list(SCRATCH) == ["base", "decay", "big", "decay-seed2", "simple", "dials", "dials-decay"]
    assert {label: hidden for label, (_, hidden) in SCRATCH.items()} == {
        "base": 256,
        "decay": 256,
        "big": 512,
        "decay-seed2": 256,
        "simple": 256,
        "dials": 256,
        "dials-decay": 256,
    }
    assert SCRATCH["dials-decay"][0] == SCRATCH["dials"][0] | {"lr_decay": 0.1}  # dials, easing down
    assert SCRATCH["decay"] == SCRATCH["decay-seed2"]  # the same pilot, another seed
    assert "lr_decay" not in SCRATCH["base"][0]
    for agent, _ in SCRATCH.values():
        assert agent["curriculum_threshold"] == 0.3 and agent["curriculum_step"] == 0.02


def test_scratch_passes_the_rollout_shape_and_lambda_on_with_trains_defaults():
    import inspect

    import app

    scratch = inspect.signature(app.scratch.local).parameters
    train = inspect.signature(app.train.local).parameters
    for name in ("rollout", "num_envs", "lam"):
        assert scratch[name].default == train[name].default

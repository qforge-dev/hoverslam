"""Training details: exam snapshots carry the exploration noise, and targeted practice on weak spots."""

import json

import jax
import jax.numpy as jnp
import numpy as np
import pytest

from rocket import env, exam, ppo
from rocket.params import INDEX, columns
from rocket.train import load_warm_start


def test_exam_snapshots_carry_the_exploration_noise_and_continuations_use_it(tmp_path):
    params = ppo.init_params(jax.random.PRNGKey(0), 16)
    params["log_std"] = jnp.full(env.ACTION_SIZE, -1.7)
    blob, layout = exam.policy_blob(params, ppo.normalizer_init())
    assert any(p["name"] == "log_std" for p in layout)
    (tmp_path / "exam_0000.policy.bin").write_bytes(blob)
    entry = {"name": "exam_0000", "difficulty": 0.5, "steps": 10, "seconds": 1.0}
    (tmp_path / "index.json").write_text(json.dumps({"exams": [entry], "policy_layout": layout}))
    warm = load_warm_start(tmp_path, "exam_0000", None)
    assert np.asarray(warm.params["log_std"]) == pytest.approx(np.full(env.ACTION_SIZE, -1.7))
    # An explicit value still wins; snapshots from before carry none and fall back to -2.2.
    assert float(load_warm_start(tmp_path, "exam_0000", np.full(env.ACTION_SIZE, -2.0)).params["log_std"][0]) == -2.0
    old = [p for p in layout if p["name"] != "log_std"]
    (tmp_path / "index.json").write_text(json.dumps({"exams": [entry], "policy_layout": old}))
    assert float(load_warm_start(tmp_path, "exam_0000", None).params["log_std"][0]) == pytest.approx(-2.2)


WEAK = {"start_offset": [300.0, 700.0], "wind_speed": [6.0, 20.0], "wave_height": [3.0, 5.0]}


def draw(share: float, n: int = 3000) -> tuple[np.ndarray, np.ndarray]:
    focus = env.make_focus(WEAK, share)
    base = jnp.asarray(env.sample_params(jax.random.PRNGKey(1), jnp.asarray(columns()), jnp.float32(0.3)))
    keys = jax.random.split(jax.random.PRNGKey(2), n)
    return np.asarray(base), np.asarray(jax.vmap(lambda k: env.focus_params(k, base, focus))(keys))


def test_targeted_practice_sets_one_weak_factor_to_its_hard_range():
    base, drawn = draw(share=1.0)
    changed = drawn != base
    assert (changed.sum(1) == 1).all()  # exactly one factor per attempt
    for name, (lo, hi) in WEAK.items():
        picked = changed[:, INDEX[name]]
        assert 0.25 < picked.mean() < 0.42  # each weak factor about a third of the time
        values = drawn[picked, INDEX[name]]
        assert (values >= lo - 1e-4).all() and (values <= hi + 1e-4).all()
    others = [i for i in range(base.size) if i not in {INDEX[n] for n in WEAK}]
    assert (drawn[:, others] == base[others]).all()


def test_targeted_practice_takes_its_share_of_attempts():
    base, drawn = draw(share=0.25)
    assert (drawn != base).any(axis=1).mean() == pytest.approx(0.25, abs=0.03)
    base, drawn = draw(share=0.0)
    assert (drawn == base).all()


def test_targeted_practice_refuses_unknown_or_inverted_ranges():
    with pytest.raises(KeyError):
        env.make_focus({"wind": [0, 1]}, 0.5)
    with pytest.raises(ValueError):
        env.make_focus({"wind_speed": [10, 5]}, 0.5)


def test_without_a_focus_episodes_start_exactly_as_before():
    p = jnp.asarray(env.sample_params(jax.random.PRNGKey(3), jnp.asarray(columns()), jnp.float32(0.5)))
    e, _ = env.reset(jax.random.PRNGKey(4), p)
    a = jnp.zeros(env.ACTION_SIZE)
    table = jnp.asarray(columns())
    plain = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, jnp.float32(0.5))
    none = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, jnp.float32(0.5), None)
    for x, y in zip(jax.tree.leaves(plain), jax.tree.leaves(none)):
        assert (np.asarray(x) == np.asarray(y)).all()


def test_the_weak_spots_lie_inside_the_training_ranges():
    from app import GENTLE, WEAK_SPOTS

    train = columns()
    for name, (lo, hi) in WEAK_SPOTS.items():
        assert train[INDEX[name], 1] <= lo <= hi <= train[INDEX[name], 2], name
    assert set(GENTLE) <= set(ppo.HYPER_DEFAULTS)

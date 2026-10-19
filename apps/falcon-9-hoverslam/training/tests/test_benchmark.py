"""The benchmark must be the same test every time: fixed worlds and seeds, honest confidence intervals, and
fingerprints that tell when two scores cannot be compared."""

import json

import jax
import jax.numpy as jnp
import numpy as np
import pytest

from rocket import benchmark, exam, ppo
from rocket.params import columns


def test_the_suite_is_every_trained_scenario_plus_the_full_range():
    keys = [k for k, _ in benchmark.suite()]
    assert keys == [s.key for s in exam.SCENARIOS if s.in_training] + ["full_range"]
    assert "mars" not in keys


def test_suite_worlds_are_fixed_and_full_range_spans_the_training_ranges():
    a, b = benchmark.suite_params(50), benchmark.suite_params(50)
    assert (a == b).all()
    full = a[-50:]
    table = columns()
    assert len({tuple(row) for row in full}) == 50  # every attempt its own world
    assert (full >= table[:, 1] - 1e-4).all() and (full <= table[:, 2] + 1e-4).all()


def test_fingerprints_are_stable_and_change_with_the_suite():
    assert benchmark.fingerprints(50) == benchmark.fingerprints(50)
    assert benchmark.fingerprints(50)["suite"] != benchmark.fingerprints(60)["suite"]


def test_wilson_interval():
    lo, hi = benchmark.wilson(50, 100)
    assert (lo, hi) == pytest.approx((0.404, 0.596), abs=1e-3)
    lo, hi = benchmark.wilson(0, 500)
    assert lo == 0 and hi == pytest.approx(0.0076, abs=2e-4)
    assert benchmark.wilson(500, 500)[1] == pytest.approx(1)


def test_the_same_pilot_scores_the_same_every_time():
    params = ppo.init_params(jax.random.PRNGKey(0), 32)
    norm = ppo.normalizer_init()
    bench = benchmark.Benchmark(attempts=4)
    first, second = bench(params, norm), bench(params, norm)
    assert first == second
    assert benchmark.comparable(first, second)
    assert set(first["scenarios"]) == {k for k, _ in benchmark.suite()}
    assert 0 <= first["score"] <= 1


def fake_run(tmp_path, rates):
    keys = [s.key for s in exam.SCENARIOS]
    exams = [{"name": f"exam_{i:04d}", "stats": {k: {"landing_rate": r} for k in keys}} for i, r in enumerate(rates)]
    index = {"exams": exams, "scenarios": [{"key": s.key, "in_training": s.in_training} for s in exam.SCENARIOS]}
    (tmp_path / "index.json").write_text(json.dumps(index))
    return index


def test_candidates_are_the_best_by_training_exams_plus_the_last(tmp_path):
    index = fake_run(tmp_path, [0.0, 0.1, 0.5, 0.6, 0.5, 0.1, 0.0, 0.2])
    assert benchmark.candidates(index, 2) == ["exam_0003", "exam_0004", "exam_0007"]


def test_mark_best_records_the_winner(tmp_path):
    fake_run(tmp_path, [0.1, 0.2, 0.3])
    results = [
        {"policy": f"{tmp_path.name}/exam_0001", "score": 0.4, "ci95": [0.3, 0.5], "worst": "storm", "version": "v1",
         "attempts": 4, "fingerprints": {}, "scenarios": {"calm": {"landing_rate": 0.4}}},
        {"policy": f"{tmp_path.name}/exam_0002", "score": 0.2, "ci95": [0.1, 0.3], "worst": "storm", "version": "v1",
         "attempts": 4, "fingerprints": {}, "scenarios": {"calm": {"landing_rate": 0.2}}},
    ]  # fmt: skip
    winner = benchmark.mark_best(tmp_path, results)
    assert winner["policy"].endswith("exam_0001")
    index = json.loads((tmp_path / "index.json").read_text())
    assert index["best_exam"] == 1
    assert index["benchmark"]["score"] == 0.4
    assert json.loads((tmp_path / "benchmark.json").read_text())["best"].endswith("exam_0001")


def test_pilots_from_older_physics_are_refused(tmp_path):
    blob, layout = exam.policy_blob(ppo.init_params(jax.random.PRNGKey(0), 8), ppo.normalizer_init())
    layout = [dict(entry) for entry in layout]
    (tmp_path / "index.json").write_text(json.dumps({"policy_layout": layout}))
    (tmp_path / "exam_0000.policy.bin").write_bytes(blob)
    assert benchmark.load_policy(tmp_path / "exam_0000.policy.bin")[1].mean.shape == (43,)
    old = np.frombuffer(blob, np.float32)
    shrunk = [{**e, "shape": [42]} if e["name"] in ("norm_mean", "norm_var") else e for e in layout]
    (tmp_path / "index.json").write_text(json.dumps({"policy_layout": shrunk}))
    (tmp_path / "exam_0000.policy.bin").write_bytes(old.tobytes())
    with pytest.raises(ValueError, match="42 inputs"):
        benchmark.load_policy(tmp_path / "exam_0000.policy.bin")


def test_the_learning_rate_eases_down_over_the_run_when_asked():
    cfg = ppo.Config(num_envs=8, rollout=2, minibatches=2, hidden=8)
    iteration = ppo.make_iteration(cfg, jnp.asarray(columns()))
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, jnp.asarray(columns())))(jax.random.split(jax.random.PRNGKey(0), 2))
    hyper = ppo.hyper_stack([{"learning_rate": 3e-4}, {"learning_rate": 3e-4, "lr_decay": 0.1}])

    def rate(progress: float) -> np.ndarray:
        return np.asarray(iteration(ts, hyper, jnp.float32(progress))[1]["learning_rate"])

    assert rate(0.0) == pytest.approx([3e-4, 3e-4])
    assert rate(0.5) == pytest.approx([3e-4, 3e-4 * 0.55])
    assert rate(1.0) == pytest.approx([3e-4, 3e-5])  # constant unless asked

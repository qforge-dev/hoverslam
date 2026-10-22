"""The benchmark must be the same test every time and cover the whole training range: fixed worlds and seeds,
sweeps from edge to edge, honest confidence intervals, fingerprints that tell when scores cannot be compared,
and every number reported as Labqoat test metrics."""

import hashlib
import json
import math

import jax
import jax.numpy as jnp
import numpy as np
import pytest
from rud_rl import ppo
from rud_rl.recorder import policy_blob

from rocket import benchmark, env, exam
from rocket import task as T
from rocket.params import BY_NAME, ENVELOPE, INDEX, INTEGERS, columns, vector

TRAIN = columns()  # (easy, lo, hi) per parameter
LADDER = columns(benchmark.LADDER_RANGES)  # the table suite v2's ladder draws from


@pytest.fixture(scope="module")
def suite() -> benchmark.Suite:
    return benchmark.build_suite()


def rows(suite: benchmark.Suite, part: str, key: str | None = None) -> np.ndarray:
    groups = [g for g in suite.groups if g.part == part and (key is None or g.key == key)]
    return np.concatenate([suite.table[g.start : g.stop] for g in groups])


# ---------------------------------------------------------------- what it flies


def test_the_suite_has_its_four_parts_at_full_size(suite):
    parts = {p: len(rows(suite, p)) for p in ("realistic", "ladder", "sweep", "scenario")}
    trained = sum(s.in_training for s in exam.SCENARIOS)
    assert parts == {"realistic": 4000, "ladder": 20000, "sweep": 14 * 8 * 100, "scenario": trained * 500}
    assert suite.attempts == sum(parts.values())
    assert [g.key for g in suite.groups if g.part == "scenario"] == [s.key for s in exam.SCENARIOS if s.in_training]


def test_at_full_difficulty_every_parameter_spans_its_whole_training_range(suite):
    top = rows(suite, "ladder", "1")
    lo, hi = LADDER[:, 1], LADDER[:, 2]
    assert (top >= lo - 1e-4).all() and (top <= hi + 1e-4).all()
    ranged = hi > lo
    # 5000 uniform draws reach within 1% of both edges of every ranged parameter.
    span = (hi - lo)[ranged]
    assert ((top.min(0)[ranged] - lo[ranged]) / span < 0.01).all()
    assert ((hi[ranged] - top.max(0)[ranged]) / span < 0.01).all()


def test_lower_rungs_stay_between_easy_and_the_range(suite):
    continuous = [i for i in range(LADDER.shape[0]) if i not in {INDEX[n] for n in INTEGERS}]  # whole numbers round
    for difficulty in (0.25, 0.5, 0.75):
        block = rows(suite, "ladder", f"{difficulty:g}")[:, continuous]
        easy, lo, hi = LADDER[continuous, 0], LADDER[continuous, 1], LADDER[continuous, 2]
        expected_lo = easy + difficulty * (np.minimum(lo, easy) - easy)
        expected_hi = easy + difficulty * (np.maximum(hi, easy) - easy)
        assert (block >= np.minimum(expected_lo, expected_hi) - 1e-3).all()
        assert (block <= np.maximum(expected_lo, expected_hi) + 1e-3).all()


def test_sweeps_run_each_factor_edge_to_edge_with_everything_else_nominal(suite):
    nominal = vector()
    for name in benchmark.SWEEPS:
        levels = [g for g in suite.groups if g.part == "sweep" and g.key.startswith(f"{name}@")]
        assert len(levels) == benchmark.SWEEP_LEVELS
        assert levels[0].level == pytest.approx(BY_NAME[name].lo)
        assert levels[-1].level == pytest.approx(BY_NAME[name].hi)
        for g in levels:
            block = suite.table[g.start : g.stop]
            assert block[:, INDEX[name]] == pytest.approx(g.level)
            others = np.delete(block, INDEX[name], axis=1)
            assert (others == np.delete(nominal, INDEX[name])).all()


def test_sweeps_reach_past_the_training_envelope_to_measure_its_edges(suite):
    past = [name for name in benchmark.SWEEPS if name in ENVELOPE and BY_NAME[name].hi > ENVELOPE[name][1]]
    assert {"wind_speed", "wave_height", "start_offset"} <= set(past)
    for name in past:
        top = max(g.level for g in suite.groups if g.part == "sweep" and g.key.startswith(f"{name}@"))
        assert top > ENVELOPE[name][1]


def test_realistic_worlds_stay_in_their_bands(suite):
    block = rows(suite, "realistic")
    nominal = vector()
    for name, (lo, hi) in benchmark.REALISTIC.items():
        column = block[:, INDEX[name]]
        assert (column >= lo - 1e-3).all() and (column <= hi + 1e-3).all()
        assert column.std() > 0  # drawn, not fixed
    untouched = [i for i in range(block.shape[1]) if i not in {INDEX[n] for n in benchmark.REALISTIC}]
    assert (block[:, untouched] == nominal[untouched]).all()


def test_the_suite_and_its_fingerprints_never_change(suite):
    again = benchmark.build_suite()
    assert (again.table == suite.table).all()
    assert benchmark.fingerprints(again) == benchmark.fingerprints(suite)
    assert benchmark.fingerprints(benchmark.build_suite(0.01))["suite"] != benchmark.fingerprints(suite)["suite"]


def test_suite_v2_stays_the_same_whatever_the_training_ranges():
    # Suite v2 as first fixed: widening training (072f776) once changed its ladder, which draws from the training
    # table; benchmark.LADDER_RANGES keeps it as it was.
    assert hashlib.sha256(np.asarray(benchmark.build_suite().table).tobytes()).hexdigest()[:16] == "c3c4e00a451e0eac"


# ---------------------------------------------------------------- how it scores


def test_wilson_interval():
    assert benchmark.wilson(50, 100) == pytest.approx((0.404, 0.596), abs=1e-3)
    lo, hi = benchmark.wilson(0, 500)
    assert lo == 0 and hi == pytest.approx(0.0076, abs=2e-4)
    assert benchmark.wilson(500, 500)[1] == pytest.approx(1)


def test_the_score_is_the_mean_of_realistic_and_ladder_with_an_honest_interval():
    small = benchmark.build_suite(0.05)
    n = small.attempts
    outcome = np.full(n, env.CRASHED)
    real = next(g for g in small.groups if g.part == "realistic")
    outcome[real.start : real.stop] = env.LANDED  # every realistic attempt lands, no ladder attempt does
    result = benchmark.score(small, outcome, np.zeros((n, 4)), np.ones(n))
    assert result["realistic"]["landing_rate"] == 1 and result["ladder_rate"] == 0
    assert result["score"] == pytest.approx(0.5)
    assert result["ci95"] == pytest.approx([0.5, 0.5])  # no variance in either part
    assert result["realistic"]["rate_crashed"] == 0 and result["ladder"]["1"]["rate_crashed"] == 1
    assert set(result["sweeps"]) == set(benchmark.SWEEPS)


def test_the_same_pilot_scores_the_same_however_the_attempts_are_chunked():
    params = ppo.init_params(jax.random.PRNGKey(0), 16, env.OBS_SIZE, env.ACTION_SIZE)
    norm = ppo.normalizer_init(env.OBS_SIZE)
    whole = benchmark.Benchmark(scale=0.005)
    chunked = benchmark.Benchmark(scale=0.005, chunk=37)  # padding in the last chunk must not leak in
    first, second = whole(params, norm), chunked(params, norm)
    assert first == second == whole(params, norm)
    assert benchmark.comparable(first, second)
    assert 0 <= first["score"] <= 1


# ---------------------------------------------------------------- picking and marking checkpoints


def fake_run(tmp_path, rates, worlds=None):
    keys = [s.key for s in exam.SCENARIOS]
    exams = [{"name": f"exam_{i:04d}", "stats": {k: {"landing_rate": r} for k in keys}} for i, r in enumerate(rates)]
    for e, w in zip(exams, worlds or []):
        e["range"] = {"d50": {"landing_rate": w}, "d100": {"landing_rate": w}}
    index = {"exams": exams, "scenarios": [{"key": s.key, "in_training": s.in_training} for s in exam.SCENARIOS]}
    (tmp_path / "index.json").write_text(json.dumps(index))
    return index


def test_candidates_are_the_best_by_training_exams_plus_the_last(tmp_path):
    index = fake_run(tmp_path, [0.0, 0.1, 0.5, 0.6, 0.5, 0.1, 0.0, 0.2])
    assert benchmark.candidates(index, 2) == ["exam_0003", "exam_0004", "exam_0007"]


def test_candidates_count_the_exams_random_worlds_too(tmp_path):
    # Equal on the named scenarios; checkpoints 2-4 do far better in random worlds.
    index = fake_run(tmp_path, [0.5] * 7, worlds=[0.0, 0.0, 0.9, 0.9, 0.9, 0.0, 0.0])
    assert benchmark.candidates(index, 1)[0] == "exam_0003"


def test_mark_best_records_the_winner(tmp_path):
    fake_run(tmp_path, [0.1, 0.2, 0.3])
    small = benchmark.build_suite(0.01)
    outcome = np.full(small.attempts, env.LANDED)
    base = benchmark.score(small, outcome, np.zeros((small.attempts, 4)), np.ones(small.attempts))
    meta = {"version": "v2", "attempts": small.attempts, "fingerprints": {}}
    results = [
        {**base, **meta, "policy": f"{tmp_path.name}/exam_0001", "score": 0.4},
        {**base, **meta, "policy": f"{tmp_path.name}/exam_0002", "score": 0.2},
    ]
    winner = benchmark.mark_best(tmp_path, results)
    assert winner["policy"].endswith("exam_0001")
    index = json.loads((tmp_path / "index.json").read_text())
    assert index["best_exam"] == 1
    assert index["benchmark"]["score"] == 0.4
    assert json.loads((tmp_path / "benchmark.json").read_text())["best"].endswith("exam_0001")


def test_pilots_from_older_physics_are_refused(tmp_path):
    blob, layout = policy_blob(
        ppo.init_params(jax.random.PRNGKey(0), 8, env.OBS_SIZE, env.ACTION_SIZE),
        ppo.normalizer_init(env.OBS_SIZE),
        noise=True,
    )
    (tmp_path / "index.json").write_text(json.dumps({"policy_layout": layout}))
    (tmp_path / "exam_0000.policy.bin").write_bytes(blob)
    assert benchmark.load_policy(tmp_path / "exam_0000.policy.bin")[1].mean.shape == (env.OBS_SIZE,)
    shrunk = [{**e, "shape": [42]} if e["name"] in ("norm_mean", "norm_var") else e for e in layout]
    (tmp_path / "index.json").write_text(json.dumps({"policy_layout": shrunk}))
    with pytest.raises(ValueError, match="42 inputs"):
        benchmark.load_policy(tmp_path / "exam_0000.policy.bin")


# ---------------------------------------------------------------- metrics on Labqoat


def test_every_benchmark_number_becomes_a_test_metric():
    from app import benchmark_metrics

    small = benchmark.build_suite(0.01)
    outcome = np.where(np.arange(small.attempts) % 3 == 0, env.LANDED, env.SPLASHED)
    result = benchmark.score(small, outcome, np.ones((small.attempts, 4)), np.ones(small.attempts))
    rows = dict(benchmark_metrics(result))
    expected = {None, "realistic"} | {f"ladder_{d:g}" for d in benchmark.LADDER}
    expected |= {f"scenario_{s.key}" for s in exam.SCENARIOS if s.in_training}
    expected |= {f"sweep_{n}" for n in benchmark.SWEEPS}
    assert set(rows) == expected
    assert rows[None]["score"] == pytest.approx(result["score"])
    assert set(rows["sweep_wind_speed"]) == {f"level_{i}" for i in range(benchmark.SWEEP_LEVELS)}
    assert {"landing_rate", "ci95_low", "ci95_high", "rate_splashed", "touchdown_speed"} <= set(rows["realistic"])
    for scores in rows.values():
        assert all(isinstance(v, float) and math.isfinite(v) for v in scores.values())


# ---------------------------------------------------------------- the training exams' random worlds


def test_the_exam_flies_the_same_random_worlds_at_each_difficulty():
    worlds = exam.range_params()
    assert worlds.shape[0] == len(exam.RANGE_DIFFICULTIES) * exam.RANGE_SEEDS
    assert (worlds == exam.range_params()).all()
    full = worlds[exam.RANGE_SEEDS :]  # the second set, at difficulty 1
    assert (full >= TRAIN[:, 1] - 1e-4).all() and (full <= TRAIN[:, 2] + 1e-4).all()


def test_exam_random_worlds_are_summarised_and_reported():
    named = len(exam.SCENARIOS) * exam.SEEDS
    outcome = np.full(named + len(exam.RANGE_DIFFICULTIES) * exam.RANGE_SEEDS, env.CRASHED)
    outcome[named : named + exam.RANGE_SEEDS // 2] = env.LANDED  # half the d50 set lands
    worlds = exam.summarise_range(outcome)
    assert worlds["d50"]["landing_rate"] == pytest.approx(0.5)
    assert worlds["d100"]["landing_rate"] == 0
    blank = {"landing_rate": 0.0, "miss_distance": math.nan, "touchdown_speed": math.nan, "fuel_left": math.nan}
    stats = {s.key: dict(blank) for s in exam.SCENARIOS}
    head = exam.headline(stats, worlds)
    assert head["landing_rate_range_d50"] == pytest.approx(0.5)
    assert head["landing_rate_range"] == pytest.approx(0.25)


# ---------------------------------------------------------------- training


def test_the_learning_rate_eases_down_over_the_run_when_asked():
    cfg = ppo.Config(num_envs=8, rollout=2, minibatches=2, hidden=8)
    table = jnp.asarray(columns())
    iteration = ppo.make_iteration(cfg, table, T.TASK)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, T.TASK))(jax.random.split(jax.random.PRNGKey(0), 2))
    hyper = ppo.hyper_stack([{"learning_rate": 3e-4}, {"learning_rate": 3e-4, "lr_decay": 0.1}], T.HYPER_DEFAULTS)

    def rate(progress: float) -> np.ndarray:
        return np.asarray(iteration(ts, hyper, jnp.float32(progress), jnp.bool_(True))[1]["learning_rate"])

    assert rate(0.0) == pytest.approx([3e-4, 3e-4])
    assert rate(0.5) == pytest.approx([3e-4, 3e-4 * 0.55])
    assert rate(1.0) == pytest.approx([3e-4, 3e-5])  # the first agent keeps its rate: no decay asked

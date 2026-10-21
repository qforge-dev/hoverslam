"""The shared training code on a toy mission: a cart that must stop on a mark. Any mission's PPO, curriculum,
recorder and benchmark scoring rest on these."""

import dataclasses
import json
import math
from pathlib import Path
from typing import NamedTuple

import jax
import jax.numpy as jnp
import numpy as np
import pytest
from rud_rl import bench, ppo
from rud_rl.curriculum import Levels
from rud_rl.recorder import Recorder, policy_blob
from rud_rl.task import (
    Guards,
    Mix,
    Task,
    draw_levels,
    sample_params,
    step_autoreset,
)


class Cart(NamedTuple):
    x: jax.Array
    v: jax.Array
    t: jax.Array
    outcome: jax.Array


def reset(key, params):
    x = params[0] * jax.random.uniform(key, minval=-1, maxval=1)
    env = Cart(x, jnp.zeros(()), jnp.zeros(()), jnp.zeros((), jnp.int32))
    return env, jnp.stack([env.x, env.v])


def step(env, action, key):
    v = jnp.clip(action[0], -1, 1)
    x = env.x + 0.1 * v
    t = env.t + 1
    stopped = (jnp.abs(x) < 0.2) & (jnp.abs(v) < 0.2)
    outcome = jnp.where(stopped, 1, jnp.where(t >= 50, 2, 0)).astype(jnp.int32)
    new = Cart(x, v, t, outcome)
    reward = -0.1 * jnp.abs(x) + jnp.where(outcome == 1, 1.0, 0.0)
    return new, jnp.stack([x, v]), reward, jnp.stack([jnp.abs(x), t])


TOY = Task(
    obs_size=2, action_size=1, outcomes=("flying", "stopped", "timeout"), success="stop", info_names=("miss", "time"),
    reset=reset, step=step, outcome=lambda e: e.outcome, succeeded=lambda e: e.outcome == 1,
    sample_params=lambda k, t, d: sample_params(k, t, d),
)  # fmt: skip
TABLE = jnp.array([[0.5, 2.0, 3.0]])  # one parameter: how far off the mark a cart starts


def test_parameters_are_drawn_between_easy_and_the_range_with_whole_numbers_where_asked():
    table = jnp.array([[1.0, 2.0, 4.0], [1.0, 1.0, 3.0]])
    draws = jax.vmap(lambda k: sample_params(k, table, jnp.float32(0.5), (1,)))(jax.random.split(jax.random.PRNGKey(0), 500))
    assert float(draws[:, 0].min()) >= 1.5 - 1e-6 and float(draws[:, 0].max()) <= 2.5 + 1e-6
    assert np.all(np.asarray(draws[:, 1]) % 1 == 0)
    easy = jax.vmap(lambda k: sample_params(k, table, jnp.float32(0)))(jax.random.split(jax.random.PRNGKey(1), 10))
    assert np.allclose(easy, [1.0, 1.0])


def test_an_ended_episode_restarts_and_reports_its_ending():
    env, _ = reset(jax.random.PRNGKey(0), jnp.array([0.0]))
    out = step_autoreset(TOY, env, jnp.int32(0), jnp.zeros(1), jax.random.PRNGKey(1), TABLE, jnp.zeros(1), jnp.float32(0))
    assert int(out.outcome) == 1 and bool(out.done) and float(out.success) == 1 and int(out.tag) == 0
    assert int(out.env.outcome) == 0  # a fresh one


def test_a_task_may_restart_its_environments_its_own_way():
    marked = dataclasses.replace(TOY, restart=lambda done, fresh, env: jax.tree.map(lambda a, b: jnp.where(done, a + 100, b), fresh, env))
    env, _ = reset(jax.random.PRNGKey(0), jnp.array([0.0]))
    out = step_autoreset(marked, env, jnp.int32(0), jnp.zeros(1), jax.random.PRNGKey(1), TABLE, jnp.zeros(1), jnp.float32(0))
    assert bool(out.done) and int(out.env.outcome) == 100  # the task's restart, not the default


def test_practice_changes_every_training_attempts_parameters():
    centred = dataclasses.replace(TOY, practice=lambda key, params: params.at[0].set(0.0))  # every cart on the mark
    env, _ = reset(jax.random.PRNGKey(0), jnp.array([0.0]))
    out = step_autoreset(centred, env, jnp.int32(0), jnp.zeros(1), jax.random.PRNGKey(1), TABLE, jnp.zeros(1), jnp.float32(0))
    assert bool(out.done) and float(out.env.x) == 0.0
    plain = step_autoreset(TOY, env, jnp.int32(0), jnp.zeros(1), jax.random.PRNGKey(1), TABLE, jnp.zeros(1), jnp.float32(0))
    assert float(plain.env.x) != 0.0


@dataclasses.dataclass(frozen=True)
class Fixed:
    """A curriculum that draws every attempt at LEVEL and moves its one slider to 0.3, logging it as stage_all."""

    level: float = 1.0
    levels_metric: str = "stage_"

    def setting(self, peak, hyper):
        return hyper["curriculum_step"]

    def draw(self, key, levels, setting, task):
        return jnp.full_like(levels, self.level), jnp.int32(-1)

    def judge(self, levels, done, success, tag, hyper, task, evidence):
        moved = jnp.full_like(levels.difficulty, 0.3)
        return Levels(moved, jnp.maximum(levels.peak, moved), levels.won, levels.flown), {"stage_": levels.difficulty}


def test_a_task_may_bring_its_own_curriculum_and_settings():
    task = dataclasses.replace(TOY, curriculum=Fixed(), hyper={k: v for k, v in ppo.HYPER_DEFAULTS.items() if k != "full_missions"})
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, task)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, task))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts, m = iteration(ts, ppo.hyper_stack([{}], ppo.hyper_defaults(task)), jnp.float32(0))
    assert float(ts.difficulty[0, 0]) == pytest.approx(0.3) and float(m["stage_"][0, 0]) == 0
    assert "full_mission_share" not in m and "probe_rate_" not in m


def test_a_continued_models_critic_may_learn_alone_first():
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    new, _ = iteration(ts, ppo.hyper_stack([{"learning_rate": 1e-2}]), jnp.float32(0), False)
    same = lambda a, b: all(jax.tree.leaves(jax.tree.map(lambda x, y: bool(jnp.all(x == y)), a, b)))
    assert same(new.params["actor"], ts.params["actor"]) and same(new.params["log_std"], ts.params["log_std"])
    assert not same(new.params["critic"], ts.params["critic"])


def train_toy(curriculum_step: float, iterations: int = 60, table=TABLE, evidence: int = 16):
    cfg = ppo.Config(num_envs=64, rollout=32, hidden=32, curriculum_evidence=evidence)
    iteration = ppo.make_iteration(cfg, table, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    hyper = ppo.hyper_stack([{"learning_rate": 1e-3, "curriculum_threshold": 0.3, "curriculum_step": curriculum_step}])
    returns = []
    for _ in range(iterations):
        ts, m = iteration(ts, hyper, jnp.float32(0))
        returns.append(float(m["stop_rate"][0]))
    return ts, returns


def test_ppo_learns_the_toy():
    _, rates = train_toy(0.0, 80, jnp.array([[2.0, 2.0, 2.0]]))  # always far off the mark: it must drive there
    assert np.mean(rates[-10:]) > np.mean(rates[:10]) + 0.2


def test_the_curriculum_rises_once_enough_attempts_succeed():
    ts, _ = train_toy(0.05, 20)
    assert float(ts.difficulty[0, 0]) > 0


def test_a_slider_pools_its_probes_over_iterations_before_it_moves():
    # Far more evidence than a few iterations bring: no move on chance, however lucky the first probes were.
    ts, _ = train_toy(0.05, 5, evidence=100_000)
    assert float(ts.difficulty[0, 0]) == 0
    assert float(ts.probe_flown[0, 0]) > 0 and float(ts.probe_won[0, 0]) <= float(ts.probe_flown[0, 0])
    # Once enough have flown, it is judged and its count starts again.
    ts, _ = train_toy(0.05, 20, evidence=50)
    assert float(ts.difficulty[0, 0]) > 0 and float(ts.probe_flown[0, 0]) < 50 + 64


def test_the_normaliser_tracks_mean_and_variance():
    n = ppo.normalizer_init(2)
    data = np.random.default_rng(0).normal([3.0, -1.0], [2.0, 0.5], (5000, 2))
    for chunk in np.split(data, 10):
        n = ppo.normalizer_update(n, jnp.asarray(chunk))
    assert np.allclose(n.mean, [3, -1], atol=0.1) and np.allclose(np.sqrt(n.var), [2, 0.5], atol=0.1)


def test_the_recorder_writes_an_index_and_a_policy_a_browser_can_read(tmp_path: Path):
    params = ppo.init_params(jax.random.PRNGKey(0), 8, 2, 1)
    norm = ppo.normalizer_init(2)
    rec = Recorder(tmp_path / "run", "run", {"a": 1}, {"frame_fields": ["x"]})
    rec.write(iteration=1, steps=10, seconds=1.0, difficulty=0.1, frames=np.zeros((2, 3, 4, 1)), stats={"s": {"r": float("nan")}}, params=params, norm=norm)
    index = json.loads((tmp_path / "run/index.json").read_text())
    assert index["frame_fields"] == ["x"] and index["exams"][0]["stats"]["s"]["r"] is None
    blob, layout = policy_blob(params, norm)
    assert sum(math.prod(p["shape"]) for p in layout) * 4 == len(blob) == (tmp_path / "run/exam_0000.policy.bin").stat().st_size
    loaded, _ = bench.load_policy(tmp_path / "run/exam_0000.policy.bin", 2)
    assert np.allclose(loaded["actor"][0]["w"], params["actor"][0]["w"])


def test_the_recorder_may_keep_the_exploration_noise_and_name_the_levels(tmp_path: Path):
    params = ppo.init_params(jax.random.PRNGKey(0), 8, 2, 1)
    rec = Recorder(tmp_path / "run", "run", {}, {}, noise=True, levels="levels")
    rec.write(iteration=1, steps=10, seconds=1.0, difficulty=0.1, frames=np.zeros(1), stats={}, params=params, norm=ppo.normalizer_init(2), difficulties={"all": 0.1})
    index = json.loads((tmp_path / "run/index.json").read_text())
    assert index["policy_layout"][-1]["name"] == "log_std" and index["exams"][0]["levels"] == {"all": 0.1}


def test_a_task_may_skip_non_finite_updates_instead_of_cleaning_its_inputs():
    def bad_step(env, action, key):
        env, obs, reward, info = step(env, action, key)
        return env, obs, reward * jnp.nan, info

    strict = Guards(clean_inputs=False, zero_nan_gradients=False, bound_ratios=False, skip_nonfinite=True, clip_noise_in_loss=False)
    bad = dataclasses.replace(TOY, step=bad_step, guards=strict)
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, bad)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, bad))(jax.random.split(jax.random.PRNGKey(0), 1))
    new, _ = iteration(ts, ppo.hyper_stack([{}]), jnp.float32(0))
    assert all(jax.tree.leaves(jax.tree.map(lambda a, b: bool(jnp.all(a == b)), new.params, ts.params)))  # skipped


def test_training_states_saved_before_the_rename_still_load(tmp_path: Path, monkeypatch):
    import sys

    import rud_rl
    from rud_rl import loop

    cfg = ppo.Config(num_envs=4, rollout=2, hidden=4)
    ts = ppo.init_state(jax.random.PRNGKey(0), cfg, TABLE, TOY)
    # Saved as the package was called before (hoverslam_rl): its classes pickled under that module name.
    monkeypatch.setitem(sys.modules, "hoverslam_rl", rud_rl)
    monkeypatch.setitem(sys.modules, "hoverslam_rl.ppo", ppo)
    for cls in (ppo.TrainState, ppo.Normalizer):
        monkeypatch.setattr(cls, "__module__", "hoverslam_rl.ppo")
    loop.save_state(tmp_path / "state.pkl", ts, loop.Progress(iteration=3))
    assert b"hoverslam_rl.ppo" in (tmp_path / "state.pkl").read_bytes()
    monkeypatch.undo()
    loaded, progress = loop.load_state(tmp_path / "state.pkl")
    assert isinstance(loaded, ppo.TrainState) and progress.iteration == 3
    assert np.allclose(loaded.params["actor"][0]["w"], ts.params["actor"][0]["w"])


def test_the_physics_fingerprint_reads_the_packages_by_their_former_names(tmp_path: Path):
    before, after = tmp_path / "before.py", tmp_path / "after.py"
    before.write_text("from hoverslam_world import atmosphere\nfrom hoverslam_rl.task import Task\n")
    after.write_text("from rud_world import atmosphere\nfrom rud_rl.task import Task\n")
    suite = bench.Suite(np.zeros((1, 1), np.float32), ())
    assert bench.fingerprints("v1", suite, [before]) == bench.fingerprints("v1", suite, [after])


def test_wilson_and_the_headline_interval():
    lo, hi = bench.wilson(50, 100)
    assert lo < 0.5 < hi and math.isclose(lo + hi, 1.0, abs_tol=1e-9)
    assert bench.wilson(0, 100)[0] == 0
    score, (low, high) = bench.headline(np.ones(100, bool), np.zeros(100, bool))
    assert score == 0.5 and low == high == 0.5


def test_candidates_are_the_best_checkpoints_by_their_exams_plus_the_last():
    exams = [{"name": f"exam_{i:04d}", "stats": {"a": {"rate": r}}} for i, r in enumerate([0.1, 0.9, 0.95, 0.2, 0.3])]
    index = {"exams": exams, "scenarios": [{"key": "a"}]}
    assert bench.candidates(index, 1, "rate") == ["exam_0002", "exam_0004"]


def test_checkpoints_are_judged_on_random_worlds_not_on_the_named_scenarios():
    # The scenarios favour exam 1, the random worlds exam 3: the random worlds decide.
    stats = [0.9, 0.9, 0.1, 0.1]
    worlds = [0.1, 0.2, 0.3, 0.8]
    exams = [{"name": f"exam_{i:04d}", "stats": {"a": {"rate": s}}, "range": {"d50": {"rate": w}}} for i, (s, w) in enumerate(zip(stats, worlds))]
    index = {"exams": exams, "scenarios": [{"key": "a"}]}
    assert bench.exam_score(exams[3], ["a"], "rate") == 0.8
    assert bench.candidates(index, 1, "rate")[0] == "exam_0003"



def test_each_attempt_is_drawn_full_mission_review_or_frontier_with_one_probed_slider():
    levels = jnp.array([0.2, 0.6, 0.0])
    keys = jax.random.split(jax.random.PRNGKey(0), 4000)
    chosen, tags = jax.vmap(lambda k: draw_levels(k, levels, Mix(full=0.2, review=0.3, probe=0.05), jnp.float32(0.2)))(keys)
    chosen, tags = np.asarray(chosen), np.asarray(tags)
    full, review = tags == 3, tags == -1
    assert abs(full.mean() - 0.2) < 0.03 and abs(review.mean() - 0.3) < 0.03
    assert np.all(chosen[full] == 1.0)
    assert np.all(chosen[review] <= np.asarray(levels) + 1e-6)
    for g in range(3):  # a probe raises its own slider a notch and leaves the others at their levels
        mine = chosen[tags == g]
        assert len(mine) > 300 and np.allclose(mine[:, g], min(float(levels[g]) + 0.05, 1.0))
        others = [k for k in range(3) if k != g]
        assert np.allclose(mine[:, others], np.asarray(levels)[others])


def test_a_slider_with_a_slower_pace_is_probed_a_finer_notch_above():
    levels = jnp.array([0.2, 0.6])
    keys = jax.random.split(jax.random.PRNGKey(0), 2000)
    chosen, tags = jax.vmap(lambda k: draw_levels(k, levels, Mix(probe=0.05), jnp.float32(0), jnp.array([0.4, 1.0])))(keys)
    chosen, tags = np.asarray(chosen), np.asarray(tags)
    assert np.allclose(chosen[tags == 0][:, 0], 0.2 + 0.02) and np.allclose(chosen[tags == 1][:, 1], 0.6 + 0.05)


def test_sliders_move_their_own_parameters():
    table = jnp.array([[0.0, 1.0, 1.0], [0.0, 1.0, 1.0]])
    drawn = sample_params(jax.random.PRNGKey(0), table, jnp.array([0.0, 1.0]))
    assert np.allclose(drawn, [0.0, 1.0])


def test_sliders_move_as_a_band_none_far_ahead_of_the_slowest():
    from rud_rl.ppo import CURRICULUM_BAND, keep_in_band

    difficulty, peak = keep_in_band(jnp.array([0.17, 1.0, 0.6, 1.0, 0.3]), jnp.array([0.17, 1.0, 0.6, 1.0, 0.3]))
    assert np.allclose(difficulty, [0.17, 0.17 + CURRICULUM_BAND, 0.17 + CURRICULUM_BAND, 0.17 + CURRICULUM_BAND, 0.3])
    assert float(jnp.max(peak)) <= 0.17 + CURRICULUM_BAND + 1e-6
    # A single slider is its own slowest: nothing changes.
    one, _ = keep_in_band(jnp.array([0.9]), jnp.array([0.9]))
    assert float(one[0]) == pytest.approx(0.9)


def test_a_slider_never_falls_below_most_of_its_peak():
    from rud_rl.ppo import CURRICULUM_FLOOR

    cfg = ppo.Config(num_envs=64, rollout=32, hidden=32, curriculum_evidence=16)
    iteration = ppo.make_iteration(cfg, jnp.array([[2.0, 2.0, 2.0]]), TOY)  # always far off: probes mostly fail
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts = ts._replace(difficulty=jnp.full((1, 1), 0.5), peak=jnp.full((1, 1), 0.5))
    hyper = ppo.hyper_stack([{"curriculum_threshold": 0.9, "curriculum_step": 0.2}])
    for _ in range(10):
        ts, _ = iteration(ts, hyper, jnp.float32(0))
    assert float(ts.difficulty[0, 0]) >= CURRICULUM_FLOOR * 0.5 - 1e-6


def test_a_poisoned_environment_cannot_put_nan_into_the_network():
    def bad_step(env, action, key):
        env, obs, reward, info = step(env, action, key)
        return env, obs * jnp.nan, reward * jnp.nan, info

    bad = dataclasses.replace(TOY, step=bad_step)
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, bad)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, bad))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts = ts._replace(params={**ts.params, "log_std": jnp.full_like(ts.params["log_std"], -30.0)})  # far below the clamp
    for _ in range(3):
        ts, _ = iteration(ts, ppo.hyper_stack([{}]), jnp.float32(0))
    leaves = jax.tree.leaves(ts.params)
    assert all(bool(jnp.all(jnp.isfinite(x))) for x in leaves)



def test_the_exploration_noise_stays_between_its_bounds():
    from rud_rl.ppo import LOG_STD_RANGE

    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts = ts._replace(params={**ts.params, "log_std": jnp.full_like(ts.params["log_std"], 5.0)})  # far above the bound
    hyper = ppo.hyper_stack([{"entropy": 1.0}])  # a strong pull towards more noise
    for _ in range(3):
        ts, _ = iteration(ts, hyper, jnp.float32(0))
    log_std = np.asarray(ts.params["log_std"])
    assert LOG_STD_RANGE[0] <= log_std.min() and log_std.max() <= LOG_STD_RANGE[1] + 1e-6
    assert math.exp(LOG_STD_RANGE[1]) == pytest.approx(0.5, abs=0.01)
    # A run may cap it lower (Hyper.max_noise).
    ts = ts._replace(params={**ts.params, "log_std": jnp.full_like(ts.params["log_std"], 5.0)})
    for _ in range(3):
        ts, _ = iteration(ts, ppo.hyper_stack([{"entropy": 1.0, "max_noise": 0.2}]), jnp.float32(0))
    assert float(jnp.exp(ts.params["log_std"]).max()) == pytest.approx(0.2, abs=1e-4)


def test_an_agent_may_pass_over_each_batch_fewer_times():
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    still, _ = iteration(ts, ppo.hyper_stack([{"epochs": 0.0}]), jnp.float32(0))
    moved, _ = iteration(ts, ppo.hyper_stack([{"epochs": 1.0}]), jnp.float32(0))
    same = jax.tree.map(lambda a, b: bool(jnp.all(a == b)), still.params, ts.params)
    assert all(jax.tree.leaves(same))  # no pass: the policy stays as it was
    assert not all(jax.tree.leaves(jax.tree.map(lambda a, b: bool(jnp.all(a == b)), moved.params, ts.params)))


def test_full_missions_come_in_as_the_pilot_learns():
    mix = Mix(full=0.2, full_from=0.2)
    assert float(mix.full_share(jnp.zeros(5))) == 0  # nothing learnt yet: no real missions to crash in
    assert float(mix.full_share(jnp.full(5, 0.1))) == pytest.approx(0.1)
    assert float(mix.full_share(jnp.full(5, 0.6))) == pytest.approx(0.2)
    # By default real missions wait until the sliders are well on, and stay a small share.
    assert float(Mix().full_share(jnp.full(5, 0.3))) == pytest.approx(0.05)
    assert float(Mix().full_share(jnp.ones(5))) == pytest.approx(0.1)
    # A run may set its own share (Hyper.full_missions), none at all included.
    assert float(Mix().full_share(jnp.ones(5), 0.03)) == pytest.approx(0.03)
    assert float(Mix().full_share(jnp.ones(5), jnp.float32(0.0))) == 0


def test_a_bounds_cost_pulls_the_mean_action_back_inside_the_actuators_range():
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    iteration = ppo.make_iteration(cfg, TABLE, TOY)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
    last = ts.params["actor"][-1]
    pushed = {**ts.params, "actor": [*ts.params["actor"][:-1], {"w": last["w"], "b": last["b"] + 5.0}]}  # means far beyond +1
    ts = ts._replace(params=pushed)
    free = held = ts
    m_held = {}
    for _ in range(20):
        free, _ = iteration(free, ppo.hyper_stack([{}]), jnp.float32(0))
        held, m_held = iteration(held, ppo.hyper_stack([{"bounds": 1.0}]), jnp.float32(0))
    # (Still within the optimizer's warm-up, so small steps: compare which way the output layer moved.)
    assert float(held.params["actor"][-1]["b"].mean()) < float(free.params["actor"][-1]["b"].mean()) - 1e-3
    assert float(m_held["saturated"][0]) > 0  # the share of saturated means is reported


def test_lambda_is_a_run_setting_that_defaults_to_the_earlier_training():
    from rud_rl import loop

    assert loop.Settings().lam == ppo.Config().lam == 0.95  # runs that do not set it train as before
    cfg = ppo.Config(num_envs=16, rollout=8, hidden=8)
    losses = []
    for lam in (0.95, 0.99):
        c = cfg._replace(lam=lam)
        iteration = ppo.make_iteration(c, TABLE, TOY)
        ts = jax.vmap(lambda k, c=c: ppo.init_state(k, c, TABLE, TOY))(jax.random.split(jax.random.PRNGKey(0), 1))
        _, m = iteration(ts, ppo.hyper_stack([{}]), jnp.float32(0))
        losses.append(float(m["value_loss"][0]))
    assert losses[0] != losses[1]  # lambda shapes the value targets

"""Training details: exam snapshots carry the exploration noise, and targeted practice on weak spots."""

import json

import jax
import jax.numpy as jnp
import numpy as np
import pytest
from hoverslam_rl import ppo
from hoverslam_rl.recorder import policy_blob
from hoverslam_rl.task import step_autoreset

from rocket import env, exam
from rocket import task as T
from rocket.params import BY_NAME, ENVELOPE, INDEX, columns
from rocket.train import load_warm_start
from tests.world import UPRIGHT, quiet


def test_exam_snapshots_carry_the_exploration_noise_and_continuations_use_it(tmp_path):
    params = ppo.init_params(jax.random.PRNGKey(0), 16, env.OBS_SIZE, env.ACTION_SIZE)
    params["log_std"] = jnp.full(env.ACTION_SIZE, -1.7)
    blob, layout = policy_blob(params, ppo.normalizer_init(env.OBS_SIZE), noise=True)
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
    levels = jnp.full(len(env.CURRICULUM), 0.5)
    plain = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, levels)
    none = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, levels, None)
    for x, y in zip(jax.tree.leaves(plain), jax.tree.leaves(none)):
        assert (np.asarray(x) == np.asarray(y)).all()


def test_training_stays_inside_the_landing_envelope_which_lies_inside_the_world():
    train = columns()
    for name, (lo, hi) in ENVELOPE.items():
        p = BY_NAME[name]
        assert p.lo <= lo < hi <= p.hi, name
        assert tuple(train[INDEX[name], 1:]) == pytest.approx((lo, hi)), name
    draws = jax.vmap(lambda k: env.sample_params(k, jnp.asarray(train), jnp.float32(1.0)))(jax.random.split(jax.random.PRNGKey(3), 2000))
    assert float(draws[:, INDEX["wind_speed"]].max()) <= 12.0 + 1e-4
    assert float(draws[:, INDEX["wave_height"]].max()) <= 3.5 + 1e-4
    assert float(draws[:, INDEX["start_offset"]].max()) <= 300.0 + 1e-3


def test_drawn_starts_leave_room_to_brake_and_reach_the_ship():
    draws = np.asarray(
        jax.vmap(lambda k: env.sample_params(k, jnp.asarray(columns()), jnp.float32(1.0)))(jax.random.split(jax.random.PRNGKey(4), 4000))
    )
    alt, speed, offset = (draws[:, INDEX[n]] for n in ("start_altitude", "start_speed", "start_offset"))
    room = alt - env.BRAKE_FLARE
    assert (speed * env.BRAKE_REACTION + speed**2 / (2 * env.BRAKE_ACCEL) <= room + 1e-2).all()
    assert (offset <= env.AIM_SLOPE * alt + 1e-3).all()
    # Low starts are slowed and kept close; high ones keep the whole range.
    assert speed[alt < 1300].max() < 170 and offset[alt < 1300].max() <= 195
    assert speed[alt > 2600].max() > 230 and offset[alt > 2600].max() > 290


def test_presets_count_as_trained_only_inside_the_training_ranges():
    trained = {s.key for s in exam.SCENARIOS if s.in_training}
    assert {"calm", "breezy", "low_fuel", "degraded"} <= trained
    assert not trained & {"storm", "rough_sea", "hot_approach", "mars"}
    assert all(exam.inside_training(s.overrides) == s.in_training for s in exam.SCENARIOS)


def test_the_weak_spots_lie_inside_the_training_ranges():
    from app import GENTLE, WEAK_SPOTS, WIND_SPOT

    train = columns()
    for name, (lo, hi) in (WEAK_SPOTS | WIND_SPOT).items():
        assert train[INDEX[name], 1] <= lo <= hi <= train[INDEX[name], 2], name
    assert set(GENTLE) <= set(T.HYPER_DEFAULTS)


# ---------------------------------------------------------------- curriculum: a dial per group, one change at a time

LEVELS = jnp.array([0.7, 0.4, 0.2, 0.5, 0.3, 0.1])  # start, weather, sea, booster, engine, sensors


def draws(levels, n=4000):
    keys = jax.random.split(jax.random.PRNGKey(7), n)
    return tuple(map(np.asarray, jax.vmap(lambda k: env.curriculum_levels(k, levels))(keys)))


def test_every_parameter_belongs_to_one_curriculum_group():
    groups = np.asarray(env.GROUP)
    assert set(groups) == set(range(len(env.CURRICULUM)))
    assert groups[INDEX["start_speed"]] == env.CURRICULUM.index("start")
    assert groups[INDEX["wind_speed"]] == env.CURRICULUM.index("weather")
    assert groups[INDEX["wave_height"]] == env.CURRICULUM.index("sea")
    assert groups[INDEX["leg_side_speed"]] == env.CURRICULUM.index("booster")
    assert groups[INDEX["max_ignitions"]] == env.CURRICULUM.index("engine")
    assert groups[INDEX["gyro_bias"]] == env.CURRICULUM.index("sensors")


def variety(level):
    """Attempts with every group a notch ahead (previews) or from the whole range."""
    preview = np.all(np.isclose(level, np.minimum(np.asarray(LEVELS) + 0.25, 1.0)), axis=1)
    return preview | np.all(level == 1.0, axis=1), preview


def test_practice_keeps_every_group_at_or_below_its_level():
    level, probed = draws(LEVELS)
    varied, _ = variety(level)
    practice = (probed < 0) & ~varied
    # Previews and whole-range draws first, then half of what is left probe.
    share = (1 - env.PREVIEW_SHARE - env.WHOLE_RANGE_SHARE) * (1 - env.PROBE_SHARE)
    assert practice.mean() == pytest.approx(share, abs=0.03)
    assert np.all(level[practice] <= np.asarray(LEVELS) + 1e-6)


def test_previews_and_whole_range_draws_keep_the_hardest_worlds_in_sight():
    level, probed = draws(LEVELS)
    varied, preview = variety(level)
    assert preview.mean() == pytest.approx(env.PREVIEW_SHARE, abs=0.02)
    assert (varied & ~preview).mean() == pytest.approx(env.WHOLE_RANGE_SHARE, abs=0.02)
    assert np.all(probed[varied] < 0)  # they are not probes


def test_a_probe_raises_exactly_one_group_a_notch_and_leaves_the_others_where_they_are():
    level, probed = draws(LEVELS)
    ahead = np.minimum(np.asarray(LEVELS) + env.PROBE_AHEAD, 1.0)
    for i in np.flatnonzero(probed >= 0):
        g = probed[i]
        assert level[i, g] == pytest.approx(ahead[g])
        others = np.arange(len(env.CURRICULUM)) != g
        assert np.all(level[i, others] <= np.asarray(LEVELS)[others] + 1e-6)
    # Every group gets probed, about equally often.
    counts = np.bincount(probed[probed >= 0], minlength=len(env.CURRICULUM))
    assert counts.min() > 0.7 * counts.mean()


def test_a_groups_difficulty_moves_only_its_own_parameters():
    table = jnp.asarray(columns())
    only_start = jnp.zeros(len(env.CURRICULUM)).at[env.CURRICULUM.index("start")].set(1.0)
    params = np.asarray(env.sample_params(jax.random.PRNGKey(1), table, only_start))
    easy = np.asarray(table[:, 0])
    groups = np.asarray(env.GROUP)
    others = groups != env.CURRICULUM.index("start")
    assert params[others] == pytest.approx(easy[others])
    assert not np.allclose(params[~others], easy[~others])


def test_each_dial_moves_only_on_its_own_probes():
    groups = len(env.CURRICULUM)
    levels = jnp.full(groups, 0.5)
    probes = jnp.zeros((groups, 2)).at[0].set([T.PROBE_ATTEMPTS - 10, 400]).at[1].set([T.PROBE_ATTEMPTS - 10, 20])
    # 20 attempts end: 10 probing start, all landed; 10 probing weather, none landed; plain practice ignored.
    probe = jnp.array([0] * 10 + [1] * 10 + [-1] * 20)
    outcome = jnp.array([env.LANDED] * 10 + [env.SPLASHED] * 10 + [env.LANDED] * 20)
    done = jnp.ones(40, bool)
    new, counts = T.update_dials(levels, probes, done, outcome == env.LANDED, probe, jnp.float32(0.3), jnp.float32(0.02))
    new = np.asarray(new)
    assert new[0] == pytest.approx(0.52)  # start: 410 of 500 landed, up a step
    assert new[1] == pytest.approx(0.49)  # weather: 20 of 500 landed, down half a step
    assert new[2:] == pytest.approx(0.5)  # nobody probed the rest: unchanged
    assert np.asarray(counts)[:2] == pytest.approx(0)  # judged, so counting starts over


def test_the_dials_move_as_a_band():
    """No dial may run more than DIAL_BAND above the slowest one, however well its probes do: a group left behind
    holds the others back until it is practised up."""
    groups = len(env.CURRICULUM)
    sea = env.CURRICULUM.index("sea")
    levels = jnp.full(groups, 0.2).at[sea].set(0.0)
    every_probe_landed = jnp.zeros((groups, 2)).at[:, 0].set(T.PROBE_ATTEMPTS).at[:, 1].set(T.PROBE_ATTEMPTS)
    nothing = (jnp.zeros(1, bool), jnp.zeros(1, bool), jnp.full(1, -1), jnp.float32(0.3), jnp.float32(0.02))
    new, _ = T.update_dials(levels, every_probe_landed, *nothing)
    new = np.asarray(new)
    assert new[sea] == pytest.approx(0.02)
    others = np.arange(groups) != sea
    assert new[others] == pytest.approx(0.22)  # a step up each, still within the band
    ahead = jnp.full(groups, 0.9).at[sea].set(0.1)
    capped, _ = T.update_dials(ahead, jnp.zeros((groups, 2)), *nothing)
    assert np.asarray(capped)[others] == pytest.approx(0.1 + T.DIAL_BAND)
    assert np.asarray(capped)[sea] == pytest.approx(0.1)


def test_one_dial_for_all_draws_every_group_at_one_level_with_previews_and_the_whole_range():
    levels = jnp.full(len(env.CURRICULUM), 0.4)
    keys = jax.random.split(jax.random.PRNGKey(9), 6000)
    drawn = jax.vmap(lambda k: env.curriculum_levels(k, levels, 0.0))(keys)
    level, probed = np.asarray(drawn[0], np.float64), np.asarray(drawn[1])
    assert np.all(level == level[:, :1])  # every group at the same difficulty
    assert np.all(probed == -1)  # no probes
    first = level[:, 0]
    assert np.mean(first == 1.0) == pytest.approx(0.10, abs=0.02)  # the whole range
    assert np.mean(np.isclose(first, 0.65)) == pytest.approx(0.15, abs=0.02)  # a notch ahead
    practice = (first < 1.0) & ~np.isclose(first, 0.65)
    assert np.all(first[practice] <= 0.4 + 1e-6)


def test_the_shared_trainer_steps_exactly_as_the_environment_restarts():
    """The shared trainer's step (hoverslam_rl) with this task, its dials and its practice on weak spots does exactly
    what env.step_autoreset does: the same next attempt, the same ring of frames, the same probe."""
    table = jnp.asarray(columns())
    focus = env.make_focus(WEAK, 0.5)
    task = T.make_task(focus)
    act = jnp.zeros(env.ACTION_SIZE)
    shared = jax.jit(lambda e, tag, k: step_autoreset(task, e, tag, act, k, table, LEVELS, jnp.float32(1.0)))
    own = jax.jit(lambda e, k: env.step_autoreset(e, act, k, table, LEVELS, focus, 1.0))
    # A drop straight into the sea beside the ship ends within a few steps.
    start, _ = env.place(quiet(), pos=jnp.array([400.0, 0.0, 30.0]), vel=jnp.array([0.0, 0.0, -50.0]), quat=jnp.array(UPRIGHT))
    a, b, tag, after = start, start, jnp.int32(-1), None
    for i in range(400):
        x, y = shared(a, tag, jax.random.PRNGKey(i)), own(b, jax.random.PRNGKey(i))
        mine = (x.env._replace(probe=0), x.obs, x.reward, x.done, x.outcome, x.success, x.info, x.tag, x.next_tag)
        theirs = (y.env._replace(probe=0), y.obs, y.reward, y.done, y.outcome, y.landed_ok, y.info, y.probe, y.env.probe)
        for u, v in zip(jax.tree.leaves(mine), jax.tree.leaves(theirs)):
            assert (np.asarray(u) == np.asarray(v)).all()
        a, b, tag = x.env, y.env, x.next_tag
        after = i if after is None and bool(x.done) else after
        if after is not None and i > after + 40:  # well into the next attempt
            break
    assert after is not None


def test_one_dial_for_all_moves_on_every_attempts_landings():
    cfg = ppo.Config(num_envs=16, rollout=4, minibatches=2, hidden=8)
    table = jnp.asarray(columns())
    iteration = ppo.make_iteration(cfg, table, T.TASK)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, T.TASK))(jax.random.split(jax.random.PRNGKey(0), 2))
    hyper = ppo.hyper_stack([{"dials": 0.0}, {"dials": 1.0}], T.HYPER_DEFAULTS)
    ts, _ = iteration(ts, hyper, jnp.float32(0.0), jnp.bool_(True))
    levels = np.asarray(ts.difficulty)
    assert np.all(levels[0] == levels[0, 0])  # one dial: every group alike


def test_exploration_noise_stays_within_half_the_action_range():
    """An entropy bonus with nothing to stop it once grew one action's noise to 1e8; the noise is now bounded."""
    cfg = ppo.Config(num_envs=16, rollout=4, minibatches=2, hidden=8)
    table = jnp.asarray(columns())
    iteration = ppo.make_iteration(cfg, table, T.TASK)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, T.TASK))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts = ts._replace(params={**ts.params, "log_std": jnp.full_like(ts.params["log_std"], 3.0)})
    hyper = ppo.hyper_stack([{"entropy": 10.0}], T.HYPER_DEFAULTS)
    for _ in range(3):
        ts, metrics = iteration(ts, hyper, jnp.float32(0.0), jnp.bool_(True))
    assert float(np.max(metrics["action_std"])) <= np.exp(ppo.LOG_STD_RANGE[1]) + 1e-5
    assert np.all(np.asarray(ppo.log_std_of(jax.tree.map(lambda x: x[0], ts.params))) <= ppo.LOG_STD_RANGE[1] + 1e-6)


def test_exploration_noise_at_its_cap_can_come_back_down():
    """The bound is a projection, so the loss still has a gradient at the cap: noise there can shrink again."""
    cfg = ppo.Config(num_envs=16, rollout=4, minibatches=2, hidden=8)
    table = jnp.asarray(columns())
    iteration = ppo.make_iteration(cfg, table, T.TASK)
    ts = jax.vmap(lambda k: ppo.init_state(k, cfg, table, T.TASK))(jax.random.split(jax.random.PRNGKey(0), 1))
    ts = ts._replace(params={**ts.params, "log_std": jnp.full_like(ts.params["log_std"], 0.0)})  # past the cap
    hyper = ppo.hyper_stack([{"entropy": -10.0, "learning_rate": 1e-2}], T.HYPER_DEFAULTS)  # a strong pull towards less noise
    for _ in range(3):
        ts, _ = iteration(ts, hyper, jnp.float32(0.0), jnp.bool_(True))
    log_std = np.asarray(ts.params["log_std"][0])
    assert np.all(log_std >= ppo.LOG_STD_RANGE[0] - 1e-6)
    assert np.all(log_std < ppo.LOG_STD_RANGE[1] - 1e-5)  # below the cap (small steps: the optimizer ramps up)

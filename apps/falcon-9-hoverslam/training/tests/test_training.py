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
    levels = jnp.full(len(env.CURRICULUM), 0.5)
    plain = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, levels)
    none = env.step_autoreset(e, a, jax.random.PRNGKey(5), table, levels, None)
    for x, y in zip(jax.tree.leaves(plain), jax.tree.leaves(none)):
        assert (np.asarray(x) == np.asarray(y)).all()


def test_the_weak_spots_lie_inside_the_training_ranges():
    from app import GENTLE, WEAK_SPOTS

    train = columns()
    for name, (lo, hi) in WEAK_SPOTS.items():
        assert train[INDEX[name], 1] <= lo <= hi <= train[INDEX[name], 2], name
    assert set(GENTLE) <= set(ppo.HYPER_DEFAULTS)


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


def test_practice_keeps_every_group_at_or_below_its_level():
    level, probed, mission = draws(LEVELS)
    practice = (probed < 0) & ~mission
    # Missions first, then half of the rest probe.
    assert practice.mean() == pytest.approx((1 - env.MISSION_SHARE) * (1 - env.PROBE_SHARE), abs=0.03)
    assert np.all(level[practice] <= np.asarray(LEVELS) + 1e-6)


def test_a_probe_raises_exactly_one_group_a_notch_and_leaves_the_others_where_they_are():
    level, probed, _ = draws(LEVELS)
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


def test_real_missions_come_only_once_the_start_dial_is_up_and_start_as_the_real_thing():
    low = LEVELS.at[env.CURRICULUM.index("start")].set(env.MISSION_AFTER - 0.05)
    assert not draws(low)[2].any()
    _, probed, mission = draws(LEVELS)
    assert mission.mean() == pytest.approx(env.MISSION_SHARE, abs=0.02)
    assert np.all(probed[mission] < 0)  # a mission is not a probe
    table = jnp.asarray(columns())
    params = np.asarray(
        env.mission_start(jax.random.PRNGKey(2), env.sample_params(jax.random.PRNGKey(3), table, LEVELS))
    )
    for name, (lo, hi) in env.MISSION_START.items():
        assert lo <= params[INDEX[name]] <= hi


def test_each_dial_moves_only_on_its_own_probes():
    groups = len(env.CURRICULUM)
    levels = jnp.full(groups, 0.5)
    probes = jnp.zeros((groups, 2)).at[0].set([ppo.PROBE_ATTEMPTS - 10, 400]).at[1].set([ppo.PROBE_ATTEMPTS - 10, 20])
    # 20 attempts end: 10 probing start, all landed; 10 probing weather, none landed; plain practice ignored.
    probe = jnp.array([0] * 10 + [1] * 10 + [-1] * 20)
    outcome = jnp.array([env.LANDED] * 10 + [env.SPLASHED] * 10 + [env.LANDED] * 20)
    done = jnp.ones(40, bool)
    new, counts = ppo.update_dials(levels, probes, done, outcome, probe, jnp.float32(0.3), jnp.float32(0.02))
    new = np.asarray(new)
    assert new[0] == pytest.approx(0.52)  # start: 410 of 500 landed, up a step
    assert new[1] == pytest.approx(0.49)  # weather: 20 of 500 landed, down half a step
    assert new[2:] == pytest.approx(0.5)  # nobody probed the rest: unchanged
    assert np.asarray(counts)[:2] == pytest.approx(0)  # judged, so counting starts over


def test_the_start_dial_leads_the_others():
    """No other dial may run more than DIAL_LEAD ahead of the start dial, however well its probes do."""
    groups = len(env.CURRICULUM)
    start = env.CURRICULUM.index("start")
    levels = jnp.full(groups, 0.3).at[start].set(0.1)
    probes = jnp.zeros((groups, 2)).at[:, 0].set(ppo.PROBE_ATTEMPTS)
    probes = probes.at[:, 1].set(ppo.PROBE_ATTEMPTS)  # every probe landed: every dial would step up
    new, _ = ppo.update_dials(
        levels,
        probes,
        jnp.zeros(1, bool),
        jnp.zeros(1, jnp.int32),
        jnp.full(1, -1),
        jnp.float32(0.3),
        jnp.float32(0.02),
    )
    new = np.asarray(new)
    assert new[start] == pytest.approx(0.12)
    others = np.arange(groups) != start
    assert np.all(new[others] <= 0.12 + ppo.DIAL_LEAD + 1e-6)
    assert np.all(new[others] == pytest.approx(0.32))  # 0.3 + a step, still within the lead
    high = jnp.full(groups, 0.9).at[start].set(0.1)
    capped, _ = ppo.update_dials(
        high,
        jnp.zeros((groups, 2)),
        jnp.zeros(1, bool),
        jnp.zeros(1, jnp.int32),
        jnp.full(1, -1),
        jnp.float32(0.3),
        jnp.float32(0.02),
    )
    assert np.asarray(capped)[others] == pytest.approx(0.1 + ppo.DIAL_LEAD)

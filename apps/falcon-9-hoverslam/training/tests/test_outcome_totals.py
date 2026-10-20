"""Training's outcome totals: each logged report stands for the steps since the one before."""

import importlib.util
from pathlib import Path

from rocket.env import OUTCOMES

spec = importlib.util.spec_from_file_location(
    "outcome_totals", Path(__file__).parent.parent / "scripts" / "outcome_totals.py"
)
assert spec and spec.loader
outcome_totals = importlib.util.module_from_spec(spec)
spec.loader.exec_module(outcome_totals)


def report(step: int, millions: float, episodes: float, landed: float) -> list[dict]:
    rates = {f"rate_{o}": 0.0 for o in OUTCOMES[1:]} | {"rate_landed": landed, "rate_splashed": 1 - landed}
    values = {"env_steps_millions": millions, "episodes": episodes} | rates
    return [{"name": f"train/base/{k}", "step": step, "value": v} for k, v in values.items()]


def test_reports_are_sorted_and_complete():
    rows = (
        report(10, 2.0, 50, 0.5) + report(5, 1.0, 100, 0.0) + [{"name": "train/base/episodes", "step": 15, "value": 1}]
    )
    reps = outcome_totals.reports(rows, "base")
    assert [r["env_steps_millions"] for r in reps] == [1.0, 2.0]  # the incomplete report is dropped


def test_totals_add_up_each_segment_and_split_one():
    # 1M steps at 100 flights per 1000 steps, then 1M at 50 per 1000, half of them landing.
    segments = [(0.0, 1e6, {"flights": 0.1, "landed": 0.0}), (1e6, 2e6, {"flights": 0.05, "landed": 0.025})]
    assert outcome_totals.totals_at(segments, 2e6) == {"flights": 150_000, "landed": 25_000}
    assert outcome_totals.totals_at(segments, 1.5e6) == {"flights": 125_000, "landed": 12_500}
    assert outcome_totals.totals_at(segments, 0.0) == {}

"""Every setting an experiment can change, in one typed place."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Config:
    """Settings for one run. Add an idea as a new field whose default keeps the old behaviour."""

    steps: int = 16
    learning_rate: float = 0.5

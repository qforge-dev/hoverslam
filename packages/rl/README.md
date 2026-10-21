# hoverslam_rl

What every Hoverslam mission's training shares, mission-agnostic: PPO with a two-headed critic, the training
loop with its self-paced curriculum, exams and checkpoints, the flight-log recorder, and the benchmark's core.
A mission supplies a `Task` (its environment's sizes and functions), its exam and its benchmark suite.

Both missions train with it: `apps/super-heavy-catch/training` and `apps/falcon-9-hoverslam/training`. Where a
mission's training differs, its `Task` says so: Falcon 9 brings its own curriculum (a dial per group of the world,
`rocket/task.py`), its own PPO settings and the update's guards it has always trained with; Super Heavy takes the
package's defaults (`Sliders`, `ppo.HYPER_DEFAULTS`, `Guards()`).

On Labqoat the package travels in the training image: the mission's `app.py` adds this directory to the image and
puts it on `PYTHONPATH`. Locally, the mission's `pyproject.toml` sets the same path for pytest, and scripts run
with `PYTHONPATH=.:../../../packages/rl`.

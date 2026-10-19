# hoverslam_rl

What every Hoverslam mission's training shares, mission-agnostic: PPO with a two-headed critic, the training
loop with its self-paced curriculum, exams and checkpoints, the flight-log recorder, and the benchmark's core.
A mission supplies a `Task` (its environment's sizes and functions), its exam and its benchmark suite.

`apps/super-heavy-catch/training` uses it. `apps/falcon-9-hoverslam/training` still has its own copies, from which
this package was generalised. Moving it over is a separate step, to take when no Falcon 9 run depends on its code.

On Labqoat the package travels in the training image: the mission's `app.py` adds this directory to the image and
puts it on `PYTHONPATH`. Locally, the mission's `pyproject.toml` sets the same path for pytest, and scripts run
with `PYTHONPATH=.:../../../packages/rl`.

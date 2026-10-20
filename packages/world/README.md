# hoverslam_world

The world physics every Hoverslam mission's Python training twin shares, as `packages/sim` is for the TypeScript
simulators: rotations, the atmosphere, the wind and its gusts, and the air loads of a slender booster and its grid
fins. Each function is a line-by-line port of its TypeScript counterpart in `packages/sim/src` (named beside it), so
each mission's parity test, which flies its TypeScript simulator against its JAX twin in float64, checks these too.

What differs between missions stays in the mission: the vehicle, the landing site (Falcon 9's droneship and sea,
Super Heavy's tower), the judge and the reward. Functions that read a mission's parameters take a lookup,
`param(name) -> value`, as each mission keeps its own parameter table.

`apps/falcon-9-hoverslam/training` and `apps/super-heavy-catch/training` use it. On Labqoat the package travels in
the training image: the mission's `app.py` adds this directory to the image and puts it on `PYTHONPATH`. Locally,
the mission's `pyproject.toml` sets the same path for pytest, and scripts run with
`PYTHONPATH=.:../../../packages/world` (plus `../../../packages/rl` where the mission uses it).

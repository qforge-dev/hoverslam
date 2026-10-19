# Falcon 9 hoverslam

A Falcon 9-style booster learns to land on a droneship with reinforcement learning.

## Viewer

```bash
bun run fetch first-flight   # download a run into public/runs
bun run dev                  # http://localhost:8765
bun run build                # site/ for GitHub Pages
```

## Training

Python (JAX) in [training/](training), run on Labqoat:

```bash
cd training
lab run --detach app.py::train --name solo --minutes 60
lab run --detach app.py::sweep --prefix wave3 --gpus 4
lab run --detach app.py::continue_best --prefix cont1
PYTHONPATH=. uv run python scripts/evaluate.py --mark ../public/runs/*/exam_005*.policy.bin
```

## Tests

The browser simulator in [src/sim/droneship.ts](src/sim/droneship.ts) mirrors `training/rocket/physics.py`
and `env.py`. Both sides check the same physics from exact starting states (falling, terminal speed, the
engine's delay, burn rate and relight limit, gimbal, fins and thrusters, touchdown and every ending):

```bash
bun test                                  # TypeScript: tests/*.test.ts
cd training && uv run pytest              # Python: training/tests/
```

`tests/parity.test.ts` flies attempts recorded from the Python physics in float64 and must match every step
(they agree to about 1e-13). After changing the physics on both sides, re-record:

```bash
cd training && PYTHONPATH=. uv run python tests/record_parity.py
HOVERSLAM_RECORD=1 bun test tests/droneship.test.ts   # the seeded regression snapshots
```

Sound recordings: NASA (public domain), Fg2 (public domain), theMinesAreShakin (CC0); see
`public/sounds/credits.json`.

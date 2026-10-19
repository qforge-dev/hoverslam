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

The browser simulator in [src/sim/droneship.ts](src/sim/droneship.ts) mirrors
`training/rocket/physics.py` and `env.py`; `bun test` checks it against recorded flights.

Sound recordings: NASA (public domain), Fg2 (public domain), theMinesAreShakin (CC0); see
`public/sounds/credits.json`.

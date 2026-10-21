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
lab run --detach app.py::benchmark --run NAME     # the final check, as a run of its own
```

### Benchmark

The final check of a trained pilot ([training/rocket/benchmark.py](training/rocket/benchmark.py)), about
40,000 fixed attempts: 4,000 realistic Falcon 9 landing conditions; 20,000 worlds from the whole training
range at difficulty 0.25, 0.5, 0.75 and 1; 14 factors swept edge to edge across their training range (8
levels × 100 attempts); and the 9 named scenarios × 500. The score is the mean of the realistic and ladder
landing rates, with a 95% confidence interval; scores carry fingerprints of the suite and the physics and only
compare when those match.

It runs as its own Labqoat run on a finished training run: the best checkpoints by their training exams fly
it, every number goes to the run's test metrics (`test/score`, `test/ladder_0.5/landing_rate`,
`test/sweep_wind_speed/level_3`, ... with the checkpoint's exam number as the step), the winner becomes the
run's best model and the full results stay in its `benchmark.json`. Locally:

```bash
PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python scripts/benchmark.py --run ../public/runs/NAME --mark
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
cd training && PYTHONPATH=.:../../../packages/world uv run python tests/record_parity.py
HOVERSLAM_RECORD=1 bun test tests/droneship.test.ts   # the seeded regression snapshots
```

Sound recordings: NASA (public domain), Fg2 (public domain), theMinesAreShakin (CC0); see
`public/sounds/credits.json`.

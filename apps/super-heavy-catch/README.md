# Super Heavy catch

Super Heavy flies home to Starbase and is caught by the launch tower's arms. Two pilots learn it: the booster's and
the tower's (the tower is scripted until Phase 3). The plan is
[docs/plans/super-heavy-catch.md](../../docs/plans/super-heavy-catch.md); the real figures behind every constant are
in [RESEARCH.md](RESEARCH.md).

## Website (local)

```bash
bun run fetch catch1-base   # download a run's exam flights from the catch-flights volume into public/runs
bun run dev                 # http://localhost:8766
```

The site is its own app on the shared `packages/viewer`, `packages/data` and `packages/sim`, like Falcon 9's. It shows:
- Super Heavy with its 33 Raptors lighting by ring.
- Starbase Pad 1 with the tower, carriage and arms moving as the frames say.
- Watch training, Test the model (the trained pilot flies the TypeScript simulator live), and the supercut.

Sounds are Falcon 9's for now, credited in `public/sounds/credits.json`, until Raptor recordings are approved.

## Training

Python (JAX) in [training/](training): the catch physics, a line-for-line twin of `src/sim/`, on the shared
training code in [packages/rl](../../packages/rl).

```bash
cd training
PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python -m catch.train --minutes 5      # a local run, CPU
lab run --detach app.py::scratch --prefix catch6 --minutes 480                  # two pilots, one L40S each
lab run --detach app.py::benchmark_runs --runs '["catch6-base", "catch6-wide"]' # the final check
```

**Two pilots train side by side.** `base` has a 256-wide network; `wide` has a 512-wide network and smaller steps.

**The curriculum** starts about 175 m above the arms, 10 m off, in a light breeze. It grows to the real return:
from 3 to 8 km up, kilometres out, with weather, engine faults, a catch called off (it then sets down at an abort site
on land: no sea is simulated), and sensor noise.

**What the pilots see:** each sensor frame (54 inputs for the booster, 35 for the tower) and those 0.25, 0.5, 1, 2
and 3 s before it, each as late as the sensors deliver it: a memory from which the slower trends of a catch show.

**Rewards** follow Falcon 9's design:
- Potential shaping along the approach the real catches fly: a hover-slam to 30 m above the rails, lining up above
  the arms (the booster's body is between them for its last 62.5 m), then a slow final descent with the pins across
  and centred between the arms.
- A per-step cost for leaving that profile, except while waiting in the catch zone for the arms to close; small costs
  for propellant, time and every engine start.
- A catch bonus that grows with precision, gentleness (sink and drift), steadiness (lean and turning) and propellant
  left, each judged against that world's own catch limits.
- Graded costs for every failure, by speed, earned partly back the nearer to the catch point it ended.
- Losing control and hovering out the clock cost the most, so neither is ever a cheap way out.

**Exams and benchmark:**
- Every checkpoint flies 10 fixed exam scenarios, recorded for the website.
- The benchmark flies about 41,000 fixed attempts: realistic Starbase conditions, a difficulty ladder, 14 edge-to-edge
  sweeps and the scenarios.

## Tests

```bash
bun test apps/super-heavy-catch                                    # physics, and parity with the Python twin
cd training && uv run pytest                                       # the task, rewards, exam, benchmark, shared code
PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python tests/record_parity.py   # re-record parity after physics changes
```

Among the tests, a plain autopilot catches a booster dropped above the arms: the task can be flown.

## The interface is fixed

Every parameter, observation slot and action slot that any phase needs is defined now, including those of the
arms' contact (Phase 2) and the tower pilot (Phase 3). Ones unused in Phase 1 sit idle. A pilot is trained against
these shapes, and changing them afterwards means training from scratch.

The layouts are named lists in `src/sim/catch.ts`, mirrored in `training/catch/env.py`:
- `BOOSTER_OBSERVATION` and `BOOSTER_ACTIONS` for the booster's pilot.
- `TOWER_OBSERVATION` and `TOWER_ACTIONS` for the tower's.

The parameter table is `training/catch/params.py`, which generates `public/params.json`.

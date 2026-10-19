# Falcon 9 hoverslam

A Falcon 9-style booster learns to land on a droneship with reinforcement learning. Training runs on
Labqoat GPUs; the 3D viewer replays how the model flew at every stage of training, and a live sandbox
lets you change the weather while the trained model flies.

## Train

Training lives in [training/](training) (Python, JAX); run these from there.

```bash
cd training
lab run --detach app.py::sweep --prefix wave3 --gpus 4 --per-gpu 2 --minutes 120
```

`sweep` spreads the `VARIANTS` in [training/app.py](training/app.py) over several GPUs, `--per-gpu` agents on each. A
GPU's throughput is shared by its agents, so keep 1–2 per GPU and add GPUs to train more variants.
Each agent steps 8192 environments at once, and exams are written on a background thread, so the
GPU stays busy. For a single run:

```bash
lab run --detach app.py::train --name solo --minutes 60
lab run --detach app.py::continue_best --prefix cont1   # keep training the best model, one A10G per setting
```

Flags worth knowing:

| Flag | What it does |
|---|---|
| `--agents '{"a": {"curriculum_threshold": 0.3}}'` | agents trained side by side on this GPU and their PPO settings |
| `--ranges '{"wind_speed": [0, 30]}'` | widen or narrow what training samples from |
| `--fixed '{"gravity": 3.71}'` | pin a parameter everywhere (train for Mars) |
| `--num-envs`, `--rollout`, `--hidden` | batch shape and network width |

Runs are ranked by `val/landing_rate`: the share of landings over the fixed exam scenarios.
Locally, without a GPU: `PYTHONPATH=. uv run python -m rocket.train --minutes 2 --num-envs 256`
(add `--warm ../public/runs/first-flight/exam_0052` to continue a trained model).

## Watch

Live: https://qforge-dev.github.io/hoverslam/

```bash
bun run fetch first-flight            # NAME-AGENT into public/runs; run again to pick up new exams
bun run dev                           # then open http://localhost:8765
```

The viewer shows one model: the best one. Exam scores use 24 attempts per scenario and are noisy, so
candidates are flown again locally, 200 attempts per scenario on the current physics, and the winner is
marked in its run's index:

```bash
cd training && PYTHONPATH=. uv run python scripts/evaluate.py --mark ../public/runs/*/exam_005*.policy.bin
```

Add `?runs` to the URL for a picker of every fetched training run, or `?run=NAME` for one. Run names are
`wave{sweep}g{gpu}-{variant}`: `cur25` advances the curriculum once 25% of attempts land, `fast` takes
bigger curriculum steps, `lr5` / `lr7` use a learning rate of 5e-4 / 7e-4, `ent3` a larger exploration
bonus, `gamma998` a longer horizon, `base` the defaults. `first-flight` was the first single run.

Publish the page to the `gh-pages` branch. It ships the best model's weights and a compact recording of
training (every checkpoint and attempt, one file per scenario loaded on demand, 16-bit, cut at each
attempt's end): about 15 MB instead of 120, with under 2 MB fetched before it plays.

```bash
bun run build                         # site/, from the run marked with the best model
cd site && git init -q -b gh-pages && git add -A && git commit -qm Deploy \
  && git push -f https://github.com/qforge-dev/hoverslam.git gh-pages && rm -rf .git
```

Three modes:

- **Watch training** replays the exams. Drag the timeline through checkpoints (`←` `→`); every
  checkpoint flies the same scenarios with the same seeds, so differences come from the model alone.
  Diamonds mark milestones; **Learning curves** shows landing rates and how the strategy changes;
  **Ghosts** (`g`) flies earlier checkpoints alongside.
- **Test the model** hides all of that: pick a pilot (the best model by default), pick conditions, and
  it flies live in the browser in a TypeScript port of the simulator ([src/sim/droneship.ts](src/sim/droneship.ts)).
  Wind and waves have compasses that turn with the camera.
  Sliders change the world mid-flight; ⟲ settings apply at the next launch.

- **Supercut** flies every filmed attempt from the first try to the best model at once (both attempts of
  every checkpoint, up to 100 boosters from two starts): failures tinted red to amber, the first landing
  and two in between in green and called out, crashes and splashes counted live, ending on the best
  model's own landing. **Record 9:16** (Reels, TikTok, Shorts) or **Record 16:9** (X,
  LinkedIn, YouTube) renders it at 1080p with the titles and sound burned in and downloads an MP4
  (WebM where the browser can't write MP4); recording stops by itself after the landing.

Cameras: **Drone** (`1`) follows the booster at the angle and distance you leave it: drag to orbit,
scroll to zoom, `A` `D` circle, `W` `S` closer / farther, `Q` `E` lower / higher; left alone it circles
slowly. **Free** (`2`) flies anywhere like a game: `W` `A` `S` `D` move, `Q` `E` down / up, `Shift`
fast, drag to look, scroll changes speed, `F` faces the booster. **Model confidence** is the critic's
own live estimate that the attempt will land. **Sound** plays recorded rocket audio plus synthesised
wind, sea and impacts; **▾** opens the mix. Play/pause `space`, restart `r`.

## The world

[training/rocket/params.py](training/rocket/params.py) lists all 63 parameters: planet, wind, weather, sea and
droneship, booster structure, engine, controls, starting conditions, sensors. Each has a nominal
value, an easy value where the curriculum starts, and the range training reaches once the model
lands reliably.

Physics ([training/rocket/physics.py](training/rocket/physics.py), 100 Hz, 20 Hz flight computer):

- 6-DoF rigid body with Falcon 9 first-stage numbers: 47.7 m with interstage, 3.66 m diameter,
  25.6 t dry, one Merlin 1D at 854 kN and Isp 283 s, minimum throttle above hover thrust.
- Centre of mass and inertia move as propellant drains; propellant slosh as a damped spring-mass.
- Ignition delay and limited relights, throttle lag, gimbal range and slew rate, grid fins that need
  airflow, cold-gas thrusters with a gas budget, thrust noise and misalignment.
- Exponential atmosphere; wind with shear and veer, gusts, turbulence, updrafts and microbursts.
- The sea is four deep-water wave trains; the barge heaves, rolls and pitches as a damped oscillator
  driven by the water under its hull, and drifts and wanders on station.
- Spring-damper landing legs with friction on a wet or dry deck; touchdown cuts the engine.
- Noisy, delayed sensors with GPS dropouts.

Not modelled: Mach effects, multi-engine landing burns, crushable leg cores, the landing load on the
barge.

[src/sim/droneship.ts](src/sim/droneship.ts) must stay in step with `training/rocket/physics.py` and
`training/rocket/env.py`; [tests/droneship.test.ts](tests/droneship.test.ts) holds it to recorded
flights. After changing the parameter table, regenerate the viewer's copy (from `training/`):
`PYTHONPATH=. uv run python -m rocket.params > ../public/params.json`.

## Sounds

The engine roar, ignition, sonic boom and explosion are real recordings, cut, looped and
loudness-normalised by [training/scripts/make_sounds.py](training/scripts/make_sounds.py) into
`public/sounds/` (sources and licenses in `public/sounds/credits.json`). Wind, sea, rain, legs and touchdown are
synthesised. The mix in [packages/viewer/src/audio.ts](../../packages/viewer/src/audio.ts) places every source at a calibrated
level in dB, fades booster sounds with distance (inverse distance, air absorption, speed-of-sound delay)
and limits the master.

- NASA Kennedy Space Center, *SpaceX CLPS IM-2 Live Launch Coverage – Pad Mic 1, Pad Mic 2* and
  *Nancy Grace Roman Space Telescope Launch – NASA Causeway, Landing Zone 2*: public domain (NASA),
  via Wikimedia Commons.
- Fg2, *Explosions-LS100155.ogg*: public domain, via Wikimedia Commons.
- theMinesAreShakin, *rocket engine*: CC0, via OpenGameArt.

To rebuild the clips, download the originals listed in `credits.json` into a folder and run
`uv run python scripts/make_sounds.py FOLDER` in `training/`.

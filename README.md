# Hoverslam

Rockets that learn to land with reinforcement learning, trained on Labqoat GPUs and shown in a 3D viewer
that replays every stage of training, flies the trained model live while you change the world, and cuts
every attempt into one shareable video.

Live: https://qforge-dev.github.io/hoverslam/

## Layout

A Bun workspace for the TypeScript (strict, no `any`), with each mission's Python training next to its app.

```
apps/
  falcon-9-hoverslam/   A Falcon 9 booster landing on a droneship (README inside)
    src/                the mission: Falcon 9 model, droneship, the droneship simulator, milestones
    training/           its training in Python (JAX on GPU, the Labqoat app, evaluation)
    tests/              the simulator against recorded flights
    scripts/            dev server, site build, fetching runs
packages/
  sim/                  @hoverslam/sim: flight-simulation core with no dependencies: vector math,
                        seedable randomness, the atmosphere, the neural pilot, and the contracts a
                        mission's simulator and recordings meet (Simulator, CoreFrame, ParamTable)
  data/                 @hoverslam/data: training runs (full and packed for the web), frames,
                        the milestone engine, practice-flight counts, formatting
  viewer/               @hoverslam/viewer: three.js and DOM building blocks (stage, sky and sea,
                        particles, engine plume, effects, sound, video recorder, cameras, charts,
                        world controls) and MissionViewer, which runs Watch / Test / Supercut for any
                        Mission it is given
```

Training stays in Python because it runs as JAX on GPUs: thousands of boosters in parallel per GPU. The
browser flies the same physics through a TypeScript twin; `apps/*/tests` check the twin flies exactly
like its recorded flights.

## Commands

```bash
bun install
bun run dev          # the Falcon 9 viewer at http://localhost:8765
bun run typecheck    # every package and app
bun test             # simulator golden tests
bun run build        # the static site for GitHub Pages, in apps/falcon-9-hoverslam/site
```

## A new mission

Add `apps/<mission>/` with:

- a `Simulator` (from `@hoverslam/sim`) for its physics, in TypeScript, plus its training in `training/`;
- a `VehicleModel` and a `LandingSite` (the vehicle and where it lands, drawn from frames);
- a `Mission` (from `@hoverslam/viewer`): those plus its outcomes, flight callouts, milestone rules,
  chart series and how its parameters read in the world controls;
- `src/main.ts`, the composition root: build the services and hand them to `MissionViewer`.

The viewer, cameras, charts, sound, supercut and recording come with it.

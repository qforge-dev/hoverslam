# Plan: Super Heavy caught by Mechazilla

A second mission for Hoverslam: Starship's Super Heavy booster returns to Starbase and is caught out of the
air by the launch tower's arms ("chopsticks", the tower nicknamed Mechazilla). A pilot learns to fly the
booster into the arms; later a second pilot learns to drive the arms. As close to the real thing as we can
make it: the vehicle, the tower, the site, the flight profile, and real recorded sound.

This plan is written to start a fresh conversation from. Everything it relies on in this repo is named.

## What we already have (reuse, don't rebuild)

- **Monorepo** (Bun workspaces, strict TS): `packages/sim` (math, atmosphere, aerodynamics with grid-fin
  stall and plume shielding, policy runner, params, the `Simulator` contract), `packages/data` (runs,
  frames, milestones), `packages/viewer` (Watch training, Test the model, Supercut, cameras, audio,
  effects, HUD; a mission plugs in through `packages/viewer/src/mission.ts`).
- **Falcon 9 mission** `apps/falcon-9-hoverslam`: the pattern to copy. TS simulator in `src/sim/`, a
  bit-for-bit Python twin in `training/rocket/` (JAX), tests on both sides, a float64 parity check
  (`tests/parity.test.ts` + `training/tests/record_parity.py`), regression snapshots.
- **Training on Labqoat** (`training/app.py`): PPO with a two-head critic, self-paced curriculum, domain
  randomisation, exams at least every 30 min, checkpoints every 30 min, the `scratch` workflow.
- **Benchmark v2** (`training/rocket/benchmark.py`): realistic set, difficulty ladder, edge-to-edge
  sweeps, named scenarios, all reported as Labqoat test metrics; runs as its own Labqoat run.

## Phase 0 — research, before any code (one conversation)

Collect real figures with sources into `apps/super-heavy-catch/RESEARCH.md`; every number in the
simulator later points back to a line there. Sources to use: SpaceX flight pages and updates, FAA
documents, NASASpaceflight and Everyday Astronaut breakdowns, Wikipedia (for its citations), photos and
drone footage of Starbase (for geometry only).

Figures to pin down (the values below are my starting knowledge and **must be verified**):

| What | Starting point to verify |
|---|---|
| Booster size | about 71 m tall, 9 m diameter, stainless steel; Block 1 vs Block 2 differences |
| Engines | 33 Raptors: 3 centre and 10 inner gimballed, 20 outer fixed; sea-level thrust per engine (Raptor 2 vs 3) |
| Landing sequence | boostback, coast, landing burn on 13 engines, final hover-slam on the 3 centre engines |
| Masses | dry mass, landing propellant, centre of mass; methane/LOX tank layout for slosh |
| Grid fins | 4 on Block 1, 3 larger ones on Block 2; fixed (not folding); size and authority |
| Catch hardware | the booster's catch points under the grid fins; how they meet the arm rails |
| The tower | height (about 146 m), arms (about 36 m long), carriage travel, arm close speed, shock absorbers |
| The catch | approach path (the divert from offshore to the tower at landing-burn start), touchdown speed onto the arms, engine cutoff timing |
| History | flights caught (first on 13 Oct 2024) and aborted to the Gulf, and why; what each looked like |
| Site | Starbase layout: tower, launch mount, tank farm, beach, the Gulf; tower orientation; typical wind and sea |

Done when every simulator constant has a sourced value or an explicit "estimated, because".

## Phase 1 — the booster flies to the tower (one or two conversations)

**Physics** (`apps/super-heavy-catch/src/sim/` + `training/`), reusing `packages/sim` wherever it fits:
- Rigid body as Falcon 9 (quaternion attitude, varying mass and inertia), dimensions and masses from
  Phase 0. Aerodynamics through `packages/sim` `Aerodynamics` with Super Heavy geometry (3 or 4 grid fins:
  extend the fin model from two fin pairs to N fins at given angles).
- **Engine cluster**: 33 engines in 3 rings. Actions command rings, not engines (centre 3, inner 10, outer
  20): ring on/off, a shared throttle, gimbal of the gimballed rings. Engine-out as a randomised fault.
  Thrust with ambient pressure, start-up delay, limited relights, as on Falcon 9.
- Methane/LOX propellant with slosh in both tanks; ullage; propellant for the burn as a randomised start.
- Start: after boostback, a few km up, offshore, falling; the pilot must divert to the tower.
- **Success, this phase**: the catch points pass through a catch box at the arms (position, speed,
  attitude and rate limits from Phase 0) and the engines shut down in it. Arms closed by a simple rule.
- Tower and arms as solid obstacles: hitting them is a crash. Missing ends in the Gulf, on the beach or
  on the launch mount (each its own outcome).
- Python twin, tests (property tests per effect), float64 parity, as Falcon 9.

**Training**: the same PPO, curriculum and Labqoat workflows. Extract what both missions share from
`apps/falcon-9-hoverslam/training/rocket/` (ppo, train loop, exams, benchmark, recorder) into a shared
Python package (a uv workspace member, e.g. `packages/rl`), the way `packages/sim` is shared on the TS side.

## Phase 2 — a real catch (one conversation)

- Arms as moving bodies: carriage height, each arm's swing, rails with spring-damper contact and
  friction against the catch points; the booster settles onto the arms, rocks, and is held or slips.
- New outcomes: caught, slid off, struck the tower, crushed a catch point (too fast onto the rails).
- A scripted tower controller: tracks the booster's catch points with the carriage, closes the arms when
  the booster is inside the catch box, with the real arm speeds.
- Benchmark for this mission: realistic Starbase conditions, the difficulty ladder, sweeps (wind, gusts,
  engine-out, propellant, divert distance, arm speed), named scenarios (calm day, gusty, engine out on the
  landing burn, short of propellant, late divert).

## Phase 3 — two pilots: the tower learns too (one or two conversations)

- A second policy drives the tower: carriage up and down, arms open and close, within real speed limits.
- Each pilot sees the other: the tower sees the booster's state; the booster sees the arms' state.
- Shared reward for a clean catch, shaped for each (the booster for a gentle, centred arrival; the tower
  for meeting it without striking it). Train both together (PPO per agent with a shared centralised
  critic, MAPPO-style) and compare against the scripted tower on the benchmark.
- In the viewer this is the visible part: the arms moving to meet the booster, not on a fixed script.

## Phase 4 — the viewer (alongside Phases 1 to 3)

- **3D booster** as the real one from Phase 0 references: steel with its weathering and soot, chines,
  the grid fins, the hot-staging ring, 33 engines lighting by ring, the methane plume (bluer, cleaner than
  RP-1, with the sooty-orange outer edge of the real landing burns), venting.
- **Starbase**: the tower with carriage and arms (animated from frames), launch mount, tank farm, the
  beach and the Gulf, at the real layout and orientation. Night and dusk lighting options (most catches
  were in morning light).
- **Cameras**: the classic views of a catch (tower-top, chase drone, beach-side long lens, a view from
  the arm).
- **Mission plug-in**: the catch app has its own website (as `apps/falcon-9-hoverslam` has), built on
  `packages/viewer` by implementing its `Mission`, `VehicleModel` and `LandingSite`. Some of the viewer
  assumes a sea and a ship (`Ocean`, deck surfaces); make those optional in the package rather than
  special-casing the new mission.
- **Sound, as real as possible, legally**: real recordings of Raptor engines, Super Heavy's sonic booms
  on return, the catch. Only recordings whose licence allows it: public domain, CC0 or CC BY (Wikimedia
  Commons, Freesound, Internet Archive with an explicit licence), credited in `public/sounds/credits.json`
  as Falcon 9's are. SpaceX broadcast audio and YouTube rips are copyrighted: not usable. Each download
  is approved by the user first (filename, source, licence, size). Where no usable recording exists,
  synthesise from the ones we have (layering, filtering) and say so in the credits.

## Order and size

| Conversation | Delivers |
|---|---|
| 1 | Phase 0 research document; app skeleton; booster physics with tests (done: RESEARCH.md, `src/sim/`, 45 property tests; N grid fins in `packages/sim` `GridFins`) |
| 2 | Python twin, parity, shared `packages/rl`; first training run (catch box) (done: JAX twin with float64 parity on 8 flights, `packages/rl`, exam, benchmark, Labqoat app, two 8-hour A10G runs; plus the local website from row 4) |
| 3 | Phase 2 arms and contact; scripted tower; benchmark; viewer: booster and tower models |
| 4 | Starbase scene, cameras, sounds (with approvals); training to a first real catch |
| 5 | Phase 3 two pilots; comparison against the scripted tower; site |

Training cost per real attempt: the same scale as Falcon 9 (several A10G-hours per from-scratch run);
the cluster of 33 engines and the arms add simulation cost: measure before planning GPU time.

## Decisions (asked 20 Oct 2026)

- **Booster generation: Block 1.** The user's rule was the latest block if all the needed data could be found,
  Block 1 otherwise. For V3, no booster has been caught yet; its dry mass, grid fin size and catch points are
  unpublished or conflicting; and its Pad 2 tower is different and has no catch. Block 1 has three catches at
  Pad 1 (Flights 5, 7, 8). The reasoning is in `apps/super-heavy-catch/RESEARCH.md`.
- **Site: a separate website per app, sharing the common packages.**
  - `apps/falcon-9-hoverslam` keeps its own site, and `apps/super-heavy-catch` gets a second one.
  - Both build on the shared `packages/sim`, `packages/data` and `packages/viewer`.
  - The catch site has its own environment: the tower and the land, not the sea and a ship.
  - Whatever both missions need belongs in the packages, not copied into either app.
- **Tower pilot: a must.** The second, learned pilot driving the tower is part of the mission, not a stretch
  goal. Phase 3 is required.
- **The interface is fixed from the start** (the user's rule). Every parameter, observation slot and action slot
  that any phase needs must exist before the first training run, even if unused (0) until its phase. Adding one
  later would mean training from scratch.
  - Phase 1 therefore already has the carriage and both arms as state, the tower pilot's observation and actions,
    the rails' contact parameters, a catch go/no-go with soft splashdown, sea state and the tower's wake.
  - The layouts are the named lists in `apps/super-heavy-catch/src/sim/catch.ts`.
  - Review them before conversation 2 starts training.

## If "Falcon Heavy" was meant literally

Falcon Heavy's two side boosters landing side by side at Cape Canaveral (LZ-1 and LZ-2) would be a much
smaller mission: two Falcon 9-like boosters from our existing physics, flown by one pilot each at the same
time on land pads, with the core stage on a droneship as an option. It needs no new physics, only a land
site and a two-vehicle viewer, and could come before or after the tower catch.

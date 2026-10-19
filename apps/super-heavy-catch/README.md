# Super Heavy catch

Super Heavy flies home to Starbase and is caught by the launch tower's arms. Two pilots learn it: the booster's
and the tower's. The plan is [docs/plans/super-heavy-catch.md](../../docs/plans/super-heavy-catch.md), and the
real figures behind every constant are in [RESEARCH.md](RESEARCH.md).

## What is here

- [src/sim/](src/sim) is the simulator:
  - [booster.ts](src/sim/booster.ts): Block 1, 33 Raptors in three rings, four grid fins, catch pins, propellant
    and slosh.
  - [tower.ts](src/sim/tower.ts): Pad 1's tower, its carriage and arms, the launch mount, the pad and the Gulf.
  - [catch.ts](src/sim/catch.ts): the simulation, with the observation and action layouts of both pilots.
  - [params.ts](src/sim/params.ts): every world parameter with its training range.
- [tests/](tests) holds property tests of the physics:

```bash
bun test apps/super-heavy-catch
```

- **To come:** [src/scene/](src/scene) (the 3D booster and Starbase, on this app's own website, built on the
  shared `packages/viewer`) and [training/](training) (the Python twin and PPO on Labqoat).

## The interface is fixed

Every parameter, observation slot and action slot that any phase needs is defined now, including those of the
arms' contact (Phase 2) and the tower pilot (Phase 3). Ones that are unused in Phase 1 sit idle. A pilot is
trained against these shapes, and changing them afterwards means training from scratch.

The layouts are named lists in `catch.ts`:
- `BOOSTER_OBSERVATION` and `BOOSTER_ACTIONS` for the booster's pilot.
- `TOWER_OBSERVATION` and `TOWER_ACTIONS` for the tower's.

The tower's pilot is injected into `CatchSimulator`. `ScriptedTower` flies it by rule today.

# rud

Rockets that learn to land with reinforcement learning, trained on Labqoat GPUs and shown in a 3D viewer. The
name is a rapid unscheduled disassembly: what every pilot does for its first few million steps. Code shares it:
`@rud/*` in TypeScript, `rud_rl` and `rud_world` in Python.

Live: https://qforge-dev.github.io/hoverslam/

## Structure

```
apps/falcon-9-hoverslam/   Falcon 9 landing on a droneship (viewer app + Python training)
apps/super-heavy-catch/    Super Heavy caught by the tower at Starbase (viewer app + Python training)
packages/sim/              flight-simulation core and the contracts a mission implements
packages/data/             training runs, frames, milestones
packages/viewer/           3D viewer: Watch training, Test the model, Supercut
packages/rl/               rud_rl: the Python training every mission shares (PPO, loop, recorder, benchmark core)
packages/world/            rud_world: the Python world physics every mission's training twin shares
```

## Commands

```bash
bun install
bun run dev         # viewer at http://localhost:8765
bun run typecheck
bun test
bun run build       # static site for GitHub Pages
```

Training: see [apps/falcon-9-hoverslam/README.md](apps/falcon-9-hoverslam/README.md).

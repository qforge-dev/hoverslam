# Scene

The 3D booster and Starbase (Phase 4 of the plan).

- **The booster** ([`superheavy.ts`](superheavy.ts)): steel with soot, the chines, four grid fins, 33 engines lit by
  ring.
- **The tower** ([`mechazilla.ts`](mechazilla.ts)): the nine-section lattice with its crown, sheaves and hoist
  cables, the carriage and its two arms with their sleds, bumpers and actuators, the ship quick-disconnect arm, the
  propellant lines and the winch house. The lattice is instanced steelwork ([`steelwork.ts`](steelwork.ts)).
- **The pad** ([`pad.ts`](pad.ts)): the deluge tanks, the tank farm and the pipe rack. No launch mount is drawn,
  though the simulator keeps one under the catch point. [`starbase.ts`](starbase.ts) puts it all on land at the real layout and orientation
  (no sea is drawn).

The tower geometry is in [`../sim/tower.ts`](../sim/tower.ts) and RESEARCH.md §8–10. This app gets its
own website, as `apps/falcon-9-hoverslam` has. Both build on the shared `packages/viewer`, `packages/sim` and
`packages/data`, and this site has its own land environment instead of the sea and ship.

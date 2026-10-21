// The Pad 1 launch and catch tower ("Mechazilla") in the tower's own frame: x along u (towards the launch mount, the
// way the arms reach), y along v (across the arms), z up from the foot of the tower. Everything that the simulator
// judges against (tower.ts) is drawn where the simulator puts it:
//   - the lattice fills the 2 × halfWidth square up to `height`;
//   - each arm hinges at (halfWidth, ±(closedFace + armWidth / 2)) at the rails' top, armLength long, armWidth wide
//     and armDepth deep below the rails (the truss tapers only beyond the catch point, where anything reaching the
//     arm meets its top first), with its inner face (bumpers within the 0.1 m gap) closedFace off the catch line
//     when closed;
//   - the shock-absorber sleds' top is the rails' top, under the pins at the catch point.
// The rest follows the public descriptions (RESEARCH.md §8, Wikipedia's Starbase article): nine stacked dark-grey
// truss sections with X bracing, a lightning rod and weather mast on top, sheaves at the crown carrying the hoist
// cables down to the carriage and back to the winch house at the base, a carriage riding three sides of the tower
// with the arms hinged at its front corners and swung by linear hydraulic actuators, and the ship quick-disconnect arm
// stowed along the side above the catch height with its propellant lines up the back.

import * as THREE from "three";
import type { TowerGeometry } from "../sim/tower";
import { canvasTexture, placeRod, rod, Steelwork, type V3 } from "./steelwork";

/** The steel and the other finishes the tower is made of. */
export interface TowerMaterials {
  steel: THREE.MeshStandardMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  sled: THREE.MeshStandardMaterial;
  insulated: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  cable: THREE.MeshStandardMaterial;
  cladding: THREE.MeshStandardMaterial;
}

export function towerMaterials(): TowerMaterials {
  // Galvanised and painted structural steel weathers to a dark, slightly warm grey; the instances' shades vary it.
  const steel = new THREE.MeshStandardMaterial({ color: 0x5d6064, roughness: 0.72, metalness: 0.55 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x45474b, roughness: 0.7, metalness: 0.6 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x1d1d1e, roughness: 0.95, metalness: 0 });
  const sled = new THREE.MeshStandardMaterial({ color: 0xc8a032, roughness: 0.55, metalness: 0.35 });
  const insulated = new THREE.MeshStandardMaterial({ color: 0xc9cbcc, roughness: 0.45, metalness: 0.5 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd8dadc, roughness: 0.2, metalness: 0.95 });
  const cable = new THREE.MeshStandardMaterial({ color: 0x2a2b2c, roughness: 0.5, metalness: 0.8 });
  const corrugated = canvasTexture(256, 256, (g) => {
    g.fillStyle = "#8c9196";
    g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 8) {
      const grad = g.createLinearGradient(x, 0, x + 8, 0);
      grad.addColorStop(0, "rgba(255,255,255,0.18)");
      grad.addColorStop(0.5, "rgba(0,0,0,0.12)");
      grad.addColorStop(1, "rgba(255,255,255,0.18)");
      g.fillStyle = grad;
      g.fillRect(x, 0, 8, 256);
    }
    const dirt = g.createLinearGradient(0, 256, 0, 0);
    dirt.addColorStop(0, "rgba(90,80,60,0.35)");
    dirt.addColorStop(0.3, "rgba(90,80,60,0)");
    g.fillStyle = dirt;
    g.fillRect(0, 0, 256, 256);
  });
  const cladding = new THREE.MeshStandardMaterial({ map: corrugated, roughness: 0.6, metalness: 0.4 });
  return { steel, darkSteel, rubber, sled, insulated, chrome, cable, cladding };
}

/** Height of the ship quick-disconnect arm's centre: the ship's aft end on a stacked vehicle [estimated]. */
const SQD_HEIGHT = 103;
/** Depth of the arms' truss at the tip, where the bottom chord has risen towards the rails. */
const ARM_TIP_DEPTH = 3.6;
const SQD_LENGTH = 19;
/** Its hinge post, behind the tower's -v corner (u, v). */
const SQD_POST = [-9.4, -10.4] as const;
/** The stacked tower: nine prefabricated sections, each braced in two bays. */
const SECTIONS = 9;
const BAYS_PER_SECTION = 2;
/** Corner columns' side, m. */
const COLUMN = 1.1;
/** The carriage reaches this far above and below the rails' top. */
const CARRIAGE_TOP = 2.0;
const CARRIAGE_BOTTOM = -11.0;
/** The hoist cables come down to the carriage's top girder here (u), either side of the middle (±v). */
const CABLE_U = 7.2;
const CABLE_V = 2.5;
/** The arms' actuators pivot this far out from the tower's middle, outboard of the carriage's sides. */
const ACTUATOR_V = 8.5;
const SHEAVE_RADIUS = 1.6;
/** The winch house at the tower's back: centre along u, and its size. */
const WINCH: V3 = [-15, 0, 0];
const WINCH_SIZE: V3 = [13, 12, 10];

export class Mechazilla {
  /** The whole tower in its own frame: turn it to the tower's heading. */
  readonly group = new THREE.Group();
  readonly carriage = new THREE.Group();
  readonly arms: [THREE.Group, THREE.Group];
  private readonly actuators: { barrel: THREE.Mesh; rod: THREE.Mesh; anchor: THREE.Vector3; lug: THREE.Vector3 }[] = [];
  private readonly liftCables: THREE.Mesh[] = [];
  private readonly lugWorld = new THREE.Vector3();
  private readonly direction = new THREE.Vector3();
  private readonly end = new THREE.Vector3();

  constructor(
    private readonly g: TowerGeometry,
    private readonly m: TowerMaterials,
  ) {
    this.group.add(this.lattice(), this.crown(), this.backOfTower());
    this.group.add(this.shipArm());
    this.arms = [this.arm(1), this.arm(-1)];
    this.buildCarriage();
    this.group.add(this.carriage);
  }

  /** Moves the carriage (m above or below its catch position) and swings the arms (opening × openAngle). */
  update(carriage: number, openA: number, openB: number): void {
    const g = this.g;
    this.carriage.position.z = g.railTop + carriage;
    const opens = [openA, openB];
    this.arms.forEach((arm, k) => {
      arm.rotation.z = (k === 0 ? 1 : -1) * opens[k]! * g.openAngle;
    });
    // The actuators follow their lugs on the arms: the barrel stays on its trunnion, the rod reaches the lug.
    this.actuators.forEach((a, k) => {
      const arm = this.arms[k]!;
      this.lugWorld.copy(a.lug).applyEuler(arm.rotation).add(arm.position);
      this.direction.copy(this.lugWorld).sub(a.anchor).normalize();
      this.end.copy(a.anchor).addScaledVector(this.direction, 6.0);
      placeRod(a.barrel, a.anchor, this.end);
      this.end.copy(a.anchor).addScaledVector(this.direction, 5.5);
      placeRod(a.rod, this.end, this.lugWorld);
    });
    // The hoist cables run from the crown's sheaves down to the carriage's top girder.
    const top = g.height + 2.0;
    const bottom = g.railTop + carriage + CARRIAGE_TOP;
    for (const [i, c] of this.liftCables.entries()) {
      const v = (i % 2 ? 1 : -1) * (CABLE_V + (i < 2 ? 0 : 0.5));
      placeRod(c, [CABLE_U, v, top], [CABLE_U, v, bottom]);
    }
  }

  /** The tower's own steel: corner columns, girts, X bracing, plan bracing and the stair and lift core inside. */
  private lattice(): THREE.Group {
    const g = this.g;
    const s = new Steelwork(11, 0.1, 0.06);
    const c = g.halfWidth - COLUMN / 2;
    const section = g.height / SECTIONS;
    const bay = section / BAYS_PER_SECTION;
    for (let k = 0; k < SECTIONS; k++) {
      // Each prefabricated section is a little different in shade: they were built and painted apart.
      const shade = s.tint(1);
      const z0 = k * section;
      for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
        s.box([x * c, y * c, z0 + section / 2], [COLUMN, COLUMN, section], shade);
        // The splice where this section was bolted onto the one below.
        if (k > 0) s.box([x * c, y * c, z0], [COLUMN + 0.36, COLUMN + 0.36, 0.5], shade);
      }
      for (let f = 0; f < 4; f++) {
        const a = (f * Math.PI) / 2;
        const n: V3 = [Math.cos(a), Math.sin(a), 0];
        const t: V3 = [-Math.sin(a), Math.cos(a), 0];
        const p = (along: number, z: number): V3 => [n[0] * c + t[0] * along, n[1] * c + t[1] * along, z];
        for (let b = 0; b < BAYS_PER_SECTION; b++) {
          const za = z0 + b * bay + (k === 0 && b === 0 ? 0.6 : 0);
          const zb = z0 + (b + 1) * bay;
          // A heavy girt where the sections join, a lighter one between bays. Each lies in the face plane, its
          // flanges facing in and out; the two diagonals of the X sit at different depths so no faces coincide.
          if (b === 0) s.ibeam(p(-c, za + 0.45), p(c, za + 0.45), 0.9, 0.6, n, shade);
          else s.ibeam(p(-c, za), p(c, za), 0.7, 0.45, n, shade);
          s.ibeam(p(-c, za + 0.5), p(c, zb - 0.3), 0.5, 0.42, n, shade, 0);
          s.ibeam(p(c, za + 0.5), p(-c, zb - 0.3), 0.5, 0.42, n, shade, -0.18);
        }
        // Plan bracing at each joint: a diamond between the faces' midpoints, clear of the core.
        const zj = z0 + (k === 0 ? 1.05 : 0.45);
        const next = ((f + 1) * Math.PI) / 2;
        s.ibeam([n[0] * c, n[1] * c, zj], [Math.cos(next) * c, Math.sin(next) * c, zj], 0.4, 0.34, [0, 0, 1], shade);
      }
    }
    // The top girts close the last section.
    for (let f = 0; f < 4; f++) {
      const a = (f * Math.PI) / 2;
      const n: V3 = [Math.cos(a), Math.sin(a), 0];
      const t: V3 = [-Math.sin(a), Math.cos(a), 0];
      s.ibeam(
        [n[0] * c - t[0] * c, n[1] * c - t[1] * c, g.height - 0.75],
        [n[0] * c + t[0] * c, n[1] * c + t[1] * c, g.height - 0.75],
        1.0,
        0.7,
        n,
      );
    }
    // The core: stairs and the lift shaft up the middle, with landings at every joint.
    const core = 1.9;
    const coreShade = s.tint(1.12);
    for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
      s.box([x * core, y * core, g.height / 2], [0.4, 0.4, g.height - 1.4], coreShade);
    }
    for (let z = 3.3; z < g.height - 2; z += 3.3) {
      for (let f = 0; f < 4; f++) {
        const a = (f * Math.PI) / 2;
        const n: V3 = [Math.cos(a), Math.sin(a), 0];
        const t: V3 = [-Math.sin(a), Math.cos(a), 0];
        s.member([n[0] * core - t[0] * core, n[1] * core - t[1] * core, z], [n[0] * core + t[0] * core, n[1] * core + t[1] * core, z], 0.22, 0.3, n, coreShade);
      }
      // A flight of stairs on alternate sides.
      const side = Math.round(z / 3.3) % 2 ? 1 : -1;
      s.member([-core, side * (core - 0.6), z - 3.3 + 0.2], [core, side * (core - 0.6), z - 0.1], 1.1, 0.18, [0, 0, 1], coreShade);
    }
    for (let k = 1; k < SECTIONS; k++) s.box([0, 0, k * section + 1.6], [2 * core - 0.1, 2 * core - 0.1, 0.16], coreShade);
    const group = new THREE.Group();
    group.add(s.mesh(this.m.steel));
    // The foundation the columns stand on.
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2 * g.halfWidth + 3, 2 * g.halfWidth + 3, 1.2), this.m.cladding);
    plinth.material = new THREE.MeshStandardMaterial({ color: 0x9a968d, roughness: 0.95 });
    plinth.position.z = 0.35;
    plinth.receiveShadow = plinth.castShadow = true;
    group.add(plinth);
    return group;
  }

  /** The top: a deck over the last section, the hoist sheaves front and back, a lightning rod and weather mast. */
  private crown(): THREE.Group {
    const g = this.g;
    const group = new THREE.Group();
    const s = new Steelwork(23, 0.08, 0.04);
    const top = g.height;
    const half = g.halfWidth;
    s.box([0, 0, top - 0.05], [2 * half, 2 * half, 0.5]);
    // Hand railing round the deck.
    for (let f = 0; f < 4; f++) {
      const a = (f * Math.PI) / 2;
      const n: V3 = [Math.cos(a), Math.sin(a), 0];
      const t: V3 = [-Math.sin(a), Math.cos(a), 0];
      const e = half - 0.15;
      s.member([n[0] * e - t[0] * e, n[1] * e - t[1] * e, top + 1.3], [n[0] * e + t[0] * e, n[1] * e + t[1] * e, top + 1.3], 0.1, 0.1, [0, 0, 1]);
      for (let k = -4; k <= 4; k++) {
        const along = (k / 4) * e;
        s.box([n[0] * e + t[0] * along, n[1] * e + t[1] * along, top + 0.75], [0.1, 0.1, 1.1]);
      }
    }
    // Sheave frames: two side plates per sheave, front sheaves overhanging the face the carriage rides.
    const centres: V3[] = [];
    for (const u of [CABLE_U - SHEAVE_RADIUS, -(CABLE_U - SHEAVE_RADIUS)]) {
      for (const v of [-CABLE_V - 0.25, CABLE_V + 0.25]) {
        centres.push([u, v, top + 2.0]);
        for (const dv of [-0.45, 0.45]) s.box([u, v + dv, top + 1.15], [2 * SHEAVE_RADIUS + 0.8, 0.18, 2.1]);
        s.box([u, v, top + 0.45], [2 * SHEAVE_RADIUS + 1.2, 1.4, 0.4]);
      }
    }
    // A beam across the top carrying the cables between the sheaves.
    s.ibeam([-(CABLE_U - SHEAVE_RADIUS), 0, top + 0.85], [CABLE_U - SHEAVE_RADIUS, 0, top + 0.85], 0.8, 0.6);
    group.add(s.mesh(this.m.darkSteel));
    const wheel = new THREE.CylinderGeometry(SHEAVE_RADIUS, SHEAVE_RADIUS, 0.5, 32);
    for (const c of centres) {
      const w = new THREE.Mesh(wheel, this.m.steel);
      w.position.set(c[0], c[1], c[2]);
      w.castShadow = true;
      group.add(w);
      // The cables over the top from the back sheaves to the front ones.
      group.add(rod([-(CABLE_U - SHEAVE_RADIUS), c[1], top + 2 + SHEAVE_RADIUS], [CABLE_U - SHEAVE_RADIUS, c[1], top + 2 + SHEAVE_RADIUS], 0.08, this.m.cable, 6));
    }
    // The lightning rod (3 m, to 146 m) and a small weather mast.
    group.add(rod([0, 0, top + 1.25], [0, 0, top + 3], 0.12, this.m.chrome, 8));
    group.add(rod([-half + 0.8, -half + 0.8, top + 0.2], [-half + 0.8, -half + 0.8, top + 4.2], 0.08, this.m.steel, 6));
    group.add(rod([-half + 0.8, -half + 1.6, top + 4.0], [-half + 0.8, -half, top + 4.0], 0.05, this.m.steel, 6));
    return group;
  }

  /** The winch house at the foot, its cables up to the crown, and the propellant lines up the back to the ship arm. */
  private backOfTower(): THREE.Group {
    const g = this.g;
    const group = new THREE.Group();
    const house = new THREE.Mesh(new THREE.BoxGeometry(WINCH_SIZE[0], WINCH_SIZE[1], WINCH_SIZE[2]), this.m.cladding);
    house.position.set(WINCH[0], WINCH[1], WINCH_SIZE[2] / 2 - 0.2);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(WINCH_SIZE[0] + 0.6, WINCH_SIZE[1] + 0.6, 0.5), this.m.darkSteel);
    roof.position.set(WINCH[0], WINCH[1], WINCH_SIZE[2] - 0.2 + 0.2);
    for (const o of [house, roof]) o.castShadow = o.receiveShadow = true;
    group.add(house, roof);
    // The hoist ropes leave the winch house through its roof and climb to the back sheaves.
    const back = -(CABLE_U - SHEAVE_RADIUS) - SHEAVE_RADIUS;
    for (const v of [-CABLE_V - 0.25, CABLE_V + 0.25]) {
      group.add(rod([WINCH[0] + WINCH_SIZE[0] / 2 - 1.2, v, WINCH_SIZE[2]], [back, v, g.height + 2.0], 0.08, this.m.cable, 6));
    }
    // Propellant and pressurant lines up the open back face, then out to the ship arm's hinge post behind the
    // tower's -v corner (the carriage wraps the front and both sides, so nothing can be fixed there).
    const u = -g.halfWidth - 0.6;
    const lines: [number, number][] = [
      [-1.2, 0.42],
      [0, 0.36],
      [1.0, 0.28],
    ];
    lines.forEach(([v, r], i) => {
      const z = SQD_HEIGHT - 2.2 - i * 1.0;
      const run = SQD_POST[0] + 1.1;
      group.add(rod([u, v, 0], [u, v, z], r, this.m.insulated, 14));
      group.add(rod([u, v, z], [run, v, z], r, this.m.insulated, 14));
      group.add(rod([run, v, z], [run, SQD_POST[1] + 0.8, z], r, this.m.insulated, 14));
    });
    // Brackets holding the lines to the tower every few metres.
    const s = new Steelwork(31);
    for (let z = 6; z < SQD_HEIGHT - 3; z += 8) s.member([u + 0.45, -1.8, z], [u + 0.45, 1.6, z], 0.3, 0.3);
    group.add(s.mesh(this.m.darkSteel));
    return group;
  }

  /**
   * The ship quick-disconnect arm, stowed along the tower's -v side above the catch height, outboard of the
   * carriage's path, on a hinge post braced to the back face.
   */
  private shipArm(): THREE.Group {
    const g = this.g;
    const s = new Steelwork(41, 0.08, 0.04);
    const width = 2.2;
    const depth = 3.0;
    const [u0, v] = SQD_POST;
    const u1 = u0 + SQD_LENGTH;
    const zt = SQD_HEIGHT + depth / 2;
    const zb = SQD_HEIGHT - depth / 2;
    for (const dv of [-width / 2 + 0.2, width / 2 - 0.2]) {
      s.member([u0, v + dv, zt - 0.2], [u1, v + dv, zt - 0.2], 0.4, 0.4);
      s.member([u0, v + dv, zb + 0.2], [u1, v + dv, zb + 0.2], 0.4, 0.4);
      for (let k = 0; k < 8; k++) {
        const ua = u0 + (k * SQD_LENGTH) / 8;
        const ub = u0 + ((k + 1) * SQD_LENGTH) / 8;
        s.member([ua, v + dv, k % 2 ? zt - 0.2 : zb + 0.2], [ub, v + dv, k % 2 ? zb + 0.2 : zt - 0.2], 0.26, 0.26);
        s.member([ua, v + dv, zb + 0.2], [ua, v + dv, zt - 0.2], 0.24, 0.24);
      }
    }
    s.box([(u0 + u1) / 2, v, zt + 0.05], [SQD_LENGTH, width - 0.1, 0.15]);
    // The hinge post, braced round to the tower's back face clear of the carriage's back housings.
    s.box([u0, v, SQD_HEIGHT], [1.4, 1.4, depth + 2.0]);
    for (const z of [zt + 0.7, zb - 0.7]) {
      s.member([u0, v, z], [u0, -g.halfWidth + 2.2, z], 0.9, 0.6);
      s.member([u0, -g.halfWidth + 2.2, z], [-g.halfWidth + 0.3, -g.halfWidth + 2.2, z], 0.9, 0.6);
    }
    // The QD plate at the far end, under its hood.
    s.box([u1 - 0.8, v, SQD_HEIGHT - 0.6], [2.4, 2.0, 3.8], s.tint(1.2));
    const group = new THREE.Group();
    group.add(s.mesh(this.m.darkSteel));
    for (const [dv, r] of [[-0.45, 0.3], [0.45, 0.24]] as const) {
      group.add(rod([u0, v + dv, zt + 0.45], [u1 - 2, v + dv, zt + 0.45], r, this.m.insulated, 12));
    }
    return group;
  }

  /**
   * One arm ("chopstick") in its hinge frame: x from the hinge along the arm, y across (+ away from the catch line
   * for side +1), z down from the rails' top. Two deep side trusses under a deck, the rail and its sled along the
   * inner top edge, bumpers on the inner face, and a lug for its actuator on the outer side.
   */
  private arm(side: 1 | -1): THREE.Group {
    const g = this.g;
    const L = g.armLength;
    const W = g.armWidth;
    const D = g.armDepth;
    const inner = -side;
    const s = new Steelwork(51 + side, 0.08, 0.05);
    const chordY = W / 2 - 0.25;
    const top = -0.8;
    // Full depth to past the catch point, then the bottom chord rises towards the tip like the real arms'. The
    // simulator's box keeps the full depth there, but anything reaching the arm meets its top first.
    const taperFrom = g.mountDistance - g.halfWidth + 3;
    const bottomAt = (x: number) => -D + 0.3 + Math.max(0, (x - taperFrom) / (L - taperFrom)) * (D - ARM_TIP_DEPTH);
    const start = 0.3;
    const panels = 14;
    const p = (L - start) / panels;
    for (const y of [chordY, -chordY]) {
      s.member([start, y, top], [L, y, top], 0.5, 0.6);
      s.member([start, y, bottomAt(start)], [taperFrom, y, bottomAt(taperFrom)], 0.5, 0.6);
      s.member([taperFrom, y, bottomAt(taperFrom)], [L, y, bottomAt(L)], 0.5, 0.6);
      // Warren web with verticals: the triangles that make the arm read as a truss.
      for (let k = 0; k < panels; k++) {
        const xa = start + k * p;
        const xb = xa + p;
        s.member([xa, y, top - 0.2], [xa, y, bottomAt(xa) + 0.2], 0.28, 0.34, [1, 0, 0]);
        s.member([xa, y, k % 2 ? top - 0.2 : bottomAt(xa) + 0.2], [xb, y, k % 2 ? bottomAt(xb) + 0.2 : top - 0.2], 0.3, 0.36, [0, 1, 0]);
      }
    }
    // Bracing between the two side trusses along the bottom, and a solid end frame at each end.
    for (let k = 0; k < panels; k++) {
      const xa = start + k * p;
      const xb = xa + p;
      s.member([xa, chordY, bottomAt(xa) + 0.1], [xb, -chordY, bottomAt(xb) + 0.1], 0.22, 0.22);
    }
    s.box([L - 0.3, 0, -ARM_TIP_DEPTH / 2], [0.6, W - 0.3, ARM_TIP_DEPTH - 0.1]);
    s.box([1.5, 0, -D / 2], [2.4, W - 0.3, D - 0.1]);
    // The deck over the top; it stops short of the hinge, where the carriage's housing is.
    s.box([L / 2 + 1, 0, -0.45], [L - 2, W - 0.1, 0.3]);
    // The actuator's lug on the outer side.
    s.box([7, side * (W / 2 + 0.45), -3.5], [1.4, 0.9, 1.2]);
    // The rails along the inner top edge, under the sled.
    for (const y of [inner * 0.45, inner * 1.0]) s.member([2.5, y, -0.2], [L - 0.6, y, -0.2], 0.14, 0.2);
    const group = new THREE.Group();
    group.add(s.mesh(this.m.steel));
    // The shock-absorber sled where the pin comes down, at the catch point; its top is the rails' top.
    const catchAlong = g.mountDistance - g.halfWidth;
    const sled = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.95, 0.22), this.m.sled);
    sled.position.set(catchAlong, inner * (W / 2 - 0.5), -0.14);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.72, 0.04), this.m.rubber);
    pad.position.set(catchAlong, inner * (W / 2 - 0.5), -0.02);
    group.add(sled, pad);
    for (const dx of [-1.1, 1.1]) {
      group.add(rod([catchAlong + dx, inner * (W / 2 - 0.5), -0.2], [catchAlong + dx, inner * (W / 2 - 0.5), -1.6], 0.16, this.m.chrome, 10));
    }
    // Bumpers on the inner face either side of the catch point, no further out than the 0.1 m gap the simulator
    // keeps to the skin.
    const bumper = new THREE.BoxGeometry(1.8, 0.3, 1.4);
    for (const x of [catchAlong - 5.5, catchAlong + 5.5]) {
      const b = new THREE.Mesh(bumper, this.m.rubber);
      b.position.set(x, inner * (W / 2 - 0.07), -2.2);
      group.add(b);
    }
    group.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
    });
    group.position.set(g.halfWidth, side * (g.closedFace + W / 2), 0);
    return group;
  }

  /**
   * The carriage, in its own frame with z = 0 at the rails' top: a frame round the front and both sides of the tower
   * (riding outside its square), housings at the corners with the arms' hinges in the front ones, the top girder the
   * hoist cables pull on, and an actuator per arm.
   */
  private buildCarriage(): void {
    const g = this.g;
    const s = new Steelwork(61, 0.08, 0.04);
    const out = g.halfWidth + 0.1;
    const zt = CARRIAGE_TOP;
    const zb = CARRIAGE_BOTTOM;
    const zm = (zt + zb) / 2;
    const h = zt - zb;
    // Corner housings: the front pair carry the hinges, the back pair close the frame round the back columns.
    for (const y of [1, -1]) {
      s.box([out + 0.8, y * (g.halfWidth - 0.5), zm], [1.6, 2.6, h]);
      s.box([out + 2.2, y * (g.closedFace + g.armWidth / 2), 1.05], [3.0, g.armWidth + 0.8, 1.3]);
      s.box([out + 2.2, y * (g.closedFace + g.armWidth / 2), -g.armDepth - 0.9], [3.0, g.armWidth + 0.8, 1.3]);
      s.box([-out - 0.7, y * (g.halfWidth - 0.4), zm], [1.4, 2.0, h]);
      // The side housings stop a little short of the corner ones' ends, so no two faces coincide.
      s.box([g.halfWidth - 0.5, y * (out + 0.5), zm], [2.6, 1.0, h - 0.3]);
      s.box([-g.halfWidth + 0.4, y * (out + 0.7), zm], [2.0, 1.4, h - 0.3]);
    }
    // Front girders (the top one takes the hoist cables) with X bracing between, clear of the arms' inner faces.
    const fv = g.closedFace - 0.2;
    const fu = out + 0.6;
    s.box([fu, 0, zt - 0.9], [1.2, 2 * fv, 1.8]);
    s.box([fu, 0, zb + 0.8], [1.2, 2 * fv, 1.6]);
    s.ibeam([fu, -fv, zb + 1.6], [fu, fv, zt - 1.8], 0.6, 0.5, [1, 0, 0], undefined, 0.1);
    s.ibeam([fu, fv, zb + 1.6], [fu, -fv, zt - 1.8], 0.6, 0.5, [1, 0, 0], undefined, -0.12);
    // Side frames: chords and X bracing in two panels between the housings.
    for (const y of [1, -1]) {
      const sv = y * (out + 0.5);
      const n: V3 = [0, y, 0];
      const ua = -g.halfWidth + 1.4;
      const ub = g.halfWidth - 1.8;
      const um = (ua + ub) / 2;
      for (const z of [zt - 0.6, zm, zb + 0.6]) s.ibeam([ua, sv, z], [ub, sv, z], 0.7, 0.6, n);
      for (const [a, b] of [[ua, um], [um, ub]] as const) {
        s.ibeam([a, sv, zb + 0.9], [b, sv, zt - 0.9], 0.5, 0.45, n, undefined, -0.1);
        s.ibeam([b, sv, zb + 0.9], [a, sv, zt - 0.9], 0.5, 0.45, n, undefined, 0.08);
      }
      s.box([um, sv, zm], [0.7, 0.8, h - 0.4]);
      // The actuator's trunnion, standing off the side frame.
      s.box([-2.0, y * (out + 1.6), -3.5], [1.6, 2.0, 1.6]);
    }
    this.carriage.add(s.mesh(this.m.darkSteel));
    // The arms, hinged at the front housings, and the hydraulic actuators that swing them.
    this.arms.forEach((arm, k) => {
      const y = k === 0 ? 1 : -1;
      this.carriage.add(arm);
      const barrel = rod([0, 0, 0], [0, 0, 1], 0.42, this.m.darkSteel, 14);
      const piston = rod([0, 0, 0], [0, 0, 1], 0.2, this.m.chrome, 12);
      this.carriage.add(barrel, piston);
      this.actuators.push({
        barrel,
        rod: piston,
        anchor: new THREE.Vector3(-2.0, y * ACTUATOR_V, -3.5),
        lug: new THREE.Vector3(7, y * (g.armWidth / 2 + 0.7), -3.5),
      });
    });
    // The hoist cables, re-laid every frame between the crown and the top girder.
    for (let i = 0; i < 4; i++) {
      const c = rod([0, 0, 0], [0, 0, 1], 0.07, this.m.cable, 6);
      c.castShadow = false;
      this.liftCables.push(c);
      this.group.add(c);
    }
    this.carriage.position.z = g.railTop;
    this.update(0, 1, 1);
  }
}

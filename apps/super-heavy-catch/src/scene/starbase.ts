// Starbase Pad 1, drawn in the simulator frame (origin at the foot of the tower, x east, y north, z up) at the real
// layout and orientation (tower.ts, RESEARCH.md §8-§10): the 143 m lattice tower with its carriage and two arms
// moving as the frames say, the launch mount, the tank farm to the north, the pad's concrete, the dunes and beach,
// and the Gulf beyond the waterline 420 m east (the viewer's ocean, 2.5 m below the pad).

import * as THREE from "three";
import type { Environment, LandingSite, ParamValues, Particles, Surface } from "@hoverslam/viewer";
import type { CatchFrame } from "../sim/catch";
import { PAD_1, Tower } from "../sim/tower";

const G = PAD_1;

function canvasTexture(size: number, draw: (g: CanvasRenderingContext2D) => void, repeat = 1): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  return tex;
}

function speckle(g: CanvasRenderingContext2D, size: number, base: string, spots: number, rgb: [number, number, number], spread: number) {
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < spots; i++) {
    const k = (Math.random() - 0.5) * spread;
    g.fillStyle = `rgba(${rgb[0] + k},${rgb[1] + k},${rgb[2] + k},${0.25 + Math.random() * 0.3})`;
    g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 4, 1 + Math.random() * 4);
  }
}

/** A square lattice tower section by section: four corner columns, horizontal girts and X bracing on every face. */
function latticeTower(height: number, half: number, steel: THREE.Material): THREE.Group {
  const tower = new THREE.Group();
  const column = new THREE.BoxGeometry(1.0, 1.0, height);
  for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
    const m = new THREE.Mesh(column, steel);
    m.position.set(x * (half - 0.5), y * (half - 0.5), height / 2);
    tower.add(m);
  }
  const bay = 6;
  const span = 2 * half - 1;
  const girt = new THREE.BoxGeometry(span, 0.5, 0.5);
  const brace = new THREE.BoxGeometry(Math.hypot(span, bay), 0.35, 0.35);
  for (let z = 0; z <= height; z += bay) {
    for (let face = 0; face < 4; face++) {
      const a = (face * Math.PI) / 2;
      const g = new THREE.Mesh(girt, steel);
      g.position.set(Math.cos(a) * (half - 0.5), Math.sin(a) * (half - 0.5), z);
      g.rotation.z = a + Math.PI / 2;
      tower.add(g);
      if (z + bay > height) continue;
      for (const sign of [1, -1]) {
        const b = new THREE.Mesh(brace, steel);
        b.position.set(Math.cos(a) * (half - 0.5), Math.sin(a) * (half - 0.5), z + bay / 2);
        b.rotation.set(0, 0, a + Math.PI / 2);
        b.rotateY(sign * Math.atan2(bay, span));
        tower.add(b);
      }
    }
  }
  // The lightning rod on top.
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, 3, 8), steel);
  rod.rotation.x = Math.PI / 2;
  rod.position.z = height + 1.5;
  tower.add(rod);
  return tower;
}

/** One chopstick: a deep truss beam hinged on the carriage, its rail and bumpers along the top inner edge. */
function arm(steel: THREE.Material, rail: THREE.Material, side: 1 | -1): THREE.Group {
  const group = new THREE.Group();
  const L = G.armLength;
  const W = G.armWidth;
  const D = G.armDepth;
  // Top and bottom chords and the web between them.
  for (const z of [-0.4, -D + 0.4]) {
    for (const y of [W / 2 - 0.3, -W / 2 + 0.3]) {
      const chord = new THREE.Mesh(new THREE.BoxGeometry(L, 0.6, 0.8), steel);
      chord.position.set(L / 2, y, z);
      group.add(chord);
    }
  }
  const web = new THREE.BoxGeometry(0.35, 0.35, Math.hypot(D - 0.8, 3));
  for (let x = 1.5; x < L; x += 3) {
    for (const y of [W / 2 - 0.3, -W / 2 + 0.3]) {
      const w = new THREE.Mesh(web, steel);
      w.position.set(x, y, -D / 2);
      w.rotation.y = ((x / 3) % 2 < 1 ? 1 : -1) * Math.atan2(3, D - 0.8);
      group.add(w);
    }
  }
  // The rail the catch pins come down on, along the inner top edge, with its shock-absorber sleds.
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(L - 4, 0.9, 0.35), rail);
  railBar.position.set(L / 2 + 1, -side * (W / 2 - 0.45), 0.15);
  group.add(railBar);
  for (let x = 6; x < L - 2; x += 6) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 1.6), rail);
    bumper.position.set(x, -side * (W / 2 + 0.05), -1.2);
    group.add(bumper);
  }
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
  });
  return group;
}

export class StarbaseSite implements LandingSite<CatchFrame> {
  /** Everything on land, in the simulator frame. */
  readonly site = new THREE.Group();
  private readonly tower = new Tower(G);
  private readonly carriage = new THREE.Group();
  private readonly arms: [THREE.Group, THREE.Group];
  private readonly probe = new THREE.Vector3();
  private readonly beacon = new THREE.PointLight(0xff3020, 0, 120, 2);

  constructor(private readonly environment: Environment) {
    const steel = new THREE.MeshStandardMaterial({ color: 0x6b6e72, roughness: 0.7, metalness: 0.6 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x3e4044, roughness: 0.75, metalness: 0.6 });
    const rail = new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.5, metalness: 0.4 });
    const concrete = new THREE.MeshStandardMaterial({
      map: canvasTexture(512, (g) => speckle(g, 512, "#8d8a83", 9000, [130, 126, 118], 40), 30),
      roughness: 0.95,
    });
    const sand = new THREE.MeshStandardMaterial({ map: canvasTexture(512, (g) => speckle(g, 512, "#cbb68e", 12000, [190, 172, 135], 50), 60), roughness: 1 });
    const scrub = new THREE.MeshStandardMaterial({ map: canvasTexture(512, (g) => speckle(g, 512, "#8a8a5c", 12000, [110, 112, 70], 60), 60), roughness: 1 });

    // The ground west of the waterline out to the horizon: scrub and tidal flats, the pad's concrete, then dunes and
    // the beach sloping into the Gulf. The viewer's sea is drawn only east of the waterline.
    const u = this.tower.u;
    const shoreX = G.shoreDistance;
    const far = 40000;
    const land = new THREE.Mesh(new THREE.PlaneGeometry(far, far), scrub);
    land.position.set(shoreX - 120 - far / 2, 0, -0.05);
    land.receiveShadow = true;
    const beach = new THREE.Mesh(new THREE.PlaneGeometry(140, far), sand);
    beach.position.set(shoreX - 70, 0, -0.02);
    beach.receiveShadow = true;
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(30, far), sand);
    apron.position.set(shoreX + 12, 0, -1.6);
    apron.rotation.y = Math.atan2(G.groundElevation + 0.5, 30);
    environment.ocean.setShore(Math.cos(G.shoreHeading), Math.sin(G.shoreHeading), G.shoreDistance + 4);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(260, 220), concrete);
    pad.position.set(u[0] * 20, u[1] * 20 + 40, 0.01);
    pad.rotation.z = G.heading;
    pad.receiveShadow = true;
    this.site.add(land, beach, apron, pad);

    // The tower, square to its own frame: its arms reach towards the launch mount along u.
    const towerGroup = new THREE.Group();
    towerGroup.rotation.z = G.heading;
    towerGroup.add(latticeTower(G.height, G.halfWidth, steel));
    this.site.add(towerGroup);
    // The carriage rides the tower face towards the mount; the arms hang off it at rail height.
    const block = new THREE.Mesh(new THREE.BoxGeometry(3, 2 * (G.closedFace + G.armWidth) + 2, 9), darkSteel);
    block.position.set(G.halfWidth + 1.5, 0, -3);
    this.carriage.add(block);
    this.arms = [arm(steel, rail, 1), arm(steel, rail, -1)];
    for (const [k, side] of [[0, 1], [1, -1]] as const) {
      const hinge = new THREE.Group();
      hinge.position.set(G.halfWidth, side * (G.closedFace + G.armWidth / 2), 0);
      hinge.add(this.arms[k]);
      this.carriage.add(hinge);
    }
    this.carriage.position.z = G.railTop;
    towerGroup.add(this.carriage);
    this.beacon.position.set(0, 0, G.height + 3);
    towerGroup.add(this.beacon);

    // The launch mount: six legs and the ring-shaped table, centred under the catch point.
    const mount = new THREE.Group();
    mount.position.set(u[0] * G.mountDistance, u[1] * G.mountDistance, 0);
    mount.rotation.z = G.heading;
    const table = new THREE.Mesh(new THREE.CylinderGeometry(G.mountHalfWidth - 1, G.mountHalfWidth - 1, 3, 40, 1, true), darkSteel);
    table.rotation.x = Math.PI / 2;
    table.position.z = G.mountTop - 1.5;
    const deck = new THREE.Mesh(new THREE.RingGeometry(5, G.mountHalfWidth - 1, 40), darkSteel);
    deck.position.z = G.mountTop;
    mount.add(table, deck);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, G.mountTop - 3), concrete);
      leg.position.set(Math.cos(a) * (G.mountHalfWidth - 1.5), Math.sin(a) * (G.mountHalfWidth - 1.5), (G.mountTop - 3) / 2);
      mount.add(leg);
    }
    // The water-cooled steel plate under the mount.
    const plate = new THREE.Mesh(new THREE.CircleGeometry(9, 32), steel);
    plate.position.z = 0.05;
    mount.add(plate);
    this.site.add(mount);

    // The tank farm about 120 m north: rows of tall horizontal and vertical tanks.
    const tankMat = new THREE.MeshStandardMaterial({ color: 0xdedfe0, roughness: 0.35, metalness: 0.7 });
    for (let i = 0; i < 8; i++) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 28, 24), tankMat);
      tank.rotation.x = Math.PI / 2;
      tank.position.set(-40 + (i % 4) * 11, 115 + Math.floor(i / 4) * 12, 14);
      this.site.add(tank);
    }

    this.site.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.castShadow = o.castShadow || o.geometry.type !== "PlaneGeometry";
        o.receiveShadow = true;
      }
    });
    // The pad stands 2.5 m above the Gulf: lift the whole simulator frame so the viewer's sea, at y = 0, is where
    // the simulator puts it.
    environment.root.position.y = G.groundElevation;
    environment.root.add(this.site);
  }

  configure(params: ParamValues): void {
    void params;
  }

  update(f: CatchFrame, time: number): void {
    this.carriage.position.z = G.railTop + (f.carriage ?? 0);
    this.arms.forEach((a, k) => {
      const open = k === 0 ? (f.arm_a ?? 1) : (f.arm_b ?? 1);
      a.rotation.z = (k === 0 ? 1 : -1) * open * G.openAngle;
    });
    this.beacon.intensity = Math.sin(time * 3) > 0.7 ? 400 : 0;
  }

  /** The catch point: where the cameras look. */
  anchor(out: THREE.Vector3): THREE.Vector3 {
    const c = this.tower.catchPoint();
    return this.environment.root.localToWorld(out.set(c[0], c[1], G.mountTop));
  }

  floor(): number {
    return G.groundElevation + 2;
  }

  /** The ground west of the waterline, the mount's deck over it, else the sea. */
  surfaceAt(p: THREE.Vector3): Surface {
    const local = this.environment.root.worldToLocal(this.probe.copy(p));
    const [a, b] = this.tower.local([local.x, local.y, local.z]);
    if (Math.abs(a - G.mountDistance) < G.mountHalfWidth && Math.abs(b) < G.mountHalfWidth) return { deck: true, y: G.groundElevation + G.mountTop };
    const offshore = local.x * Math.cos(G.shoreHeading) + local.y * Math.sin(G.shoreHeading) > G.shoreDistance;
    if (!offshore) return { deck: true, y: G.groundElevation };
    return { deck: false, y: this.environment.waterLevel(p.x, -p.z) };
  }

  resetEffects(): void {}

  emitEffects(dt: number, smoke: Particles): void {
    void dt;
    void smoke;
  }
}

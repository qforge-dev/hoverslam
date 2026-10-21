// Super Heavy Block 1 coming home, built in the simulator's body frame: +z from the engines to the grid fins, origin
// at the centre of the base (the frames give the base, not the centre of mass). Stainless steel scorched by re-entry
// and the landing burn, its chines, four grid fins with the catch pins below two of them, and 33 Raptors in the real
// three rings (booster.ts), the inner 13 lighting with a plume each as the frames say. Dimensions: RESEARCH.md §1-§5.

import * as THREE from "three";
import { EnginePlume, type ParamValues, type ThrusterPuff, type VehicleModel, type VehicleOptions } from "@hoverslam/viewer";
import { ENGINES, FIN_HEIGHT, FIN_SPAN, FINS, LENGTH, PIN_AZIMUTHS, PIN_HEIGHT, PIN_REACH, RADIUS, RINGS } from "../sim/booster";
import type { CatchFrame } from "../sim/catch";

/** The engines' swivel is drawn this many times larger than it is, so it can be seen. */
const GIMBAL_SCALE = 2;
/** Raptor's plume is drawn from Falcon 9's (a Merlin's) scaled up to Raptor's 1.3 m nozzle. */
const PLUME_SCALE = 1.4;

function canvasTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Stainless steel rings, heat-tinted and sooty from the base up, darker on the windward side. */
function steelTexture(): THREE.CanvasTexture {
  const tex = canvasTexture(1024, 2048, (g) => {
    g.fillStyle = "#b9bcbf";
    g.fillRect(0, 0, 1024, 2048);
    // The 1.83 m rings: weld seams and slightly different sheens.
    const rings = Math.round(LENGTH / 1.83);
    for (let i = 0; i < rings; i++) {
      const y = 2048 - (i * 2048) / rings;
      const v = 175 + Math.random() * 25;
      g.fillStyle = `rgba(${v},${v + 2},${v + 5},0.55)`;
      g.fillRect(0, y - 2048 / rings, 1024, 2048 / rings);
      g.fillStyle = "rgba(60,58,55,0.45)";
      g.fillRect(0, y - 2, 1024, 3);
    }
    // Soot and heat tint: re-entry and the landing burn char the lower third, streaking upwards.
    const soot = g.createLinearGradient(0, 2048, 0, 0);
    soot.addColorStop(0, "rgba(22,18,14,0.95)");
    soot.addColorStop(0.18, "rgba(40,32,24,0.75)");
    soot.addColorStop(0.35, "rgba(90,70,50,0.35)");
    soot.addColorStop(0.6, "rgba(120,100,80,0.12)");
    soot.addColorStop(1, "rgba(120,100,80,0)");
    g.fillStyle = soot;
    g.fillRect(0, 0, 1024, 2048);
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * 1024;
      const len = 150 + Math.random() * 1100;
      const grad = g.createLinearGradient(0, 2048, 0, 2048 - len);
      grad.addColorStop(0, `rgba(25,18,12,${0.2 + Math.random() * 0.35})`);
      grad.addColorStop(1, "rgba(25,18,12,0)");
      g.fillStyle = grad;
      g.fillRect(x, 2048 - len, 2 + Math.random() * 9, len);
    }
    // Straw and blue heat tint bands near the top, where the hot-stage ring sat.
    const tint = g.createLinearGradient(0, 0, 0, 220);
    tint.addColorStop(0, "rgba(150,110,60,0.45)");
    tint.addColorStop(0.5, "rgba(80,90,140,0.25)");
    tint.addColorStop(1, "rgba(80,90,140,0)");
    g.fillStyle = tint;
    g.fillRect(0, 0, 1024, 220);
  });
  tex.anisotropy = 8;
  return tex;
}

function latticeTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    g.strokeStyle = "#9da0a2";
    g.lineWidth = 6;
    for (let i = 0; i <= 256; i += 24) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
    g.lineWidth = 14;
    g.strokeRect(0, 0, 256, 256);
  });
}

/** A Raptor 2: a short, wide bell (1.3 m exit) under a heat-shielded powerhead. */
function raptorParts() {
  const contour: THREE.Vector2[] = [];
  const throat = 0.22;
  const exit = 0.65;
  const length = 1.6;
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    contour.push(new THREE.Vector2(throat + (exit - throat) * (1 - Math.pow(1 - t, 1.7)), -t * length));
  }
  const bell = new THREE.LatheGeometry(contour, 32);
  bell.rotateX(Math.PI / 2);
  const tex = canvasTexture(256, 128, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, "#3a2e28");
    grad.addColorStop(0.6, "#6a5444");
    grad.addColorStop(1, "#a59a8a");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 128);
    for (let x = 0; x < 256; x += 3) {
      g.fillStyle = `rgba(0,0,0,${0.12 + Math.random() * 0.1})`;
      g.fillRect(x, 0, 1, 128);
    }
  });
  return {
    bell,
    length,
    bellMat: new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.8, side: THREE.DoubleSide }),
    innerMat: new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.8, metalness: 0.4, side: THREE.BackSide }),
    lip: new THREE.TorusGeometry(exit, 0.03, 6, 32),
    lipMat: new THREE.MeshStandardMaterial({ color: 0x9a948a, roughness: 0.35, metalness: 0.9 }),
  };
}

interface Engine {
  group: THREE.Group;
  ring: number;
  plume: EnginePlume | null;
  tangent: [number, number];
}

export class SuperHeavyModel implements VehicleModel<CatchFrame> {
  readonly group = new THREE.Group();
  private readonly model = new THREE.Group();
  private readonly engines: Engine[] = [];
  private readonly fins: THREE.Group[] = [];
  private readonly glow: THREE.PointLight | null = null;
  private plumeLen = 0;
  private burnRadius = 0;

  constructor(parent: THREE.Object3D, { ghost = false, tint = new THREE.Color(1, 1, 1), opacity = 0.28 }: VehicleOptions = {}) {
    parent.add(this.group);
    this.group.add(this.model);
    const ghostMat = new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity, depthWrite: false });
    const std = (params: THREE.MeshStandardMaterialParameters): THREE.Material => (ghost ? ghostMat : new THREE.MeshStandardMaterial(params));
    const steel = ghost ? ghostMat : new THREE.MeshStandardMaterial({ map: steelTexture(), roughness: 0.38, metalness: 0.85 });
    const dark = std({ color: 0x232323, roughness: 0.7, metalness: 0.5 });
    const seg = ghost ? 16 : 72;

    // The 69 m tube with its forward dome, the vented top where the hot-stage ring was jettisoned.
    const tube = new THREE.CylinderGeometry(RADIUS, RADIUS, LENGTH - 1.5, seg, 1, true);
    tube.rotateX(Math.PI / 2);
    const tubeMesh = new THREE.Mesh(tube, steel);
    tubeMesh.position.z = 1.5 + (LENGTH - 1.5) / 2;
    const top = new THREE.Mesh(new THREE.CircleGeometry(RADIUS, seg), std({ color: 0x6f6b66, roughness: 0.6, metalness: 0.8 }));
    top.position.z = LENGTH;
    // The aft skirt and engine bay shielding.
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS, RADIUS * 1.02, 1.5, seg, 1, true), dark);
    skirt.rotation.x = Math.PI / 2;
    skirt.position.z = 0.75;
    const shield = new THREE.Mesh(new THREE.CircleGeometry(RADIUS, seg), std({ color: 0x2e2a26, roughness: 0.95, metalness: 0.1, side: THREE.DoubleSide }));
    shield.position.z = 0.05;
    this.model.add(tubeMesh, top, skirt, shield);

    if (!ghost) {
      // Chines: two aerodynamic fairings along the body, and the raceway.
      for (const a of [Math.PI / 4, (5 * Math.PI) / 4]) {
        const chine = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, LENGTH * 0.62), steel);
        chine.position.set(Math.cos(a) * (RADIUS + 0.12), Math.sin(a) * (RADIUS + 0.12), LENGTH * 0.38);
        chine.rotation.z = a;
        this.model.add(chine);
      }
      const raceway = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, LENGTH - 8), steel);
      const ra = (3 * Math.PI) / 4;
      raceway.position.set(Math.cos(ra) * (RADIUS + 0.1), Math.sin(ra) * (RADIUS + 0.1), (LENGTH - 8) / 2 + 4);
      raceway.rotation.z = ra;
      this.model.add(raceway);
    }

    // 33 Raptors in three rings; each swivels about its throat.
    const parts = raptorParts();
    for (const e of ENGINES) {
      const group = new THREE.Group();
      group.position.set(e.position[0], e.position[1], 0.1);
      if (!ghost) {
        const bell = new THREE.Mesh(parts.bell, parts.bellMat);
        const inside = new THREE.Mesh(parts.bell, parts.innerMat);
        inside.scale.set(0.98, 0.98, 1);
        const lip = new THREE.Mesh(parts.lip, parts.lipMat);
        lip.position.z = -parts.length;
        group.add(bell, inside, lip);
      }
      // Only the inner 13 relight on the way home; one plume each, drawn from its nozzle exit.
      let plume: EnginePlume | null = null;
      if (RINGS[e.ring]!.relight) {
        plume = new EnginePlume(-parts.length / PLUME_SCALE, ghost ? tint : undefined, !ghost);
        plume.pivot.scale.setScalar(PLUME_SCALE);
        group.add(plume.pivot);
      }
      this.model.add(group);
      this.engines.push({ group, ring: e.ring, plume, tangent: e.tangent });
    }

    // Four grid fins, fixed (not folding), rotating about their radial axis, with the catch pins under two of them.
    const lattice: THREE.Material = ghost
      ? ghostMat
      : new THREE.MeshStandardMaterial({ map: latticeTexture(), color: 0x8f9294, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, metalness: 0.85, roughness: 0.4 });
    const frameMat = std({ color: 0x7c7f82, roughness: 0.45, metalness: 0.9 });
    for (const a of FINS.geometry.azimuths) {
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * RADIUS, Math.sin(a) * RADIUS, FIN_HEIGHT);
      pivot.rotation.z = a;
      const fin = new THREE.Group();
      fin.position.x = FIN_SPAN / 2 + 0.1;
      // 2.4 m out from the skin and 4.9 m across, its cells facing the airflow along the body.
      fin.add(new THREE.Mesh(new THREE.PlaneGeometry(FIN_SPAN, 4.9), lattice));
      if (!ghost) {
        const rim = new THREE.Mesh(new THREE.BoxGeometry(FIN_SPAN + 0.2, 0.25, 0.6), frameMat);
        rim.position.y = 2.45;
        const rim2 = rim.clone();
        rim2.position.y = -2.45;
        fin.add(rim, rim2);
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 2.2), frameMat);
        housing.position.x = -FIN_SPAN / 2 - 0.2;
        fin.add(housing);
      }
      pivot.add(fin);
      this.model.add(pivot);
      this.fins.push(fin);
    }
    for (const a of PIN_AZIMUTHS) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(PIN_REACH - RADIUS + 0.3, 1.0, 0.8), std({ color: 0x3c3c3e, roughness: 0.5, metalness: 0.9 }));
      const r = (RADIUS + PIN_REACH) / 2;
      pin.position.set(Math.cos(a) * r, Math.sin(a) * r, PIN_HEIGHT);
      pin.rotation.z = a;
      this.model.add(pin);
    }

    if (!ghost) {
      this.model.traverse((o) => {
        if (o instanceof THREE.Mesh) o.castShadow = true;
      });
      this.glow = new THREE.PointLight(0xffa860, 0, 600, 2);
      this.glow.position.set(0, 0, -20);
      this.model.add(this.glow);
    }
  }

  get plumeLength(): number {
    return this.plumeLen;
  }

  /** The exhaust trail leaves from across the ring of burning engines: the inner ring's when lit, else the centre's. */
  get exhaustRadius(): number {
    return this.burnRadius;
  }

  /** The frames give the base: the model's origin is there, whatever the centre of mass. */
  setComHeight(): void {}

  reset(): void {}

  update(f: CatchFrame, dt: number, time: number, airDensity: number, params: ParamValues): void {
    void dt;
    this.group.position.set(f.x, f.y, f.z);
    this.group.quaternion.set(f.qx, f.qy, f.qz, f.qw);
    // Grid fins: the pilot's x, y and roll command mixed onto the four fins as the simulator mixes them.
    const mixed = FINS.mix([f.fin_x, f.fin_y, f.fin_roll]);
    this.fins.forEach((fin, i) => {
      fin.rotation.x = (mixed[i] ?? 0) * 0.35;
    });
    // Engines: the first N of each ring burn, where N is what the frame says; gimballed ones swivel together.
    const lit = [f.centre_lit, f.inner_lit, f.outer_lit];
    const seen = [0, 0, 0];
    const range = THREE.MathUtils.degToRad(params.gimbal_range ?? 15) * GIMBAL_SCALE;
    const roll = (f.gimbal_roll ?? 0) * range / 3;
    const airspeed = Math.hypot(f.vx - f.wind_x, f.vy - f.wind_y, f.vz - f.wind_z);
    let longest = 0;
    for (const e of this.engines) {
      const burning = seen[e.ring]! < (lit[e.ring] ?? 0);
      seen[e.ring]! += 1;
      if (RINGS[e.ring]!.gimballed) {
        const gx = f.gimbal_x * range + roll * e.tangent[0];
        const gy = f.gimbal_y * range + roll * e.tangent[1];
        e.group.rotation.set(-gy, gx, 0);
      }
      if (e.plume) {
        e.plume.update({ thrust: burning ? f.thrust : 0, airDensity, airspeed, time });
        longest = Math.max(longest, e.plume.length * PLUME_SCALE);
      }
    }
    this.plumeLen = longest;
    const burning = (f.centre_lit ?? 0) + (f.inner_lit ?? 0);
    this.burnRadius = (f.inner_lit ?? 0) > 0 ? RINGS[1]!.radius : burning > 0 ? RINGS[0]!.radius : 0;
    if (this.glow) this.glow.intensity = burning > 0 ? 900 * burning * (0.6 + 0.4 * f.thrust) * (0.9 + 0.1 * Math.random()) : 0;
  }

  nozzle(out: THREE.Vector3): THREE.Vector3 {
    return this.model.localToWorld(out.set(0, 0, -1.6));
  }

  exhaustDir(out: THREE.Vector3): THREE.Vector3 {
    const centre = this.engines.find((e) => e.plume);
    return centre?.plume ? centre.plume.direction(out) : out.set(0, -1, 0);
  }

  /** Super Heavy settles and steers with vented gas, unmodelled (RESEARCH.md §3): no puffs. */
  thrusterPuffs(): ThrusterPuff[] {
    return [];
  }

  dispose(): void {
    this.group.parent?.remove(this.group);
  }
}

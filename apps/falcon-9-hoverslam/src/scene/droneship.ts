// The droneship: a flat steel deck with the landing target, blast walls, a stern superstructure, foam
// around the hull, and white water where the hull meets a rising wave. It rides the simulated sea: its pose
// and the waves' phases come from every frame.

import * as THREE from "three";
import type { Environment, LandingSite, ParamValues, Particles, Surface } from "@hoverslam/viewer";
import { SHIP_LENGTH_FACTOR, type DroneshipFrame } from "../sim/droneship";

function deckTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  g.fillStyle = "#2b2d30";
  g.fillRect(0, 0, 1024, 1024);
  // Weathered steel plates.
  for (let i = 0; i < 9000; i++) {
    const v = 30 + Math.random() * 30;
    g.fillStyle = `rgba(${v},${v + 2},${v + 5},${Math.random() * 0.35})`;
    g.fillRect(Math.random() * 1024, Math.random() * 1024, 2 + Math.random() * 30, 2 + Math.random() * 6);
  }
  g.strokeStyle = "rgba(0,0,0,0.35)";
  g.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 64) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, 1024);
    g.stroke();
    g.beginPath();
    g.moveTo(0, i);
    g.lineTo(1024, i);
    g.stroke();
  }
  // Scorch marks from earlier landings.
  const scorch = g.createRadialGradient(512, 512, 30, 512, 512, 330);
  scorch.addColorStop(0, "rgba(10,8,6,0.85)");
  scorch.addColorStop(1, "rgba(10,8,6,0)");
  g.fillStyle = scorch;
  g.fillRect(0, 0, 1024, 1024);
  // The landing target: a circle and an X.
  g.strokeStyle = "rgba(235,235,230,0.92)";
  g.lineWidth = 22;
  g.beginPath();
  g.arc(512, 512, 300, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 46;
  g.lineCap = "butt";
  g.beginPath();
  g.moveTo(330, 330);
  g.lineTo(694, 694);
  g.moveTo(694, 330);
  g.lineTo(330, 694);
  g.stroke();
  // Yellow and black hazard stripes on the edges.
  for (let i = 0; i < 1024; i += 48) {
    g.fillStyle = (i / 48) % 2 ? "#d6b11a" : "#151515";
    g.fillRect(i, 0, 48, 18);
    g.fillRect(i, 1006, 48, 18);
    g.fillRect(0, i, 18, 48);
    g.fillRect(1006, i, 18, 48);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function foamTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  for (let i = 0; i < 2500; i++) {
    // Speckled foam, densest against the hull and thinning outwards.
    const a = Math.random() * Math.PI * 2;
    const r = 0.62 + Math.pow(Math.random(), 2.2) * 0.38;
    g.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.35 * (1 - (r - 0.62) / 0.38)})`;
    g.beginPath();
    g.arc(128 + Math.cos(a) * r * 128, 128 + Math.sin(a) * r * 128, 1 + Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  return new THREE.CanvasTexture(c);
}

export class DroneshipSite implements LandingSite<DroneshipFrame> {
  /** The barge, in the simulator frame: deck surface at z = 0, bow along +x. */
  readonly ship = new THREE.Group();
  private readonly deck: THREE.Mesh;
  private readonly hull: THREE.Mesh;
  private readonly foam: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private readonly walls: { mesh: THREE.Mesh; side: number }[] = [];
  private readonly stern = new THREE.Group();
  private readonly beacon = new THREE.PointLight(0xff3020, 0, 60, 2);
  private halfWidth = 26;
  private mars = false;
  /** How far the water stood above each hull waterline point last frame (for spray). */
  private readonly hullDepth: (number | undefined)[] = [];
  private readonly probe = new THREE.Vector3();

  constructor(private readonly environment: Environment) {
    const steel = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.85, metalness: 0.4 });
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.9, metalness: 0.3 });
    const deckMat = new THREE.MeshStandardMaterial({ map: deckTexture(), roughness: 0.92, metalness: 0.25 });
    this.deck = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.6), [steel, steel, steel, steel, deckMat, steel]);
    this.deck.position.z = -0.3;
    this.deck.receiveShadow = true;
    this.hull = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), hullMat);
    this.hull.receiveShadow = this.hull.castShadow = true;
    this.ship.add(this.deck, this.hull);
    // Foam where the hull meets the water.
    this.foam = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: foamTexture(), color: 0xdde6ea, transparent: true, opacity: 0.6, depthWrite: false }));
    this.ship.add(this.foam);
    // Blast walls along the long sides, a stern superstructure and thrusters.
    for (const side of [-1, 1]) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 3.5), steel);
      mesh.castShadow = mesh.receiveShadow = true;
      this.walls.push({ mesh, side });
      this.ship.add(mesh);
    }
    const yellow = new THREE.MeshStandardMaterial({ color: 0xcfa31c, roughness: 0.7 });
    for (let i = 0; i < 5; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 3), i % 2 ? steel : yellow);
      box.position.set(0, (i - 2) * 7, 1.5);
      box.castShadow = true;
      this.stern.add(box);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 14, 8), steel);
    mast.rotation.x = Math.PI / 2;
    mast.position.set(0, 0, 7);
    this.stern.add(mast);
    this.beacon.position.set(0, 0, 14.5);
    this.stern.add(this.beacon);
    this.ship.add(this.stern);
    this.resize(26);
    environment.root.add(this.ship);
  }

  private resize(halfWidth: number): void {
    this.halfWidth = halfWidth;
    const halfLength = halfWidth * SHIP_LENGTH_FACTOR;
    this.deck.scale.set(halfLength * 2, halfWidth * 2, 1);
    this.hull.scale.set(halfLength * 2 + 4, halfWidth * 2 + 2, 7);
    this.hull.position.z = -4.1;
    for (const { mesh, side } of this.walls) {
      mesh.scale.set(halfLength * 1.3, 1, 1);
      mesh.position.set(-halfLength * 0.1, side * (halfWidth + 0.4), 1.75);
    }
    this.stern.position.set(-halfLength - 4, 0, 0);
    this.foam.scale.set(((halfLength + 4) * 2) / 0.62, ((halfWidth + 3) * 2) / 0.62, 1);
  }

  configure(params: ParamValues): void {
    this.mars = (params.gravity ?? 9.81) < 5;
    this.resize(params.deck_half_width ?? 26);
  }

  update(f: DroneshipFrame, time: number): void {
    // The waves on screen are the simulated ones: same phases, and the barge exactly where it floats.
    if (f.phase0 !== undefined && !Number.isNaN(f.phase0)) this.environment.ocean.setPhases([f.phase0, f.phase1 ?? 0, f.phase2 ?? 0, f.phase3 ?? 0]);
    this.ship.position.set(f.deck_x, f.deck_y, f.deck_z);
    this.ship.rotation.set(f.deck_roll, f.deck_pitch, 0, "YXZ");
    this.foam.position.z = -f.deck_z + 0.15;
    this.foam.material.opacity = 0.5 + 0.15 * Math.sin(time * 1.3);
    this.beacon.intensity = Math.sin(time * 4) > 0.6 ? 60 : 0;
  }

  anchor(out: THREE.Vector3): THREE.Vector3 {
    return this.ship.getWorldPosition(out);
  }

  floor(): number {
    return this.anchor(this.probe).y + 10;
  }

  /** The deck where a point is above it, else the drawn sea. */
  surfaceAt(p: THREE.Vector3): Surface {
    const local = this.ship.worldToLocal(this.probe.copy(p));
    const hw = this.halfWidth;
    const hl = hw * SHIP_LENGTH_FACTOR;
    if (Math.abs(local.x) <= hl && Math.abs(local.y) <= hw && local.z > -2) {
      return { deck: true, y: this.ship.localToWorld(this.probe.set(local.x, local.y, 0)).y };
    }
    return { deck: false, y: this.environment.waterLevel(p.x, -p.z) };
  }

  resetEffects(): void {
    this.hullDepth.length = 0;
  }

  /** Points around the hull at the still waterline (3 m below the deck), in three's frame. */
  private waterline(): THREE.Vector3[] {
    const hw = this.halfWidth;
    const hl = hw * SHIP_LENGTH_FACTOR;
    const local: [number, number][] = [];
    for (const f of [-0.6, 0, 0.6]) local.push([hl + 1, f * hw], [-hl - 1, f * hw]); // bow and stern
    for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) local.push([f * hl, hw + 1], [f * hl, -hw - 1]); // both sides
    return local.map(([x, y]) => this.ship.localToWorld(new THREE.Vector3(x, y, -3)));
  }

  /** Where the hull drives into a rising wave, white water flies off; harder hits throw more. */
  emitEffects(dt: number, smoke: Particles): void {
    if (this.mars || dt <= 0) return;
    const centre = this.anchor(new THREE.Vector3());
    this.waterline().forEach((p, i) => {
      const water = this.environment.waterLevel(p.x, -p.z);
      const depth = water - p.y; // how far the water stands above the hull's waterline point
      const previous = this.hullDepth[i];
      this.hullDepth[i] = depth;
      // A jump of more than a metre in one frame is the barge being placed (restart, new checkpoint), not a wave.
      if (previous === undefined || Math.abs(depth - previous) > 1.0) return;
      const rate = Math.min((depth - previous) / dt, 3); // relative water speed against the hull, m/s
      if (rate < 0.5 || depth < -0.4) return;
      const n = Math.min(Math.round((rate - 0.4) * 4 * dt * 60), 12);
      const out = p.clone().sub(centre).setY(0).normalize();
      for (let k = 0; k < n; k++) {
        const v = out
          .clone()
          .multiplyScalar(1 + Math.random() * 1.5 * rate)
          .add(new THREE.Vector3((Math.random() - 0.5) * 2, 1.5 + rate * (1 + Math.random() * 1.5), (Math.random() - 0.5) * 2));
        smoke.emit(new THREE.Vector3(p.x + (Math.random() - 0.5) * 6, water + 0.2, p.z + (Math.random() - 0.5) * 6), v, {
          life: 0.8 + Math.random() * 0.8, size0: 0.6, size1: 2.5 + rate, alpha: Math.min(0.12 + 0.1 * rate, 0.45), color: [0.92, 0.95, 0.97], drag: 0.8, buoy: -9.8,
        });
      }
    });
  }
}

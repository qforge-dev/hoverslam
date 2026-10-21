// The Falcon 9 first stage, built in the simulator's body frame: +z from engine to grid fins, origin at
// the centre of mass. White tank and black interstage, nine Merlin 1D engines under the octaweb (the centre
// one gimbals), titanium grid fins, carbon-fibre landing legs with their struts, and the engine plume.

import * as THREE from "three";
import { EnginePlume, type ParamValues, type ThrusterPuff, type VehicleModel, type VehicleOptions } from "@hoverslam/viewer";
import { FOOT_DROP, LEG_SPAN, LENGTH, RADIUS, type DroneshipFrame } from "../sim/droneship";

const STAGE = 41.2; // the white first-stage tank, engine plane to the interstage
/** The engine's swivel is drawn this many times larger than it is, so it can be seen. */
const GIMBAL_SCALE = 3;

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

function bodyTexture(): THREE.CanvasTexture {
  const tex = canvasTexture(512, 2048, (g) => {
    // v=0 at the engine (canvas bottom), v=1 at the top.
    g.fillStyle = "#e9ebec";
    g.fillRect(0, 0, 512, 2048);
    // Soot from re-entry and the landing burn: real recovered boosters are charred black over their lower
    // third, fading to streaky grey.
    const soot = g.createLinearGradient(0, 2048, 0, 0);
    soot.addColorStop(0, "rgba(18,15,12,0.98)");
    soot.addColorStop(0.3, "rgba(26,22,18,0.92)");
    soot.addColorStop(0.42, "rgba(48,42,36,0.55)");
    soot.addColorStop(0.65, "rgba(80,72,64,0.2)");
    soot.addColorStop(1, "rgba(90,80,70,0.06)");
    g.fillStyle = soot;
    g.fillRect(0, 0, 512, 2048);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * 512;
      const len = 200 + Math.random() * 1200;
      const grad = g.createLinearGradient(0, 2048, 0, 2048 - len);
      grad.addColorStop(0, `rgba(25,20,16,${0.25 + Math.random() * 0.35})`);
      grad.addColorStop(1, "rgba(25,20,16,0)");
      g.fillStyle = grad;
      g.fillRect(x, 2048 - len, 2 + Math.random() * 7, len);
    }
    // Panel lines.
    g.strokeStyle = "rgba(0,0,0,0.25)";
    g.lineWidth = 2;
    for (const y of [420, 760, 1100, 1450, 1780]) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(512, y);
      g.stroke();
    }
    for (let x = 0; x < 512; x += 128) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 2048);
      g.stroke();
    }
  });
  tex.anisotropy = 8;
  return tex;
}

function latticeTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 128, (g) => {
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = "#cfd2d4";
    g.lineWidth = 5;
    for (let i = -128; i < 256; i += 18) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 128, 128);
      g.stroke();
      g.beginPath();
      g.moveTo(i + 128, 0);
      g.lineTo(i, 128);
      g.stroke();
    }
    g.lineWidth = 10;
    g.strokeRect(0, 0, 128, 128);
  });
}

function nozzleTexture(): THREE.CanvasTexture {
  // Regeneratively cooled tube wall: fine vertical tubes, heat-tinted from the throat (top) to the lip.
  const tex = canvasTexture(512, 256, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#2a2422");
    grad.addColorStop(0.35, "#4a3a30");
    grad.addColorStop(0.7, "#6b5a4c");
    grad.addColorStop(1, "#8a8478");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 256);
    for (let x = 0; x < 512; x += 4) {
      g.fillStyle = `rgba(0,0,0,${0.18 + Math.random() * 0.1})`;
      g.fillRect(x, 0, 1, 256);
      g.fillStyle = "rgba(255,240,220,0.06)";
      g.fillRect(x + 2, 0, 1, 256);
    }
    // Soot streaks from the turbine exhaust and start-up.
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(10,8,6,${Math.random() * 0.25})`;
      g.fillRect(Math.random() * 512, 0, 3 + Math.random() * 20, 60 + Math.random() * 190);
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

interface MerlinParts {
  bell: THREE.LatheGeometry;
  chamber: THREE.LatheGeometry;
  boot: THREE.LatheGeometry;
  lip: THREE.TorusGeometry;
  pipe: THREE.CylinderGeometry;
  length: number;
  bellMat: THREE.Material;
  innerMat: THREE.Material;
  lipMat: THREE.Material;
  bootMat: THREE.Material;
  pipeMat: THREE.Material;
}

/** Shared geometry and materials for the nine engines. */
function merlinParts(): MerlinParts {
  // Bell contour (radius, height below the throat), a Rao-style parabola from throat to exit.
  const contour: THREE.Vector2[] = [];
  const throat = 0.13;
  const exit = 0.46;
  const length = 0.95; // exits end just above the feet
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    contour.push(new THREE.Vector2(throat + (exit - throat) * (1 - Math.pow(1 - t, 1.8)), -t * length));
  }
  const bell = new THREE.LatheGeometry(contour, 48);
  bell.rotateX(Math.PI / 2); // lathe axis y -> body z (the bell hangs along -z)
  // Combustion chamber above the throat, mostly hidden by the boot.
  const chamber = new THREE.LatheGeometry([new THREE.Vector2(0.13, 0), new THREE.Vector2(0.17, 0.1), new THREE.Vector2(0.2, 0.35), new THREE.Vector2(0.2, 0.55)], 32);
  chamber.rotateX(Math.PI / 2);
  // The flexible thermal boot sealing the engine to the heat shield: a quilted, ridged cone, wide where it
  // meets the heat shield's cutout, gathered tight around the engine below.
  const bootContour: THREE.Vector2[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    bootContour.push(new THREE.Vector2(0.44 - 0.27 * t + (i % 2 ? 0.02 : 0), -0.01 - 0.22 * t));
  }
  const boot = new THREE.LatheGeometry(bootContour, 40);
  boot.rotateX(Math.PI / 2);
  const pipe = new THREE.CylinderGeometry(0.07, 0.08, 0.85, 14, 1, true);
  pipe.rotateX(Math.PI / 2);
  return {
    bell, chamber, boot, lip: new THREE.TorusGeometry(exit, 0.022, 8, 48), pipe, length,
    bellMat: new THREE.MeshStandardMaterial({ map: nozzleTexture(), roughness: 0.55, metalness: 0.75, side: THREE.DoubleSide }),
    innerMat: new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.8, metalness: 0.4, side: THREE.BackSide }),
    lipMat: new THREE.MeshStandardMaterial({ color: 0x8e8a83, roughness: 0.35, metalness: 0.9 }),
    bootMat: new THREE.MeshStandardMaterial({ color: 0xb8b3a8, roughness: 0.95, metalness: 0.05, side: THREE.DoubleSide }),
    pipeMat: new THREE.MeshStandardMaterial({ color: 0x2b2826, roughness: 0.6, metalness: 0.7 }),
  };
}

function merlinEngine(parts: MerlinParts, centre: boolean): THREE.Group {
  const engine = new THREE.Group(); // origin at the throat, level with the heat shield
  const throatZ = -0.05;
  const bell = new THREE.Mesh(parts.bell, parts.bellMat);
  bell.position.z = throatZ;
  const inside = new THREE.Mesh(parts.bell, parts.innerMat);
  inside.position.z = throatZ;
  inside.scale.set(0.985, 0.985, 1);
  const lip = new THREE.Mesh(parts.lip, parts.lipMat);
  lip.position.z = throatZ - parts.length;
  const chamber = new THREE.Mesh(parts.chamber, parts.lipMat);
  chamber.position.z = throatZ;
  const boot = new THREE.Mesh(parts.boot, parts.bootMat);
  engine.add(bell, inside, lip, chamber, boot);
  if (!centre) {
    // Gas-generator turbine exhaust beside the bell (outer engines; the centre one dumps its inward).
    const pipe = new THREE.Mesh(parts.pipe, parts.pipeMat);
    pipe.position.set(0.5, 0, -0.45);
    engine.add(pipe);
  }
  engine.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = true;
  });
  return engine;
}

function heatShield(): THREE.Mesh {
  const tex = canvasTexture(512, 512, (g) => {
    g.fillStyle = "#3a3632";
    g.fillRect(0, 0, 512, 512);
    // Quilted thermal blanket panels and radial seams.
    for (let i = 0; i < 6000; i++) {
      const v = 40 + Math.random() * 40;
      g.fillStyle = `rgba(${v},${v - 3},${v - 6},0.35)`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 8, 2 + Math.random() * 8);
    }
    g.strokeStyle = "rgba(0,0,0,0.5)";
    g.lineWidth = 2;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      g.beginPath();
      g.moveTo(256, 256);
      g.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256);
      g.stroke();
    }
    const scorch = g.createRadialGradient(256, 256, 20, 256, 256, 256);
    scorch.addColorStop(0, "rgba(10,8,6,0.75)");
    scorch.addColorStop(1, "rgba(10,8,6,0.2)");
    g.fillStyle = scorch;
    g.fillRect(0, 0, 512, 512);
  });
  return new THREE.Mesh(new THREE.CircleGeometry(RADIUS * 0.99, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, metalness: 0.1, side: THREE.DoubleSide }));
}

interface Leg {
  arm: THREE.Group;
  legLen: number;
  strut: THREE.Mesh | null;
  angle: number;
}

export class Falcon9Model implements VehicleModel<DroneshipFrame> {
  readonly group = new THREE.Group();
  private readonly model = new THREE.Group();
  private readonly plume: EnginePlume;
  private readonly fins: THREE.Group[] = [];
  private readonly legs: Leg[] = [];
  private readonly centreBell: THREE.Group | null = null;
  private readonly glow: THREE.PointLight | null = null;
  private legDeploy = 0;
  private comHeight = 15;

  constructor(parent: THREE.Object3D, { ghost = false, tint = new THREE.Color(1, 1, 1), opacity = 0.28 }: VehicleOptions = {}) {
    parent.add(this.group);
    this.group.add(this.model);
    const std = (params: THREE.MeshStandardMaterialParameters): THREE.Material => (ghost ? body : new THREE.MeshStandardMaterial(params));
    const body: THREE.Material = ghost
      ? new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity, depthWrite: false })
      : new THREE.MeshStandardMaterial({ map: bodyTexture(), roughness: 0.55, metalness: 0.15 });
    const dark = std({ color: 0x1b1c1e, roughness: 0.6, metalness: 0.5 });
    const carbon = std({ color: 0x151618, roughness: 0.75, metalness: 0.2 });
    const seg = ghost ? 16 : 64;

    // First stage: 41.2 m of white tank, then the 6.5 m black carbon-fibre interstage.
    const tube = new THREE.CylinderGeometry(RADIUS, RADIUS, STAGE - 1.2, seg, 1, true);
    tube.rotateX(Math.PI / 2);
    const tubeMesh = new THREE.Mesh(tube, body);
    tubeMesh.position.z = (STAGE + 1.2) / 2;
    const inter = new THREE.CylinderGeometry(RADIUS, RADIUS, LENGTH - STAGE, seg, 1, true);
    inter.rotateX(Math.PI / 2);
    const interMesh = new THREE.Mesh(inter, carbon);
    interMesh.position.z = (LENGTH + STAGE) / 2;
    const interInside = new THREE.Mesh(new THREE.CircleGeometry(RADIUS, 32), std({ color: 0x050505, roughness: 1 }));
    interInside.position.z = LENGTH - 1.2; // the open top where the second stage sat
    const rim = new THREE.Mesh(new THREE.TorusGeometry(RADIUS - 0.03, 0.06, 8, seg), carbon);
    rim.position.z = LENGTH;
    this.model.add(tubeMesh, interMesh, interInside, rim);

    // Octaweb: the engine section's heat shield and nine Merlin 1D bells (eight around one).
    const octa = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS * 0.99, RADIUS * 1.01, 1.2, 32), dark);
    octa.rotation.x = Math.PI / 2;
    octa.position.z = 0.6;
    this.model.add(octa);
    if (!ghost) {
      // Heat shield across the bottom of the octaweb, with a cutout ring per engine.
      this.model.add(heatShield());
      const parts = merlinParts();
      // The centre engine swivels about its throat, where the gimbal actuators act.
      this.centreBell = merlinEngine(parts, true);
      this.model.add(this.centreBell);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const engine = merlinEngine(parts, false);
        engine.position.set(Math.cos(a) * 1.28, Math.sin(a) * 1.28, 0);
        engine.rotation.z = a; // turbine exhausts point outwards on the outer ring
        this.model.add(engine);
      }

      // The raceway: the cable tunnel running up one side of the stage and interstage.
      const ra = Math.PI * 0.25;
      const raceway = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, STAGE - 3), new THREE.MeshStandardMaterial({ color: 0xd9dcde, roughness: 0.6 }));
      raceway.position.set(Math.cos(ra) * (RADIUS + 0.1), Math.sin(ra) * (RADIUS + 0.1), (STAGE + 3) / 2);
      raceway.rotation.z = ra + Math.PI / 2;
      const racewayTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, LENGTH - STAGE - 0.6), carbon);
      racewayTop.position.set(raceway.position.x, raceway.position.y, (LENGTH + STAGE) / 2 - 0.3);
      racewayTop.rotation.z = raceway.rotation.z;
      this.model.add(raceway, racewayTop);
      // Cold-gas thruster pods near the top of the interstage.
      for (const a of [Math.PI * 0.75, Math.PI * 1.75]) {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.9), carbon);
        pod.position.set(Math.cos(a) * (RADIUS + 0.15), Math.sin(a) * (RADIUS + 0.15), LENGTH - 2.4);
        pod.rotation.z = a;
        this.model.add(pod);
      }
    }

    // Titanium grid fins at the top of the interstage, one per quadrant.
    const titanium = std({ color: 0x6f6e6c, roughness: 0.5, metalness: 0.85 });
    const lattice: THREE.Material = ghost
      ? body
      : new THREE.MeshStandardMaterial({ map: latticeTexture(), color: 0x8a8884, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, metalness: 0.8, roughness: 0.45 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * RADIUS, Math.sin(a) * RADIUS, LENGTH - 1.1);
      pivot.rotation.z = a;
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.7, 0.6), titanium);
      housing.position.x = 0.15;
      pivot.add(housing);
      const fin = new THREE.Group(); // rotates about the radial axis to steer
      fin.position.x = 1.1;
      fin.add(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), lattice)); // faces the airflow along the body axis
      if (!ghost) {
        const frame: [number, number, number, number][] = [[1.5, 0.08, 0, 0.6], [1.5, 0.08, 0, -0.6], [0.08, 1.2, 0.75, 0], [0.08, 1.2, -0.75, 0]];
        for (const [w, h, x, y] of frame) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.32), titanium);
          bar.position.set(x, y, 0);
          fin.add(bar);
        }
      }
      pivot.add(fin);
      this.model.add(pivot);
      this.fins.push(fin);
    }

    // Four carbon-fibre landing legs, hinged at the base and folded up against the tank until deployed,
    // each pushed out by a telescoping strut.
    const legMat = std({ color: 0x1c1d1f, roughness: 0.55, metalness: 0.3 });
    const footMat = std({ color: 0x4a4b4e, roughness: 0.6, metalness: 0.7 });
    const strutMat = std({ color: 0x9a9da1, roughness: 0.3, metalness: 0.95 });
    const legLen = Math.hypot(LEG_SPAN - RADIUS - 0.3, 1.6 + FOOT_DROP);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const hinge = new THREE.Group();
      hinge.position.set(Math.cos(a) * (RADIUS + 0.3), Math.sin(a) * (RADIUS + 0.3), 1.6);
      hinge.rotation.z = a;
      const arm = new THREE.Group();
      // A broad, flat carbon-fibre panel tapering from the hinge to the foot (an A-frame in plan).
      const shape = new THREE.Shape();
      shape.moveTo(-0.6, 0);
      shape.lineTo(0.6, 0);
      shape.lineTo(0.22, legLen);
      shape.lineTo(-0.22, legLen);
      shape.closePath();
      const panelGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1 });
      panelGeo.translate(0, 0, -0.225);
      // The deep side stands in the vertical plane, like the real legs seen from the side:
      // shape length (y) -> leg axis (z), depth (x) -> radial (x), thickness (z) -> tangential (-y).
      panelGeo.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1));
      const panel = new THREE.Mesh(panelGeo, legMat);
      // The large flat footpad and its ankle.
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.22, 24), footMat);
      foot.rotation.x = Math.PI / 2;
      foot.position.z = legLen + 0.1;
      const ankle = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.6), footMat);
      ankle.position.z = legLen - 0.2;
      arm.add(panel, foot, ankle);
      hinge.add(arm);
      this.model.add(hinge);
      let strut: THREE.Mesh | null = null;
      if (!ghost) {
        strut = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1, 10), strutMat);
        this.model.add(strut);
      }
      this.legs.push({ arm, legLen, strut, angle: a });
    }
    if (!ghost) {
      this.model.traverse((o) => {
        if (o instanceof THREE.Mesh) o.castShadow = true;
      });
    }

    // The engine plume hangs from the centre engine's nozzle exit, 1 m below the heat shield.
    this.plume = new EnginePlume(-1.0, ghost ? tint : undefined, !ghost);
    this.model.add(this.plume.pivot);
    if (!ghost) {
      this.glow = new THREE.PointLight(0xffa040, 0, 300, 2);
      this.glow.position.set(0, 0, -14);
      this.model.add(this.glow);
    }
  }

  get plumeLength(): number {
    return this.plume.length;
  }

  setComHeight(h: number): void {
    this.comHeight = h;
    this.model.position.z = -h;
  }

  reset(): void {
    this.legDeploy = 0;
    for (const leg of this.legs) {
      leg.arm.visible = true;
      if (leg.strut) leg.strut.visible = true;
    }
  }

  update(f: DroneshipFrame, dt: number, time: number, airDensity: number, params: ParamValues): void {
    this.group.position.set(f.x, f.y, f.z);
    this.group.quaternion.set(f.qx, f.qy, f.qz, f.qw);
    // Legs as the simulation deploys them; recordings from before legs were commanded show them deploying
    // below ~350 m above the deck.
    if (f.legs !== undefined && !Number.isNaN(f.legs)) {
      this.legDeploy = Math.max(f.legs, 0);
      // Torn off by the airflow (recorded as -1): gone.
      for (const leg of this.legs) {
        leg.arm.visible = f.legs >= 0;
        if (leg.strut) leg.strut.visible = f.legs >= 0;
      }
    } else {
      const height = f.z - f.deck_z - this.comHeight - FOOT_DROP;
      const target = height < 350 || f.contacts > 0 ? 1 : 0;
      this.legDeploy += (target - this.legDeploy) * Math.min(dt * 1.6, 1);
    }
    const deployed = Math.atan2(LEG_SPAN - RADIUS - 0.3, -(1.6 + FOOT_DROP)); // from +z towards outward
    for (const leg of this.legs) {
      leg.arm.rotation.y = this.legDeploy * deployed;
      if (leg.strut) {
        // The strut runs from the tank wall about 10 m up to near the foot, as on the real stage.
        const from = new THREE.Vector3(Math.cos(leg.angle) * RADIUS, Math.sin(leg.angle) * RADIUS, 10.5);
        const th = leg.arm.rotation.y;
        const along = 0.82 * leg.legLen;
        const radial = RADIUS + 0.3 + Math.sin(th) * along;
        const to = new THREE.Vector3(Math.cos(leg.angle) * radial, Math.sin(leg.angle) * radial, 1.6 + Math.cos(th) * along);
        leg.strut.position.copy(from.clone().add(to).multiplyScalar(0.5));
        leg.strut.scale.set(1, Math.max(from.distanceTo(to), 0.1), 1);
        leg.strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
      }
    }
    // Fins: deflected by the command.
    this.fins.forEach((fin, i) => {
      fin.rotation.x = (i % 2 === 0 ? f.fin_x : f.fin_y) * 0.35 * (i < 2 ? 1 : -1);
    });
    // Engine gimbal: the same rotation as the thrust direction in the physics (the exhaust leaves along
    // (-tan gx, -tan gy, -1)), drawn GIMBAL_SCALE times larger.
    const range = THREE.MathUtils.degToRad(params.gimbal_range ?? 5) * GIMBAL_SCALE;
    const gx = f.gimbal_x * range;
    const gy = f.gimbal_y * range;
    this.centreBell?.rotation.set(-gy, gx, 0);
    this.plume.pivot.rotation.set(-gy, gx, 0);
    const airspeed = Math.hypot(f.vx - f.wind_x, f.vy - f.wind_y, f.vz - f.wind_z);
    this.plume.update({ thrust: f.thrust, airDensity, airspeed, time });
    if (this.glow) this.glow.intensity = f.thrust > 0.01 ? 2500 * (0.6 + 0.4 * f.thrust) * (0.9 + 0.1 * Math.random()) : 0;
  }

  nozzle(out: THREE.Vector3): THREE.Vector3 {
    return this.model.localToWorld(out.set(0, 0, -1.0));
  }

  exhaustDir(out: THREE.Vector3): THREE.Vector3 {
    return this.plume.direction(out);
  }

  /** Cold-gas puffs from the pods near the top, for each thruster axis firing. */
  thrusterPuffs(f: DroneshipFrame): ThrusterPuff[] {
    const puffs: ThrusterPuff[] = [];
    for (const [axis, value] of [["x", f.rcs_x], ["y", f.rcs_y], ["z", f.rcs_z]] as const) {
      if (Math.abs(value) < 0.3) continue;
      const side = new THREE.Vector3(axis === "y" ? Math.sign(value) * 2.2 : 0, axis === "x" ? -Math.sign(value) * 2.2 : 0, 0);
      if (axis === "z") side.set(2.2, 0, 0);
      const position = this.model.localToWorld(new THREE.Vector3(0, 0, 45.3).add(side));
      const direction = this.model.localToWorld(side.clone().multiplyScalar(3).add(new THREE.Vector3(0, 0, 45.3))).sub(position).normalize();
      puffs.push({ position, direction });
    }
    return puffs;
  }

  dispose(): void {
    this.group.parent?.remove(this.group);
  }
}

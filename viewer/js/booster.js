// The booster model, its engine plume, smoke, cold-gas puffs, and the explosion and splash effects.
// The model is built in the simulator's body frame: +z from engine to grid fins, origin at the centre of mass.
import * as THREE from "three";

export const LENGTH = 47.7; // engine plane to the top of the interstage
export const STAGE = 41.2; // the white first-stage tank
export const RADIUS = 1.83;
export const LEG_SPAN = 9;
export const FOOT_DROP = 1.2;

function bodyTexture() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 2048;
  const g = c.getContext("2d");
  // v=0 at the engine (canvas bottom), v=1 at the top.
  g.fillStyle = "#e9ebec";
  g.fillRect(0, 0, 512, 2048);
  // Soot from re-entry and the landing burn: heavy at the bottom, streaking upwards.
  const soot = g.createLinearGradient(0, 2048, 0, 0);
  // Real recovered boosters are charred black over their lower third, fading to streaky grey.
  soot.addColorStop(0, "rgba(18,15,12,0.98)");
  soot.addColorStop(0.3, "rgba(26,22,18,0.92)");
  soot.addColorStop(0.42, "rgba(48,42,36,0.55)");
  soot.addColorStop(0.65, "rgba(80,72,64,0.2)");
  soot.addColorStop(1, "rgba(90,80,70,0.06)");
  g.fillStyle = soot;
  g.fillRect(0, 0, 512, 2048);
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * 512, len = 200 + Math.random() * 1200;
    const grad = g.createLinearGradient(0, 2048, 0, 2048 - len);
    grad.addColorStop(0, `rgba(25,20,16,${0.25 + Math.random() * 0.35})`);
    grad.addColorStop(1, "rgba(25,20,16,0)");
    g.fillStyle = grad;
    g.fillRect(x, 2048 - len, 2 + Math.random() * 7, len);
  }
  // Panel lines.
  g.strokeStyle = "rgba(0,0,0,0.25)";
  g.lineWidth = 2;
  for (const y of [420, 760, 1100, 1450, 1780]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let x = 0; x < 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2048); g.stroke(); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function latticeTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.clearRect(0, 0, 128, 128);
  g.strokeStyle = "#cfd2d4";
  g.lineWidth = 5;
  for (let i = -128; i < 256; i += 18) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
    g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke();
  }
  g.lineWidth = 10;
  g.strokeRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// The engine plume is a volume, raymarched inside an invisible cylinder that hangs from the nozzle exit.
// Its shape follows the physics each frame: length and brightness with throttle, expansion as the air thins
// (an under-expanded nozzle at altitude), Mach diamonds in dense air, and compression by the oncoming air
// at high dynamic pressure during the landing burn.
const PLUME_VERT = /* glsl */ `
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const PLUME_FRAG = /* glsl */ `
  uniform vec3 uScale;      // (max radius, max radius, length) in metres
  uniform float uTime;
  uniform float uThrottle;
  uniform float uSpread;    // radius growth per metre downstream
  uniform float uDiamonds;  // 0..1 shock-diamond strength
  uniform vec3 uTint;
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  vec3 heat(float t) {
    // Temperature ramp of hydrocarbon exhaust: dull orange, bright orange-yellow, white-hot core.
    vec3 c = mix(vec3(0.85, 0.18, 0.02), vec3(1.0, 0.52, 0.12), smoothstep(0.0, 0.5, t));
    return mix(c, vec3(1.0, 0.88, 0.62), smoothstep(0.75, 1.0, t));
  }
  void main() {
    vec3 o = vLocal;                       // back-face point
    vec3 toCam = vCamLocal - o;
    float camDist = length(toCam);
    vec3 d = toCam / camDist;
    // Where the ray (from the back face towards the camera) leaves the unit cylinder r <= 1, -1 <= z <= 0.
    float a = dot(d.xy, d.xy), b = 2.0 * dot(o.xy, d.xy), c = dot(o.xy, o.xy) - 1.0;
    float tSide = a > 1e-6 ? (-b + sqrt(max(b * b - 4.0 * a * c, 0.0))) / (2.0 * a) : 1e6;
    float tCap = d.z > 1e-6 ? (0.0 - o.z) / d.z : (d.z < -1e-6 ? (-1.0 - o.z) / d.z : 1e6);
    float tEnd = min(min(tSide, tCap), camDist);
    const int STEPS = 40;
    float dt = tEnd / float(STEPS);
    float ds = length(d * uScale) * dt;      // step length in metres
    vec3 light = vec3(0.0);
    float L = uScale.z;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = o + d * (float(i) + 0.5) * dt;
      float z = -p.z * L;                    // metres downstream of the nozzle exit
      float r = length(p.xy) * uScale.x;
      float R = 0.46 + z * uSpread;
      float q = r / R;
      if (q > 1.6) continue;
      float core = exp(-q * q * 2.5);
      float axial = smoothstep(0.0, 0.12, z) * (1.0 - smoothstep(0.5 * L, L, z));
      float turb = noise(vec3(p.xy * uScale.xy * 1.6, z * 0.7 - uTime * 28.0));
      float density = core * axial * mix(1.0, 0.45 + 1.1 * turb, smoothstep(0.0, 0.45 * L, z));
      float temp = exp(-z / (0.38 * L)) * exp(-q * q * 1.3);
      float diamonds = uDiamonds * pow(0.5 + 0.5 * cos(6.2831 * z / 1.7), 10.0) * exp(-z / (0.35 * L)) * smoothstep(0.55, 0.0, q);
      light += (heat(temp) * density * (0.3 + 1.2 * temp) + vec3(1.0, 0.9, 0.7) * diamonds * 3.0) * ds;
    }
    gl_FragColor = vec4(light * uTint * uThrottle * 0.9, 1.0);
  }
`;

const SMOKE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // Puffs the camera is about to fly through fade away instead of filling the screen.
    gl_PointSize = min(aSize * 900.0 / max(dist, 0.1), 360.0);
    vAlpha = aAlpha * smoothstep(1.5 * aSize, 5.0 * aSize, dist);
    vColor = aColor;
    gl_Position = projectionMatrix * mv;
  }
`;
const SMOKE_FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d) * 2.0;
    float a = smoothstep(1.0, 0.2, r) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

// A pool of soft particles for smoke, steam, fire and spray, simulated on the CPU in three's world frame.
export class Particles {
  constructor(scene, count, additive) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.maxLife = new Float32Array(count).fill(1);
    this.size0 = new Float32Array(count);
    this.size1 = new Float32Array(count);
    this.alpha0 = new Float32Array(count);
    this.color = new Float32Array(count * 3);
    this.color1 = new Float32Array(count * 3);
    this.drag = new Float32Array(count);
    this.buoy = new Float32Array(count);
    this.next = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(count), 1));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(count), 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.points = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: SMOKE_VERT,
        fragmentShader: SMOKE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      })
    );
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  emit(p, v, { life = 3, size0 = 2, size1 = 12, alpha = 0.5, color = [0.8, 0.8, 0.8], color1 = null, drag = 0.6, buoy = 1 } = {}) {
    const i = this.next;
    this.next = (this.next + 1) % this.count;
    this.pos.set([p.x, p.y, p.z], i * 3);
    this.vel.set([v.x, v.y, v.z], i * 3);
    this.life[i] = life;
    this.maxLife[i] = life;
    this.size0[i] = size0;
    this.size1[i] = size1;
    this.alpha0[i] = alpha;
    this.color.set(color, i * 3);
    this.color1.set(color1 ?? color, i * 3);
    this.drag[i] = drag;
    this.buoy[i] = buoy;
  }

  clear() { this.life.fill(0); }

  update(dt, wind) {
    const size = this.points.geometry.attributes.aSize.array;
    const alpha = this.points.geometry.attributes.aAlpha.array;
    const col = this.points.geometry.attributes.aColor.array;
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] <= 0) { alpha[i] = 0; continue; }
      this.life[i] -= dt;
      const t = 1 - this.life[i] / this.maxLife[i];
      const k = Math.exp(-this.drag[i] * dt);
      for (let a = 0; a < 3; a++) {
        const w = a === 0 ? wind.x : a === 2 ? wind.z : 0;
        this.vel[i * 3 + a] = w + (this.vel[i * 3 + a] - w) * k;
      }
      this.vel[i * 3 + 1] += this.buoy[i] * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] = Math.max(this.pos[i * 3 + 1] + this.vel[i * 3 + 1] * dt, 0.5);
      if (this.buoy[i] < -5 && this.pos[i * 3 + 1] <= 0.5) this.life[i] = 0; // spray falls back into the sea
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      size[i] = this.size0[i] + (this.size1[i] - this.size0[i]) * Math.sqrt(t);
      alpha[i] = this.alpha0[i] * Math.min(t * 8, 1) * (1 - t) * (1 - t);
      for (let a = 0; a < 3; a++) col[i * 3 + a] = this.color[i * 3 + a] + (this.color1[i * 3 + a] - this.color[i * 3 + a]) * Math.min(t * 3, 1);
    }
    const attrs = this.points.geometry.attributes;
    attrs.position.needsUpdate = attrs.aSize.needsUpdate = attrs.aAlpha.needsUpdate = attrs.aColor.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- Merlin 1D engines

function nozzleTexture() {
  // Regeneratively cooled tube wall: fine vertical tubes, heat-tinted from the throat (top) to the lip.
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const g = c.getContext("2d");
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
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// Shared geometry and materials for the nine engines.
function merlinParts() {
  // Bell contour (radius, height below the throat), a Rao-style parabola from throat to exit.
  const contour = [];
  const throat = 0.13, exit = 0.46, length = 0.95; // exits end just above the feet
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const r = throat + (exit - throat) * (1 - Math.pow(1 - t, 1.8));
    contour.push(new THREE.Vector2(r, -t * length));
  }
  const bell = new THREE.LatheGeometry(contour, 48);
  bell.rotateX(Math.PI / 2); // lathe axis y -> body z (the bell hangs along -z)
  // Combustion chamber above the throat, mostly hidden by the boot.
  const chamber = new THREE.LatheGeometry([new THREE.Vector2(0.13, 0), new THREE.Vector2(0.17, 0.1), new THREE.Vector2(0.2, 0.35), new THREE.Vector2(0.2, 0.55)], 32);
  chamber.rotateX(Math.PI / 2);
  // The flexible thermal boot sealing the engine to the heat shield: a quilted, ridged cone.
  // Wide where it meets the heat shield's cutout, gathered tight around the engine below.
  const boot = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    boot.push(new THREE.Vector2(0.44 - 0.27 * t + (i % 2 ? 0.02 : 0), -0.01 - 0.22 * t));
  }
  const bootGeo = new THREE.LatheGeometry(boot, 40);
  bootGeo.rotateX(Math.PI / 2);
  const lip = new THREE.TorusGeometry(exit, 0.022, 8, 48);
  const pipe = new THREE.CylinderGeometry(0.07, 0.08, 0.85, 14, 1, true);
  pipe.rotateX(Math.PI / 2);
  return {
    bell, chamber, bootGeo, lip, pipe, length,
    bellMat: new THREE.MeshStandardMaterial({ map: nozzleTexture(), roughness: 0.55, metalness: 0.75, side: THREE.DoubleSide }),
    innerMat: new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.8, metalness: 0.4, side: THREE.BackSide }),
    lipMat: new THREE.MeshStandardMaterial({ color: 0x8e8a83, roughness: 0.35, metalness: 0.9 }),
    bootMat: new THREE.MeshStandardMaterial({ color: 0xb8b3a8, roughness: 0.95, metalness: 0.05, side: THREE.DoubleSide }),
    pipeMat: new THREE.MeshStandardMaterial({ color: 0x2b2826, roughness: 0.6, metalness: 0.7 }),
  };
}

function merlinEngine(parts, centre) {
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
  const boot = new THREE.Mesh(parts.bootGeo, parts.bootMat);
  engine.add(bell, inside, lip, chamber, boot);
  if (!centre) {
    // Gas-generator turbine exhaust beside the bell (outer engines; the centre one dumps its inward).
    const pipe = new THREE.Mesh(parts.pipe, parts.pipeMat);
    pipe.position.set(0.5, 0, -0.45);
    engine.add(pipe);
  }
  engine.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return engine;
}

function heatShield() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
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
    g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256); g.stroke();
  }
  const scorch = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  scorch.addColorStop(0, "rgba(10,8,6,0.75)");
  scorch.addColorStop(1, "rgba(10,8,6,0.2)");
  g.fillStyle = scorch;
  g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const shield = new THREE.Mesh(
    new THREE.CircleGeometry(RADIUS * 0.99, 48),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, metalness: 0.1, side: THREE.DoubleSide })
  );
  shield.position.z = 0.0;
  return shield;
}

export class Booster {
  // ghost: a simplified, translucent, tinted copy used to compare checkpoints.
  constructor(parent, { ghost = false, tint = new THREE.Color(1, 1, 1), opacity = 0.28 } = {}) {
    this.ghost = ghost;
    this.group = new THREE.Group();
    parent.add(this.group);
    this.comHeight = 15;
    const body = ghost
      ? new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity, depthWrite: false })
      : new THREE.MeshStandardMaterial({ map: bodyTexture(), roughness: 0.55, metalness: 0.15 });
    const dark = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.6, metalness: 0.5 });
    const metal = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x8c8f93, roughness: 0.35, metalness: 0.9 });

    this.model = new THREE.Group();
    this.group.add(this.model);
    const seg = ghost ? 16 : 64;
    // First stage: 41.2 m of white tank, then the 6.5 m black carbon-fibre interstage.
    const tube = new THREE.CylinderGeometry(RADIUS, RADIUS, STAGE - 1.2, seg, 1, true);
    tube.rotateX(Math.PI / 2);
    const tubeMesh = new THREE.Mesh(tube, body);
    tubeMesh.position.z = (STAGE + 1.2) / 2;
    const carbon = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x151618, roughness: 0.75, metalness: 0.2 });
    const inter = new THREE.CylinderGeometry(RADIUS, RADIUS, LENGTH - STAGE, seg, 1, true);
    inter.rotateX(Math.PI / 2);
    const interMesh = new THREE.Mesh(inter, carbon);
    interMesh.position.z = (LENGTH + STAGE) / 2;
    const interInside = new THREE.Mesh(new THREE.CircleGeometry(RADIUS, 32), ghost ? body : new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 }));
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
      const positions = [[0, 0]];
      for (let i = 0; i < 8; i++) positions.push([Math.cos((i / 8) * Math.PI * 2 + Math.PI / 8) * 1.28, Math.sin((i / 8) * Math.PI * 2 + Math.PI / 8) * 1.28]);
      const parts = merlinParts();
      for (const [x, y] of positions) {
        const engine = merlinEngine(parts, x === 0 && y === 0);
        if (x === 0 && y === 0) {
          // The centre engine swivels about its throat, where the gimbal actuators act.
          this.centreBell = engine;
          this.model.add(engine);
        } else {
          engine.position.set(x, y, 0);
          // Turbine exhausts point outwards on the outer ring.
          engine.rotation.z = Math.atan2(y, x);
          this.model.add(engine);
        }
      }
    }

    // The raceway: the cable tunnel running up one side of the stage and interstage.
    if (!ghost) {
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
    this.fins = [];
    const titanium = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x6f6e6c, roughness: 0.5, metalness: 0.85 });
    const lattice = ghost ? body : new THREE.MeshStandardMaterial({ map: latticeTexture(), color: 0x8a8884, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, metalness: 0.8, roughness: 0.45 });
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
      const grid = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), lattice); // faces the airflow along the body axis
      fin.add(grid);
      if (!ghost) {
        const frame = [[1.5, 0.08, 0, 0.6], [1.5, 0.08, 0, -0.6], [0.08, 1.2, 0.75, 0], [0.08, 1.2, -0.75, 0]];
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
    this.legs = [];
    const legMat = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x1c1d1f, roughness: 0.55, metalness: 0.3 });
    const footMat = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x4a4b4e, roughness: 0.6, metalness: 0.7 });
    const strutMat = ghost ? body : new THREE.MeshStandardMaterial({ color: 0x9a9da1, roughness: 0.3, metalness: 0.95 });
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
      let strut = null;
      if (!ghost) {
        strut = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1, 10), strutMat);
        this.model.add(strut);
      }
      this.legs.push({ arm, hinge, legLen, strut, angle: a });
    }
    this.model.traverse((o) => { if (o.isMesh && !ghost) o.castShadow = true; });

    // Engine plume: a raymarched volume in a unit cylinder (radius 1, z from 0 down to -1), scaled each frame.
    this.plumeUniforms = {
      uScale: { value: new THREE.Vector3(1, 1, 10) },
      uTime: { value: 0 },
      uThrottle: { value: 0 },
      uSpread: { value: 0.1 },
      uDiamonds: { value: 0 },
      uTint: { value: ghost ? tint.clone() : new THREE.Color(1, 1, 1) },
    };
    const proxy = new THREE.CylinderGeometry(1, 1, 1, 24, 1, false);
    proxy.rotateX(Math.PI / 2);
    proxy.translate(0, 0, -0.5);
    this.plume = new THREE.Mesh(
      proxy,
      new THREE.ShaderMaterial({
        uniforms: this.plumeUniforms,
        vertexShader: PLUME_VERT,
        fragmentShader: PLUME_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      })
    );
    this.plume.frustumCulled = false;
    this.plume.renderOrder = 2;
    this.plumePivot = new THREE.Group();
    this.plumePivot.add(this.plume);
    this.model.add(this.plumePivot);
    this.plumeLength = 0;
    if (!ghost) {
      this.glow = new THREE.PointLight(0xffa040, 0, 300, 2);
      this.glow.position.set(0, 0, -14);
      this.model.add(this.glow);
    }
    this.legDeploy = 0;
  }

  setComHeight(h) {
    this.comHeight = h;
    this.model.position.z = -h;
  }

  // f: one interpolated frame (simulator units), dt: real seconds since the last update.
  update(f, dt, time, airDensity = 1.2) {
    this.group.position.set(f.x, f.y, f.z);
    this.group.quaternion.set(f.qx, f.qy, f.qz, f.qw);
    // Legs deploy below ~350 m above the deck.
    const height = f.z - f.deck_z - this.comHeight - FOOT_DROP;
    const target = height < 350 || f.contacts > 0 ? 1 : 0;
    this.legDeploy += (target - this.legDeploy) * Math.min(dt * 1.6, 1);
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
        const mid = from.clone().add(to).multiplyScalar(0.5);
        leg.strut.position.copy(mid);
        leg.strut.scale.set(1, Math.max(from.distanceTo(to), 0.1), 1);
        leg.strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
      }
    }
    // Fins: deployed above the deck and deflected by the command.
    this.fins.forEach((fin, i) => {
      const cmd = i % 2 === 0 ? f.fin_x : f.fin_y;
      fin.rotation.x = cmd * 0.35 * (i < 2 ? 1 : -1);
    });
    // Engine gimbal and plume.
    // gimbalScale exaggerates the motion on screen only (1 = true scale); the physics is unchanged.
    const range = THREE.MathUtils.degToRad(this.gimbalRange ?? 5) * (this.gimbalScale ?? 1);
    const gx = f.gimbal_x * range, gy = f.gimbal_y * range;
    // Same rotation as the thrust direction in rocket/physics.py: the exhaust leaves along (-tan gx, -tan gy, -1).
    if (this.centreBell) this.centreBell.rotation.set(-gy, gx, 0);
    this.plumePivot.rotation.set(-gy, gx, 0);
    // Plume shape from the physics: throttle, ambient density, and the dynamic pressure of the oncoming air.
    const thrust = f.thrust;
    const thin = Math.min(Math.max(1 - airDensity / 1.225, 0), 1);
    const airspeed = Math.hypot(f.vx - (f.wind_x ?? 0), f.vy - (f.wind_y ?? 0), f.vz - (f.wind_z ?? 0));
    const q = 0.5 * airDensity * airspeed * airspeed;
    const length = thrust > 0.01 ? ((6 + 20 * thrust) * (1 + 1.5 * thin)) / (1 + q / 20000) : 0;
    const spread = 0.07 + 0.55 * thin + 0.05 * Math.min(q / 20000, 2);
    this.plumeLength = length;
    this.plume.visible = length > 0;
    if (length > 0) {
      const rMax = 0.46 + length * spread + 0.3;
      this.plume.scale.set(rMax, rMax, length);
      this.plume.position.set(0, 0, -1.0);
      this.plumeUniforms.uScale.value.set(rMax, rMax, length);
      this.plumeUniforms.uSpread.value = spread;
      this.plumeUniforms.uDiamonds.value = (1 - thin) * thrust * (airDensity > 0.5 ? 1 : 0);
    }
    this.plumeUniforms.uThrottle.value = (0.4 + 0.6 * thrust) * (1 - 0.5 * thin) * (this.plumeDim ?? 1); // dimmed for close engine views
    this.plumeUniforms.uTime.value = time;
    if (this.glow) this.glow.intensity = thrust > 0.01 ? 2500 * (this.plumeDim ?? 1) * (0.6 + 0.4 * thrust) * (0.9 + 0.1 * Math.random()) : 0;
  }

  // World-frame positions of the nozzle and of the exhaust direction, for particle emission.
  nozzle(out = new THREE.Vector3()) {
    return this.model.localToWorld(out.set(0, 0, -1.0));
  }

  exhaustDir(out = new THREE.Vector3()) {
    return out.set(0, 0, -1).transformDirection(this.plumePivot.matrixWorld);
  }

  topPoint(out = new THREE.Vector3()) {
    return this.model.localToWorld(out.set(0, 0, LENGTH - 2));
  }

  dispose() {
    this.group.parent?.remove(this.group);
  }
}

// One-shot effects: fireball and debris for a crash, spray for a splash-down.
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.fire = new Particles(scene, 1600, true);
    this.smoke = new Particles(scene, 6000, false);
    this.debris = [];
    // surface(position) -> { deck: boolean, y }: what a falling piece meets below it. Set by the viewer;
    // without it, pieces meet a flat sea at y = 0.
    this.surface = null;
    this.light = new THREE.PointLight(0xff7a30, 0, 2000, 1.5);
    scene.add(this.light);
    this.shake = 0;
  }

  // scale < 1 makes a smaller blast, for the many boosters of a supercut.
  explode(p, v, scale = 1) {
    const rnd = () => new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize();
    for (let i = 0; i < 700 * scale; i++) {
      const d = rnd().multiplyScalar((10 + Math.random() * 45) * Math.sqrt(scale));
      this.fire.emit(p.clone().addScaledVector(rnd(), Math.random() * 6), d.add(v.clone().multiplyScalar(0.2)), {
        life: 0.8 + Math.random() * 1.6, size0: 6, size1: 22 + Math.random() * 18, alpha: 0.9,
        color: [1.0, 0.85, 0.5], color1: [0.9, 0.25, 0.05], drag: 2.5, buoy: 8,
      });
    }
    for (let i = 0; i < 500 * scale; i++) {
      this.smoke.emit(p.clone().addScaledVector(rnd(), Math.random() * 10), rnd().multiplyScalar(5 + Math.random() * 20), {
        life: 6 + Math.random() * 8, size0: 8, size1: 45 + Math.random() * 40, alpha: 0.55,
        color: [0.12, 0.1, 0.09], color1: [0.32, 0.31, 0.3], drag: 0.6, buoy: 3,
      });
    }
    const mat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.8, metalness: 0.4, emissive: 0x401000 });
    for (let i = 0; i < 40 * scale; i++) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.4 + Math.random() * 2, 0.2 + Math.random(), 0.4 + Math.random() * 3), mat);
      mesh.position.copy(p);
      mesh.castShadow = true;
      this.scene.add(mesh);
      this.debris.push({ mesh, v: rnd().multiplyScalar(15 + Math.random() * 40).add(new THREE.Vector3(0, 10, 0)), w: rnd().multiplyScalar(6), state: "flying", age: 0 });
    }
    this.light.position.copy(p);
    this.light.intensity = Math.max(this.light.intensity, 3e6 * scale);
    this.shake = Math.max(this.shake, 1.6 * scale);
  }

  splash(p, scale = 1) {
    for (let i = 0; i < 900 * scale; i++) {
      const a = Math.random() * Math.PI * 2, s = 5 + Math.random() * 25;
      this.smoke.emit(p.clone(), new THREE.Vector3(Math.cos(a) * s, 15 + Math.random() * 45, Math.sin(a) * s), {
        life: 2 + Math.random() * 3, size0: 2, size1: 14, alpha: 0.7, color: [0.92, 0.95, 0.97], drag: 0.4, buoy: -12,
      });
    }
    this.shake = Math.max(this.shake, 0.6 * scale);
  }

  // A small splash where a piece of wreckage hits the water.
  plop(p, size) {
    // A spout thrown up, then a low skirt of spray rolling outwards.
    for (let i = 0; i < 30 + 30 * size; i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 3;
      this.smoke.emit(p.clone(), new THREE.Vector3(Math.cos(a) * s, 6 + Math.random() * 10 * (0.6 + size * 0.4), Math.sin(a) * s), {
        life: 1.1 + Math.random() * 1.0, size0: 0.6, size1: 4 + 2 * size, alpha: 0.7, color: [0.93, 0.96, 0.98], drag: 0.5, buoy: -9.8,
      });
    }
    for (let i = 0; i < 16 + 12 * size; i++) {
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 5;
      this.smoke.emit(p.clone(), new THREE.Vector3(Math.cos(a) * s, 1 + Math.random() * 2, Math.sin(a) * s), {
        life: 1.2 + Math.random() * 0.8, size0: 1, size1: 5 + 2 * size, alpha: 0.45, color: [0.9, 0.94, 0.96], drag: 1.2, buoy: -3,
      });
    }
  }

  removeDebris(d) {
    this.scene.remove(d.mesh);
    d.mesh.geometry.dispose();
  }

  clear() {
    this.fire.clear();
    this.smoke.clear();
    for (const d of this.debris) this.removeDebris(d);
    this.debris = [];
    this.light.intensity = 0;
  }

  update(dt, wind) {
    this.fire.update(dt, wind);
    this.smoke.update(dt, wind);
    this.light.intensity *= Math.exp(-dt * 3);
    this.shake *= Math.exp(-dt * 2.5);
    // Wreckage flies, then either settles on the deck (and is cleared away after a while) or hits the sea
    // with a small splash and sinks out of sight.
    const gone = [];
    for (const d of this.debris) {
      d.age += dt;
      const p = d.mesh.position;
      if (d.state === "flying") {
        d.v.y -= 9.81 * dt;
        p.addScaledVector(d.v, dt);
        d.mesh.rotation.x += d.w.x * dt; d.mesh.rotation.y += d.w.y * dt;
        if (Math.random() < 0.3) {
          this.smoke.emit(p, new THREE.Vector3(), { life: 2.5, size0: 1.5, size1: 7, alpha: 0.35, color: [0.15, 0.13, 0.12], color1: [0.4, 0.4, 0.4], drag: 1, buoy: 2 });
        }
        const below = this.surface?.(p) ?? { deck: false, y: 0 };
        if (d.v.y < 0 && p.y <= below.y) {
          if (below.deck) { p.y = below.y + 0.15; d.state = "resting"; d.age = 0; }
          else { this.plop(new THREE.Vector3(p.x, below.y + 0.2, p.z), Math.min(d.mesh.geometry.parameters.depth, 2)); d.state = "sinking"; d.age = 0; d.v.set(d.v.x * 0.1, -1.2, d.v.z * 0.1); }
        }
      } else if (d.state === "sinking") {
        p.addScaledVector(d.v, dt);
        d.mesh.scale.setScalar(Math.max(1 - d.age / 1.5, 0.01));
        if (d.age > 1.5) gone.push(d);
      } else if (d.age > 6) {
        // Resting on the deck: shrink away after a few seconds so wreckage doesn't pile up between loops.
        d.mesh.scale.setScalar(Math.max(1 - (d.age - 6) / 1.5, 0.01));
        if (d.age > 7.5) gone.push(d);
      }
    }
    if (gone.length) {
      for (const d of gone) this.removeDebris(d);
      this.debris = this.debris.filter((d) => !gone.includes(d));
    }
  }
}

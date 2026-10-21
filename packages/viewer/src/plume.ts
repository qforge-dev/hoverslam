// An engine plume drawn as a volume, raymarched inside an invisible cylinder that hangs from the nozzle
// exit. Its shape follows the physics each frame: length and brightness with throttle, expansion as the
// air thins (an under-expanded nozzle at altitude), Mach diamonds in dense air, and compression by the
// oncoming air at high dynamic pressure during the landing burn.
//
// What it draws is a sea-level kerosene burn as landing footage shows it: a white-hot supersonic core with
// a train of Mach diamonds for the first few metres, wrapped in a turbulent orange flame where the exhaust
// mixes with the air and burns its leftover fuel, cooling to a dull, faintly sooty tail. The volume both
// glows and absorbs (premultiplied blending), so the tail dims the sky behind it instead of washing it out.
// A soft glow at the nozzle brightens with the throttle.

import * as THREE from "three";

const VERT = /* glsl */ `
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  void main() {
    vLocal = position;
    // The camera actually rendering this pass (the main view or the water's mirror), in unit space.
    vCamLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uScale;      // (max radius, max radius, length) in metres
  uniform float uTime;
  uniform float uThrottle;  // brightness: throttle, thin air and dimming
  uniform float uSpread;    // radius growth per metre downstream
  uniform float uDiamonds;  // 0..1 shock-diamond strength
  uniform int uSteps;
  uniform vec3 uTint;
  varying vec3 vLocal;
  varying vec3 vCamLocal;
  const float EXIT = 0.46;  // nozzle exit radius, m
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  vec3 flame(float t) {
    // Kerosene flame by temperature: deep red-orange, orange, yellow, white-hot.
    vec3 c = mix(vec3(0.9, 0.22, 0.03), vec3(1.0, 0.5, 0.1), smoothstep(0.0, 0.35, t));
    c = mix(c, vec3(1.0, 0.75, 0.32), smoothstep(0.35, 0.7, t));
    return mix(c, vec3(1.0, 0.93, 0.78), smoothstep(0.7, 1.0, t));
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
    float dt = tEnd / float(uSteps);
    float ds = length(d * uScale) * dt;    // step length in metres
    float L = uScale.z;
    float coreLength = min(0.4 * L, 10.0);
    // Marched back to front: each step glows, then is dimmed by everything nearer the camera.
    vec3 light = vec3(0.0);
    float clear = 1.0;
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps) break;
      vec3 p = o + d * (float(i) + 0.5) * dt;
      float z = -p.z * L;                  // metres downstream of the nozzle exit
      float r = length(p.xy) * uScale.x;
      float R = EXIT + z * uSpread;
      // Turbulent eddies ripple the edge of the flame and break up its tail, growing downstream.
      vec3 eddy = vec3(p.xy * uScale.xy * 1.1, z * 0.45 - uTime * 22.0);
      float turb = noise(eddy) * 0.65 + noise(eddy * 2.3 + 7.0) * 0.35;
      float rough = smoothstep(0.0, 0.5 * L, z);
      float q = r / (R * (0.75 + 0.6 * turb * rough + 0.25 * (1.0 - rough)));
      if (q > 1.4) continue;
      float axial = smoothstep(0.0, 0.25, z) * (1.0 - smoothstep(0.45 * L, L, z));
      // The flame grows from the nozzle lip: thin at first, so the core and its diamonds show through.
      float mixing = smoothstep(0.0, 0.15 * L, z);
      // The supersonic core: a yellow-white column narrowing away from the nozzle, crossed by bright Mach disks.
      float coreR = EXIT * 0.8 * (1.0 - 0.6 * z / max(coreLength, 0.1));
      float core = exp(-pow(r / max(coreR, 0.05), 2.0) * 2.0) * (1.0 - smoothstep(0.3 * coreLength, coreLength, z));
      float disks = pow(max(0.5 + 0.5 * cos(6.2831 * (z - 0.6) / 1.9), 0.0), 10.0) * uDiamonds * exp(-z / (0.6 * coreLength));
      // The mixing layer: the flame proper, hottest near the nozzle and the axis, ragged further out.
      float body = (1.0 - smoothstep(0.55, 1.0, q)) * axial * mix(1.0, smoothstep(0.2, 0.75, turb) * 1.6, rough);
      float temp = exp(-z / (0.42 * L)) * max(1.0 - 0.45 * q * q, 0.0);
      vec3 glow = flame(temp) * body * (0.8 + 5.0 * temp * temp) * mix(0.5, 1.0, mixing)
        + vec3(1.0, 0.82, 0.5) * core * 2.0
        + vec3(1.0, 0.97, 0.9) * disks * 8.0 * (1.0 - smoothstep(0.3, 1.0, r / EXIT));
      // Soot: a dark fringe of the fuel-rich film near the nozzle, and the cooler, slower tail.
      float sigma = body * (0.22 * mixing + 0.3 * smoothstep(0.35 * L, 0.9 * L, z) * (1.0 - temp) + 0.35 * smoothstep(0.7, 1.0, q) * (1.0 - rough));
      float t = exp(-sigma * ds);
      light = light * t + glow * ds;
      clear *= t;
    }
    float alpha = 1.0 - clear;
    gl_FragColor = vec4(light * uTint * uThrottle, alpha * min(uThrottle, 1.0));
  }
`;

/** A soft round glow, shared by every engine. */
let glowTexture: THREE.Texture | null = null;
function glowMap(): THREE.Texture {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grad.addColorStop(0.6, "rgba(255,255,255,0.1)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  glowTexture = new THREE.CanvasTexture(c);
  return glowTexture;
}

/** What shapes the plume in a frame. */
export interface PlumeInput {
  /** Throttle times engine on, 0..1. */
  thrust: number;
  /** Air density at the nozzle, kg/m³. */
  airDensity: number;
  /** Speed of the vehicle through the air, m/s. */
  airspeed: number;
  time: number;
  /** Brightness factor, e.g. dimmed for close engine views. */
  dim?: number;
}

export class EnginePlume {
  /** Swivels with the engine: rotate it with the gimbal. */
  readonly pivot = new THREE.Group();
  /** Metres from the nozzle exit; 0 when the engine is off. */
  length = 0;
  private readonly mesh: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>;
  private readonly glow: THREE.Sprite;
  private readonly uniforms = {
    uScale: { value: new THREE.Vector3(1, 1, 10) },
    uTime: { value: 0 },
    uThrottle: { value: 0 },
    uSpread: { value: 0.1 },
    uDiamonds: { value: 0 },
    uSteps: { value: 40 },
    uTint: { value: new THREE.Color(1, 1, 1) },
  };

  /**
   * exitZ: where the nozzle exit is along the pivot's -z (body units). tint: a ghost's colour; its flame keeps
   * only a hint of it (a flame that is red or green would not read as fire) and is marched more coarsely, as
   * dozens of ghosts fly at once.
   */
  constructor(private readonly exitZ: number, tint?: THREE.Color) {
    if (tint) {
      this.uniforms.uTint.value.lerp(tint, 0.25);
      this.uniforms.uSteps.value = 24;
    }
    // A raymarched volume in a unit cylinder (radius 1, z from 0 down to -1), scaled each frame.
    const proxy = new THREE.CylinderGeometry(1, 1, 1, 24, 1, false);
    proxy.rotateX(Math.PI / 2);
    proxy.translate(0, 0, -0.5);
    this.mesh = new THREE.Mesh(
      proxy,
      new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        // Premultiplied: the plume adds its light and takes away what its soot hides.
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        side: THREE.BackSide,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.pivot.add(this.mesh);

    this.glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowMap(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: true }),
    );
    this.glow.renderOrder = 3;
    this.pivot.add(this.glow);
  }

  update({ thrust, airDensity, airspeed, time, dim = 1 }: PlumeInput): void {
    const thin = Math.min(Math.max(1 - airDensity / 1.225, 0), 1);
    const q = 0.5 * airDensity * airspeed * airspeed;
    const length = thrust > 0.01 ? ((7 + 22 * thrust) * (1 + 1.5 * thin)) / (1 + q / 20000) : 0;
    const spread = 0.13 + 0.55 * thin + 0.06 * Math.min(q / 20000, 2);
    this.length = length;
    this.mesh.visible = this.glow.visible = length > 0;
    const brightness = (0.35 + 0.65 * thrust) * (1 - 0.5 * thin) * dim;
    if (length > 0) {
      const rMax = (0.46 + length * spread) * 1.4 + 0.3;
      this.mesh.scale.set(rMax, rMax, length);
      this.mesh.position.set(0, 0, this.exitZ);
      this.uniforms.uScale.value.set(rMax, rMax, length);
      this.uniforms.uSpread.value = spread;
      this.uniforms.uDiamonds.value = (1 - thin) * thrust * (airDensity > 0.5 ? 1 : 0);
      // The glow just below the nozzle, flickering a little.
      const flicker = 0.9 + 0.1 * Math.sin(time * 61) * Math.sin(time * 23.7);
      this.glow.position.set(0, 0, this.exitZ - 1.2);
      this.glow.scale.setScalar(3 + 5 * thrust);
      this.glow.material.color.setRGB(1.0, 0.5, 0.18).multiply(this.uniforms.uTint.value).multiplyScalar(2.0 * brightness * flicker);
    }
    this.uniforms.uThrottle.value = brightness;
    this.uniforms.uTime.value = time;
  }

  /** The exhaust direction in the world. */
  direction(out = new THREE.Vector3()): THREE.Vector3 {
    return out.set(0, 0, -1).transformDirection(this.pivot.matrixWorld);
  }
}

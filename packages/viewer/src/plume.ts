// An engine plume drawn as a volume, raymarched inside an invisible cylinder that hangs from the nozzle
// exit. Its shape follows the physics each frame: length and brightness with throttle, expansion as the
// air thins (an under-expanded nozzle at altitude), Mach diamonds in dense air, and compression by the
// oncoming air at high dynamic pressure during the landing burn.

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
  private readonly uniforms = {
    uScale: { value: new THREE.Vector3(1, 1, 10) },
    uTime: { value: 0 },
    uThrottle: { value: 0 },
    uSpread: { value: 0.1 },
    uDiamonds: { value: 0 },
    uTint: { value: new THREE.Color(1, 1, 1) },
  };

  /** exitZ: where the nozzle exit is along the pivot's -z (body units). */
  constructor(private readonly exitZ: number, tint?: THREE.Color) {
    if (tint) this.uniforms.uTint.value.copy(tint);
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
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.pivot.add(this.mesh);
  }

  update({ thrust, airDensity, airspeed, time, dim = 1 }: PlumeInput): void {
    const thin = Math.min(Math.max(1 - airDensity / 1.225, 0), 1);
    const q = 0.5 * airDensity * airspeed * airspeed;
    const length = thrust > 0.01 ? ((6 + 20 * thrust) * (1 + 1.5 * thin)) / (1 + q / 20000) : 0;
    const spread = 0.07 + 0.55 * thin + 0.05 * Math.min(q / 20000, 2);
    this.length = length;
    this.mesh.visible = length > 0;
    if (length > 0) {
      const rMax = 0.46 + length * spread + 0.3;
      this.mesh.scale.set(rMax, rMax, length);
      this.mesh.position.set(0, 0, this.exitZ);
      this.uniforms.uScale.value.set(rMax, rMax, length);
      this.uniforms.uSpread.value = spread;
      this.uniforms.uDiamonds.value = (1 - thin) * thrust * (airDensity > 0.5 ? 1 : 0);
    }
    this.uniforms.uThrottle.value = (0.4 + 0.6 * thrust) * (1 - 0.5 * thin) * dim;
    this.uniforms.uTime.value = time;
  }

  /** The exhaust direction in the world. */
  direction(out = new THREE.Vector3()): THREE.Vector3 {
    return out.set(0, 0, -1).transformDirection(this.pivot.matrixWorld);
  }
}

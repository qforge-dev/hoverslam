// An engine's flame, drawn as a volume raymarched inside an invisible cylinder that hangs from the nozzle
// exit. Its shape follows the physics each frame: length and brightness with throttle, expansion as the
// air thins (an under-expanded nozzle at altitude), Mach diamonds in dense air, and compression by the
// oncoming air at high dynamic pressure during the landing burn.
//
// It is drawn after footage of Falcon landings, where a sea-level flame is never one smooth shape: a
// short, very bright core at the nozzle, then a straight, steady column about twice the bell's width,
// white for its first fifth and then yellow-orange and translucent, with lumpy, lopsided edges that boil
// downstream, an open end that fades into ragged tongues rather than a point, and a length and brightness
// that flicker many times a second. Below the flame the exhaust turns into a pale, wavy trail; for the
// booster the camera follows that trail is a stream of particles thrown into the world (ExhaustEmitter),
// for the many ghosts of a supercut it is drawn here.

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
  uniform vec3 uScale;      // (max radius, max radius, length of the volume) in metres
  uniform float uFlame;     // length of the flame itself, m
  uniform float uTime;
  uniform float uThrottle;  // brightness: throttle, thin air and dimming
  uniform float uThin;      // 0 at sea level .. 1 in near vacuum
  uniform float uSpread;    // radius growth per metre once the air is thin
  uniform float uPress;     // widening by the oncoming air at high dynamic pressure
  uniform float uDiamonds;  // 0..1 shock-diamond strength
  uniform float uTrail;     // 1: draw the pale trail below the flame here (ghosts), 0: particles do it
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
  float noise1(float x) {
    float i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(fract(sin(i * 91.3) * 43758.5453), fract(sin((i + 1.0) * 91.3) * 43758.5453), f);
  }
  vec3 flame(float t) {
    // Kerosene flame by temperature: red-orange, orange, yellow, white-hot.
    vec3 c = mix(vec3(1.0, 0.25, 0.03), vec3(1.0, 0.45, 0.08), smoothstep(0.0, 0.3, t));
    c = mix(c, vec3(1.0, 0.66, 0.22), smoothstep(0.3, 0.7, t));
    return mix(c, vec3(1.0, 0.9, 0.68), smoothstep(0.8, 1.0, t));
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
    // The flame never holds still: its length jumps and its brightness pulses many times a second.
    float flick = noise1(uTime * 13.0) * 0.6 + noise1(uTime * 29.0 + 5.0) * 0.4;
    float F = uFlame * (0.85 + 0.3 * flick);
    float pulse = 0.85 + 0.3 * noise1(uTime * 19.0 + 11.0);
    // Marched back to front: each step glows, then is dimmed by everything nearer the camera.
    vec3 light = vec3(0.0);
    float clear = 1.0;
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps) break;
      vec3 p = o + d * (float(i) + 0.5) * dt;
      float z = -p.z * L;                  // metres downstream of the nozzle exit
      float s = z / F;                     // 0 at the nozzle, 1 at the flame's tip
      // The supersonic jet itself is straight and steady; only its tip sways a little. (Its trail, drawn in
      // the world, is what drifts with the airflow.)
      vec3 drift = vec3(z * 0.22 - uTime * 30.0, 0.0, uTime * 1.7);
      vec2 sway = vec2(noise(drift), noise(drift + vec3(0.0, 17.0, 0.0))) * 2.0 - 1.0;
      vec2 xy = p.xy * uScale.xy - (sway * 0.03 * F * smoothstep(0.6, 1.0, s));
      float r = length(xy);
      // Big lumps bulge out and travel down it; small eddies boil through them, changing as they go.
      float lumps = noise(vec3(xy * 0.5 + 3.0, z * 0.3 - uTime * 45.0));
      vec3 eddy = vec3(xy * 1.3, z * 0.6 - uTime * 80.0) + vec3(0.0, 0.0, uTime * 4.0);
      float turb = noise(eddy) * 0.6 + noise(eddy * 2.4 + 7.0) * 0.4;
      // At sea level the flame is a column: it widens to about twice the bell within a couple of metres and
      // then barely grows, with no pointed tip; in thin air it opens into a widening cone.
      float column = EXIT * (1.0 + 1.2 * (1.0 - exp(-8.0 * s)) + 0.3 * s) * (1.0 + uPress);
      float cone = EXIT + z * uSpread;
      float R = mix(column, cone, uThin) * mix(1.0, 0.6 + 0.8 * lumps, smoothstep(0.05, 0.4, s));
      float u = r / max(R * (0.8 + 0.4 * turb), 1e-3);
      float inside = (1.0 - smoothstep(mix(0.6, 0.35, uThin), 1.0, u)) * smoothstep(0.0, 0.2, z);
      // It stays open and fades out: over its last 40% it thins and tears into tongues that become the trail.
      inside *= mix(1.0, smoothstep(0.3, 0.7, lumps), smoothstep(0.5, 1.0, s)) * (1.0 - smoothstep(0.6, 1.05, s + 0.25 * (turb - 0.5)));
      // White only for the first fifth or so, then yellow-orange, cooling along its length; hottest on the axis.
      float temp = exp(-3.0 * s) * (1.0 - smoothstep(0.45, 1.0, u)) * mix(1.0, 0.6, uThin);
      vec3 glow = flame(temp) * inside * (2.2 + 6.0 * pow(max(temp, 0.0), 3.0)) * pulse;
      // The core: a short, very bright cone at the nozzle, from the bell's width down to a third of it in ~3 m.
      float coreR = EXIT * (1.0 - 0.7 * min(z / 3.0, 1.0));
      float core = (1.0 - smoothstep(0.6, 1.0, r / max(coreR, 0.05))) * (1.0 - smoothstep(2.4, 3.2, z)) * smoothstep(0.0, 0.15, z);
      glow += vec3(0.95, 0.96, 1.0) * core * 7.0 * pulse;
      // Faint Mach disks in the first few metres at sea level.
      float disks = pow(max(0.5 + 0.5 * cos(6.2831 * (z - 0.6) / 1.9), 0.0), 10.0) * uDiamonds * exp(-z / 3.5) * (1.0 - smoothstep(0.2, 0.6, u));
      glow += vec3(1.0, 0.97, 0.9) * disks * 5.0;
      // A thin warm glow hugs the jet (the bloom adds the rest); a wide round halo would read as a candle.
      float halo = exp(-pow(r / (R * 1.5 + 0.3), 2.0)) * (1.0 - smoothstep(0.2, 0.8, s)) * smoothstep(0.0, 1.0, z);
      glow += vec3(1.0, 0.42, 0.12) * halo * 0.08 * pulse * (1.0 - uTrail); // none for ghosts
      // Translucent: the outer flame lets much of the sky through, the hot middle less.
      float sigma = inside * (0.12 + 0.38 * (1.0 - smoothstep(0.3, 0.9, u)));
      // Below the tip (ghosts only): the cooled exhaust, a pale, ragged, wavy trail lit by the sky.
      float trailR = EXIT * 1.6 + max(z - 0.8 * F, 0.0) * 0.12;
      float trail = uTrail * (1.0 - uThin) * smoothstep(0.75 * F, 1.0 * F, z) * (1.0 - smoothstep(F, L, z))
        * (1.0 - smoothstep(0.4, 1.0, r / trailR)) * smoothstep(0.3, 0.7, turb);
      glow += vec3(0.85, 0.85, 0.88) * trail * 0.3;
      sigma += trail * 0.2;
      float t = exp(-sigma * ds);
      light = light * t + glow * ds;
      clear *= t;
    }
    gl_FragColor = vec4(light * uTint * uThrottle, (1.0 - clear) * min(uThrottle, 1.0));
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
  /** Metres from the nozzle exit to the flame's tip; 0 when the engine is off. */
  length = 0;
  private readonly mesh: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>;
  private glowScale = 1;
  private readonly uniforms = {
    uScale: { value: new THREE.Vector3(1, 1, 10) },
    uFlame: { value: 10 },
    uTime: { value: 0 },
    uThrottle: { value: 0 },
    uThin: { value: 0 },
    uSpread: { value: 0.1 },
    uPress: { value: 0 },
    uDiamonds: { value: 0 },
    uTrail: { value: 1 },
    uSteps: { value: 40 },
    uTint: { value: new THREE.Color(1, 1, 1) },
  };

  /**
   * exitZ: where the nozzle exit is along the pivot's -z (body units). tint: a ghost's colour; its flame keeps
   * only a hint of it (a red or green flame would not read as fire) and is marched more coarsely, as dozens of
   * ghosts fly at once. followed: the booster the camera follows, whose trail is drawn by particles instead.
   */
  constructor(
    private readonly exitZ: number,
    tint?: THREE.Color,
    private readonly followed = false,
  ) {
    if (tint) {
      this.uniforms.uTint.value.lerp(tint, 0.2);
      this.uniforms.uSteps.value = 28;
      // Dozens of ghosts burn at once: dimmer, so their glows don't merge into one bright haze.
      this.glowScale = 0.55;
    }
    this.uniforms.uTrail.value = followed ? 0 : 1;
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
        // Premultiplied: the flame adds its light and its soot takes a little of what is behind away.
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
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
    const press = 0.3 * Math.min(q / 20000, 2);
    this.length = length;
    this.mesh.visible = length > 0;
    if (length > 0) {
      const total = length * (this.followed ? 1.15 : 1 + 0.6 * (1 - thin));
      const widest = Math.max(0.46 * 2.5 * (1 + press) * 1.4, thin * (0.46 + length * spread));
      const rMax = (widest * 1.5 + 0.3) * 1.3 + 0.07 * length;
      this.mesh.scale.set(rMax, rMax, total);
      this.mesh.position.set(0, 0, this.exitZ);
      this.uniforms.uScale.value.set(rMax, rMax, total);
      this.uniforms.uFlame.value = length;
      this.uniforms.uThin.value = thin;
      this.uniforms.uSpread.value = spread;
      this.uniforms.uPress.value = press;
      this.uniforms.uDiamonds.value = (1 - thin) * thrust * (airDensity > 0.5 ? 1 : 0);
    }
    this.uniforms.uThrottle.value = (0.4 + 0.6 * thrust) * (1 - 0.5 * thin) * dim * this.glowScale;
    this.uniforms.uTime.value = time;
  }

  /** The exhaust direction in the world. */
  direction(out = new THREE.Vector3()): THREE.Vector3 {
    return out.set(0, 0, -1).transformDirection(this.pivot.matrixWorld);
  }
}

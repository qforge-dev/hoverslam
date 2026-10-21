// A pool of soft particles for smoke, steam, fire and spray, simulated on the CPU in three's world frame.

import * as THREE from "three";

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  attribute float aSeed;
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  void main() {
    vSeed = aSeed;
    if (aAlpha <= 0.0) {
      // Spent: nothing to draw, so no sprite to fill (and discard) at all.
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // Puffs the camera is about to fly through fade away instead of filling the screen.
    gl_PointSize = min(aSize * 900.0 / max(dist, 0.1), 360.0);
    vAlpha = aAlpha * smoothstep(1.5 * aSize, 5.0 * aSize, dist);
    vColor = aColor;
    gl_Position = projectionMatrix * mv;
  }
`;
const FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d) * 2.0;
    // A ragged puff rather than a disc: noise, different for each particle, eats into its outline.
    vec2 q = d * 3.0 + vSeed * 37.0;
    float n = noise(q) * 0.65 + noise(q * 2.3) * 0.35;
    float a = (1.0 - smoothstep(0.2, 1.0, r + (n - 0.5) * 0.7)) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

export type RGB = readonly [number, number, number];

export interface ParticleStyle {
  /** Seconds. */
  life?: number;
  /** Size at birth and at death, metres. */
  size0?: number;
  size1?: number;
  alpha?: number;
  color?: RGB;
  /** The colour it fades to; defaults to `color`. */
  color1?: RGB | null;
  /** How fast it slows to the wind, 1/s. */
  drag?: number;
  /** Upward acceleration, m/s² (negative falls). */
  buoy?: number;
  /** Bright from birth instead of fading in (flame). */
  instant?: boolean;
  /** How soon it reaches color1, as a share of its life (default a third). */
  cooling?: number;
}

export class Particles {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly life: Float32Array;
  private readonly maxLife: Float32Array;
  private readonly size0: Float32Array;
  private readonly size1: Float32Array;
  private readonly alpha0: Float32Array;
  private readonly color: Float32Array;
  private readonly color1: Float32Array;
  private readonly drag: Float32Array;
  private readonly buoy: Float32Array;
  private readonly fadeIn: Float32Array;
  private readonly cooling: Float32Array;
  private readonly sizeAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly colorAttr: THREE.BufferAttribute;
  private readonly posAttr: THREE.BufferAttribute;
  private readonly seedAttr: THREE.BufferAttribute;
  private next = 0;

  constructor(
    scene: THREE.Scene,
    private readonly count: number,
    additive: boolean,
  ) {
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
    this.fadeIn = new Float32Array(count).fill(8);
    this.cooling = new Float32Array(count).fill(3);
    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3);
    this.sizeAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    this.alphaAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    this.colorAttr = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    geo.setAttribute("position", this.posAttr);
    geo.setAttribute("aSize", this.sizeAttr);
    geo.setAttribute("aAlpha", this.alphaAttr);
    geo.setAttribute("aColor", this.colorAttr);
    // Each slot keeps one random seed for every particle that passes through it (its own generator, leaving
    // Math.random's sequence to the scene).
    let r = 0x2f6b;
    this.seedAttr = new THREE.BufferAttribute(Float32Array.from({ length: count }, () => (r = (r * 16807) % 2147483647) / 2147483647), 1);
    geo.setAttribute("aSeed", this.seedAttr);
    this.points = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      }),
    );
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  emit(p: THREE.Vector3, v: THREE.Vector3, style: ParticleStyle = {}): void {
    const { life = 3, size0 = 2, size1 = 12, alpha = 0.5, color = [0.8, 0.8, 0.8], color1 = null, drag = 0.6, buoy = 1, instant = false, cooling = 1 / 3 } = style;
    const i = this.next;
    this.next = (this.next + 1) % this.count;
    this.pos[i * 3] = p.x;
    this.pos[i * 3 + 1] = p.y;
    this.pos[i * 3 + 2] = p.z;
    this.vel[i * 3] = v.x;
    this.vel[i * 3 + 1] = v.y;
    this.vel[i * 3 + 2] = v.z;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.size0[i] = size0;
    this.size1[i] = size1;
    this.alpha0[i] = alpha;
    this.color.set(color, i * 3);
    this.color1.set(color1 ?? color, i * 3);
    this.drag[i] = drag;
    this.buoy[i] = buoy;
    this.fadeIn[i] = instant ? 1000 : 8;
    this.cooling[i] = 1 / cooling;
  }

  clear(): void {
    this.life.fill(0);
  }

  /**
   * Wind in three's frame: particles drift towards it. Only the span of slots holding live particles is drawn
   * and sent to the GPU (often none at all, and rarely the whole pool).
   */
  update(dt: number, wind: THREE.Vector3): void {
    const size = this.sizeAttr.array as Float32Array;
    const alpha = this.alphaAttr.array as Float32Array;
    const col = this.colorAttr.array as Float32Array;
    const life = this.life;
    const pos = this.pos;
    const vel = this.vel;
    let first = this.count;
    let last = -1;
    for (let i = 0; i < this.count; i++) {
      if ((life[i] ?? 0) <= 0) {
        alpha[i] = 0;
        continue;
      }
      if (i < first) first = i;
      last = i;
      life[i] = (life[i] ?? 0) - dt;
      const t = 1 - (life[i] ?? 0) / (this.maxLife[i] ?? 1);
      // Velocity relaxes towards the wind exactly (not one Euler step), so a long step (a sped-up playback, a
      // slow frame) carries a particle as far as many short ones would.
      const c = this.drag[i] ?? 0;
      const k = Math.exp(-c * dt);
      const carry = c > 1e-6 ? (1 - k) / c : dt;
      const buoy = this.buoy[i] ?? 0;
      for (let a = 0; a < 3; a++) {
        const w = a === 0 ? wind.x : a === 2 ? wind.z : 0;
        const v0 = vel[i * 3 + a] ?? 0;
        pos[i * 3 + a] = (pos[i * 3 + a] ?? 0) + w * dt + (v0 - w) * carry + (a === 1 ? 0.5 * buoy * dt * dt : 0);
        vel[i * 3 + a] = w + (v0 - w) * k + (a === 1 ? buoy * dt : 0);
      }
      pos[i * 3 + 1] = Math.max(pos[i * 3 + 1] ?? 0, 0.5);
      if (buoy < -5 && (pos[i * 3 + 1] ?? 0) <= 0.5) life[i] = 0; // spray falls back into the sea
      size[i] = (this.size0[i] ?? 0) + ((this.size1[i] ?? 0) - (this.size0[i] ?? 0)) * Math.sqrt(t);
      alpha[i] = (this.alpha0[i] ?? 0) * Math.min(t * (this.fadeIn[i] ?? 8), 1) * (1 - t) * (1 - t);
      for (let a = 0; a < 3; a++) {
        const c0 = this.color[i * 3 + a] ?? 0;
        col[i * 3 + a] = c0 + ((this.color1[i * 3 + a] ?? 0) - c0) * Math.min(t * (this.cooling[i] ?? 3), 1);
      }
    }
    const n = last - first + 1;
    this.points.geometry.setDrawRange(Math.max(first, 0), Math.max(n, 0));
    this.points.visible = n > 0;
    if (n <= 0) return;
    for (const [attr, size] of [[this.posAttr, 3], [this.sizeAttr, 1], [this.alphaAttr, 1], [this.colorAttr, 3]] as const) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(first * size, n * size);
      attr.needsUpdate = true;
    }
  }
}

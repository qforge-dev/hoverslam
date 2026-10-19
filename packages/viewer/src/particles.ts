// A pool of soft particles for smoke, steam, fire and spray, simulated on the CPU in three's world frame.

import * as THREE from "three";

const VERT = /* glsl */ `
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
const FRAG = /* glsl */ `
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
  private readonly sizeAttr: THREE.BufferAttribute;
  private readonly alphaAttr: THREE.BufferAttribute;
  private readonly colorAttr: THREE.BufferAttribute;
  private readonly posAttr: THREE.BufferAttribute;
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
    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3);
    this.sizeAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    this.alphaAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    this.colorAttr = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    geo.setAttribute("position", this.posAttr);
    geo.setAttribute("aSize", this.sizeAttr);
    geo.setAttribute("aAlpha", this.alphaAttr);
    geo.setAttribute("aColor", this.colorAttr);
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
    const { life = 3, size0 = 2, size1 = 12, alpha = 0.5, color = [0.8, 0.8, 0.8], color1 = null, drag = 0.6, buoy = 1 } = style;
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

  clear(): void {
    this.life.fill(0);
  }

  /** Wind in three's frame: particles drift towards it. */
  update(dt: number, wind: THREE.Vector3): void {
    const size = this.sizeAttr.array as Float32Array;
    const alpha = this.alphaAttr.array as Float32Array;
    const col = this.colorAttr.array as Float32Array;
    const life = this.life;
    const pos = this.pos;
    const vel = this.vel;
    for (let i = 0; i < this.count; i++) {
      if ((life[i] ?? 0) <= 0) {
        alpha[i] = 0;
        continue;
      }
      life[i] = (life[i] ?? 0) - dt;
      const t = 1 - (life[i] ?? 0) / (this.maxLife[i] ?? 1);
      const k = Math.exp(-(this.drag[i] ?? 0) * dt);
      for (let a = 0; a < 3; a++) {
        const w = a === 0 ? wind.x : a === 2 ? wind.z : 0;
        vel[i * 3 + a] = w + ((vel[i * 3 + a] ?? 0) - w) * k;
      }
      vel[i * 3 + 1] = (vel[i * 3 + 1] ?? 0) + (this.buoy[i] ?? 0) * dt;
      pos[i * 3] = (pos[i * 3] ?? 0) + (vel[i * 3] ?? 0) * dt;
      pos[i * 3 + 1] = Math.max((pos[i * 3 + 1] ?? 0) + (vel[i * 3 + 1] ?? 0) * dt, 0.5);
      if ((this.buoy[i] ?? 0) < -5 && (pos[i * 3 + 1] ?? 0) <= 0.5) life[i] = 0; // spray falls back into the sea
      pos[i * 3 + 2] = (pos[i * 3 + 2] ?? 0) + (vel[i * 3 + 2] ?? 0) * dt;
      size[i] = (this.size0[i] ?? 0) + ((this.size1[i] ?? 0) - (this.size0[i] ?? 0)) * Math.sqrt(t);
      alpha[i] = (this.alpha0[i] ?? 0) * Math.min(t * 8, 1) * (1 - t) * (1 - t);
      for (let a = 0; a < 3; a++) {
        const c0 = this.color[i * 3 + a] ?? 0;
        col[i * 3 + a] = c0 + ((this.color1[i * 3 + a] ?? 0) - c0) * Math.min(t * 3, 1);
      }
    }
    this.posAttr.needsUpdate = this.sizeAttr.needsUpdate = this.alphaAttr.needsUpdate = this.colorAttr.needsUpdate = true;
  }
}

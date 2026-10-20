// Structural steel drawn cheaply: every beam, plate and girder of a structure is an instance of one box, so a lattice
// of thousands of members is one draw call (and one shadow pass). Members are laid out between two points with a
// rectangular or I section; each gets a slightly different shade, as fabricated steel does.

import * as THREE from "three";

export type V3 = readonly [number, number, number];

const unitBox = new THREE.BoxGeometry(1, 1, 1);
const X = new THREE.Vector3();
const Y = new THREE.Vector3();
const Z = new THREE.Vector3();
const M = new THREE.Matrix4();
const FALLBACK_UP: V3 = [1, 0, 0];

/** A pseudo-random number in [0, 1) that is the same on every load (the site should not change between runs). */
export function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

export class Steelwork {
  private readonly matrices: THREE.Matrix4[] = [];
  private readonly colors: THREE.Color[] = [];
  private readonly random: () => number;

  /** spread: how much the shade of one member differs from the next; warm: how far towards rust brown it can go. */
  constructor(
    seed: number,
    private readonly spread = 0.12,
    private readonly warm = 0.05,
  ) {
    this.random = seeded(seed);
  }

  /** A shade for a member: around 1, sometimes a little browner. */
  tint(base = 1): THREE.Color {
    const k = base * (1 - this.spread / 2 + this.random() * this.spread);
    const w = this.random() * this.warm;
    return new THREE.Color(k * (1 + w), k, k * (1 - w));
  }

  /**
   * A member of section w × h from a to b. Its h side faces along `up` (made square to the member); offY and offZ
   * shift it sideways in its own section, along w and h.
   */
  member(a: V3, b: V3, w: number, h: number, up: V3 = [0, 0, 1], color?: THREE.Color, offY = 0, offZ = 0): void {
    X.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const length = X.length();
    if (length < 1e-6) return;
    X.divideScalar(length);
    Z.set(up[0], up[1], up[2]);
    Z.addScaledVector(X, -Z.dot(X));
    if (Z.lengthSq() < 1e-6) {
      Z.set(FALLBACK_UP[0], FALLBACK_UP[1], FALLBACK_UP[2]).addScaledVector(X, -X.x);
      if (Z.lengthSq() < 1e-6) Z.set(0, 1, 0).addScaledVector(X, -X.y);
    }
    Z.normalize();
    Y.crossVectors(Z, X);
    M.makeBasis(X.clone().multiplyScalar(length), Y.clone().multiplyScalar(w), Z.clone().multiplyScalar(h));
    M.setPosition(
      (a[0] + b[0]) / 2 + Y.x * offY + Z.x * offZ,
      (a[1] + b[1]) / 2 + Y.y * offY + Z.y * offZ,
      (a[2] + b[2]) / 2 + Y.z * offY + Z.z * offZ,
    );
    this.matrices.push(M.clone());
    this.colors.push(color ?? this.tint());
  }

  /**
   * A wide-flange beam from a to b: two flanges `flange` wide and a web between them, `depth` deep along `up`.
   * offZ moves the whole beam along `up`, to keep members that cross in one plane from sharing a face.
   */
  ibeam(a: V3, b: V3, depth: number, flange: number, up: V3 = [0, 0, 1], color?: THREE.Color, offZ = 0): void {
    const c = color ?? this.tint();
    const tf = Math.min(0.08 + depth * 0.06, depth / 4);
    this.member(a, b, flange, tf, up, c, 0, offZ + depth / 2 - tf / 2);
    this.member(a, b, flange, tf, up, c, 0, offZ - depth / 2 + tf / 2);
    this.member(a, b, Math.max(flange * 0.12, 0.04), depth - 2 * tf, up, c, 0, offZ);
  }

  /** An axis-aligned box (turned by `turn` about z) centred at `centre`. */
  box(centre: V3, size: V3, color?: THREE.Color, turn = 0): void {
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    M.set(c * size[0], -s * size[1], 0, centre[0], s * size[0], c * size[1], 0, centre[1], 0, 0, size[2], centre[2], 0, 0, 0, 1);
    this.matrices.push(M.clone());
    this.colors.push(color ?? this.tint());
  }

  get count(): number {
    return this.matrices.length;
  }

  /** Everything added so far as one instanced mesh in `material` (its colour is multiplied by each member's shade). */
  mesh(material: THREE.Material, shadows = true): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(unitBox, material, this.matrices.length);
    this.matrices.forEach((m, i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, this.colors[i]!);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.castShadow = shadows;
    mesh.receiveShadow = true;
    return mesh;
  }
}

export function canvasTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

export function speckle(g: CanvasRenderingContext2D, size: number, base: string, spots: number, rgb: [number, number, number], spread: number, random = Math.random) {
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < spots; i++) {
    const k = (random() - 0.5) * spread;
    g.fillStyle = `rgba(${rgb[0] + k},${rgb[1] + k},${rgb[2] + k},${0.25 + random() * 0.3})`;
    g.fillRect(random() * size, random() * size, 1 + random() * 4, 1 + random() * 4);
  }
}

/** A round part (pipe, hinge pin, actuator) from a to b. */
export function rod(a: V3, b: V3, radius: number, material: THREE.Material, segments = 12): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, segments), material);
  placeRod(m, a, b);
  m.castShadow = m.receiveShadow = true;
  return m;
}

const A = new THREE.Vector3();
const B = new THREE.Vector3();
const UP_Y = new THREE.Vector3(0, 1, 0);

/** Stretches a unit-height cylinder (along its y) between a and b. */
export function placeRod(m: THREE.Object3D, a: V3 | THREE.Vector3, b: V3 | THREE.Vector3): void {
  if (a instanceof THREE.Vector3) A.copy(a);
  else A.set(a[0], a[1], a[2]);
  if (b instanceof THREE.Vector3) B.copy(b);
  else B.set(b[0], b[1], b[2]);
  const length = A.distanceTo(B);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP_Y, B.sub(A).divideScalar(Math.max(length, 1e-6)));
  m.scale.set(1, Math.max(length, 1e-6), 1);
}

// A vehicle is built from dozens of small meshes (engines, legs, fins, struts...), and each one drawn on its own
// costs the browser far more than its few triangles: a supercut of a hundred ghosts was over five thousand draw
// calls a frame between the view and the water's mirror. Batching draws all of a model's meshes that share a
// material in one call: their geometry is merged once, tagged with which part each vertex belongs to, and every
// frame each part's current transform (relative to the model) goes to the shader. The original meshes stay in
// the model, moved to a layer no camera draws, so the model's own code still moves, swivels and hides them as
// before and the batch follows.

import * as THREE from "three";

/** Parts per draw: 32 matrices are 128 uniform vectors, well inside what every WebGL device offers. */
const MAX_PARTS = 32;
/** The layer the batched meshes move to: never enabled on a camera. */
const HIDDEN = 31;

const PARS = /* glsl */ `
uniform mat4 partMatrices[${MAX_PARTS}];
attribute float partIndex;
`;
const NORMAL = /* glsl */ `#include <beginnormal_vertex>
objectNormal = transpose( inverse( mat3( partMatrices[ int( partIndex + 0.5 ) ] ) ) ) * objectNormal;`;
const POSITION = /* glsl */ `#include <begin_vertex>
transformed = ( partMatrices[ int( partIndex + 0.5 ) ] * vec4( transformed, 1.0 ) ).xyz;`;

type Lit = THREE.MeshBasicMaterial | THREE.MeshLambertMaterial | THREE.MeshPhongMaterial | THREE.MeshStandardMaterial;

function isLit(m: THREE.Material): m is Lit {
  const k = m as unknown as Partial<Record<string, unknown>>;
  return !!(k.isMeshBasicMaterial || k.isMeshLambertMaterial || k.isMeshPhongMaterial || k.isMeshStandardMaterial);
}

/** Flat colour only: no lighting, so no normals needed. */
const unlit = (m: Lit): boolean => m instanceof THREE.MeshBasicMaterial;

/** Every texture the material reads, for whether the merged geometry needs uvs. */
function usesUv(m: Lit): boolean {
  const k = m as unknown as Record<string, unknown>;
  return ["map", "alphaMap", "aoMap", "lightMap", "bumpMap", "normalMap", "emissiveMap", "roughnessMap", "metalnessMap", "specularMap", "displacementMap"].some((p) => !!k[p]);
}

/**
 * Whether merging changes nothing: opaque materials draw the same in any order; a see-through one only when
 * every part is one flat colour that does not write depth (a ghost), where layering the same colour over itself
 * gives the same result whichever part comes first.
 */
function batchable(mesh: THREE.Mesh): boolean {
  const m = mesh.material;
  if (Array.isArray(m) || !isLit(m)) return false;
  if ((mesh as Partial<THREE.InstancedMesh>).isInstancedMesh || (mesh as Partial<THREE.SkinnedMesh>).isSkinnedMesh) return false;
  if (Object.keys(mesh.geometry.morphAttributes).length || !mesh.geometry.getAttribute("position")) return false;
  if (mesh.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || mesh.layers.mask !== 1) return false;
  if (m.alphaTest > 0 || m.alphaMap || m.vertexColors || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return false;
  if (m.transparent && (m.depthWrite || usesUv(m) || m.blending !== THREE.NormalBlending)) return false;
  if (!unlit(m) && !mesh.geometry.getAttribute("normal")) return false;
  if (usesUv(m) && !mesh.geometry.getAttribute("uv")) return false;
  return true;
}

/** Injects the per-part transform into a material's vertex shader (the same code for every batch, so one program). */
function partShader(material: THREE.Material, matrices: { value: Float32Array }): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.partMatrices = matrices;
    shader.vertexShader = PARS + shader.vertexShader.replace("#include <beginnormal_vertex>", NORMAL).replace("#include <begin_vertex>", POSITION);
  };
}

interface Part {
  mesh: THREE.Mesh;
  /** The mesh and its ancestors up to (not including) the model's root: all must be visible for it to show. */
  path: THREE.Object3D[];
  sphere: THREE.Sphere;
}

const inverse = new THREE.Matrix4();
const relative = new THREE.Matrix4();
const sphere = new THREE.Sphere();
const ZERO = new THREE.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);

class Batch {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
  private readonly matrices = { value: new Float32Array(MAX_PARTS * 16) };

  constructor(
    private readonly root: THREE.Object3D,
    private readonly parts: Part[],
    material: Lit,
  ) {
    const uv = usesUv(material);
    const normal = !unlit(material);
    const geometry = merge(parts.map((p) => p.mesh.geometry), normal, uv);
    geometry.boundingSphere = new THREE.Sphere();
    const own = material.clone();
    partShader(own, this.matrices);
    this.mesh = new THREE.Mesh(geometry, own);
    const first = parts[0]!.mesh;
    this.mesh.castShadow = first.castShadow;
    this.mesh.receiveShadow = first.receiveShadow;
    this.mesh.renderOrder = first.renderOrder;
    this.mesh.frustumCulled = first.frustumCulled;
    if (this.mesh.castShadow) {
      const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
      partShader(depth, this.matrices);
      const distance = new THREE.MeshDistanceMaterial();
      partShader(distance, this.matrices);
      this.mesh.customDepthMaterial = depth;
      this.mesh.customDistanceMaterial = distance;
    }
    root.add(this.mesh);
    for (const p of parts) p.mesh.layers.set(HIDDEN);
  }

  /** The parts where the model has put them this frame (world matrices up to date), and the bounds they fill. */
  update(): void {
    inverse.copy(this.root.matrixWorld).invert();
    const out = this.matrices.value;
    const bounds = this.mesh.geometry.boundingSphere!;
    bounds.makeEmpty();
    let shown = false;
    this.parts.forEach((p, i) => {
      if (p.path.every((n) => n.visible)) {
        relative.multiplyMatrices(inverse, p.mesh.matrixWorld);
        bounds.union(sphere.copy(p.sphere).applyMatrix4(relative));
        shown = true;
      } else {
        relative.copy(ZERO);
      }
      relative.toArray(out, i * 16);
    });
    this.mesh.visible = shown;
  }

  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    // The materials are left to the garbage collector: disposing them could free the shared shader program just
    // before the next batch needs it again, and compiling it anew would stall a frame.
  }
}

/** One geometry from many, each vertex tagged with its part (the geometry's index in the list). */
function merge(geometries: THREE.BufferGeometry[], withNormal: boolean, withUv: boolean): THREE.BufferGeometry {
  const counts = geometries.map((g) => g.getAttribute("position").count);
  const vertices = counts.reduce((a, b) => a + b, 0);
  const indices = geometries.reduce((a, g, i) => a + (g.index ? g.index.count : counts[i]!), 0);
  const position = new Float32Array(vertices * 3);
  const normal = withNormal ? new Float32Array(vertices * 3) : null;
  const uv = withUv ? new Float32Array(vertices * 2) : null;
  const part = new Float32Array(vertices);
  const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  let v = 0;
  let k = 0;
  geometries.forEach((g, i) => {
    const n = counts[i]!;
    const copy = (name: string, out: Float32Array | null, size: number) => {
      const a = g.getAttribute(name);
      if (out) for (let j = 0; j < n; j++) for (let c = 0; c < size; c++) out[(v + j) * size + c] = a.getComponent(j, c);
    };
    copy("position", position, 3);
    copy("normal", normal, 3);
    copy("uv", uv, 2);
    part.fill(i, v, v + n);
    if (g.index) for (let j = 0; j < g.index.count; j++) index[k++] = g.index.getX(j) + v;
    else for (let j = 0; j < n; j++) index[k++] = v + j;
    v += n;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(position, 3));
  if (normal) out.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  if (uv) out.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  out.setAttribute("partIndex", new THREE.BufferAttribute(part, 1));
  out.setIndex(new THREE.BufferAttribute(index, 1));
  return out;
}

/**
 * The batched draws of one model. Call update() once a frame after the world matrices are final, before
 * drawing; dispose() when the model goes.
 */
export class PartBatches {
  private readonly batches: Batch[] = [];

  constructor(root: THREE.Object3D) {
    root.updateMatrixWorld(true);
    inverse.copy(root.matrixWorld).invert();
    const groups = new Map<string, { material: Lit; parts: Part[] }>();
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || !batchable(mesh)) return;
      // A mirrored part would turn inside out once its transform moves into the shader.
      if (relative.multiplyMatrices(inverse, mesh.matrixWorld).determinant() < 0) return;
      const material = mesh.material as Lit;
      const key = `${material.uuid}|${mesh.castShadow}|${mesh.receiveShadow}|${mesh.renderOrder}|${mesh.frustumCulled}`;
      const path: THREE.Object3D[] = [];
      for (let n: THREE.Object3D | null = mesh; n && n !== root; n = n.parent) path.push(n);
      if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
      const group = groups.get(key) ?? { material, parts: [] };
      group.parts.push({ mesh, path, sphere: mesh.geometry.boundingSphere!.clone() });
      groups.set(key, group);
    });
    for (const { material, parts } of groups.values()) {
      if (parts.length < 2) continue;
      for (let i = 0; i < parts.length; i += MAX_PARTS) {
        const chunk = parts.slice(i, i + MAX_PARTS);
        if (chunk.length > 1) this.batches.push(new Batch(root, chunk, material));
      }
    }
    this.update();
  }

  update(): void {
    for (const b of this.batches) b.update();
  }

  dispose(): void {
    for (const b of this.batches) b.dispose();
  }
}

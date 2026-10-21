// The cloud field: cumulus heaps of soft, sunlit puffs. Each puff is a camera-facing quad shaded as a lumpy
// sphere of vapour: its outline is eaten by noise and fades to nothing well inside the quad, so no edge of
// the quad ever shows, from any side or straight up. The sun lights the heads and the sides facing it; the
// flat bases get only the sky's light and stay grey. One instanced draw per cloud, its puffs sorted far to
// near so they blend in order, while three sorts whole clouds against the boosters and their plumes.

import * as THREE from "three";

const VERT = /* glsl */ `
  attribute vec4 aPuff;   // centre (m, in the cloud), radius (m)
  attribute vec2 aSeed;   // noise offset, how high up the heap (0 base .. 1 top)
  varying vec2 vUv;
  varying vec2 vSeed;
  varying float vHeight;  // metres above the cloud's base
  varying float vFade;
  #include <fog_pars_vertex>
  void main() {
    vec4 centre = modelViewMatrix * vec4(aPuff.xyz, 1.0);
    vUv = position.xy;
    vSeed = aSeed;
    vec4 mvPosition = centre + vec4(position.xy * aPuff.w, 0.0, 0.0);
    // Height above the base along the world's up, for the darker underside.
    vec3 upView = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    vHeight = aPuff.y + dot(position.xy * aPuff.w, upView.xy);
    // Puffs the camera flies through fade out rather than filling the screen.
    float dist = length(centre.xyz);
    vFade = smoothstep(0.35 * aPuff.w, 1.4 * aPuff.w, dist);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uNoise;
  uniform vec3 uSun;        // towards the sun, world
  uniform vec3 uLit;        // sunlight on vapour (HDR)
  uniform vec3 uSky;        // skylight on vapour
  uniform float uOpacity;
  uniform float uTime;
  uniform float uThickness; // metres from base to top of a heap
  varying vec2 vUv;
  varying vec2 vSeed;
  varying float vHeight;
  varying float vFade;
  #include <fog_pars_fragment>
  void main() {
    float r = length(vUv);
    if (r > 1.0) discard;
    vec2 q = vUv * 0.38 + vSeed.x;
    float drift = uTime * 0.004;
    float n = texture2D(uNoise, q + drift).r * 0.6
            + texture2D(uNoise, q * 2.1 - drift).r * 0.28
            + texture2D(uNoise, q * 4.3 + drift * 2.0).r * 0.12;
    // A ragged ball of vapour: noise eats into the outline, the core stays dense.
    float density = (1.0 - smoothstep(0.4, 0.95, r + (n - 0.5) * 0.6)) * (1.0 - smoothstep(0.7, 1.0, r));
    density *= smoothstep(0.15, 0.55, n + 0.35 * (1.0 - r));
    // Cumulus sit on a flat base where the rising air reaches its dew point.
    density *= smoothstep(-25.0, 40.0, vHeight + (n - 0.5) * 30.0);
    if (density < 0.004) discard;
    // A lumpy sphere's normal, turned from the view into the world.
    vec3 nView = normalize(vec3(vUv * 1.15 + (n - 0.5) * 0.6, sqrt(max(1.0 - r * r, 0.0)) + 0.15));
    vec3 normal = normalize((vec4(nView, 0.0) * viewMatrix).xyz);
    vec3 toCam = normalize((vec4(0.0, 0.0, 1.0, 0.0) * viewMatrix).xyz);
    // Sunlight on the sides facing the sun and on the heads; skylight everywhere, least under the flat bases.
    float up = smoothstep(0.0, uThickness, vHeight);
    float lumps = 0.75 + 0.5 * n;
    float direct = clamp(dot(normal, uSun) * 0.65 + 0.35, 0.0, 1.0) * mix(0.25, 1.0, pow(up, 0.7)) * lumps;
    float sky = (0.6 + 0.4 * up) * (0.8 + 0.2 * max(normal.y, 0.0)) * mix(1.0, 0.8, density * (1.0 - up)) * lumps;
    // Thin edges glow when the sun is behind them (forward scattering): the silver lining.
    float behind = pow(max(dot(-toCam, uSun), 0.0), 6.0);
    direct += behind * (1.0 - density) * 1.2;
    vec3 colour = uLit * direct + uSky * sky;
    gl_FragColor = vec4(colour, density * uOpacity * vFade);
    #ifdef USE_FOG
      // Far clouds fade into the haze over the horizon, which is brighter than the scene's fog colour.
      #ifdef FOG_EXP2
        float haze = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
      #else
        float haze = smoothstep(fogNear, fogFar, vFogDepth);
      #endif
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * 2.4, haze);
      gl_FragColor.a *= 1.0 - 0.5 * haze;
    #endif
  }
`;

/** A tiling texture of smooth value noise, shared by every puff. */
function noiseTexture(size = 128): THREE.DataTexture {
  const cells = 16;
  let s = 12345;
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const lattice = Array.from({ length: cells * cells }, rand);
  const at = (x: number, y: number) => lattice[((y + cells) % cells) * cells + ((x + cells) % cells)] ?? 0;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const fx = (x / size) * cells;
      const fy = (y / size) * cells;
      const ix = Math.floor(fx);
      const iy = Math.floor(fy);
      const sx = (fx - ix) * (fx - ix) * (3 - 2 * (fx - ix));
      const sy = (fy - iy) * (fy - iy) * (3 - 2 * (fy - iy));
      const top = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * sx;
      const bottom = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * sx;
      const v = Math.round((top + (bottom - top) * sy) * 255);
      data.set([v, v, v, 255], (y * size + x) * 4);
    }
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

interface Cloud {
  mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  /** Where the cloud sits in a storm, in metres from the landing site, before the weather sets its height. */
  offset: THREE.Vector3;
  /** Where it sits on a fair day: moved out of the sky over the landing site, if it was in it. */
  clear: THREE.Vector3;
  /** Puffs as built (centre, radius), in the order they were made. */
  puffs: Float32Array;
  seeds: Float32Array;
  /** 0..1: clouds below the weather's coverage are shown. */
  rank: number;
  /** The puffs far to near as last drawn (indices into puffs), and the camera that order was for (cloud space). */
  order: Uint16Array;
  sortedFor: THREE.Vector3 | null;
}

export interface CloudLook {
  /** Share of clouds shown, 0..1. */
  coverage: number;
  /** Height of the cloud bases, m. */
  base: number;
  /** How much taller and more ragged the heaps grow (storm). */
  stretch: number;
  /** Sunlight and skylight on the vapour, HDR (the scene is tone-mapped): a sunlit head shows both, a base mostly skylight. */
  lit: THREE.Color;
  sky: THREE.Color;
  opacity: number;
  sun: THREE.Vector3;
}

const THICKNESS = 420;
/** On a fair day no cloud comes nearer the landing site than this (m), so the attempts show from their start. */
const CLEARING = 500;

export class CloudField {
  readonly group = new THREE.Group();
  private readonly clouds: Cloud[] = [];
  private readonly uniforms = {
    uNoise: { value: noiseTexture() },
    uSun: { value: new THREE.Vector3(0, 1, 0) },
    uLit: { value: new THREE.Color(2.6, 2.6, 2.6) },
    uSky: { value: new THREE.Color(1, 1, 1) },
    uOpacity: { value: 0.9 },
    uTime: { value: 0 },
    uThickness: { value: THICKNESS },
  };
  private readonly material: THREE.ShaderMaterial;
  private readonly tmp = new THREE.Vector3();
  private readonly dist = new Float64Array(256);

  constructor() {
    this.material = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      fog: true,
    });
    // Share the live uniform objects (merge copies them).
    Object.assign(this.material.uniforms, this.uniforms);

    const quad = new THREE.InstancedBufferGeometry();
    quad.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    quad.setIndex([0, 1, 2, 0, 2, 3]);

    let r = 7;
    const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 120; k++) {
      // Clouds scattered around the target, some right on the booster's path (in a storm; see clear).
      const a = rand() * Math.PI * 2;
      const d = k < 8 ? rand() * 900 : 600 + Math.sqrt(rand()) * 17000;
      const width = 500 + rand() * 1100;
      const tall = 0.4 + rand() * 0.6;
      const n = Math.round(14 + width / 55);
      const puffs = new Float32Array(n * 4);
      const seeds = new Float32Array(n * 2);
      const heading = rand() * Math.PI;
      for (let i = 0; i < n; i++) {
        // A heap: a broad, flat-bottomed layer of puffs, the smaller ones piled up towards the middle.
        const u = rand() * 2 - 1;
        const v = (rand() * 2 - 1) * 0.5;
        const height = Math.pow(rand(), 1.6) * THICKNESS * tall * (1 - 0.8 * u * u);
        const radius = (90 + rand() * 120) * (1 - 0.4 * (height / THICKNESS)) * (0.6 + width / 1600);
        const along = (u * width) / 2;
        const across = (v * width) / 2;
        const x = Math.cos(heading) * along - Math.sin(heading) * across;
        const z = Math.sin(heading) * along + Math.cos(heading) * across;
        puffs.set([x, height + radius * 0.35, z, radius], i * 4);
        seeds.set([rand() * 10, height / THICKNESS], i * 2);
      }
      const geo = quad.clone();
      geo.instanceCount = n;
      geo.setAttribute("aPuff", new THREE.InstancedBufferAttribute(new Float32Array(puffs), 4));
      geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(new Float32Array(seeds), 2));
      const mesh = new THREE.Mesh(geo, this.material);
      mesh.frustumCulled = false;
      this.group.add(mesh);
      // Fair weather keeps the sky over the site open (the attempts start about 2 km up, right above it);
      // a storm closes it with the clouds on the booster's path.
      const edge = CLEARING + width / 2 + 250;
      const fair = d < edge ? edge + 0.6 * d : d;
      this.clouds.push({
        mesh,
        offset: new THREE.Vector3(Math.cos(a) * d, 0, Math.sin(a) * d),
        clear: new THREE.Vector3(Math.cos(a) * fair, 0, Math.sin(a) * fair),
        puffs,
        seeds,
        rank: rand(),
        order: Uint16Array.from({ length: n }, (_, i) => i),
        sortedFor: null,
      });
    }
  }

  configure(look: CloudLook): void {
    this.uniforms.uSun.value.copy(look.sun).normalize();
    this.uniforms.uLit.value.copy(look.lit);
    this.uniforms.uSky.value.copy(look.sky);
    this.uniforms.uOpacity.value = look.opacity;
    const storm = Math.min(Math.max(look.stretch, 0), 1);
    for (const c of this.clouds) {
      c.mesh.visible = c.rank < look.coverage;
      c.mesh.position.lerpVectors(c.clear, c.offset, storm).setY(look.base);
      c.mesh.scale.set(1 + 0.4 * look.stretch, 1 + look.stretch, 1 + 0.4 * look.stretch);
      c.sortedFor = null;
    }
  }

  /**
   * Sort each visible cloud's puffs far to near for the camera. The order barely changes from one frame to the
   * next, so it is brought up to date in place, and sent to the GPU only when it did change.
   */
  update(time: number, cameraPos: THREE.Vector3): void {
    this.uniforms.uTime.value = time;
    const dist = this.dist;
    for (const c of this.clouds) {
      if (!c.mesh.visible) continue;
      const local = c.mesh.worldToLocal(this.tmp.copy(cameraPos));
      if (c.sortedFor?.equals(local)) continue;
      const n = c.mesh.geometry.instanceCount;
      for (let i = 0; i < n; i++) {
        const dx = (c.puffs[i * 4] ?? 0) - local.x;
        const dy = (c.puffs[i * 4 + 1] ?? 0) - local.y;
        const dz = (c.puffs[i * 4 + 2] ?? 0) - local.z;
        dist[i] = dx * dx + dy * dy + dz * dz;
      }
      // Insertion sort from the last order: next to nothing to do when the camera has moved a little.
      const order = c.order;
      let changed = c.sortedFor === null;
      for (let k = 1; k < n; k++) {
        const i = order[k] ?? 0;
        const d = dist[i] ?? 0;
        let j = k - 1;
        while (j >= 0 && (dist[order[j] ?? 0] ?? 0) < d) {
          order[j + 1] = order[j] ?? 0;
          j--;
        }
        if (j !== k - 1) {
          order[j + 1] = i;
          changed = true;
        }
      }
      c.sortedFor = (c.sortedFor ?? new THREE.Vector3()).copy(local);
      if (!changed) continue;
      const puff = c.mesh.geometry.getAttribute("aPuff") as THREE.InstancedBufferAttribute;
      const seed = c.mesh.geometry.getAttribute("aSeed") as THREE.InstancedBufferAttribute;
      const pa = puff.array as Float32Array;
      const sa = seed.array as Float32Array;
      for (let k = 0; k < n; k++) {
        const i = order[k] ?? 0;
        for (let a = 0; a < 4; a++) pa[k * 4 + a] = c.puffs[i * 4 + a] ?? 0;
        sa[k * 2] = c.seeds[i * 2] ?? 0;
        sa[k * 2 + 1] = c.seeds[i * 2 + 1] ?? 0;
      }
      puff.needsUpdate = seed.needsUpdate = true;
    }
  }
}

// The sea: three.js's Water (planar reflections, multi-scale scrolling normal maps, Fresnel, sun glitter),
// extended with a simulator's own swell: up to six deep-water wave trains with the same amplitudes,
// wavenumbers, frequencies and phases as the physics, so whatever floats visibly rides the waves that
// move it.

import * as THREE from "three";
import { Water } from "three/addons/objects/Water.js";

const WATER_NORMALS = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg";
export const WAVE_TRAINS = 6;

const SWELL_PARS = /* glsl */ `
  uniform float uSimTime;
  uniform vec4 uWaves[6];      // dir.x, dir.y, amplitude, wavenumber (simulator frame)
  uniform float uOmega[6];
  uniform float uPhase[6];
  varying float vCrest;
  varying vec2 vSlope;
`;

const SWELL_MAIN = /* glsl */ `
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  // Reflections are looked up from the calm water plane, as in three.js's own Water: following the swell up
  // and down made bright reflections (the engine plume) ripple into bands across the sea.
  mirrorCoord = textureMatrix * wp;
  vec2 xy = vec2( wp.x, -wp.z ); // simulator x, y
  // The ocean grid gets coarser away from its centre: waves shorter than ~8 grid cells there would alias
  // into shards, so each train fades out where the grid can no longer draw it.
  float spacing = 0.62 * pow( max( length( xy ), 1.0 ), 0.615 );
  float fades[6];
  float steepness = 0.0;
  for ( int i = 0; i < 6; i++ ) {
    float k = uWaves[i].w;
    fades[i] = smoothstep( 3.0 * spacing, 6.0 * spacing, 6.2831 / max( k, 1e-4 ) );
    steepness += k * uWaves[i].z * fades[i];
  }
  // Gerstner crest sharpening, scaled so the summed steepness stays below 0.6: the surface never folds.
  float sharpen = min( 1.0, 0.6 / max( steepness, 1e-4 ) );
  float height = 0.0;
  vec2 slope = vec2( 0.0 );
  vec2 shift = vec2( 0.0 );
  for ( int i = 0; i < 6; i++ ) {
    vec2 d = uWaves[i].xy;
    float a = uWaves[i].z * fades[i], k = uWaves[i].w;
    float f = k * dot( d, xy ) - uOmega[i] * uSimTime + uPhase[i];
    height += a * cos( f );
    slope += -a * k * d * sin( f );
    shift += -d * a * sharpen * sin( f );
  }
  wp.xyz += vec3( shift.x, height, -shift.y );
  vCrest = height;
  vSlope = slope;
  worldPosition = wp;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
`;

interface OceanUniforms {
  [name: string]: THREE.IUniform;
  uSimTime: THREE.IUniform<number>;
  uWaves: THREE.IUniform<THREE.Vector4[]>;
  uOmega: THREE.IUniform<number[]>;
  uPhase: THREE.IUniform<number[]>;
  uFoam: THREE.IUniform<number>;
  uAmp: THREE.IUniform<number>;
  uHaze: THREE.IUniform<THREE.Color>;
  uShore: THREE.IUniform<THREE.Vector3>;
  time: THREE.IUniform<number>;
  size: THREE.IUniform<number>;
  distortionScale: THREE.IUniform<number>;
  sunDirection: THREE.IUniform<THREE.Vector3>;
  sunColor: THREE.IUniform<THREE.Color>;
  waterColor: THREE.IUniform<THREE.Color>;
}

/** One wave train: amplitude (m), period (s) and direction offset from the main wave direction (rad). */
export type WaveTrainSpec = readonly [amplitude: number, period: number, directionOffset: number];

export interface SeaLook {
  sun: THREE.Vector3;
  sunColor: THREE.ColorRepresentation;
  sunDim: number;
  waterColor: THREE.Color;
  haze: THREE.Color;
  /** Small-scale roughness: reflection distortion and ripple size. */
  distortion: number;
  rippleSize: number;
  /** Whitecaps, 0..1. */
  foam: number;
}

function extendWater(material: THREE.ShaderMaterial): OceanUniforms {
  const u = material.uniforms as OceanUniforms;
  u.uSimTime = { value: 0 };
  u.uWaves = { value: Array.from({ length: WAVE_TRAINS }, () => new THREE.Vector4(1, 0, 0, 0.1)) };
  u.uOmega = { value: new Array<number>(WAVE_TRAINS).fill(0) };
  u.uPhase = { value: Array.from({ length: WAVE_TRAINS }, () => Math.random() * 6.283) };
  u.uFoam = { value: 0.3 };
  u.uAmp = { value: 1 };
  u.uHaze = { value: new THREE.Color(0.7, 0.78, 0.85) };
  // No shoreline: water everywhere (see Ocean.setShore).
  u.uShore = { value: new THREE.Vector3(0, 0, -1e9) };
  let v = material.vertexShader;
  v = v.replace("varying vec4 worldPosition;", "varying vec4 worldPosition;" + SWELL_PARS);
  v = v.replace(/mirrorCoord = modelMatrix \* vec4\( position, 1\.0 \);[\s\S]*?gl_Position = projectionMatrix \* mvPosition;/, SWELL_MAIN);
  material.vertexShader = v;
  let f = material.fragmentShader;
  f = f.replace("varying vec4 worldPosition;", `varying vec4 worldPosition;
    varying float vCrest;
    varying vec2 vSlope;
    uniform float uFoam;
    uniform float uAmp;
    uniform vec3 uHaze;
    uniform vec3 uShore;`);
  // Inland of the shoreline there is no water: land is drawn there by the mission's site.
  f = f.replace("void main() {", `void main() {
    if ( dot( uShore.xy, vec2( worldPosition.x, -worldPosition.z ) ) < uShore.z ) discard;`);
  // Ripples ride on the swell: tilt the normal-map normal by the large waves' slope.
  f = f.replace("vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );", `vec3 rippleNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
    vec3 swellNormal = normalize( vec3( -vSlope.x, 1.0, vSlope.y ) );
    vec3 surfaceNormal = normalize( swellNormal + vec3( rippleNormal.x, 0.0, rippleNormal.z ) );`);
  // Reflections wobble with the small ripples only, not the large swell slopes.
  f = f.replace("vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;", "vec2 distortion = ( rippleNormal.xz + 0.15 * swellNormal.xz ) * ( 0.001 + 1.0 / distance ) * distortionScale;");
  // Physically based reflectance: water reflects ~2% head-on, rising to ~100% at grazing angles.
  f = f.replace("float rf0 = 0.3;", "float rf0 = 0.02;");
  // Deep water: a darker body colour from below, the sky only where it reflects.
  f = f.replace("vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;", "vec3 scatter = ( 0.35 + 0.65 * max( 0.0, dot( surfaceNormal, eyeDirection ) ) ) * waterColor;");
  // Light through the crests, whitecaps on the steepest ones, and haze towards the horizon.
  f = f.replace("vec3 outgoingLight = albedo;", `float crest = clamp( vCrest / max( uAmp, 0.15 ), -1.0, 1.5 );
    float sss = pow( max( dot( eyeDirection, -sunDirection ), 0.0 ), 3.0 ) * max( crest, 0.0 ) * 0.35;
    albedo += waterColor * 4.0 * sss + vec3( 0.0, 0.06, 0.07 ) * max( crest, 0.0 ) * 0.4;
    float steep = length( vSlope );
    // Whitecaps only on steep crests, broken up by the ripple texture.
    float foam = smoothstep( 0.75, 1.1, steep * 4.0 + crest * 0.25 + ( noise.x - 0.5 ) * 0.35 ) * uFoam;
    // Whitecaps come in patches, not unbroken lines along every crest.
    float patches = texture2D( normalSampler, worldPosition.xz * 0.0035 + vec2( time * 0.004, -time * 0.003 ) ).g;
    foam *= smoothstep( 0.5, 0.75, patches );
    albedo = mix( albedo, vec3( 0.85, 0.9, 0.92 ) * ( 0.6 + 0.4 * diffuseLight.r ), foam );
    albedo = mix( albedo, uHaze, smoothstep( 3000.0, 18000.0, distance ) );
    vec3 outgoingLight = albedo;`);
  material.fragmentShader = f;
  material.needsUpdate = true;
  return u;
}

/** A radial grid (Water's mirror normal is local +Z): dense in the middle, sparse towards the horizon. */
function oceanGrid(): THREE.BufferGeometry {
  const positions: number[] = [];
  const rings = 220;
  const spokes = 256;
  for (let r = 0; r <= rings; r++) {
    const radius = r === 0 ? 0 : Math.pow(r / rings, 2.6) * 30000;
    for (let s = 0; s < spokes; s++) {
      const a = (s / spokes) * Math.PI * 2;
      positions.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    }
  }
  const index: number[] = [];
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < spokes; s++) {
      const a = r * spokes + s;
      const b = r * spokes + ((s + 1) % spokes);
      const c = (r + 1) * spokes + s;
      const d = (r + 1) * spokes + ((s + 1) % spokes);
      index.push(a, c, b, b, c, d); // counter-clockwise seen from +Z
    }
  }
  const grid = new THREE.BufferGeometry();
  grid.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  grid.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(positions.length).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  grid.setIndex(index);
  return grid;
}

export class Ocean {
  readonly mesh: Water;
  private readonly u: OceanUniforms;

  constructor(scene: THREE.Scene) {
    const normals = new THREE.TextureLoader().load(WATER_NORMALS, (t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
    });
    this.mesh = new Water(oceanGrid(), {
      textureWidth: 1024,
      textureHeight: 1024,
      waterNormals: normals,
      sunDirection: new THREE.Vector3(0.7, 0.7, 0),
      sunColor: 0xffffff,
      waterColor: 0x0b2a36,
      distortionScale: 3.7,
      fog: true,
    });
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    this.u = extendWater(this.mesh.material as THREE.ShaderMaterial);
    scene.add(this.mesh);
  }

  look(look: SeaLook): void {
    const u = this.u;
    u.sunDirection.value.copy(look.sun);
    u.sunColor.value.set(look.sunColor).multiplyScalar(look.sunDim);
    u.waterColor.value.copy(look.waterColor);
    u.uHaze.value.copy(look.haze);
    u.distortionScale.value = look.distortion;
    u.size.value = look.rippleSize;
    u.uFoam.value = look.foam;
  }

  /** The wave trains, in the simulator frame: `direction` (rad) is where the main waves travel. */
  setWaves(trains: readonly WaveTrainSpec[], direction: number, crest: number): void {
    const u = this.u;
    for (let i = 0; i < WAVE_TRAINS; i++) {
      const [amp, period, offset] = trains[i] ?? [0, 10, 0];
      const omega = (2 * Math.PI) / period;
      u.uWaves.value[i]?.set(Math.cos(direction + offset), Math.sin(direction + offset), amp, (omega * omega) / 9.81);
      u.uOmega.value[i] = omega;
    }
    u.uAmp.value = Math.max(crest, 0.15);
  }

  /**
   * Water only on the sea side of a straight shoreline: points (x, y) of the simulator frame with
   * nx·x + ny·y >= distance. A site on a coast calls it; by default the sea covers everything.
   */
  setShore(nx: number, ny: number, distance: number): void {
    this.u.uShore.value.set(nx, ny, distance);
  }

  /** The simulator's wave phases, so the drawn sea is the simulated one. */
  setPhases(phases: readonly number[]): void {
    phases.forEach((p, i) => { if (i < WAVE_TRAINS) this.u.uPhase.value[i] = p; });
  }

  /** seaTime: the simulator's clock; time: real time, for the drifting ripples. */
  update(time: number, seaTime: number): void {
    this.u.uSimTime.value = seaTime;
    this.u.time.value = time * 0.6;
  }

  /** Height of the drawn sea at simulator (x, y): the same sum the shader evaluates. */
  level(x: number, y: number): number {
    const u = this.u;
    const t = u.uSimTime.value;
    let h = 0;
    for (let i = 0; i < WAVE_TRAINS; i++) {
      const w = u.uWaves.value[i];
      if (!w) continue;
      h += w.z * Math.cos(w.w * (w.x * x + w.y * y) - (u.uOmega.value[i] ?? 0) * t + (u.uPhase.value[i] ?? 0));
    }
    return h;
  }
}

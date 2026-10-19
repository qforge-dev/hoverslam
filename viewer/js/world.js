// The environment: sky, sun, ocean, droneship, rain, lightning and wind streaks.
// Everything lives under `root`, which is rotated so the simulator's z-up frame maps to three's y-up.
import * as THREE from "three";
import { Sky } from "three/addons/objects/Sky.js";
import { Water } from "three/addons/objects/Water.js";

// The sea is three.js's Water (planar reflections, multi-scale scrolling normal maps, Fresnel, sun glitter),
// extended with the simulator's own swell: four deep-water wave trains with the same amplitudes,
// wavenumbers, frequencies and phases as rocket/physics.py, so the droneship visibly rides the waves
// that move it. Two short, low trains add texture only.
const WATER_NORMALS = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/waternormals.jpg";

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

function extendWater(material) {
  const u = material.uniforms;
  u.uSimTime = { value: 0 };
  u.uWaves = { value: Array.from({ length: 6 }, () => new THREE.Vector4(1, 0, 0, 0.1)) };
  u.uOmega = { value: new Array(6).fill(0) };
  u.uPhase = { value: Array.from({ length: 6 }, () => Math.random() * 6.283) };
  u.uFoam = { value: 0.3 };
  u.uAmp = { value: 1 };
  u.uHaze = { value: new THREE.Color(0.7, 0.78, 0.85) };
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
    uniform vec3 uHaze;`);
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
}

function deckTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  g.fillStyle = "#2b2d30";
  g.fillRect(0, 0, 1024, 1024);
  // Weathered steel plates.
  for (let i = 0; i < 9000; i++) {
    const v = 30 + Math.random() * 30;
    g.fillStyle = `rgba(${v},${v + 2},${v + 5},${Math.random() * 0.35})`;
    g.fillRect(Math.random() * 1024, Math.random() * 1024, 2 + Math.random() * 30, 2 + Math.random() * 6);
  }
  g.strokeStyle = "rgba(0,0,0,0.35)";
  g.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke();
  }
  // Scorch marks from earlier landings.
  const scorch = g.createRadialGradient(512, 512, 30, 512, 512, 330);
  scorch.addColorStop(0, "rgba(10,8,6,0.85)");
  scorch.addColorStop(1, "rgba(10,8,6,0)");
  g.fillStyle = scorch;
  g.fillRect(0, 0, 1024, 1024);
  // The landing target: a circle and an X.
  g.strokeStyle = "rgba(235,235,230,0.92)";
  g.lineWidth = 22;
  g.beginPath(); g.arc(512, 512, 300, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 46;
  g.lineCap = "butt";
  g.beginPath(); g.moveTo(330, 330); g.lineTo(694, 694); g.moveTo(694, 330); g.lineTo(330, 694); g.stroke();
  // Yellow and black hazard stripes on the edges.
  for (let i = 0; i < 1024; i += 48) {
    g.fillStyle = (i / 48) % 2 ? "#d6b11a" : "#151515";
    g.fillRect(i, 0, 48, 18); g.fillRect(i, 1006, 48, 18);
    g.fillRect(0, i, 18, 48); g.fillRect(1006, i, 18, 48);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function cloudTexture(seed) {
  // A soft cumulus puff: overlapping radial blobs, with a flatter, darker base.
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  let r = seed * 9301 + 49297;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 70; i++) {
    const x = 128 + (rand() - 0.5) * 150, y = 120 + (rand() - 0.6) * 90, rad = 25 + rand() * 55;
    const shade = 255 - Math.max(0, y - 120) * 0.9;
    const grad = g.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, `rgba(${shade},${shade},${shade + 4},0.22)`);
    grad.addColorStop(1, `rgba(${shade},${shade},${shade + 4},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class World {
  constructor(renderer, scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.rotation.x = -Math.PI / 2; // simulator z-up -> three y-up
    scene.add(this.root);

    this.sky = new Sky();
    this.sky.scale.setScalar(45000);
    scene.add(this.sky);
    this.sun = new THREE.Vector3();
    this.sunLight = new THREE.DirectionalLight(0xffffff, 3.0);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const sc = this.sunLight.shadow.camera;
    sc.left = sc.bottom = -90; sc.right = sc.top = 90; sc.near = 10; sc.far = 1200;
    this.sunLight.shadow.bias = -0.0005;
    scene.add(this.sunLight, this.sunLight.target);
    this.hemi = new THREE.HemisphereLight(0xbfd8ff, 0x1a2a3a, 0.9);
    scene.add(this.hemi);
    // Lightning: a soft brightening of sky and sea, and a jagged bolt far away (bright enough to bloom).
    this.flashLevel = 0;
    this.bolt = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: new THREE.Color(7, 7.5, 9), transparent: true, opacity: 0, depthWrite: false, fog: false })
    );
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;
    scene.add(this.bolt);

    const pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem = pmrem;
    this.envScene = new THREE.Scene();
    this.envSky = new Sky();
    this.envSky.scale.setScalar(1000);
    this.envScene.add(this.envSky);

    // A radial grid in the XY plane (Water's mirror normal is local +Z): dense near the ship, sparse
    // towards the horizon. Rotated flat below.
    const positions = [];
    const rings = 220, spokes = 256;
    for (let r = 0; r <= rings; r++) {
      const radius = r === 0 ? 0 : Math.pow(r / rings, 2.6) * 30000;
      for (let s = 0; s < spokes; s++) {
        const a = (s / spokes) * Math.PI * 2;
        positions.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      }
    }
    const index = [];
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < spokes; s++) {
        const a = r * spokes + s, b = r * spokes + ((s + 1) % spokes), c = (r + 1) * spokes + s, d = (r + 1) * spokes + ((s + 1) % spokes);
        index.push(a, c, b, b, c, d); // counter-clockwise seen from +Z
      }
    }
    const ocean = new THREE.BufferGeometry();
    ocean.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    ocean.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(positions.length).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
    ocean.setIndex(index);
    const normals = new THREE.TextureLoader().load(WATER_NORMALS, (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
    this.ocean = new Water(ocean, {
      textureWidth: 1024,
      textureHeight: 1024,
      waterNormals: normals,
      sunDirection: new THREE.Vector3(0.7, 0.7, 0),
      sunColor: 0xffffff,
      waterColor: 0x0b2a36,
      distortionScale: 3.7,
      fog: true,
    });
    this.ocean.rotation.x = -Math.PI / 2;
    this.ocean.frustumCulled = false;
    this.ocean.receiveShadow = true;
    extendWater(this.ocean.material);
    this.oceanUniforms = this.ocean.material.uniforms;
    scene.add(this.ocean);

    this.clouds = this.buildClouds();
    scene.add(this.clouds);
    this.ship = this.buildShip();
    this.root.add(this.ship);

    this.rain = this.buildRain();
    scene.add(this.rain);
    this.streaks = this.buildStreaks();
    scene.add(this.streaks);
    this.weather = { rain: 0, storm: 0 };
    this.lightningTimer = 3;
  }

  buildShip() {
    const ship = new THREE.Group();
    const steel = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.85, metalness: 0.4 });
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.9, metalness: 0.3 });
    this.deckMat = new THREE.MeshStandardMaterial({ map: deckTexture(), roughness: 0.92, metalness: 0.25 });
    this.deck = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.6), [steel, steel, steel, steel, this.deckMat, steel]);
    this.deck.position.z = -0.3;
    this.deck.receiveShadow = true;
    this.hull = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), hullMat);
    this.hull.receiveShadow = this.hull.castShadow = true;
    ship.add(this.deck, this.hull);
    // Foam where the hull meets the water.
    const fc = document.createElement("canvas");
    fc.width = fc.height = 256;
    const fg = fc.getContext("2d");
    for (let i = 0; i < 2500; i++) {
      // Speckled foam, densest against the hull and thinning outwards.
      const a = Math.random() * Math.PI * 2, r = 0.62 + Math.pow(Math.random(), 2.2) * 0.38;
      fg.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.35 * (1 - (r - 0.62) / 0.38)})`;
      fg.beginPath();
      fg.arc(128 + Math.cos(a) * r * 128, 128 + Math.sin(a) * r * 128, 1 + Math.random() * 3, 0, Math.PI * 2);
      fg.fill();
    }
    const foamTex = new THREE.CanvasTexture(fc);
    this.foam = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: foamTex, color: 0xdde6ea, transparent: true, opacity: 0.6, depthWrite: false })
    );
    ship.add(this.foam);
    // Blast walls along the long sides, a stern superstructure and thrusters.
    this.walls = [];
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 3.5), steel);
      wall.castShadow = wall.receiveShadow = true;
      wall.userData.side = side;
      this.walls.push(wall);
      ship.add(wall);
    }
    this.stern = new THREE.Group();
    const yellow = new THREE.MeshStandardMaterial({ color: 0xcfa31c, roughness: 0.7 });
    for (let i = 0; i < 5; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 3), i % 2 ? steel : yellow);
      box.position.set(0, (i - 2) * 7, 1.5);
      box.castShadow = true;
      this.stern.add(box);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 14, 8), steel);
    mast.rotation.x = Math.PI / 2;
    mast.position.set(0, 0, 7);
    this.stern.add(mast);
    this.beacon = new THREE.PointLight(0xff3020, 0, 60, 2);
    this.beacon.position.set(0, 0, 14.5);
    this.stern.add(this.beacon);
    ship.add(this.stern);
    this.resizeShip(26);
    return ship;
  }

  resizeShip(halfWidth) {
    this.halfWidth = halfWidth;
    const halfLength = halfWidth * 1.75;
    this.deck.scale.set(halfLength * 2, halfWidth * 2, 1);
    this.hull.scale.set(halfLength * 2 + 4, halfWidth * 2 + 2, 7);
    this.hull.position.z = -4.1;
    for (const wall of this.walls) {
      wall.scale.set(halfLength * 1.3, 1, 1);
      wall.position.set(-halfLength * 0.1, wall.userData.side * (halfWidth + 0.4), 1.75);
    }
    this.stern.position.set(-halfLength - 4, 0, 0);
    this.foam.scale.set((halfLength + 4) * 2 / 0.62, (halfWidth + 3) * 2 / 0.62, 1);
    this.deckMat.map.repeat.set(1, 1);
  }

  buildClouds() {
    const group = new THREE.Group();
    const textures = [1, 2, 3, 4].map(cloudTexture);
    let r = 7;
    const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 70; k++) {
      // Clusters scattered around the ship, some right on the booster's path.
      const a = rand() * Math.PI * 2, d = k < 6 ? rand() * 900 : 600 + rand() * 14000;
      const cx = Math.cos(a) * d, cz = Math.sin(a) * d;
      const puffs = 5 + Math.floor(rand() * 7);
      for (let i = 0; i < puffs; i++) {
        const mat = new THREE.SpriteMaterial({ map: textures[Math.floor(rand() * 4)], transparent: true, depthWrite: false, opacity: 0.9, fog: true });
        mat.rotation = (rand() - 0.5) * 0.3;
        const sprite = new THREE.Sprite(mat);
        const size = 260 + rand() * 520;
        sprite.scale.set(size * 1.6, size, 1);
        sprite.userData.offset = new THREE.Vector3(cx + (rand() - 0.5) * 700, (rand() - 0.3) * 160, cz + (rand() - 0.5) * 700);
        sprite.userData.rank = rand();
        group.add(sprite);
      }
    }
    return group;
  }

  buildRain() {
    const n = 9000;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 6), 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xaab8c8, transparent: true, opacity: 0.35, depthWrite: false });
    const rain = new THREE.LineSegments(geo, mat);
    rain.frustumCulled = false;
    rain.userData.drops = Array.from({ length: n }, () => new THREE.Vector3((Math.random() - 0.5) * 240, Math.random() * 160, (Math.random() - 0.5) * 240));
    return rain;
  }

  buildStreaks() {
    const n = 500;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 6), 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, depthWrite: false });
    const s = new THREE.LineSegments(geo, mat);
    s.frustumCulled = false;
    s.userData.items = Array.from({ length: n }, () => new THREE.Vector3((Math.random() - 0.5) * 600, Math.random() * 400, (Math.random() - 0.5) * 600));
    return s;
  }

  // Set the look of the world from a scenario's parameters.
  configure(params, timeOfDay = 0.5) {
    const storm = params.storm ?? 0;
    const rain = Math.max(params.rain ?? 0, storm);
    this.weather = { rain, storm, waveHeight: (params.wave_height ?? 0) * (1 + storm), swell: (params.swell_height ?? 0) * (1 + 0.5 * storm) };
    const isMars = (params.gravity ?? 9.81) < 5;
    this.isMars = isMars;

    // Sun position and sky.
    // Low, warm sun behind the tracking camera, lighting the booster from the side.
    const elevation = 6 + 40 * Math.sin(Math.PI * timeOfDay);
    const azimuth = 285;
    const phi = THREE.MathUtils.degToRad(90 - elevation), theta = THREE.MathUtils.degToRad(azimuth);
    this.sun.setFromSphericalCoords(1, phi, theta);
    for (const sky of [this.sky, this.envSky]) {
      const u = sky.material.uniforms;
      u.sunPosition.value.copy(this.sun);
      u.turbidity.value = isMars ? 12 : 2 + 14 * storm;
      u.rayleigh.value = isMars ? 0.6 : 1.2 + storm * 1.5;
      u.mieCoefficient.value = 0.005 + 0.03 * storm;
      u.mieDirectionalG.value = 0.85;
    }
    this.envMap?.dispose();
    this.envMap = this.pmrem.fromScene(this.envScene).texture;
    this.scene.environment = this.envMap;

    const dim = 1 - 0.75 * storm;
    this.sunLight.intensity = 3.2 * dim;
    this.sunLight.color.set(isMars ? 0xffd2a8 : 0xfff2e0);
    this.hemi.intensity = 0.5 + 0.6 * dim;
    this.hemiBase = this.hemi.intensity;
    this.hemi.color.set(isMars ? 0xe8b48c : 0xbfd8ff);
    this.sunLight.position.copy(this.sun).multiplyScalar(600);

    const fog = isMars ? new THREE.Color(0.78, 0.55, 0.38) : new THREE.Color(0.68, 0.76, 0.84).lerp(new THREE.Color(0.28, 0.31, 0.35), storm);
    this.scene.fog = new THREE.FogExp2(fog, 0.00006 + 0.0006 * storm + 0.0002 * rain);
    const u = this.oceanUniforms;
    u.sunDirection.value.copy(this.sun);
    u.sunColor.value.set(isMars ? 0xffd2a8 : 0xfff0d8).multiplyScalar(dim);
    u.waterColor.value.set(isMars ? 0x5a3420 : 0x0e3b4d).lerp(new THREE.Color(0x1c2a2e), storm * 0.7);
    u.uHaze.value.copy(fog);
    // Rougher, choppier small-scale water in wind and storms.
    const wind = (params.wind_speed ?? 0) + 8 * storm;
    u.distortionScale.value = isMars ? 0.5 : 2.5 + 0.35 * wind;
    u.size.value = isMars ? 0.5 : 1.2 + 0.08 * wind;
    u.uFoam.value = isMars ? 0 : Math.min(Math.max(wind - 6, 0) * 0.05 + 0.6 * storm, 1); // whitecaps start near 6 m/s wind

    this.setWaves(params);

    // Clouds: scattered fair-weather cumulus, a low grey overcast in a storm, a thin dusty haze on Mars.
    const coverage = isMars ? 0.12 : 0.35 + 0.65 * storm;
    const base = isMars ? 3200 : 1500 - 900 * storm;
    const tint = isMars ? new THREE.Color(0xe0b090) : new THREE.Color(0xffffff).lerp(new THREE.Color(0x60656c), storm);
    for (const sprite of this.clouds.children) {
      sprite.visible = sprite.userData.rank < coverage;
      sprite.position.copy(sprite.userData.offset).setY(base + sprite.userData.offset.y * (1 + storm));
      sprite.material.color.copy(tint).multiplyScalar(isMars ? 1.6 : 2.6 - 1.6 * storm); // unlit sprites need HDR white
      sprite.material.opacity = isMars ? 0.35 : 0.85;
    }

    this.rain.visible = rain > 0.05 && !isMars;
    this.rain.material.opacity = 0.15 + 0.35 * rain;
    this.resizeShip(params.deck_half_width ?? 26);
    this.beacon.intensity = 40;
  }

  // A jagged bolt from the cloud base to the sea at `ground`, with a few short branches.
  strike(ground) {
    const top = 900 + Math.random() * 500;
    const pts = [];
    let p = new THREE.Vector3(ground.x + (Math.random() - 0.5) * 300, top, ground.z + (Math.random() - 0.5) * 300);
    const steps = 26;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const next = new THREE.Vector3(
        THREE.MathUtils.lerp(p.x, ground.x, 1 / (steps - i + 1)) + (Math.random() - 0.5) * 90,
        top * (1 - t),
        THREE.MathUtils.lerp(p.z, ground.z, 1 / (steps - i + 1)) + (Math.random() - 0.5) * 90
      );
      pts.push(p.x, p.y, p.z, next.x, next.y, next.z);
      if (Math.random() < 0.18 && i < steps - 4) {
        // A branch: a few short segments heading off sideways.
        let b = next.clone();
        const dir = new THREE.Vector3(Math.random() - 0.5, -0.8, Math.random() - 0.5).normalize();
        for (let k = 0; k < 4; k++) {
          const nb = b.clone().addScaledVector(dir, 40 + Math.random() * 40).add(new THREE.Vector3((Math.random() - 0.5) * 30, 0, (Math.random() - 0.5) * 30));
          pts.push(b.x, b.y, b.z, nb.x, nb.y, nb.z);
          b = nb;
        }
      }
      p = next;
    }
    this.bolt.geometry.dispose();
    this.bolt.geometry = new THREE.BufferGeometry();
    this.bolt.geometry.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    this.flashLevel = 1;
    this.restrike = 0.08 + Math.random() * 0.12;
  }

  // The four wave trains of rocket/physics.py `wave_trains`, plus two short decorative ones.
  setWaves(params) {
    const u = this.oceanUniforms;
    const storm = params.storm ?? 0;
    const waveH = this.isMars ? 0 : (params.wave_height ?? 0) * (1 + storm);
    const swellH = this.isMars ? 0 : (params.swell_height ?? 0) * (1 + 0.5 * storm);
    const T = params.wave_period ?? 8;
    const dir = THREE.MathUtils.degToRad(params.wave_direction ?? 0);
    const trains = [
      [0.35 * waveH, T, 0], [0.2 * waveH, 0.77 * T, 0.4], [0.15 * waveH, 1.25 * T, -0.5], [0.4 * swellH, params.swell_period ?? 14, 0.6],
      [this.isMars ? 0 : 0.06 + 0.05 * waveH, 2.3, 1.1], [this.isMars ? 0 : 0.04 + 0.03 * waveH, 1.6, -1.3],
    ];
    trains.forEach(([amp, period, offset], i) => {
      const omega = (2 * Math.PI) / period;
      u.uWaves.value[i].set(Math.cos(dir + offset), Math.sin(dir + offset), amp, (omega * omega) / 9.81);
      u.uOmega.value[i] = omega;
    });
    u.uAmp.value = Math.max(waveH / 2, 0.15);
  }

  // Height of the rendered sea at simulator (x, y): the same sum the ocean shader evaluates.
  waterLevel(x, y) {
    const u = this.oceanUniforms;
    const t = u.uSimTime.value;
    let h = 0;
    for (let i = 0; i < 6; i++) {
      const w = u.uWaves.value[i];
      h += w.z * Math.cos(w.w * (w.x * x + w.y * y) - u.uOmega.value[i] * t + u.uPhase.value[i]);
    }
    return h;
  }

  // Points around the hull at the still waterline (3 m below the deck), in three's world frame.
  hullWaterline() {
    const hw = this.halfWidth ?? 26, hl = hw * 1.75;
    const local = [];
    for (const f of [-0.6, 0, 0.6]) local.push([hl + 1, f * hw], [-hl - 1, f * hw]); // bow and stern
    for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) local.push([f * hl, hw + 1], [f * hl, -hw - 1]); // both sides
    return local.map(([x, y]) => this.ship.localToWorld(new THREE.Vector3(x, y, -3)));
  }

  setPhases(phases) {
    for (let i = 0; i < 4; i++) this.oceanUniforms.uPhase.value[i] = phases[i];
  }

  // seaTime: the simulator's clock, so the rendered waves are the simulated ones.
  update(dt, time, frame, cameraPos, seaTime = time) {
    this.oceanUniforms.uSimTime.value = seaTime;
    this.oceanUniforms.time.value = time * 0.6; // the ripples' normal maps drift in real time
    if (frame && frame.phase0 !== undefined && !Number.isNaN(frame.phase0)) this.setPhases([frame.phase0, frame.phase1, frame.phase2, frame.phase3]);
    if (frame) {
      // frame: deck_x, deck_y, deck_z, roll, pitch (simulator frame)
      this.ship.position.set(frame.deck_x, frame.deck_y, frame.deck_z);
      this.ship.rotation.set(frame.deck_roll, frame.deck_pitch, 0, "YXZ");
      this.foam.position.z = -frame.deck_z + 0.15;
      this.foam.material.opacity = 0.5 + 0.15 * Math.sin(time * 1.3);
      this.wind = new THREE.Vector3(frame.wind_x, frame.wind_z, -frame.wind_y);
    }
    // Shadows follow the ship.
    const shipW = new THREE.Vector3();
    this.ship.getWorldPosition(shipW);
    this.sunLight.target.position.copy(shipW);
    this.sunLight.position.copy(shipW).addScaledVector(this.sun, 600);
    this.beacon.intensity = Math.sin(time * 4) > 0.6 ? 60 : 0;

    const wind = this.wind ?? new THREE.Vector3();
    if (this.rain.visible) {
      const pos = this.rain.geometry.attributes.position.array;
      const fall = new THREE.Vector3(wind.x, -28, wind.z);
      const streak = fall.clone().multiplyScalar(0.035);
      this.rain.userData.drops.forEach((d, i) => {
        d.addScaledVector(fall, dt);
        if (d.y < -2) { d.y += 160; d.x = (Math.random() - 0.5) * 240; d.z = (Math.random() - 0.5) * 240; }
        const x = d.x + cameraPos.x, y = d.y + cameraPos.y - 60, z = d.z + cameraPos.z;
        pos.set([x, y, z, x - streak.x, y - streak.y, z - streak.z], i * 6);
      });
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    {
      const pos = this.streaks.geometry.attributes.position.array;
      const speed = wind.length();
      this.streaks.material.opacity = Math.min(0.02 + speed * 0.006, 0.18) * (this.isMars ? 2 : 1);
      const step = wind.clone().multiplyScalar(dt);
      const tail = wind.clone().multiplyScalar(0.25);
      this.streaks.userData.items.forEach((p, i) => {
        p.add(step);
        if (Math.abs(p.x) > 300 || Math.abs(p.z) > 300) { p.set((Math.random() - 0.5) * 600, Math.random() * 400, (Math.random() - 0.5) * 600); }
        const x = p.x + cameraPos.x, y = p.y + cameraPos.y - 200, z = p.z + cameraPos.z;
        pos.set([x, y, z, x - tail.x, y - tail.y, z - tail.z], i * 6);
      });
      this.streaks.geometry.attributes.position.needsUpdate = true;
    }
    // Lightning in storms: a stroke and a quick re-strike, each a short pulse of light.
    this.flashLevel *= Math.exp(-dt * 9);
    if (this.restrike !== undefined) {
      this.restrike -= dt;
      if (this.restrike <= 0) { this.flashLevel = Math.max(this.flashLevel, 0.7); this.restrike = undefined; }
    }
    this.hemi.intensity = (this.hemiBase ?? this.hemi.intensity) + 1.6 * this.flashLevel;
    this.bolt.material.opacity = this.flashLevel;
    this.bolt.visible = this.flashLevel > 0.03;
    if (this.weather.storm > 0.5) {
      this.lightningTimer -= dt;
      if (this.lightningTimer < 0) {
        this.lightningTimer = 3 + (Math.random() * 8) / this.weather.storm;
        const angle = Math.random() * Math.PI * 2, distance = 2500 + Math.random() * 4000;
        this.strike(new THREE.Vector3(cameraPos.x + Math.cos(angle) * distance, 0, cameraPos.z + Math.sin(angle) * distance));
        this.onLightning?.(distance);
      }
    }
  }
}

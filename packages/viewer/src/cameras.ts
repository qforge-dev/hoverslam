// The cameras, on the number keys: Drone (follows the vehicle at the angle and distance you leave it), Free
// (fly anywhere like a game), two cameras at the landing site that turn to follow the vehicle like a camera
// operator (one close, one far), and a bird's-eye view from above. The supercut swaps the drone for its swarm
// shot (a long lens on the water framing every attempt); a fixed pose can be set from the console. None of them
// ever resets by itself.

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Keyboard } from "./input";
import type { CameraHelp } from "./ui/camera-help";

export type CameraMode = "drone" | "free" | "site" | "far" | "bird" | "fixed";

/** The views behind the number keys 1, 2, 3..., in order. */
export const CAMERA_KEYS: readonly CameraMode[] = ["drone", "free", "site", "far", "bird"];

/** A camera standing at the landing site: its name, and where it stands relative to the site's anchor. */
export interface SiteCamera {
  readonly label: string;
  /** Three's frame (y up), metres from the site's anchor; it moves with the site. */
  readonly offset: THREE.Vector3Tuple;
  /** About how many metres of scene it keeps in frame around the vehicle, zooming as it comes and goes. */
  readonly frame: number;
  /** How far above the vehicle's origin it aims, in metres (0 when left out). */
  readonly aimUp?: number;
  /** A fixed lens, in degrees of field of view, instead of keeping `frame` metres in view. */
  readonly fov?: number;
}

/** A shot the supercut's recording cuts to for a while, timed in seconds from the best model's landing. */
export interface RecordingShot {
  readonly camera: SiteCamera;
  /** Seconds from the landing (negative: before it). */
  readonly from: number;
  readonly to: number;
}

/** The two site cameras: one close to the landing spot, one far off with a long lens. */
export interface SiteCameras {
  readonly site: SiteCamera;
  readonly far: SiteCamera;
  /**
   * Where the auto-cut's aerial shot looks from (radians round the site, from three's x towards z), swinging only a
   * little either side, e.g. to keep a tower from standing between it and the vehicle. Standard when left out.
   */
  readonly aerialBearing?: number;
}

export const DEFAULT_SITE_CAMERAS: SiteCameras = {
  site: { label: "Site", offset: [40, 9, -22], frame: 150 },
  far: { label: "Far", offset: [-320, 4, 260], frame: 120 },
};

/** What the cameras look at, in three's frame. */
export interface CameraSubject {
  vehicle(out: THREE.Vector3): THREE.Vector3;
  /** Every other vehicle on screen, for the swarm shot. */
  swarm(): THREE.Vector3[];
  /** The landing site's anchor point. */
  site(out: THREE.Vector3): THREE.Vector3;
  /** The lowest the follow camera may go. */
  floor(): number;
  /** Camera shake from explosions, metres. */
  shake(): number;
}

/**
 * The auto-cut's shots: the swarm, a chase of the vehicle, a wide long-lens shot from the water that keeps the
 * vehicle and the site in frame together, an aerial shot from high and far off (a helicopter's view, drifting
 * slowly around the site), the bird's-eye view, and the camera on the deck.
 */
type Shot = "swarm" | "chase" | "wide" | "aerial" | "bird" | "deck" | "spot";

// The default follow shot: 110 m to the side and slightly below the booster, so it stands against the sky.
const DEFAULT_OFFSET = new THREE.Spherical(110, THREE.MathUtils.degToRad(97), Math.PI / 4);
// The default swarm shot: low on the water, about 480 m off the site's quarter.
const SWARM_DEFAULT = { theta: Math.atan2(-380, 300), distance: 484, height: 22, zoom: 1 };

/**
 * How much one wheel event zooms: in proportion to how far it scrolls, so a trackpad's many small events zoom as
 * smoothly as a mouse wheel's few notches (one notch is about 14%).
 */
function wheelZoom(e: WheelEvent): number {
  const pixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
  return Math.exp(THREE.MathUtils.clamp(pixels, -150, 150) * 0.0013);
}

/** Eases a value towards its goal over about a tenth of a second, whatever the frame rate. */
const ease = (value: number, goal: number, dt: number): number => value + (goal - value) * (1 - Math.exp(-dt * 12));

export class CameraDirector {
  mode: CameraMode = "drone";
  /** The supercut's swarm shot replaces the follow camera. */
  private swarmShot = false;
  private readonly controls: OrbitControls;
  private readonly orbitOffset = new THREE.Vector3().setFromSpherical(DEFAULT_OFFSET);
  private readonly orbitLast = new THREE.Vector3();
  private lastUserMove = 0;
  private readonly fly = { yaw: 0, pitch: 0, velocity: new THREE.Vector3(), speed: 60, drag: null as { x: number; y: number } | null };
  private readonly swarm = { ...SWARM_DEFAULT, drag: null as { x: number; y: number } | null };
  /** The swarm shot's zoom as scrolled to; swarm.zoom eases towards it. */
  private swarmZoom = SWARM_DEFAULT.zoom;
  private readonly swarmTarget = new THREE.Vector3();
  private swarmSpread = 200;
  private readonly tmp = new THREE.Vector3();
  private readonly buttons: HTMLElement[];
  // The site and bird cameras: where they aim (lagging the vehicle like an operator), and the zoom you set.
  private readonly aim = new THREE.Vector3();
  private readonly birdSpot = new THREE.Vector3();
  private readonly zoom: Record<"site" | "far" | "bird", number> = { site: 1, far: 1, bird: 1 };
  /** The zoom as scrolled to; zoom eases towards it so the view never jumps. */
  private readonly zoomGoal: Record<"site" | "far" | "bird", number> = { site: 1, far: 1, bird: 1 };
  /** Auto-cut: the camera cuts between views by itself, like a broadcast; null when off. */
  private auto: {
    shot: Shot;
    since: number;
    /** Where the auto-cut is in the vehicle's story. */
    phase: "falling" | "final" | "landed";
    landedAt: number;
    still: number;
    turn: number;
    /** The user's own settings, given back when the auto-cut ends. */
    saved: { swarmShot: boolean; orbit: THREE.Vector3 };
  } | null = null;
  private readonly lastVehicle = new THREE.Vector3();
  /** The slow push-in the auto-cut gives its held shots. */
  private push = 1;
  /** The mission's own shot the recording holds, and the auto-cut's shot before it. */
  private spot: SiteCamera | null = null;
  private beforeSpot: Shot = "wide";
  /** The aerial shot's bearing around the site, drifting. */
  private aerialBearing = 0;

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly canvas: HTMLCanvasElement,
    private readonly keys: Keyboard,
    private readonly subject: CameraSubject,
    private readonly help: CameraHelp,
    private readonly siteCameras: SiteCameras = DEFAULT_SITE_CAMERAS,
  ) {
    const controls = new OrbitControls(camera, canvas);
    controls.enabled = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false; // the follow camera always orbits the vehicle and travels with it
    controls.rotateSpeed = 0.45;
    controls.zoomSpeed = 0.7;
    controls.minDistance = 25;
    controls.maxDistance = 1500;
    // Side-on angles only: from a little above the vehicle to a little below it, never straight down or up.
    controls.minPolarAngle = THREE.MathUtils.degToRad(68);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(104);
    controls.addEventListener("start", () => { this.lastUserMove = performance.now(); });
    controls.addEventListener("end", () => { this.lastUserMove = performance.now(); });
    this.controls = controls;
    this.buttons = Array.from(document.querySelectorAll<HTMLElement>("[data-cam]"));
    for (const b of this.buttons) {
      b.onclick = () => this.set((b.dataset.cam as CameraMode) ?? "drone");
      // The number key that picks this view, on the button itself.
      const key = CAMERA_KEYS.indexOf(b.dataset.cam as CameraMode) + 1;
      if (key > 0 && !b.querySelector(".key")) b.insertAdjacentHTML("afterbegin", `<span class="key">${key}</span>`);
    }
    this.wireFly();
    this.wireSwarm();
    this.wireSite();
  }

  /**
   * Cut between the views by itself (while recording a video), like a broadcast director following the vehicle's
   * story in wide shots, so the other attempts stay in the background: the swarm falling, one chase into the
   * landing burn, then a wide long lens on the vehicle and the site together through the touchdown (never cut
   * away from), a bird's-eye reveal, and slow wide shots of the vehicle standing there.
   */
  setAutoCut(on: boolean): void {
    if (on) {
      this.auto = {
        shot: "swarm",
        since: performance.now(),
        phase: "falling",
        landedAt: 0,
        still: 0,
        turn: 0,
        saved: { swarmShot: this.swarmShot, orbit: this.orbitOffset.clone() },
      };
      this.subject.vehicle(this.lastVehicle);
      this.cut("swarm");
    } else if (this.auto) {
      const { saved } = this.auto;
      this.auto = null;
      this.push = 1;
      this.swarmShot = saved.swarmShot;
      this.orbitOffset.copy(saved.orbit);
      this.set(this.mode === "free" ? "free" : "drone", true);
    }
  }

  private cut(shot: Shot): void {
    const auto = this.auto;
    if (!auto) return;
    auto.shot = shot;
    auto.since = performance.now();
    auto.turn += 1;
    if (shot === "swarm" || shot === "chase") {
      this.swarmShot = shot === "swarm";
      if (shot === "chase") {
        // In flight, a little below the vehicle at a distance, so it stands against the sky with its plume; once
        // it stands on the deck, a drone circling it from a little above. Orbiting slowly from the first frame.
        const landed = auto.phase === "landed";
        this.orbitOffset.setFromSpherical(
          new THREE.Spherical(landed ? 120 : 160, THREE.MathUtils.degToRad(landed ? 78 : 97), Math.PI / 4 + auto.turn * 1.9),
        );
        this.lastUserMove = 0;
      }
      this.set("drone", true);
    } else {
      if (shot === "aerial") {
        const fixed = this.siteCameras.aerialBearing;
        this.aerialBearing = fixed === undefined ? Math.atan2(260, -320) + (auto.turn % 2 ? 0.9 : -0.6) : fixed + (auto.turn % 2 ? 0.15 : -0.15);
      }
      if (shot === "spot") this.aim.copy(this.spotAim());
      this.set(shot === "wide" ? "far" : shot === "aerial" ? "bird" : shot === "deck" ? "site" : shot === "spot" ? "fixed" : shot);
    }
  }

  /**
   * While recording: hold one of the mission's own shots (null gives the story back to the auto-cut, at the shot it
   * was on).
   */
  holdShot(spot: SiteCamera | null): void {
    const auto = this.auto;
    if (!auto || spot === this.spot) return;
    if (spot) {
      if (!this.spot) this.beforeSpot = auto.shot;
      this.spot = spot;
      this.cut("spot");
    } else {
      this.spot = null;
      this.cut(this.beforeSpot === "spot" ? "wide" : this.beforeSpot);
    }
  }

  private spotAim(): THREE.Vector3 {
    const aim = this.subject.vehicle(new THREE.Vector3());
    aim.y += this.spot?.aimUp ?? 0;
    return aim;
  }

  private updateAutoCut(dt: number): void {
    const auto = this.auto;
    if (!auto || auto.shot === "spot") return;
    const now = performance.now();
    const held = now - auto.since;
    const vehicle = this.subject.vehicle(this.tmp);
    const speed = dt > 0 ? vehicle.distanceTo(this.lastVehicle) / dt : 0;
    this.lastVehicle.copy(vehicle);
    const height = vehicle.y - this.subject.site(new THREE.Vector3()).y;
    // A slow push-in over each held shot.
    this.push = 1.1 - 0.18 * Math.min(held / 7000, 1);

    auto.still = speed < 0.8 && height < 120 ? auto.still + dt : 0;
    if (auto.phase !== "landed" && auto.still > 0.6) {
      auto.phase = "landed";
      auto.landedAt = now;
    }
    if (auto.phase === "falling") {
      // The swarm while everything is high, one chase into the landing burn, the wide shot from the water as it
      // comes down, then the aerial for the final approach.
      if (height < 260) {
        auto.phase = "final";
        return this.cut("aerial");
      }
      if (auto.shot === "swarm" && ((height < 1150 && held > 2500) || held > 6000)) return this.cut("chase");
      if (auto.shot === "chase" && held > 3800 && height < 700) this.cut("wide");
      return;
    }
    if (auto.phase === "final") {
      // Held through the touchdown; a vehicle that never lands lets the story move on after a while.
      if (held > 14000) auto.phase = "landed";
      return;
    }
    // Landed: let it sink in, then the deck camera and a drone on it standing there, between slow wide shots.
    if (auto.landedAt && now - auto.landedAt < 3500) return;
    const next: Shot[] = ["deck", "chase", "wide", "aerial", "bird"];
    if (auto.shot === "aerial" && auto.turn <= 5) return this.cut("deck");
    if (held > (auto.shot === "deck" || auto.shot === "chase" ? 4500 : 5500)) {
      const at = next.indexOf(auto.shot);
      this.cut(next[(at + 1) % next.length] ?? "wide");
    }
  }

  /** The label a view goes by, for the help card and the buttons. */
  label(mode: CameraMode): string {
    if (mode === "site" || mode === "far") return this.siteCameras[mode].label;
    return { drone: "Drone", free: "Free", bird: "Bird's-eye", fixed: "Fixed" }[mode];
  }

  /** Whether the supercut's swarm shot is the drone camera. */
  setSwarmShot(on: boolean): void {
    this.swarmShot = on;
    this.set(this.mode, true);
  }

  set(mode: CameraMode, replace = false): void {
    const wasFollowing = !replace && this.mode === "drone";
    this.mode = mode;
    const following = mode === "drone" && !this.swarmShot;
    this.controls.enabled = following;
    if (mode === "free") this.enterFly();
    if (mode === "site" || mode === "far" || mode === "bird") {
      // Start aimed at the vehicle, not swinging over from wherever the last view looked.
      this.subject.vehicle(this.aim);
      this.birdSpot.copy(this.aim);
    }
    const kind = mode === "drone" && this.swarmShot ? "swarm" : mode === "fixed" ? "drone" : mode;
    this.help.show(kind, this.label(mode), CAMERA_KEYS.map((m) => this.label(m)));
    if (following && (!wasFollowing || replace)) {
      // Pick up exactly where the follow camera was last left, relative to the vehicle.
      const target = this.subject.vehicle(new THREE.Vector3());
      this.orbitLast.copy(target);
      this.controls.target.copy(target);
      this.camera.position.copy(target).add(this.orbitOffset);
      this.controls.update();
    }
    for (const b of this.buttons) b.classList.toggle("on", b.dataset.cam === mode);
  }

  /** A fixed camera pose, for screenshots from the console. */
  pose(position: THREE.Vector3Tuple, target: THREE.Vector3Tuple, fov = 50): void {
    this.mode = "fixed";
    this.camera.position.set(...position);
    this.camera.lookAt(new THREE.Vector3(...target));
    this.camera.fov = fov;
  }

  /** The camera's heading in simulator degrees (counter-clockwise from x, with three's z = -y). */
  headingDegrees(): number | null {
    const look = this.camera.getWorldDirection(this.tmp);
    if (Math.hypot(look.x, look.z) <= 0.05) return null;
    return THREE.MathUtils.radToDeg(Math.atan2(-look.z, look.x));
  }

  distanceToVehicle(): number {
    return this.camera.position.distanceTo(this.subject.vehicle(this.tmp));
  }

  // ---------------------------------------------------------------- free camera: fly anywhere like in a game

  private enterFly(): void {
    const e = new THREE.Euler().setFromQuaternion(this.camera.quaternion, "YXZ");
    this.fly.yaw = e.y;
    this.fly.pitch = e.x;
    this.fly.velocity.set(0, 0, 0);
  }

  faceVehicle(): void {
    const d = this.subject.vehicle(new THREE.Vector3()).sub(this.camera.position).normalize();
    this.fly.yaw = Math.atan2(-d.x, -d.z);
    this.fly.pitch = Math.asin(THREE.MathUtils.clamp(d.y, -1, 1));
  }

  private wireFly(): void {
    const canvas = this.canvas;
    canvas.addEventListener("pointerdown", (e) => {
      if (this.mode !== "free" || e.button !== 0) return;
      this.fly.drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", (e) => {
      const drag = this.fly.drag;
      if (!drag) return;
      this.fly.yaw -= (e.clientX - drag.x) * 0.0028;
      this.fly.pitch = THREE.MathUtils.clamp(this.fly.pitch - (e.clientY - drag.y) * 0.0028, -1.5, 1.5);
      this.fly.drag = { x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener("pointerup", () => {
      this.fly.drag = null;
      canvas.style.cursor = "";
    });
    canvas.addEventListener("wheel", (e) => {
      if (this.mode !== "free") return;
      e.preventDefault();
      this.fly.speed = THREE.MathUtils.clamp(this.fly.speed * (e.deltaY < 0 ? 1.25 : 0.8), 5, 1500);
      this.help.note(`Flying speed ${Math.round(this.fly.speed)} m/s`);
    }, { passive: false });
  }

  private updateFly(dt: number): void {
    const { camera, keys, fly } = this;
    camera.quaternion.setFromEuler(new THREE.Euler(fly.pitch, fly.yaw, 0, "YXZ"));
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const wish = new THREE.Vector3()
      .addScaledVector(forward, keys.pair("KeyW", "KeyS"))
      .addScaledVector(right, keys.pair("KeyD", "KeyA"))
      .addScaledVector(new THREE.Vector3(0, 1, 0), keys.pair("KeyE", "KeyQ"));
    if (wish.lengthSq() > 0) wish.normalize().multiplyScalar(fly.speed * (keys.shift() ? 4 : 1));
    fly.velocity.lerp(wish, 1 - Math.exp(-dt * 6)); // ease in and out
    camera.position.addScaledVector(fly.velocity, dt);
    if (camera.position.y < 2) camera.position.y = 2; // never under the sea
    camera.fov = 50;
  }

  // ---------------------------------------------------------------- swarm shot: on the water, framing every attempt

  private get swarmActive(): boolean {
    return this.swarmShot && this.mode === "drone";
  }

  private clampSwarm(): void {
    const s = this.swarm;
    s.distance = THREE.MathUtils.clamp(s.distance, 140, 1600);
    s.height = THREE.MathUtils.clamp(s.height, 4, 600);
    s.zoom = THREE.MathUtils.clamp(s.zoom, 0.45, 2.5);
  }

  private wireSwarm(): void {
    const canvas = this.canvas;
    canvas.addEventListener("pointerdown", (e) => {
      if (!this.swarmActive || e.button !== 0) return;
      this.swarm.drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", (e) => {
      const drag = this.swarm.drag;
      if (!drag) return;
      this.swarm.theta -= (e.clientX - drag.x) * 0.004;
      this.swarm.height *= Math.exp((e.clientY - drag.y) * 0.006);
      this.clampSwarm();
      this.swarm.drag = { x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener("pointerup", () => {
      if (!this.swarm.drag) return;
      this.swarm.drag = null;
      canvas.style.cursor = "";
    });
    canvas.addEventListener("wheel", (e) => {
      if (!this.swarmActive) return;
      e.preventDefault();
      this.swarmZoom = THREE.MathUtils.clamp(this.swarmZoom * wheelZoom(e), 0.45, 2.5);
    }, { passive: false });
    canvas.addEventListener("dblclick", () => {
      if (!this.swarmActive) return;
      Object.assign(this.swarm, SWARM_DEFAULT);
      this.swarmZoom = SWARM_DEFAULT.zoom;
      this.help.note("Camera back to the default shot");
    });
  }

  private updateSwarm(dt: number): void {
    const { camera, keys, swarm } = this;
    // A long-lens camera on the water beside the site, framing the whole swarm as it falls.
    const pts = [this.subject.vehicle(new THREE.Vector3()), ...this.subject.swarm()];
    const centroid = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const spread = Math.max(...pts.map((p) => p.distanceTo(centroid)), 40);
    this.swarmTarget.lerp(centroid, 1 - Math.exp(-dt * 3));
    this.swarmSpread += (spread - this.swarmSpread) * (1 - Math.exp(-dt * 2));
    // Where it stands is yours: drag or A/D/Q/E move it around the site, W/S closer or farther, scroll for
    // a tighter or wider frame. It stays put across attempts and restarts.
    swarm.theta += keys.pair("KeyA", "KeyD") * 0.6 * dt;
    swarm.height *= Math.exp(keys.pair("KeyE", "KeyQ") * 1.2 * dt);
    swarm.distance *= Math.exp(keys.pair("KeyS", "KeyW") * 1.0 * dt);
    this.clampSwarm();
    const site = this.subject.site(new THREE.Vector3());
    const pos = site.add(new THREE.Vector3(Math.sin(swarm.theta) * swarm.distance, swarm.height, Math.cos(swarm.theta) * swarm.distance));
    camera.position.copy(pos);
    camera.lookAt(this.swarmTarget);
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(((this.swarmSpread + 70) * swarm.zoom) / pos.distanceTo(this.swarmTarget))), 3, 70);
    const shake = this.subject.shake();
    if (shake > 0.01) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, 0));
  }

  // ---------------------------------------------------------------- site and bird's-eye cameras

  private wireSite(): void {
    this.canvas.addEventListener("wheel", (e) => {
      const mode = this.mode;
      if (mode !== "site" && mode !== "far" && mode !== "bird") return;
      e.preventDefault();
      this.zoomGoal[mode] = THREE.MathUtils.clamp(this.zoomGoal[mode] * wheelZoom(e), 0.25, 4);
    }, { passive: false });
  }

  /** A camera standing at the site, turning to follow the vehicle with an operator's lag and zooming with it. */
  private updateSite(dt: number, spot: SiteCamera, zoom: number): void {
    const { camera } = this;
    camera.position.copy(this.subject.site(this.tmp)).add(new THREE.Vector3(...spot.offset));
    // The auto-cut's wide shot keeps the vehicle and the site in frame together, aiming between them.
    const wide = this.auto?.shot === "wide";
    const vehicle = this.subject.vehicle(new THREE.Vector3());
    const site = this.subject.site(new THREE.Vector3());
    const target = wide ? vehicle.clone().lerp(site, 0.35) : vehicle;
    this.aim.lerp(target, 1 - Math.exp(-dt * 2.5));
    camera.lookAt(this.aim);
    const distance = Math.max(camera.position.distanceTo(this.aim), 1);
    const frame = (wide ? Math.max(vehicle.distanceTo(site) * 1.5 + 160, 280) : spot.frame) * zoom * this.push;
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(frame / 2 / distance)), 4, 70);
    this.addShake();
  }

  /**
   * Looking down on the site from above the vehicle, drifting a little towards it and coming down with it, so the
   * final approach and the touchdown fill the frame. A slight tilt keeps "up" on screen steady.
   */
  private updateBird(dt: number): void {
    if (this.auto?.shot === "aerial") return this.updateAerial(dt);
    const { camera } = this;
    const site = this.subject.site(new THREE.Vector3());
    const vehicle = this.subject.vehicle(this.tmp);
    const follow = new THREE.Vector3(site.x + 0.35 * (vehicle.x - site.x), site.y, site.z + 0.35 * (vehicle.z - site.z));
    this.aim.lerp(follow, 1 - Math.exp(-dt * 2));
    const height = Math.max(vehicle.y - site.y + 250, 420) * this.zoom.bird;
    const wanted = new THREE.Vector3(this.aim.x, site.y + height, this.aim.z + 0.12 * height);
    this.birdSpot.lerp(wanted, 1 - Math.exp(-dt * 1.5));
    camera.position.copy(this.birdSpot);
    camera.lookAt(this.aim);
    const spread = Math.hypot(vehicle.x - site.x, vehicle.z - site.z);
    const radius = (Math.max(spread, 70) + 60) * this.push * (this.auto ? 1.8 : 1);
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(radius / camera.position.distanceTo(this.aim))), 10, 75);
    this.addShake();
  }

  /** High and far off, looking down across the water at the site and the vehicle, drifting slowly around them. */
  private updateAerial(dt: number): void {
    const { camera } = this;
    const site = this.subject.site(new THREE.Vector3());
    const vehicle = this.subject.vehicle(new THREE.Vector3());
    this.aerialBearing += 0.025 * dt;
    const look = site.clone().lerp(vehicle, 0.4);
    this.aim.lerp(look, 1 - Math.exp(-dt * 2));
    camera.position.set(site.x + Math.cos(this.aerialBearing) * 760, site.y + 430, site.z + Math.sin(this.aerialBearing) * 760);
    camera.lookAt(this.aim);
    const radius = Math.max(vehicle.distanceTo(site) * 1.3, 240) * this.push;
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(radius / camera.position.distanceTo(this.aim))), 8, 60);
  }

  private addShake(): void {
    const shake = this.subject.shake();
    if (shake > 0.01) this.camera.position.add(new THREE.Vector3((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, 0));
  }

  // ---------------------------------------------------------------- drone: the follow camera

  private updateDrone(dt: number): void {
    const { camera, keys, controls } = this;
    // Rides along with the vehicle at the angle and distance you chose, so restarts and checkpoints never
    // move it; after a few seconds untouched it circles slowly on its own. The camera looks straight at the
    // vehicle; a lens shift (below) puts it in the upper-middle of the frame. Aiming at a point below it
    // instead would tie the aim to the zoom distance, and every scroll tick would jolt the view.
    const target = this.subject.vehicle(this.tmp);
    camera.position.add(target.clone().sub(this.orbitLast));
    this.orbitLast.copy(target);
    const turn = keys.pair("KeyA", "KeyD") * 1.1 * dt;
    const lift = keys.pair("KeyE", "KeyQ") * 0.7 * dt;
    const dolly = keys.pair("KeyS", "KeyW") * 1.3 * dt;
    if (turn || lift || dolly) {
      const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
      sph.theta += turn;
      sph.phi = THREE.MathUtils.clamp(sph.phi - lift, controls.minPolarAngle, controls.maxPolarAngle);
      sph.radius = THREE.MathUtils.clamp(sph.radius * Math.exp(dolly), controls.minDistance, controls.maxDistance);
      camera.position.copy(target).add(new THREE.Vector3().setFromSpherical(sph));
      this.lastUserMove = performance.now();
    }
    controls.target.copy(target);
    controls.autoRotate = performance.now() - this.lastUserMove > 6000;
    controls.autoRotateSpeed = 0.5;
    controls.update(dt);
    // Near the deck, stay above it so the landing is in view.
    const floor = this.subject.floor();
    if (camera.position.y < floor) camera.position.y = floor;
    this.orbitOffset.copy(camera.position).sub(target);
    camera.fov = 45;
  }

  /** One of the mission's own shots: from a spot at the site on the vehicle, drifting slowly round with a push-in. */
  private updateSpot(dt: number, spot: SiteCamera): void {
    const { camera } = this;
    const held = this.auto ? (performance.now() - this.auto.since) / 1000 : 0;
    const site = this.subject.site(new THREE.Vector3());
    const offset = new THREE.Vector3(...spot.offset).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.015 * held);
    camera.position.copy(site).add(offset);
    this.aim.lerp(this.spotAim(), 1 - Math.exp(-dt * 3));
    camera.lookAt(this.aim);
    const push = 1.05 - 0.15 * Math.min(held / 5, 1);
    const frame = spot.frame * push;
    camera.fov = spot.fov
      ? spot.fov * push
      : THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(frame / 2 / camera.position.distanceTo(this.aim))), 4, 70);
    this.addShake();
  }

  update(dt: number): void {
    this.updateAutoCut(dt);
    for (const k of ["site", "far", "bird"] as const) this.zoom[k] = ease(this.zoom[k], this.zoomGoal[k], dt);
    this.swarm.zoom = ease(this.swarm.zoom, this.swarmZoom, dt);
    if (this.auto?.shot === "spot" && this.spot) this.updateSpot(dt, this.spot);
    else if (this.mode === "drone" && this.swarmShot) this.updateSwarm(dt);
    else if (this.mode === "free") this.updateFly(dt);
    else if (this.mode === "drone") this.updateDrone(dt);
    else if (this.mode === "site" || this.mode === "far") this.updateSite(dt, this.siteCameras[this.mode], this.zoom[this.mode]);
    else if (this.mode === "bird") this.updateBird(dt);
    // "fixed": left where pose() put it.
    const camera = this.camera;
    // Lens shift for the follow shot only: the frame slides down by a fifth of its height, so the vehicle
    // (on the optical axis) sits above centre whatever the zoom.
    if (this.mode === "drone" && !this.swarmShot) camera.setViewOffset(camera.aspect, 1, 0, 0.19, camera.aspect, 1);
    else if (camera.view?.enabled) camera.clearViewOffset();
    camera.up.set(0, 1, 0);
    camera.updateProjectionMatrix();
  }
}

// The cameras: Drone (follows the vehicle at the angle and distance you leave it), Free (fly anywhere like
// a game), the supercut's swarm shot (a long lens on the water framing every attempt), and a fixed pose
// set from the console. None of them ever resets by itself.

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Keyboard } from "./input";
import type { CameraHelp } from "./ui/camera-help";

export type CameraMode = "drone" | "free" | "fixed";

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

// The default follow shot: 110 m to the side and slightly below the booster, so it stands against the sky.
const DEFAULT_OFFSET = new THREE.Spherical(110, THREE.MathUtils.degToRad(97), Math.PI / 4);
// The default swarm shot: low on the water, about 480 m off the site's quarter.
const SWARM_DEFAULT = { theta: Math.atan2(-380, 300), distance: 484, height: 22, zoom: 1 };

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
  private readonly swarmTarget = new THREE.Vector3();
  private swarmSpread = 200;
  private readonly tmp = new THREE.Vector3();
  private readonly buttons: HTMLElement[];

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly canvas: HTMLCanvasElement,
    private readonly keys: Keyboard,
    private readonly subject: CameraSubject,
    private readonly help: CameraHelp,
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
    for (const b of this.buttons) b.onclick = () => this.set((b.dataset.cam as CameraMode) ?? "drone");
    this.wireFly();
    this.wireSwarm();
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
    this.help.show(mode === "drone" && this.swarmShot ? "swarm" : mode === "free" ? "free" : "drone");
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
      this.swarm.zoom *= e.deltaY < 0 ? 0.9 : 1.1;
      this.clampSwarm();
    }, { passive: false });
    canvas.addEventListener("dblclick", () => {
      if (!this.swarmActive) return;
      Object.assign(this.swarm, SWARM_DEFAULT);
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

  update(dt: number): void {
    if (this.mode === "drone" && this.swarmShot) this.updateSwarm(dt);
    else if (this.mode === "free") this.updateFly(dt);
    else if (this.mode === "drone") this.updateDrone(dt);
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

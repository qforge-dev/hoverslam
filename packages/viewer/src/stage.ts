// The renderer, scene, camera and post-processing every mission's view is drawn with.

import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly composer: EffectComposer;
  readonly bloom: UnrealBloomPass;
  private readonly resizeListeners: (() => void)[] = [];
  private readonly prepareListeners: (() => void)[] = [];

  constructor(container: HTMLElement) {
    // No multisampling on the canvas: the scene is drawn into the composer's own targets, and all that reaches
    // the canvas is the finished image on one full-screen quad, so 4x samples there only cost memory and time.
    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.42;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // Redrawn once a frame in render(): the water's mirror draws the scene a second time with the same sun.
    renderer.shadowMap.autoUpdate = false;
    container.appendChild(renderer.domElement);
    this.renderer = renderer;

    // Transforms are worked out once a frame in render(), not again by every pass (the view, the mirror).
    this.scene.matrixWorldAutoUpdate = false;
    this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.8, 60000);
    this.composer = new EffectComposer(renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    // Only the hottest parts bloom: the plume core, explosions, lightning.
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.5, 0.35, 2.5);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    window.addEventListener("resize", () => this.fitWindow());
  }

  get canvas(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  onResize(listener: () => void): void {
    this.resizeListeners.push(listener);
  }

  /** Called each frame once the scene's transforms are final, before anything is drawn (batched parts). */
  onPrepare(listener: () => void): void {
    this.prepareListeners.push(listener);
  }

  /** Back to the window's own size and pixel ratio. */
  fitWindow(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.composer.setSize(window.innerWidth, window.innerHeight);
    for (const l of this.resizeListeners) l();
  }

  render(): void {
    this.scene.updateMatrixWorld();
    for (const l of this.prepareListeners) l();
    this.renderer.shadowMap.needsUpdate = true;
    this.composer.render();
  }
}

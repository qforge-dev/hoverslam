// The viewer for one mission: Supercut (every filmed attempt at once, recordable), Test the model (the
// trained network flies live while the world changes) and Watch training (replay every exam checkpoint, as a
// time-lapse from the first try to the best model or one at a time). It works from the Mission contract and
// the services it is given; the app's composition root builds both.

import * as THREE from "three";
import {
  findMilestones, formatCount, formatDuration, formatSteps, LANDING, practiceFlights,
  type Flight, type Milestone, type Run, type RunStore, type SuccessWords,
} from "@rud/data";
import { Policy, type CoreFrame, type Params, type ParamTable } from "@rud/sim";
import type { Sound, Volume } from "./audio";
import { PartBatches } from "./batch";
import { CAMERA_KEYS, CameraDirector, type CameraMode, type CameraSubject } from "./cameras";
import { all, byId, isTyping, store } from "./dom";
import type { Effects } from "./effects";
import type { Environment } from "./environment";
import type { ExhaustEmitter } from "./exhaust";
import type { Keyboard } from "./input";
import { LiveFlight } from "./live-flight";
import type { LandingSite, Mission, OutcomeSpec, ParamValues, VehicleModel } from "./mission";
import type { Recorder, VideoFormat, VideoScale } from "./recorder";
import type { Stage } from "./stage";
import { heroFor, planSupercut, SupercutPresenter, type SupercutPlan } from "./supercut";
import { planTimeLapse, TIME_LAPSE } from "./time-lapse";
import type { Announcer } from "./ui/announcer";
import type { CameraHelp } from "./ui/camera-help";
import type { Hud } from "./ui/hud";
import { LearningPanel } from "./ui/learning-panel";
import { Timeline } from "./ui/timeline";
import { WorldControls } from "./ui/world-controls";

export type ViewerMode = "watch" | "test" | "supercut";
const MODES: readonly ViewerMode[] = ["supercut", "test", "watch"];

export interface ViewerServices {
  stage: Stage;
  environment: Environment;
  effects: Effects;
  exhaust: ExhaustEmitter;
  sound: Sound;
  recorder: Recorder;
  runs: RunStore;
  keyboard: Keyboard;
  help: CameraHelp;
  announcer: Announcer;
  hud: Hud;
}

interface Ghost<F extends CoreFrame> {
  exam: number;
  /** Supercut ghosts fly their own attempt; watch-mode ghosts fly the one on screen. */
  attempt: number | null;
  label: string | null;
  model: VehicleModel<F>;
  /** Its meshes drawn a few at a time. */
  parts: PartBatches;
  flight: Flight;
  ended: boolean;
}

/** Boosters on screen in a supercut besides the best model. */
const SUPERCUT_LIMIT = 99;
/** The older attempts' explosions and splashes, a quarter quieter than the best model's. */
const GHOST_LOUDNESS = 0.75;

export class MissionViewer<F extends CoreFrame, S, Name extends string> {
  private readonly cameras: CameraDirector;
  private readonly landing: LandingSite<F>;
  private readonly model: VehicleModel<F>;
  private readonly parts: PartBatches;
  private readonly learning: LearningPanel;
  private readonly timeline: Timeline;
  private readonly supercutView: SupercutPresenter;
  private readonly live: LiveFlight<F, S, Params<Name>>;
  private controls: WorldControls | null = null;

  // Playback
  private mode: ViewerMode = "watch";
  private run: Run<F> | null = null;
  private exam = 0;
  private scenario = 0;
  private attempt = 0;
  private t = 0;
  private playing = true;
  private speed = 1;
  private flight: Flight | null = null;
  private milestones: Milestone[] = [];
  private ghostsOn = false;
  private ghosts: Ghost<F>[] = [];
  // The attempt on screen
  private frame: Partial<F> = {};
  private ghostFrame: Partial<F> = {};
  private prev: F | null = null;
  private lastIndex = -1;
  private happened = new Set<string>();
  private endHold = 0;
  private fired = false;
  /** An automatic loop rather than someone starting an attempt (no sonic boom). */
  private autoRestart = false;
  private confidence: ArrayLike<number> | null = null;
  // The time-lapse: the checkpoints it visits and where it is; off once someone takes the slider.
  private lapse: number[] | null = null;
  private lapseAt = 0;
  private lapseWanted = true;
  private advancing = false;
  // Supercut
  private plan: SupercutPlan | null = null;
  private lastBoom = 0;
  private labelLandedAt = 0;
  private elapsed = 0;
  private readonly clock = new THREE.Clock();
  private readonly swarmPoints: THREE.Vector3[] = [];
  private readonly wind = new THREE.Vector3();
  private readonly anchor = new THREE.Vector3();
  private worldTimer: ReturnType<typeof setTimeout> | null = null;
  /** How the mission names success. */
  private readonly success: SuccessWords;

  constructor(
    private readonly mission: Mission<F, S, Params<Name>>,
    private readonly params: ParamTable<Name>,
    private readonly services: ViewerServices,
  ) {
    const { stage, environment, effects, sound, keyboard, help } = services;
    this.success = mission.success ?? LANDING;
    this.landing = mission.createSite(environment);
    this.model = mission.createVehicle(environment.root);
    this.parts = new PartBatches(this.model.group);
    stage.onPrepare(() => {
      this.parts.update();
      for (const g of this.ghosts) if (g.model.group.visible) g.parts.update();
    });
    effects.setSurface((p) => this.landing.surfaceAt(p));
    environment.onLightning = (distance) => sound.thunder(distance);
    const subject: CameraSubject = {
      vehicle: (out) => this.model.group.getWorldPosition(out),
      swarm: () => {
        // Asked every frame of the swarm shot: the same vectors each time rather than a hundred new ones.
        const shown = this.ghosts.filter((g) => g.model.group.visible);
        while (this.swarmPoints.length < shown.length) this.swarmPoints.push(new THREE.Vector3());
        return shown.map((g, i) => g.model.group.getWorldPosition(this.swarmPoints[i]!));
      },
      site: (out) => this.landing.anchor(out),
      floor: () => this.landing.floor(),
      shake: () => effects.shake,
    };
    this.cameras = new CameraDirector(stage.camera, stage.canvas, keyboard, subject, help, mission.siteCameras);
    this.learning = new LearningPanel({ ...mission.learning, kinds: mission.milestones.kinds, success: this.success }, (i) => void this.seek(i));
    this.timeline = new Timeline(mission.milestones.kinds, (i) => void this.seek(i), this.success);
    this.supercutView = new SupercutPresenter(mission.tallies, mission.brand, mission.supercutPilots);
    this.live = new LiveFlight(mission.simulator, params.values());
    stage.onResize(() => this.learning.draw());
    this.wire();
    this.cameras.set("drone", true);
  }

  // ---------------------------------------------------------------- start

  /**
   * Open the run holding the best model (or ?run=NAME; ?runs shows a picker of every run) in the page's
   * first mode: ?mode=supercut|test|watch, else the one the page marks on its body.
   */
  async start(): Promise<void> {
    const loading = byId("loading");
    const query = new URLSearchParams(location.search);
    const all = await this.services.runs.list();
    const wanted = all.find((r) => r.name === query.get("run"));
    const runs = query.has("runs") ? all : [wanted ?? all.find((r) => r.best) ?? all[0]].filter((r) => r !== undefined);
    const pick = byId("run", HTMLSelectElement);
    pick.innerHTML = runs.map((r) => `<option value="${r.name}">${r.name} · ${r.exams} exams</option>`).join("");
    pick.style.display = runs.length > 1 ? "" : "none";
    const first = runs[0];
    if (!first) {
      loading.textContent = "No runs yet. Fetch one with `bun run fetch NAME`, then reload.";
      return;
    }
    pick.value = first.name;
    pick.onchange = () => {
      void this.loadRun(pick.value);
      pick.blur();
    };
    this.animate();
    await this.loadRun(first.name);
    const asked = query.get("mode");
    await this.setMode(MODES.find((m) => m === asked) ?? MODES.find((m) => document.body.classList.contains(m)) ?? "watch");
  }

  private pickable(run: Run<F>): [number, string][] {
    return run.scenarios.map((sc, i) => [i, sc.title] as [number, string]).filter(([i]) => !this.mission.hiddenScenarios.has(run.scenario(i).key));
  }

  private async loadRun(name: string): Promise<void> {
    const loading = byId("loading");
    loading.style.display = "flex";
    loading.textContent = `Loading ${name}…`;
    const run = await this.services.runs.open<F>(name);
    this.run = run;
    byId("scenario", HTMLSelectElement).innerHTML = this.pickable(run).map(([i, title]) => `<option value="${i}">${title}</option>`).join("");
    this.milestones = findMilestones(run, this.mission.milestones.book, Object.keys(this.mission.milestones.kinds), this.success.stat);
    // The model in one line: its size, how much it practised, and on what.
    const best = run.bestExam;
    byId("model-facts").textContent =
      `${formatCount(Policy.pilotParameters(run.index.policy_layout))}-parameter neural pilot · ` +
      `~${formatCount(practiceFlights(run, best, this.mission.simulator.controlDt))} practice flights · ${formatDuration(run.exam(best).seconds)} on one GPU`;
    this.timeline.load(run, this.milestones);
    this.scenario = 0;
    await run.loadScenario(0);
    await this.setExam(0);
    await this.setScenario(0);
    loading.style.display = "none";
    run.warmUp();
  }

  // ---------------------------------------------------------------- checkpoints and scenarios

  private async setExam(i: number): Promise<void> {
    const run = this.run;
    if (!run) return;
    this.exam = Math.max(0, Math.min(run.exams.length - 1, i));
    this.flight = await run.flightsOf(this.exam);
    this.restart();
    this.timeline.show(run, this.exam, this.scenario, this.milestones);
    this.learning.update(run, this.exam, this.scenario, this.milestones);
    if (this.mode === "watch") {
      const fresh = this.milestones.map((m, k) => ({ milestone: m, number: k + 1 })).filter(({ milestone }) => milestone.exam === this.exam);
      this.services.announcer.milestones(fresh, this.milestones.length, this.mission.milestones.kinds);
    }
    if (this.ghostsOn) await this.buildGhosts();
    if (this.mode === "test") await this.loadPolicy();
  }

  /** Someone picks a checkpoint (slider, marks, arrows, charts): the time-lapse stops there. */
  private async seek(i: number): Promise<void> {
    if (this.lapse) {
      this.lapseWanted = false;
      this.stopLapse();
    }
    await this.setExam(i);
  }

  private scenarioParams(): ParamValues {
    return this.run?.scenario(this.scenario).params ?? {};
  }

  private async setScenario(i: number): Promise<void> {
    const run = this.run;
    if (!run) return;
    await run.loadScenario(i);
    this.scenario = i;
    byId("scenario", HTMLSelectElement).value = String(i);
    const sc = run.scenario(i);
    this.configureWorld(sc.params);
    const com = this.mission.comHeight(null, sc.params);
    this.model.setComHeight(com);
    for (const g of this.ghosts) g.model.setComHeight(com);
    byId("scenario-tag").textContent = sc.in_training ? "" : "NEVER TRAINED ON";
    this.timeline.show(run, this.exam, this.scenario, this.milestones);
    this.learning.update(run, this.exam, this.scenario, this.milestones);
    this.restart();
  }

  private configureWorld(params: ParamValues): void {
    this.services.environment.configure(this.mission.look(params));
    this.landing.configure(params);
  }

  private restart(): void {
    if (this.mode === "test") {
      this.launch();
      return;
    }
    this.restartVisuals();
  }

  private restartVisuals(): void {
    const { effects, exhaust, announcer } = this.services;
    this.t = 0;
    this.landing.resetEffects();
    this.endHold = 0;
    this.fired = false;
    this.lastIndex = -1;
    this.happened = new Set();
    effects.clear();
    exhaust.clear();
    this.model.group.visible = true;
    this.model.reset();
    announcer.clear();
    this.prev = null;
    if (this.flight && this.run && this.mode !== "test") this.confidence = this.run.series(this.flight, this.scenario, this.attempt, "confidence");
    if (this.plan) this.resetSupercut();
  }

  // ---------------------------------------------------------------- modes

  private async setMode(mode: ViewerMode): Promise<void> {
    const wasSupercut = this.mode === "supercut";
    this.mode = mode;
    for (const m of MODES) document.body.classList.toggle(m, m === mode);
    for (const b of all("[data-mode]")) b.classList.toggle("on", b.dataset.mode === mode);
    byId("charts").classList.remove("open");
    byId("charts-toggle").classList.remove("on");
    if (mode !== "test") this.live.stop();
    if (this.lapse) this.stopLapse();
    byId("watch-next").classList.remove("show");
    if (mode === "supercut") {
      await this.buildSupercut();
      return;
    }
    if (wasSupercut) {
      this.plan = null;
      this.cameras.setSwarmShot(false);
      await this.setExam(this.exam);
      await this.buildGhosts();
    }
    if (mode === "test") {
      this.fillPilots(true);
      this.applyPreset(this.scenario);
      await this.loadPolicy();
      this.launch();
    } else {
      await this.setScenario(this.scenario);
      if (this.lapseWanted) await this.startLapse();
    }
  }

  // ---------------------------------------------------------------- watch: the time-lapse

  /** From the first try to the best model at TIME_LAPSE's pace, each checkpoint right after the last. */
  private async startLapse(): Promise<void> {
    const run = this.run;
    if (!run) return;
    const best = run.bestExam;
    const flights = await Promise.all(run.exams.slice(0, best + 1).map((_, i) => run.flightsOf(i)));
    const landed = (f: Flight) => this.outcome(run.outcomeOf(f, this.scenario, this.attempt))?.name === this.success.outcome;
    const firstLanding = flights.findIndex(landed);
    this.lapse = planTimeLapse(
      flights.map((f) => run.endOf(f, this.scenario, this.attempt) / run.hz),
      firstLanding >= 0 ? [firstLanding] : [],
      this.milestones.map((m) => m.exam),
    );
    this.lapseAt = 0;
    this.setSpeed(TIME_LAPSE.speed);
    this.playing = true;
    byId("play").textContent = "❚❚";
    byId("lapse").classList.add("on");
    byId("watch-next").classList.remove("show");
    await this.setExam(this.lapse[0] ?? 0);
  }

  /** The time-lapse ends, by itself on the best model or when someone takes over: back to normal speed. */
  private stopLapse(): void {
    this.lapse = null;
    this.setSpeed(1);
    byId("lapse").classList.remove("on");
  }

  /** The attempt on screen has ended and been held: the time-lapse's next checkpoint, or its end. */
  private async advanceLapse(): Promise<void> {
    const next = this.lapse?.[this.lapseAt + 1];
    if (next === undefined) {
      // The best model has landed (or not): it keeps flying at normal speed, and the page points onwards.
      this.stopLapse();
      byId("watch-next").classList.add("show");
      return;
    }
    this.advancing = true;
    this.lapseAt += 1;
    this.autoRestart = true;
    await this.setExam(next);
    this.advancing = false;
  }

  private setSpeed(speed: number): void {
    this.speed = speed;
    byId("speed", HTMLSelectElement).value = String(speed);
  }

  // ---------------------------------------------------------------- test: the model flies live

  /** The pilot list: the best model selected; a packed (published) run ships only that one. */
  private fillPilots(selectBest: boolean): void {
    const run = this.run;
    if (!run) return;
    const last = run.exams.length - 1;
    const best = run.bestExam;
    const label = (i: number) => (i === best ? "Best model" : i === last ? "Final checkpoint" : `Checkpoint ${i + 1}`);
    const pilot = byId("pilot", HTMLSelectElement);
    pilot.innerHTML = run.exams
      .map((e, i) => ({ e, i }))
      .filter(({ i }) => !run.packed || i === best)
      .reverse()
      .map(({ e, i }) => `<option value="${i}">${label(i)} · ${formatSteps(e.steps)} steps</option>`)
      .join("");
    if (selectBest) this.exam = best;
    const field = pilot.closest("label");
    if (field) field.style.display = run.packed ? "none" : "";
    pilot.value = String(this.exam);
  }

  private async loadPolicy(): Promise<void> {
    const run = this.run;
    if (!run) return;
    const res = await fetch(run.policyUrl(this.exam));
    if (!res.ok) throw new Error(`Cannot load the model: ${res.status}`);
    const policy = Policy.fromBuffer(await res.arrayBuffer(), run.index.policy_layout);
    this.live.policy = this.mission.preparePilot ? await this.mission.preparePilot(run, policy) : policy;
    byId("pilot", HTMLSelectElement).value = String(this.exam);
  }

  private applyPreset(i: number): void {
    const run = this.run;
    if (!run) return;
    this.live.params = this.params.values(run.scenario(i).params);
    this.controls = new WorldControls(byId("sandbox-sliders"), this.params.specs, this.live.params, this.mission.controls, {
      nextLaunch: (name) => this.mission.startOnly.has(name) || this.params.spec(name)?.group === "start",
      onChange: (name) => {
        const group = this.params.spec(name)?.group ?? "";
        if (this.mission.worldGroups.has(group) || name.startsWith("wind")) this.scheduleWorldUpdate();
      },
    });
    const preset = byId("sandbox-preset", HTMLSelectElement);
    preset.innerHTML = this.pickable(run).map(([k, title]) => `<option value="${k}">${title}</option>`).join("");
    preset.value = String(i);
    this.configureWorld(this.live.params);
  }

  private scheduleWorldUpdate(): void {
    if (this.worldTimer) clearTimeout(this.worldTimer);
    this.worldTimer = setTimeout(() => this.configureWorld(this.live.params), 150);
  }

  private launch(): void {
    this.live.launch();
    this.model.setComHeight(this.mission.comHeight(null, this.live.params));
    this.restartVisuals();
  }

  // ---------------------------------------------------------------- ghosts: other checkpoints flying the same attempt

  private clearGhosts(): void {
    for (const g of this.ghosts) {
      g.parts.dispose();
      g.model.dispose();
      // Their buffers on the GPU go with them (the time-lapse builds new ghosts at every checkpoint).
      g.model.group.traverse((o) => (o as Partial<THREE.Mesh>).geometry?.dispose());
    }
    this.ghosts = [];
  }

  /** Another checkpoint's booster: see-through, tinted, its meshes batched. */
  private ghostModel(tint: THREE.Color, opacity?: number): { model: VehicleModel<F>; parts: PartBatches } {
    const model = this.mission.createVehicle(this.services.environment.root, { ghost: true, tint, opacity });
    return { model, parts: new PartBatches(model.group) };
  }

  private async buildGhosts(): Promise<void> {
    this.clearGhosts();
    const run = this.run;
    if (!this.ghostsOn || !run) return;
    const n = Math.min(10, this.exam + 1);
    const picks = [...new Set(Array.from({ length: n }, (_, k) => Math.round((k / Math.max(n - 1, 1)) * this.exam)))];
    const com = this.mission.comHeight(null, this.scenarioParams());
    for (const e of picks) {
      if (e === this.exam) continue;
      const progress = this.exam ? e / this.exam : 0;
      const { model, parts } = this.ghostModel(new THREE.Color().setHSL(0.33 * progress, 0.9, 0.55));
      model.setComHeight(com);
      this.ghosts.push({ exam: e, attempt: null, label: null, model, parts, flight: await run.flightsOf(e), ended: false });
    }
  }

  // ---------------------------------------------------------------- supercut

  private async buildSupercut(scenarioIndex: number | null = null): Promise<void> {
    const run = this.run;
    if (!run) return;
    const loading = byId("loading");
    loading.style.display = "flex";
    loading.textContent = "Gathering every attempt…";
    const flights = await Promise.all(run.exams.map((_, i) => run.flightsOf(i)));
    loading.style.display = "none";
    const best = run.bestExam;
    // The scenario: the one asked for, else the mission's favourite if it has a landing, else the first that does.
    const has = (i: number) => heroFor(run, flights, i, best) !== null;
    let s = scenarioIndex ?? run.scenarios.findIndex((sc) => sc.key === this.mission.supercutScenario);
    if (s < 0 || !has(s)) s = this.pickable(run).find(([i]) => has(i))?.[0] ?? Math.max(s, 0);
    const select = byId("supercut-scenario", HTMLSelectElement);
    select.innerHTML = this.pickable(run).map(([i, title]) => `<option value="${i}" ${has(i) ? "" : "disabled"}>${title}${has(i) ? "" : " · no landing yet"}</option>`).join("");
    select.value = String(s);

    const plan = planSupercut(run, flights, s, SUPERCUT_LIMIT, { earlierLandings: this.mission.supercutLandings, leaveOut: this.mission.supercutLeavesOut, few: this.mission.supercutFew, clearance: this.mission.supercutClearance });
    await run.loadScenario(s);
    this.scenario = s;
    this.attempt = plan.hero.attempt;
    this.exam = plan.hero.exam;
    this.flight = flights[plan.hero.exam] ?? null;
    const sc = run.scenario(s).params;
    this.configureWorld(sc);
    const com = this.mission.comHeight(null, sc);
    this.model.setComHeight(com);

    this.clearGhosts();
    for (const pick of plan.others) {
      const progress = plan.hero.exam > 1 ? pick.exam / (plan.hero.exam - 1) : 0;
      const tint = pick.label
        ? new THREE.Color().setHSL(0.33, 0.55, 0.62) // a landing worth noticing
        : new THREE.Color().setHSL(0.11 * progress, 0.85, 0.55); // red early, amber later
      const flight = flights[pick.exam];
      if (!flight) continue;
      const { model, parts } = this.ghostModel(tint, pick.label ? 0.8 : 0.55);
      model.setComHeight(com);
      this.ghosts.push({ exam: pick.exam, attempt: pick.attempt, label: pick.label ?? null, model, parts, flight, ended: false });
    }
    this.plan = plan;
    // The attempts on screen are the ones the exams filmed; training flew far more in between.
    const dt = this.mission.simulator.controlDt;
    this.supercutView.show(
      run,
      plan,
      practiceFlights(run, plan.hero.exam, dt),
      this.trainingTallies(run.exams[plan.hero.exam]?.totals),
    );
    this.setSpeed(1);
    this.playing = true;
    this.cameras.setSwarmShot(true);
    this.restart();
  }

  /** Training's outcome totals added up per counter (several outcomes can share one, e.g. crashed and tipped). */
  private trainingTallies(totals: Readonly<Record<string, number>> | undefined): Record<string, number> | null {
    if (!totals) return null;
    const out: Record<string, number> = {};
    for (const o of this.mission.outcomes) if (o.tally) out[o.tally] = (out[o.tally] ?? 0) + (totals[o.name] ?? 0);
    return out;
  }

  private resetSupercut(): void {
    this.supercutView.reset();
    for (const g of this.ghosts) {
      g.ended = false;
      g.model.group.visible = true;
    }
  }

  private outcome(code: number): OutcomeSpec | undefined {
    return this.mission.outcomes[Math.round(code)];
  }

  private ghostEnded(g: Ghost<F>, f: F): void {
    const spec = this.outcome(f.outcome);
    if (!spec) return;
    this.supercutView.add(spec.tally);
    const { effects, sound } = this.services;
    const position = g.model.group.getWorldPosition(new THREE.Vector3());
    const now = performance.now();
    const distance = this.services.stage.camera.position.distanceTo(position);
    if (spec.effect === "splash") {
      effects.splash(new THREE.Vector3(position.x, 0.5, position.z), 0.35);
      if (now - this.lastBoom > 220) sound.splash(distance * 1.5, GHOST_LOUDNESS);
    } else if (spec.effect !== "none") {
      effects.explode(position, new THREE.Vector3(f.vx, f.vz, -f.vy), 0.3, 0.03);
      if (now - this.lastBoom > 220) sound.explosion(distance * 1.5, GHOST_LOUDNESS);
    }
    this.lastBoom = now;
    if (g.label && spec.name === this.success.outcome) {
      this.services.announcer.callout(g.label, "good");
      this.labelLandedAt = now;
    }
  }

  private async startRecording(format: VideoFormat): Promise<void> {
    const { recorder, sound } = this.services;
    if (recorder.active || !this.run) return;
    const options = this.recordOptions();
    // Record with sound: the click is the user gesture audio needs.
    if (options.sound && !sound.enabled) byId("sound").click();
    await new Promise((r) => setTimeout(r, 300));
    document.body.classList.add("recording");
    this.supercutView.status.textContent = "Recording… it stops by itself after the landing";
    recorder.start(format, {
      audio: options.sound ? sound.recordingStream() : null,
      overlay: options.titles ? this.supercutView.overlay : () => undefined,
      filename: `${this.mission.brand.split("/").pop()?.trim().toLowerCase() ?? "video"}-${this.run.name}-${this.run.scenario(this.scenario).key}`,
      scale: options.scale,
    });
    if (options.camera === "auto") this.cameras.setAutoCut(true);
    else this.cameras.set(options.camera);
    this.playing = true;
    this.restart();
  }

  /** The Supercut recording's options, as set under its record buttons. */
  private recordOptions(): { camera: CameraMode | "auto"; scale: VideoScale; titles: boolean; sound: boolean } {
    return {
      camera: byId("rec-camera", HTMLSelectElement).value as CameraMode | "auto",
      scale: byId("rec-quality", HTMLSelectElement).value === "2" ? 2 : 1,
      titles: byId("rec-titles", HTMLInputElement).checked,
      sound: byId("rec-sound", HTMLInputElement).checked,
    };
  }

  /**
   * The recording options under the Supercut's record buttons: a square format, the camera (cutting between
   * views by itself, or one view throughout), 1080p or 4K, titles and sound. Remembered between visits.
   */
  private wireRecordOptions(): void {
    byId("rec-landscape").insertAdjacentHTML(
      "afterend",
      `<button id="rec-square" title="1080×1080 for Instagram and X feeds">● Record 1:1</button>`,
    );
    const views = (["drone", "site", "far", "bird"] as const).map(
      (m) => `<option value="${m}">${m === "drone" ? "Wide, every attempt" : this.cameras.label(m)}</option>`,
    );
    this.supercutView.status.insertAdjacentHTML(
      "beforebegin",
      `<div id="rec-options">
        <label title="Cut between the cameras by itself like a broadcast, or keep one camera throughout">Camera<select id="rec-camera"><option value="auto">Auto-cut</option>${views.join("")}</select></label>
        <label title="1080p, or 4K (each side doubled; larger files)">Quality<select id="rec-quality"><option value="1">1080p</option><option value="2">4K</option></select></label>
        <label><input type="checkbox" id="rec-titles" />Titles</label>
        <label><input type="checkbox" id="rec-sound" />Sound</label>
      </div>`,
    );
    const fields: [string, "value" | "checked", string][] = [
      ["rec-camera", "value", "auto"], ["rec-quality", "value", "1"], ["rec-titles", "checked", "1"], ["rec-sound", "checked", "1"],
    ];
    const describe = () => {
      const o = this.recordOptions();
      const extras = [o.sound ? "sound" : "", o.titles ? "titles" : ""].filter(Boolean).join(" and ");
      this.supercutView.status.textContent = `Records from the start to the landing${extras ? `, with ${extras}` : ""}.`;
    };
    for (const [id, prop, fallback] of fields) {
      const el = byId(id) as HTMLInputElement & HTMLSelectElement;
      const saved = store.get(`hoverslam.${id}`) ?? fallback;
      if (prop === "checked") el.checked = saved === "1";
      else if ([...el.options].some((o) => o.value === saved)) el.value = saved;
      el.onchange = () => {
        store.set(`hoverslam.${id}`, prop === "checked" ? (el.checked ? "1" : "0") : el.value);
        describe();
        el.blur();
      };
    }
    describe();
    byId("rec-square").onclick = () => void this.startRecording("square");
  }

  /** While recording the supercut: the mission's own shot for this moment, timed from the best model's landing. */
  private holdRecordingShot(f: F): void {
    const shots = this.mission.recordingShots;
    const run = this.run;
    if (!shots?.length || !run || !this.plan || "none" in this.plan.hero || !this.flight) return;
    const landing = run.endOf(this.flight, this.scenario, this.attempt) / run.hz;
    const at = f.ended ? this.endHold : f.t - landing;
    this.cameras.holdShot(shots.find((s) => at >= s.from && at < s.to)?.camera ?? null);
  }

  private async finishRecording(): Promise<void> {
    const result = await this.services.recorder.stop();
    this.cameras.setAutoCut(false);
    document.body.classList.remove("recording");
    if (result) this.supercutView.status.textContent = `Saved ${result.name} · ${result.seconds.toFixed(0)} s · ${(result.blob.size / 1e6).toFixed(1)} MB`;
  }

  // ---------------------------------------------------------------- the page's controls

  private wire(): void {
    const { sound } = this.services;
    const play = byId("play");
    const togglePlay = () => {
      this.playing = !this.playing;
      play.textContent = this.playing ? "❚❚" : "▶";
    };
    play.onclick = togglePlay;
    byId("restart").onclick = () => this.restart();
    // The heights of the header, the play controls and the telemetry as --top-h, --bottom-h and --telemetry-h,
    // for what sits between them on phones, where they wrap onto several rows.
    for (const [id, name] of [["top", "--top-h"], ["timeline", "--bottom-h"], ["telemetry", "--telemetry-h"]] as const) {
      const el = byId(id);
      new ResizeObserver(() => document.body.style.setProperty(name, `${el.offsetHeight}px`)).observe(el);
    }
    const scenario = byId("scenario", HTMLSelectElement);
    scenario.onchange = () => {
      void this.setScenario(Number(scenario.value));
      scenario.blur();
    };
    const attempt = byId("attempt", HTMLSelectElement);
    attempt.onchange = () => {
      this.attempt = Number(attempt.value);
      this.restart();
    };
    const speed = byId("speed", HTMLSelectElement);
    speed.onchange = () => {
      this.speed = Number(speed.value);
      speed.blur();
    };
    const lapse = byId("lapse");
    lapse.onclick = () => {
      this.lapseWanted = !this.lapse;
      if (this.lapse) this.stopLapse();
      else void this.startLapse();
      lapse.blur();
    };
    // The way on from one mode to the next: Supercut, then Test the model, then Watch training.
    for (const b of all("[data-goto]")) b.onclick = () => void this.setMode((b.dataset.goto as ViewerMode) ?? "test");
    const record = byId("rec-toggle");
    record.onclick = () => {
      record.classList.toggle("on", byId("supercut-panel").classList.toggle("open"));
      record.blur();
    };
    const ghosts = byId("ghosts", HTMLInputElement);
    // On unless the page leaves its box unticked: earlier checkpoints flying alongside show the learning.
    this.ghostsOn = ghosts.checked;
    ghosts.onchange = async () => {
      this.ghostsOn = ghosts.checked;
      await this.buildGhosts();
      this.restart();
    };
    const charts = byId("charts");
    const chartsToggle = byId("charts-toggle");
    chartsToggle.onclick = () => {
      charts.classList.toggle("open");
      chartsToggle.classList.toggle("on", charts.classList.contains("open"));
      setTimeout(() => this.learning.draw(), 380);
    };
    for (const b of all("[data-mode]")) b.onclick = () => void this.setMode((b.dataset.mode as ViewerMode) ?? "watch");
    const supercutScenario = byId("supercut-scenario", HTMLSelectElement);
    supercutScenario.onchange = () => {
      void this.buildSupercut(Number(supercutScenario.value));
      supercutScenario.blur();
    };
    byId("rec-vertical").onclick = () => void this.startRecording("vertical");
    byId("rec-landscape").onclick = () => void this.startRecording("landscape");
    this.wireRecordOptions();
    const pilot = byId("pilot", HTMLSelectElement);
    pilot.onchange = async () => {
      await this.setExam(Number(pilot.value));
      this.launch();
      pilot.blur();
    };
    byId("sandbox-launch").onclick = () => this.launch();
    // On phones the world controls fold away, so the flight stays in view.
    const sandbox = byId("sandbox");
    const fold = byId("sandbox-fold");
    fold.onclick = () => fold.classList.toggle("on", !sandbox.classList.toggle("folded"));
    const preset = byId("sandbox-preset", HTMLSelectElement);
    preset.onchange = () => {
      this.applyPreset(Number(preset.value));
      preset.blur();
    };
    window.addEventListener("keydown", (e) => {
      if (isTyping(e)) return;
      const view = CAMERA_KEYS[Number(e.key) - 1];
      if (/^[1-9]$/.test(e.key) && view) this.cameras.set(view);
      if (e.code === "KeyF" && this.cameras.mode === "free") this.cameras.faceVehicle();
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "ArrowRight" && this.mode === "watch") void this.seek(this.exam + 1);
      if (e.key === "ArrowLeft" && this.mode === "watch") void this.seek(this.exam - 1);
      if (e.key === "r") this.restart();
      if (e.key === "t" && this.mode === "watch") lapse.click();
      if (e.key === "g") {
        ghosts.checked = !ghosts.checked;
        ghosts.dispatchEvent(new Event("change"));
      }
    });
    const soundButton = byId("sound");
    soundButton.onclick = () => {
      if (sound.enabled) {
        sound.stop();
        soundButton.textContent = "🔇 Sound";
      } else {
        sound.start();
        soundButton.textContent = "🔊 Sound";
      }
      soundButton.classList.toggle("on", sound.enabled);
    };
    byId("mix").onclick = () => byId("mixer").classList.toggle("open");
    for (const input of all<HTMLInputElement>("#mixer input")) {
      input.oninput = () => {
        sound.setVolume(input.dataset.bus as Volume, Number(input.value));
        const label = input.nextElementSibling;
        if (label) label.textContent = `${Math.round(Number(input.value) * 100)}%`;
      };
    }
  }

  /** Console helpers for screenshots and debugging. */
  debug(): Record<string, unknown> {
    return {
      viewer: this,
      pose: (p: THREE.Vector3Tuple, t: THREE.Vector3Tuple, fov?: number) => this.cameras.pose(p, t, fov),
      camera: (mode: CameraMode) => this.cameras.set(mode),
    };
  }

  // ---------------------------------------------------------------- the frame loop

  private detectEvents(prev: F | null, f: F, height: number): void {
    const { announcer, sound } = this.services;
    const distance = this.cameras.distanceToVehicle();
    if (!prev) {
      const start = this.mission.attemptStart;
      announcer.callout(start.callout);
      // Only when someone starts an attempt, not on automatic loops.
      if (!this.autoRestart) start.sound?.(sound, distance);
      this.autoRestart = false;
      return;
    }
    const context = { height, happened: (key: string) => this.happened.has(key) };
    for (const ev of this.mission.events) {
      if (ev.once && this.happened.has(ev.key)) continue;
      if (!ev.happens(prev, f, context)) continue;
      this.happened.add(ev.key);
      if (ev.callout) announcer.callout(ev.callout, ev.tone ?? "");
      ev.sound?.(sound, distance, prev, f);
    }
  }

  private attemptEnded(f: F): void {
    const { effects, sound, announcer } = this.services;
    const spec = this.outcome(f.outcome);
    if (!spec) return;
    if (this.plan) {
      this.supercutView.add(spec.tally);
      if (spec.name === this.success.outcome) this.supercutView.heroLanded(this.t);
      // The supercut has played to its end (the best model's landing, or the latest attempt where none
      // landed yet): the page points onwards.
      byId("sc-next").classList.add("show");
    }
    announcer.showBanner(spec.banner, spec.tone, this.plan && spec.name === this.success.outcome ? this.supercutView.heroDetail() : undefined);
    const where = this.model.group.getWorldPosition(new THREE.Vector3());
    const vel = new THREE.Vector3(f.vx, f.vz, -f.vy);
    const distance = this.services.stage.camera.position.distanceTo(where);
    if (spec.effect === "none") return;
    this.model.group.visible = false;
    if (spec.effect === "splash") {
      effects.splash(new THREE.Vector3(where.x, 0.5, where.z));
      sound.splash(distance);
    } else {
      effects.explode(spec.effect === "explode-low" ? where.add(new THREE.Vector3(0, -8, 0)) : where, vel);
      sound.explosion(distance);
    }
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    const { stage, environment, effects, exhaust, sound, recorder, hud } = this.services;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;
    const run = this.run;
    if (!run || !this.flight) {
      stage.render();
      return;
    }
    if (this.playing) this.t += dt * this.speed;
    const testing = this.mode === "test" && this.live.active;
    const f = testing ? this.live.frame(dt, this.playing, this.speed) : run.frame(this.flight, this.scenario, this.attempt, this.t, this.frame);
    if (!f) {
      stage.render();
      return;
    }
    const params: ParamValues = testing ? this.live.params : this.scenarioParams();
    if (testing) this.confidence = this.live.confidenceSeries;
    this.model.setComHeight(this.mission.comHeight(f, params));
    const readout = this.mission.readout(f, params);
    this.landing.update(f, this.elapsed);
    const wind = this.wind.set(f.wind_x, f.wind_z, -f.wind_y);
    environment.update(dt, this.elapsed, f.t + this.endHold, stage.camera.position, wind, this.landing.anchor(this.anchor));
    const airDensity = this.mission.airDensity(f, params);
    // An attempt's last frame can still have the engine burning (it ended on touching down or tipping): once
    // it has ended the engine is off, or a booster standing on the deck would keep its flame lit forever.
    if (f.ended) f.thrust = 0;
    this.model.update(f, dt, this.elapsed, airDensity, params);
    environment.root.updateMatrixWorld(true);

    if (f.index !== this.lastIndex) {
      this.detectEvents(this.prev, f, readout.altitude);
      this.prev = { ...f };
      this.lastIndex = f.index;
    }
    const look = environment.look;
    if (!f.ended && this.playing) {
      exhaust.emit(this.model, this.landing, f, dt * this.speed, look.mars);
      if (exhaust.puffs(this.model, f) && Math.random() < 0.08) sound.rcs(this.cameras.distanceToVehicle());
    }

    // The end of the attempt: effects and banner, then (after a pause) the next loop.
    if (f.ended && !this.fired) {
      this.fired = true;
      this.attemptEnded(f);
    }
    if (f.ended) {
      if (this.playing) this.endHold += dt;
      // In the supercut, the landings it points out may still be on their way down: wait for them.
      const waiting = this.plan !== null && this.endHold < 25 && (this.ghosts.some((g) => g.label && !g.ended) || performance.now() - this.labelLandedAt < 4000);
      // The recording runs on to the end of the mission's last shot after the landing.
      const shotsEnd = Math.max(4.5, ...(this.mission.recordingShots ?? []).map((s) => s.to));
      if (recorder.active && this.endHold > shotsEnd && !waiting) void this.finishRecording();
      // Paused on the end, it stays there until play is pressed again.
      if (this.lapse && !this.plan) {
        if (this.playing && this.endHold > TIME_LAPSE.hold && !this.advancing) void this.advanceLapse();
      } else if (this.playing && this.endHold > (this.plan ? 7 : 5) && !waiting) {
        this.autoRestart = true;
        this.restart();
      }
    }

    if (!testing) {
      for (const g of this.ghosts) {
        const gf = run.frame(g.flight, this.scenario, g.attempt ?? this.attempt, this.t, this.ghostFrame);
        if (!gf) continue;
        if (gf.ended) gf.thrust = 0;
        g.model.update(gf, dt, this.elapsed, airDensity, params);
        const spec = this.outcome(gf.outcome);
        if (gf.ended && !g.ended) {
          g.ended = true;
          if (this.plan) this.ghostEnded(g, gf);
        }
        g.model.group.visible = !gf.ended || spec?.name === this.success.outcome;
      }
    } else {
      // Ghosts replay recorded attempts; a live test has none, so they would stand frozen wherever they were left.
      for (const g of this.ghosts) g.model.group.visible = false;
    }

    if (this.playing) this.landing.emitEffects(dt * this.speed, exhaust.smoke);
    exhaust.update(this.playing ? dt * this.speed : 0, wind); // a pause freezes the flame's trail and smoke
    effects.update(dt, wind);
    if (recorder.active) this.holdRecordingShot(f);
    this.cameras.update(dt);
    if (testing && this.controls) {
      const heading = this.cameras.headingDegrees();
      if (heading !== null) this.controls.turn(heading);
    }
    hud.update(f, readout, this.confidence);
    sound.update({
      time: this.elapsed,
      thrust: f.ended ? 0 : f.thrust,
      distance: this.cameras.distanceToVehicle(),
      airspeed: f.ended ? 0 : Math.hypot(f.vx - f.wind_x, f.vy - f.wind_y, f.vz - f.wind_z),
      windSpeed: Math.hypot(f.wind_x, f.wind_y),
      rain: look.rain,
      waveHeight: look.waveHeight,
      sea: look.sea,
      storm: look.storm,
      timeScale: this.playing ? this.speed : 0,
    });
    stage.render();
    recorder.capture();
  };
}


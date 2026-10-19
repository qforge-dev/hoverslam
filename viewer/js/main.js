// The training documentary: replays every exam flight of a run in a live 3D scene.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { World } from "./world.js";
import { Booster, Effects, Particles, FOOT_DROP } from "./booster.js";
import { Run, listRuns, findMilestones, formatSteps, formatDuration, OUTCOME_NAMES, MILESTONE_KINDS, practiceFlights, pilotParameters, formatCount } from "./data.js";
import { LearningPanel, SCENARIO_COLORS } from "./charts.js";
import { WorldControls } from "./controls.js";
import { Sound } from "./audio.js";
import * as Sim from "./sim.js";
import { Recorder } from "./recorder.js";

const $ = (id) => document.getElementById(id);

// ------------------------------------------------------------------ renderer and scene
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.42;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$("stage").appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.8, 60000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enabled = false;
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false; // the follow camera always orbits the booster and travels with it
controls.rotateSpeed = 0.45;
controls.zoomSpeed = 0.7;
controls.minDistance = 25;
controls.maxDistance = 1500;
// Side-on angles only: from a little above the booster to a little below it, never straight down or up.
controls.minPolarAngle = THREE.MathUtils.degToRad(68);
controls.maxPolarAngle = THREE.MathUtils.degToRad(104);
const orbitLast = new THREE.Vector3();

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.5, 0.35, 2.5);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const world = new World(renderer, scene);
window.hoverslam = { scene, world, renderer, camera, composer };
const booster = new Booster(world.root);
booster.camera = camera;
const effects = new Effects(scene);
// What falling wreckage meets: the droneship's deck where it is above it, else the rendered sea.
const deckProbe = new THREE.Vector3();
effects.surface = (p) => {
  const local = world.ship.worldToLocal(deckProbe.copy(p));
  const hw = world.halfWidth ?? 26, hl = hw * 1.75;
  if (Math.abs(local.x) <= hl && Math.abs(local.y) <= hw && local.z > -2) {
    return { deck: true, y: world.ship.localToWorld(deckProbe.set(local.x, local.y, 0)).y };
  }
  return { deck: false, y: world.waterLevel(p.x, -p.z) };
};
const sound = new Sound();
world.onLightning = (distance) => sound.thunder(distance);
const fire = new Particles(scene, 3000, true);
const smoke = new Particles(scene, 9000, false);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  learning.draw();
});

// ------------------------------------------------------------------ state
const state = {
  mode: "watch",
  run: null,
  exam: 0,
  scenario: 0,
  attempt: 0,
  t: 0,
  playing: true,
  speed: 1,
  camera: "drone",
  ghosts: false,
  documentary: false,
  flight: null,
  endHold: 0,
  fired: false,
  milestones: [],
  events: [],
  lastIndex: -1,
};
let ghostBoosters = [];

// ------------------------------------------------------------------ live sandbox: the policy flies in the browser
const sandbox = { on: false, table: [], P: {}, sim: null, policy: null, acc: 0, out: null, confidence: [] };
// Scenarios left out of the pickers for now (the planet choice is hidden); their exam data stays.
const HIDDEN_SCENARIOS = new Set(["mars"]);
const pickable = (run) => run.scenarios.map((sc, i) => [sc, i]).filter(([sc]) => !HIDDEN_SCENARIOS.has(sc.key));
const START_ONLY = new Set(["fuel_mass", "max_ignitions", "rcs_gas", "thrust_misalignment", "com_offset", "microburst_chance"]);
const LIVE_GROUPS = ["wind", "weather", "sea", "planet", "booster", "engine", "controls", "sensors", "start"];

async function loadParamTable() {
  sandbox.table = await (await fetch("params.json")).json();
  sandbox.P = Object.fromEntries(sandbox.table.map((p) => [p.name, p.nominal]));
}

function buildSandboxPanel() {
  sandbox.controls = new WorldControls($("sandbox-sliders"), sandbox.table, sandbox.P, {
    nextLaunch: (name) => START_ONLY.has(name) || sandbox.table.find((p) => p.name === name)?.group === "start",
    onChange: (name) => {
      const p = sandbox.table.find((q) => q.name === name);
      if (["weather", "sea", "planet"].includes(p.group) || name.startsWith("wind")) scheduleWorldUpdate();
    },
  });
  $("sandbox-preset").innerHTML = pickable(state.run).map(([sc, i]) => `<option value="${i}">${sc.title}</option>`).join("");
}

let worldTimer = null;
function scheduleWorldUpdate() {
  clearTimeout(worldTimer);
  worldTimer = setTimeout(() => world.configure(sandbox.P, 0.38), 150);
}

function applyPreset(i) {
  const sc = state.run.scenarios[i];
  sandbox.P = Object.fromEntries(sandbox.table.map((p) => [p.name, sc.params[p.name] ?? p.nominal]));
  buildSandboxPanel();
  $("sandbox-preset").value = i;
  world.configure(sandbox.P, 0.38);
}

async function loadSandboxPolicy() {
  const run = state.run, exam = run.exams[state.exam];
  sandbox.policy = await Sim.Policy.load(run.policyUrl(state.exam), run.index.policy_layout);
  $("pilot").value = state.exam;
}

function launch() {
  sandbox.sim = Sim.reset(sandbox.P);
  sandbox.acc = 0;
  sandbox.confidence = [];
  sandbox.out = { action: null, value: 0, confidence: 0.5 };
  booster.setComHeight(Sim.comHeightOf(sandbox.sim, sandbox.P));
  restartVisuals();
}

// Two modes: watching the recorded training, or testing a model live with the training material hidden.
async function setMode(mode) {
  const on = mode === "test";
  const wasSupercut = state.mode === "supercut";
  state.mode = mode;
  sandbox.on = on;
  for (const m of ["watch", "test", "supercut"]) document.body.classList.toggle(m, m === mode);
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
  $("charts").classList.remove("open");
  $("charts-toggle").classList.remove("on");
  if (mode === "supercut") {
    await buildSupercut();
    renderCamHelp();
    return;
  }
  if (wasSupercut) {
    supercut.active = false;
    setCamera(state.camera, true); // back from the wide swarm shot to the follow camera
    await setExam(state.exam);
    await buildGhosts();
  }
  if (on) {
    if (!sandbox.table.length) await loadParamTable();
    fillPilots(true);
    applyPreset(state.scenario);
    await loadSandboxPolicy();
    launch();
  } else {
    setScenario(state.scenario);
  }
}

// ------------------------------------------------------------------ supercut: from the first try to the best model
// Every filmed attempt before the best model flies at once from the same start. Failures are tinted red
// to amber by how far training had got; of the landings only the first and two in between are kept (the
// rest would pile up on the deck), and the best model's own landing is the one the camera follows.
const supercut = { active: false, hero: null, count: 0, tallies: {}, lastBoom: 0, landedAt: null };
const recorder = new Recorder({ renderer, composer, camera, bloom });
window.hoverslam.recorder = recorder;
const TALLY_KEYS = ["crashed", "tipped", "splashed", "lost", "landed"];
const SUPERCUT_LIMIT = 99; // boosters on screen besides the best model
const GHOST_LOUDNESS = 0.75; // the older attempts' explosions and splashes, a quarter quieter than the best model's

const landedAt = (f, s, r) => f.outcomes[s * f.R + r] === 1;

// The landing the supercut ends on: the best model's, else the latest landing before it.
function heroFor(flights, s, best) {
  for (let e = Math.min(best, flights.length - 1); e >= 0; e--) {
    const f = flights[e];
    for (let r = 0; r < f.R; r++) if (landedAt(f, s, r)) return { exam: e, attempt: r };
  }
  return null;
}

function firstLanding(flights, s) {
  for (let e = 0; e < flights.length; e++) {
    const f = flights[e];
    for (let r = 0; r < f.R; r++) if (landedAt(f, s, r)) return { exam: e, attempt: r };
  }
  return null;
}

async function buildSupercut(scenarioIndex = null) {
  const run = state.run;
  $("loading").style.display = "flex";
  $("loading").textContent = "Gathering every attempt…";
  const flights = await Promise.all(run.exams.map((_, i) => run.flightsOf(i)));
  $("loading").style.display = "none";
  const best = run.index.best_exam ?? run.exams.length - 1;
  // The scenario: the one asked for, else calm if it has a landing, else the first that does.
  let s = scenarioIndex ?? run.scenarios.findIndex((sc) => sc.key === "calm");
  if (s < 0 || !heroFor(flights, s, best)) s = pickable(run).find(([, i]) => heroFor(flights, i, best))?.[1] ?? Math.max(s, 0);
  const hero = heroFor(flights, s, best) ?? { exam: run.exams.length - 1, attempt: 0, none: true };
  $("supercut-scenario").innerHTML = pickable(run)
    .map(([sc, i]) => `<option value="${i}" ${heroFor(flights, i, best) ? "" : "disabled"}>${sc.title}${heroFor(flights, i, best) ? "" : " · no landing yet"}</option>`)
    .join("");
  $("supercut-scenario").value = s;

  await run.loadScenario(s);
  state.scenario = s;
  state.attempt = hero.attempt;
  state.exam = hero.exam;
  state.flight = flights[hero.exam];
  const sc = run.scenarios[s].params;
  world.configure(sc, 0.38);
  booster.setComHeight(sc.com_height ?? 15);

  // Every filmed attempt before the hero: the failures, and three of the landings.
  const failures = [], landings = [];
  for (let e = 0; e < hero.exam; e++) {
    for (let r = 0; r < flights[e].R; r++) (landedAt(flights[e], s, r) ? landings : failures).push({ exam: e, attempt: r });
  }
  const first = landings[0];
  const kept = [];
  if (first) {
    kept.push({ ...first, label: `Checkpoint ${first.exam + 1} · first landing ever` });
    // The landings in between should touch down before the best model does, so the story ends on it.
    const endOf = (l) => flights[l.exam].ends[s * flights[l.exam].R + l.attempt];
    const heroEnd = flights[hero.exam].ends[s * flights[hero.exam].R + hero.attempt];
    const before = landings.filter((l) => endOf(l) <= heroEnd);
    const pool = before.length >= 2 ? before : landings;
    for (const share of [1 / 3, 2 / 3]) {
      const target = first.exam + share * (hero.exam - first.exam);
      const pick = pool.filter((l) => !kept.some((k) => k.exam === l.exam && k.attempt === l.attempt))
        .sort((a, b) => Math.abs(a.exam - target) - Math.abs(b.exam - target))[0];
      if (pick) kept.push({ ...pick, label: `Checkpoint ${pick.exam + 1} lands` });
    }
  }
  const room = SUPERCUT_LIMIT - kept.length;
  const shown = failures.length <= room ? failures : [...new Set(Array.from({ length: room }, (_, k) => Math.round((k / (room - 1)) * (failures.length - 1))))].map((i) => failures[i]);

  ghostBoosters.forEach((g) => g.booster.dispose());
  ghostBoosters = [];
  for (const pick of [...shown, ...kept]) {
    const progress = hero.exam > 1 ? pick.exam / (hero.exam - 1) : 0;
    const tint = pick.label
      ? new THREE.Color().setHSL(0.33, 0.55, 0.62) // a landing worth noticing
      : new THREE.Color().setHSL(0.0 + 0.11 * progress, 0.85, 0.55); // red early, amber later
    const g = { exam: pick.exam, attempt: pick.attempt, label: pick.label, booster: new Booster(world.root, { ghost: true, tint, opacity: pick.label ? 0.8 : 0.55 }), flight: flights[pick.exam], ended: false };
    g.booster.camera = camera;
    g.booster.setComHeight(sc.com_height ?? 15);
    ghostBoosters.push(g);
  }
  supercut.active = true;
  supercut.hero = hero;
  supercut.first = first;
  supercut.count = ghostBoosters.length + 1;
  supercut.skipped = failures.length + landings.length - ghostBoosters.length;
  const e = run.exams[hero.exam];
  supercut.steps = e.steps;
  supercut.seconds = e.seconds;
  // The attempts on screen are the ones the exams filmed; training flew far more in between.
  supercut.practice = practiceFlights(run, hero.exam);
  const firstPractice = first ? practiceFlights(run, first.exam) : 0;
  $("sc-count").textContent = `${supercut.count} attempts`;
  $("sc-sub").innerHTML = hero.none
    ? `No landing yet in ${run.scenarios[s].title.toLowerCase()} · ${formatSteps(e.steps)} steps`
    : `Filmed out of <b>~${formatCount(supercut.practice)} practice flights</b> up to the best model<br>` +
      (first ? `First landing after ~${formatCount(firstPractice)} flights (${formatDuration(run.exams[first.exam].seconds)}) · ` : "") +
      `best model after ${formatDuration(e.seconds)} of training`;
  state.speed = 1;
  $("speed").value = "1";
  state.playing = true;
  setCamera("drone");
  restart();
}

function resetSupercut() {
  supercut.tallies = Object.fromEntries(TALLY_KEYS.map((k) => [k, 0]));
  supercut.landedAt = null;
  for (const g of ghostBoosters) { g.ended = false; g.booster.group.visible = true; }
  renderTallies();
}

function renderTallies() {
  const t = supercut.tallies;
  const crashed = (t.crashed ?? 0) + (t.tipped ?? 0);
  $("sc-tallies").innerHTML = [
    ["Exploded", crashed, "bad"],
    ["Splashed", t.splashed ?? 0, "sea"],
    ["Lost control", t.lost ?? 0, "warn"],
    ["Landed", t.landed ?? 0, "good"],
  ].map(([label, n, kind]) => `<span class="${kind}"><b>${n}</b>${label}</span>`).join("");
}

function onAttemptEnd(position, velocity, outcome, isHero) {
  supercut.tallies[outcome] = (supercut.tallies[outcome] ?? 0) + 1;
  renderTallies();
  if (isHero) return; // the hero's own ending is handled with the full effects
  const now = performance.now();
  const distance = camera.position.distanceTo(position);
  if (outcome === "splashed") {
    effects.splash(new THREE.Vector3(position.x, 0.5, position.z), 0.35);
    if (now - supercut.lastBoom > 220) sound.splash(distance * 1.5, GHOST_LOUDNESS);
  } else if (outcome !== "landed") {
    effects.explode(position, velocity, 0.3);
    if (now - supercut.lastBoom > 220) sound.explosion(distance * 1.5, GHOST_LOUDNESS);
  }
  supercut.lastBoom = now;
}

// Titles burned into the recorded video, in Labqoat's style.
function drawVideoOverlay(ctx, w, h) {
  const s = w / 1080;
  const t = supercut.tallies;
  ctx.save();
  const top = ctx.createLinearGradient(0, 0, 0, 360 * s);
  top.addColorStop(0, "rgba(16,23,19,0.75)");
  top.addColorStop(1, "rgba(16,23,19,0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, w, 360 * s);
  ctx.fillStyle = "#a3aca4";
  ctx.font = `500 ${26 * s}px "Geist Mono", monospace`;
  ctx.fillText("✳ LABQOAT / HOVERSLAM", 60 * s, 96 * s);
  ctx.fillStyle = "#f1f2e9";
  ctx.font = `400 ${64 * s}px Geist, sans-serif`;
  ctx.fillText(supercut.landedAt ? "Best model lands." : "From the first try", 60 * s, 180 * s);
  if (!supercut.landedAt) ctx.fillText("to the best model", 60 * s, 252 * s);
  ctx.fillStyle = "#b5d7b4";
  ctx.font = `400 ${34 * s}px Geist, sans-serif`;
  ctx.fillText(supercut.landedAt ? `After ~${formatCount(supercut.practice)} practice flights · ${formatDuration(supercut.seconds)} of training` : `${supercut.count} of ~${formatCount(supercut.practice)} practice flights · one AI pilot learning`, 60 * s, (supercut.landedAt ? 240 : 316) * s);
  // Tallies along the bottom.
  const bottom = ctx.createLinearGradient(0, h - 260 * s, 0, h);
  bottom.addColorStop(0, "rgba(16,23,19,0)");
  bottom.addColorStop(1, "rgba(16,23,19,0.8)");
  ctx.fillStyle = bottom;
  ctx.fillRect(0, h - 260 * s, w, 260 * s);
  const items = [["EXPLODED", (t.crashed ?? 0) + (t.tipped ?? 0), "#e58f7c"], ["SPLASHED", t.splashed ?? 0, "#8fb8d8"], ["LOST", t.lost ?? 0, "#e9d29a"], ["LANDED", t.landed ?? 0, "#b5d7b4"]];
  const colW = (w - 120 * s) / items.length;
  items.forEach(([label, n, color], i) => {
    const x = 60 * s + i * colW;
    ctx.fillStyle = color;
    ctx.font = `400 ${72 * s}px Geist, sans-serif`;
    ctx.fillText(String(n), x, h - 110 * s);
    ctx.fillStyle = "#a3aca4";
    ctx.font = `500 ${22 * s}px "Geist Mono", monospace`;
    ctx.fillText(label, x, h - 66 * s);
  });
  ctx.restore();
}

async function startRecording(format) {
  if (recorder.active) return;
  if (!sound.enabled) $("sound").click(); // record with sound: the click is the user gesture audio needs
  await new Promise((r) => setTimeout(r, 300));
  document.body.classList.add("recording");
  $("sc-status").textContent = "Recording… it stops by itself after the landing";
  recorder.start(format, {
    audio: sound.recordingStream(),
    overlay: drawVideoOverlay,
    filename: `hoverslam-${state.run.name}-${state.run.scenarios[state.scenario].key}`,
  });
  setCamera("drone");
  state.playing = true;
  restart();
}

async function finishRecording() {
  const result = await recorder.stop();
  document.body.classList.remove("recording");
  if (result) $("sc-status").textContent = `Saved ${result.name} · ${result.seconds.toFixed(0)} s · ${(result.blob.size / 1e6).toFixed(1)} MB`;
}

// The pilot list: every checkpoint, newest first. Entering test mode selects the best model, which
// `scripts/evaluate.py --mark` records in the run's index after flying candidates many more times than the exams do.
function fillPilots(selectBest) {
  const run = state.run;
  const last = run.exams.length - 1;
  const best = run.index.best_exam ?? last;
  const label = (i) => (i === best ? "Best model" : i === last ? "Final checkpoint" : `Checkpoint ${i + 1}`);
  $("pilot").innerHTML = run.exams
    .map((e, i) => ({ e, i }))
    .filter(({ i }) => !run.packed || i === best) // the published page ships only the best model
    .reverse()
    .map(({ e, i }) => `<option value="${i}">${label(i)} · ${formatSteps(e.steps)} steps</option>`)
    .join("");
  if (selectBest) state.exam = best;
  $("pilot").closest("label").style.display = run.packed ? "none" : "";
  $("pilot").value = state.exam;
}

function sandboxFrame(dt) {
  const sim = sandbox.sim, P = sandbox.P;
  if (state.playing && sim.outcome === 0 && sandbox.policy) {
    sandbox.acc += dt * state.speed;
    let obs = sim.lastObs ?? sim.buffer[0];
    while (sandbox.acc >= Sim.CONTROL_DT && sim.outcome === 0) {
      sandbox.acc -= Sim.CONTROL_DT;
      sandbox.out = sandbox.policy.act(obs);
      obs = Sim.step(sim, sandbox.out.action, P);
      if (Math.round(sim.t / Sim.CONTROL_DT) % 2 === 0) sandbox.confidence.push(sandbox.out.confidence);
    }
    sim.lastObs = obs;
  }
  state.confidence = sandbox.confidence;
  return Sim.frameOf(sim, P, sandbox.out?.action, sandbox.out?.value ?? 0, sandbox.out?.confidence ?? 0.5);
}
window.hoverslam.state = state;
window.hoverslam.booster = booster;
window.hoverslam.sound = sound;
window.hoverslam.ghosts = () => ghostBoosters;
window.hoverslam.effects = effects;
window.hoverslam.pose = (p, t, fov = 50) => {
  state.camera = "fixed";
  camera.position.set(...p);
  camera.lookAt(new THREE.Vector3(...t));
  camera.fov = fov;
};

// ------------------------------------------------------------------ loading
async function init() {
  // One model: the best one. Every training run is still reachable for development with ?runs (a picker)
  // or ?run=NAME.
  const params = new URLSearchParams(location.search);
  const all = await listRuns();
  const wanted = all.find((r) => r.name === params.get("run"));
  const runs = params.has("runs") ? all : [wanted ?? all.find((r) => r.best) ?? all[0]].filter(Boolean);
  const pick = $("run");
  pick.innerHTML = runs.map((r) => `<option value="${r.name}">${r.name} · ${r.exams} exams</option>`).join("");
  pick.style.display = runs.length > 1 ? "" : "none";
  const first = runs[0];
  if (!first) {
    $("loading").textContent = "No runs yet. Fetch one with ./scripts/fetch.sh NAME, then reload.";
    return;
  }
  pick.value = first.name;
  pick.onchange = () => { loadRun(pick.value); pick.blur(); };
  await loadRun(first.name);
}

async function loadRun(name) {
  $("loading").style.display = "flex";
  $("loading").textContent = `Loading ${name}…`;
  state.run = await Run.load(name);
  const run = state.run;
  $("scenario").innerHTML = pickable(run).map(([s, i]) => `<option value="${i}">${s.title}</option>`).join("");
  $("exam").max = run.exams.length - 1;
  state.milestones = findMilestones(run);
  // The model in one line: its size, how much it practised, and on what.
  const best = run.index.best_exam ?? run.exams.length - 1;
  $("model-facts").textContent =
    `${formatCount(pilotParameters(run))}-parameter neural pilot · ~${formatCount(practiceFlights(run, best))} practice flights · ` +
    `${formatDuration(run.exams[best].seconds)} on one GPU`;
  renderMilestones();
  state.scenario = 0;
  await run.loadScenario(0);
  await setExam(0);
  await setScenario(0);
  $("loading").style.display = "none";
  // Full runs: warm the cache in the background so scrubbing is instant. A packed run already has
  // every checkpoint of the scenario on screen in one file.
  if (!run.packed) for (let i = 0; i < run.exams.length; i++) run.flightsOf(i).catch(() => {});
}

async function setExam(i) {
  const run = state.run;
  i = Math.max(0, Math.min(run.exams.length - 1, i));
  state.exam = i;
  $("exam").value = i;
  state.flight = await run.flightsOf(i);
  restart();
  updateCheckpointLabel();
  announceMilestones(i);
  if (state.ghosts) await buildGhosts();
  if (sandbox.on) await loadSandboxPolicy();
}

async function setScenario(i) {
  await state.run.loadScenario(i);
  state.scenario = i;
  $("scenario").value = i;
  const sc = state.run.scenarios[i];
  world.configure(sc.params, 0.38);
  booster.setComHeight(sc.params.com_height ?? 15);
  ghostBoosters.forEach((g) => g.booster.setComHeight(sc.params.com_height ?? 15));
  $("scenario-tag").textContent = sc.in_training ? "" : "NEVER TRAINED ON";
  restart();
}

function restart() {
  if (sandbox.on) { launch(); return; }
  restartVisuals();
}

function restartVisuals() {
  state.t = 0;
  hullDepth.length = 0; // the barge is being placed: no spray from the jump
  state.endHold = 0;
  state.fired = false;
  state.lastIndex = -1;
  state.events = [];
  effects.clear();
  fire.clear();
  smoke.clear();
  booster.group.visible = true;
  booster.legDeploy = 0;
  $("banner").className = "";
  $("callouts").innerHTML = "";
  prevFrame = null;
  if (state.flight && !sandbox.on) state.confidence = state.run.series(state.flight, state.scenario, state.attempt, "confidence");
  if (supercut.active) resetSupercut();
}

// ------------------------------------------------------------------ ghosts: other checkpoints flying the same attempt
async function buildGhosts() {
  ghostBoosters.forEach((g) => g.booster.dispose());
  ghostBoosters = [];
  if (!state.ghosts) return;
  const n = Math.min(10, state.exam + 1);
  const picks = [...new Set(Array.from({ length: n }, (_, k) => Math.round((k / Math.max(n - 1, 1)) * state.exam)))];
  for (const e of picks) {
    if (e === state.exam) continue;
    const progress = state.exam ? e / state.exam : 0;
    const tint = new THREE.Color().setHSL(0.33 * progress, 0.9, 0.55);
    const g = { exam: e, booster: new Booster(world.root, { ghost: true, tint }), flight: await state.run.flightsOf(e), gone: false };
    g.booster.camera = camera;
    g.booster.setComHeight(state.run.scenarios[state.scenario].params.com_height ?? 15);
    ghostBoosters.push(g);
  }
}

// ------------------------------------------------------------------ UI wiring
$("exam").oninput = (e) => setExam(+e.target.value);
$("scenario").onchange = (e) => { setScenario(+e.target.value); e.target.blur(); };
$("attempt").onchange = (e) => { state.attempt = +e.target.value; restart(); };
$("play").onclick = () => { state.playing = !state.playing; $("play").textContent = state.playing ? "❚❚" : "▶"; };
$("restart").onclick = () => restart();
$("speed").onchange = (e) => { state.speed = +e.target.value; };
$("ghosts").onchange = async (e) => { state.ghosts = e.target.checked; await buildGhosts(); restart(); };
const learning = new LearningPanel({ onSeek: (i) => setExam(i) });
$("charts-toggle").onclick = () => {
  $("charts").classList.toggle("open");
  $("charts-toggle").classList.toggle("on", $("charts").classList.contains("open"));
  setTimeout(() => learning.draw(), 380);
};
document.querySelectorAll("[data-mode]").forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });
$("supercut-scenario").onchange = (e) => { buildSupercut(+e.target.value); e.target.blur(); };
$("rec-vertical").onclick = () => startRecording("vertical");
$("rec-landscape").onclick = () => startRecording("landscape");
$("pilot").onchange = async (e) => { await setExam(+e.target.value); launch(); e.target.blur(); };
$("sandbox-launch").onclick = () => launch();
$("sandbox-preset").onchange = (e) => { applyPreset(+e.target.value); e.target.blur(); };
document.querySelectorAll("[data-cam]").forEach((b) => {
  b.onclick = () => setCamera(b.dataset.cam);
});
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
  if (e.key === "1") setCamera("drone");
  if (e.key === "2") setCamera("free");
  if (e.code === "KeyF" && state.camera === "free") faceBooster();
  if (e.key === " ") { e.preventDefault(); $("play").click(); }
  if (e.key === "ArrowRight" && !sandbox.on) setExam(state.exam + 1);
  if (e.key === "ArrowLeft" && !sandbox.on) setExam(state.exam - 1);
  if (e.key === "r") restart();
  if (e.key === "g") { $("ghosts").checked = !$("ghosts").checked; $("ghosts").onchange({ target: $("ghosts") }); }
});

$("sound").onclick = () => {
  if (sound.enabled) { sound.stop(); $("sound").textContent = "🔇 Sound"; }
  else { sound.start(); $("sound").textContent = "🔊 Sound"; }
  $("sound").classList.toggle("on", sound.enabled);
};
$("mix").onclick = () => $("mixer").classList.toggle("open");
document.querySelectorAll("#mixer input").forEach((input) => {
  input.oninput = () => {
    sound.setVolume(input.dataset.bus, +input.value);
    input.nextElementSibling.textContent = `${Math.round(+input.value * 100)}%`;
  };
});

function boosterDistance() {
  return camera.position.distanceTo(booster.group.getWorldPosition(new THREE.Vector3()));
}

// The free camera keeps where you put it (angle and distance from the booster) across restarts,
// checkpoints, modes and camera switches.
// The default shot: 110 m to the side and slightly below the booster, so it stands against the sky.
const orbitOffset = new THREE.Vector3().setFromSpherical(new THREE.Spherical(110, THREE.MathUtils.degToRad(97), Math.PI / 4));
let lastUserMove = 0;
controls.addEventListener("start", () => { lastUserMove = performance.now(); });
controls.addEventListener("end", () => { lastUserMove = performance.now(); });
// ------------------------------------------------------------------ free camera: fly anywhere like in a game
const keysHeld = new Set();
const held = (code) => (keysHeld.has(code) ? 1 : 0);
const typing = (e) => ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName);
window.addEventListener("keydown", (e) => { if (!typing(e)) keysHeld.add(e.code); });
window.addEventListener("keyup", (e) => keysHeld.delete(e.code));
window.addEventListener("blur", () => keysHeld.clear());
const fly = { yaw: 0, pitch: 0, velocity: new THREE.Vector3(), speed: 60, drag: null };

function enterFly() {
  const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
  fly.yaw = e.y;
  fly.pitch = e.x;
  fly.velocity.set(0, 0, 0);
}

function faceBooster() {
  const b = booster.group.getWorldPosition(new THREE.Vector3());
  const d = b.sub(camera.position).normalize();
  fly.yaw = Math.atan2(-d.x, -d.z);
  fly.pitch = Math.asin(THREE.MathUtils.clamp(d.y, -1, 1));
}

function updateFly(dt) {
  camera.quaternion.setFromEuler(new THREE.Euler(fly.pitch, fly.yaw, 0, "YXZ"));
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const wish = new THREE.Vector3()
    .addScaledVector(forward, held("KeyW") - held("KeyS"))
    .addScaledVector(right, held("KeyD") - held("KeyA"))
    .addScaledVector(new THREE.Vector3(0, 1, 0), held("KeyE") - held("KeyQ"));
  if (wish.lengthSq() > 0) wish.normalize().multiplyScalar(fly.speed * (keysHeld.has("ShiftLeft") || keysHeld.has("ShiftRight") ? 4 : 1));
  fly.velocity.lerp(wish, 1 - Math.exp(-dt * 6)); // ease in and out
  camera.position.addScaledVector(fly.velocity, dt);
  if (camera.position.y < 2) camera.position.y = 2; // never under the sea
  camera.fov = 50;
}

// ------------------------------------------------------------------ supercut camera: on the water, framing the swarm
// The default: low on the water, about 480 m off the ship's quarter.
const SWARM_DEFAULT = { theta: Math.atan2(-380, 300), distance: 484, height: 22, zoom: 1 };
const swarmCam = { ...SWARM_DEFAULT, drag: null };
const swarmActive = () => supercut.active && state.camera === "drone";
function clampSwarmCam() {
  swarmCam.distance = THREE.MathUtils.clamp(swarmCam.distance, 140, 1600);
  swarmCam.height = THREE.MathUtils.clamp(swarmCam.height, 4, 600);
  swarmCam.zoom = THREE.MathUtils.clamp(swarmCam.zoom, 0.45, 2.5);
}
renderer.domElement.addEventListener("pointerdown", (e) => {
  if (!swarmActive() || e.button !== 0) return;
  swarmCam.drag = { x: e.clientX, y: e.clientY };
  renderer.domElement.setPointerCapture(e.pointerId);
  renderer.domElement.style.cursor = "grabbing";
});
renderer.domElement.addEventListener("pointermove", (e) => {
  if (!swarmCam.drag) return;
  swarmCam.theta -= (e.clientX - swarmCam.drag.x) * 0.004;
  swarmCam.height *= Math.exp((e.clientY - swarmCam.drag.y) * 0.006);
  clampSwarmCam();
  swarmCam.drag = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener("pointerup", () => {
  if (!swarmCam.drag) return;
  swarmCam.drag = null;
  renderer.domElement.style.cursor = "";
});
renderer.domElement.addEventListener("wheel", (e) => {
  if (!swarmActive()) return;
  e.preventDefault();
  swarmCam.zoom *= e.deltaY < 0 ? 0.9 : 1.1;
  clampSwarmCam();
}, { passive: false });
renderer.domElement.addEventListener("dblclick", () => {
  if (!swarmActive()) return;
  Object.assign(swarmCam, SWARM_DEFAULT);
  showHint("Camera back to the default shot");
});

renderer.domElement.addEventListener("pointerdown", (e) => {
  if (state.camera !== "free" || e.button !== 0) return;
  fly.drag = { x: e.clientX, y: e.clientY };
  renderer.domElement.setPointerCapture(e.pointerId);
  renderer.domElement.style.cursor = "grabbing";
});
renderer.domElement.addEventListener("pointermove", (e) => {
  if (!fly.drag) return;
  fly.yaw -= (e.clientX - fly.drag.x) * 0.0028;
  fly.pitch = THREE.MathUtils.clamp(fly.pitch - (e.clientY - fly.drag.y) * 0.0028, -1.5, 1.5);
  fly.drag = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener("pointerup", () => {
  fly.drag = null;
  renderer.domElement.style.cursor = "";
});
renderer.domElement.addEventListener("wheel", (e) => {
  if (state.camera !== "free") return;
  e.preventDefault();
  fly.speed = THREE.MathUtils.clamp(fly.speed * (e.deltaY < 0 ? 1.25 : 0.8), 5, 1500);
  showHint(`Flying speed ${Math.round(fly.speed)} m/s`);
}, { passive: false });

// The camera controls stay on screen, under the camera buttons, for whichever camera is active.
const CONTROLS = {
  drone: ["Drone camera", [["Drag", "orbit the booster"], ["Scroll", "zoom"], ["A D", "circle around"], ["W S", "closer / farther"], ["Q E", "lower / higher"]],
    "Left alone, it slowly circles."],
  swarm: ["Supercut camera", [["Drag", "move around the ship"], ["Scroll", "zoom in / out"], ["A D", "circle the ship"], ["W S", "closer / farther"], ["Q E", "lower / higher"], ["Double-click", "default shot"]],
    "Your shot is what gets recorded."],
  free: ["Free camera", [["W A S D", "fly"], ["Q E", "down / up"], ["Shift", "fly faster"], ["Drag", "look around"], ["Scroll", "flying speed"], ["F", "face the booster"]],
    ""],
};
const keyChips = (keys) => (keys.includes(" ") && keys.length < 9 ? keys.split(" ") : [keys]).map((k) => `<kbd>${k}</kbd>`).join("");
function renderCamHelp() {
  const [title, rows, note] = CONTROLS[state.camera === "drone" && supercut.active ? "swarm" : state.camera] ?? CONTROLS.drone;
  $("cam-help-title").textContent = title;
  $("cam-help-list").innerHTML =
    rows.map(([k, what]) => `<dt>${keyChips(k)}</dt><dd>${what}</dd>`).join("") +
    `<dt>${keyChips("1 2")}</dt><dd>Drone / Free</dd>` + (note ? `<div class="note">${note}</div>` : "");
}
function foldCamHelp(folded) {
  $("cam-help").classList.toggle("folded", folded);
  $("cam-help-fold").textContent = folded ? "Show" : "Hide";
  try { localStorage.setItem("hoverslam.camHelpFolded", folded ? "1" : ""); } catch {}
}
let folded = false;
try { folded = !!localStorage.getItem("hoverslam.camHelpFolded"); } catch {}
foldCamHelp(folded);
$("cam-help-head").onclick = () => { foldCamHelp(!$("cam-help").classList.contains("folded")); $("cam-help-head").blur(); };
window.addEventListener("keydown", (e) => { if (e.code === "KeyH" && !typing(e)) foldCamHelp(!$("cam-help").classList.contains("folded")); });

// Short-lived notes, such as the flying speed, show at the foot of the controls card.
let hintTimer = null;
function showHint(text) {
  $("cam-hint").textContent = text;
  $("cam-hint").classList.add("show");
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => $("cam-hint").classList.remove("show"), 2500);
}

function setCamera(name, replace = false) {
  if (name === "orbit") name = "free";
  const wasFollowing = !replace && state.camera === "drone";
  state.camera = name;
  const following = name === "drone" && !supercut.active;
  controls.enabled = following;
  if (name === "free") enterFly();
  renderCamHelp();
  if (following && (!wasFollowing || supercut.active)) {
    // Pick up exactly where the follow camera was last left, relative to the booster.
    const target = booster.group.getWorldPosition(new THREE.Vector3());
    orbitLast.copy(target);
    controls.target.copy(target);
    camera.position.copy(target).add(orbitOffset);
    controls.update();
  }
  document.querySelectorAll("[data-cam]").forEach((b) => b.classList.toggle("on", b.dataset.cam === name));
}
setCamera("drone", true);

function updateCheckpointLabel() {
  const run = state.run;
  const e = run.exams[state.exam];
  const total = run.exams.length;
  $("checkpoint").innerHTML =
    `<b>Checkpoint ${state.exam + 1}</b> / ${total} · ${formatSteps(e.steps)} steps · ` +
    `${formatDuration(e.seconds)} of training · curriculum ${(100 * e.difficulty).toFixed(0)}%`;
  const s = e.stats[run.scenarios[state.scenario].key] ?? {};
  $("exam-score").textContent = `${Math.round(100 * (s.landing_rate ?? 0))}% of ${run.index.seeds} exam attempts land`;
  learning.update(run, state.exam, state.scenario, state.milestones);
  // Milestones already reached at this checkpoint, the latest of them, and those still ahead.
  const reached = state.milestones.filter((m) => m.exam <= state.exam);
  const latest = reached.at(-1);
  document.querySelectorAll("#milestone-list li[data-exam]").forEach((li) => {
    li.classList.toggle("ahead", +li.dataset.exam > state.exam);
    li.classList.toggle("now", latest != null && +li.dataset.exam === latest.exam);
  });
  document.querySelectorAll("#marks .mark").forEach((el) => el.classList.toggle("ahead", +el.dataset.exam > state.exam));
  $("ms-count").textContent = state.milestones.length ? `${reached.length} / ${state.milestones.length} reached` : "";
}

function renderMilestones() {
  const run = state.run;
  const n = run.exams.length;
  const color = (m) => MILESTONE_KINDS[m.kind]?.[1] ?? "var(--warn)";
  $("marks").innerHTML = state.milestones
    .map((m, k) => `<button class="mark" style="left:${(100 * m.exam) / Math.max(n - 1, 1)}%;background:${color(m)}" data-exam="${m.exam}" title="${k + 1}. ${m.title}: ${m.detail}"></button>`)
    .join("");
  $("milestone-list").innerHTML = state.milestones.length
    ? state.milestones
        .map((m, k) => `<li data-exam="${m.exam}" style="--c:${color(m)}"><span><em>${k + 1}</em>${formatSteps(run.exams[m.exam].steps)}</span><b>${m.title}</b><i>${m.detail}</i></li>`)
        .join("")
    : "<li><i>No milestones yet: the model is still learning.</i></li>";
  document.querySelectorAll("[data-exam]").forEach((el) => {
    el.onclick = () => setExam(+el.dataset.exam);
  });
}

// A card on the left whenever the checkpoint on screen is the one where something new was learned.
let milestoneTimer = null;
function announceMilestones(exam) {
  if (state.mode !== "watch") return;
  const fresh = state.milestones.map((m, k) => [m, k]).filter(([m]) => m.exam === exam);
  if (!fresh.length) return;
  const card = $("milestone-card");
  let shown = 0;
  clearTimeout(milestoneTimer);
  const next = () => {
    if (shown >= fresh.length) { card.classList.remove("show"); return; }
    const [m, k] = fresh[shown++];
    const [kind, color] = MILESTONE_KINDS[m.kind] ?? ["Milestone", "var(--warn)"];
    card.style.setProperty("--c", color);
    card.innerHTML = `<div class="num">${k + 1}</div><div class="kind">Milestone ${k + 1} of ${state.milestones.length} · ${kind}</div><div class="title">${m.title}</div><div class="detail">${m.detail}</div>`;
    card.classList.add("show");
    milestoneTimer = setTimeout(next, 4200);
  };
  next();
}

// ------------------------------------------------------------------ callouts, like a launch webcast
function callout(text, kind = "") {
  const el = document.createElement("div");
  el.className = `callout ${kind}`;
  el.textContent = text;
  $("callouts").prepend(el);
  setTimeout(() => el.classList.add("fade"), 3500);
  setTimeout(() => el.remove(), 4500);
}

function detectEvents(prev, f, height) {
  if (!prev) {
    callout("LANDING ATTEMPT START");
    // The returning booster's sonic boom, only when someone starts an attempt, not on automatic loops.
    if (!state.autoRestart) sound.sonicBoom(boosterDistance());
    state.autoRestart = false;
    return;
  }
  if (f.starting > 0.5 && prev.starting < 0.5) { callout("LANDING BURN STARTUP"); sound.ignition(boosterDistance()); }
  if (f.engine_on > 0.5 && prev.engine_on < 0.5 && state.events.includes("cutoff")) callout("ENGINE RELIGHT", "warn");
  if (f.engine_on < 0.5 && prev.engine_on > 0.5 && f.contacts < 0.5) { callout("ENGINE CUTOFF", "warn"); state.events.push("cutoff"); }
  if (height < 350 && !state.events.includes("legs")) { callout("LANDING LEGS DEPLOY"); state.events.push("legs"); sound.legs(boosterDistance()); }
  if (f.gps_out > 0.5 && prev.gps_out < 0.5) callout("GPS SIGNAL LOST", "warn");
  if (f.contacts > 0.5 && prev.contacts < 0.5 && !state.events.includes("touch")) {
    callout("TOUCHDOWN");
    state.events.push("touch");
    sound.touchdown(Math.abs(f.vz - (prev.vz ?? 0)) + Math.abs(f.vz), boosterDistance());
  }
}

const BANNERS = {
  landed: ["TOUCHDOWN CONFIRMED", "good"],
  crashed: ["RAPID UNSCHEDULED DISASSEMBLY", "bad"],
  tipped: ["TIPPED OVER", "bad"],
  splashed: ["SPLASHDOWN — MISSED THE SHIP", "bad"],
  lost: ["LOSS OF CONTROL", "bad"],
  timeout: ["OUT OF TIME", "bad"],
};

// ------------------------------------------------------------------ main loop
const clock = new THREE.Clock();
const frame = {};
const ghostFrame = {};
let prevFrame = null;
const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), tmp3 = new THREE.Vector3();
const swarmTarget = new THREE.Vector3();
let swarmSpread = 200;
let elapsed = 0;

function emitExhaust(b, f, dt, scale = 1, deckZ = 2) {
  if (f.thrust < 0.01) return;
  const nozzle = b.nozzle(tmp);
  const dir = b.exhaustDir(tmp2);
  const vel = new THREE.Vector3(f.vx, f.vz, -f.vy);
  const thin = world.isMars;
  // As in real landing footage, the burn itself leaves almost nothing behind: the hot core is drawn by the
  // plume shader, and only a faint, quickly fading haze forms where the exhaust slows down at its tail.
  const plumeLength = booster.plumeLength;
  const n = Math.round((2 + 4 * f.thrust) * dt * 60 * scale);
  for (let i = 0; i < n; i++) {
    const jitter = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.3);
    const p = nozzle.clone().addScaledVector(dir, plumeLength * (0.85 + Math.random() * 0.4)).addScaledVector(jitter, 4);
    const v = vel.clone().addScaledVector(dir.clone().add(jitter).normalize(), 40 + Math.random() * 40);
    smoke.emit(p, v, {
      life: 1.2 + Math.random() * 1.2, size0: 4, size1: 14 + Math.random() * 8, alpha: thin ? 0.05 : 0.07,
      color: thin ? [0.75, 0.5, 0.35] : [0.8, 0.76, 0.72], color1: thin ? [0.65, 0.45, 0.3] : [0.62, 0.62, 0.64], drag: 2.2, buoy: thin ? 0.3 : 1,
    });
  }
  const sparks = Math.round(8 * f.thrust * dt * 60 * scale);
  for (let i = 0; i < sparks; i++) {
    fire.emit(nozzle.clone().addScaledVector(dir, plumeLength * (0.2 + Math.random() * 0.6)), vel.clone().addScaledVector(dir, 300), {
      life: 0.06 + Math.random() * 0.05, size0: 4, size1: 7, alpha: 0.35 * f.thrust, color: [1, 0.7, 0.35], color1: [1, 0.45, 0.1], drag: 0, buoy: 0,
    });
  }
  // The cloud comes only in the last seconds: once the plume reaches the deck (or the sea) it splashes
  // sideways and billows up around the legs, then lingers and drifts off after the engine stops.
  const height = nozzle.y - deckZ;
  const reach = 40;
  if (height < reach) {
    const strength = Math.pow(1 - Math.max(height, 0) / reach, 1.5) * f.thrust;
    const ground = nozzle.clone();
    ground.y = deckZ + 0.5;
    const ring = Math.round(45 * strength * dt * 60 * scale);
    for (let i = 0; i < ring; i++) {
      const a = Math.random() * Math.PI * 2, sp = 30 + Math.random() * 50;
      smoke.emit(ground.clone().add(new THREE.Vector3(Math.cos(a) * 4, 0, Math.sin(a) * 4)), new THREE.Vector3(Math.cos(a) * sp, 2 + Math.random() * 6, Math.sin(a) * sp), {
        life: 3 + Math.random() * 3, size0: 5, size1: 32 + Math.random() * 18, alpha: 0.5 * strength,
        color: thin ? [0.75, 0.52, 0.36] : [0.93, 0.93, 0.94], color1: thin ? [0.7, 0.5, 0.36] : [0.78, 0.79, 0.8], drag: 1.4, buoy: 3,
      });
    }
    const billow = Math.round(14 * strength * dt * 60 * scale);
    for (let i = 0; i < billow; i++) {
      const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 14;
      smoke.emit(ground.clone().add(new THREE.Vector3(Math.cos(a) * r, 2, Math.sin(a) * r)), new THREE.Vector3(Math.cos(a) * 6, 8 + Math.random() * 14, Math.sin(a) * 6), {
        life: 4 + Math.random() * 3, size0: 8, size1: 40 + Math.random() * 20, alpha: 0.4 * strength,
        color: thin ? [0.75, 0.52, 0.36] : [0.95, 0.95, 0.96], color1: thin ? [0.7, 0.5, 0.36] : [0.8, 0.81, 0.82], drag: 1.2, buoy: 4,
      });
    }
  }
}

// Where the hull drives into a rising wave, white water flies off; harder hits throw more.
const hullDepth = [];
function emitHullSpray(dt, f) {
  if (world.isMars || dt <= 0) return;
  const pts = world.hullWaterline();
  pts.forEach((p, i) => {
    const water = world.waterLevel(p.x, -p.z);
    const depth = water - p.y; // how far the water stands above the hull's waterline point
    const previous = hullDepth[i];
    hullDepth[i] = depth;
    // A jump of more than a metre in one frame is the barge being placed (restart, new checkpoint), not a wave.
    if (previous === undefined || Math.abs(depth - previous) > 1.0) return;
    const rate = Math.min((depth - previous) / dt, 3); // relative water speed against the hull, m/s
    if (rate < 0.5 || depth < -0.4) return;
    const n = Math.min(Math.round((rate - 0.4) * 4 * dt * 60), 12);
    const out = p.clone().sub(world.ship.getWorldPosition(new THREE.Vector3())).setY(0).normalize();
    for (let k = 0; k < n; k++) {
      const v = out.clone().multiplyScalar(1 + Math.random() * 1.5 * rate).add(new THREE.Vector3((Math.random() - 0.5) * 2, 1.5 + rate * (1 + Math.random() * 1.5), (Math.random() - 0.5) * 2));
      smoke.emit(new THREE.Vector3(p.x + (Math.random() - 0.5) * 6, water + 0.2, p.z + (Math.random() - 0.5) * 6), v, {
        life: 0.8 + Math.random() * 0.8, size0: 0.6, size1: 2.5 + rate, alpha: Math.min(0.12 + 0.1 * rate, 0.45), color: [0.92, 0.95, 0.97], drag: 0.8, buoy: -9.8,
      });
    }
  });
}

function emitRcs(b, f) {
  for (const [axis, value] of [["x", f.rcs_x], ["y", f.rcs_y], ["z", f.rcs_z]]) {
    if (Math.abs(value) < 0.3) continue;
    const local = new THREE.Vector3(0, 0, 45.3);
    const side = new THREE.Vector3(axis === "y" ? Math.sign(value) * 2.2 : 0, axis === "x" ? -Math.sign(value) * 2.2 : 0, 0);
    if (axis === "z") side.set(2.2, 0, 0);
    const p = b.model.localToWorld(local.add(side));
    const out = b.model.localToWorld(side.clone().multiplyScalar(3).add(new THREE.Vector3(0, 0, 45.3))).sub(p).normalize();
    smoke.emit(p, out.multiplyScalar(18), { life: 0.6, size0: 0.6, size1: 4, alpha: 0.6, color: [0.95, 0.97, 1], drag: 2, buoy: 0 });
    if (Math.random() < 0.08) sound.rcs(boosterDistance());
  }
}

function updateCamera(dt, f) {
  const ship = world.ship.getWorldPosition(new THREE.Vector3());
  if (state.camera === "drone" && supercut.active) {
    // A long-lens camera on the water beside the droneship, framing the whole swarm as it falls.
    const pts = [booster.group.getWorldPosition(new THREE.Vector3())];
    for (const g of ghostBoosters) if (g.booster.group.visible) pts.push(g.booster.group.getWorldPosition(new THREE.Vector3()));
    const centroid = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const spread = Math.max(...pts.map((p) => p.distanceTo(centroid)), 40);
    swarmTarget.lerp(centroid, 1 - Math.exp(-dt * 3));
    swarmSpread += (spread - swarmSpread) * (1 - Math.exp(-dt * 2));
    // Where it stands is yours: drag or A/D/Q/E move it around the ship, W/S closer or farther,
    // scroll for a tighter or wider frame. It stays put across attempts and restarts.
    swarmCam.theta += (held("KeyA") - held("KeyD")) * 0.6 * dt;
    swarmCam.height *= Math.exp((held("KeyE") - held("KeyQ")) * 1.2 * dt);
    swarmCam.distance *= Math.exp((held("KeyS") - held("KeyW")) * 1.0 * dt);
    clampSwarmCam();
    const pos = ship.clone().add(new THREE.Vector3(Math.sin(swarmCam.theta) * swarmCam.distance, swarmCam.height, Math.cos(swarmCam.theta) * swarmCam.distance));
    camera.position.copy(pos);
    camera.lookAt(swarmTarget);
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan((swarmSpread + 70) * swarmCam.zoom / pos.distanceTo(swarmTarget))), 3, 70);
    if (effects.shake > 0.01) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * effects.shake, (Math.random() - 0.5) * effects.shake, 0));
  } else if (state.camera === "fixed") {
    // Set from the console: hoverslam.pose([x, y, z], [tx, ty, tz], fov)
  } else if (state.camera === "free") {
    updateFly(dt);
  } else {
    // Drone: rides along with the booster at the angle and distance you chose, so restarts and
    // checkpoints never move it. Drag or A/D/W/S/Q/E to move around it, scroll to zoom; after a few
    // seconds untouched it circles slowly on its own.
    // The camera looks straight at the booster; a lens shift (below) puts it in the upper-middle of the
    // frame with the plume and the ship underneath. Aiming at a point below it instead would tie the aim
    // to the zoom distance, and every scroll tick would jolt the view.
    const target = booster.group.getWorldPosition(tmp3);
    camera.position.add(target.clone().sub(orbitLast));
    orbitLast.copy(target);
    const turn = (held("KeyA") - held("KeyD")) * 1.1 * dt;
    const lift = (held("KeyE") - held("KeyQ")) * 0.7 * dt;
    const dolly = (held("KeyS") - held("KeyW")) * 1.3 * dt;
    if (turn || lift || dolly) {
      const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
      sph.theta += turn;
      sph.phi = THREE.MathUtils.clamp(sph.phi - lift, controls.minPolarAngle, controls.maxPolarAngle);
      sph.radius = THREE.MathUtils.clamp(sph.radius * Math.exp(dolly), controls.minDistance, controls.maxDistance);
      camera.position.copy(target).add(new THREE.Vector3().setFromSpherical(sph));
      lastUserMove = performance.now();
    }
    controls.target.copy(target);
    controls.autoRotate = performance.now() - lastUserMove > 6000;
    controls.autoRotateSpeed = 0.5;
    controls.update(dt);
    // Near the deck, stay above the barge so the landing is in view.
    const deckY = world.ship.getWorldPosition(new THREE.Vector3()).y;
    if (camera.position.y < deckY + 10) camera.position.y = deckY + 10;
    orbitOffset.copy(camera.position).sub(target);
    camera.fov = 45;
  }
  // Lens shift for the drone shot only: the frame slides down by a fifth of its height, so the booster
  // (on the optical axis) sits above centre whatever the zoom.
  if (state.camera === "drone" && !supercut.active) camera.setViewOffset(camera.aspect, 1, 0, 0.19, camera.aspect, 1);
  else if (camera.view?.enabled) camera.clearViewOffset();
  camera.up.set(0, 1, 0);
  camera.updateProjectionMatrix();
}

function updateHud(f) {
  const sc = state.run.scenarios[state.scenario].params;
  const com = sc.com_height ?? 15;
  const altitude = Math.max(f.z - com - FOOT_DROP - f.deck_z, 0);
  const speed = Math.hypot(f.vx, f.vy, f.vz);
  $("t-time").textContent = `T+ ${String(Math.floor(f.t / 60)).padStart(2, "0")}:${String(Math.floor(f.t % 60)).padStart(2, "0")}`;
  $("t-speed").textContent = Math.round(speed * 3.6).toLocaleString();
  $("t-alt").textContent = altitude > 1000 ? (altitude / 1000).toFixed(2) : Math.round(altitude);
  $("t-alt-unit").textContent = altitude > 1000 ? "KM" : "M";
  $("t-vs").textContent = `${f.vz >= 0 ? "▲" : "▼"} ${Math.abs(f.vz).toFixed(1)} m/s`;
  $("t-dist").textContent = `${Math.hypot(f.x - f.deck_x, f.y - f.deck_y).toFixed(1)} m from target`;
  $("bar-throttle").style.width = `${100 * f.thrust}%`;
  $("bar-fuel").style.width = `${100 * f.fuel}%`;
  $("v-throttle").textContent = f.engine_on > 0.5 ? `${Math.round(100 * f.thrust)}%` : f.starting > 0.5 ? "IGN" : "OFF";
  $("v-fuel").textContent = `${Math.round(100 * f.fuel)}%`;
  $("gimbal-dot").style.transform = `translate(${f.gimbal_x * 26}px, ${-f.gimbal_y * 26}px)`;
  const range = sc.gimbal_range ?? 5;
  $("gimbal-deg").textContent = `${(f.gimbal_x * range).toFixed(1)}° ${(f.gimbal_y * range).toFixed(1)}°`;
  $("wind").textContent = `${Math.hypot(f.wind_x, f.wind_y).toFixed(0)} m/s`;
  $("wind-arrow").style.transform = `rotate(${-Math.atan2(f.wind_y, f.wind_x)}rad)`;
  // The model's own estimate that this attempt will land.
  const c = Math.max(0, Math.min(1, f.confidence));
  $("conf-fill").style.height = `${100 * c}%`;
  $("conf-fill").style.background = c > 0.6 ? "#b5d7b4" : c > 0.3 ? "#e9d29a" : "#e58f7c";
  $("conf-value").textContent = `${Math.round(100 * c)}%`;
  drawSpark(f.index);
}

function drawSpark(index) {
  const canvas = $("spark");
  const g = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  g.clearRect(0, 0, w, h);
  const data = state.confidence;
  if (!data || data.length < 2) return;
  g.strokeStyle = "rgba(255,255,255,0.15)";
  g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  g.lineWidth = 2;
  g.strokeStyle = "#b5d7b4";
  g.beginPath();
  const n = Math.min(index + 1, data.length);
  for (let i = 0; i < n; i++) {
    const x = (i / (data.length - 1)) * w, y = h - data[i] * (h - 4) - 2;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  const run = state.run;
  if (!run || !state.flight) { composer.render(); return; }

  if (state.playing) state.t += dt * state.speed;
  const f = sandbox.on && sandbox.sim ? sandboxFrame(dt) : run.frame(state.flight, state.scenario, state.attempt, state.t, frame);
  const sc = sandbox.on ? sandbox.P : run.scenarios[state.scenario].params;
  if (f.com_z !== undefined && !Number.isNaN(f.com_z)) booster.setComHeight(f.com_z);
  booster.gimbalRange = sc.gimbal_range ?? 5;
  booster.gimbalScale = 3; // the engine's swivel is shown three times larger so it can be seen
  booster.plumeDim = 1;
  const height = f.z - (sc.com_height ?? 15) - FOOT_DROP - f.deck_z;
  world.update(dt, elapsed, f, camera.position, f.t + state.endHold);
  const airDensity = (sc.air_density ?? 1.2) * Math.exp(-Math.max(f.z, 0) / (sc.scale_height ?? 8500));
  booster.update(f, dt, elapsed, airDensity);
  world.root.updateMatrixWorld(true);

  if (f.index !== state.lastIndex) {
    detectEvents(prevFrame, f, height);
    prevFrame = { ...f };
    state.lastIndex = f.index;
  }
  if (!f.ended && state.playing) {
    emitExhaust(booster, f, dt * state.speed, 1, f.deck_z);
    emitRcs(booster, f);
  }

  // The end of the attempt: effects, banner, then the next checkpoint in documentary mode.
  if (f.ended && !state.fired) {
    state.fired = true;
    const outcome = OUTCOME_NAMES[Math.round(f.outcome)];
    if (supercut.active) {
      onAttemptEnd(null, null, outcome, true);
      if (outcome === "landed") supercut.landedAt = state.t;
    }
    const [text, kind] = BANNERS[outcome] ?? [outcome.toUpperCase(), ""];
    $("banner").textContent = text;
    if (supercut.active && outcome === "landed") {
      // The supercut ends on the best model: say which one, and what it took to get there.
      const small = document.createElement("small");
      small.textContent = `Best model · checkpoint ${supercut.hero.exam + 1} · after ~${formatCount(supercut.practice)} practice flights · ${formatDuration(supercut.seconds)} of training`;
      $("banner").append(small);
    }
    $("banner").className = `show ${kind}`;
    const where = booster.group.getWorldPosition(new THREE.Vector3());
    const vel = new THREE.Vector3(f.vx, f.vz, -f.vy);
    const distance = camera.position.distanceTo(where);
    if (outcome === "crashed" || outcome === "tipped") {
      effects.explode(where.add(new THREE.Vector3(0, -8, 0)), vel);
      booster.group.visible = false;
      sound.explosion(distance);
    } else if (outcome === "splashed") {
      effects.splash(new THREE.Vector3(where.x, 0.5, where.z));
      booster.group.visible = false;
      sound.splash(distance);
    } else if (outcome === "lost") {
      effects.explode(where, vel);
      booster.group.visible = false;
      sound.explosion(distance);
    }
  }
  if (f.ended) {
    state.endHold += dt;
    // In the supercut, the landings it points out may still be on their way down: wait for them.
    const waiting = supercut.active && state.endHold < 25 &&
      (ghostBoosters.some((g) => g.label && !g.ended) || performance.now() - (supercut.labelLandedAt ?? 0) < 4000);
    if (recorder.active && state.endHold > 4.5 && !waiting) finishRecording();
    if (state.endHold > (supercut.active ? 7 : 5) && !waiting) {
      state.autoRestart = true;
      if (state.documentary && state.exam < run.exams.length - 1) setExam(state.exam + 1);
      else restart();
    }
  }

  for (const g of sandbox.on ? [] : ghostBoosters) {
    const gf = run.frame(g.flight, state.scenario, g.attempt ?? state.attempt, state.t, ghostFrame);
    g.booster.update(gf, dt, elapsed, airDensity);
    const out = OUTCOME_NAMES[Math.round(gf.outcome)];
    if (gf.ended && !g.ended) {
      g.ended = true;
      if (supercut.active) onAttemptEnd(g.booster.group.getWorldPosition(new THREE.Vector3()), new THREE.Vector3(gf.vx, gf.vz, -gf.vy), out, false);
      if (supercut.active && g.label && out === "landed") { callout(g.label, "good"); supercut.labelLandedAt = performance.now(); }
    }
    g.booster.group.visible = !gf.ended || out === "landed";
  }

  if (state.playing) emitHullSpray(dt * state.speed, f);
  const windThree = world.wind ?? new THREE.Vector3();
  fire.update(dt, windThree);
  smoke.update(dt, windThree);
  effects.update(dt, windThree);
  updateCamera(dt, f);
  if (sandbox.on && sandbox.controls) {
    // The compasses turn with the view: world angles run counter-clockwise from x, with three.js z = -y.
    const look = camera.getWorldDirection(tmp);
    if (Math.hypot(look.x, look.z) > 0.05) sandbox.controls.turn(THREE.MathUtils.radToDeg(Math.atan2(-look.z, look.x)));
  }
  updateHud(f);
  {
    const vAir = Math.hypot(f.vx - f.wind_x, f.vy - f.wind_y, f.vz - f.wind_z);
    sound.update({
      time: elapsed,
      thrust: f.ended ? 0 : f.thrust,
      distance: boosterDistance(),
      airspeed: f.ended ? 0 : vAir,
      windSpeed: Math.hypot(f.wind_x, f.wind_y),
      rain: world.weather.rain ?? 0,
      waveHeight: world.weather.waveHeight ?? 0,
      storm: world.weather.storm ?? 0,
      timeScale: state.playing ? state.speed : 0,
    });
  }
  composer.render();
  recorder.capture();
}

init().catch((err) => {
  $("loading").textContent = `Failed to load: ${err.message}`;
  console.error(err);
});
animate();

export { SCENARIO_COLORS };

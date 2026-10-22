// The Super Heavy tower catch, as a Mission for the shared viewer: what it simulates, draws, calls out and measures.

import type { Run } from "@rud/data";
import { Policy, type TensorLayout } from "@rud/sim";
import { stormLook, type Mission, type ParamValues, type WorldLook } from "@rud/viewer";
import { MILESTONE_KINDS, catchMilestones } from "./milestones";
import { StarbaseSite } from "./scene/starbase";
import { SuperHeavyModel } from "./scene/superheavy";
import { PIN_HEIGHT } from "./sim/booster";
import { CatchSimulator, LearnedTower, Outcome, SwitchableTower, type CatchFrame, type CatchState } from "./sim/catch";
import { CATCH_PARAMS, type CatchParams } from "./sim/params";
import { PAD_1, Tower } from "./sim/tower";
import { CATCH_VOCABULARY } from "./vocabulary";

const num = (p: ParamValues, name: string, fallback: number) => p[name] ?? fallback;
const CATCH_POINT = new Tower(PAD_1).catchPoint();

/** A run's learned tower: its model beside the booster's (scripts/attach-tower.ts), named in index.json. */
interface TowerModel {
  readonly file: string;
  readonly layout: readonly TensorLayout[];
  readonly source: string;
}

/** Who drives the tower in Test the model: the run's learned tower when it has one and it is chosen, else the rule. */
export const towerPilot = new SwitchableTower();

/**
 * Test the model's pilots: the run's learned tower, loaded once, and the booster's pilot. Beside a learned tower the
 * booster flies as it did in that tower's training, its never-moving inputs (the carriage) at their own scale
 * (Policy.steady, training/catch/tower.py steady); beside the rule, as it trained.
 */
async function preparePilot(run: Run, policy: Policy): Promise<Policy> {
  const model = (run.index as unknown as { tower?: TowerModel }).tower;
  towerPilot.learned = null;
  if (model) {
    const res = await fetch(run.fileUrl(model.file));
    if (res.ok) towerPilot.learned = new LearnedTower(Policy.fromBuffer(await res.arrayBuffer(), model.layout));
  }
  document.dispatchEvent(new CustomEvent("tower-pilot", { detail: { learned: towerPilot.learned !== null, source: model?.source ?? "" } }));
  const steady = policy.steady();
  const flying = Object.create(policy) as Policy;
  flying.act = (obs) => (towerPilot.flying === "learned" ? steady : policy).act(obs);
  return flying;
}

export const catchMission: Mission<CatchFrame, CatchState, CatchParams> = {
  brand: "LABQOAT / SUPER HEAVY CATCH",
  simulator: new CatchSimulator(undefined, undefined, towerPilot),
  preparePilot,
  paramNames: CATCH_PARAMS,
  outcomes: [
    { name: "flying", banner: "", tone: "", effect: "none", tally: "" },
    { name: "caught", banner: "BOOSTER CAUGHT", tone: "good", effect: "none", tally: "caught" },
    { name: "slid", banner: "SLID OFF THE ARMS", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "crushed", banner: "CATCH PIN CRUSHED", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "struck", banner: "STRUCK THE TOWER", tone: "bad", effect: "explode", tally: "exploded" },
    { name: "mount", banner: "HIT THE LAUNCH MOUNT", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "ground", banner: "CRASHED ON THE GROUND", tone: "bad", effect: "explode-low", tally: "exploded" },
    // Right only when the catch is called off, which the totals can't tell apart: the supercut counts it as failed.
    { name: "set_down", banner: "SET DOWN AT THE ABORT SITE", tone: "warn", effect: "none", tally: "exploded" },
    { name: "lost", banner: "LOSS OF CONTROL", tone: "bad", effect: "explode", tally: "lost" },
    { name: "timeout", banner: "OUT OF TIME", tone: "bad", effect: "none", tally: "" },
  ],
  success: { outcome: "caught", stat: "catch_rate", attemptsDo: "are caught", itDoes: "is caught", scenarioDoes: "caught", title: "Caught", nouns: "catches" },
  tallies: [
    { key: "exploded", label: "Failed", tone: "bad", color: "#e58f7c" },
    { key: "lost", label: "Lost control", tone: "warn", color: "#e9d29a" },
    { key: "caught", label: "Caught", tone: "good", color: "#b5d7b4" },
  ],
  // The returning booster's sonic boom over Starbase as an attempt begins.
  attemptStart: { callout: "BOOSTER RETURN", sound: (sound, distance) => sound.sonicBoom(distance) },
  events: [
    { key: "startup", callout: "LANDING BURN STARTUP", happens: (p, f) => f.starting > 0.5 && p.starting < 0.5, sound: (s, d) => s.ignition(d) },
    { key: "thirteen", once: true, callout: "13 ENGINES", happens: (p, f) => f.centre_lit + f.inner_lit >= 12 && p.centre_lit + p.inner_lit < 12 },
    { key: "three", once: true, callout: "CENTRE THREE", happens: (p, f) => f.inner_lit === 0 && p.inner_lit > 0 && f.centre_lit > 0 },
    { key: "arms", once: true, callout: "ARMS CLOSING", happens: (p, f) => f.arm_a < 0.99 && p.arm_a >= 0.99 },
    { key: "abort", once: true, callout: "CATCH CALLED OFF", tone: "warn", happens: (p, f) => f.go < 0.5 && p.index === 0 },
    { key: "cutoff", callout: "ENGINE CUTOFF", tone: "warn", happens: (p, f) => f.engine_on < 0.5 && p.engine_on > 0.5 && f.contacts < 0.5 },
    { key: "gps", callout: "GPS SIGNAL LOST", tone: "warn", happens: (p, f) => f.gps_out > 0.5 && p.gps_out < 0.5 },
    {
      key: "contact", once: true, callout: "CONTACT", happens: (p, f) => f.contacts > 0.5 && p.contacts < 0.5,
      sound: (s, d, p, f) => s.touchdown(Math.abs(f.vz - p.vz) + Math.abs(f.vz), d),
    },
  ],
  milestones: { kinds: MILESTONE_KINDS, book: catchMilestones },
  learning: {
    outcomes: [
      { key: "caught", title: "Caught", color: "#b5d7b4" },
      { key: "slid", title: "Slid off", color: "#d9a066" },
      { key: "crushed", title: "Crushed a pin", color: "#e0b070" },
      { key: "struck", title: "Struck the tower", color: "#e58f7c" },
      { key: "mount", title: "Hit the mount", color: "#c97a6a" },
      { key: "ground", title: "Crashed on the ground", color: "#b86b5c" },
      { key: "set_down", title: "Set down at the abort site", color: "#c9b98a" },
      { key: "lost", title: "Lost control", color: "#c3a6dd" },
      { key: "timeout", title: "Out of time", color: "#a3aca4" },
    ],
    metrics: [
      { key: "burn_height", title: "Landing burn starts", format: (v) => `${Math.round(v)} m`, color: "#e9d29a", better: "about 1 km on the real catches" },
      { key: "contact_sink", title: "Onto the rails at", format: (v) => `${v.toFixed(2)} m/s`, color: "#e58f7c", better: "lower is gentler" },
      { key: "miss_across", title: "Off the middle", format: (v) => `${(100 * v).toFixed(0)} cm`, color: "#8fb8d8", better: "lower is better" },
      { key: "propellant_left", title: "Propellant left", format: (v) => `${Math.round(100 * v)}%`, color: "#7fc8c0", better: "higher is better" },
      { key: "flight_time", title: "Flight time", format: (v) => `${v.toFixed(1)} s`, color: "#f1f2e9", better: "" },
      { key: "starts", title: "Engine starts", format: (v) => v.toFixed(2), color: "#c3a6dd", better: "1 is a single landing burn" },
    ],
  },
  controls: CATCH_VOCABULARY,
  startOnly: new Set(["propellant", "max_ignitions", "thrust_misalignment", "com_offset", "microburst_chance", "relight_failure", "engine_out_chance", "catch_abort_chance"]),
  worldGroups: new Set(["weather", "planet"]),
  hiddenScenarios: new Set(),
  supercutScenario: "calm",
  // One pair of arms: earlier catches would hang in them over the best model's, so only misses and crashes fly
  // beside it.
  supercutLandings: false,
  // Late in training nearly every miss ends at the tower: none that slides off the arms, crushes a pin, strikes the
  // tower or hits the mount, and none within 150 m of the catch, so the best model's catch is the only one there.
  supercutLeavesOut: new Set([Outcome.SLID, Outcome.CRUSHED, Outcome.STRUCK, Outcome.MOUNT]),
  supercutClearance: 150,
  supercutPilots: "two AI pilots learning: booster and Mechazilla",
  // From the catch point on top of the mount (three's frame, y up, x east, z south): at the mount's foot 120 m out
  // on the side away from the tower, 4 m above the ground, and a long lens 600 m east, looking back at the tower.
  siteCameras: {
    site: { label: "Pad", offset: [100, -18, 67], frame: 150 },
    far: { label: "Far", offset: [599, -17, 42], frame: 200 },
  },
  // The recording's own shots, from the catch point on top of the mount (three's frame; the tower's face looks along
  // u = (0.83, 0, 0.56), its arms reach along v = (0.56, 0, -0.83)), timed from the catch:
  recordingShots: [
    // From the tower, under the arms, looking up past them at the booster still high, as the arms get ready.
    { camera: { label: "From the tower", offset: [-18, 40, -12], frame: 0, fov: 70, aimUp: 35 }, from: -24, to: -18 },
    // Close above the arms as they close on it, through the catch: 40 m off to the side, the tower on the left.
    { camera: { label: "The arms", offset: [0, 95, 36], frame: 0, fov: 50, aimUp: 62 }, from: -3, to: 1 },
    // Straight out from the tower's face, 250 m away and 150 m up: the booster held, the whole tower behind it.
    { camera: { label: "Caught", offset: [207, 150, 140], frame: 160, aimUp: 55 }, from: 1, to: 6 },
  ],

  createVehicle: (parent, options) => new SuperHeavyModel(parent, options),
  createSite: (environment) => new StarbaseSite(environment),

  look(p): WorldLook {
    return {
      storm: stormLook(num(p, "wind_speed", 0), num(p, "gust_strength", 0), 0),
      rain: num(p, "rain", 0),
      wind: num(p, "wind_speed", 0),
      // No sea is simulated, drawn or heard here.
      waveHeight: 0,
      sea: false,
      mars: false,
      // Most catches flew in the early morning.
      timeOfDay: 0.32,
      waves: { trains: [[0, 6, 0]], direction: Math.PI, crest: 0 },
    };
  },

  readout(f) {
    return {
      altitude: Math.max(f.z + PIN_HEIGHT - CATCH_POINT[2] - (f.carriage ?? 0), 0),
      distanceToTarget: Math.hypot(f.x - CATCH_POINT[0], f.y - CATCH_POINT[1]),
      gimbalRange: 15,
    };
  },

  airDensity: (f, p) => num(p, "air_density", 1.18) * Math.exp(-Math.max(f.z, 0) / num(p, "scale_height", 8500)),

  // The frames give the base of the booster, where its model's origin is.
  comHeight: () => 0,
};

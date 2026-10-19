// The Super Heavy tower catch, as a Mission for the shared viewer: what it simulates, draws, calls out and measures.

import type { Mission, ParamValues, WorldLook } from "@hoverslam/viewer";
import { MILESTONE_KINDS, catchMilestones } from "./milestones";
import { StarbaseSite } from "./scene/starbase";
import { SuperHeavyModel } from "./scene/superheavy";
import { PIN_HEIGHT } from "./sim/booster";
import { CatchSimulator, type CatchFrame, type CatchState } from "./sim/catch";
import { CATCH_PARAMS, type CatchParams } from "./sim/params";
import { PAD_1, Tower } from "./sim/tower";
import { CATCH_VOCABULARY } from "./vocabulary";

const num = (p: ParamValues, name: string, fallback: number) => p[name] ?? fallback;
const CATCH_POINT = new Tower(PAD_1).catchPoint();

export const catchMission: Mission<CatchFrame, CatchState, CatchParams> = {
  brand: "LABQOAT / SUPER HEAVY CATCH",
  simulator: new CatchSimulator(),
  paramNames: CATCH_PARAMS,
  outcomes: [
    { name: "flying", banner: "", tone: "", effect: "none", tally: "" },
    { name: "caught", banner: "BOOSTER CAUGHT", tone: "good", effect: "none", tally: "caught" },
    { name: "slid", banner: "SLID OFF THE ARMS", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "crushed", banner: "CATCH PIN CRUSHED", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "struck", banner: "STRUCK THE TOWER", tone: "bad", effect: "explode", tally: "exploded" },
    { name: "mount", banner: "HIT THE LAUNCH MOUNT", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "ground", banner: "CRASHED AT THE PAD", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "gulf", banner: "CRASHED IN THE GULF", tone: "bad", effect: "splash", tally: "splashed" },
    { name: "splashdown", banner: "SOFT SPLASHDOWN OFFSHORE", tone: "warn", effect: "splash", tally: "splashed" },
    { name: "lost", banner: "LOSS OF CONTROL", tone: "bad", effect: "explode", tally: "lost" },
    { name: "timeout", banner: "OUT OF TIME", tone: "bad", effect: "none", tally: "" },
  ],
  success: { outcome: "caught", stat: "catch_rate", attemptsDo: "are caught", itDoes: "is caught", scenarioDoes: "caught", title: "Caught", nouns: "catches" },
  tallies: [
    { key: "exploded", label: "Exploded", tone: "bad", color: "#e58f7c" },
    { key: "splashed", label: "In the Gulf", tone: "sea", color: "#8fb8d8" },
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
      { key: "ground", title: "Crashed at the pad", color: "#b86b5c" },
      { key: "gulf", title: "In the Gulf", color: "#8fb8d8" },
      { key: "splashdown", title: "Splashed down", color: "#a9c8e0" },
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
  worldGroups: new Set(["weather", "sea", "planet"]),
  hiddenScenarios: new Set(),
  supercutScenario: "calm",

  createVehicle: (parent, options) => new SuperHeavyModel(parent, options),
  createSite: (environment) => new StarbaseSite(environment),

  look(p): WorldLook {
    const storm = num(p, "storm", 0);
    const waveHeight = num(p, "wave_height", 0.9) * (1 + storm);
    const T = num(p, "wave_period", 6);
    return {
      storm,
      rain: Math.max(num(p, "rain", 0), storm),
      wind: num(p, "wind_speed", 0),
      waveHeight,
      mars: false,
      // Most catches flew in the early morning.
      timeOfDay: 0.32,
      // The simulated train runs onshore (westward); two short decorative ones on top.
      waves: { trains: [[0.5 * waveHeight, T, 0], [0.08 + 0.05 * waveHeight, 2.3, 0.9], [0.05 + 0.03 * waveHeight, 1.6, -1.2]], direction: Math.PI, crest: waveHeight / 2 },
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

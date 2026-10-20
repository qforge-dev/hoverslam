// The Falcon 9 droneship landing, as a Mission for the shared viewer: what it simulates, draws, calls out
// and measures.

import { stormLook, type Mission, type ParamValues, type WaveTrainSpec, type WorldLook } from "@hoverslam/viewer";
import { MILESTONE_KINDS, droneshipMilestones } from "./milestones";
import { DroneshipSite } from "./scene/droneship";
import { Falcon9Model } from "./scene/falcon9";
import { DroneshipSimulator, FOOT_DROP, type DroneshipFrame, type DroneshipState } from "./sim/droneship";
import { DRONESHIP_PARAMS, type DroneshipParams } from "./sim/params";
import { DRONESHIP_VOCABULARY } from "./vocabulary";

const num = (p: ParamValues, name: string, fallback: number) => p[name] ?? fallback;

/** The four simulated wave trains of rocket/physics.py wave_trains, plus two short decorative ones. */
function waveTrains(p: ParamValues, mars: boolean): { trains: WaveTrainSpec[]; waveHeight: number } {
  const waveH = mars ? 0 : num(p, "wave_height", 0);
  const swellH = mars ? 0 : num(p, "swell_height", 0);
  const T = num(p, "wave_period", 8);
  return {
    waveHeight: waveH,
    trains: [
      [0.35 * waveH, T, 0], [0.2 * waveH, 0.77 * T, 0.4], [0.15 * waveH, 1.25 * T, -0.5], [0.4 * swellH, num(p, "swell_period", 14), 0.6],
      [mars ? 0 : 0.06 + 0.05 * waveH, 2.3, 1.1], [mars ? 0 : 0.04 + 0.03 * waveH, 1.6, -1.3],
    ],
  };
}

export const droneshipMission: Mission<DroneshipFrame, DroneshipState, DroneshipParams> = {
  brand: "LABQOAT / HOVERSLAM",
  simulator: new DroneshipSimulator(),
  paramNames: DRONESHIP_PARAMS,
  outcomes: [
    { name: "flying", banner: "", tone: "", effect: "none", tally: "" },
    { name: "landed", banner: "TOUCHDOWN CONFIRMED", tone: "good", effect: "none", tally: "landed" },
    { name: "crashed", banner: "RAPID UNSCHEDULED DISASSEMBLY", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "tipped", banner: "TIPPED OVER", tone: "bad", effect: "explode-low", tally: "exploded" },
    { name: "splashed", banner: "SPLASHDOWN — MISSED THE SHIP", tone: "bad", effect: "splash", tally: "splashed" },
    { name: "lost", banner: "LOSS OF CONTROL", tone: "bad", effect: "explode", tally: "lost" },
    { name: "timeout", banner: "OUT OF TIME", tone: "bad", effect: "none", tally: "" },
  ],
  tallies: [
    { key: "exploded", label: "Exploded", tone: "bad", color: "#e58f7c" },
    { key: "splashed", label: "Splashed", tone: "sea", color: "#8fb8d8" },
    { key: "lost", label: "Lost control", tone: "warn", color: "#e9d29a" },
    { key: "landed", label: "Landed", tone: "good", color: "#b5d7b4" },
  ],
  // The returning booster's sonic boom as an attempt begins.
  attemptStart: { callout: "LANDING ATTEMPT START", sound: (sound, distance) => sound.sonicBoom(distance) },
  events: [
    { key: "startup", callout: "LANDING BURN STARTUP", happens: (p, f) => f.starting > 0.5 && p.starting < 0.5, sound: (s, d) => s.ignition(d) },
    { key: "relight", callout: "ENGINE RELIGHT", tone: "warn", happens: (p, f, c) => f.engine_on > 0.5 && p.engine_on < 0.5 && c.happened("cutoff") },
    { key: "cutoff", callout: "ENGINE CUTOFF", tone: "warn", happens: (p, f) => f.engine_on < 0.5 && p.engine_on > 0.5 && f.contacts < 0.5 },
    {
      key: "legs", once: true, callout: "LANDING LEGS DEPLOY", sound: (s, d) => s.legs(d),
      // When the pilot commands them; in recordings from before that, below ~350 m.
      happens: (p, f, c) => (f.legs !== undefined && !Number.isNaN(f.legs) ? f.legs > 0 && (p.legs ?? 0) <= 0 : c.height < 350),
    },
    { key: "legs-torn", once: true, callout: "LANDING LEGS TORN OFF", tone: "bad", happens: (p, f) => (f.legs ?? 0) < 0 && (p.legs ?? 0) >= 0 },
    { key: "gps", callout: "GPS SIGNAL LOST", tone: "warn", happens: (p, f) => f.gps_out > 0.5 && p.gps_out < 0.5 },
    {
      key: "touchdown", once: true, callout: "TOUCHDOWN", happens: (p, f) => f.contacts > 0.5 && p.contacts < 0.5,
      sound: (s, d, p, f) => s.touchdown(Math.abs(f.vz - p.vz) + Math.abs(f.vz), d),
    },
  ],
  milestones: { kinds: MILESTONE_KINDS, book: droneshipMilestones },
  learning: {
    outcomes: [
      { key: "landed", title: "Landed", color: "#b5d7b4" },
      { key: "crashed", title: "Crashed", color: "#e58f7c" },
      { key: "tipped", title: "Tipped over", color: "#d9a066" },
      { key: "splashed", title: "Missed the ship", color: "#8fb8d8" },
      { key: "lost", title: "Lost control", color: "#c3a6dd" },
      { key: "timeout", title: "Out of time", color: "#a3aca4" },
    ],
    metrics: [
      { key: "burn_altitude", title: "Landing burn starts", format: (v) => `${Math.round(v)} m`, color: "#e9d29a", better: "" },
      { key: "touchdown_speed", title: "Touchdown speed", format: (v) => `${v.toFixed(1)} m/s`, color: "#e58f7c", better: "lower is softer" },
      { key: "miss_distance", title: "Miss distance", format: (v) => `${v.toFixed(1)} m`, color: "#8fb8d8", better: "lower is better" },
      { key: "fuel_left", title: "Fuel left", format: (v) => `${Math.round(100 * v)}%`, color: "#7fc8c0", better: "higher is better" },
      { key: "flight_time", title: "Flight time", format: (v) => `${v.toFixed(1)} s`, color: "#f1f2e9", better: "" },
      { key: "ignitions", title: "Engine starts", format: (v) => v.toFixed(2), color: "#c3a6dd", better: "1 is a clean hoverslam" },
    ],
  },
  controls: DRONESHIP_VOCABULARY,
  startOnly: new Set(["fuel_mass", "max_ignitions", "rcs_gas", "thrust_misalignment", "com_offset", "microburst_chance"]),
  worldGroups: new Set(["weather", "sea", "planet"]),
  // The planet choice is hidden for now, and with it the Mars exam.
  hiddenScenarios: new Set(["mars"]),
  supercutScenario: "calm",
  // From the deck centre (three's frame, y up): on the bow corner 6 m above the deck, and on a support boat
  // about 400 m off, 4 m above the water.
  siteCameras: {
    site: { label: "Deck", offset: [40, 6, -22], frame: 150 },
    far: { label: "Boat", offset: [-320, 1, 260], frame: 120 },
  },

  createVehicle: (parent, options) => new Falcon9Model(parent, options),
  createSite: (environment) => new DroneshipSite(environment),

  look(p): WorldLook {
    const mars = num(p, "gravity", 9.81) < 5;
    const { trains, waveHeight } = waveTrains(p, mars);
    return {
      storm: mars ? 0 : stormLook(num(p, "wind_speed", 0), num(p, "gust_strength", 0), num(p, "wave_height", 0)),
      rain: num(p, "rain", 0),
      wind: num(p, "wind_speed", 0),
      waveHeight,
      mars,
      timeOfDay: 0.38,
      waves: { trains, direction: (num(p, "wave_direction", 0) * Math.PI) / 180, crest: waveHeight / 2 },
    };
  },

  readout(f, p) {
    return {
      altitude: Math.max(f.z - num(p, "com_height", 15) - FOOT_DROP - f.deck_z, 0),
      distanceToTarget: Math.hypot(f.x - f.deck_x, f.y - f.deck_y),
      gimbalRange: num(p, "gimbal_range", 5),
    };
  },

  airDensity: (f, p) => num(p, "air_density", 1.2) * Math.exp(-Math.max(f.z, 0) / num(p, "scale_height", 8500)),

  comHeight: (f, p) => (f?.com_z !== undefined && !Number.isNaN(f.com_z) ? f.com_z : num(p, "com_height", 15)),
};

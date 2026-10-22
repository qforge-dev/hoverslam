// What a mission plugs into the viewer: its simulator, how its vehicle and landing site are drawn, what
// its outcomes and flight events are called, and how its parameters read. Everything the viewer does
// (watching training, flying the model live, the supercut) works from this.

import type * as THREE from "three";
import type { MilestoneBook, MilestoneKind, Run, SuccessWords } from "@rud/data";
import type { CoreFrame, Policy, Simulator } from "@rud/sim";
import type { Sound } from "./audio";
import type { RecordingShot, SiteCameras } from "./cameras";
import type { Surface } from "./effects";
import type { Environment, WorldLook } from "./environment";
import type { Particles } from "./particles";
import type { SupercutFew } from "./supercut";
import type { Readout } from "./ui/hud";
import type { OutcomeSeries, StrategyMetric } from "./ui/learning-panel";
import type { Tone } from "./ui/announcer";
import type { ControlsVocabulary } from "./ui/world-controls";

/** Scenario or live parameters, by name. */
export type ParamValues = Readonly<Record<string, number>>;

export interface VehicleOptions {
  /** A simplified, translucent, tinted copy for other checkpoints. */
  ghost?: boolean;
  tint?: THREE.Color;
  opacity?: number;
}

export interface ThrusterPuff {
  position: THREE.Vector3;
  direction: THREE.Vector3;
}

/** A vehicle drawn from frames. Its group lives in the simulator frame (Environment.root). */
export interface VehicleModel<F extends CoreFrame> {
  readonly group: THREE.Group;
  /** The current length of its engine plume, m (where exhaust smoke forms). */
  readonly plumeLength: number;
  update(frame: F, dt: number, time: number, airDensity: number, params: ParamValues): void;
  /** Centre-of-mass height above the engine, m: the frame's origin. */
  setComHeight(height: number): void;
  /** Radius of the cluster of burning engines, m: the exhaust trail leaves from across it (absent: one engine). */
  readonly exhaustRadius?: number;
  /** The nozzle exit and the exhaust direction, in three's frame. */
  nozzle(out: THREE.Vector3): THREE.Vector3;
  exhaustDir(out: THREE.Vector3): THREE.Vector3;
  /** Cold-gas thruster puffs this frame. */
  thrusterPuffs(frame: F): ThrusterPuff[];
  /** A new attempt: e.g. legs folded again. */
  reset(): void;
  dispose(): void;
}

/** Where the vehicle lands, drawn and moved from frames. */
export interface LandingSite<F extends CoreFrame> {
  configure(params: ParamValues): void;
  update(frame: F, time: number): void;
  /** What lies below a point (three's frame): its deck or the water. */
  surfaceAt(point: THREE.Vector3): Surface;
  /** The site's centre, in three's frame. */
  anchor(out: THREE.Vector3): THREE.Vector3;
  /** The lowest the follow camera may go, three's y. */
  floor(): number;
  /** Per-frame effects, e.g. spray where waves hit a hull. */
  emitEffects(dt: number, smoke: Particles): void;
  /** The site is being placed (restart, new checkpoint): no effects from the jump. */
  resetEffects(): void;
}

/** How an attempt's outcome is announced and shown. */
export interface OutcomeSpec {
  readonly name: string;
  readonly banner: string;
  readonly tone: Tone;
  /** What happens to the vehicle: explodes (where it is, or a little lower on a deck), splashes, or stays. */
  readonly effect: "explode" | "explode-low" | "splash" | "none";
  /** Supercut tally it counts towards. */
  readonly tally: string;
}

/** A supercut tally: outcomes counted together, e.g. crashed and tipped as "Exploded". */
export interface TallySpec {
  readonly key: string;
  readonly label: string;
  readonly tone: string;
  readonly color: string;
}

export interface EventContext {
  /** Height of the vehicle's lowest point above the target, m. */
  readonly height: number;
  /** Whether an event with this key already happened in this attempt. */
  happened(key: string): boolean;
}

/** A moment of a flight the viewer calls out (and maybe plays a sound for), on the frame it happens. */
export interface FlightEvent<F extends CoreFrame> {
  readonly key: string;
  /** Only the first time in an attempt. */
  readonly once?: boolean;
  happens(prev: F, frame: F, context: EventContext): boolean;
  readonly callout?: string;
  readonly tone?: Tone;
  sound?(sound: Sound, distance: number, prev: F, frame: F): void;
}

export interface Mission<F extends CoreFrame, S, P extends ParamValues> {
  /** Shown on videos, e.g. "LABQOAT / HOVERSLAM". */
  readonly brand: string;
  readonly simulator: Simulator<S, F, P>;
  /**
   * The pilot Test the model flies, from the run's trained one: a mission whose simulator holds a second learned pilot
   * (Super Heavy's tower) loads it here and may fly the first differently alongside it. The trained one when left out.
   */
  readonly preparePilot?: (run: Run, policy: Policy) => Promise<Policy>;
  /** The parameter names the simulator needs (checked against params.json). */
  readonly paramNames: readonly string[];
  /** Indexed by outcome code. */
  readonly outcomes: readonly OutcomeSpec[];
  /** How the mission names success (landing, when left out). */
  readonly success?: SuccessWords;
  readonly tallies: readonly TallySpec[];
  /** Called out (and maybe heard) as an attempt begins. */
  readonly attemptStart: { readonly callout: string; sound?(sound: Sound, distance: number): void };
  readonly events: readonly FlightEvent<F>[];
  readonly milestones: { readonly kinds: Readonly<Record<string, MilestoneKind>>; readonly book: MilestoneBook };
  readonly learning: { readonly outcomes: readonly OutcomeSeries[]; readonly metrics: readonly StrategyMetric[] };
  readonly controls: ControlsVocabulary;
  /** Parameters that apply only when a new attempt is launched. */
  readonly startOnly: ReadonlySet<string>;
  /** Parameter groups whose change redraws the world (weather, sea...). */
  readonly worldGroups: ReadonlySet<string>;
  /** Scenarios left out of the pickers. */
  readonly hiddenScenarios: ReadonlySet<string>;
  /** The scenario the supercut prefers. */
  readonly supercutScenario: string;
  /**
   * Whether the supercut also shows a few landings before the best model's (the first ever and two in between);
   * true when left out. Off where a single catch point would crowd them on top of the one it ends on.
   */
  readonly supercutLandings?: boolean;
  /** Outcomes the supercut leaves out of its failures, e.g. those that end on the landing site's own structure. */
  readonly supercutLeavesOut?: ReadonlySet<number>;
  /** Outcomes the supercut shows only a few failures of, so they don't crowd the site; the others fill the rest. */
  readonly supercutFew?: SupercutFew;
  /** How close (m) a failure may come to where the best model lands; closer ones are left out. No limit when left out. */
  readonly supercutClearance?: number;
  /** Who learns, under the video's headline; "one AI pilot learning" when left out. */
  readonly supercutPilots?: string;
  /** The landing site's two cameras (keys 3 and 4); standard ones when left out. */
  readonly siteCameras?: SiteCameras;
  /** Shots of its own the supercut's recording cuts to, timed from the best model's landing; none when left out. */
  readonly recordingShots?: readonly RecordingShot[];
  createVehicle(parent: THREE.Object3D, options?: VehicleOptions): VehicleModel<F>;
  createSite(environment: Environment): LandingSite<F>;
  /** How a scenario looks. */
  look(params: ParamValues): WorldLook;
  /** The telemetry's reading of a frame. */
  readout(frame: F, params: ParamValues): Readout;
  /** Air density at the vehicle, kg/m³. */
  airDensity(frame: F, params: ParamValues): number;
  /** Centre-of-mass height for a frame: recorded, else from the parameters. */
  comHeight(frame: F | null, params: ParamValues): number;
}

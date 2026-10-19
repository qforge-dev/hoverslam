// What every mission's simulator and recordings share, so the viewer can replay and fly any of them.

/** Attempt outcome codes: 0 while flying; each mission names the rest. */
export const FLYING = 0;

/**
 * One moment of a flight, as recorded by the training exams and produced by a live simulator, in the
 * simulator frame (z up, metres, seconds, simulator-defined units for commands).
 */
export interface CoreFrame {
  x: number;
  y: number;
  z: number;
  qw: number;
  qx: number;
  qy: number;
  qz: number;
  vx: number;
  vy: number;
  vz: number;
  /** Throttle times engine on, 0..1. */
  thrust: number;
  engine_on: number;
  starting: number;
  /** Engine deflection as a share of its range, -1..1. */
  gimbal_x: number;
  gimbal_y: number;
  fin_x: number;
  fin_y: number;
  rcs_x: number;
  rcs_y: number;
  rcs_z: number;
  /** Propellant left as a share of the start, 0..1. */
  fuel: number;
  wind_x: number;
  wind_y: number;
  wind_z: number;
  contacts: number;
  value: number;
  confidence: number;
  t: number;
  outcome: number;
  gps_out: number;
  /** The frame's step number within the attempt. */
  index: number;
  /** Whether the attempt has ended at this frame. */
  ended: boolean;
}

export const CORE_FIELDS = [
  "x", "y", "z", "qw", "qx", "qy", "qz", "vx", "vy", "vz", "thrust", "engine_on", "starting", "gimbal_x", "gimbal_y",
  "fin_x", "fin_y", "rcs_x", "rcs_y", "rcs_z", "fuel", "wind_x", "wind_y", "wind_z", "contacts", "value", "confidence",
  "t", "outcome", "gps_out",
] as const satisfies readonly (keyof CoreFrame)[];

/** A live flight simulator: a JavaScript twin of a mission's training environment. */
export interface Simulator<State, Frame extends CoreFrame, P> {
  /** Seconds between flight-computer decisions. */
  readonly controlDt: number;
  /** A new attempt with these parameters. */
  reset(params: P): State;
  /** What the flight computer sees at the start of an attempt. */
  firstObservation(state: State): readonly number[];
  /** One control step; returns the (sensor-delayed) observation the flight computer sees next. */
  step(state: State, action: readonly number[], params: P): readonly number[];
  /** The state as a frame, the same shape the recordings have. */
  frameOf(state: State, params: P, action: readonly number[] | null, value: number, confidence: number): Frame;
  /** 0 (FLYING) or the mission's outcome code. */
  outcome(state: State): number;
}

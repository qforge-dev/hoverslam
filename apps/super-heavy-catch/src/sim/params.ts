// The catch mission's parameters: a table of specs (generated from the Python parameter table,
// training/catch/params.py, into public/params.json) and the names the simulator needs. Every parameter any phase
// of the plan needs is there from the start: a pilot is trained against this table, and adding a parameter
// afterwards would mean training from scratch.

import { ParamTable, type ParamSpec, type Params } from "@hoverslam/sim";
import specs from "../../public/params.json";

export const CATCH_SPECS: readonly ParamSpec[] = specs as ParamSpec[];

export const CATCH_PARAMS = [
  "gravity", "air_density", "scale_height",
  "wind_speed", "wind_direction", "wind_shear", "wind_veer", "gust_strength", "gust_timescale", "turbulence", "updraft",
  "microburst_chance", "microburst_strength", "storm", "rain", "wave_height", "wave_period",
  "dry_mass", "propellant", "com_offset", "slosh_damping", "drag_coefficient",
  "max_thrust", "isp", "min_throttle", "throttle_lag", "gimbal_range", "gimbal_rate", "thrust_misalignment", "ignition_delay",
  "max_ignitions", "relight_failure", "engine_out_chance", "thrust_noise", "ullage_min",
  "grid_fin_authority", "fin_rate", "fin_stall_angle",
  "arm_close_time", "carriage_speed", "tower_sensor_noise", "tower_latency", "tower_actuator_noise", "tower_wake",
  "rail_stiffness", "rail_damping", "rail_stroke", "rail_friction", "bumper_stiffness", "catch_hold_time", "catch_abort_chance",
  "splashdown_speed", "catch_sink_speed", "catch_drift_speed", "catch_tilt", "catch_rate", "pin_crush_speed",
  "start_altitude", "start_speed", "start_offset", "start_bearing", "start_lateral_speed", "start_tilt", "start_spin", "start_roll",
  "gps_noise", "velocity_noise", "attitude_noise", "sensor_latency", "gps_dropout", "gyro_bias", "accel_bias", "actuator_noise",
] as const;

export type CatchParam = (typeof CATCH_PARAMS)[number];
export type CatchParams = Params<CatchParam>;

export const CATCH_TABLE = new ParamTable(CATCH_SPECS, CATCH_PARAMS);

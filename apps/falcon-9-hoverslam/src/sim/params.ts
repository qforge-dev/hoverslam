// The droneship mission's parameters, as in training/rocket/params.py (public/params.json is generated from
// it). The simulator needs every one of these names; ParamTable checks the table has them.

import type { Params } from "@hoverslam/sim";

export const DRONESHIP_PARAMS = [
  "gravity", "air_density", "scale_height",
  "wind_speed", "wind_direction", "wind_shear", "wind_veer", "gust_strength", "gust_timescale", "turbulence", "updraft",
  "microburst_chance", "microburst_strength",
  "storm", "rain",
  "wave_height", "wave_period", "wave_direction", "swell_height", "swell_period",
  "ship_roll_period", "ship_heave_period", "ship_damping", "ship_drift", "ship_station_error", "deck_half_width", "deck_friction",
  "dry_mass", "fuel_mass", "com_height", "com_offset", "slosh_fraction", "slosh_damping", "drag_coefficient",
  "leg_stiffness", "leg_damping", "leg_deploy_time", "leg_max_q", "leg_crush_speed", "leg_side_speed", "leg_touch_tilt",
  "max_thrust", "min_throttle", "throttle_lag", "gimbal_range", "gimbal_rate", "thrust_misalignment", "isp", "ignition_delay",
  "max_ignitions", "thrust_noise",
  "grid_fin_authority", "fin_rate", "fin_stall_angle", "rcs_thrust", "rcs_gas",
  "start_altitude", "start_speed", "start_offset", "start_lateral_speed", "start_tilt", "start_spin",
  "gps_noise", "velocity_noise", "attitude_noise", "sensor_latency", "gps_dropout", "gyro_bias", "accel_bias", "actuator_noise",
] as const;

export type DroneshipParam = (typeof DRONESHIP_PARAMS)[number];
export type DroneshipParams = Params<DroneshipParam>;

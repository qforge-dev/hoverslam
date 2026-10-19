// The catch mission's parameters: what the world, the booster and the tower are like, with the range training
// draws from. Every parameter any phase of the plan needs is here from the start, those of later phases marked
// "(Phase 2)" and unused until then: a pilot is trained against this table, and adding a parameter afterwards
// would mean training from scratch. Until the Python twin exists (conversation 2 of the plan) this table is the source; the twin's
// params.py will then generate public/params.json from the same rows, as Falcon 9's does. The "§" in each help
// text is the RESEARCH.md section the nominal value comes from.

import { ParamTable, type ParamSpec, type Params } from "@hoverslam/sim";

const spec = (name: string, group: string, unit: string, nominal: number, easy: number, lo: number, hi: number, help: string): ParamSpec => ({
  name, group, unit, nominal, easy, lo, hi, help,
});

export const CATCH_SPECS: readonly ParamSpec[] = [
  spec("gravity", "planet", "m/s²", 9.81, 9.81, 9.81, 9.81, "Surface gravity"),
  spec("air_density", "planet", "kg/m³", 1.18, 1.18, 1.1, 1.25, "Air density at sea level: warm, humid Gulf coast air (§7)"),
  spec("scale_height", "planet", "m", 8500, 8500, 7500, 9500, "How fast the air thins with altitude"),

  spec("wind_speed", "wind", "m/s", 5, 0, 0, 15, "Mean wind 10 m above the ground: the onshore sea breeze (§7)"),
  spec("wind_direction", "wind", "deg", 135, 135, 0, 360, "Where the wind blows towards, from east anticlockwise: 135 is from the south-east (§7)"),
  spec("wind_shear", "wind", "-", 0.14, 0.14, 0.08, 0.3, "Power-law exponent: how much stronger wind gets aloft"),
  spec("wind_veer", "wind", "deg/km", 0, 0, -40, 40, "How much the wind direction turns per km of altitude"),
  spec("gust_strength", "wind", "m/s", 1, 0, 0, 6, "Spread of slow horizontal gusts"),
  spec("gust_timescale", "wind", "s", 3, 3, 1, 8, "How long a gust lasts"),
  spec("turbulence", "wind", "m/s", 0.3, 0, 0, 2, "Fast, small 3D buffeting, more in the tower's wake"),
  spec("updraft", "wind", "m/s", 0, 0, 0, 2, "Spread of slow vertical air currents"),
  spec("microburst_chance", "wind", "-", 0, 0, 0, 0.1, "Chance of a violent downdraft: catches are not attempted in storms (§7)"),
  spec("microburst_strength", "wind", "m/s", 12, 12, 6, 20, "Downdraft speed at the core of a microburst"),
  spec("storm", "weather", "0-1", 0, 0, 0, 0.5, "Master knob: scales gusts, turbulence, waves and rain"),
  spec("rain", "weather", "0-1", 0, 0, 0, 1, "Noisier sensors"),
  spec("wave_height", "sea", "m", 0.9, 0, 0, 2.5, "Significant wave height in the Gulf off Boca Chica (§10)"),
  spec("wave_period", "sea", "s", 6, 6, 4, 9, "Period of the waves (§10, estimated)"),

  spec("dry_mass", "booster", "kg", 266000, 266000, 245000, 285000, "Empty booster after the hot-stage ring is jettisoned (§2)"),
  spec("propellant", "booster", "kg", 75000, 110000, 55000, 110000, "Landing propellant at the start, estimated from the landing burn's Δv (§2)"),
  spec("com_offset", "booster", "m", 0.05, 0, 0, 0.15, "Sideways offset of the centre of mass"),
  spec("slosh_damping", "booster", "-", 0.05, 0.1, 0.02, 0.12, "Damping ratio of slosh: tank baffles, unpublished (§2)"),
  spec("drag_coefficient", "booster", "-", 1.0, 1.0, 0.8, 1.25, "Body drag coefficient falling engines first, fitted to the landing-burn speed (§4)"),

  spec("max_thrust", "engine", "N", 2256000, 2256000, 2150000, 2300000, "Sea-level thrust of one Raptor 2, 230 tf (§3)"),
  spec("isp", "engine", "s", 327, 327, 320, 335, "Sea-level specific impulse of Raptor 2 (§3)"),
  spec("min_throttle", "engine", "-", 0.4, 0.4, 0.4, 0.5, "Lowest throttle: three engines at 40% about hold the empty booster (§3)"),
  spec("throttle_lag", "engine", "s", 0.3, 0.2, 0.2, 0.6, "Time constant of throttle response (§3, estimated)"),
  spec("gimbal_range", "engine", "deg", 15, 15, 12, 15, "Largest deflection of a gimballed engine (§3)"),
  spec("gimbal_rate", "engine", "deg/s", 20, 25, 10, 25, "How fast the gimballed engines swivel (§3, estimated)"),
  spec("thrust_misalignment", "engine", "deg", 0.1, 0, 0, 0.4, "Fixed error in where the engines point"),
  spec("ignition_delay", "engine", "s", 2, 1.5, 1.5, 3, "Time from a ring's start command to thrust (§3, estimated)"),
  spec("max_ignitions", "engine", "count", 2, 3, 1, 3, "Starts each ring has left for this attempt (§3)"),
  spec("relight_failure", "engine", "-", 0.03, 0, 0, 0.2, "Chance each engine fails to light: 1 of 13 on Flight 8 (§6)"),
  spec("engine_out_chance", "engine", "-", 0.05, 0, 0, 0.5, "Chance a lit engine shuts down during the burn (§6)"),
  spec("thrust_noise", "engine", "-", 0.01, 0, 0, 0.03, "Random thrust fluctuation"),
  spec("ullage_min", "engine", "m/s²", 0.5, 0.3, 0.3, 1.5, "Settling push along the stage needed to start engines (§3, estimated)"),

  spec("grid_fin_authority", "controls", "x", 1, 1.1, 0.7, 1.3, "Grid fin effectiveness (§5)"),
  spec("fin_rate", "controls", "1/s", 2, 3, 1, 3, "How fast the fins reach their commanded angle (§5, estimated)"),
  spec("fin_stall_angle", "controls", "deg", 22, 24, 18, 26, "Grid fin angle to the airflow where lift breaks down"),

  spec("arm_close_time", "tower", "s", 6, 4, 4, 10, "Time for an arm to swing from fully open to closed (§8, estimated)"),
  spec("carriage_speed", "tower", "m/s", 0.25, 0.4, 0.2, 0.5, "Fastest the carriage climbs or descends: 120 m in 7 to 9 min (§8)"),
  spec("tower_sensor_noise", "tower", "m", 0.05, 0, 0, 0.3, "Noise of the tower's measurement of the booster (§8, estimated)"),
  spec("tower_latency", "tower", "s", 0.1, 0, 0, 0.2, "Delay before the tower's measurements reach its computer"),
  spec("tower_actuator_noise", "tower", "-", 0.01, 0, 0, 0.05, "Noise added to every arm and carriage command"),
  spec("tower_wake", "tower", "-", 0.3, 0, 0, 0.6, "Share of the wind the tower's lattice takes away just behind it (§8, estimated)"),
  spec("rail_stiffness", "tower", "N/m", 7e6, 7e6, 3e6, 1.5e7, "Spring of each rail's shock absorber under a pin (Phase 2; §9, estimated)"),
  spec("rail_damping", "tower", "N·s/m", 1e6, 1e6, 5e5, 2e6, "Damping of each rail's shock absorber (Phase 2; §9, estimated)"),
  spec("rail_stroke", "tower", "m", 0.85, 0.85, 0.6, 1.0, "Travel of each rail's shock absorber (Phase 2; §9)"),
  spec("rail_friction", "tower", "-", 0.3, 0.3, 0.15, 0.5, "Friction of a pin sliding along its rail (Phase 2; §9, estimated)"),
  spec("bumper_stiffness", "tower", "N/m", 2e6, 2e6, 1e6, 4e6, "Spring of the bumpers where an arm meets the skin (Phase 2; §9, estimated)"),
  spec("catch_hold_time", "tower", "s", 3, 2, 2, 5, "Time the booster must rest on the rails to count as caught (Phase 2)"),
  spec("catch_abort_chance", "tower", "-", 0, 0, 0, 0.3, "Chance the catch is called off and the booster must splash down offshore: Flight 6 (§6)"),
  spec("splashdown_speed", "tower", "m/s", 5, 8, 3, 8, "Fastest touchdown on the water that counts as a soft splashdown (§6, estimated)"),
  spec("catch_sink_speed", "tower", "m/s", 1.5, 2.5, 1, 2.5, "Fastest sink of the catch pins onto the rails that the arms' dampers absorb (§9, estimated)"),
  spec("catch_drift_speed", "tower", "m/s", 1.5, 2, 1, 2, "Fastest sideways speed at contact for the pins to stay on the rails (§9, estimated)"),
  spec("catch_tilt", "tower", "deg", 3, 5, 2, 5, "Largest lean at contact (§9, estimated)"),
  spec("catch_rate", "tower", "deg/s", 3, 5, 2, 5, "Largest turning rate at contact (§9, estimated)"),
  spec("pin_crush_speed", "tower", "m/s", 4, 6, 3, 6, "Sink speed onto the rails that breaks a catch pin (§9, estimated)"),

  spec("start_altitude", "start", "m", 7000, 3000, 3000, 8000, "Height of the booster's base at the start, about 20 s before the landing burn (§4)"),
  spec("start_speed", "start", "m/s", 340, 220, 220, 400, "Descent speed at the start: about Mach 1 (§4)"),
  spec("start_offset", "start", "m", 1500, 200, 200, 3000, "Horizontal distance offshore from the catch point (§4, §10, estimated)"),
  spec("start_bearing", "start", "deg", 0, 0, -40, 40, "Bearing of the start from the tower, from east anticlockwise: the Gulf is east (§10)"),
  spec("start_lateral_speed", "start", "m/s", 20, 0, 0, 60, "Horizontal speed at the start"),
  spec("start_tilt", "start", "deg", 3, 0, 0, 10, "Tilt from vertical at the start"),
  spec("start_spin", "start", "deg/s", 0.5, 0, 0, 3, "Tumble rate at the start"),
  spec("start_roll", "start", "deg", 10, 0, 0, 90, "Roll error at the start: how far the catch pins are turned from facing the arms"),

  spec("gps_noise", "sensors", "m", 0.3, 0, 0, 3, "Position measurement noise"),
  spec("velocity_noise", "sensors", "m/s", 0.1, 0, 0, 0.8, "Velocity measurement noise"),
  spec("attitude_noise", "sensors", "deg", 0.1, 0, 0, 1, "Attitude measurement noise"),
  spec("sensor_latency", "sensors", "s", 0.05, 0, 0, 0.2, "Delay before measurements reach the computer"),
  spec("gps_dropout", "sensors", "1/s", 0, 0, 0, 0.05, "Rate of losing position fixes for a few seconds"),
  spec("gyro_bias", "sensors", "deg/s", 0.05, 0, 0, 0.3, "Constant error of the rate gyros, different every flight"),
  spec("accel_bias", "sensors", "m/s²", 0.02, 0, 0, 0.2, "Constant error of the accelerometers, different every flight"),
  spec("actuator_noise", "sensors", "-", 0.01, 0, 0, 0.08, "Noise added to every actuator command"),
];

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

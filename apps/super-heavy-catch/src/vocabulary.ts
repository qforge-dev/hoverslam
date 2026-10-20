// How the catch mission's parameters read in the test-mode world controls.

import type { ControlsVocabulary, WordScale } from "@hoverslam/viewer";

const BEAUFORT: WordScale = [[0.5, "Calm"], [1.6, "Light air"], [3.4, "Light breeze"], [5.5, "Gentle breeze"], [8, "Moderate breeze"], [10.8, "Fresh breeze"], [13.9, "Strong breeze"], [17.2, "Near gale"], [Infinity, "Gale"]];
const COMPASS = ["east", "north-east", "north", "north-west", "west", "south-west", "south", "south-east"];

export const CATCH_VOCABULARY: ControlsVocabulary = {
  groups: ["wind", "weather", "booster", "engine", "controls", "tower", "sensors", "start"],
  openGroups: ["wind", "weather", "tower"],
  titles: {
    storm: "Storm", rain: "Rain", air_density: "Air density", scale_height: "Atmosphere height", wind_shear: "Wind shear",
    wind_veer: "Wind turning with height", gust_strength: "Gusts", gust_timescale: "Gust length", turbulence: "Turbulence",
    updraft: "Updrafts", microburst_chance: "Microburst chance", microburst_strength: "Microburst strength",
    dry_mass: "Empty mass", propellant: "Propellant at start", com_offset: "Centre of mass offset", slosh_damping: "Slosh baffles",
    drag_coefficient: "Drag", max_thrust: "Raptor thrust", isp: "Raptor efficiency (Isp)", min_throttle: "Lowest throttle",
    throttle_lag: "Throttle lag", gimbal_range: "Engine gimbal", gimbal_rate: "Gimbal speed", thrust_misalignment: "Engine misalignment",
    ignition_delay: "Engine start time", max_ignitions: "Starts per ring", relight_failure: "Engines failing to light",
    engine_out_chance: "Engine out in flight", thrust_noise: "Thrust jitter", ullage_min: "Settling needed to start",
    grid_fin_authority: "Grid fin power", fin_rate: "Grid fin speed", fin_stall_angle: "Grid fin stall angle",
    arm_close_time: "Arm closing time", carriage_speed: "Carriage speed", tower_sensor_noise: "Tower tracking noise",
    tower_latency: "Tower delay", tower_actuator_noise: "Tower actuator noise", tower_wake: "Tower wake",
    rail_stiffness: "Rail springs", rail_damping: "Rail shock absorbers", rail_stroke: "Rail travel", rail_friction: "Rail friction",
    bumper_stiffness: "Bumper springs", catch_hold_time: "Hold to count as caught", catch_abort_chance: "Catch called off",
    set_down_speed: "Set down softly below", catch_sink_speed: "Sink onto the rails up to", catch_drift_speed: "Drift at contact up to",
    catch_tilt: "Lean at contact up to", catch_rate: "Turning at contact up to", pin_crush_speed: "Pins break above",
    start_altitude: "Start height", start_speed: "Start descent speed", start_offset: "Start distance out",
    start_bearing: "Start bearing", start_lateral_speed: "Start sideways speed", start_tilt: "Start tilt", start_spin: "Start tumble",
    start_roll: "Start roll error", gps_noise: "GPS noise", velocity_noise: "Velocity noise", attitude_noise: "Attitude noise",
    sensor_latency: "Sensor delay", gps_dropout: "GPS dropouts", gyro_bias: "Gyro bias", accel_bias: "Accelerometer bias", actuator_noise: "Actuator noise",
  },
  compasses: {
    wind_direction: { title: "Wind", magnitude: "wind_speed", from: true },
    start_bearing: { title: "Comes from", magnitude: "start_offset", from: false },
  },
  words: {
    wind_speed: BEAUFORT,
    storm: [[0.05, "Off"], [0.3, "Squally"], [Infinity, "Stormy"]],
    rain: [[0.05, "Dry"], [0.3, "Drizzle"], [0.65, "Rain"], [Infinity, "Downpour"]],
    turbulence: [[0.05, "Smooth"], [1, "Light"], [Infinity, "Moderate"]],
    gust_strength: [[0.05, "None"], [3, "Light"], [Infinity, "Strong"]],
  },
  percent: new Set(["min_throttle", "thrust_noise", "actuator_noise", "relight_failure", "engine_out_chance", "catch_abort_chance", "tower_wake", "tower_actuator_noise", "microburst_chance"]),
  formats: {
    max_ignitions: (v) => (v === 1 ? "One start" : `${v} starts`),
    wind_veer: (v) => (Math.abs(v) < 0.5 ? "Steady" : `${v > 0 ? "↺ left" : "↻ right"} ${Math.abs(v).toFixed(0)}°/km`),
    gps_dropout: (v) => (v < 1e-4 ? "Never" : `Every ~${Math.round(1 / v)} s`),
  },
  notes: {
    max_ignitions: "Starts left for each of the two rings that can relight: the 3 centre and 10 inner Raptors. Block 1's outer 20 are started from the ground and cannot relight.",
    catch_abort_chance: "With the catch called off (as on Flight 6) the arms stay open and the booster must set down softly at the abort site on land, 1 km east of the tower. The real aborts ditch in the Gulf, which is not simulated here.",
  },
  // The world's x axis points east.
  sideOf: (deg) => COMPASS[Math.round((((deg % 360) + 360) % 360) / 45) % 8] ?? "",
};

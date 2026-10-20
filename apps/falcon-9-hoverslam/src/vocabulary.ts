// How the droneship mission's parameters read in the test-mode world controls.

import type { ControlsVocabulary, WordScale } from "@hoverslam/viewer";

const BEAUFORT: WordScale = [[0.5, "Calm"], [1.6, "Light air"], [3.4, "Light breeze"], [5.5, "Gentle breeze"], [8, "Moderate breeze"], [10.8, "Fresh breeze"], [13.9, "Strong breeze"], [17.2, "Near gale"], [20.8, "Gale"], [24.5, "Strong gale"], [28.5, "Storm"], [Infinity, "Violent storm"]];
const SEA_STATE: WordScale = [[0.05, "Glassy"], [0.1, "Rippled"], [0.5, "Smooth"], [1.25, "Slight"], [2.5, "Moderate"], [4, "Rough"], [6, "Very rough"], [9, "High"], [Infinity, "Phenomenal"]];

const SIDES = ["ahead of the ship", "the ship's front-left", "the ship's left", "the ship's back-left", "behind the ship", "the ship's back-right", "the ship's right", "the ship's front-right"];

export const DRONESHIP_VOCABULARY: ControlsVocabulary = {
  // The planet choice is hidden for now; presets such as Mars still set gravity and air.
  groups: ["wind", "weather", "sea", "booster", "engine", "controls", "sensors", "start"],
  openGroups: ["wind", "weather", "sea"],
  titles: {
    storm: "Storm", rain: "Rain", air_density: "Air density", scale_height: "Atmosphere height",
    wind_shear: "Wind shear", wind_veer: "Wind turning with height",
    gust_strength: "Gusts", gust_timescale: "Gust length", turbulence: "Turbulence", updraft: "Updrafts",
    microburst_chance: "Microburst chance", microburst_strength: "Microburst strength",
    wave_period: "Wave period", swell_height: "Swell", swell_period: "Swell period",
    ship_roll_period: "Ship roll period", ship_heave_period: "Ship heave period", ship_damping: "Ship damping",
    ship_drift: "Ship drift", ship_station_error: "Ship wander", deck_half_width: "Deck half-width",
    deck_friction: "Deck grip", dry_mass: "Empty mass", fuel_mass: "Fuel at start", com_height: "Centre of mass height",
    com_offset: "Centre of mass offset", slosh_fraction: "Sloshing fuel", slosh_damping: "Slosh baffles",
    drag_coefficient: "Drag", leg_stiffness: "Leg stiffness", leg_damping: "Leg shock absorbers",
    leg_deploy_time: "Leg deployment time", leg_max_q: "Legs survive airflow up to", leg_crush_speed: "Legs crush above", leg_side_speed: "Legs survive sliding up to", leg_touch_tilt: "Legs survive leaning up to", max_thrust: "Engine thrust", min_throttle: "Lowest throttle",
    throttle_lag: "Throttle lag", gimbal_range: "Engine gimbal", gimbal_rate: "Gimbal speed",
    thrust_misalignment: "Engine misalignment", isp: "Engine efficiency (Isp)", ignition_delay: "Ignition delay",
    max_ignitions: "Engine ignitions", thrust_noise: "Thrust jitter", grid_fin_authority: "Grid fin power",
    fin_rate: "Grid fin speed", fin_stall_angle: "Grid fin stall angle", rcs_thrust: "Thruster force", rcs_gas: "Thruster gas",
    start_altitude: "Start height", start_speed: "Start descent speed", start_offset: "Start distance from ship",
    start_lateral_speed: "Start sideways speed", start_tilt: "Start tilt", start_spin: "Start tumble",
    gps_noise: "GPS noise", velocity_noise: "Velocity noise", attitude_noise: "Attitude noise",
    sensor_latency: "Sensor delay", gps_dropout: "GPS dropouts", gyro_bias: "Gyro bias", accel_bias: "Accelerometer bias", actuator_noise: "Actuator noise",
  },
  compasses: {
    wind_direction: { title: "Wind", magnitude: "wind_speed", from: true },
    wave_direction: { title: "Waves", magnitude: "wave_height", from: false },
  },
  words: {
    wind_speed: BEAUFORT,
    wave_height: SEA_STATE,
    swell_height: [[0.05, "None"], [1, "Low"], [2, "Moderate"], [Infinity, "Heavy"]],
    storm: [[0.05, "Off"], [0.3, "Squally"], [0.6, "Stormy"], [0.85, "Severe"], [Infinity, "Violent"]],
    rain: [[0.05, "Dry"], [0.3, "Drizzle"], [0.65, "Rain"], [Infinity, "Downpour"]],
    turbulence: [[0.05, "Smooth"], [1, "Light"], [2, "Moderate"], [Infinity, "Severe"]],
    gust_strength: [[0.05, "None"], [3, "Light"], [6, "Strong"], [Infinity, "Violent"]],
  },
  percent: new Set(["slosh_fraction", "microburst_chance", "min_throttle", "thrust_noise", "actuator_noise", "deck_friction", "ship_damping"]),
  formats: {
    max_ignitions: (v) => (v === 1 ? "One shot" : `${v - 1} relight${v > 2 ? "s" : ""}`),
    wind_veer: (v) => (Math.abs(v) < 0.5 ? "Steady" : `${v > 0 ? "↺ left" : "↻ right"} ${Math.abs(v).toFixed(0)}°/km`),
    gps_dropout: (v) => (v < 1e-4 ? "Never" : `Every ~${Math.round(1 / v)} s`),
  },
  notes: {
    max_ignitions: "How many times the centre engine can be lit: igniter fluid is limited. Only the centre engine of nine fires for the landing, as on Falcon 9.",
  },
  planets: {
    Earth: { gravity: 9.81, air_density: 1.225, scale_height: 8500 },
    Mars: { gravity: 3.71, air_density: 0.02, scale_height: 11100 },
    Moon: { gravity: 1.62, air_density: 0, scale_height: 8500 },
  },
  // The droneship's bow points along the world's x axis.
  sideOf: (deg) => SIDES[Math.round((((deg % 360) + 360) % 360) / 45) % 8] ?? "",
};

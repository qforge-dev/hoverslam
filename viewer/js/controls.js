// The test-mode world controls. Each parameter gets the control that fits it: a compass that turns with
// the camera for directions, buttons for planets and counts, sliders that also say what a value means
// (Beaufort wind, sea state, storm and rain words) for the rest, every value in its natural unit.

const TITLES = {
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
  leg_crush_speed: "Legs crush above", max_thrust: "Engine thrust", min_throttle: "Lowest throttle",
  throttle_lag: "Throttle lag", gimbal_range: "Engine gimbal", gimbal_rate: "Gimbal speed",
  thrust_misalignment: "Engine misalignment", isp: "Engine efficiency (Isp)", ignition_delay: "Ignition delay",
  max_ignitions: "Engine ignitions", thrust_noise: "Thrust jitter", grid_fin_authority: "Grid fin power",
  fin_rate: "Grid fin speed", rcs_thrust: "Thruster force", rcs_gas: "Thruster gas",
  start_altitude: "Start height", start_speed: "Start descent speed", start_offset: "Start distance from ship",
  start_lateral_speed: "Start sideways speed", start_tilt: "Start tilt", start_spin: "Start tumble",
  gps_noise: "GPS noise", velocity_noise: "Velocity noise", attitude_noise: "Attitude noise",
  sensor_latency: "Sensor delay", gps_dropout: "GPS dropouts", actuator_noise: "Actuator noise",
};

// Directions get a compass, drawn with the magnitude they go with.
const COMPASSES = {
  wind_direction: { title: "Wind", magnitude: "wind_speed", from: true },
  wave_direction: { title: "Waves", magnitude: "wave_height", from: false },
};
const PAIRED = new Set(Object.values(COMPASSES).map((c) => c.magnitude));

const PLANETS = {
  Earth: { gravity: 9.81, air_density: 1.225, scale_height: 8500 },
  Mars: { gravity: 3.71, air_density: 0.02, scale_height: 11100 },
  Moon: { gravity: 1.62, air_density: 0, scale_height: 8500 },
};

const BEAUFORT = [[0.5, "Calm"], [1.6, "Light air"], [3.4, "Light breeze"], [5.5, "Gentle breeze"], [8, "Moderate breeze"], [10.8, "Fresh breeze"], [13.9, "Strong breeze"], [17.2, "Near gale"], [20.8, "Gale"], [24.5, "Strong gale"], [28.5, "Storm"], [Infinity, "Violent storm"]];
const SEA_STATE = [[0.05, "Glassy"], [0.1, "Rippled"], [0.5, "Smooth"], [1.25, "Slight"], [2.5, "Moderate"], [4, "Rough"], [6, "Very rough"], [9, "High"], [Infinity, "Phenomenal"]];
const WORDS = {
  wind_speed: BEAUFORT,
  wave_height: SEA_STATE,
  swell_height: [[0.05, "None"], [1, "Low"], [2, "Moderate"], [Infinity, "Heavy"]],
  storm: [[0.05, "Off"], [0.3, "Squally"], [0.6, "Stormy"], [0.85, "Severe"], [Infinity, "Violent"]],
  rain: [[0.05, "Dry"], [0.3, "Drizzle"], [0.65, "Rain"], [Infinity, "Downpour"]],
  turbulence: [[0.05, "Smooth"], [1, "Light"], [2, "Moderate"], [Infinity, "Severe"]],
  gust_strength: [[0.05, "None"], [3, "Light"], [6, "Strong"], [Infinity, "Violent"]],
};
const words = (scale, v) => scale.find(([limit]) => v < limit)[1];

const PERCENT = new Set(["slosh_fraction", "microburst_chance", "min_throttle", "thrust_noise", "actuator_noise", "deck_friction", "ship_damping"]);

const num = (v) => {
  const a = Math.abs(v);
  return a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : v.toFixed(2);
};

export function formatParam(p, v) {
  if (WORDS[p.name]) return `${words(WORDS[p.name], v)}${p.unit === "0-1" ? "" : ` · ${num(v)} ${p.unit}`}`;
  if (PERCENT.has(p.name)) return `${Math.round(v * 100)}%`;
  if (p.name === "max_ignitions") return v === 1 ? "One shot" : `${v - 1} relight${v > 2 ? "s" : ""}`;
  if (p.name === "wind_veer") return Math.abs(v) < 0.5 ? "Steady" : `${v > 0 ? "↺ left" : "↻ right"} ${Math.abs(v).toFixed(0)}°/km`;
  if (p.name === "gps_dropout") return v < 1e-4 ? "Never" : `Every ~${Math.round(1 / v)} s`;
  if (p.unit === "kg") return `${(v / 1000).toFixed(1)} t`;
  if (p.unit === "N") return `${(v / 1000).toFixed(v >= 1e5 ? 0 : 1)} kN`;
  if (p.unit === "N/m") return `${(v / 1000).toFixed(0)} kN/m`;
  if (p.unit === "N·s/m") return `${(v / 1000).toFixed(0)} kN·s/m`;
  if (p.unit === "x") return `×${v.toFixed(2)}`;
  if (p.unit === "-") return num(v);
  return `${num(v)} ${p.unit}`;
}

export function sliderRange(p) {
  if (p.unit === "deg" && p.hi >= 360) return [0, 360];
  const lo = Math.min(p.lo, p.nominal, p.easy), hi = Math.max(p.hi, p.nominal, p.easy);
  if (lo === hi) return [lo * 0.5, hi * 1.5 || 1];
  const span = hi - lo;
  if (lo < 0 && hi > 0) { const m = Math.max(-lo, hi) * 1.25; return [-m, m]; } // symmetric around zero
  return [lo >= 0 ? Math.max(0, lo - span * 0.25) : lo - span * 0.25, hi + span * 0.5];
}

// Where something comes from, relative to the droneship, whose bow points along the world's x axis.
function sideOfShip(deg) {
  const names = ["ahead of the ship", "the ship's front-left", "the ship's left", "the ship's back-left", "behind the ship", "the ship's back-right", "the ship's right", "the ship's front-right"];
  return names[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

const dial = (name) => `
  <svg class="dial" data-dial="${name}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0, 90, 180, 270].map((a) => `<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${a})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;

export class WorldControls {
  // table: the parameter list; P: the live values (mutated in place); onChange(name) after every change;
  // nextLaunch(name): whether a parameter only applies at the next launch.
  constructor(root, table, P, { onChange, nextLaunch }) {
    Object.assign(this, { root, table, P, onChange, nextLaunch });
    this.byName = Object.fromEntries(table.map((p) => [p.name, p]));
    this.view = 0; // the camera's heading in world degrees, so the compasses match the screen
    this.render();
  }

  render() {
    const groups = {};
    for (const p of this.table) (groups[p.group] ??= []).push(p);
    // The planet choice (planetRow) is hidden for now; presets such as Mars still set gravity and air.
    const order = ["wind", "weather", "sea", "booster", "engine", "controls", "sensors", "start"];
    // Keep the sections someone opened when the panel is drawn again (a new planet, a new preset).
    const shown = this.root.querySelector("details")
      ? new Set([...this.root.querySelectorAll("details[open]")].map((d) => d.dataset.group))
      : new Set(["wind", "weather", "sea"]);
    this.root.innerHTML = order.filter((g) => groups[g]).map((g) => {
      const ordered = [...groups[g]].sort((a, b) => !!COMPASSES[b.name] - !!COMPASSES[a.name]); // compasses first
      const rows = g === "planet" ? this.planetRow() : ordered.map((p) => this.row(p)).join("");
      return `<details data-group="${g}" ${shown.has(g) ? "open" : ""}><summary>${g}</summary>${rows}</details>`;
    }).join("");
    this.wire();
    this.refresh();
  }

  head(title, name, extra = "") {
    const later = this.nextLaunch(name) ? `<i title="Applies at the next launch">⟲</i>` : "";
    return `<div class="ctl-head"><span class="name">${title}${later}</span><span class="val" data-val="${name}">${extra}</span></div>`;
  }

  slider(p) {
    const [lo, hi] = sliderRange(p);
    const zero = lo < 0 && hi > 0 ? " bipolar" : "";
    return `<input type="range" class="${zero.trim()}" min="${lo}" max="${hi}" step="${(hi - lo) / 400}" value="${this.P[p.name]}" data-param="${p.name}" />`;
  }

  row(p) {
    if (PAIRED.has(p.name) || p.name === "gravity") return "";
    if (COMPASSES[p.name]) {
      const c = COMPASSES[p.name], m = this.byName[c.magnitude];
      return `<div class="ctl compass-row" title="${p.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${dial(p.name)}
        <div class="compass-side">${this.head(c.title, c.magnitude)}${this.slider(m)}<div class="sub" data-sub="${p.name}"></div></div>
      </div>`;
    }
    if (p.unit === "count") {
      const options = [];
      for (let v = Math.min(p.lo, p.nominal); v <= Math.max(p.hi, p.nominal); v++) options.push(v);
      const note = p.name === "max_ignitions"
        ? `<div class="sub">How many times the centre engine can be lit: igniter fluid is limited. Only the centre engine of nine fires for the landing, as on Falcon 9.</div>`
        : "";
      return `<div class="ctl" title="${p.help}">${this.head(TITLES[p.name] ?? p.name, p.name)}
        <div class="segmented" data-param="${p.name}">${options.map((v) => `<button data-value="${v}">${v}</button>`).join("")}</div>${note}</div>`;
    }
    const title = TITLES[p.name] ?? p.name.replaceAll("_", " ");
    return `<div class="ctl" title="${p.help}">${this.head(title, p.name)}${this.slider(p)}</div>`;
  }

  planetRow() {
    return `<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet", "gravity")}
      <div class="segmented" data-planet>${Object.keys(PLANETS).map((k) => `<button data-value="${k}">${k}</button>`).join("")}</div></div>
      ${["air_density", "scale_height"].map((n) => this.row(this.byName[n])).join("")}`;
  }

  wire() {
    this.root.querySelectorAll("input[type=range]").forEach((input) => {
      input.oninput = () => this.set(input.dataset.param, +input.value);
    });
    this.root.querySelectorAll(".segmented[data-param] button").forEach((b) => {
      b.onclick = () => { this.set(b.parentElement.dataset.param, +b.dataset.value); b.blur(); };
    });
    this.root.querySelectorAll("[data-planet] button").forEach((b) => {
      b.onclick = () => {
        for (const [k, v] of Object.entries(PLANETS[b.dataset.value])) this.set(k, v);
        this.render();
        b.blur();
      };
    });
    this.root.querySelectorAll("svg.dial").forEach((svg) => {
      const name = svg.dataset.dial;
      const drag = (e) => {
        const r = svg.getBoundingClientRect();
        const sx = e.clientX - (r.left + r.width / 2), sy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(sx, sy) < 3) return;
        // Screen angle counter-clockwise from up, then into the world frame the camera looks along.
        const rel = (Math.atan2(-sx, -sy) * 180) / Math.PI;
        // The arrow is where the wind blows and the waves roll towards, which is what the parameter holds.
        this.set(name, ((Math.round(rel + this.view) % 360) + 360) % 360);
      };
      svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); svg.classList.add("dragging"); drag(e); svg.onpointermove = drag; };
      svg.onpointerup = () => { svg.onpointermove = null; svg.classList.remove("dragging"); };
    });
  }

  set(name, value) {
    this.P[name] = value;
    this.refresh();
    this.onChange(name);
  }

  // Values, words, highlighted buttons and compass needles from the current parameters.
  refresh() {
    for (const el of this.root.querySelectorAll("[data-val]")) {
      const p = this.byName[el.dataset.val];
      // Beside a compass there is room for the number only; its words go on the line below.
      const paired = PAIRED.has(p.name);
      el.textContent = p.name === "gravity" ? `${this.P.gravity.toFixed(2)} m/s²` : paired ? `${num(this.P[p.name])} ${p.unit}` : formatParam(p, this.P[p.name]);
    }
    for (const input of this.root.querySelectorAll("input[type=range]")) {
      if (document.activeElement !== input) input.value = this.P[input.dataset.param];
    }
    for (const seg of this.root.querySelectorAll(".segmented[data-param]")) {
      seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.value === this.P[seg.dataset.param]));
    }
    const planet = Object.entries(PLANETS).find(([, v]) => Math.abs(v.gravity - this.P.gravity) < 0.05)?.[0];
    this.root.querySelectorAll("[data-planet] button").forEach((b) => b.classList.toggle("on", b.dataset.value === planet));
    for (const [name, c] of Object.entries(COMPASSES)) {
      const sub = this.root.querySelector(`[data-sub="${name}"]`);
      if (!sub) continue;
      const towards = this.P[name];
      const from = towards + 180;
      const strength = words(WORDS[c.magnitude], this.P[c.magnitude]);
      const still = this.P[c.magnitude] < 0.05;
      sub.textContent = still ? strength : c.from
        ? `${strength} from ${sideOfShip(from)}`
        : `${strength}, rolling in from ${sideOfShip(from)}`;
    }
    this.turn(this.view, true);
  }

  // Turn the compasses so their up is where the camera looks: the arrow then points the real way on screen.
  turn(viewDeg, force = false) {
    if (!force && Math.abs(viewDeg - this.view) < 0.2) return;
    this.view = viewDeg;
    for (const svg of this.root.querySelectorAll("svg.dial")) {
      const name = svg.dataset.dial, c = COMPASSES[name];
      const magnitude = this.byName[c.magnitude];
      const strength = Math.min(this.P[c.magnitude] / Math.max(magnitude.hi, 1e-6), 1);
      svg.querySelector(".ship").setAttribute("transform", `rotate(${viewDeg})`);
      svg.querySelector(".arrow").setAttribute("transform", `rotate(${viewDeg - this.P[name]}) scale(${0.55 + 0.45 * strength})`);
      svg.classList.toggle("still", strength < 0.02);
    }
  }
}

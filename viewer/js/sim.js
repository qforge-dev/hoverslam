// A line-by-line JavaScript port of rocket/physics.py and rocket/env.py, so a trained policy can fly
// live in the browser while the viewer changes the world under it. Keep the two in step.

export const LENGTH = 47.7, RADIUS = 1.83, LEG_SPAN = 9.0, FOOT_DROP = 1.2;
const FIN_AREA = 6.0, AXIAL_AREA = 12.0, LATERAL_AREA = LENGTH * 2 * RADIUS, CP_FRACTION = 0.62;
const DECK_HEIGHT = 3.0, G0 = 9.80665;
const PROPELLANT_HEIGHT = 13.8, SLOSH_PIVOT = 18.0, SLOSH_LENGTH = 1.0, SHIP_LENGTH_FACTOR = 1.75;
const PHYSICS_DT = 0.01, SUBSTEPS = 5, MAX_TIME = 60.0, LATENCY_SLOTS = 5;
export const CONTROL_DT = PHYSICS_DT * SUBSTEPS;
const FEET = [[LEG_SPAN, 0], [-LEG_SPAN, 0], [0, LEG_SPAN], [0, -LEG_SPAN]];
const OUT = { FLYING: 0, LANDED: 1, CRASHED: 2, TIPPED: 3, SPLASHED: 4, LOST: 5, TIMEOUT: 6 };

// ------------------------------------------------------------------ small vector helpers
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => Math.hypot(a[0], a[1], a[2]);
const mv = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];
const mtv = (m, v) => [m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2], m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2], m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2]];
const col = (m, j) => [m[0][j], m[1][j], m[2][j]];
const clamp = (x, lo, hi) => Math.min(Math.max(x, lo), hi);
const rad = (d) => (d * Math.PI) / 180;
let spare = null;
function randn() {
  if (spare !== null) { const s = spare; spare = null; return s; }
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  v = Math.random();
  const r = Math.sqrt(-2 * Math.log(u));
  spare = r * Math.sin(2 * Math.PI * v);
  return r * Math.cos(2 * Math.PI * v);
}

function quatToMat([w, x, y, z]) {
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}
function quatMul(a, b) {
  const [aw, ax, ay, az] = a, [bw, bx, by, bz] = b;
  return [aw * bw - ax * bx - ay * by - az * bz, aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw];
}

// ------------------------------------------------------------------ the sea
export const comHeightOf = (s, P) => (P.dry_mass * P.com_height + s.fuel * PROPELLANT_HEIGHT) / (P.dry_mass + s.fuel);

// Four deep-water wave trains (omega² = g k): three of wind sea around the wave direction, one swell.
export function waveTrains(P) {
  const storm = P.storm;
  const waveH = P.wave_height * (1 + storm), swellH = P.swell_height * (1 + 0.5 * storm);
  const T = P.wave_period;
  const amp = [0.35 * waveH, 0.2 * waveH, 0.15 * waveH, 0.4 * swellH];
  const periods = [T, 0.77 * T, 1.25 * T, P.swell_period];
  const heading = [0, 0.4, -0.5, 0.6].map((d) => rad(P.wave_direction) + d);
  return amp.map((a, i) => {
    const omega = (2 * Math.PI) / periods[i];
    return { amp: a, k: (omega * omega) / 9.81, omega, heading: heading[i] };
  });
}

export function seaLevel(x, y, t, s, P) {
  let z = 0;
  waveTrains(P).forEach((w, i) => {
    z += w.amp * Math.cos(w.k * (x * Math.cos(w.heading) + y * Math.sin(w.heading)) - w.omega * t + s.phases[i]);
  });
  return z;
}

function shipXY(t, s, P) {
  const fa = s.phases[4], fb = s.phases[5];
  const W = P.ship_station_error, wa = (2 * Math.PI) / 47, wb = (2 * Math.PI) / 61;
  const drift = [P.ship_drift * Math.cos(s.driftDir), P.ship_drift * Math.sin(s.driftDir)];
  return {
    xy: [drift[0] * t + W * Math.sin(wa * t + fa), drift[1] * t + W * Math.sin(wb * t + fb)],
    vxy: [drift[0] + W * wa * Math.cos(wa * t + fa), drift[1] + W * wb * Math.cos(wb * t + fb)],
  };
}

function shipForcing(t, s, P) {
  const { xy } = shipXY(t, s, P);
  const hw = P.deck_half_width, hl = SHIP_LENGTH_FACTOR * hw;
  const level = (dx, dy) => seaLevel(xy[0] + dx, xy[1] + dy, t, s, P);
  const bow = level(hl, 0), stern = level(-hl, 0), port = level(0, hw), starboard = level(0, -hw);
  return [(level(0, 0) + bow + stern + port + starboard) / 5, Math.atan((port - starboard) / (2 * hw)), Math.atan((stern - bow) / (2 * hl))];
}

const shipAtRest = (t, s, P) => { const [h, r, p] = shipForcing(t, s, P); return [h, 0, r, 0, p, 0]; };

function advanceShip(s, P, dt) {
  const target = shipForcing(s.t, s, P);
  const zeta = P.ship_damping;
  const wh = (2 * Math.PI) / P.ship_heave_period, wr = (2 * Math.PI) / P.ship_roll_period;
  const omegas = [wh, wr, wh * 1.1];
  for (let i = 0; i < 3; i++) {
    const pos = s.ship[2 * i], rate = s.ship[2 * i + 1];
    const acc = -(omegas[i] ** 2) * (pos - target[i]) - 2 * zeta * omegas[i] * rate;
    const newRate = rate + acc * dt;
    s.ship[2 * i + 1] = newRate;
    s.ship[2 * i] = pos + newRate * dt;
  }
}

export function deckAt(t, s, P) {
  const { xy, vxy } = shipXY(t, s, P);
  const [heave, heaveRate, roll, rollRate, pitch, pitchRate] = s.ship;
  const cr = Math.cos(roll), sr = Math.sin(roll), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const rotation = [ // ry @ rx
    [cp, sp * sr, sp * cr],
    [0, cr, -sr],
    [-sp, cp * sr, cp * cr],
  ];
  return {
    centre: [xy[0], xy[1], DECK_HEIGHT + heave], velocity: [vxy[0], vxy[1], heaveRate], rotation,
    angular: [rollRate, pitchRate, 0], roll, pitch, halfLength: SHIP_LENGTH_FACTOR * P.deck_half_width, halfWidth: P.deck_half_width,
  };
}

// ------------------------------------------------------------------ the air
const airDensity = (z, P) => P.air_density * Math.exp(-Math.max(z, 0) / P.scale_height);

export function windAt(z, t, s, P) {
  const storm = P.storm;
  const speed = (P.wind_speed + 8 * storm) * Math.min(Math.pow(Math.max(z, 1) / 10, P.wind_shear), 3);
  const heading = rad(P.wind_direction + (P.wind_veer * z) / 1000);
  const [active, start, direction] = s.micro;
  const phase = clamp((t - start) / 8, 0, 1);
  const burst = P.microburst_strength * active * Math.sin(Math.PI * phase) ** 2;
  return [
    speed * Math.cos(heading) + s.gust[0] + s.turb[0] + 0.4 * burst * Math.cos(direction),
    speed * Math.sin(heading) + s.gust[1] + s.turb[1] + 0.4 * burst * Math.sin(direction),
    s.updraft + s.turb[2] - burst,
  ];
}

function advanceWeather(s, P, dt) {
  const storm = P.storm;
  const ou = (x, tau, sigma) => { const a = Math.exp(-dt / tau); return x * a + sigma * Math.sqrt(1 - a * a) * randn(); };
  s.gust = s.gust.map((x) => ou(x, P.gust_timescale, P.gust_strength * (1 + 2 * storm)));
  s.turb = s.turb.map((x) => ou(x, 0.4, P.turbulence * (1 + 2 * storm)));
  s.updraft = ou(s.updraft, 6, P.updraft * (1 + storm));
}

// ------------------------------------------------------------------ the booster
function decode(action, P) {
  const a = action.map((x) => clamp(x + P.actuator_noise * randn(), -1, 1));
  const low = P.min_throttle;
  return {
    throttle: low + ((1 - low) * (a[1] + 1)) / 2,
    gimbal: [a[2] * rad(P.gimbal_range), a[3] * rad(P.gimbal_range)],
    fins: [a[4], a[5]],
    rcs: [a[6], a[7], a[8]],
  };
}

function engineLogic(s, action, P, dt) {
  const starting = s.igniteTimer > 0, running = s.engineOn > 0;
  const wantOn = action[0] > 0.3, wantOff = action[0] < -0.3;
  const canStart = wantOn && !running && !starting && s.ignitionsLeft > 0 && s.fuel > 0 && s.contacts === 0;
  let timer = canStart ? P.ignition_delay : s.igniteTimer;
  if (canStart) s.ignitionsLeft -= 1;
  const lit = timer > 0 && timer - dt <= 1e-4;
  timer = Math.max(timer - dt, 0);
  if (lit) { s.engineOn = 1; s.throttle = P.min_throttle; }
  if ((running && wantOff) || s.fuel <= 0 || s.contacts > 0) s.engineOn = 0;
  s.igniteTimer = timer;
}

function physicsStep(s, cmd, P) {
  const dt = PHYSICS_DT;
  const dry = P.dry_mass, mass = dry + s.fuel;
  const h = comHeightOf(s, P);
  const iLat = (dry * (3 * RADIUS ** 2 + LENGTH ** 2)) / 12 + dry * (P.com_height - h) ** 2 + s.fuel * (PROPELLANT_HEIGHT - h) ** 2;
  const iAx = 0.5 * mass * RADIUS ** 2;
  const inertia = [iLat, iLat, iAx];
  const rot = quatToMat(s.quat);
  const g = P.gravity;
  const [cx, cy] = s.comXY;

  s.throttle += (cmd.throttle - s.throttle) * (1 - Math.exp(-dt / P.throttle_lag));
  const maxStep = rad(P.gimbal_rate) * dt;
  s.gimbal = s.gimbal.map((x, i) => x + clamp(cmd.gimbal[i] - x, -maxStep, maxStep));
  s.fins = s.fins.map((x, i) => x + (cmd.fins[i] - x) * (1 - Math.exp(-dt * P.fin_rate)));

  let force = [0, 0, -mass * g];
  let torque = [0, 0, 0];

  const thrust = s.engineOn * (s.fuel > 0 ? 1 : 0) * s.throttle * P.max_thrust * (1 + P.thrust_noise * randn());
  const d = [Math.tan(s.gimbal[0]) + s.misalign[0], Math.tan(s.gimbal[1]) + s.misalign[1], 1];
  const thrustB = mul(d, thrust / norm(d));
  force = add(force, mv(rot, thrustB));
  torque = add(torque, cross([-cx, -cy, -h], thrustB));
  const burnt = Math.min((thrust / (P.isp * G0)) * dt, s.fuel);

  const air = airDensity(s.pos[2], P);
  const vAirB = mtv(rot, sub(s.vel, windAt(s.pos[2], s.t, s, P)));
  const speed = norm(vAirB) + 1e-6;
  const cd = P.drag_coefficient;
  const axial = -0.5 * air * cd * AXIAL_AREA * speed * vAirB[2];
  const lat = [-0.5 * air * cd * LATERAL_AREA * speed * vAirB[0], -0.5 * air * cd * LATERAL_AREA * speed * vAirB[1]];
  force = add(force, mv(rot, [lat[0], lat[1], axial]));
  torque = add(torque, cross([-cx, -cy, CP_FRACTION * LENGTH - h], [lat[0], lat[1], 0]));

  const flow = clamp(-vAirB[2] / speed, 0, 1);
  const finForce = P.grid_fin_authority * 0.5 * air * speed * speed * FIN_AREA * flow;
  const finsB = [s.fins[0] * finForce, s.fins[1] * finForce, 0];
  force = add(force, mv(rot, finsB));
  torque = add(torque, cross([-cx, -cy, LENGTH - h - 1], finsB));

  const rcsForce = P.rcs_thrust * (s.rcsGas > 0 ? 1 : 0);
  const arm = LENGTH - h - 2;
  torque = add(torque, mul([cmd.rcs[0] * arm, cmd.rcs[1] * arm, cmd.rcs[2] * 2 * RADIUS], rcsForce));
  s.rcsGas = Math.max(s.rcsGas - ((Math.abs(cmd.rcs[0]) + Math.abs(cmd.rcs[1]) + Math.abs(cmd.rcs[2])) / 3) * dt, 0);

  // Propellant slosh as a damped spring-mass driven by the stage's sideways acceleration.
  const settleAcc = Math.max(s.specificForce[2], 0.5);
  const wS = Math.sqrt(settleAcc / SLOSH_LENGTH), zS = P.slosh_damping, mS = P.slosh_fraction * s.fuel;
  const sAcc = [0, 1].map((i) => -(wS * wS) * s.slosh[i] - 2 * zS * wS * s.slosh[2 + i] - s.specificForce[i]);
  const sVel = [0, 1].map((i) => s.slosh[2 + i] + sAcc[i] * dt);
  const sPos = [0, 1].map((i) => clamp(s.slosh[i] + sVel[i] * dt, -0.9 * RADIUS, 0.9 * RADIUS));
  const sloshF = [mS * (wS * wS * sPos[0] + 2 * zS * wS * sVel[0]), mS * (wS * wS * sPos[1] + 2 * zS * wS * sVel[1]), 0];
  force = add(force, mv(rot, sloshF));
  torque = add(torque, cross([-cx, -cy, SLOSH_PIVOT - h], sloshF));
  s.slosh = [sPos[0], sPos[1], sVel[0], sVel[1]];

  const deck = deckAt(s.t, s, P);
  const rain = Math.max(P.rain, P.storm);
  const friction = P.deck_friction * (1 - 0.4 * rain);
  const normal = col(deck.rotation, 2);
  const omegaW = mv(rot, [s.omega[0], s.omega[1], 0]);
  let contacts = 0, impact = 0;
  for (const [fx, fy] of FEET) {
    const rB = [fx - cx, fy - cy, -h - FOOT_DROP];
    const rW = mv(rot, rB);
    const p = add(s.pos, rW);
    const rel = sub(p, deck.centre);
    const local = mtv(deck.rotation, rel);
    const inside = Math.abs(local[0]) < deck.halfLength && Math.abs(local[1]) < deck.halfWidth;
    const depth = -local[2];
    if (!(inside && depth > 0 && depth < 3)) continue;
    const vRel = sub(add(s.vel, cross(omegaW, rW)), add(deck.velocity, cross(deck.angular, rel)));
    const vn = dot(vRel, normal);
    const fn = Math.max(P.leg_stiffness * depth - P.leg_damping * vn, 0);
    const vt = sub(vRel, mul(normal, vn));
    const ft = mul(vt, (-friction * fn) / (norm(vt) + 0.3));
    const f = add(mul(normal, fn), ft);
    force = add(force, f);
    torque = add(torque, cross(rB, mtv(rot, f)));
    contacts += 1;
    impact = Math.max(impact, Math.max(-vn, 0));
  }

  const acc = mul(force, 1 / mass);
  s.vel = add(s.vel, mul(acc, dt));
  s.pos = add(s.pos, mul(s.vel, dt));
  const Iw = [inertia[0] * s.omega[0], inertia[1] * s.omega[1], inertia[2] * s.omega[2]];
  const gyro = cross(s.omega, Iw);
  s.omega = s.omega.map((w, i) => w + ((torque[i] - gyro[i]) / inertia[i]) * dt);
  s.omega[2] *= Math.exp(-dt * 8 * friction * (contacts / 4));
  const dq = quatMul(s.quat, [0, ...s.omega]);
  s.quat = s.quat.map((q, i) => q + 0.5 * dq[i] * dt);
  const qn = Math.hypot(...s.quat);
  s.quat = s.quat.map((q) => q / qn);
  s.t += dt;
  s.fuel -= burnt;
  s.specificForce = mtv(rot, add(acc, [0, 0, g]));
  s.contacts = contacts;
  if (contacts > 0) s.touched = 1;
  s.impact = Math.max(s.impact, impact);
}

// ------------------------------------------------------------------ the task
export function reset(P) {
  const angle = Math.random() * 2 * Math.PI;
  const h = (P.dry_mass * P.com_height + P.fuel_mass * PROPELLANT_HEIGHT) / (P.dry_mass + P.fuel_mass);
  const heading = angle + Math.PI + randn() * 0.8;
  const tiltAxis = [randn(), randn(), 0];
  const ta = norm(tiltAxis) + 1e-9, tilt = rad(P.start_tilt);
  const spinDir = [randn(), randn(), randn()];
  const sn = norm(spinDir) + 1e-9;
  const storm = P.storm;
  const misAngle = Math.random() * 6.283, comAngle = Math.random() * 6.283;
  const s = {
    t: 0,
    pos: [P.start_offset * Math.cos(angle), P.start_offset * Math.sin(angle), DECK_HEIGHT + P.start_altitude + h + FOOT_DROP],
    vel: [P.start_lateral_speed * Math.cos(heading), P.start_lateral_speed * Math.sin(heading), -P.start_speed],
    quat: [Math.cos(tilt / 2), (Math.sin(tilt / 2) * tiltAxis[0]) / ta, (Math.sin(tilt / 2) * tiltAxis[1]) / ta, 0],
    omega: mul(spinDir, rad(P.start_spin) / sn),
    fuel: P.fuel_mass, rcsGas: P.rcs_gas, throttle: 0, engineOn: 0, igniteTimer: 0, ignitionsLeft: Math.round(P.max_ignitions),
    gimbal: [0, 0], fins: [0, 0],
    gust: [randn() * P.gust_strength * (1 + 2 * storm), randn() * P.gust_strength * (1 + 2 * storm)],
    turb: [0, 0, 0].map(() => randn() * P.turbulence * (1 + 2 * storm)),
    updraft: randn() * P.updraft * (1 + storm),
    phases: [0, 0, 0, 0, 0, 0].map(() => Math.random() * 6.283),
    driftDir: Math.random() * 6.283,
    misalign: [rad(P.thrust_misalignment) * Math.cos(misAngle), rad(P.thrust_misalignment) * Math.sin(misAngle)],
    comXY: [P.com_offset * Math.cos(comAngle), P.com_offset * Math.sin(comAngle)],
    micro: [Math.random() < P.microburst_chance * (1 + storm) ? 1 : 0, 3 + Math.random() * 22, Math.random() * 6.283],
    gpsOut: 0, gpsHold: [0, 0, 0], specificForce: [0, 0, 0], contacts: 0, touched: 0, impact: 0, settle: 0, outcome: OUT.FLYING,
    slosh: [0, 0, 0, 0], ship: [0, 0, 0, 0, 0, 0],
  };
  s.ship = shipAtRest(0, s, P);
  s.gpsHold = sub(s.pos, deckAt(0, s, P).centre);
  const obs = sense(s, P);
  s.buffer = Array.from({ length: LATENCY_SLOTS }, () => obs.slice());
  return s;
}

function sense(s, P) {
  const rain = Math.max(P.rain, P.storm);
  const deck = deckAt(s.t, s, P);
  const rot = quatToMat(s.quat);
  let rel = s.gpsOut > 0 ? s.gpsHold : sub(s.pos, deck.centre);
  rel = rel.map((x) => x + P.gps_noise * (1 + 2 * rain) * randn());
  const vrel = sub(s.vel, deck.velocity).map((x) => x + P.velocity_noise * (1 + rain) * randn());
  const att = () => rad(P.attitude_noise) * randn();
  const mass = P.dry_mass + s.fuel, g = P.gravity;
  return [
    clamp(rel[0] / 300, -5, 5), clamp(rel[1] / 300, -5, 5), clamp(rel[2] / 1000, -5, 5),
    clamp(rel[0] / 20, -3, 3), clamp(rel[1] / 20, -3, 3), clamp(rel[2] / 20, -3, 3),
    vrel[0] / 50, vrel[1] / 50, vrel[2] / 150,
    clamp(vrel[0] / 5, -3, 3), clamp(vrel[1] / 5, -3, 3), clamp(vrel[2] / 5, -3, 3),
    rot[0][2] + att(), rot[1][2] + att(), rot[2][2] + att(),
    rot[0][0] + att(), rot[1][0] + att(), rot[2][0] + att(),
    s.omega[0] * 2, s.omega[1] * 2, s.omega[2] * 2,
    s.specificForce[0] / 20, s.specificForce[1] / 20, s.specificForce[2] / 20,
    s.fuel / 7000, s.rcsGas / 60, s.throttle, s.engineOn, s.igniteTimer > 0 ? 1 : 0, Math.min(s.ignitionsLeft, 3) / 3,
    s.gimbal[0] / 0.1, s.gimbal[1] / 0.1, s.fins[0], s.fins[1],
    deck.roll * 10, deck.pitch * 10, deck.velocity[2] / 2, s.contacts / 4, s.t / MAX_TIME,
    P.min_throttle, P.max_thrust / (mass * g) / 3, g / 10,
  ];
}

function judge(s, P) {
  const deck = deckAt(s.t, s, P);
  const rel = sub(s.pos, deck.centre);
  const rot = quatToMat(s.quat);
  const up = col(rot, 2);
  const tiltToDeck = Math.acos(clamp(dot(up, col(deck.rotation, 2)), -1, 1));
  const tilt = Math.acos(clamp(up[2], -1, 1));
  const vrel = sub(s.vel, deck.velocity);
  const resting = s.contacts >= 3 && norm(vrel) < 0.5 && norm(s.omega) < 0.1 && s.engineOn === 0 && s.igniteTimer === 0;
  s.settle = resting ? s.settle + CONTROL_DT : 0;
  const bottom = add(s.pos, mv(rot, [0, 0, -comHeightOf(s, P)]));
  const local = mtv(deck.rotation, sub(bottom, deck.centre));
  const overDeck = Math.abs(local[0]) < deck.halfLength + 5 && Math.abs(local[1]) < deck.halfWidth + 5;
  let o = OUT.FLYING;
  if (s.t >= MAX_TIME - 1e-3) o = OUT.TIMEOUT;
  if (Math.hypot(rel[0], rel[1]) > 2500 || rel[2] > 6000 || tilt > 1.2) o = OUT.LOST;
  if (bottom[2] < seaLevel(bottom[0], bottom[1], s.t, s, P) + 0.3 && !overDeck) o = OUT.SPLASHED;
  if (s.touched > 0 && tiltToDeck > rad(14)) o = OUT.TIPPED;
  if (s.impact > P.leg_crush_speed) o = OUT.CRASHED;
  if (local[2] < 0.5 && overDeck && s.contacts === 0) o = OUT.CRASHED;
  if (s.settle >= 1.5) o = OUT.LANDED;
  return o;
}

// One 50 ms control step. Returns the delayed observation the flight computer sees next.
export function step(s, action, P) {
  const cmd = decode(action, P);
  engineLogic(s, action, P, CONTROL_DT);
  advanceWeather(s, P, CONTROL_DT);
  advanceShip(s, P, CONTROL_DT);
  for (let i = 0; i < SUBSTEPS; i++) physicsStep(s, cmd, P);
  if (s.gpsOut > 0) { if (Math.random() < 0.5 * CONTROL_DT) s.gpsOut = 0; }
  else if (Math.random() < P.gps_dropout * CONTROL_DT) s.gpsOut = 1;
  if (!s.gpsOut) s.gpsHold = sub(s.pos, deckAt(s.t, s, P).centre);
  s.outcome = judge(s, P);
  s.lastCmd = cmd;
  s.buffer.unshift(sense(s, P));
  s.buffer.length = LATENCY_SLOTS;
  const delay = clamp(Math.round(P.sensor_latency / CONTROL_DT), 0, LATENCY_SLOTS - 1);
  return s.buffer[delay];
}

// A frame in the same shape as a recorded one, for the renderer and HUD.
export function frameOf(s, P, action, value, confidence) {
  const deck = deckAt(s.t, s, P);
  const wind = windAt(s.pos[2], s.t, s, P);
  const a = action ?? [0, 0, 0, 0, 0, 0, 0, 0, 0];
  const gas = s.rcsGas > 0 ? 1 : 0;
  return {
    x: s.pos[0], y: s.pos[1], z: s.pos[2], qw: s.quat[0], qx: s.quat[1], qy: s.quat[2], qz: s.quat[3],
    vx: s.vel[0], vy: s.vel[1], vz: s.vel[2],
    thrust: s.engineOn * s.throttle, engine_on: s.engineOn, starting: s.igniteTimer > 0 ? 1 : 0,
    gimbal_x: s.gimbal[0] / rad(P.gimbal_range), gimbal_y: s.gimbal[1] / rad(P.gimbal_range), fin_x: s.fins[0], fin_y: s.fins[1],
    rcs_x: clamp(a[6], -1, 1) * gas, rcs_y: clamp(a[7], -1, 1) * gas, rcs_z: clamp(a[8], -1, 1) * gas,
    fuel: s.fuel / Math.max(P.fuel_mass, 1), wind_x: wind[0], wind_y: wind[1], wind_z: wind[2],
    deck_x: deck.centre[0], deck_y: deck.centre[1], deck_z: deck.centre[2], deck_roll: deck.roll, deck_pitch: deck.pitch,
    contacts: s.contacts, value, confidence, t: s.t, outcome: s.outcome, gps_out: s.gpsOut,
    com_z: comHeightOf(s, P), phase0: s.phases[0], phase1: s.phases[1], phase2: s.phases[2], phase3: s.phases[3],
    slosh_x: s.slosh[0], slosh_y: s.slosh[1],
    ended: s.outcome !== OUT.FLYING, index: Math.round(s.t / CONTROL_DT),
  };
}

// ------------------------------------------------------------------ the trained networks
export class Policy {
  constructor(blob, layout) {
    this.w = {};
    for (const l of layout) {
      const n = l.shape.reduce((a, b) => a * b, 1);
      this.w[l.name] = { data: blob.subarray(l.offset, l.offset + n), shape: l.shape };
    }
  }

  static async load(url, layout) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`policy ${url}: ${res.status}`);
    return new Policy(new Float32Array(await res.arrayBuffer()), layout);
  }

  mlp(net, x) {
    for (let i = 0; i < 3; i++) {
      const W = this.w[`${net}.${i}.w`], b = this.w[`${net}.${i}.b`];
      const [nIn, nOut] = W.shape;
      const y = new Float32Array(nOut);
      for (let o = 0; o < nOut; o++) y[o] = b.data[o];
      for (let k = 0; k < nIn; k++) {
        const xk = x[k];
        if (xk === 0) continue;
        const row = k * nOut;
        for (let o = 0; o < nOut; o++) y[o] += xk * W.data[row + o];
      }
      if (i < 2) for (let o = 0; o < nOut; o++) y[o] = y[o] / (1 + Math.exp(-y[o])); // silu
      x = y;
    }
    return x;
  }

  // Deterministic action plus the critic's value and landing confidence.
  act(obs) {
    const mean = this.w.norm_mean.data, variance = this.w.norm_var.data;
    const x = new Float32Array(obs.length);
    for (let i = 0; i < obs.length; i++) x[i] = clamp((obs[i] - mean[i]) / Math.sqrt(variance[i] + 1e-8), -10, 10);
    const action = Array.from(this.mlp("actor", x));
    const [value, logit] = this.mlp("critic", x);
    return { action, value, confidence: 1 / (1 + Math.exp(-logit)) };
  }
}

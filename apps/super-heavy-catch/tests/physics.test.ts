// What the catch physics must get right, checked from exact starting states in a quiet world: falling, the engine
// rings and their limits, steering with gimbal and grid fins, the propellant, the tower and its arms, and every
// way an attempt ends.

import { describe, expect, test } from "bun:test";
import { col, norm, quatToMat, rad } from "@hoverslam/sim";
import {
  dryComHeight, dryParts, ENGINE_EXIT_AREA, ENGINE_HEIGHT, ENGINES, engineFlow, engineThrust, FIN_HEIGHT, FIN_MASS, FIN_SPAN, FINS, inertia, LENGTH,
  puddles, RADIUS, RINGS, sloshMode, TANK_RADIUS,
} from "../src/sim/booster";
import {
  alongTheReturn, ambientPressure, BODY, BOOSTER_ACTIONS, BOOSTER_INPUTS, BOOSTER_OBSERVATION, CONTROL_DT, HISTORY, litIn, MAX_TIME, Outcome, pinTips, TOWER_ACTIONS,
  TOWER_INPUTS, TOWER_OBSERVATION,
} from "../src/sim/catch";
import { CATCH_PARAMS, CATCH_SPECS, CATCH_TABLE } from "../src/sim/params";
import { ALIGNED, FixedTower, FLAT_AIR, Flight, FLOATING, HIGH, overCatch, quiet, TOWER, UPRIGHT, VACUUM, yawed, tiltedX } from "./world";

const G0 = 9.80665;
/** Engines start whenever asked: for tests that are not about settling the propellant. */
const SETTLED = { ullage_min: -1 };
const up = (f: Flight) => col(quatToMat(f.s.quat), 2);

describe("the interface is fixed", () => {
  test("every parameter has one spec with its nominal value inside the training range", () => {
    expect(CATCH_SPECS.map((s) => s.name).sort()).toEqual([...CATCH_PARAMS].sort());
    for (const s of CATCH_SPECS) expect({ name: s.name, ok: s.lo <= s.hi && s.nominal >= s.lo && s.nominal <= s.hi }).toEqual({ name: s.name, ok: true });
  });

  test("both computers see and command exactly the named slots", () => {
    const f = new Flight(quiet(), { pos: HIGH, vel: [0, 0, -100], quat: UPRIGHT });
    expect(f.observation.length).toBe(BOOSTER_INPUTS);
    expect(BOOSTER_INPUTS).toBe(54 * 6);
    expect(f.sim.towerObservation(f.s, f.P).length).toBe(TOWER_INPUTS);
    expect(TOWER_INPUTS).toBe(35 * 6);
    expect(BOOSTER_ACTIONS.length).toBe(10);
    expect(TOWER_ACTIONS.length).toBe(3);
    f.fly(1);
    expect(f.observation.every(Number.isFinite)).toBe(true);
  });

  test("a full random attempt keeps every observation finite", () => {
    const P = CATCH_TABLE.values();
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT });
    const s = f.sim.reset(P);
    for (let k = 0; k < 400 && s.outcome === 0; k++) {
      const o = f.sim.step(s, [1, 1, 0, 0, 0.1, -0.1, 0, 0.2, 0, 0], P);
      expect(o.every(Number.isFinite)).toBe(true);
    }
  });
});

describe("free flight", () => {
  test("falls at g in a vacuum, exactly as the integrator steps it", () => {
    const P = quiet(VACUUM);
    const f = new Flight(P, { pos: HIGH, vel: [3, -2, -50], quat: UPRIGHT }).fly(10);
    const n = 1000;
    const dt = 0.01;
    expect(f.s.vel[2]).toBeCloseTo(-50 - P.gravity * n * dt, 9);
    expect(f.s.pos[2]).toBeCloseTo(5000 - 50 * n * dt - (P.gravity * dt * dt * n * (n + 1)) / 2, 6);
    expect(f.s.pos[0]).toBeCloseTo(3030, 9);
    expect(f.s.quat).toEqual(UPRIGHT);
    expect(f.s.t).toBeCloseTo(10, 9);
  });

  test("holds its terminal speed: the body's base and the four fins' drag", () => {
    const P = quiet({ ...FLAT_AIR, air_density: 2.0 }); // dense enough to stay subsonic
    const mass = P.dry_mass + 1000;
    const dragArea = P.drag_coefficient * BODY.body.axialArea + FINS.count * FINS.geometry.dragArea;
    const terminal = Math.sqrt((2 * mass * P.gravity) / (P.air_density * dragArea));
    expect(terminal / 320).toBeLessThan(0.75);
    const steady = new Flight(P, { pos: HIGH, vel: [0, 0, -terminal], quat: UPRIGHT, propellant: 1000 }).fly(2);
    expect(steady.s.vel[2] / -terminal).toBeCloseTo(1, 3);
  });

  test("falling engines first settles the propellant; free fall does not", () => {
    const air = new Flight(quiet(), { pos: HIGH, vel: [0, 0, -250], quat: UPRIGHT }).fly(0.5);
    expect(air.s.specificForce[2]).toBeGreaterThan(1);
    const vacuum = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, -250], quat: UPRIGHT }).fly(0.5);
    expect(vacuum.s.specificForce[2]).toBe(0);
  });
});

describe("engines", () => {
  test("the cluster is 3, 10 and 20 Raptors; the 13 inner ones gimbal; the 20 outer ones cannot light in flight", () => {
    expect(RINGS.map((r) => r.count)).toEqual([3, 10, 20]);
    expect(ENGINES.length).toBe(33);
    expect(ENGINES.filter((e) => e.gimballed).length).toBe(13);
    // Nozzles 1.3 m across must not overlap within a ring or between rings, and must sit under the 9 m base.
    for (const ring of RINGS) expect(2 * ring.radius * Math.sin(Math.PI / ring.count)).toBeGreaterThanOrEqual(1.3 - 1e-9);
    for (let r = 1; r < RINGS.length; r++) expect(RINGS[r]!.radius - RINGS[r - 1]!.radius).toBeGreaterThanOrEqual(1.3);
    expect(RINGS[2]!.radius).toBeLessThan(RADIUS);
    const P = quiet({ ...VACUUM, ...SETTLED });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).fly(4, { outer: 1 });
    expect(litIn(f.s, 2)).toBe(0);
    expect(f.s.ignitionsLeft[2]).toBe(0);
  });

  test("a ring lights ignition_delay after the command, using up one of its starts", () => {
    for (const delay of [1.5, 2.5]) {
      const P = quiet({ ...VACUUM, ...SETTLED, ignition_delay: delay });
      const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT });
      f.fly(CONTROL_DT, { centre: 1 });
      expect(f.s.ignitionsLeft).toEqual([P.max_ignitions - 1, P.max_ignitions, 0]);
      f.fly(delay - 2 * CONTROL_DT, { centre: 1 });
      expect(litIn(f.s, 0)).toBe(0);
      f.fly(CONTROL_DT, { centre: 1 });
      expect([litIn(f.s, 0), litIn(f.s, 1)]).toEqual([3, 0]);
    }
  });

  test("a start with the propellant floating lights nothing and is used up", () => {
    const P = quiet({ ...VACUUM, ullage_min: 0.5 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).fly(4, { inner: 1 });
    expect(litIn(f.s, 1)).toBe(0);
    expect(f.s.ignitionsLeft[1]).toBe(0); // it kept asking: both starts gone
  });

  test("engines that failed to light stay dark; one may quit while burning", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const dead = ENGINES.map((_, i) => (i === 5 ? 1 : 0)); // one of the inner ten
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, dead }).ignite();
    expect([litIn(f.s, 0), litIn(f.s, 1)]).toEqual([3, 9]);
    const out = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, engineOutAt: 3 }).ignite().fly(2);
    expect(litIn(out.s, 0) + litIn(out.s, 1)).toBe(12);
    expect(out.s.dead.reduce((a, b) => a + b, 0)).toBe(1);
  });

  test("an engine out off the axis turns the stage, which the gimbal must hold", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const dead = ENGINES.map((e) => (e.ring === 1 && Math.abs(e.position[1]) < 1e-9 && e.position[0] > 0 ? 1 : 0)); // the inner engine on +x
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, dead }).ignite({ centre: 1, inner: 1, throttle: 1 }).fly(1, { throttle: 1 });
    expect(f.s.omega[1]).toBeGreaterThan(0.001); // the thrust missing on +x lets the -x side push the nose over
    expect(Math.abs(f.s.omega[0])).toBeLessThan(1e-9);
  });

  test("Raptor 2 pushes max_thrust at sea level, more in vacuum, and burns thrust / (Isp g0)", () => {
    const P = quiet();
    expect(engineThrust(1, 101325, P.max_thrust) / P.max_thrust).toBeCloseTo(1, 9);
    expect(engineThrust(1, 0, P.max_thrust) / (P.max_thrust + 101325 * ENGINE_EXIT_AREA)).toBeCloseTo(1, 9);
    expect(engineThrust(P.min_throttle, 101325, P.max_thrust) / P.max_thrust).toBeLessThan(P.min_throttle);
    expect(engineFlow(1, P.max_thrust, P.isp)).toBeCloseTo(P.max_thrust / (P.isp * G0), 9);
    expect(ambientPressure(0, P) * (1.225 / P.air_density)).toBeCloseTo(101325, 6);
  });

  test("thirteen engines accelerate it at their vacuum thrust over its mass, and burn thirteen engines' flow", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -200], quat: UPRIGHT }).ignite({ centre: 1, inner: 1, throttle: 1 }).fly(3, { throttle: 1 });
    expect(f.s.throttle).toBeCloseTo(1, 4);
    const [propellant, vel] = [f.s.propellant, f.s.vel[2]];
    f.fly(CONTROL_DT, { throttle: 1 });
    expect((propellant - f.s.propellant) / CONTROL_DT / (13 * engineFlow(1, P.max_thrust, P.isp))).toBeCloseTo(1, 3);
    // Five substeps, each at the mass it starts with.
    const thrust = 13 * engineThrust(1, 0, P.max_thrust);
    const dm = (propellant - f.s.propellant) / 5;
    const expected = [0, 1, 2, 3, 4].reduce((a, i) => a + thrust / (P.dry_mass + propellant - i * dm) - P.gravity, 0) / 5;
    expect((f.s.vel[2] - vel) / CONTROL_DT).toBeCloseTo(expected, 2); // the throttle is still 2e-5 short of full
  });

  test("three centre engines at the lowest throttle about hold the empty booster at sea level", () => {
    const P = quiet();
    const ratio = (3 * engineThrust(P.min_throttle, 101325, P.max_thrust)) / (P.dry_mass * P.gravity);
    expect(ratio).toBeGreaterThan(0.9);
    expect(ratio).toBeLessThan(1.1);
  });

  test("shut down below -0.3, and a ring runs dry without going below empty", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).ignite().fly(0.5).fly(0.1, { inner: -1 });
    expect([litIn(f.s, 0), litIn(f.s, 1)]).toEqual([3, 0]);
    const dry = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, propellant: 3000 }).ignite({ centre: 1, inner: 1, throttle: 1 }).fly(2, { throttle: 1 });
    expect(dry.s.propellant).toBe(0);
    expect(dry.s.lit.every((x) => x === 0)).toBe(true);
  });
});

describe("mass and inertia", () => {
  test("the dry stage's parts put its centre of mass low, under the middle, and its inertia is as worked out by hand", () => {
    const dry = 266000;
    const { engines, fins, tube } = dryParts(dry);
    expect(engines + fins + tube).toBe(dry);
    const c = dryComHeight(dry);
    expect(c).toBeGreaterThan(20);
    expect(c).toBeLessThan(LENGTH / 2);
    const [pitch, yaw, roll] = inertia(dry, 0);
    const engineR2 = ENGINES.reduce((s, e) => s + e.position[0] ** 2 + e.position[1] ** 2, 0) / ENGINES.length;
    const finR = RADIUS + FIN_SPAN / 2;
    const byHand =
      tube * (RADIUS ** 2 / 2 + LENGTH ** 2 / 12 + (LENGTH / 2 - c) ** 2) + engines * (engineR2 / 2 + (ENGINE_HEIGHT - c) ** 2) + fins * (finR ** 2 / 2 + (FIN_HEIGHT - c) ** 2);
    expect(pitch / byHand).toBeCloseTo(1, 9);
    expect(yaw).toBe(pitch);
    expect(roll).toBeGreaterThan(0.5 * dry * RADIUS ** 2); // a hollow stage: between a solid cylinder and a bare shell...
    expect(roll).toBeLessThan(dry * (RADIUS + FIN_SPAN) ** 2); // ...and its fins further out
    expect(fins).toBe(4 * FIN_MASS);
  });

  test("propellant adds pitch inertia but not roll", () => {
    expect(inertia(266000, 80000)[2]).toBe(inertia(266000, 0)[2]);
    expect(inertia(266000, 80000)[0]).not.toBe(inertia(266000, 0)[0]);
  });

  test("the landing propellant splits 3.6 to 1 into two shallow puddles", () => {
    const [lox, ch4] = puddles(75000);
    expect(lox.mass / ch4.mass).toBeCloseTo(3.6, 9);
    expect(lox.mass + ch4.mass).toBeCloseTo(75000, 6);
    expect(lox.depth * Math.PI * TANK_RADIUS ** 2 * 1141).toBeCloseTo(lox.mass, 3);
    expect(lox.depth).toBeLessThan(1.5);
    expect(ch4.depth).toBeLessThan(1.5);
  });
});

describe("propellant slosh", () => {
  test("a shallow puddle sloshes almost whole and slowly; a deep column mostly sits still", () => {
    const shallow = sloshMode({ mass: 1, floor: 0, depth: 0.01 }, 9.81);
    expect(shallow.share).toBeCloseTo(2 / (1.8412 ** 2 - 1), 3); // the limit of the cylinder's first mode
    const deep = sloshMode({ mass: 1, floor: 0, depth: 40 }, 9.81);
    expect(deep.share).toBeLessThan(0.1);
    expect(deep.omega).toBeCloseTo(Math.sqrt((9.81 * 1.8412) / TANK_RADIUS), 3);
    expect(shallow.omega).toBeLessThan(deep.omega);
    // The sloshing mass acts near the surface of a deep column, at the floor of a shallow one.
    expect(deep.height).toBeCloseTo(40 - (2 * TANK_RADIUS) / 1.8412, 2);
    expect(shallow.height).toBeCloseTo(0, 2);
  });

  test("the liquid lags a sudden sideways push, so at first the stage takes it without the sloshing mass", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const push = (propellant: number) => {
      const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, propellant });
      f.fly(P.ignition_delay - CONTROL_DT, { centre: 1, inner: 1, gimbal: [1, 0, 0] });
      f.fly(0.3, { gimbal: [1, 0, 0] }); // the gimbal swings out while the engines first push straight
      const before = f.s.vel[0];
      f.fly(CONTROL_DT, { gimbal: [1, 0, 0] });
      return { dv: f.s.vel[0] - before, slosh: f.s.slosh };
    };
    const full = push(80000);
    expect(Math.abs(full.slosh[0])).toBeGreaterThan(0); // the liquid has started to move
    expect(full.dv).not.toBe(0);
  });
});

describe("steering", () => {
  test("gimballed engines turn the nose away from the deflection, and tilt around the body to roll it", () => {
    const P = quiet({ ...VACUUM, ...SETTLED });
    const turn = (gimbal: [number, number, number]) =>
      new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).ignite({ centre: 1, inner: 1, throttle: 1, gimbal }).fly(0.5, { throttle: 1, gimbal }).s.omega;
    const [x0, y0, z0] = turn([1, 0, 0]);
    expect(y0).toBeLessThan(-0.001);
    expect(Math.abs(x0)).toBeLessThan(1e-6);
    expect(Math.abs(z0)).toBeLessThan(1e-6);
    expect(turn([0, 1, 0])[0]).toBeCloseTo(-y0, 6);
    const [rx, ry, rz] = turn([0, 0, 1]);
    expect(rz).toBeGreaterThan(0.001);
    expect(Math.abs(rx) + Math.abs(ry)).toBeLessThan(1e-6);
  });

  test("grid fins steer and roll the stage in air, not in vacuum, and the other way with the air from the top", () => {
    const spin = (overrides: Record<string, number>, vz: number, fins: [number, number, number]) =>
      new Flight(quiet(overrides), { pos: HIGH, vel: [0, 0, vz], quat: UPRIGHT }).fly(1, { fins }).s.omega;
    expect(spin(VACUUM, -250, [1, 0, 0]).map(Math.abs)).toEqual([0, 0, 0]);
    const [x, y] = spin({}, -250, [1, 0, 0]);
    expect(y).toBeGreaterThan(0.001);
    expect(Math.abs(x)).toBeLessThan(1e-6);
    expect(spin({}, 250, [1, 0, 0])[1]).toBeLessThan(-0.001);
    const roll = spin({}, -250, [0, 0, 1]);
    expect(roll[2]).toBeGreaterThan(0.001);
    expect(Math.abs(roll[0]) + Math.abs(roll[1])).toBeLessThan(1e-6);
  });

  test("the body's side load is the slender-body model's, as Jorgensen gives it", () => {
    // Falling at 80 m/s through a 5 m/s crosswind, not turning, centre of mass on the axis.
    const air = 1.2;
    const vAir: [number, number, number] = [5, 0, -80];
    const loads = BODY.loads({ vAir, omega: [0, 0, 0], air, sound: 340, fins: [0, 0], legs: 0, thrust: 0, h: 20, comXY: [0, 0] }, quiet());
    const V = Math.hypot(...vAir);
    const alpha = Math.asin(5 / V);
    const q = 0.5 * air * V * V;
    const base = Math.PI * RADIUS ** 2;
    const expected = q * (base * Math.sin(2 * alpha) * Math.cos(alpha / 2) + 0.64 * 1.2 * LENGTH * 2 * RADIUS * Math.sin(alpha) ** 2);
    expect(Math.abs(-loads.drag[0] / expected - 1)).toBeLessThan(1e-6);
    // The earlier model's side drag over the whole side area, several times more.
    expect(0.5 * air * 1.0 * LENGTH * 2 * RADIUS * V * 5).toBeGreaterThan(2 * expected);
  });

  test("a pitch swing dies out in air and not in vacuum", () => {
    const swing = (overrides: Record<string, number>) => {
      const omegas: number[] = [];
      new Flight(quiet(overrides), { pos: HIGH, vel: [0, 0, -250], quat: UPRIGHT, omega: [0.05, 0, 0] }).fly(10, {}, (f) => omegas.push(f.s.omega[0]));
      return omegas;
    };
    expect(swing(VACUUM).at(-1)! / 0.05).toBeCloseTo(1, 3);
    expect(Math.max(...swing({}).slice(150).map(Math.abs))).toBeLessThan(0.5 * 0.05);
  });

  test("a fast roll turns a pitch wobble around the axis without growing it", () => {
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0.05, 0, 9] });
    const wobble: number[] = [];
    f.fly(1, {}, (g) => wobble.push(Math.hypot(g.s.omega[0], g.s.omega[1])));
    expect(Math.max(...wobble)).toBeCloseTo(0.05, 9);
    expect(f.s.omega[2]).toBeCloseTo(9, 9);
  });
});

describe("the tower", () => {
  test("the scripted arms close once the pins are close above the catch point, and stop against the booster's skin", () => {
    const off = 0.3; // towards arm a
    const f = new Flight(quiet(FLOATING), { pos: overCatch(5, off), vel: [0, 0, 0], quat: ALIGNED }).fly(10);
    expect(f.s.armOpen[0]).toBeGreaterThan(0); // arm a meets the skin before it is closed
    expect(f.s.armOpen[1]).toBeLessThan(0); // arm b swings in past closed to meet it on the other side
    expect(f.s.armOpen[1]).toBeGreaterThan(TOWER.minOpen);
    expect(f.s.outcome).toBe(Outcome.FLYING); // and neither strikes it
    const far = new Flight(quiet(FLOATING), { pos: overCatch(5, 30), vel: [0, 0, 0], quat: ALIGNED }).fly(10);
    expect(far.s.armOpen).toEqual([1, 1]);
  });

  test("an arm the booster drifts against gives way as fast as it swings; drifting faster presses into its steel", () => {
    const drift = (speed: number) => {
      const f = new Flight(quiet(FLOATING), { pos: overCatch(5), vel: [0, 0, 0], quat: ALIGNED }).fly(8); // hugged
      const hugged = f.s.armOpen[0];
      f.s.vel = [speed * TOWER.v[0], speed * TOWER.v[1], 0]; // towards arm a
      f.fly(1);
      return { outcome: f.s.outcome, gaveWay: f.s.armOpen[0] - hugged };
    };
    const slow = drift(0.5);
    expect(slow.outcome).toBe(Outcome.FLYING);
    expect(slow.gaveWay).toBeGreaterThan(0);
    expect(drift(3).outcome).toBe(Outcome.STRUCK);
  });

  test("an arm swings across in arm_close_time", () => {
    const P = quiet({ ...FLOATING, arm_close_time: 4 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }, 1, new FixedTower([0, 1, 1])).fly(2);
    expect(f.s.armOpen[0]).toBeCloseTo(0.5, 6);
    expect(f.s.armRate[0]).toBeCloseTo(-0.25, 6);
    f.fly(5); // with nothing between them, they swing in as far as they go
    expect(f.s.armOpen[0]).toBeCloseTo(TOWER.minOpen, 9);
    expect(f.s.armOpen[1]).toBeCloseTo(TOWER.minOpen, 9);
  });

  test("with the catch called off the arms stay open whatever the tower pilot asks", () => {
    const f = new Flight(quiet(FLOATING), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, go: 0 }, 1, new FixedTower([0, 1, 1])).fly(3);
    expect(f.s.armOpen).toEqual([1, 1]);
    expect(f.observation[BOOSTER_OBSERVATION.indexOf("go")]).toBe(0);
  });

  test("the carriage moves at carriage_speed and stops at the end of its travel", () => {
    const P = quiet(FLOATING);
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }, 1, new FixedTower([1, -1, -1])).fly(4);
    expect(f.s.carriage).toBeCloseTo(4 * P.carriage_speed, 6);
    expect(f.s.carriageRate).toBeCloseTo(P.carriage_speed, 6);
    f.s.carriage = 29.99;
    f.fly(1);
    expect(f.s.carriage).toBe(TOWER.g.carriageRange[1]);
  });

  test("both computers see the arms and the carriage", () => {
    const f = new Flight(quiet(FLOATING), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }, 1, new FixedTower([1, 1, 0])).fly(1);
    const tower = f.sim.towerObservation(f.s, f.P);
    for (const [obs, names] of [[f.observation, BOOSTER_OBSERVATION], [tower, TOWER_OBSERVATION]] as const) {
      const at = (n: string) => obs[(names as readonly string[]).indexOf(n)]!;
      expect(at("arm_a")).toBeCloseTo(f.s.armOpen[0], 9);
      expect(at("arm_b")).toBe(1);
      expect(at("carriage")).toBeCloseTo(f.s.carriage / 10, 9);
    }
  });

  test("the tower's wake takes wind away behind it, not in front", () => {
    const heading = rad(135);
    expect(TOWER.wakeShadow([-20 * Math.cos(heading), -20 * Math.sin(heading), 50], heading)).toBe(0);
    expect(TOWER.wakeShadow([20 * Math.cos(heading), 20 * Math.sin(heading), 50], heading)).toBeGreaterThan(0.5);
    expect(TOWER.wakeShadow([20 * Math.cos(heading), 20 * Math.sin(heading), 200], heading)).toBe(0);
    const P = quiet({ ...FLOATING, wind_speed: 8, wind_direction: 135, tower_wake: 0.5 });
    const behind = new Flight(P, { pos: [25 * Math.cos(heading), 25 * Math.sin(heading), 10], vel: [0, 0, 0], quat: UPRIGHT });
    const open = new Flight(P, { pos: [-300, 300, 10], vel: [0, 0, 0], quat: UPRIGHT });
    expect(norm(behind.sim.windAt(behind.s, P))).toBeLessThan(norm(open.sim.windAt(open.s, P)));
  });
});

describe("the catch and every other ending", () => {
  const closed: [number, number] = [0, 0];

  test("pins settling gently onto the closed arms, upright and steady, is a catch, and the engines are cut", () => {
    const P = quiet(SETTLED);
    const f = new Flight(P, { pos: overCatch(0.05), vel: [0, 0, -0.5], quat: ALIGNED, armOpen: closed }).fly(2);
    expect(f.s.outcome).toBe(Outcome.CAUGHT);
    expect(f.s.contact).toBe(1);
    expect(f.s.lit.every((x) => x === 0)).toBe(true);
    for (const p of pinTips(f.s)) expect(p[2]).toBeLessThanOrEqual(TOWER.catchPoint()[2] + 1e-9);
  });

  test("anywhere along the arms will do", () => {
    for (const along of [-8, 8]) {
      const f = new Flight(quiet(), { pos: overCatch(0.05, 0, along), vel: [0, 0, -0.5], quat: ALIGNED, armOpen: closed }).fly(2);
      expect({ along, outcome: f.s.outcome }).toEqual({ along, outcome: Outcome.CAUGHT });
    }
  });

  test("coming down too fast slides off; faster still crushes a pin", () => {
    const P = quiet();
    const land = (sink: number) => new Flight(P, { pos: overCatch(0.05), vel: [0, 0, -sink], quat: ALIGNED, armOpen: closed }).fly(2).s.outcome;
    expect(land(P.catch_sink_speed + 0.3)).toBe(Outcome.SLID);
    expect(land(P.pin_crush_speed + 0.5)).toBe(Outcome.CRUSHED);
  });

  test("leaning, drifting or turning at contact slides off", () => {
    const P = quiet();
    const lean = tiltedX(rad(P.catch_tilt + 1));
    const quat = [lean[0] * ALIGNED[0], lean[1] * ALIGNED[0], 0, lean[0] * ALIGNED[3]] as [number, number, number, number];
    expect(new Flight(P, { pos: overCatch(0.3), vel: [0, 0, -0.5], quat, armOpen: closed }).fly(2).s.outcome).toBe(Outcome.SLID);
    const along = (v: number): [number, number, number] => [v * TOWER.u[0], v * TOWER.u[1], -0.5];
    expect(new Flight(P, { pos: overCatch(0.05), vel: along(P.catch_drift_speed + 0.5), quat: ALIGNED, armOpen: closed }).fly(2).s.outcome).toBe(Outcome.SLID);
    expect(new Flight(P, { pos: overCatch(0.05), vel: [0, 0, -0.5], quat: ALIGNED, omega: [0, 0, rad(P.catch_rate + 1)], armOpen: closed }).fly(2).s.outcome).toBe(
      Outcome.SLID,
    );
  });

  test("off the middle, the arms meet it on both sides and both pins rest on their rails", () => {
    const axis = overCatch(0.05, 2);
    const open: [number, number] = [TOWER.bodyStall(axis, [0, 0, 1], 0, 0, 1), TOWER.bodyStall(axis, [0, 0, 1], 1, 0, 1)];
    expect(open[1]).toBeLessThan(0);
    const f = new Flight(quiet(), { pos: axis, vel: [0, 0, -0.5], quat: ALIGNED, armOpen: open }).fly(2);
    expect(f.s.outcome).toBe(Outcome.CAUGHT);
  });

  test("off the middle with one arm only closed, not swung in to meet it, that arm's pin misses its rail", () => {
    const axis = overCatch(0.05, 0.6);
    const f = new Flight(quiet(), { pos: axis, vel: [0, 0, -0.5], quat: ALIGNED, armOpen: [TOWER.bodyStall(axis, [0, 0, 1], 0, 0, 1), 0] }).fly(2);
    expect(f.s.outcome).toBe(Outcome.SLID);
  });

  test("turned with the pins along the arms, it misses the rails and brings its grid fins down on the arms", () => {
    const f = new Flight(quiet(), { pos: overCatch(0.5), vel: [0, 0, -1], quat: yawed(TOWER.g.heading), armOpen: closed }).fly(30);
    expect(f.s.outcome).toBe(Outcome.STRUCK);
    expect(f.s.contact).toBe(0);
  });

  test("arms left open let it fall through onto the mount", () => {
    const f = new Flight(quiet(), { pos: overCatch(0.5), vel: [0, 0, -1], quat: ALIGNED }, 1, new FixedTower([0, -1, -1])).fly(30);
    expect(f.s.outcome).toBe(Outcome.MOUNT);
  });

  test("running into the tower or an arm is a strike", () => {
    const P = quiet();
    const intoTower = new Flight(P, { pos: [0, 0, 60], vel: [0, 0, 0], quat: UPRIGHT }).fly(0.2);
    expect(intoTower.s.outcome).toBe(Outcome.STRUCK);
    const onArm = new Flight(P, { pos: overCatch(0.5, 3), vel: [0, 0, -3], quat: ALIGNED, armOpen: closed }).fly(1);
    expect(onArm.s.outcome).toBe(Outcome.STRUCK);
  });

  test("there is land everywhere: a gentle touchdown at the abort site sets down, anything else on the ground is a crash", () => {
    const P = quiet();
    const [ax, ay] = TOWER.g.abortSite;
    expect(new Flight(P, { pos: [-200, 0, 5], vel: [0, 0, -5], quat: UPRIGHT }).fly(5).s.outcome).toBe(Outcome.GROUND);
    expect(new Flight(P, { pos: [ax, ay, 0.05], vel: [0, 0, -2], quat: UPRIGHT }).fly(5).s.outcome).toBe(Outcome.SET_DOWN);
    expect(new Flight(P, { pos: [ax, ay, 5], vel: [0, 0, -40], quat: UPRIGHT }).fly(5).s.outcome).toBe(Outcome.GROUND);
    // Gently, but 2 km out east, where the Gulf would be: still the ground, not the abort site.
    expect(new Flight(P, { pos: [2000, 0, 0.05], vel: [0, 0, -2], quat: UPRIGHT }).fly(5).s.outcome).toBe(Outcome.GROUND);
  });

  test("tilting past 1.2 rad, spinning past 10 rad/s or flying 12 km away loses it; still flying after 90 s is a timeout", () => {
    const P = quiet();
    expect(new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: tiltedX(1.25) }).fly(1).s.outcome).toBe(Outcome.LOST);
    expect(new Flight(P, { pos: [13000, 0, 3000], vel: [0, 0, 0], quat: UPRIGHT }).fly(1).s.outcome).toBe(Outcome.LOST);
    expect(new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0, 0, 11] }).fly(0.1).s.outcome).toBe(Outcome.LOST);
    const slow = new Flight(quiet({ ...FLOATING }), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(2 * MAX_TIME);
    expect(slow.s.outcome).toBe(Outcome.TIMEOUT);
    expect(slow.s.t).toBeCloseTo(MAX_TIME, 6);
  });
});

describe("sensing", () => {
  test("the booster sees the pins relative to the catch point, which moves with the carriage", () => {
    const f = new Flight(quiet(FLOATING), { pos: overCatch(12, 1), vel: [0, 0, 0], quat: ALIGNED, carriage: 2 });
    const at = (n: string) => f.observation[BOOSTER_OBSERVATION.indexOf(n as (typeof BOOSTER_OBSERVATION)[number])]!;
    expect(at("rel_z_fine")).toBeCloseTo(10 / 20, 9);
    expect(at("rel_x_fine")).toBeCloseTo(TOWER.v[0] / 20, 9);
    expect(at("up_z")).toBeCloseTo(1, 9);
  });

  test("each computer sees what happened its latency ago", () => {
    const flight = (latency: number) => {
      const seen: (readonly number[])[] = [];
      const tower: (readonly number[])[] = [];
      new Flight(quiet({ sensor_latency: latency, tower_latency: latency }), { pos: HIGH, vel: [5, 0, -200], quat: UPRIGHT }).fly(2, { fins: [0.5, 0, 0] }, (f) => {
        seen.push(f.observation);
        tower.push(f.sim.towerObservation(f.s, f.P));
      });
      return { seen, tower };
    };
    const now = flight(0);
    const late = flight(0.1);
    for (let k = 2; k < now.seen.length; k++) {
      expect(late.seen[k]).toEqual(now.seen[k - 2]!);
      expect(late.tower[k]).toEqual(now.tower[k - 2]!);
    }
  });

  test("each pilot sees the latest frame and those 0.25, 0.5, 1, 2 and 3 s before it", () => {
    const P = quiet({ sensor_latency: 0.1, tower_latency: 0.05 });
    const seen: (readonly number[])[] = [];
    const tower: (readonly number[])[] = [];
    const f = new Flight(P, { pos: HIGH, vel: [5, 0, -200], quat: UPRIGHT });
    f.fly(4, { fins: [0.5, 0, 0] }, (g) => {
      seen.push(g.observation);
      tower.push(g.sim.towerObservation(g.s, g.P));
    });
    expect(HISTORY).toEqual([0, 5, 10, 20, 40, 60]);
    const n = BOOSTER_OBSERVATION.length;
    const m = TOWER_OBSERVATION.length;
    const last = seen.length - 1;
    HISTORY.forEach((lag, k) => {
      expect(seen[last]!.slice(k * n, (k + 1) * n)).toEqual(seen[last - lag]!.slice(0, n));
      expect(tower[last]!.slice(k * m, (k + 1) * m)).toEqual(tower[last - lag]!.slice(0, m));
    });
    expect(seen[last]!.slice(0, n)).not.toEqual(seen[last - 60]!.slice(0, n)); // the frames do differ
  });

  test("the gyros and accelerometers read with their bias", () => {
    const bias: [number, number, number, number, number, number] = [0.01, -0.02, 0.005, 0.3, -0.1, 0.2];
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0.05, 0, 0], bias });
    const i = BOOSTER_OBSERVATION.indexOf("gyro_x");
    [0.05 + bias[0], bias[1], bias[2]].forEach((w, k) => expect(f.observation[i + k]).toBeCloseTo(w * 2, 9));
    bias.slice(3).forEach((a, k) => expect(f.observation[i + 3 + k]).toBeCloseTo(a / 20, 9));
  });
});

describe("determinism", () => {
  const noisy = () => quiet({ thrust_noise: 0.02, actuator_noise: 0.05, gust_strength: 4, turbulence: 2, gps_noise: 2, tower_sensor_noise: 0.1, ...SETTLED });
  const trace = (P: ReturnType<typeof quiet>, seed: number) => {
    const f = new Flight(P, { pos: HIGH, vel: [5, 0, -200], quat: UPRIGHT }, seed).ignite({ centre: 1, inner: 1 }).fly(3, { gimbal: [0.3, -0.2, 0.1], fins: [0.2, 0, 0] });
    return [...f.s.pos, ...f.s.vel, ...f.s.quat, ...f.observation, ...f.sim.towerObservation(f.s, P)];
  };

  test("the same seed flies the same attempt", () => {
    expect(trace(noisy(), 7)).toEqual(trace(noisy(), 7));
    expect(trace(noisy(), 7)).not.toEqual(trace(noisy(), 8));
  });

  test("with every noise off the random source has no say", () => {
    const saved = (x: number[]) => JSON.parse(JSON.stringify(x)) as number[];
    expect(saved(trace(quiet(SETTLED), 7))).toEqual(saved(trace(quiet(SETTLED), 8)));
  });

  test("an upright booster starts upright", () => {
    expect(up(new Flight(quiet(), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }))[2]).toBe(1);
  });
});

describe("starts", () => {
  test("lie along the real return, as training draws them", () => {
    const at = (start_altitude: number) => alongTheReturn(quiet({ start_altitude, start_speed: 340, start_offset: 2000, start_lateral_speed: 30 }));
    expect(at(7000)).toEqual({ altitude: 7000, speed: 340, offset: 2000, lateral: 30 });
    expect(at(2000).speed).toBe(340);
    expect(at(650).speed).toBeCloseTo(180, 9);
    expect(at(2600).offset).toBeCloseTo(1000, 9);
    expect(at(200)).toEqual({ altitude: 200, speed: 20, offset: 10, lateral: 1 });
  });
});

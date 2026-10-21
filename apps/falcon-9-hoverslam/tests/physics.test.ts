// What the droneship physics must get right, checked from exact starting states in a quiet world: falling,
// the engine and its limits, steering, touchdown and every way an attempt ends.

import { describe, expect, test } from "bun:test";
import { col, quatToMat } from "@rud/sim";
import {
  ambientPressure, BODY, comHeightOf, CONTROL_DT, DECK_HEIGHT, deckAt, engineThrust, FOOT_DROP, inertiaOf, LEG_SPAN, MAX_SPIN, MAX_TIME,
  HISTORY, massFlow, Outcome,
} from "../src/sim/droneship";
import { action, FLAT_AIR, Flight, heightAboveDeck, quiet, tiltedX, UPRIGHT, VACUUM } from "./world";

const G0 = 9.80665;
const HIGH: [number, number, number] = [0, 0, 3000];
const up = (f: Flight) => col(quatToMat(f.s.quat), 2);

describe("free flight", () => {
  test("falls at g in a vacuum, exactly as the integrator steps it", () => {
    const P = quiet(VACUUM);
    const f = new Flight(P, { pos: HIGH, vel: [3, -2, -50], quat: UPRIGHT }).fly(10);
    // Semi-implicit Euler: the velocity first, then the position with the new velocity.
    const n = 1000;
    const dt = 0.01;
    expect(f.s.vel[2]).toBeCloseTo(-50 - P.gravity * n * dt, 9);
    expect(f.s.pos[2]).toBeCloseTo(3000 - 50 * n * dt - (P.gravity * dt * dt * n * (n + 1)) / 2, 6);
    expect(f.s.pos[0]).toBeCloseTo(30, 9);
    expect(f.s.pos[1]).toBeCloseTo(-20, 9);
    expect(f.s.quat).toEqual(UPRIGHT);
    expect(f.s.omega).toEqual([0, 0, 0]);
    expect(f.s.t).toBeCloseTo(10, 9);
  });

  test("feels weightless in free fall and g when standing on the deck", () => {
    const P = quiet(VACUUM);
    const falling = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(1);
    expect(falling.s.specificForce.map((a) => Math.abs(a))).toEqual([0, 0, 0]);
    const standing = new Flight(P, { pos: [0, 0, heightAboveDeck(P, UPRIGHT, 0.01)], vel: [0, 0, 0], quat: UPRIGHT, legs: 1 }).fly(1);
    expect(standing.s.specificForce[2]).toBeCloseTo(P.gravity, 2);
  });

  test("holds its terminal speed and slows down to it from above", () => {
    const P = quiet(FLAT_AIR);
    const mass = P.dry_mass + 1000;
    const dragArea = P.drag_coefficient * BODY.body.axialArea + BODY.body.finDragArea; // body and grid fins
    const terminal = Math.sqrt((2 * mass * P.gravity) / (P.air_density * dragArea));
    const steady = new Flight(P, { pos: [0, 0, 5000], vel: [0, 0, -terminal], quat: UPRIGHT, fuel: 1000 }).fly(2);
    expect(steady.s.vel[2] / -terminal).toBeCloseTo(1, 4);
    const fast = new Flight(P, { pos: [0, 0, 5000], vel: [0, 0, -1.5 * terminal], quat: UPRIGHT, fuel: 1000 }).fly(5);
    expect(-fast.s.vel[2]).toBeLessThan(1.5 * terminal);
    expect(-fast.s.vel[2]).toBeGreaterThan(terminal);
  });

  test("thinner air higher up drags less", () => {
    const P = quiet();
    const drop = (z: number) => {
      const f = new Flight(P, { pos: [0, 0, z], vel: [0, 0, -200], quat: UPRIGHT }).fly(1);
      return -200 - f.s.vel[2];
    };
    // Gravity speeds both up by g; drag takes more off the low one.
    expect(drop(5000)).toBeGreaterThan(drop(1000));
    expect(drop(5000)).toBeLessThan(P.gravity);
  });
});

describe("engine", () => {
  test("lights ignition_delay after the command, using up one ignition at the command", () => {
    for (const delay of [0.5, 1.0]) {
      const P = quiet({ ...VACUUM, ignition_delay: delay });
      const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT });
      f.fly(CONTROL_DT, { engine: 1 });
      expect(f.s.ignitionsLeft).toBe(P.max_ignitions - 1);
      f.fly(delay - 2 * CONTROL_DT, { engine: 1 });
      expect({ delay, on: f.s.engineOn, starting: f.s.igniteTimer > 0 }).toEqual({ delay, on: 0, starting: true });
      f.fly(CONTROL_DT, { engine: 1 });
      expect({ delay, on: f.s.engineOn, starting: f.s.igniteTimer > 0 }).toEqual({ delay, on: 1, starting: false });
    }
  });

  test("pushes less at sea level than in vacuum, the air pressing on the nozzle exit", () => {
    const P = quiet();
    const seaLevel = 101325;
    const loss = seaLevel * 0.65;
    expect(engineThrust(1, seaLevel, P) / P.max_thrust).toBeCloseTo(1, 9);
    expect(engineThrust(1, 0, P) / (P.max_thrust + loss)).toBeCloseTo(1, 9);
    // Throttled down, the pressure loss weighs relatively more.
    expect(engineThrust(P.min_throttle, seaLevel, P) / engineThrust(1, seaLevel, P)).toBeLessThan(P.min_throttle);
    // The propellant flow does not care about the air outside.
    expect(massFlow(1, P)).toBeCloseTo(P.max_thrust / (P.isp * G0), 9);
    expect(ambientPressure(0, P)).toBeCloseTo(seaLevel, 6);
    expect(ambientPressure(P.scale_height, P) / seaLevel).toBeCloseTo(1 / Math.E, 9);
  });

  test("accelerates at vacuum thrust over mass and burns thrust / (Isp g0)", () => {
    const P = quiet(VACUUM);
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -100], quat: UPRIGHT }).ignite({ throttle: 1 }).fly(3, { throttle: 1 });
    expect(f.s.throttle).toBeCloseTo(1, 4);
    const { fuel, vel } = { fuel: f.s.fuel, vel: f.s.vel[2] };
    f.fly(CONTROL_DT, { throttle: 1 });
    const burn = P.max_thrust / (P.isp * G0);
    expect((fuel - f.s.fuel) / CONTROL_DT / burn).toBeCloseTo(1, 3);
    const mass = P.dry_mass + (fuel + f.s.fuel) / 2;
    const vacuum = P.max_thrust + 101325 * 0.65;
    expect((f.s.vel[2] - vel) / CONTROL_DT).toBeCloseTo(vacuum / mass - P.gravity, 2);
  });

  test("throttles down to min_throttle, never below", () => {
    const P = quiet(VACUUM);
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -100], quat: UPRIGHT }).ignite({ throttle: -1 }).fly(3, { throttle: -1 });
    expect(f.s.throttle).toBeCloseTo(P.min_throttle, 6);
  });

  test("runs dry and shuts down without going below empty", () => {
    const P = quiet(VACUUM);
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT, fuel: 40 }).ignite({ throttle: 1 }).fly(2, { throttle: 1 });
    expect(f.s.fuel).toBe(0);
    expect(f.s.engineOn).toBe(0);
    f.fly(1, { engine: 1, throttle: 1 });
    expect(f.s.engineOn).toBe(0);
  });

  test("allows max_ignitions starts and no more", () => {
    const P = quiet({ ...VACUUM, max_ignitions: 2 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 20], quat: UPRIGHT });
    for (let start = 0; start < 2; start++) {
      f.ignite().fly(0.5).fly(0.2, { engine: -1 });
      expect(f.s.engineOn).toBe(0);
    }
    expect(f.s.ignitionsLeft).toBe(0);
    f.fly(2, { engine: 1 });
    expect({ on: f.s.engineOn, starting: f.s.igniteTimer }).toEqual({ on: 0, starting: 0 });
  });

  test("cannot start while standing on its legs", () => {
    const P = quiet();
    const f = new Flight(P, { pos: [0, 0, heightAboveDeck(P, UPRIGHT, 0.01)], vel: [0, 0, 0], quat: UPRIGHT, legs: 1 }).fly(0.2);
    f.fly(1, { engine: 1 });
    expect({ on: f.s.engineOn, left: f.s.ignitionsLeft }).toEqual({ on: 0, left: P.max_ignitions });
  });
});

describe("mass and inertia", () => {
  test("the dry stage's two parts put its centre of mass at com_height, and its inertia is as worked out by hand", () => {
    const P = quiet({ com_height: 16 });
    const [L, R, zE, c, dry] = [47.7, 1.83, 1.0, 16, P.dry_mass];
    const engines = (dry * (L / 2 - c)) / (L / 2 - zE);
    const tube = dry - engines;
    expect((tube * (L / 2) + engines * zE) / dry).toBeCloseTo(c, 9);
    const [pitch, yaw, roll] = inertiaOf({ fuel: 0 }, P);
    const byHand = tube * (R ** 2 / 2 + L ** 2 / 12 + (L / 2 - c) ** 2) + engines * (c - zE) ** 2;
    expect(pitch / byHand).toBeCloseTo(1, 9);
    expect(yaw).toBe(pitch);
    // A hollow stage spins harder than a solid cylinder of its mass, easier than a bare shell.
    expect(roll).toBeGreaterThan(0.5 * dry * R ** 2);
    expect(roll).toBeLessThan(dry * R ** 2);
  });

  test("propellant adds pitch inertia but not roll", () => {
    const P = quiet();
    expect(inertiaOf({ fuel: 5000 }, P)[2]).toBe(inertiaOf({ fuel: 0 }, P)[2]);
    expect(inertiaOf({ fuel: 5000 }, P)[0]).not.toBe(inertiaOf({ fuel: 0 }, P)[0]);
  });
});

describe("the droneship", () => {
  test("the deck turns at the rate its roll and pitch change", () => {
    const P = quiet();
    const s = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).s;
    const [roll, rollRate, pitch, pitchRate, eps] = [0.08, 0.3, -0.12, -0.2, 1e-6];
    const now = deckAt(0, { ...s, ship: [0, 0, roll, rollRate, pitch, pitchRate] }, P);
    const then = deckAt(0, { ...s, ship: [0, 0, roll + rollRate * eps, rollRate, pitch + pitchRate * eps, pitchRate] }, P);
    // (dR/dt) Rᵀ is the skew matrix of the angular velocity.
    const spin = [0, 1, 2].map((i) => [0, 1, 2].map((j) => [0, 1, 2].reduce((a, k) => a + ((then.rotation[i]![k]! - now.rotation[i]![k]!) / eps) * now.rotation[j]![k]!, 0)));
    const numeric = [spin[2]![1]!, spin[0]![2]!, spin[1]![0]!];
    now.angular.forEach((w, i) => expect(w).toBeCloseTo(numeric[i]!, 5));
  });
});

describe("propellant slosh", () => {
  test("the liquid lags a sudden sideways push, so at first the stage takes it without the sloshing mass", () => {
    // The engine lights already gimballed: the first push sideways meets only the stage and the liquid that
    // moves with it, M - m_slosh; the sloshing part follows through its spring later.
    const push = (sloshFraction: number) => {
      const P = quiet({ ...VACUUM, slosh_fraction: sloshFraction });
      const f = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).fly(P.ignition_delay - CONTROL_DT, { engine: 1, gimbal: [1, 0] });
      const before = f.s.vel[0];
      f.fly(CONTROL_DT, { engine: 1, gimbal: [1, 0] });
      expect(f.s.engineOn).toBe(1);
      return f.s.vel[0] - before;
    };
    const P = quiet();
    const mass = P.dry_mass + P.fuel_mass;
    expect(push(0.4) / push(0)).toBeCloseTo(mass / (mass - 0.4 * P.fuel_mass), 2);
  });
});

describe("steering", () => {
  test("a gimballed engine turns the nose away from the deflection", () => {
    const P = quiet(VACUUM);
    const turn = (gimbal: [number, number]) =>
      new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT }).ignite({ throttle: 1 }).fly(0.5, { throttle: 1, gimbal }).s.omega;
    const [x0, y0] = turn([1, 0]);
    expect(y0).toBeLessThan(-0.01);
    expect(Math.abs(x0)).toBeLessThan(1e-9);
    expect(turn([-1, 0])[1]).toBeCloseTo(-y0, 9);
    expect(turn([0, 1])[0]).toBeCloseTo(-y0, 9);
  });

  test("grid fins steer in air, and the other way round with the air from the top", () => {
    const fins: [number, number] = [1, 0];
    const omega = (overrides: Record<string, number>, vz: number) =>
      new Flight(quiet(overrides), { pos: HIGH, vel: [0, 0, vz], quat: UPRIGHT }).fly(1, { fins }).s.omega;
    expect(omega(VACUUM, -150)).toEqual([0, 0, 0]);
    expect(omega({}, 150)[1]).toBeLessThan(-0.01); // tail first: the same deflection turns it the other way
    const [x, y] = omega({}, -150);
    expect(y).toBeGreaterThan(0.01);
    expect(Math.abs(x)).toBeLessThan(1e-9);
  });

  test("cold gas thrusters turn it until the gas runs out", () => {
    const P = quiet({ ...VACUUM, rcs_gas: 0.5 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(0.5, { rcs: [1, 1, 1] });
    expect(f.s.rcsGas).toBeCloseTo(0, 9);
    expect(f.s.omega.every((w) => w > 0)).toBe(true);
    const spin = [...f.s.omega];
    f.fly(1, { rcs: [1, 1, 1] });
    for (let i = 0; i < 3; i++) expect(Math.abs(f.s.omega[i]!)).toBeCloseTo(Math.abs(spin[i]!), 2);
  });
});

describe("numerical safety", () => {
  test("a fast roll does not grow the wobble", () => {
    // Torque-free, the pitch/yaw rates only turn about the axis: their size stays put, even at a fast roll.
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0.05, 0, 9] }).fly(2);
    expect(Math.hypot(f.s.omega[0], f.s.omega[1]) / 0.05).toBeCloseTo(1, 3);
    expect(f.s.omega[2] / 9).toBeCloseTo(1, 4);
  });

  test("spinning faster than a stage survives is lost", () => {
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0, 0, MAX_SPIN + 1] }).fly(CONTROL_DT);
    expect(f.s.outcome).toBe(Outcome.LOST);
  });

  test("foot friction does not spin the stage up", () => {
    const P = quiet();
    const quat = tiltedX((8 * Math.PI) / 180);
    const f = new Flight(P, { pos: [0, 0, heightAboveDeck(P, quat, 0.05, 500)], vel: [3, -2, -1], quat, fuel: 500, legs: 1, omega: [0, 0, 2] });
    let peak = 0;
    f.fly(2, {}, (g) => (peak = Math.max(peak, Math.abs(g.s.omega[2]))));
    expect(peak).toBeLessThanOrEqual(2 + 1e-3);
  });

  test("a state gone non-finite ends the attempt, and nothing non-finite reaches the flight computer", () => {
    const f = new Flight(quiet(), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT });
    f.s.omega = [Number.NaN, 0, 0];
    const obs = f.sim.step(f.s, action(), f.P);
    expect(f.s.outcome).toBe(Outcome.LOST);
    expect(obs.every(Number.isFinite)).toBe(true);
  });
});

/** The legs as the flight computer sees them, in the latest frame of the observation (deployed share, -1 torn off). */
const legsSeen = (f: Flight): number => f.observation[f.observation.length / HISTORY.length - 3]!;

describe("legs, thrusters and sensors", () => {
  test("legs deploy over leg_deploy_time and cannot be stowed again", () => {
    const P = quiet({ ...VACUUM, leg_deploy_time: 2 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(CONTROL_DT, { legs: 1 });
    f.fly(1 - CONTROL_DT, { legs: -1 }); // asking to stow them changes nothing
    expect(f.s.legs).toBeCloseTo(0.5, 9);
    expect(legsSeen(f)).toBeCloseTo(0.5, 9); // the flight computer sees it
    f.fly(1.5);
    expect(f.s.legs).toBe(1);
  });

  test("a pilot trained before legs could be commanded gets them deployed when they would survive", () => {
    const P = quiet();
    const nineOutputs = action().slice(0, 9);
    const high = new Flight(P, { pos: HIGH, vel: [0, 0, -50], quat: UPRIGHT });
    high.sim.step(high.s, nineOutputs, P);
    expect(high.s.legsCmd).toBe(0); // too high
    const fast = new Flight(P, { pos: [0, 0, 300], vel: [0, 0, -150], quat: UPRIGHT });
    fast.sim.step(fast.s, nineOutputs, P);
    expect(fast.s.legsCmd).toBe(0); // too fast
    const low = new Flight(P, { pos: [0, 0, 300], vel: [0, 0, -50], quat: UPRIGHT });
    low.sim.step(low.s, nineOutputs, P);
    expect(low.s.legsCmd).toBe(1);
  });

  test("coming down on the deck without legs is a crash", () => {
    const P = quiet();
    const onDeck = (Q: ReturnType<typeof quiet>) => [0, 0, heightAboveDeck(Q, UPRIGHT, 0.05, 500)] as [number, number, number];
    expect(new Flight(P, { pos: onDeck(P), vel: [0, 0, -1], quat: UPRIGHT, fuel: 500 }).fly(5).s.outcome).toBe(Outcome.CRASHED);
    // Deploying but not yet locked when the base reaches the deck: they take no load.
    const slow = quiet({ leg_deploy_time: 4 });
    expect(new Flight(slow, { pos: onDeck(slow), vel: [0, 0, -1], quat: UPRIGHT, fuel: 500, legs: 0.9 }).fly(5).s.outcome).toBe(Outcome.CRASHED);
  });

  test("legs out in too strong an airflow are torn off", () => {
    const P = quiet({ leg_max_q: 10 });
    const fast = new Flight(P, { pos: [0, 0, 500], vel: [0, 0, -150], quat: UPRIGHT, legs: 1 }).fly(0.2); // q ≈ 13 kPa
    expect(fast.s.legsBroken).toBe(1);
    expect(legsSeen(fast)).toBe(-1); // the flight computer knows
    const slow = new Flight(P, { pos: [0, 0, 500], vel: [0, 0, -60], quat: UPRIGHT }).fly(0.2, { legs: 1 }); // q ≈ 2 kPa
    expect(slow.s.legsBroken).toBe(0);
  });

  test("the flight computer ignores a leg command in too strong an airflow", () => {
    const P = quiet({ leg_max_q: 40 });
    const fast = new Flight(P, { pos: [0, 0, 500], vel: [0, 0, -150], quat: UPRIGHT }).fly(0.2, { legs: 1 }); // q ≈ 13 kPa, over 7 kPa
    expect(fast.s.legsCmd).toBe(0);
    expect(fast.s.legs).toBe(0);
    const slower = new Flight(P, { pos: [0, 0, 500], vel: [0, 0, -100], quat: UPRIGHT }).fly(0.2, { legs: 1 }); // q ≈ 6 kPa
    expect(slower.s.legsCmd).toBe(1);
    expect(slower.s.legs).toBeGreaterThan(0);
  });

  test("torn-off legs cannot be landed on", () => {
    const P = quiet();
    const f = new Flight(P, { pos: [0, 0, heightAboveDeck(P, UPRIGHT, 0.05, 500)], vel: [0, 0, -1], quat: UPRIGHT, fuel: 500, legs: 1 });
    f.s.legsBroken = 1;
    expect(f.fly(5).s.outcome).toBe(Outcome.CRASHED);
  });

  test("cold gas thrusters push as well as turn", () => {
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(0.5, { rcs: [0, 1, 0] });
    expect(f.s.vel[0]).toBeGreaterThan(0); // pushed sideways at the top...
    expect(f.s.omega[1]).toBeGreaterThan(0); // ...which also turns it
  });

  test("a pitch swing dies out in air and not in vacuum", () => {
    const swing = (overrides: Record<string, number>) => {
      const omegas: number[] = [];
      new Flight(quiet(overrides), { pos: HIGH, vel: [0, 0, -150], quat: UPRIGHT, omega: [0.1, 0, 0] }).fly(14, {}, (f) => omegas.push(f.s.omega[0]));
      return omegas;
    };
    expect(swing(VACUUM).at(-1)! / 0.1).toBeCloseTo(1, 3);
    // In air the stage weathervanes back and forth, ever less: the grid fins at the top damp it, about halving the
    // swing every 4 s at 150 m/s, as a lightly damped arrow does.
    const inAir = swing({}).map(Math.abs);
    expect(Math.max(...inAir.slice(120, 160))).toBeLessThan(0.3 * 0.1);
    expect(Math.max(...inAir.slice(240))).toBeLessThan(0.1 * 0.1);
  });

  test("the pilot sees the latest frame and those a quarter, half and whole second before", () => {
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT });
    const heights: number[] = [];
    f.fly(1.25, {}, (g) => heights.push(g.observation[2]!));
    const frame = f.observation.length / HISTORY.length;
    HISTORY.forEach((lag, k) => expect(f.observation[k * frame + 2]).toBeCloseTo(heights.at(-1 - lag)!, 9));
  });

  test("the flight computer reads its gyros and accelerometers with their bias", () => {
    const bias: [number, number, number, number, number, number] = [0.01, -0.02, 0.005, 0.3, -0.1, 0.2];
    const f = new Flight(quiet(VACUUM), { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT, omega: [0.05, 0, 0], bias });
    [0.05 + bias[0], bias[1], bias[2]].forEach((w, i) => expect(f.observation[18 + i]).toBeCloseTo(w * 2, 9));
    bias.slice(3).forEach((a, i) => expect(f.observation[21 + i]).toBeCloseTo(a / 20, 9)); // weightless: only the bias
  });
});

describe("touchdown and endings", () => {
  const onDeck = (P: ReturnType<typeof quiet>, quat = UPRIGHT, gap = 0.05) => [0, 0, heightAboveDeck(P, quat, gap, 500)] as [number, number, number];

  test("a gentle touchdown settles on the legs and counts as landed", () => {
    const P = quiet();
    const f = new Flight(P, { pos: onDeck(P), vel: [0, 0, -1], quat: UPRIGHT, fuel: 500, legs: 1 }).fly(10);
    expect(f.s.outcome).toBe(Outcome.LANDED);
    expect(f.s.contacts).toBe(4);
    expect(f.s.impact).toBeLessThan(P.leg_crush_speed);
    expect(f.s.t).toBeLessThan(4);
  });

  test("touching down sliding sideways breaks the legs", () => {
    const P = quiet();
    const ok = new Flight(P, { pos: onDeck(P), vel: [P.leg_side_speed - 0.5, 0, -1], quat: UPRIGHT, fuel: 500, legs: 1 }).fly(10);
    expect(ok.s.outcome).not.toBe(Outcome.CRASHED);
    const broken = new Flight(P, { pos: onDeck(P), vel: [P.leg_side_speed + 1, 0, -1], quat: UPRIGHT, fuel: 500, legs: 1 }).fly(10);
    expect(broken.s.outcome).toBe(Outcome.CRASHED);
  });

  test("touching down leaning against the deck breaks the legs", () => {
    const P = quiet();
    const limit = (P.leg_touch_tilt * Math.PI) / 180;
    for (const [lean, crashed] of [[limit - (3 * Math.PI) / 180, false], [limit + (3 * Math.PI) / 180, true]] as const) {
      const quat = tiltedX(lean);
      const f = new Flight(P, { pos: onDeck(P, quat), vel: [0, 0, -1], quat, fuel: 500, legs: 1 }).fly(10);
      expect(f.s.outcome === Outcome.CRASHED).toBe(crashed);
      expect(Math.abs(f.s.touchTilt - lean)).toBeLessThan((1 * Math.PI) / 180);
    }
  });

  test("touching down faster than the legs can take is a crash", () => {
    const P = quiet();
    const f = new Flight(P, { pos: onDeck(P), vel: [0, 0, -(P.leg_crush_speed + 2)], quat: UPRIGHT, fuel: 500, legs: 1 }).fly(5);
    expect(f.s.outcome).toBe(Outcome.CRASHED);
  });

  // The lean at which the centre of mass passes beyond the feet: towards one leg, and towards the gap between two (the
  // line between neighbouring feet is LEG_SPAN / sqrt 2 from the axis). Legs that take any lean at touchdown, to see
  // the tipping alone.
  for (const towards of ["one leg", "two legs"] as const) {
    test(`it tips over once its centre of mass passes beyond the feet (towards ${towards}), and not before`, () => {
      const P = quiet({ leg_touch_tilt: 60 });
      const height = comHeightOf({ fuel: 500 }, P) + FOOT_DROP;
      const limit = Math.atan((towards === "one leg" ? LEG_SPAN : LEG_SPAN / Math.SQRT2) / height);
      const axis: [number, number, number] = towards === "one leg" ? [1, 0, 0] : [Math.SQRT1_2, Math.SQRT1_2, 0];
      const lean = (angle: number) => {
        const quat: [number, number, number, number] = [Math.cos(angle / 2), ...axis.map((a) => a * Math.sin(angle / 2))] as [number, number, number, number];
        return new Flight(P, { pos: onDeck(P, quat), vel: [0, 0, 0], quat, fuel: 500, legs: 1 }).fly(15);
      };
      const within = lean(limit - (4 * Math.PI) / 180);
      expect(within.s.outcome).not.toBe(Outcome.TIPPED); // it falls back onto its legs
      expect(Math.acos(col(quatToMat(within.s.quat), 2)[2])).toBeLessThan((3 * Math.PI) / 180);
      expect(lean(limit + (4 * Math.PI) / 180).s.outcome).toBe(Outcome.TIPPED);
    });
  }

  test("coming down beside the ship is a splash", () => {
    const P = quiet();
    const f = new Flight(P, { pos: [200, 0, 40], vel: [0, 0, -10], quat: UPRIGHT }).fly(10);
    expect(f.s.outcome).toBe(Outcome.SPLASHED);
  });

  test("tilting past 1.2 rad or drifting 2.5 km away loses it", () => {
    const P = quiet();
    expect(new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: tiltedX(1.25) }).fly(1).s.outcome).toBe(Outcome.LOST);
    expect(new Flight(P, { pos: [2600, 0, 3000], vel: [0, 0, 0], quat: UPRIGHT }).fly(1).s.outcome).toBe(Outcome.LOST);
    expect(new Flight(P, { pos: [0, 0, 6100], vel: [0, 0, 0], quat: UPRIGHT }).fly(1).s.outcome).toBe(Outcome.LOST);
  });

  test("still flying after a minute is a timeout", () => {
    const P = quiet({ ...VACUUM, gravity: 1 });
    const f = new Flight(P, { pos: HIGH, vel: [0, 0, 0], quat: UPRIGHT }).fly(2 * MAX_TIME);
    expect(f.s.outcome).toBe(Outcome.TIMEOUT);
    expect(f.s.t).toBeCloseTo(MAX_TIME, 6);
  });

  test("an empty, upright booster on a calm sea stays put on the deck", () => {
    const P = quiet();
    const f = new Flight(P, { pos: onDeck(P, UPRIGHT, 0.0), vel: [0, 0, 0], quat: UPRIGHT, fuel: 500, legs: 1 }).fly(1);
    expect(f.s.pos[2]).toBeGreaterThan(DECK_HEIGHT);
    expect(Math.hypot(...f.s.vel)).toBeLessThan(0.05);
    expect(up(f)[2]).toBeCloseTo(1, 6);
  });
});

describe("sensing", () => {
  test("the flight computer sees what happened sensor_latency ago", () => {
    const flight = (latency: number) => {
      const observations: (readonly number[])[] = [];
      new Flight(quiet({ sensor_latency: latency }), { pos: HIGH, vel: [5, 0, -100], quat: UPRIGHT }).fly(2, { fins: [0.5, 0] }, (f) =>
        observations.push(f.observation),
      );
      return observations;
    };
    const now = flight(0);
    const late = flight(0.1);
    for (let k = 2; k < now.length; k++) expect(late[k]).toEqual(now[k - 2]!);
  });
});

describe("determinism", () => {
  const nominal = () => quiet({ thrust_noise: 0.02, actuator_noise: 0.05, gust_strength: 4, turbulence: 2, gps_noise: 2 });
  const trace = (P: ReturnType<typeof quiet>, seed: number) => {
    const f = new Flight(P, { pos: HIGH, vel: [5, 0, -100], quat: UPRIGHT }, seed).ignite({ throttle: 0.5 }).fly(3, { throttle: 0.5, gimbal: [0.3, -0.2] });
    return [...f.s.pos, ...f.s.vel, ...f.s.quat, ...f.observation];
  };

  test("the same seed flies the same attempt", () => {
    expect(trace(nominal(), 7)).toEqual(trace(nominal(), 7));
    expect(trace(nominal(), 7)).not.toEqual(trace(nominal(), 8));
  });

  test("with every noise off the random source has no say", () => {
    // Through JSON: a noise term of 0 times a negative draw is -0, which changes nothing but the sign of zero.
    const saved = (x: number[]) => JSON.parse(JSON.stringify(x)) as number[];
    expect(saved(trace(quiet(), 7))).toEqual(saved(trace(quiet(), 8)));
  });
});

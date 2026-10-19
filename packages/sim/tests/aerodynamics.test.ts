import { describe, expect, test } from "bun:test";
import { Aerodynamics, dot, dragRise, finChoke, norm, rad, smoothstep, type Airflow, type BodyGeometry, type Vec2, type Vec3 } from "../src";

const GEOMETRY: BodyGeometry = {
  length: 40, axialArea: 10, lateralArea: 150, cpFraction: 0.6, cpBroadside: 0.5, crossflowDrag: 1.2,
  finArea: 5, finDrop: 1, finMaxDeflection: rad(20), finStallFalloff: rad(4), finDragArea: 3, finInducedDrag: 1,
  legDragArea: 4, plumeShield: 0.8, plumeThrustScale: 0.5,
};
const body = new Aerodynamics(GEOMETRY);
/** The fins without their drag, to look at their lift alone. */
const liftOnly = new Aerodynamics({ ...GEOMETRY, finDragArea: 0 });
const P = { drag_coefficient: 0.8, grid_fin_authority: 1, fin_stall_angle: 22 };
const RHO = 1.2;
const SOUND = 340;
const H = 15; // centre of mass above the base, below the centre of pressure at 24 m
const loads = (vAir: Vec3, fins: Vec2 = [0, 0], more: Partial<Airflow> = {}, b = body) =>
  b.loads({ vAir, omega: [0, 0, 0], air: RHO, sound: SOUND, fins, legs: 0, thrust: 0, h: H, comXY: [0, 0], ...more }, P);
const lift = (vAir: Vec3, fins: Vec2 = [0, 0], more: Partial<Airflow> = {}) => loads(vAir, fins, more, liftOnly);
/** Air arriving `deg` degrees off the axis in the x plane, at `speed`, as when falling engine first. */
const angled = (deg: number, speed = 100): Vec3 => [speed * Math.sin(rad(deg)), 0, -speed * Math.cos(rad(deg))];
const q = (speed: number) => 0.5 * RHO * speed ** 2;

describe("body drag", () => {
  test("no air, no loads", () => {
    const l = loads([30, -20, -200], [1, 1], { air: 0, omega: [0.1, 0.2, 0], legs: 1, thrust: 5e5 });
    for (const v of [l.drag, l.dragTorque, l.fins, l.finsTorque]) expect(v.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("opposes the airflow and grows with the square of speed below the transonic range", () => {
    for (const v of [[0, 0, -100], [50, 0, -100], [-20, 35, 80], [10, 10, 0]] as Vec3[]) {
      expect(dot(loads(v).drag, v)).toBeLessThan(0);
      const twice = loads([2 * v[0], 2 * v[1], 2 * v[2]]).drag;
      expect(norm(twice) / norm(loads(v).drag)).toBeCloseTo(4, 6);
    }
  });

  test("along the body it is q · Cd · frontal area, and makes no torque", () => {
    expect(loads([0, 0, -100]).drag[2] / (q(100) * P.drag_coefficient * 10)).toBeCloseTo(1, 6);
    expect(loads([0, 0, -150]).dragTorque.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("with the centre of mass off the axis, drag along the body twists the stage", () => {
    const l = loads([0, 0, -100], [0, 0], { comXY: [0.2, -0.1] });
    expect(l.dragTorque[0]).toBeCloseTo(0.1 * l.drag[2], 6);
    expect(l.dragTorque[1]).toBeCloseTo(0.2 * l.drag[2], 6);
    expect(l.dragTorque[2]).toBe(0);
  });

  test("rises 60% through the transonic range", () => {
    expect(dragRise(0.7)).toBe(1);
    expect(dragRise(1.1)).toBeCloseTo(1.6, 12);
    expect(dragRise(2)).toBeCloseTo(1.6, 12);
    const subsonic = loads([0, 0, -0.7 * SOUND]).drag[2] / 0.7 ** 2;
    const supersonic = loads([0, 0, -1.2 * SOUND]).drag[2] / 1.2 ** 2;
    expect(supersonic / subsonic).toBeCloseTo(1.6, 4);
  });

  test("side on, it is a cylinder in crossflow acting halfway up", () => {
    const side = loads([100, 0, 0]);
    expect(side.drag[0] / (-q(100) * 1.2 * 150)).toBeCloseTo(1, 6);
    expect(side.dragTorque[1] / ((0.5 * 40 - H) * side.drag[0])).toBeCloseTo(1, 6);
  });

  test("side drag turns the nose against the motion when the centre of pressure is above the centre of mass", () => {
    expect(loads([20, 0, -100]).dragTorque[1]).toBeLessThan(0);
    expect(loads([20, 0, -100], [0, 0], { h: 30 }).dragTorque[1]).toBeGreaterThan(0);
  });

  test("deployed legs add drag", () => {
    const stowed = loads([0, 0, -100]).drag[2];
    const deployed = loads([0, 0, -100], [0, 0], { legs: 1 }).drag[2];
    expect((deployed - stowed) / (q(100) * 4)).toBeCloseTo(1, 6);
    expect((loads([0, 0, -100], [0, 0], { legs: 0.5 }).drag[2] - stowed) / (deployed - stowed)).toBeCloseTo(0.5, 6);
  });

  test("the plume blanks out the base drag when firing into the flow", () => {
    const base = loads([0, 0, -100]).drag[2];
    expect(loads([0, 0, -100], [0, 0], { thrust: 800e3 }).drag[2]).toBeLessThan(0.3 * base);
    expect(loads([0, 0, -100], [0, 0], { thrust: 20e3 }).drag[2]).toBeGreaterThan(0.5 * base); // a weak plume barely shields
    // With the air arriving from the top the plume points downstream and shields nothing.
    expect(loads([0, 0, 100], [0, 0], { thrust: 800e3 }).drag[2] / loads([0, 0, 100]).drag[2]).toBeCloseTo(1, 9);
  });

  test("turning through the air is damped", () => {
    const still = loads([0, 0, -150]);
    const turning = loads([0, 0, -150], [0, 0], { omega: [0.1, -0.05, 0] });
    const damping = [0, 1].map((i) => turning.dragTorque[i]! - still.dragTorque[i]!);
    const sweep = ((40 - H) ** 3 + H ** 3) / 3;
    const expected = -0.5 * RHO * P.drag_coefficient * (150 / 40) * 150 * sweep;
    expect(damping[0]! / (expected * 0.1)).toBeCloseTo(1, 3);
    expect(damping[1]! / (expected * -0.05)).toBeCloseTo(1, 3);
    // The fins sweeping through the air resist the turn too.
    expect(turning.finsTorque[0] - still.finsTorque[0]).toBeLessThan(0);
  });
});

describe("grid fins", () => {
  const stall = rad(P.fin_stall_angle);

  test("follow their deflection in air from either end", () => {
    const falling = lift([0, 0, -100], [1, 0]);
    expect(falling.fins[0] / (q(100) * 5)).toBeCloseTo(1, 6); // full deflection, straight flow: authority · q · area
    expect(falling.fins[1]).toBe(0);
    expect(lift([0, 0, -100], [-0.5, 0]).fins[0]).toBeCloseTo(-0.5 * falling.fins[0], 6);
    expect(lift([0, 0, -100], [0, 1]).fins[1]).toBeCloseTo(falling.fins[0], 6);
    // Tail first, air from the top: the lattice works the same, so the same deflection pushes the other way.
    expect(lift([0, 0, 100], [1, 0]).fins[0]).toBeCloseTo(-falling.fins[0], 6);
    expect(falling.finsTorque[1]).toBeGreaterThan(0);
    expect(lift([0, 0, -100], [0, 1]).finsTorque[0]).toBeLessThan(0);
  });

  test("lift grows linearly up to the stall angle, then breaks down", () => {
    const slope = 1 / rad(20);
    expect(body.finLift(rad(10), stall)).toBeCloseTo(slope * rad(10), 12);
    expect(body.finLift(stall, stall)).toBeCloseTo(slope * stall, 12);
    const peak = slope * stall;
    expect(body.finLift(stall + rad(4), stall)).toBeLessThan(0.9 * peak);
    expect(body.finLift(stall + rad(15), stall)).toBeLessThan(0.65 * peak);
    expect(body.finLift(stall + rad(15), stall)).toBeGreaterThan(0.4 * peak);
    expect(body.finLift(-(stall + rad(8)), stall)).toBeCloseTo(-body.finLift(stall + rad(8), stall), 12);
  });

  test("airflow from the side adds to a fin's angle and can stall it", () => {
    // 10° of sideways flow: half deflection (10° + 10°) is below the stall, full deflection (20° + 10°) past it.
    expect(lift(angled(-10), [1, 0]).fins[0]).toBeLessThan(lift(angled(-10), [0.5, 0]).fins[0]);
    expect(lift(angled(10), [1, 0]).fins[0]).toBeGreaterThan(lift(angled(10), [0.5, 0]).fins[0]);
  });

  test("undeflected fins push against sideways motion through the air, tail first too", () => {
    expect(lift(angled(10)).fins[0]).toBeLessThan(0);
    expect(lift(angled(-10)).fins[0]).toBeGreaterThan(0);
    expect(lift([10, 0, 100]).fins[0]).toBeLessThan(0);
    expect(lift([-10, 0, 100]).fins[0]).toBeGreaterThan(0);
  });

  test("lift fades out broadside, leaving their drag", () => {
    const side = loads([100, 0, 0], [1, 0]).fins;
    expect(side[0] / (-q(100) * 3)).toBeCloseTo(1, 6);
    expect(Math.abs(side[1])).toBe(0);
  });

  test("drag acts along the flow and grows with lift", () => {
    const straight = loads([0, 0, -100]).fins;
    expect(straight[2] / (q(100) * 3)).toBeCloseTo(1, 6);
    expect(loads([0, 0, -100], [0.5, 0]).fins[2] / straight[2]).toBeCloseTo(1.25, 6);
  });

  test("at the top, they steady the stage like an arrow's feathers", () => {
    // Sliding +x while falling engine first: fin drag at the top swings the nose against the motion.
    expect(loads(angled(10)).finsTorque[1]).toBeLessThan(0);
  });

  test("choke near Mach 1 and recover beyond it", () => {
    expect(finChoke(0.7)).toBe(1);
    expect(finChoke(1.0)).toBeCloseTo(0.5, 12);
    expect(finChoke(1.5)).toBe(1);
    const per = (mach: number) => lift([0, 0, -mach * SOUND], [0.5, 0]).fins[0] / q(mach * SOUND);
    expect(per(1.0) / per(0.6)).toBeCloseTo(0.5, 5);
  });

  test("smoothstep is an S-curve from 0 to 1", () => {
    expect([smoothstep(-1), smoothstep(0), smoothstep(0.5), smoothstep(1), smoothstep(2)]).toEqual([0, 0, 0.5, 1, 1]);
  });
});

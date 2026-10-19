import { describe, expect, test } from "bun:test";
import { Aerodynamics, dot, dragRise, finChoke, norm, rad, smoothstep, type Vec3 } from "../src";

const body = new Aerodynamics({
  length: 40, axialArea: 10, lateralArea: 150, cpFraction: 0.6, cpBroadside: 0.5, crossflowDrag: 1.2,
  finArea: 5, finDrop: 1, finMaxDeflection: rad(20), finStallFalloff: rad(4),
});
const P = { drag_coefficient: 0.8, grid_fin_authority: 1, fin_stall_angle: 22 };
const RHO = 1.2;
const SOUND = 340;
const H = 15; // centre of mass above the base, below the centre of pressure at 24 m
const loads = (vAir: Vec3, fins: [number, number] = [0, 0], { h = H, air = RHO, sound = SOUND } = {}) =>
  body.loads(vAir, air, sound, fins, h, [0, 0], P);
/** Air arriving `deg` degrees off the axis in the x plane, at `speed`, as when falling engine first. */
const angled = (deg: number, speed = 100): Vec3 => [speed * Math.sin(rad(deg)), 0, -speed * Math.cos(rad(deg))];
const q = (speed: number) => 0.5 * RHO * speed ** 2;

describe("body drag", () => {
  test("no air, no loads", () => {
    const l = loads([30, -20, -200], [1, 1], { air: 0 });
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
    expect(loads([0, 0, -100]).drag[2]).toBeCloseTo(q(100) * P.drag_coefficient * 10, 2);
    expect(loads([0, 0, -150]).dragTorque.map(Math.abs)).toEqual([0, 0, 0]);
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
    // Torque about the centre of mass from a force at 0.5 of the length.
    expect(side.dragTorque[1] / ((0.5 * 40 - H) * side.drag[0])).toBeCloseTo(1, 6);
  });

  test("with the centre of mass off the axis, drag along the body twists the stage", () => {
    const l = body.loads([0, 0, -100], RHO, SOUND, [0, 0], H, [0.2, -0.1], P);
    expect(l.dragTorque[0]).toBeCloseTo(0.1 * l.drag[2], 6);
    expect(l.dragTorque[1]).toBeCloseTo(0.2 * l.drag[2], 6);
    expect(l.dragTorque[2]).toBe(0);
  });

  test("side drag turns the nose against the motion when the centre of pressure is above the centre of mass", () => {
    // Moving +x: drag pushes -x at the centre of pressure, so the nose swings towards -x (about -y).
    expect(loads([20, 0, -100]).dragTorque[1]).toBeLessThan(0);
    // With the centre of mass above the centre of pressure, the other way.
    expect(loads([20, 0, -100], [0, 0], { h: 30 }).dragTorque[1]).toBeGreaterThan(0);
  });
});

describe("grid fins", () => {
  const stall = rad(P.fin_stall_angle);

  test("follow their deflection in air from either end", () => {
    const falling = loads([0, 0, -100], [1, 0]);
    expect(falling.fins[0] / (q(100) * 5)).toBeCloseTo(1, 6); // full deflection, straight flow: authority · q · area
    expect(falling.fins[1]).toBe(0);
    expect(loads([0, 0, -100], [-0.5, 0]).fins[0]).toBeCloseTo(-0.5 * falling.fins[0], 6);
    expect(loads([0, 0, -100], [0, 1]).fins[1]).toBeCloseTo(falling.fins[0], 6);
    // Tail first, air from the top: the lattice works the same, so the same deflection pushes the other way.
    expect(loads([0, 0, 100], [1, 0]).fins[0]).toBeCloseTo(-falling.fins[0], 6);
    expect(loads([0, 0, -100], [1, 0]).finsTorque[1]).toBeGreaterThan(0);
    expect(loads([0, 0, -100], [0, 1]).finsTorque[0]).toBeLessThan(0);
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
    const half = loads(angled(-10), [0.5, 0]).fins[0];
    const full = loads(angled(-10), [1, 0]).fins[0];
    expect(full).toBeLessThan(half);
    // The other way the sideways flow takes angle off, and full deflection gives more.
    expect(loads(angled(10), [1, 0]).fins[0]).toBeGreaterThan(loads(angled(10), [0.5, 0]).fins[0]);
  });

  test("undeflected fins push against sideways motion through the air, tail first too", () => {
    expect(loads(angled(10), [0, 0]).fins[0]).toBeLessThan(0);
    expect(loads(angled(-10), [0, 0]).fins[0]).toBeGreaterThan(0);
    expect(loads([10, 0, 100], [0, 0]).fins[0]).toBeLessThan(0);
    expect(loads([-10, 0, 100], [0, 0]).fins[0]).toBeGreaterThan(0);
  });

  test("fade out as the flow turns broadside", () => {
    expect(loads([100, 0, 0], [1, 0]).fins.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("choke near Mach 1 and recover beyond it", () => {
    expect(finChoke(0.7)).toBe(1);
    expect(finChoke(1.0)).toBeCloseTo(0.5, 12);
    expect(finChoke(1.5)).toBe(1);
    const per = (mach: number) => loads([0, 0, -mach * SOUND], [0.5, 0]).fins[0] / q(mach * SOUND);
    expect(per(1.0) / per(0.6)).toBeCloseTo(0.5, 5);
  });

  test("smoothstep is an S-curve from 0 to 1", () => {
    expect([smoothstep(-1), smoothstep(0), smoothstep(0.5), smoothstep(1), smoothstep(2)]).toEqual([0, 0, 0.5, 1, 1]);
  });
});

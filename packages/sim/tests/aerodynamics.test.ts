import { describe, expect, test } from "bun:test";
import { Aerodynamics, dot, norm, type Vec3 } from "../src";

const body = new Aerodynamics({ length: 40, axialArea: 10, lateralArea: 150, cpFraction: 0.6, finArea: 5, finDrop: 1 });
const P = { drag_coefficient: 0.8, grid_fin_authority: 1 };
const RHO = 1.2;
const H = 15; // centre of mass above the base, below the centre of pressure at 24 m
const loads = (vAir: Vec3, fins: [number, number] = [0, 0], h = H, air = RHO) => body.loads(vAir, air, fins, h, [0, 0], P);

describe("aerodynamics", () => {
  test("no air, no loads", () => {
    const l = loads([30, -20, -200], [1, 1], H, 0);
    for (const v of [l.drag, l.dragTorque, l.fins, l.finsTorque]) expect(v.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("drag opposes the airflow and grows with the square of speed", () => {
    for (const v of [[0, 0, -100], [50, 0, -100], [-20, 35, 80], [10, 10, 0]] as Vec3[]) {
      expect(dot(loads(v).drag, v)).toBeLessThan(0);
      const twice = loads([2 * v[0], 2 * v[1], 2 * v[2]]).drag;
      expect(norm(twice) / norm(loads(v).drag)).toBeCloseTo(4, 6);
    }
    // Straight along the body: q · Cd · frontal area.
    expect(loads([0, 0, -100]).drag[2]).toBeCloseTo(0.5 * RHO * 100 ** 2 * P.drag_coefficient * 10, 2);
  });

  test("flow along the body makes no torque", () => {
    expect(loads([0, 0, -150]).dragTorque.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("side drag turns the nose against the motion when the centre of pressure is above the centre of mass", () => {
    // Moving +x: drag pushes -x at the centre of pressure, so the nose swings towards -x (about -y).
    expect(loads([20, 0, -100]).dragTorque[1]).toBeLessThan(0);
    // With the centre of mass above the centre of pressure, the other way.
    expect(loads([20, 0, -100], [0, 0], 30).dragTorque[1]).toBeGreaterThan(0);
  });

  test("grid fins bite in air from the base, follow their deflection and do nothing in air from the top", () => {
    const falling = loads([0, 0, -100], [1, 0]);
    expect(falling.fins[0]).toBeGreaterThan(0);
    expect(falling.fins[1]).toBe(0);
    expect(loads([0, 0, -100], [-0.5, 0]).fins[0]).toBeCloseTo(-0.5 * falling.fins[0], 6);
    expect(loads([0, 0, -100], [0, 1]).fins[1]).toBeCloseTo(falling.fins[0], 6);
    expect(loads([0, 0, 100], [1, 1]).fins.map(Math.abs)).toEqual([0, 0, 0]);
  });

  test("grid fins lose authority with the flow's angle to the body", () => {
    // flow = cos(angle): at 60° off the axis, half the force of straight flow at the same speed.
    const straight = loads([0, 0, -100], [1, 0]).fins[0];
    const oblique = loads([100 * Math.sin(Math.PI / 3), 0, -100 * Math.cos(Math.PI / 3)], [1, 0]).fins[0];
    expect(oblique / straight).toBeCloseTo(0.5, 4);
    expect(loads([100, 0, 0], [1, 0]).fins[0]).toBe(0);
  });

  test("fins at the top turn the nose with their deflection", () => {
    expect(loads([0, 0, -100], [1, 0]).finsTorque[1]).toBeGreaterThan(0);
    expect(loads([0, 0, -100], [0, 1]).finsTorque[0]).toBeLessThan(0);
  });
});

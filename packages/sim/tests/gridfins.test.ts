import { describe, expect, test } from "bun:test";
import { Aerodynamics, cross, dot, GridFins, norm, rad, type BodyGeometry, type FinFlow, type GridFinGeometry, type Vec3 } from "../src";

const P = { drag_coefficient: 0.8, grid_fin_authority: 1, fin_stall_angle: 22 };
const RHO = 1.2;
const SOUND = 340;
const H = 20;
const FOUR: GridFinGeometry = {
  azimuths: [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2], height: 60, radius: 5, area: 4, maxDeflection: rad(20),
  stallFalloff: rad(4), dragArea: 2, inducedDrag: 1,
};
const THREE: GridFinGeometry = { ...FOUR, azimuths: [Math.PI / 2, Math.PI / 2 + (2 * Math.PI) / 3, Math.PI / 2 + (4 * Math.PI) / 3] };
const flow = (vAir: Vec3, deflections: readonly number[], more: Partial<FinFlow> = {}): FinFlow => ({
  vAir, omega: [0, 0, 0], air: RHO, sound: SOUND, deflections, h: H, comXY: [0, 0], ...more,
});
const FALLING: Vec3 = [0, 0, -100];

describe("mixing", () => {
  test("a command along one axis needs no other axis, and fully deflects the fin that moves most", () => {
    for (const geometry of [FOUR, THREE]) {
      const fins = new GridFins({ ...geometry, dragArea: 0 });
      for (const [k, command] of ([[1, 0, 0], [0, 1, 0], [0, 0, 1]] as Vec3[]).entries()) {
        const d = fins.mix(command);
        expect(Math.max(...d.map(Math.abs))).toBeCloseTo(1, 12);
        // Small deflections: lift is linear, so the force and roll follow the mixer's axes exactly.
        const small = fins.mix([command[0] * 0.05, command[1] * 0.05, command[2] * 0.05]);
        const { force, torque } = fins.loads(flow(FALLING, small), P);
        const wanted = [force[0], force[1], torque[2]];
        wanted.forEach((x, j) => (j === k ? expect(Math.abs(x)).toBeGreaterThan(1000) : expect(Math.abs(x)).toBeLessThan(1e-6)));
        expect(wanted[k]).toBeGreaterThan(0);
      }
    }
  });

  test("four fins: each takes minus sine and cosine of its azimuth", () => {
    const fins = new GridFins(FOUR);
    FOUR.azimuths.forEach((a, i) => {
      expect(fins.mix([1, 0, 0])[i]).toBeCloseTo(-Math.sin(a), 12);
      expect(fins.mix([0, 1, 0])[i]).toBeCloseTo(Math.cos(a), 12);
      expect(fins.mix([0, 0, 1])[i]).toBeCloseTo(1, 12);
    });
  });

  test("clips to the fins' range and refuses fewer than three fins", () => {
    expect(new GridFins(FOUR).mix([1, 1, 1]).every((d) => Math.abs(d) <= 1)).toBe(true);
    expect(() => new GridFins({ ...FOUR, azimuths: [0, Math.PI] })).toThrow();
  });
});

describe("loads", () => {
  test("no air, no loads", () => {
    const { force, torque } = new GridFins(FOUR).loads(flow([30, -20, -200], [1, -1, 0.5, 0], { air: 0, omega: [0.1, 0, 0.2] }), P);
    expect([...force, ...torque].map(Math.abs)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  test("four fins with half the area each lift as the two-pair model's fins on the axis", () => {
    // aerodynamics.ts lumps the fins into two pairs: x force from fins[0], y from fins[1], on the axis.
    const geometry: BodyGeometry = {
      length: FOUR.height + 1, axialArea: 10, lateralArea: 150, crossflowDrag: 1.2, crossflowFactor: 0.68, baseArea: 10,
      finArea: 2 * FOUR.area, finDrop: 1, finMaxDeflection: FOUR.maxDeflection, finStallFalloff: FOUR.stallFalloff, finDragArea: 0,
      finInducedDrag: 0, legDragArea: 0, plumeShield: 0, plumeThrustScale: 1,
    };
    const pairs = new Aerodynamics(geometry);
    const fins = new GridFins({ ...FOUR, dragArea: 0 });
    for (const [vAir, cmd] of [[[0, 0, -150], [0.3, -0.5]], [[20, -10, -120], [0.1, 0.2]], [[0, 0, 150], [-0.4, 0.4]]] as [Vec3, [number, number]][]) {
      const old = pairs.loads({ vAir, omega: [0, 0, 0], air: RHO, sound: SOUND, fins: cmd, legs: 0, thrust: 0, h: H, comXY: [0, 0] }, P);
      const now = fins.loads(flow(vAir, fins.mix([cmd[0], cmd[1], 0])), P);
      [0, 1, 2].forEach((j) => expect(now.force[j]).toBeCloseTo(old.fins[j]!, 6));
      [0, 1, 2].forEach((j) => expect(now.torque[j]).toBeCloseTo(old.finsTorque[j]!, 4));
    }
  });

  test("steer the other way with the air from the top", () => {
    const fins = new GridFins(THREE);
    const d = fins.mix([0.5, 0, 0]);
    expect(fins.loads(flow([0, 0, -100], d), P).force[0]).toBeGreaterThan(0);
    expect(fins.loads(flow([0, 0, 100], d), P).force[0]).toBeLessThan(0);
  });

  test("a turning stage meets each fin's own airflow, so fins resist roll even undeflected", () => {
    const fins = new GridFins(THREE);
    expect(fins.loads(flow(FALLING, [0, 0, 0], { omega: [0, 0, 0.3] }), P).torque[2]).toBeLessThan(0);
    expect(fins.loads(flow(FALLING, [0, 0, 0], { omega: [0, 0, -0.3] }), P).torque[2]).toBeGreaterThan(0);
  });

  test("drag opposes the flow at each fin, more with lift", () => {
    const fins = new GridFins(FOUR);
    const level = fins.loads(flow(FALLING, [0, 0, 0, 0]), P).force;
    expect(dot(level, FALLING)).toBeLessThan(0);
    expect(level[2] / (0.5 * RHO * 100 ** 2 * FOUR.dragArea * 4)).toBeCloseTo(1, 6);
    const lifting = fins.loads(flow(FALLING, fins.mix([0, 0, 0.5])), P).force;
    expect(lifting[2]).toBeGreaterThan(level[2]);
  });

  test("the torque is about the centre of mass, for fins however spaced", () => {
    const fins = new GridFins({ ...THREE, azimuths: [0.3, 2.0, 4.4] });
    const f = flow([12, -7, -90], fins.mix([0.2, -0.4, 0.3]), { comXY: [0.3, -0.2], omega: [0.02, -0.01, 0.05] });
    const total = fins.loads(f, P);
    // Raising the centre of mass by 2 m, with the stage not turning, changes the torque by -(0, 0, 2) × F.
    const still = { ...f, omega: [0, 0, 0] as Vec3 };
    const low = fins.loads(still, P);
    const high = fins.loads({ ...still, h: H + 2 }, P);
    const expected = cross([0, 0, -2], low.force);
    [0, 1, 2].forEach((j) => expect(high.torque[j]! - low.torque[j]!).toBeCloseTo(expected[j]!, 4));
    expect(norm(total.force)).toBeGreaterThan(0);
  });
});

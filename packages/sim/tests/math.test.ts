import { describe, expect, test } from "bun:test";
import { cross, dot, mtv, mv, quatMul, quatToMat, type Mat3, type Quat, type Vec3 } from "../src";

const unit = (q: Quat): Quat => {
  const n = Math.hypot(...q);
  return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
};
const QUATS: Quat[] = [[1, 0, 0, 0], unit([0.9, 0.1, -0.3, 0.2]), unit([0.2, 0.7, 0.1, -0.6])];
const matMul = (a: Mat3, b: Mat3): Mat3 =>
  a.map((row) => [0, 1, 2].map((j) => row[0] * b[0][j]! + row[1] * b[1][j]! + row[2] * b[2][j]!)) as Mat3;
const close = (a: readonly number[], b: readonly number[]) => a.forEach((x, i) => expect(x).toBeCloseTo(b[i]!, 12));

describe("rotations", () => {
  test("x × y = z", () => {
    expect(cross([1, 0, 0], [0, 1, 0])).toEqual([0, 0, 1]);
  });

  test("a unit quaternion gives a proper rotation", () => {
    for (const q of QUATS) {
      const m = quatToMat(q);
      const [x, y, z] = [0, 1, 2].map((j) => [m[0][j], m[1][j], m[2][j]] as Vec3) as [Vec3, Vec3, Vec3];
      for (const [a, b] of [[x, y], [y, z], [x, z]] as [Vec3, Vec3][]) expect(dot(a, b)).toBeCloseTo(0, 12);
      for (const a of [x, y, z]) expect(dot(a, a)).toBeCloseTo(1, 12);
      close(cross(x, y), z);
    }
  });

  test("mtv undoes mv", () => {
    const v: Vec3 = [3, -4, 12];
    for (const q of QUATS) close(mtv(quatToMat(q), mv(quatToMat(q), v)), v);
  });

  test("multiplying quaternions composes their rotations", () => {
    const [, a, b] = QUATS as [Quat, Quat, Quat];
    const composed = quatToMat(quatMul(a, b));
    const product = matMul(quatToMat(a), quatToMat(b));
    for (let i = 0; i < 3; i++) close(composed[i]!, product[i]!);
  });
});

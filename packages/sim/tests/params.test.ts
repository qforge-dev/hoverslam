import { describe, expect, test } from "bun:test";
import { ParamTable, type ParamSpec } from "../src";

const spec = (name: string, nominal: number): ParamSpec => ({ name, group: "g", unit: "-", nominal, easy: nominal, lo: 0, hi: 1, help: "" });
const SPECS = [spec("gravity", 9.81), spec("storm", 0)];

describe("parameter table", () => {
  test("refuses a table that lacks a name the simulator needs", () => {
    expect(() => new ParamTable(SPECS, ["gravity", "wind_speed", "rain"])).toThrow("Parameter table lacks wind_speed, rain");
  });

  test("gives nominal values with a scenario's overrides", () => {
    const table = new ParamTable(SPECS, ["gravity", "storm"]);
    expect(table.values()).toEqual({ gravity: 9.81, storm: 0 });
    expect(table.values({ storm: 0.5 })).toEqual({ gravity: 9.81, storm: 0.5 });
    expect(table.spec("storm")?.hi).toBe(1);
    expect(table.spec("nope")).toBeUndefined();
  });
});

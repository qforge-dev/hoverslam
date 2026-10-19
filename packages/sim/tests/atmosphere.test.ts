import { describe, expect, test } from "bun:test";
import { advanceWeather, airDensity, speedOfSound, mulberry32, norm, StandardRandom, startMicroburst, windAt, type AtmosphereParam, type Params, type WeatherState } from "../src";

const CALM: Params<AtmosphereParam> = {
  air_density: 1.225, scale_height: 8500, storm: 0, wind_speed: 0, wind_shear: 0.14, wind_direction: 0, wind_veer: 0,
  microburst_strength: 12, microburst_chance: 0, gust_timescale: 3, gust_strength: 0, turbulence: 0, updraft: 0,
};
const still = (): WeatherState => ({ gust: [0, 0], turb: [0, 0, 0], updraft: 0, micro: [0, 0, 0] });

describe("air density", () => {
  test("falls off exponentially with the scale height, and holds below sea level", () => {
    expect(airDensity(0, CALM)).toBe(1.225);
    expect(airDensity(8500, CALM)).toBeCloseTo(1.225 / Math.E, 12);
    expect(airDensity(-5, CALM)).toBe(1.225);
  });
});

describe("speed of sound", () => {
  test("is 340 m/s at sea level and falls with the temperature up to 11 km", () => {
    expect(speedOfSound(0)).toBeCloseTo(340.3, 1);
    expect(speedOfSound(11000)).toBeCloseTo(295.1, 1);
    expect(speedOfSound(20000)).toBe(speedOfSound(11000));
  });
});

describe("wind", () => {
  test("blows wind_speed at 10 m towards wind_direction", () => {
    const P = { ...CALM, wind_speed: 10, wind_direction: 90 };
    const w = windAt(10, 0, still(), P);
    expect(w[0]).toBeCloseTo(0, 12);
    expect(w[1]).toBeCloseTo(10, 12);
    expect(w[2]).toBe(0);
  });

  test("strengthens with height by the shear power law, up to three times", () => {
    const P = { ...CALM, wind_speed: 10, wind_shear: 0.2 };
    expect(norm(windAt(80, 0, still(), P))).toBeCloseTo(10 * 8 ** 0.2, 10);
    expect(norm(windAt(1e6, 0, still(), P))).toBeCloseTo(30, 10);
  });

  test("veers with height", () => {
    const w = windAt(1000, 0, still(), { ...CALM, wind_speed: 10, wind_veer: 90 });
    expect(Math.atan2(w[1], w[0])).toBeCloseTo(Math.PI / 2, 10);
  });

  test("a microburst pushes down and out for eight seconds, strongest midway", () => {
    const w = { ...still(), micro: [1, 10, 0] as [number, number, number] };
    expect(windAt(500, 9, w, CALM)).toEqual([0, 0, 0]);
    const peak = windAt(500, 14, w, CALM);
    expect(peak[2]).toBeCloseTo(-CALM.microburst_strength, 10);
    expect(peak[0]).toBeCloseTo(0.4 * CALM.microburst_strength, 10);
    expect(windAt(500, 18, w, CALM)[2]).toBeCloseTo(0, 10);
    expect(windAt(500, 12, w, CALM)[2]).toBeGreaterThan(peak[2]);
  });

  test("gusts wander around zero with the set strength", () => {
    const P = { ...CALM, gust_strength: 4 };
    const rng = new StandardRandom(mulberry32(3));
    const w = still();
    let sum = 0;
    let squares = 0;
    const n = 40000;
    for (let i = 0; i < n; i++) {
      advanceWeather(w, P, 0.05, rng);
      sum += w.gust[0];
      squares += w.gust[0] ** 2;
    }
    expect(Math.abs(sum / n)).toBeLessThan(0.5);
    expect(Math.sqrt(squares / n)).toBeGreaterThan(3.4);
    expect(Math.sqrt(squares / n)).toBeLessThan(4.6);
  });

  test("no microburst when the chance is zero", () => {
    const rng = new StandardRandom(mulberry32(5));
    for (let i = 0; i < 100; i++) expect(startMicroburst(CALM, rng)[0]).toBe(0);
  });
});

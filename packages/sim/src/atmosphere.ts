// The air every mission flies through: density with altitude, the mean wind with shear and veer, slow
// gusts, fast turbulence, updrafts and microbursts. A port of rocket/physics.py's wind_at and
// advance_weather; keep the two in step.

import { clamp, rad, type Vec2, type Vec3 } from "./math";
import type { Params } from "./params";
import type { Random } from "./random";

export type AtmosphereParam =
  | "air_density"
  | "scale_height"
  | "storm"
  | "wind_speed"
  | "wind_shear"
  | "wind_direction"
  | "wind_veer"
  | "microburst_strength"
  | "microburst_chance"
  | "gust_timescale"
  | "gust_strength"
  | "turbulence"
  | "updraft";

/** The random part of the weather, carried by a simulation state. */
export interface WeatherState {
  gust: Vec2;
  turb: Vec3;
  updraft: number;
  /** (active, start time, direction) of this attempt's microburst. */
  micro: Vec3;
}

export function airDensity(z: number, P: Params<AtmosphereParam>): number {
  return P.air_density * Math.exp(-Math.max(z, 0) / P.scale_height);
}

/** In the standard atmosphere: 340 m/s at sea level, falling as the air cools 6.5 K per km up to 11 km. */
export function speedOfSound(z: number): number {
  return Math.sqrt(1.4 * 287.05 * (288.15 - 0.0065 * clamp(z, 0, 11000)));
}

/** The wind at height z (m) and time t (s), in the simulator frame. */
export function windAt(z: number, t: number, w: WeatherState, P: Params<AtmosphereParam>): Vec3 {
  const storm = P.storm;
  const speed = (P.wind_speed + 8 * storm) * Math.min(Math.pow(Math.max(z, 1) / 10, P.wind_shear), 3);
  const heading = rad(P.wind_direction + (P.wind_veer * z) / 1000);
  const [active, start, direction] = w.micro;
  const phase = clamp((t - start) / 8, 0, 1);
  const burst = P.microburst_strength * active * Math.sin(Math.PI * phase) ** 2;
  return [
    speed * Math.cos(heading) + w.gust[0] + w.turb[0] + 0.4 * burst * Math.cos(direction),
    speed * Math.sin(heading) + w.gust[1] + w.turb[1] + 0.4 * burst * Math.sin(direction),
    w.updraft + w.turb[2] - burst,
  ];
}

/** Gusts, turbulence and updrafts as Ornstein-Uhlenbeck processes. */
export function advanceWeather(w: WeatherState, P: Params<AtmosphereParam>, dt: number, rng: Random): void {
  const storm = P.storm;
  const ou = (x: number, tau: number, sigma: number) => {
    const a = Math.exp(-dt / tau);
    return x * a + sigma * Math.sqrt(1 - a * a) * rng.gaussian();
  };
  w.gust = [ou(w.gust[0], P.gust_timescale, P.gust_strength * (1 + 2 * storm)), ou(w.gust[1], P.gust_timescale, P.gust_strength * (1 + 2 * storm))];
  w.turb = [ou(w.turb[0], 0.4, P.turbulence * (1 + 2 * storm)), ou(w.turb[1], 0.4, P.turbulence * (1 + 2 * storm)), ou(w.turb[2], 0.4, P.turbulence * (1 + 2 * storm))];
  w.updraft = ou(w.updraft, 6, P.updraft * (1 + storm));
}

/** A fresh attempt's gusts, turbulence and updraft, already blowing. */
export function startAir(P: Params<AtmosphereParam>, rng: Random): Pick<WeatherState, "gust" | "turb" | "updraft"> {
  const storm = P.storm;
  const gust: Vec2 = [rng.gaussian() * P.gust_strength * (1 + 2 * storm), rng.gaussian() * P.gust_strength * (1 + 2 * storm)];
  const turb: Vec3 = [rng.gaussian() * P.turbulence * (1 + 2 * storm), rng.gaussian() * P.turbulence * (1 + 2 * storm), rng.gaussian() * P.turbulence * (1 + 2 * storm)];
  const updraft = rng.gaussian() * P.updraft * (1 + storm);
  return { gust, turb, updraft };
}

/** Whether this attempt meets a microburst, when it starts and where it pushes: (active, start, direction). */
export function startMicroburst(P: Params<AtmosphereParam>, rng: Random): Vec3 {
  return [rng.uniform() < P.microburst_chance * (1 + P.storm) ? 1 : 0, 3 + rng.uniform() * 22, rng.uniform() * 6.283];
}

// The flight telemetry along the bottom, and the model's own confidence on the right.

import type { CoreFrame } from "@hoverslam/sim";
import { byId } from "../dom";

/** The mission's reading of a frame for the telemetry. */
export interface Readout {
  /** Height of the vehicle's lowest point above the landing target, m. */
  altitude: number;
  /** Horizontal distance to the target, m. */
  distanceToTarget: number;
  /** Full engine deflection, degrees. */
  gimbalRange: number;
}

export class Hud {
  private readonly time = byId("t-time");
  private readonly speed = byId("t-speed");
  private readonly alt = byId("t-alt");
  private readonly altUnit = byId("t-alt-unit");
  private readonly vs = byId("t-vs");
  private readonly dist = byId("t-dist");
  private readonly throttleBar = byId("bar-throttle");
  private readonly fuelBar = byId("bar-fuel");
  private readonly throttle = byId("v-throttle");
  private readonly fuel = byId("v-fuel");
  private readonly gimbalDot = byId("gimbal-dot");
  private readonly gimbalDeg = byId("gimbal-deg");
  private readonly wind = byId("wind");
  private readonly windArrow = byId("wind-arrow");
  private readonly confFill = byId("conf-fill");
  private readonly confValue = byId("conf-value");
  private readonly spark = byId("spark", HTMLCanvasElement);

  update(f: CoreFrame, readout: Readout, confidence: ArrayLike<number> | null): void {
    const { altitude } = readout;
    this.time.textContent = `T+ ${String(Math.floor(f.t / 60)).padStart(2, "0")}:${String(Math.floor(f.t % 60)).padStart(2, "0")}`;
    this.speed.textContent = Math.round(Math.hypot(f.vx, f.vy, f.vz) * 3.6).toLocaleString();
    this.alt.textContent = altitude > 1000 ? (altitude / 1000).toFixed(2) : String(Math.round(altitude));
    this.altUnit.textContent = altitude > 1000 ? "KM" : "M";
    this.vs.textContent = `${f.vz >= 0 ? "▲" : "▼"} ${Math.abs(f.vz).toFixed(1)} m/s`;
    this.dist.textContent = `${readout.distanceToTarget.toFixed(1)} m from target`;
    this.throttleBar.style.width = `${100 * f.thrust}%`;
    this.fuelBar.style.width = `${100 * f.fuel}%`;
    this.throttle.textContent = f.engine_on > 0.5 ? `${Math.round(100 * f.thrust)}%` : f.starting > 0.5 ? "IGN" : "OFF";
    this.fuel.textContent = `${Math.round(100 * f.fuel)}%`;
    this.gimbalDot.style.transform = `translate(${f.gimbal_x * 26}px, ${-f.gimbal_y * 26}px)`;
    this.gimbalDeg.textContent = `${(f.gimbal_x * readout.gimbalRange).toFixed(1)}° ${(f.gimbal_y * readout.gimbalRange).toFixed(1)}°`;
    this.wind.textContent = `${Math.hypot(f.wind_x, f.wind_y).toFixed(0)} m/s`;
    this.windArrow.style.transform = `rotate(${-Math.atan2(f.wind_y, f.wind_x)}rad)`;
    // The model's own estimate that this attempt will land.
    const c = Math.max(0, Math.min(1, f.confidence));
    this.confFill.style.height = `${100 * c}%`;
    this.confFill.style.background = c > 0.6 ? "#b5d7b4" : c > 0.3 ? "#e9d29a" : "#e58f7c";
    this.confValue.textContent = `${Math.round(100 * c)}%`;
    this.drawSpark(confidence, f.index);
  }

  /** The confidence over the attempt so far. */
  private drawSpark(data: ArrayLike<number> | null, index: number): void {
    const canvas = this.spark;
    const g = canvas.getContext("2d");
    if (!g) return;
    const w = canvas.width;
    const h = canvas.height;
    g.clearRect(0, 0, w, h);
    if (!data || data.length < 2) return;
    g.strokeStyle = "rgba(255,255,255,0.15)";
    g.beginPath();
    g.moveTo(0, h / 2);
    g.lineTo(w, h / 2);
    g.stroke();
    g.lineWidth = 2;
    g.strokeStyle = "#b5d7b4";
    g.beginPath();
    const n = Math.min(index + 1, data.length);
    for (let i = 0; i < n; i++) {
      const x = (i / (data.length - 1)) * w;
      const y = h - (data[i] ?? 0) * (h - 4) - 2;
      if (i) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.stroke();
  }
}

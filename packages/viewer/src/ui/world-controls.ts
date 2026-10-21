// The test-mode world controls. Each parameter gets the control that fits it: a compass that turns with
// the camera for directions, buttons for planets and counts, sliders that also say what a value means
// (Beaufort wind, sea state and rain words) for the rest, every value in its natural unit. What a
// mission's parameters are called and how they read comes in a ControlsVocabulary.

import type { ParamSpec } from "@hoverslam/sim";

/** A direction drawn as a compass, together with the magnitude it goes with (e.g. wind speed). */
export interface CompassSpec {
  readonly title: string;
  readonly magnitude: string;
  /** Described by where it comes from (wind), rather than where it goes (waves). */
  readonly from: boolean;
}

/** Ascending limits and the word for values below each. */
export type WordScale = readonly (readonly [limit: number, word: string])[];

export interface ControlsVocabulary {
  /** Sections in order; parameters of other groups are not shown. */
  readonly groups: readonly string[];
  /** Sections open the first time. */
  readonly openGroups: readonly string[];
  readonly titles: Readonly<Record<string, string>>;
  readonly compasses: Readonly<Record<string, CompassSpec>>;
  readonly words: Readonly<Record<string, WordScale>>;
  /** Shown as a percentage. */
  readonly percent: ReadonlySet<string>;
  /** Value text for particular parameters. */
  readonly formats?: Readonly<Record<string, (v: number) => string>>;
  /** A line of explanation under a control. */
  readonly notes?: Readonly<Record<string, string>>;
  /** Choices for the "planet" section: name -> the parameters it sets. */
  readonly planets?: Readonly<Record<string, Readonly<Record<string, number>>>>;
  /** Where a direction (degrees, simulator frame) comes from, relative to the landing site. */
  sideOf(fromDegrees: number): string;
}

const num = (v: number) => {
  const a = Math.abs(v);
  return a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : v.toFixed(2);
};

export function wordFor(scale: WordScale, v: number): string {
  return scale.find(([limit]) => v < limit)?.[1] ?? scale.at(-1)?.[1] ?? "";
}

export function sliderRange(p: ParamSpec): [number, number] {
  if (p.unit === "deg" && p.hi >= 360) return [0, 360];
  const lo = Math.min(p.lo, p.nominal, p.easy);
  const hi = Math.max(p.hi, p.nominal, p.easy);
  if (lo === hi) return [lo * 0.5, hi * 1.5 || 1];
  const span = hi - lo;
  if (lo < 0 && hi > 0) {
    const m = Math.max(-lo, hi) * 1.25;
    return [-m, m]; // symmetric around zero
  }
  return [lo >= 0 ? Math.max(0, lo - span * 0.25) : lo - span * 0.25, hi + span * 0.5];
}

const dial = (name: string) => `
  <svg class="dial" data-dial="${name}" viewBox="-32 -32 64 64" aria-label="Drag to set the direction">
    <circle r="29" class="ring" />
    ${[0, 90, 180, 270].map((a) => `<line class="tick" x1="0" y1="-29" x2="0" y2="-25" transform="rotate(${a})" />`).join("")}
    <g class="ship"><path d="M -4 7 L -4 -5 L 0 -9 L 4 -5 L 4 7 Z" /></g>
    <g class="arrow"><line x1="0" y1="10" x2="0" y2="-20" /><path d="M -5 -15 L 0 -23 L 5 -15 Z" /></g>
  </svg>`;

export interface WorldControlsHooks {
  /** After every change, with the parameter's name. */
  onChange(name: string): void;
  /** Whether a parameter only applies at the next launch. */
  nextLaunch(name: string): boolean;
}

export class WorldControls {
  private readonly byName: ReadonlyMap<string, ParamSpec>;
  private readonly paired: ReadonlySet<string>;
  /** The camera's heading in world degrees, so the compasses match the screen. */
  private view = 0;

  /** values: the live parameters, changed in place. */
  constructor(
    private readonly root: HTMLElement,
    private readonly table: readonly ParamSpec[],
    private readonly values: Record<string, number>,
    private readonly vocabulary: ControlsVocabulary,
    private readonly hooks: WorldControlsHooks,
  ) {
    this.byName = new Map(table.map((p) => [p.name, p]));
    this.paired = new Set(Object.values(vocabulary.compasses).map((c) => c.magnitude));
    this.render();
  }

  private value(name: string): number {
    return this.values[name] ?? 0;
  }

  formatParam(p: ParamSpec, v: number): string {
    const voc = this.vocabulary;
    const words = voc.words[p.name];
    if (words) return `${wordFor(words, v)}${p.unit === "0-1" ? "" : ` · ${num(v)} ${p.unit}`}`;
    if (voc.percent.has(p.name)) return `${Math.round(v * 100)}%`;
    const custom = voc.formats?.[p.name];
    if (custom) return custom(v);
    if (p.unit === "kg") return `${(v / 1000).toFixed(1)} t`;
    if (p.unit === "N") return `${(v / 1000).toFixed(v >= 1e5 ? 0 : 1)} kN`;
    if (p.unit === "N/m") return `${(v / 1000).toFixed(0)} kN/m`;
    if (p.unit === "N·s/m") return `${(v / 1000).toFixed(0)} kN·s/m`;
    if (p.unit === "x") return `×${v.toFixed(2)}`;
    if (p.unit === "-") return num(v);
    return `${num(v)} ${p.unit}`;
  }

  render(): void {
    const groups = new Map<string, ParamSpec[]>();
    for (const p of this.table) groups.set(p.group, [...(groups.get(p.group) ?? []), p]);
    // Keep the sections someone opened when the panel is drawn again (a new planet, a new preset).
    const shown = this.root.querySelector("details")
      ? new Set(Array.from(this.root.querySelectorAll<HTMLElement>("details[open]")).map((d) => d.dataset.group))
      : new Set(this.vocabulary.openGroups);
    this.root.innerHTML = this.vocabulary.groups
      .filter((g) => groups.has(g))
      .map((g) => {
        const compasses = this.vocabulary.compasses;
        const ordered = [...(groups.get(g) ?? [])].sort((a, b) => Number(!!compasses[b.name]) - Number(!!compasses[a.name])); // compasses first
        const rows = g === "planet" && this.vocabulary.planets ? this.planetRow() : ordered.map((p) => this.row(p)).join("");
        return `<details data-group="${g}" ${shown.has(g) ? "open" : ""}><summary>${g}</summary>${rows}</details>`;
      })
      .join("");
    if (this.table.some((p) => p.train)) {
      this.root.insertAdjacentHTML(
        "afterbegin",
        `<div class="trained-legend">
          <div><span class="swatch"></span><span><b>Realistic</b> · conditions real boosters fly in</span></div>
          <div><span class="swatch beyond"></span><span><b>Beyond real limits</b> · no real mission would try it</span></div>
        </div>`,
      );
    }
    this.wire();
    this.refresh();
  }

  private head(title: string, name: string): string {
    const later = this.hooks.nextLaunch(name) ? `<i title="Applies at the next launch">⟲</i>` : "";
    return `<div class="ctl-head"><span class="name">${title}${later}</span><span class="val" data-val="${name}"></span></div>`;
  }

  private slider(p: ParamSpec): string {
    const [lo, hi] = sliderRange(p);
    const bipolar = lo < 0 && hi > 0 ? "bipolar" : "";
    // A trained range colours the track itself: green where the pilot practised, yellow beyond it.
    const at = (v: number) => Math.min(Math.max((v - lo) / (hi - lo), 0), 1);
    const [t0 = lo, t1 = hi] = p.train ?? [];
    const zones = p.train ? ` style="--t0:${at(t0).toFixed(4)};--t1:${at(t1).toFixed(4)}"` : "";
    return `<input type="range" class="${bipolar}${p.train ? " zoned" : ""}"${zones} min="${lo}" max="${hi}" step="${(hi - lo) / 400}" value="${this.value(p.name)}" data-param="${p.name}" />`;
  }

  /** Whether a value lies outside what training met (with a little slack for the slider's steps). */
  private untrained(p: ParamSpec, v: number): boolean {
    if (!p.train) return false;
    const [t0 = p.lo, t1 = p.hi] = p.train;
    const slack = Math.max(Math.abs(t1 - t0), Math.abs(p.hi - p.lo), 1e-9) * 0.005;
    return v < t0 - slack || v > t1 + slack;
  }

  private row(p: ParamSpec): string {
    const voc = this.vocabulary;
    if (this.paired.has(p.name) || (p.name === "gravity" && voc.planets)) return "";
    const compass = voc.compasses[p.name];
    if (compass) {
      const m = this.byName.get(compass.magnitude);
      if (!m) return "";
      return `<div class="ctl compass-row" title="${p.help}. Drag the compass; it turns with the camera, so the arrow points the real way on screen.">
        ${dial(p.name)}
        <div class="compass-side">${this.head(compass.title, compass.magnitude)}${this.slider(m)}<div class="sub" data-sub="${p.name}"></div></div>
      </div>`;
    }
    const title = voc.titles[p.name] ?? p.name.replaceAll("_", " ");
    if (p.unit === "count") {
      const options: number[] = [];
      for (let v = Math.min(p.lo, p.nominal); v <= Math.max(p.hi, p.nominal); v++) options.push(v);
      const note = voc.notes?.[p.name];
      return `<div class="ctl" title="${p.help}">${this.head(title, p.name)}
        <div class="segmented" data-param="${p.name}">${options.map((v) => `<button data-value="${v}">${v}</button>`).join("")}</div>${note ? `<div class="sub">${note}</div>` : ""}</div>`;
    }
    return `<div class="ctl" title="${p.help}">${this.head(title, p.name)}${this.slider(p)}</div>`;
  }

  private planetRow(): string {
    const planets = this.vocabulary.planets ?? {};
    const extra = ["air_density", "scale_height"].map((n) => this.byName.get(n)).filter((p): p is ParamSpec => !!p);
    return `<div class="ctl" title="Gravity and air of the world it lands on">${this.head("Planet", "gravity")}
      <div class="segmented" data-planet>${Object.keys(planets).map((k) => `<button data-value="${k}">${k}</button>`).join("")}</div></div>
      ${extra.map((p) => this.row(p)).join("")}`;
  }

  private wire(): void {
    for (const input of this.root.querySelectorAll<HTMLInputElement>("input[type=range]")) {
      input.oninput = () => this.set(input.dataset.param ?? "", Number(input.value));
    }
    for (const b of this.root.querySelectorAll<HTMLButtonElement>(".segmented[data-param] button")) {
      b.onclick = () => {
        this.set(b.parentElement?.dataset.param ?? "", Number(b.dataset.value));
        b.blur();
      };
    }
    for (const b of this.root.querySelectorAll<HTMLButtonElement>("[data-planet] button")) {
      b.onclick = () => {
        for (const [k, v] of Object.entries(this.vocabulary.planets?.[b.dataset.value ?? ""] ?? {})) this.set(k, v);
        this.render();
        b.blur();
      };
    }
    for (const svg of this.root.querySelectorAll<SVGSVGElement>("svg.dial")) {
      const name = svg.dataset.dial ?? "";
      const drag = (e: PointerEvent) => {
        const r = svg.getBoundingClientRect();
        const sx = e.clientX - (r.left + r.width / 2);
        const sy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(sx, sy) < 3) return;
        // Screen angle counter-clockwise from up, then into the world frame the camera looks along. The
        // arrow is where the wind blows and the waves roll towards, which is what the parameter holds.
        const rel = (Math.atan2(-sx, -sy) * 180) / Math.PI;
        this.set(name, ((Math.round(rel + this.view) % 360) + 360) % 360);
      };
      svg.onpointerdown = (e) => {
        svg.setPointerCapture(e.pointerId);
        svg.classList.add("dragging");
        drag(e);
        svg.onpointermove = drag;
      };
      svg.onpointerup = () => {
        svg.onpointermove = null;
        svg.classList.remove("dragging");
      };
    }
  }

  private set(name: string, value: number): void {
    if (!name) return;
    this.values[name] = value;
    this.refresh();
    this.hooks.onChange(name);
  }

  /** Values, words, highlighted buttons and compass needles from the current parameters. */
  refresh(): void {
    const voc = this.vocabulary;
    for (const el of this.root.querySelectorAll<HTMLElement>("[data-val]")) {
      const p = this.byName.get(el.dataset.val ?? "");
      if (!p) continue;
      // Beside a compass there is room for the number only; its words go on the line below.
      el.textContent =
        p.name === "gravity" ? `${this.value("gravity").toFixed(2)} m/s²` : this.paired.has(p.name) ? `${num(this.value(p.name))} ${p.unit}` : this.formatParam(p, this.value(p.name));
      const beyond = this.untrained(p, this.value(p.name));
      el.classList.toggle("untrained", beyond);
      el.title = beyond && p.train ? `Beyond real limits (realistic: ${num(p.train[0] ?? p.lo)} to ${num(p.train[1] ?? p.hi)} ${p.unit})` : "";
    }
    for (const input of this.root.querySelectorAll<HTMLInputElement>("input[type=range]")) {
      const p = this.byName.get(input.dataset.param ?? "");
      if (document.activeElement !== input) input.value = String(this.value(input.dataset.param ?? ""));
      input.classList.toggle("beyond", !!p && this.untrained(p, this.value(p.name)));
    }
    for (const seg of this.root.querySelectorAll<HTMLElement>(".segmented[data-param]")) {
      const p = this.byName.get(seg.dataset.param ?? "");
      for (const b of seg.querySelectorAll<HTMLButtonElement>("button")) {
        b.classList.toggle("on", Number(b.dataset.value) === this.value(seg.dataset.param ?? ""));
        b.classList.toggle("untrained", !!p && this.untrained(p, Number(b.dataset.value)));
      }
    }
    const planet = Object.entries(voc.planets ?? {}).find(([, v]) => Math.abs((v.gravity ?? 0) - this.value("gravity")) < 0.05)?.[0];
    for (const b of this.root.querySelectorAll<HTMLButtonElement>("[data-planet] button")) b.classList.toggle("on", b.dataset.value === planet);
    for (const [name, c] of Object.entries(voc.compasses)) {
      const sub = this.root.querySelector(`[data-sub="${name}"]`);
      if (!sub) continue;
      const from = this.value(name) + 180;
      const strength = wordFor(voc.words[c.magnitude] ?? [], this.value(c.magnitude));
      const still = this.value(c.magnitude) < 0.05;
      sub.textContent = still ? strength : c.from ? `${strength} from ${voc.sideOf(from)}` : `${strength}, rolling in from ${voc.sideOf(from)}`;
    }
    this.turn(this.view, true);
  }

  /** Turn the compasses so their up is where the camera looks: the arrow then points the real way on screen. */
  turn(viewDegrees: number, force = false): void {
    if (!force && Math.abs(viewDegrees - this.view) < 0.2) return;
    this.view = viewDegrees;
    for (const svg of this.root.querySelectorAll<SVGSVGElement>("svg.dial")) {
      const name = svg.dataset.dial ?? "";
      const c = this.vocabulary.compasses[name];
      const magnitude = c ? this.byName.get(c.magnitude) : undefined;
      if (!c || !magnitude) continue;
      const strength = Math.min(this.value(c.magnitude) / Math.max(magnitude.hi, 1e-6), 1);
      svg.querySelector(".ship")?.setAttribute("transform", `rotate(${viewDegrees})`);
      svg.querySelector(".arrow")?.setAttribute("transform", `rotate(${viewDegrees - this.value(name)}) scale(${0.55 + 0.45 * strength})`);
      svg.classList.toggle("still", strength < 0.02);
    }
  }
}

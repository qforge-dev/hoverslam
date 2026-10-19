// Learning curves: an interactive panel showing how the pilot's skill, its ways of failing and its strategy
// change over training. Three views; every series can be switched on and off; hover reads out a
// checkpoint, click jumps the 3D view to it. What the outcome and strategy views show comes from the
// mission.

import { formatDuration, formatSteps, LANDING, type Milestone, type MilestoneKind, type Run, type ScenarioStats, type SuccessWords } from "@hoverslam/data";
import { byId, store } from "../dom";

// Muted, distinguishable hues that sit with Labqoat's sage-and-paper palette.
export const SCENARIO_COLORS = ["#b5d7b4", "#8fb8d8", "#c3a6dd", "#e9d29a", "#e58f7c", "#d9a066", "#d7a3b8", "#7fc8c0", "#f1f2e9", "#a3aca4"] as const;
const colorOf = (i: number) => SCENARIO_COLORS[i % SCENARIO_COLORS.length] ?? "#ffffff";

/** One band of the "how attempts end" view: the share of attempts with this outcome (stat rate_<key>). */
export interface OutcomeSeries {
  readonly key: string;
  readonly title: string;
  readonly color: string;
}

/** One small chart of the strategy view: an exam statistic over training. */
export interface StrategyMetric {
  readonly key: string;
  readonly title: string;
  readonly format: (v: number) => string;
  readonly color: string;
  /** Which way is better, shown under the title. */
  readonly better: string;
}

export interface LearningPanelConfig {
  readonly outcomes: readonly OutcomeSeries[];
  readonly metrics: readonly StrategyMetric[];
  readonly kinds: Readonly<Record<string, MilestoneKind>>;
  /** How the mission names success (landing, when left out). */
  readonly success?: SuccessWords;
}

type View = "skill" | "outcomes" | "strategy";
const views = (w: SuccessWords): Record<View, string> => ({
  skill: `How often it ${w.itDoes}, in every exam scenario, with the training curriculum behind it`,
  outcomes: `How each exam attempt ends: watch the ways of failing give way to ${w.nouns}`,
  strategy: w === LANDING ? "How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves" : "How it flies the scenario: when it lights the engines, how it arrives, how much propellant it saves",
});
const isView = (v: string | undefined): v is View => v === "skill" || v === "outcomes" || v === "strategy";

const MONO = '"Geist Mono", ui-monospace, monospace';
const SANS = "Geist, system-ui, sans-serif";
const pct = (v: number) => `${Math.round(100 * v)}%`;

const prefs = {
  get<T>(key: string, fallback: T): T {
    const v = store.get(`hoverslam.lc.${key}`);
    try {
      return v === null ? fallback : (JSON.parse(v) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    store.set(`hoverslam.lc.${key}`, JSON.stringify(value));
  },
};

/** A centred moving average that skips missing values: single exams of 24 attempts are noisy. */
function smoothed(values: readonly (number | null)[], on: boolean, k = 2): (number | null)[] {
  if (!on) return [...values];
  return values.map((v, i) => {
    if (v === null) return null;
    let sum = 0;
    let n = 0;
    for (let j = Math.max(0, i - k); j <= Math.min(values.length - 1, i + k); j++) {
      const w = values[j];
      if (w !== null && w !== undefined) {
        sum += w;
        n++;
      }
    }
    return sum / n;
  });
}

interface Cell {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Milestone badges are drawn in a lane above it. */
  lane?: boolean;
}

interface Badge {
  x: number;
  y: number;
  exam: number;
}

export class LearningPanel {
  private readonly canvas = byId("chart-canvas", HTMLCanvasElement);
  private readonly tip = byId("lc-tip");
  private readonly legend = byId("lc-legend");
  private readonly kpis = byId("lc-kpis");
  private readonly caption = byId("lc-caption");
  private readonly smoothBox = byId("lc-smooth", HTMLInputElement);
  private view: View;
  private readonly hidden: Record<View, Set<string>>;
  private curriculum: boolean;
  private smooth: boolean;
  private hover: number | null = null;
  private highlight: string | null = null;
  private cells: Cell[] = [];
  private badges: Badge[] = [];
  private maxSteps = 1;
  private run: Run | null = null;
  private exam = 0;
  private milestones: readonly Milestone[] = [];
  /** The scenario the outcome and strategy views describe. */
  private focus = 0;
  private viewerScenario = -1;

  private readonly words: SuccessWords;

  constructor(
    private readonly config: LearningPanelConfig,
    private readonly onSeek: (exam: number) => void,
  ) {
    this.words = config.success ?? LANDING;
    const saved = prefs.get<string>("view", "skill");
    this.view = isView(saved) ? saved : "skill";
    this.hidden = {
      skill: new Set(prefs.get<string[]>("hidden.skill", [])),
      outcomes: new Set(prefs.get<string[]>("hidden.outcomes", [])),
      strategy: new Set(prefs.get<string[]>("hidden.strategy", [])),
    };
    this.curriculum = prefs.get("curriculum", true);
    this.smooth = prefs.get("smooth", true);

    for (const b of document.querySelectorAll<HTMLButtonElement>("[data-view]")) {
      b.onclick = () => {
        if (isView(b.dataset.view)) this.view = b.dataset.view;
        prefs.set("view", this.view);
        b.blur();
        this.render();
      };
    }
    this.smoothBox.checked = this.smooth;
    this.smoothBox.onchange = () => {
      this.smooth = this.smoothBox.checked;
      prefs.set("smooth", this.smooth);
      this.smoothBox.blur();
      this.draw();
    };
    this.canvas.addEventListener("mousemove", (e) => this.onMove(e));
    this.canvas.addEventListener("mouseleave", () => {
      this.hover = null;
      this.tip.classList.remove("show");
      this.draw();
    });
    this.canvas.addEventListener("click", () => {
      if (this.hover !== null) this.onSeek(this.hover);
    });
  }

  private kindColor(kind: string): string {
    return this.config.kinds[kind]?.color ?? "#e9d29a";
  }

  /** Called whenever the run, checkpoint or the viewer's scenario changes. */
  update(run: Run, exam: number, scenario: number, milestones: readonly Milestone[]): void {
    if (run !== this.run || scenario !== this.viewerScenario) this.focus = scenario;
    this.run = run;
    this.exam = exam;
    this.milestones = milestones;
    this.viewerScenario = scenario;
    this.render();
  }

  render(): void {
    if (!this.run) return;
    for (const b of document.querySelectorAll<HTMLElement>("[data-view]")) b.classList.toggle("on", b.dataset.view === this.view);
    this.caption.textContent = views(this.words)[this.view];
    this.renderKpis(this.run);
    this.renderLegend(this.run);
    this.draw();
  }

  private save(view: View): void {
    prefs.set(`hidden.${view}`, [...this.hidden[view]]);
  }

  private focusStats(run: Run, exam: number): ScenarioStats {
    return run.exams[exam]?.stats[run.scenario(this.focus).key] ?? {};
  }

  // ---------------------------------------------------------------- headline numbers for the checkpoint shown

  private renderKpis(run: Run): void {
    const exam = this.exam;
    const sc = run.scenario(this.focus);
    const e = run.exam(exam);
    const rate = (i: number) => run.exams[i]?.stats[sc.key]?.[this.words.stat] ?? 0;
    const now = rate(exam);
    const delta = exam > 0 ? now - rate(exam - 1) : 0;
    let best = 0;
    let bestAt = 0;
    for (let i = 0; i <= exam; i++) {
      if (rate(i) > best) {
        best = rate(i);
        bestAt = i;
      }
    }
    const trained = run.scenarios.filter((s) => s.in_training);
    const overall = trained.reduce((a, s) => a + (e.stats[s.key]?.[this.words.stat] ?? 0), 0) / Math.max(trained.length, 1);
    const arrow = Math.abs(delta) < 0.005 ? "" : `<i class="${delta > 0 ? "up" : "down"}">${delta > 0 ? "▲" : "▼"} ${Math.round(100 * Math.abs(delta))}</i>`;
    this.kpis.innerHTML = [
      [`${pct(now)}${arrow}`, `${sc.title} ${this.words.scenarioDoes}`],
      [pct(best), best > 0 ? `best so far · ckpt ${bestAt + 1}` : "best so far"],
      [pct(overall), "all trained scenarios"],
      [pct(e.difficulty), "curriculum level"],
      [formatSteps(e.steps), `steps · ${formatDuration(e.seconds)}`],
    ]
      .map(([v, label]) => `<div class="kpi"><b>${v}</b><span>${label}</span></div>`)
      .join("");
  }

  // ---------------------------------------------------------------- the switchable legend

  private renderLegend(run: Run): void {
    const e = run.exam(this.exam);
    const hidden = this.hidden[this.view];
    const chip = (key: string, color: string, title: string, value: string, dashed = false) =>
      `<button class="chip${hidden.has(key) ? " off" : ""}" data-key="${key}" title="Click to show or hide · double-click to show only this">` +
      `<em style="${dashed ? `border-top:2px dashed ${color}` : `background:${color}`}"></em><span>${title}</span><b>${value}</b></button>`;
    const picker = () =>
      `<label class="lc-pick">Scenario<select id="lc-scenario">${run.scenarios
        .map((s, i) => `<option value="${i}"${i === this.focus ? " selected" : ""}>${s.title}</option>`)
        .join("")}</select></label>`;
    let html = "";
    if (this.view === "skill") {
      html += `<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>`;
      html += run.scenarios.map((s, i) => chip(s.key, colorOf(i), s.title, pct(e.stats[s.key]?.[this.words.stat] ?? 0), !s.in_training)).join("");
      html += `<button class="chip${this.curriculum ? "" : " off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${pct(e.difficulty)}</b></button>`;
    } else if (this.view === "outcomes") {
      const st = this.focusStats(run, this.exam);
      html += picker() + this.config.outcomes.map((o) => chip(o.key, o.color, o.title, pct(st[`rate_${o.key}`] ?? 0))).join("");
    } else {
      const st = this.focusStats(run, this.exam);
      html += picker() + this.config.metrics.map((m) => chip(m.key, m.color, m.title, st[m.key] !== undefined ? m.format(st[m.key] ?? 0) : "–")).join("");
    }
    this.legend.innerHTML = html;

    const chips = Array.from(this.legend.querySelectorAll<HTMLButtonElement>(".chip[data-key]"));
    const keys = chips.map((b) => b.dataset.key ?? "");
    for (const b of chips) {
      const key = b.dataset.key ?? "";
      b.onclick = () => {
        if (hidden.has(key)) hidden.delete(key);
        else hidden.add(key);
        this.save(this.view);
        this.render();
      };
      b.ondblclick = () => {
        hidden.clear();
        for (const k of keys) if (k !== key) hidden.add(k);
        this.save(this.view);
        this.render();
      };
      b.onmouseenter = () => {
        this.highlight = key;
        this.draw();
      };
      b.onmouseleave = () => {
        this.highlight = null;
        this.draw();
      };
    }
    for (const b of this.legend.querySelectorAll<HTMLButtonElement>("[data-quick]")) {
      b.onclick = () => {
        hidden.clear();
        if (b.dataset.quick === "none") for (const k of keys) hidden.add(k);
        if (b.dataset.quick === "trained") for (const s of run.scenarios) if (!s.in_training) hidden.add(s.key);
        this.save(this.view);
        this.render();
      };
    }
    const cur = this.legend.querySelector<HTMLButtonElement>("[data-curriculum]");
    if (cur) {
      cur.onclick = () => {
        this.curriculum = !this.curriculum;
        prefs.set("curriculum", this.curriculum);
        this.render();
      };
    }
    const sel = this.legend.querySelector<HTMLSelectElement>("#lc-scenario");
    if (sel) {
      sel.onchange = () => {
        this.focus = Number(sel.value);
        sel.blur();
        this.render();
      };
    }
  }

  // ---------------------------------------------------------------- drawing

  draw(): void {
    const run = this.run;
    const canvas = this.canvas;
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (!run || !cw || !ch) return;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    const g = canvas.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);
    this.maxSteps = Math.max(run.exams.at(-1)?.steps ?? 1, 1);
    this.cells = [];
    if (this.view === "skill") this.drawSkill(g, run, cw, ch);
    else if (this.view === "outcomes") this.drawOutcomes(g, run, cw, ch);
    else this.drawStrategy(g, run, cw, ch);
  }

  /** Steps on a square-root axis: early learning is fast and deserves room. */
  private xOf(cell: Cell, steps: number): number {
    return cell.x + Math.sqrt(steps / this.maxSteps) * cell.w;
  }

  private grid(g: CanvasRenderingContext2D, cell: Cell, ticks: readonly number[], format?: (v: number) => string): void {
    g.font = `10px ${MONO}`;
    g.lineWidth = 1;
    for (const v of ticks) {
      const y = cell.y + cell.h - v * cell.h;
      g.strokeStyle = v === 0 ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.07)";
      g.beginPath();
      g.moveTo(cell.x, y);
      g.lineTo(cell.x + cell.w, y);
      g.stroke();
      if (format) {
        g.fillStyle = "rgba(255,255,255,0.45)";
        g.textAlign = "right";
        g.fillText(format(v), cell.x - 6, y + 3);
      }
    }
    g.textAlign = "left";
  }

  /** Step labels along the bottom, placed on the square-root axis. */
  private stepAxis(g: CanvasRenderingContext2D, cell: Cell): void {
    g.font = `10px ${MONO}`;
    g.fillStyle = "rgba(255,255,255,0.4)";
    const nice = [1e6, 1e7, 5e7, 1e8, 2.5e8, 5e8, 1e9, 2e9, 4e9, 8e9, 1.6e10].filter((s) => s < this.maxSteps * 0.97);
    let last = -1e9;
    g.textAlign = "center";
    for (const s of nice) {
      const x = this.xOf(cell, s);
      if (x - last < 52 || x < cell.x + 16 || x > cell.x + cell.w - 100) continue;
      g.fillText(formatSteps(s), x, cell.y + cell.h + 14);
      last = x;
    }
    g.textAlign = "right";
    g.fillText(`${formatSteps(this.maxSteps)} steps`, cell.x + cell.w, cell.y + cell.h + 14);
    g.textAlign = "left";
  }

  /** The checkpoint shown in 3D, the milestones, and the checkpoint under the cursor. */
  private markers(g: CanvasRenderingContext2D, run: Run, cell: Cell, dots: [readonly (number | null)[], string][] = []): void {
    const exams = run.exams;
    if (!cell.lane) {
      for (const m of this.milestones) {
        const x = this.xOf(cell, exams[m.exam]?.steps ?? 0);
        g.globalAlpha = m.exam <= this.exam ? 0.95 : 0.35;
        g.fillStyle = this.kindColor(m.kind);
        g.beginPath();
        g.moveTo(x, cell.y + cell.h + 1);
        g.lineTo(x + 4, cell.y + cell.h + 7);
        g.lineTo(x - 4, cell.y + cell.h + 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    const line = (i: number, style: string, dash: number[]) => {
      const x = this.xOf(cell, exams[i]?.steps ?? 0);
      g.strokeStyle = style;
      g.setLineDash(dash);
      g.beginPath();
      g.moveTo(x, cell.y);
      g.lineTo(x, cell.y + cell.h);
      g.stroke();
      g.setLineDash([]);
      for (const [values, color] of dots) {
        const v = values[i];
        if (v === null || v === undefined) continue;
        g.fillStyle = color;
        g.beginPath();
        g.arc(x, cell.y + cell.h - v * cell.h, 3, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = "#101713";
        g.lineWidth = 1.5;
        g.stroke();
        g.lineWidth = 1;
      }
    };
    g.lineWidth = 1;
    line(this.exam, "rgba(255,255,255,0.85)", [3, 3]);
    if (this.hover !== null && this.hover !== this.exam) line(this.hover, "rgba(181,215,180,0.6)", []);
  }

  private path(
    g: CanvasRenderingContext2D,
    run: Run,
    cell: Cell,
    values: readonly (number | null)[],
    { color, width = 1.6, alpha = 1, dash = [], fill = null }: { color: string; width?: number; alpha?: number; dash?: number[]; fill?: string | null },
  ): void {
    const pts: [number, number][] = [];
    values.forEach((v, i) => {
      if (v !== null) pts.push([this.xOf(cell, run.exams[i]?.steps ?? 0), cell.y + cell.h - Math.min(Math.max(v, 0), 1) * cell.h]);
    });
    const first = pts[0];
    const last = pts.at(-1);
    if (!first || !last) return;
    g.globalAlpha = alpha;
    if (fill) {
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(first[0], cell.y + cell.h);
      for (const [x, y] of pts) g.lineTo(x, y);
      g.lineTo(last[0], cell.y + cell.h);
      g.closePath();
      g.fill();
    }
    g.strokeStyle = color;
    g.lineWidth = width;
    g.setLineDash(dash);
    g.lineJoin = "round";
    g.beginPath();
    pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
    g.setLineDash([]);
    g.globalAlpha = 1;
  }

  /** Numbered milestone badges in a lane above the chart, in two staggered rows so neighbours stay legible. */
  private lane(g: CanvasRenderingContext2D, run: Run, cell: Cell): void {
    const rows = [-1e9, -1e9];
    this.badges = [];
    this.milestones.forEach((m, n) => {
      const x = this.xOf(cell, run.exams[m.exam]?.steps ?? 0);
      let row = rows.findIndex((last) => x - last >= 19);
      if (row < 0) row = (rows[0] ?? 0) <= (rows[1] ?? 0) ? 0 : 1;
      rows[row] = x;
      const y = cell.y - 13 - row * 19;
      const color = this.kindColor(m.kind);
      const lit = m.exam <= this.exam || m.exam === this.hover;
      g.globalAlpha = lit ? 0.6 : 0.2;
      g.strokeStyle = color;
      g.beginPath();
      g.moveTo(x, y + 8);
      g.lineTo(x, cell.y);
      g.stroke();
      g.globalAlpha = lit ? 1 : 0.32;
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, m.exam === this.hover ? 9.5 : 8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#101713";
      g.font = `600 9px ${MONO}`;
      g.textAlign = "center";
      g.fillText(String(n + 1), x, y + 3);
      g.textAlign = "left";
      g.globalAlpha = 1;
      this.badges.push({ x, y, exam: m.exam });
    });
  }

  private drawSkill(g: CanvasRenderingContext2D, run: Run, cw: number, ch: number): void {
    const cell: Cell = { x: 40, y: 48, w: cw - 52, h: ch - 72, lane: true };
    this.cells.push(cell);
    this.lane(g, run, cell);
    this.grid(g, cell, [0, 0.25, 0.5, 0.75, 1], (v) => (v === 0.25 || v === 0.75 ? "" : pct(v)));
    if (this.curriculum) {
      this.path(g, run, cell, run.exams.map((e) => e.difficulty), { color: "rgba(181,215,180,0.35)", width: 1, dash: [2, 3], fill: "rgba(181,215,180,0.06)" });
    }
    const dots: [readonly (number | null)[], string][] = [];
    run.scenarios.forEach((s, i) => {
      if (this.hidden.skill.has(s.key)) return;
      const color = colorOf(i);
      const values = smoothed(run.exams.map((e) => e.stats[s.key]?.[this.words.stat] ?? 0), this.smooth);
      const focus = this.highlight ? this.highlight === s.key : i === this.focus;
      this.path(g, run, cell, values, { color, width: focus ? 2.6 : 1.4, alpha: this.highlight && !focus ? 0.25 : focus ? 1 : 0.7, dash: s.in_training ? [] : [4, 3] });
      dots.push([values, color]);
    });
    this.stepAxis(g, cell);
    this.markers(g, run, cell, dots);
  }

  private drawOutcomes(g: CanvasRenderingContext2D, run: Run, cw: number, ch: number): void {
    const key = run.scenario(this.focus).key;
    const cell: Cell = { x: 40, y: 48, w: cw - 52, h: ch - 72, lane: true };
    this.cells.push(cell);
    this.lane(g, run, cell);
    const shown = this.config.outcomes.filter((o) => !this.hidden.outcomes.has(o.key));
    const series = shown.map((o) => smoothed(run.exams.map((e) => e.stats[key]?.[`rate_${o.key}`] ?? 0), this.smooth));
    const exams = run.exams;
    let base = exams.map(() => 0);
    shown.forEach((o, si) => {
      const values = series[si] ?? [];
      const topv = base.map((b, i) => b + (values[i] ?? 0));
      g.globalAlpha = this.highlight && this.highlight !== o.key ? 0.25 : 0.88;
      g.fillStyle = o.color;
      g.beginPath();
      exams.forEach((e, i) => {
        const x = this.xOf(cell, e.steps);
        const y = cell.y + cell.h - Math.min(topv[i] ?? 0, 1) * cell.h;
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      });
      for (let i = exams.length - 1; i >= 0; i--) g.lineTo(this.xOf(cell, exams[i]?.steps ?? 0), cell.y + cell.h - Math.min(base[i] ?? 0, 1) * cell.h);
      g.closePath();
      g.fill();
      g.globalAlpha = 1;
      // Name the band where it is thickest, if there is room.
      let best = -1;
      let at = 0;
      exams.forEach((e, i) => {
        const t = values[i] ?? 0;
        const x = this.xOf(cell, e.steps);
        if (t > best && x > cell.x + 30 && x < cell.x + cell.w - 90) {
          best = t;
          at = i;
        }
      });
      if (best * cell.h > 16) {
        g.fillStyle = "rgba(16,23,19,0.85)";
        g.font = `500 11px ${SANS}`;
        g.fillText(o.title, this.xOf(cell, exams[at]?.steps ?? 0) - 20, cell.y + cell.h - ((base[at] ?? 0) + best / 2) * cell.h + 4);
      }
      base = topv;
    });
    this.grid(g, cell, [0, 0.25, 0.5, 0.75, 1], (v) => (v === 0.25 || v === 0.75 ? "" : pct(v)));
    this.stepAxis(g, cell);
    this.markers(g, run, cell);
  }

  private drawStrategy(g: CanvasRenderingContext2D, run: Run, cw: number, ch: number): void {
    const key = run.scenario(this.focus).key;
    const shown = this.config.metrics.filter((m) => !this.hidden.strategy.has(m.key));
    if (!shown.length) {
      g.fillStyle = "rgba(255,255,255,0.5)";
      g.font = `12px ${SANS}`;
      g.fillText("Switch a measure on in the legend.", 20, 30);
      return;
    }
    const cols = Math.min(shown.length, 3);
    const rows = Math.ceil(shown.length / cols);
    const gapX = 26;
    const gapY = 18;
    const cwid = (cw - 12 - gapX * (cols - 1)) / cols;
    const chgt = (ch - 6 - gapY * (rows - 1)) / rows;
    shown.forEach((m, n) => {
      const cell: Cell = { x: (n % cols) * (cwid + gapX) + 6, y: Math.floor(n / cols) * (chgt + gapY) + 30, w: cwid - 6, h: chgt - 44 };
      this.cells.push(cell);
      const raw = run.exams.map((e) => e.stats[key]?.[m.key] ?? null);
      const max = Math.max(...raw.filter((v): v is number => v !== null), 1e-6) * 1.12;
      const values = smoothed(raw, this.smooth).map((v) => (v === null ? null : v / max));
      g.globalAlpha = this.highlight && this.highlight !== m.key ? 0.3 : 1;
      g.font = `500 12px ${SANS}`;
      g.fillStyle = "rgba(255,255,255,0.88)";
      g.fillText(m.title, cell.x, cell.y - 16);
      const v = raw[this.hover ?? this.exam];
      g.font = `500 12px ${MONO}`;
      g.fillStyle = m.color;
      g.textAlign = "right";
      g.fillText(v !== null && v !== undefined ? m.format(v) : "–", cell.x + cell.w, cell.y - 16);
      g.textAlign = "left";
      if (m.better) {
        g.font = `10px ${SANS}`;
        g.fillStyle = "rgba(255,255,255,0.38)";
        g.fillText(m.better, cell.x, cell.y - 4);
      }
      this.grid(g, cell, [0, 0.5, 1]);
      this.path(g, run, cell, values, { color: m.color, width: 1.8, fill: `${m.color}1f` });
      g.font = `10px ${MONO}`;
      g.fillStyle = "rgba(255,255,255,0.35)";
      g.fillText(m.format(max / 1.12), cell.x + 2, cell.y + 10);
      g.globalAlpha = 1;
      this.markers(g, run, cell, [[values, m.color]]);
    });
  }

  // ---------------------------------------------------------------- hover readout

  private onMove(e: MouseEvent): void {
    const run = this.run;
    if (!run) return;
    const r = this.canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;
    const cell = this.cells.find((c) => mx >= c.x - 8 && mx <= c.x + c.w + 8 && my >= c.y - 30 && my <= c.y + c.h + 20) ?? this.cells[0];
    if (!cell) return;
    const f = Math.min(Math.max((mx - cell.x) / cell.w, 0), 1);
    const steps = f * f * this.maxSteps;
    let best = 0;
    run.exams.forEach((ex, i) => {
      if (Math.abs(ex.steps - steps) < Math.abs((run.exams[best]?.steps ?? 0) - steps)) best = i;
    });
    const badge = cell.lane ? this.badges.find((b) => Math.hypot(b.x - mx, b.y - my) < 10) : undefined;
    if (badge) best = badge.exam;
    if (best !== this.hover) {
      this.hover = best;
      this.draw();
    }
    this.showTip(run, best, mx, my, r.width);
  }

  private showTip(run: Run, i: number, mx: number, my: number, width: number): void {
    const e = run.exam(i);
    const row = (color: string, label: string, value: string) => `<div class="tr"><em style="background:${color}"></em><span>${label}</span><b>${value}</b></div>`;
    let rows = "";
    if (this.view === "skill") {
      rows = run.scenarios
        .map((s, k) => ({ s, k, v: e.stats[s.key]?.[this.words.stat] ?? 0 }))
        .filter(({ s }) => !this.hidden.skill.has(s.key))
        .sort((a, b) => b.v - a.v)
        .map(({ s, k, v }) => row(colorOf(k), s.title, pct(v)))
        .join("");
      if (this.curriculum) rows += row("rgba(181,215,180,0.4)", "Curriculum", pct(e.difficulty));
    } else if (this.view === "outcomes") {
      const st = this.focusStats(run, i);
      rows = this.config.outcomes.filter((o) => !this.hidden.outcomes.has(o.key)).map((o) => row(o.color, o.title, pct(st[`rate_${o.key}`] ?? 0))).join("");
    } else {
      const st = this.focusStats(run, i);
      rows = this.config.metrics.filter((m) => !this.hidden.strategy.has(m.key)).map((m) => row(m.color, m.title, st[m.key] !== undefined ? m.format(st[m.key] ?? 0) : "–")).join("");
      rows += row("#b5d7b4", this.words.title, pct(st[this.words.stat] ?? 0));
    }
    const ms = this.milestones
      .map((m, n) => ({ m, n }))
      .filter(({ m }) => m.exam === i)
      .map(({ m, n }) => `<div class="tm" style="--c:${this.kindColor(m.kind)}"><b>${n + 1}</b><span>${m.title}<i>${m.detail}</i></span></div>`)
      .join("");
    this.tip.innerHTML =
      `<div class="th"><b>Checkpoint ${i + 1}</b><span>${formatSteps(e.steps)} steps · ${formatDuration(e.seconds)}</span></div>` +
      ms + rows + `<div class="tf">${i === this.exam ? "Shown in 3D now" : "Click to watch this checkpoint"}</div>`;
    this.tip.classList.add("show");
    const tw = this.tip.offsetWidth;
    this.tip.style.left = `${mx + 16 + tw > width ? mx - tw - 16 : mx + 16}px`;
    this.tip.style.top = `${Math.max(4, my - 40)}px`;
  }
}

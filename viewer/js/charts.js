// Learning curves: an interactive panel showing how the pilot's skill, its ways of failing and its strategy
// change over training. Three views; every series can be switched on and off; hover reads out a checkpoint,
// click jumps the 3D view to it.
import { formatSteps, formatDuration, MILESTONE_KINDS } from "./data.js";

// Muted, distinguishable hues that sit with Labqoat's sage-and-paper palette.
export const SCENARIO_COLORS = [
  "#b5d7b4", "#8fb8d8", "#c3a6dd", "#e9d29a", "#e58f7c", "#d9a066", "#d7a3b8", "#7fc8c0", "#f1f2e9", "#a3aca4",
];

const OUTCOMES = [
  ["landed", "Landed", "#b5d7b4"],
  ["crashed", "Crashed", "#e58f7c"],
  ["tipped", "Tipped over", "#d9a066"],
  ["splashed", "Missed the ship", "#8fb8d8"],
  ["lost", "Lost control", "#c3a6dd"],
  ["timeout", "Out of time", "#a3aca4"],
];

// [field, title, format, colour, which way is better]
const METRICS = [
  ["burn_altitude", "Landing burn starts", (v) => `${Math.round(v)} m`, "#e9d29a", ""],
  ["touchdown_speed", "Touchdown speed", (v) => `${v.toFixed(1)} m/s`, "#e58f7c", "lower is softer"],
  ["miss_distance", "Miss distance", (v) => `${v.toFixed(1)} m`, "#8fb8d8", "lower is better"],
  ["fuel_left", "Fuel left", (v) => `${Math.round(100 * v)}%`, "#7fc8c0", "higher is better"],
  ["flight_time", "Flight time", (v) => `${v.toFixed(1)} s`, "#f1f2e9", ""],
  ["ignitions", "Engine starts", (v) => v.toFixed(2), "#c3a6dd", "1 is a clean hoverslam"],
];

const VIEWS = {
  skill: "How often it lands, in every exam scenario, with the training curriculum behind it",
  outcomes: "How each exam attempt ends: watch the ways of failing give way to landings",
  strategy: "How it flies the scenario: when it lights the engine, how hard it lands, how much fuel it saves",
};

const MONO = "\"Geist Mono\", ui-monospace, monospace";
const SANS = "Geist, system-ui, sans-serif";
const pct = (v) => `${Math.round(100 * v)}%`;

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(`hoverslam.lc.${key}`); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`hoverslam.lc.${key}`, JSON.stringify(value)); } catch {}
  },
};

// A centred moving average that skips missing values: single exams of 24 attempts are noisy.
function smoothed(values, on, k = 2) {
  if (!on) return values;
  return values.map((v, i) => {
    if (v == null) return null;
    let sum = 0, n = 0;
    for (let j = Math.max(0, i - k); j <= Math.min(values.length - 1, i + k); j++) if (values[j] != null) { sum += values[j]; n++; }
    return sum / n;
  });
}

export class LearningPanel {
  constructor({ onSeek }) {
    this.$ = (id) => document.getElementById(id);
    this.canvas = this.$("chart-canvas");
    this.onSeek = onSeek;
    this.view = store.get("view", "skill");
    this.hidden = {
      skill: new Set(store.get("hidden.skill", [])),
      outcomes: new Set(store.get("hidden.outcomes", [])),
      strategy: new Set(store.get("hidden.strategy", [])),
    };
    this.curriculum = store.get("curriculum", true);
    this.smooth = store.get("smooth", true);
    this.hover = null;
    this.highlight = null;
    this.cells = [];

    document.querySelectorAll("[data-view]").forEach((b) => {
      b.onclick = () => { this.view = b.dataset.view; store.set("view", this.view); b.blur(); this.render(); };
    });
    this.$("lc-smooth").checked = this.smooth;
    this.$("lc-smooth").onchange = (e) => { this.smooth = e.target.checked; store.set("smooth", this.smooth); e.target.blur(); this.draw(); };
    this.canvas.addEventListener("mousemove", (e) => this.onMove(e));
    this.canvas.addEventListener("mouseleave", () => { this.hover = null; this.$("lc-tip").classList.remove("show"); this.draw(); });
    this.canvas.addEventListener("click", () => { if (this.hover != null) this.onSeek(this.hover); });
  }

  // Called whenever the run, checkpoint or the viewer's scenario changes.
  update(run, exam, scenario, milestones) {
    if (run !== this.run || scenario !== this.viewerScenario) this.focus = scenario;
    Object.assign(this, { run, exam, milestones, viewerScenario: scenario });
    this.render();
  }

  render() {
    if (!this.run) return;
    document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("on", b.dataset.view === this.view));
    this.$("lc-caption").textContent = VIEWS[this.view];
    this.renderKpis();
    this.renderLegend();
    this.draw();
  }

  save(view) { store.set(`hidden.${view}`, [...this.hidden[view]]); }

  // ------------------------------------------------------------------ headline numbers for the checkpoint shown
  renderKpis() {
    const { run, exam } = this;
    const sc = run.scenarios[this.focus];
    const e = run.exams[exam];
    const rate = (i) => run.exams[i]?.stats[sc.key]?.landing_rate ?? 0;
    const now = rate(exam);
    const delta = exam > 0 ? now - rate(exam - 1) : 0;
    let best = 0, bestAt = 0;
    for (let i = 0; i <= exam; i++) if (rate(i) > best) { best = rate(i); bestAt = i; }
    const trained = run.scenarios.filter((s) => s.in_training);
    const overall = trained.reduce((a, s) => a + (e.stats[s.key]?.landing_rate ?? 0), 0) / trained.length;
    const arrow = Math.abs(delta) < 0.005 ? "" : `<i class="${delta > 0 ? "up" : "down"}">${delta > 0 ? "▲" : "▼"} ${Math.round(100 * Math.abs(delta))}</i>`;
    this.$("lc-kpis").innerHTML = [
      [`${pct(now)}${arrow}`, `${sc.title} lands`],
      [pct(best), best > 0 ? `best so far · ckpt ${bestAt + 1}` : "best so far"],
      [pct(overall), "all trained scenarios"],
      [pct(e.difficulty), "curriculum level"],
      [formatSteps(e.steps), `steps · ${formatDuration(e.seconds)}`],
    ].map(([v, label]) => `<div class="kpi"><b>${v}</b><span>${label}</span></div>`).join("");
  }

  // ------------------------------------------------------------------ the switchable legend
  renderLegend() {
    const { run, exam } = this;
    const e = run.exams[exam];
    const hidden = this.hidden[this.view];
    const chip = (key, color, title, value, dashed = false) =>
      `<button class="chip${hidden.has(key) ? " off" : ""}" data-key="${key}" title="Click to show or hide · double-click to show only this">` +
      `<em style="${dashed ? `border-top:2px dashed ${color}` : `background:${color}`}"></em><span>${title}</span><b>${value}</b></button>`;
    const picker = () =>
      `<label class="lc-pick">Scenario<select id="lc-scenario">${run.scenarios
        .map((s, i) => `<option value="${i}"${i === this.focus ? " selected" : ""}>${s.title}</option>`).join("")}</select></label>`;
    let html = "";
    if (this.view === "skill") {
      html += `<div class="lc-quick"><button data-quick="all">All</button><button data-quick="trained">Trained</button><button data-quick="none">None</button></div>`;
      html += run.scenarios.map((s, i) => chip(s.key, SCENARIO_COLORS[i % SCENARIO_COLORS.length], s.title, pct(e.stats[s.key]?.landing_rate ?? 0), !s.in_training)).join("");
      html += `<button class="chip${this.curriculum ? "" : " off"}" data-curriculum title="The difficulty the self-paced curriculum trains at"><em class="area"></em><span>Curriculum</span><b>${pct(e.difficulty)}</b></button>`;
    } else if (this.view === "outcomes") {
      const st = e.stats[run.scenarios[this.focus].key] ?? {};
      html += picker() + OUTCOMES.map(([k, title, color]) => chip(k, color, title, pct(st[`rate_${k}`] ?? 0))).join("");
    } else {
      const st = e.stats[run.scenarios[this.focus].key] ?? {};
      html += picker() + METRICS.map(([k, title, fmt, color]) => chip(k, color, title, st[k] != null ? fmt(st[k]) : "–")).join("");
    }
    const legend = this.$("lc-legend");
    legend.innerHTML = html;

    const keys = [...legend.querySelectorAll(".chip[data-key]")].map((b) => b.dataset.key);
    legend.querySelectorAll(".chip[data-key]").forEach((b) => {
      const key = b.dataset.key;
      b.onclick = () => { hidden.has(key) ? hidden.delete(key) : hidden.add(key); this.save(this.view); this.render(); };
      b.ondblclick = () => { hidden.clear(); keys.forEach((k) => k !== key && hidden.add(k)); this.save(this.view); this.render(); };
      b.onmouseenter = () => { this.highlight = key; this.draw(); };
      b.onmouseleave = () => { this.highlight = null; this.draw(); };
    });
    legend.querySelectorAll("[data-quick]").forEach((b) => {
      b.onclick = () => {
        hidden.clear();
        if (b.dataset.quick === "none") keys.forEach((k) => hidden.add(k));
        if (b.dataset.quick === "trained") run.scenarios.forEach((s) => !s.in_training && hidden.add(s.key));
        this.save(this.view);
        this.render();
      };
    });
    const cur = legend.querySelector("[data-curriculum]");
    if (cur) cur.onclick = () => { this.curriculum = !this.curriculum; store.set("curriculum", this.curriculum); this.render(); };
    const sel = this.$("lc-scenario");
    if (sel) sel.onchange = (ev) => { this.focus = +ev.target.value; ev.target.blur(); this.render(); };
  }

  // ------------------------------------------------------------------ drawing
  draw() {
    const canvas = this.canvas;
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (!this.run || !cw || !ch) return;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);
    this.g = g;
    this.maxSteps = Math.max(this.run.exams.at(-1).steps, 1);
    this.cells = [];
    if (this.view === "skill") this.drawSkill(cw, ch);
    else if (this.view === "outcomes") this.drawOutcomes(cw, ch);
    else this.drawStrategy(cw, ch);
  }

  // Steps on a square-root axis: early learning is fast and deserves room.
  xOf(cell, steps) { return cell.x + Math.sqrt(steps / this.maxSteps) * cell.w; }

  grid(cell, ticks, format) {
    const g = this.g;
    g.font = `10px ${MONO}`;
    g.lineWidth = 1;
    for (const v of ticks) {
      const y = cell.y + cell.h - v * cell.h;
      g.strokeStyle = v === 0 ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.07)";
      g.beginPath(); g.moveTo(cell.x, y); g.lineTo(cell.x + cell.w, y); g.stroke();
      if (format) { g.fillStyle = "rgba(255,255,255,0.45)"; g.textAlign = "right"; g.fillText(format(v), cell.x - 6, y + 3); }
    }
    g.textAlign = "left";
  }

  // Step labels along the bottom, placed on the square-root axis.
  stepAxis(cell) {
    const g = this.g;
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

  // The checkpoint shown in 3D, the milestones, and the checkpoint under the cursor.
  markers(cell, dots = []) {
    const g = this.g, exams = this.run.exams;
    if (!cell.lane) {
      for (const m of this.milestones) {
        const x = this.xOf(cell, exams[m.exam].steps);
        g.globalAlpha = m.exam <= this.exam ? 0.95 : 0.35;
        g.fillStyle = MILESTONE_KINDS[m.kind]?.[1] ?? "#e9d29a";
        g.beginPath(); g.moveTo(x, cell.y + cell.h + 1); g.lineTo(x + 4, cell.y + cell.h + 7); g.lineTo(x - 4, cell.y + cell.h + 7); g.fill();
      }
      g.globalAlpha = 1;
    }
    const line = (i, style, dash) => {
      const x = this.xOf(cell, exams[i].steps);
      g.strokeStyle = style;
      g.setLineDash(dash);
      g.beginPath(); g.moveTo(x, cell.y); g.lineTo(x, cell.y + cell.h); g.stroke();
      g.setLineDash([]);
      for (const [values, color] of dots) {
        const v = values[i];
        if (v == null) continue;
        g.fillStyle = color;
        g.beginPath(); g.arc(x, cell.y + cell.h - v * cell.h, 3, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#101713"; g.lineWidth = 1.5; g.stroke(); g.lineWidth = 1;
      }
    };
    g.lineWidth = 1;
    line(this.exam, "rgba(255,255,255,0.85)", [3, 3]);
    if (this.hover != null && this.hover !== this.exam) line(this.hover, "rgba(181,215,180,0.6)", []);
  }

  path(cell, values, { color, width = 1.6, alpha = 1, dash = [], fill = null }) {
    const g = this.g, exams = this.run.exams;
    const pts = [];
    values.forEach((v, i) => { if (v != null) pts.push([this.xOf(cell, exams[i].steps), cell.y + cell.h - Math.min(Math.max(v, 0), 1) * cell.h]); });
    if (!pts.length) return;
    g.globalAlpha = alpha;
    if (fill) {
      g.fillStyle = fill;
      g.beginPath(); g.moveTo(pts[0][0], cell.y + cell.h);
      for (const [x, y] of pts) g.lineTo(x, y);
      g.lineTo(pts.at(-1)[0], cell.y + cell.h); g.closePath(); g.fill();
    }
    g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.lineJoin = "round";
    g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    g.setLineDash([]); g.globalAlpha = 1;
  }

  // Numbered milestone badges in a lane above the chart, in two staggered rows so neighbours stay legible.
  lane(cell) {
    const g = this.g, exams = this.run.exams;
    const rows = [-1e9, -1e9];
    this.badges = [];
    this.milestones.forEach((m, n) => {
      const x = this.xOf(cell, exams[m.exam].steps);
      let row = rows.findIndex((last) => x - last >= 19);
      if (row < 0) row = rows[0] <= rows[1] ? 0 : 1;
      rows[row] = x;
      const y = cell.y - 13 - row * 19;
      const color = MILESTONE_KINDS[m.kind]?.[1] ?? "#e9d29a";
      const lit = m.exam <= this.exam || m.exam === this.hover;
      g.globalAlpha = lit ? 0.6 : 0.2;
      g.strokeStyle = color;
      g.beginPath(); g.moveTo(x, y + 8); g.lineTo(x, cell.y); g.stroke();
      g.globalAlpha = lit ? 1 : 0.32;
      g.fillStyle = color;
      g.beginPath(); g.arc(x, y, m.exam === this.hover ? 9.5 : 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#101713"; g.font = `600 9px ${MONO}`; g.textAlign = "center";
      g.fillText(String(n + 1), x, y + 3);
      g.textAlign = "left"; g.globalAlpha = 1;
      this.badges.push({ x, y, exam: m.exam });
    });
  }

  drawSkill(cw, ch) {
    const { run } = this;
    const cell = { x: 40, y: 48, w: cw - 52, h: ch - 72, lane: true };
    this.cells.push(cell);
    this.lane(cell);
    this.grid(cell, [0, 0.25, 0.5, 0.75, 1], (v) => (v === 0.25 || v === 0.75 ? "" : pct(v)));
    if (this.curriculum) {
      const d = run.exams.map((e) => e.difficulty);
      this.path(cell, d, { color: "rgba(181,215,180,0.35)", width: 1, dash: [2, 3], fill: "rgba(181,215,180,0.06)" });
    }
    const hidden = this.hidden.skill;
    const dots = [];
    run.scenarios.forEach((s, i) => {
      if (hidden.has(s.key)) return;
      const color = SCENARIO_COLORS[i % SCENARIO_COLORS.length];
      const values = smoothed(run.exams.map((e) => e.stats[s.key]?.landing_rate ?? 0), this.smooth);
      const focus = this.highlight ? this.highlight === s.key : i === this.focus;
      this.path(cell, values, { color, width: focus ? 2.6 : 1.4, alpha: this.highlight && !focus ? 0.25 : focus ? 1 : 0.7, dash: s.in_training ? [] : [4, 3] });
      dots.push([values, color]);
    });
    this.stepAxis(cell);
    this.markers(cell, dots);
  }

  drawOutcomes(cw, ch) {
    const { run, g } = this;
    const key = run.scenarios[this.focus].key;
    const cell = { x: 40, y: 48, w: cw - 52, h: ch - 72, lane: true };
    this.cells.push(cell);
    this.lane(cell);
    const shown = OUTCOMES.filter(([k]) => !this.hidden.outcomes.has(k));
    const series = shown.map(([k]) => smoothed(run.exams.map((e) => e.stats[key]?.[`rate_${k}`] ?? 0), this.smooth));
    const exams = run.exams;
    let base = exams.map(() => 0);
    shown.forEach(([k, title, color], si) => {
      const topv = base.map((b, i) => b + series[si][i]);
      const dim = this.highlight && this.highlight !== k;
      g.globalAlpha = dim ? 0.25 : 0.88;
      g.fillStyle = color;
      g.beginPath();
      exams.forEach((e, i) => { const x = this.xOf(cell, e.steps), y = cell.y + cell.h - Math.min(topv[i], 1) * cell.h; i ? g.lineTo(x, y) : g.moveTo(x, y); });
      for (let i = exams.length - 1; i >= 0; i--) g.lineTo(this.xOf(cell, exams[i].steps), cell.y + cell.h - Math.min(base[i], 1) * cell.h);
      g.closePath(); g.fill();
      g.globalAlpha = 1;
      // Name the band where it is thickest, if there is room.
      let best = -1, at = 0;
      exams.forEach((e, i) => { const t = series[si][i]; if (t > best && this.xOf(cell, e.steps) > cell.x + 30 && this.xOf(cell, e.steps) < cell.x + cell.w - 90) { best = t; at = i; } });
      if (best * cell.h > 16) {
        g.fillStyle = "rgba(16,23,19,0.85)";
        g.font = `500 11px ${SANS}`;
        g.fillText(title, this.xOf(cell, exams[at].steps) - 20, cell.y + cell.h - (base[at] + best / 2) * cell.h + 4);
      }
      base = topv;
    });
    this.grid(cell, [0, 0.25, 0.5, 0.75, 1], (v) => (v === 0.25 || v === 0.75 ? "" : pct(v)));
    this.stepAxis(cell);
    this.markers(cell);
  }

  drawStrategy(cw, ch) {
    const { run, g } = this;
    const key = run.scenarios[this.focus].key;
    const shown = METRICS.filter(([k]) => !this.hidden.strategy.has(k));
    if (!shown.length) {
      g.fillStyle = "rgba(255,255,255,0.5)"; g.font = `12px ${SANS}`;
      g.fillText("Switch a measure on in the legend.", 20, 30);
      return;
    }
    const cols = Math.min(shown.length, 3), rows = Math.ceil(shown.length / cols);
    const gapX = 26, gapY = 18;
    const cwid = (cw - 12 - gapX * (cols - 1)) / cols, chgt = (ch - 6 - gapY * (rows - 1)) / rows;
    shown.forEach(([k, title, fmt, color, better], n) => {
      const cell = { x: (n % cols) * (cwid + gapX) + 6, y: Math.floor(n / cols) * (chgt + gapY) + 30, w: cwid - 6, h: chgt - 44, metric: k };
      this.cells.push(cell);
      const raw = run.exams.map((e) => e.stats[key]?.[k] ?? null);
      const max = Math.max(...raw.filter((v) => v != null), 1e-6) * 1.12;
      const values = smoothed(raw, this.smooth).map((v) => (v == null ? null : v / max));
      const dim = this.highlight && this.highlight !== k;
      g.globalAlpha = dim ? 0.3 : 1;
      g.font = `500 12px ${SANS}`; g.fillStyle = "rgba(255,255,255,0.88)";
      g.fillText(title, cell.x, cell.y - 16);
      const shownAt = this.hover ?? this.exam;
      const v = raw[shownAt];
      g.font = `500 12px ${MONO}`; g.fillStyle = color; g.textAlign = "right";
      g.fillText(v != null ? fmt(v) : "–", cell.x + cell.w, cell.y - 16);
      g.textAlign = "left";
      if (better) { g.font = `10px ${SANS}`; g.fillStyle = "rgba(255,255,255,0.38)"; g.fillText(better, cell.x, cell.y - 4); }
      this.grid(cell, [0, 0.5, 1]);
      this.path(cell, values, { color, width: 1.8, fill: color + "1f" });
      g.font = `10px ${MONO}`; g.fillStyle = "rgba(255,255,255,0.35)";
      g.fillText(fmt(max / 1.12), cell.x + 2, cell.y + 10);
      g.globalAlpha = 1;
      this.markers(cell, [[values, color]]);
    });
  }

  // ------------------------------------------------------------------ hover readout
  onMove(e) {
    const r = this.canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const cell = this.cells.find((c) => mx >= c.x - 8 && mx <= c.x + c.w + 8 && my >= c.y - 30 && my <= c.y + c.h + 20) ?? this.cells[0];
    if (!cell) return;
    const f = Math.min(Math.max((mx - cell.x) / cell.w, 0), 1);
    const steps = f * f * this.maxSteps;
    const exams = this.run.exams;
    let best = 0;
    exams.forEach((ex, i) => { if (Math.abs(ex.steps - steps) < Math.abs(exams[best].steps - steps)) best = i; });
    const badge = cell.lane && this.badges?.find((b) => Math.hypot(b.x - mx, b.y - my) < 10);
    if (badge) best = badge.exam;
    this.hoverCell = cell;
    if (best !== this.hover) { this.hover = best; this.draw(); }
    this.showTip(mx, my, r.width);
  }

  showTip(mx, my, width) {
    const { run } = this;
    const i = this.hover;
    const e = run.exams[i];
    const row = (color, label, value) => `<div class="tr"><em style="background:${color}"></em><span>${label}</span><b>${value}</b></div>`;
    let rows = "";
    if (this.view === "skill") {
      rows = run.scenarios
        .map((s, k) => [s, k, e.stats[s.key]?.landing_rate ?? 0])
        .filter(([s]) => !this.hidden.skill.has(s.key))
        .sort((a, b) => b[2] - a[2])
        .map(([s, k, v]) => row(SCENARIO_COLORS[k % SCENARIO_COLORS.length], s.title, pct(v))).join("");
      if (this.curriculum) rows += row("rgba(181,215,180,0.4)", "Curriculum", pct(e.difficulty));
    } else if (this.view === "outcomes") {
      const st = e.stats[run.scenarios[this.focus].key] ?? {};
      rows = OUTCOMES.filter(([k]) => !this.hidden.outcomes.has(k)).map(([k, title, color]) => row(color, title, pct(st[`rate_${k}`] ?? 0))).join("");
    } else {
      const st = e.stats[run.scenarios[this.focus].key] ?? {};
      rows = METRICS.filter(([k]) => !this.hidden.strategy.has(k)).map(([k, title, fmt, color]) => row(color, title, st[k] != null ? fmt(st[k]) : "–")).join("");
      rows += row("#b5d7b4", "Lands", pct(st.landing_rate ?? 0));
    }
    const ms = this.milestones
      .map((m, n) => [m, n])
      .filter(([m]) => m.exam === i)
      .map(([m, n]) => `<div class="tm" style="--c:${MILESTONE_KINDS[m.kind]?.[1] ?? "#e9d29a"}"><b>${n + 1}</b><span>${m.title}<i>${m.detail}</i></span></div>`)
      .join("");
    const tip = this.$("lc-tip");
    tip.innerHTML =
      `<div class="th"><b>Checkpoint ${i + 1}</b><span>${formatSteps(e.steps)} steps · ${formatDuration(e.seconds)}</span></div>` +
      ms + rows + `<div class="tf">${i === this.exam ? "Shown in 3D now" : "Click to watch this checkpoint"}</div>`;
    tip.classList.add("show");
    const tw = tip.offsetWidth;
    tip.style.left = `${mx + 16 + tw > width ? mx - tw - 16 : mx + 16}px`;
    tip.style.top = `${Math.max(4, my - 40)}px`;
  }
}

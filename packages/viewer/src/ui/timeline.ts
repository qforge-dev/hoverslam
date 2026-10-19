// The training timeline: the checkpoint slider with its milestone marks, the checkpoint label, and the
// numbered list of milestones.

import { formatDuration, formatSteps, LANDING, type Milestone, type MilestoneKind, type Run, type SuccessWords } from "@hoverslam/data";
import { byId } from "../dom";

export class Timeline {
  readonly slider = byId("exam", HTMLInputElement);
  private readonly marks = byId("marks");
  private readonly list = byId("milestone-list");
  private readonly count = byId("ms-count");
  private readonly checkpoint = byId("checkpoint");
  private readonly score = byId("exam-score");

  constructor(
    private readonly kinds: Readonly<Record<string, MilestoneKind>>,
    private readonly onSeek: (exam: number) => void,
    private readonly words: SuccessWords = LANDING,
  ) {
    this.slider.oninput = () => onSeek(Number(this.slider.value));
  }

  private color(m: Milestone): string {
    return this.kinds[m.kind]?.color ?? "var(--warn)";
  }

  /** A newly loaded run's checkpoints and milestones. */
  load(run: Run, milestones: readonly Milestone[]): void {
    this.slider.max = String(run.exams.length - 1);
    const n = run.exams.length;
    this.marks.innerHTML = milestones
      .map((m, k) => `<button class="mark" style="left:${(100 * m.exam) / Math.max(n - 1, 1)}%;background:${this.color(m)}" data-exam="${m.exam}" title="${k + 1}. ${m.title}: ${m.detail}"></button>`)
      .join("");
    this.list.innerHTML = milestones.length
      ? milestones
          .map((m, k) => `<li data-exam="${m.exam}" style="--c:${this.color(m)}"><span><em>${k + 1}</em>${formatSteps(run.exams[m.exam]?.steps ?? 0)}</span><b>${m.title}</b><i>${m.detail}</i></li>`)
          .join("")
      : "<li><i>No milestones yet: the model is still learning.</i></li>";
    for (const el of document.querySelectorAll<HTMLElement>("#marks [data-exam], #milestone-list [data-exam]")) {
      el.onclick = () => this.onSeek(Number(el.dataset.exam));
    }
  }

  /** The checkpoint on screen: label, score, and which milestones it has reached. */
  show(run: Run, exam: number, scenario: number, milestones: readonly Milestone[]): void {
    this.slider.value = String(exam);
    const e = run.exam(exam);
    this.checkpoint.innerHTML =
      `<b>Checkpoint ${exam + 1}</b> / ${run.exams.length} · ${formatSteps(e.steps)} steps · ` +
      `${formatDuration(e.seconds)} of training · curriculum ${(100 * e.difficulty).toFixed(0)}%`;
    const s = e.stats[run.scenario(scenario).key] ?? {};
    this.score.textContent = `${Math.round(100 * (s[this.words.stat] ?? 0))}% of ${run.index.seeds} exam attempts ${this.words.attemptsDo}`;
    const reached = milestones.filter((m) => m.exam <= exam);
    const latest = reached.at(-1);
    for (const li of this.list.querySelectorAll<HTMLElement>("li[data-exam]")) {
      li.classList.toggle("ahead", Number(li.dataset.exam) > exam);
      li.classList.toggle("now", latest !== undefined && Number(li.dataset.exam) === latest.exam);
    }
    for (const el of this.marks.querySelectorAll<HTMLElement>(".mark")) el.classList.toggle("ahead", Number(el.dataset.exam) > exam);
    this.count.textContent = milestones.length ? `${reached.length} / ${milestones.length} reached` : "";
  }
}

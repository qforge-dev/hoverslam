// What the page says out loud, like a launch webcast: short callouts, the big end-of-attempt banner, and
// a card on the left whenever the checkpoint on screen is where something new was learned.

import type { Milestone, MilestoneKind } from "@hoverslam/data";
import { byId } from "../dom";

export type Tone = "" | "good" | "bad" | "warn";

export class Announcer {
  private readonly callouts = byId("callouts");
  private readonly banner = byId("banner");
  private readonly card = byId("milestone-card");
  private cardTimer: ReturnType<typeof setTimeout> | null = null;

  callout(text: string, tone: Tone = ""): void {
    const el = document.createElement("div");
    el.className = `callout ${tone}`;
    el.textContent = text;
    this.callouts.prepend(el);
    setTimeout(() => el.classList.add("fade"), 3500);
    setTimeout(() => el.remove(), 4500);
  }

  /** The big end-of-attempt banner, with an optional smaller line under it. */
  showBanner(text: string, tone: Tone, detail?: string): void {
    this.banner.textContent = text;
    if (detail) {
      const small = document.createElement("small");
      small.textContent = detail;
      this.banner.append(small);
    }
    this.banner.className = `show ${tone}`;
  }

  /** A new attempt: the screen is cleared of the last one's words. */
  clear(): void {
    this.banner.className = "";
    this.callouts.innerHTML = "";
  }

  /** Cards for milestones reached exactly at this checkpoint, one after the other. */
  milestones(fresh: readonly { milestone: Milestone; number: number }[], total: number, kinds: Readonly<Record<string, MilestoneKind>>): void {
    if (!fresh.length) return;
    let shown = 0;
    if (this.cardTimer) clearTimeout(this.cardTimer);
    const next = () => {
      const item = fresh[shown++];
      if (!item) {
        this.card.classList.remove("show");
        return;
      }
      const { milestone: m, number } = item;
      const kind = kinds[m.kind] ?? { label: "Milestone", color: "var(--warn)" };
      this.card.style.setProperty("--c", kind.color);
      this.card.innerHTML =
        `<div class="num">${number}</div><div class="kind">Milestone ${number} of ${total} · ${kind.label}</div>` +
        `<div class="title">${m.title}</div><div class="detail">${m.detail}</div>`;
      this.card.classList.add("show");
      this.cardTimer = setTimeout(next, 4200);
    };
    next();
  }
}

// The camera controls, always on screen under the camera buttons, for whichever camera is active; and
// short-lived notes (e.g. the flying speed) at its foot.

import { byId, isTyping, store } from "../dom";

export type CameraHelpKind = "drone" | "swarm" | "free";

const CONTROLS: Record<CameraHelpKind, [title: string, rows: [keys: string, what: string][], note: string]> = {
  drone: ["Drone camera", [["Drag", "orbit the booster"], ["Scroll", "zoom"], ["A D", "circle around"], ["W S", "closer / farther"], ["Q E", "lower / higher"]], "Left alone, it slowly circles."],
  swarm: ["Supercut camera", [["Drag", "move around the ship"], ["Scroll", "zoom in / out"], ["A D", "circle the ship"], ["W S", "closer / farther"], ["Q E", "lower / higher"], ["Double-click", "default shot"]], "Your shot is what gets recorded."],
  free: ["Free camera", [["W A S D", "fly"], ["Q E", "down / up"], ["Shift", "fly faster"], ["Drag", "look around"], ["Scroll", "flying speed"], ["F", "face the booster"]], ""],
};

const keyChips = (keys: string) => (keys.includes(" ") && keys.length < 9 ? keys.split(" ") : [keys]).map((k) => `<kbd>${k}</kbd>`).join("");

export class CameraHelp {
  private readonly card = byId("cam-help");
  private readonly title = byId("cam-help-title");
  private readonly list = byId("cam-help-list");
  private readonly fold = byId("cam-help-fold");
  private readonly hint = byId("cam-hint");
  private hintTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.setFolded(!!store.get("hoverslam.camHelpFolded"));
    const head = byId("cam-help-head");
    head.onclick = () => {
      this.toggle();
      head.blur();
    };
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyH" && !isTyping(e)) this.toggle();
    });
  }

  show(kind: CameraHelpKind): void {
    const [title, rows, note] = CONTROLS[kind];
    this.title.textContent = title;
    this.list.innerHTML =
      rows.map(([k, what]) => `<dt>${keyChips(k)}</dt><dd>${what}</dd>`).join("") +
      `<dt>${keyChips("1 2")}</dt><dd>Drone / Free</dd>` +
      (note ? `<div class="note">${note}</div>` : "");
  }

  /** A short note at the foot of the card. */
  note(text: string): void {
    this.hint.textContent = text;
    this.hint.classList.add("show");
    if (this.hintTimer) clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => this.hint.classList.remove("show"), 2500);
  }

  private toggle(): void {
    this.setFolded(!this.card.classList.contains("folded"));
  }

  private setFolded(folded: boolean): void {
    this.card.classList.toggle("folded", folded);
    this.fold.textContent = folded ? "Show" : "Hide";
    store.set("hoverslam.camHelpFolded", folded ? "1" : "");
  }
}

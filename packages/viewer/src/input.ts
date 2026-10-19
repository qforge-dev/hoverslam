// Which keys are held right now, for smooth camera motion.

import { isTyping } from "./dom";

export class Keyboard {
  private readonly held = new Set<string>();

  constructor() {
    window.addEventListener("keydown", (e) => {
      if (!isTyping(e)) this.held.add(e.code);
    });
    window.addEventListener("keyup", (e) => this.held.delete(e.code));
    window.addEventListener("blur", () => this.held.clear());
  }

  /** 1 while the key (a KeyboardEvent.code) is held, else 0. */
  axis(code: string): number {
    return this.held.has(code) ? 1 : 0;
  }

  /** +1 / -1 / 0 from a pair of keys. */
  pair(positive: string, negative: string): number {
    return this.axis(positive) - this.axis(negative);
  }

  shift(): boolean {
    return this.held.has("ShiftLeft") || this.held.has("ShiftRight");
  }
}

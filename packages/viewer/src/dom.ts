// Typed access to the page's elements: a missing or mistyped element fails loudly at start-up rather
// than as an undefined deep inside a frame.

type ElementType<T extends HTMLElement> = abstract new (...args: never[]) => T;

export function byId<T extends HTMLElement = HTMLElement>(id: string, type?: ElementType<T>): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`The page has no #${id}`);
  if (type && !(el instanceof type)) throw new Error(`#${id} is not a ${type.name}`);
  return el as T;
}

export function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T & Element>(selector)) as T[];
}

/** Whether a key press belongs to a form field rather than the viewer's shortcuts. */
export function isTyping(e: Event): boolean {
  const t = e.target;
  return t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement;
}

/** Local storage that never throws (private windows, blocked storage). */
export const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* unavailable: the setting just won't be remembered */
    }
  },
};

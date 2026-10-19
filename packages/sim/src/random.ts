// Randomness is injected into simulators, so a flight is truly random in the browser and exactly
// reproducible in a test.

export interface Random {
  /** Uniform in [0, 1). */
  uniform(): number;
  /** Standard normal. */
  gaussian(): number;
}

/** Box-Muller normals over a uniform source; the second value of each pair is kept for the next call. */
export class StandardRandom implements Random {
  private spare: number | null = null;

  constructor(private source: () => number = Math.random) {}

  /** Swap the uniform source and keep the cached normal, as reseeding Math.random would. */
  reseed(source: () => number): void {
    this.source = source;
  }

  uniform(): number {
    return this.source();
  }

  gaussian(): number {
    if (this.spare !== null) {
      const s = this.spare;
      this.spare = null;
      return s;
    }
    let u = 0;
    while (u === 0) u = this.source();
    const v = this.source();
    const r = Math.sqrt(-2 * Math.log(u));
    this.spare = r * Math.sin(2 * Math.PI * v);
    return r * Math.cos(2 * Math.PI * v);
  }
}

/** A small, fast, seedable uniform generator. */
export function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

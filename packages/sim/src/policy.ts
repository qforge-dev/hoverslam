// A trained pilot running in the browser: the observation normaliser, the actor (what to do) and the
// critic (how good this looks, and how likely a landing is), read from the flat float32 file the
// training exams write (rocket/exam.py policy_blob).

import { clamp } from "./math";

export interface TensorLayout {
  readonly name: string;
  readonly shape: readonly number[];
  readonly offset: number;
}

export interface PolicyOutput {
  /** The mean action, unclipped (the simulator clips it). */
  readonly action: number[];
  /** The critic's value estimate. */
  readonly value: number;
  /** The critic's estimate that this attempt lands, 0..1. */
  readonly confidence: number;
}

interface Tensor {
  readonly data: Float32Array;
  readonly shape: readonly number[];
}

export class Policy {
  private readonly tensors = new Map<string, Tensor>();

  constructor(
    private readonly blob: Float32Array,
    private readonly layout: readonly TensorLayout[],
  ) {
    for (const l of layout) {
      const n = l.shape.reduce((a, b) => a * b, 1);
      this.tensors.set(l.name, { data: blob.subarray(l.offset, l.offset + n), shape: l.shape });
    }
  }

  static fromBuffer(buffer: ArrayBuffer, layout: readonly TensorLayout[]): Policy {
    return new Policy(new Float32Array(buffer), layout);
  }

  /** Weights of the actor's part that flies: what the size of a "pilot" counts. */
  static pilotParameters(layout: readonly TensorLayout[]): number {
    return layout.filter((l) => l.name.startsWith("actor.")).reduce((a, l) => a + l.shape.reduce((x, y) => x * y, 1), 0);
  }

  /**
   * The same pilot with every input whose spread in training stayed under STILL given a spread of 1. An input a pilot
   * never saw change (Super Heavy's carriage, which the scripted tower held still) then reaches it at its own scale
   * instead of thousands of standard deviations out when something moves it (training/catch/tower.py steady).
   */
  steady(still = 1e-4): Policy {
    const blob = this.blob.slice();
    const variance = this.layout.find((l) => l.name === "norm_var");
    if (variance) {
      const n = variance.shape.reduce((a, b) => a * b, 1);
      for (let i = variance.offset; i < variance.offset + n; i++) if ((blob[i] ?? 0) < still) blob[i] = 1;
    }
    return new Policy(blob, this.layout);
  }

  /** Deterministic action plus the critic's value and landing confidence. */
  act(obs: ArrayLike<number>): PolicyOutput {
    const mean = this.tensor("norm_mean").data;
    const variance = this.tensor("norm_var").data;
    const x = new Float32Array(obs.length);
    for (let i = 0; i < obs.length; i++) x[i] = clamp(((obs[i] ?? 0) - (mean[i] ?? 0)) / Math.sqrt((variance[i] ?? 1) + 1e-8), -10, 10);
    const action = Array.from(this.mlp("actor", x));
    const critic = this.mlp("critic", x);
    const value = critic[0] ?? 0;
    const logit = critic[1] ?? 0;
    return { action, value, confidence: 1 / (1 + Math.exp(-logit)) };
  }

  private tensor(name: string): Tensor {
    const t = this.tensors.get(name);
    if (!t) throw new Error(`Policy file lacks ${name}`);
    return t;
  }

  /** Three dense layers, SiLU between them. */
  private mlp(net: string, input: Float32Array): Float32Array {
    let x = input;
    for (let i = 0; i < 3; i++) {
      const W = this.tensor(`${net}.${i}.w`);
      const b = this.tensor(`${net}.${i}.b`);
      const nIn = W.shape[0] ?? 0;
      const nOut = W.shape[1] ?? 0;
      const y = new Float32Array(nOut);
      for (let o = 0; o < nOut; o++) y[o] = b.data[o] ?? 0;
      for (let k = 0; k < nIn; k++) {
        const xk = x[k] ?? 0;
        if (xk === 0) continue;
        const row = k * nOut;
        for (let o = 0; o < nOut; o++) y[o] = (y[o] ?? 0) + xk * (W.data[row + o] ?? 0);
      }
      if (i < 2) for (let o = 0; o < nOut; o++) { const v = y[o] ?? 0; y[o] = v / (1 + Math.exp(-v)); }
      x = y;
    }
    return x;
  }
}

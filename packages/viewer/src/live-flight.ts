// Test mode's live flight: the trained network flies the mission's simulator in the browser, in real time
// (or at the playback speed), while the world controls change its parameters.

import { FLYING, type CoreFrame, type Policy, type PolicyOutput, type Simulator } from "@hoverslam/sim";

export class LiveFlight<F extends CoreFrame, S, P extends Record<string, number>> {
  policy: Policy | null = null;
  private state: S | null = null;
  private obs: readonly number[] = [];
  private acc = 0;
  private steps = 0;
  private out: PolicyOutput | null = null;
  private readonly confidence: number[] = [];

  /** params: the live parameters, changed in place by the world controls. */
  constructor(
    private readonly simulator: Simulator<S, F, P>,
    public params: P,
  ) {}

  get active(): boolean {
    return this.state !== null;
  }

  /** The landing confidence so far, sampled every other step like the recordings. */
  get confidenceSeries(): readonly number[] {
    return this.confidence;
  }

  /** A new attempt with the current parameters. */
  launch(): void {
    this.state = this.simulator.reset(this.params);
    this.obs = this.simulator.firstObservation(this.state);
    this.acc = 0;
    this.steps = 0;
    this.confidence.length = 0;
    this.out = null;
  }

  stop(): void {
    this.state = null;
  }

  /** Advance by dt seconds of real time and return the frame to draw. */
  frame(dt: number, playing: boolean, speed: number): F | null {
    const state = this.state;
    if (!state) return null;
    const sim = this.simulator;
    if (playing && sim.outcome(state) === FLYING && this.policy) {
      this.acc += dt * speed;
      while (this.acc >= sim.controlDt && sim.outcome(state) === FLYING) {
        this.acc -= sim.controlDt;
        this.out = this.policy.act(this.obs);
        this.obs = sim.step(state, this.out.action, this.params);
        this.steps++;
        if (this.steps % 2 === 0) this.confidence.push(this.out.confidence);
      }
    }
    return sim.frameOf(state, this.params, this.out?.action ?? null, this.out?.value ?? 0, this.out?.confidence ?? 0.5);
  }
}

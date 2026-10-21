// The world's parameters: a table of specs (generated from the Python parameter table, params.json) and
// typed value sets built from it.

export interface ParamSpec {
  readonly name: string;
  /** Section it belongs to in the world controls, e.g. "wind" or "sea". */
  readonly group: string;
  readonly unit: string;
  readonly nominal: number;
  /** The value at curriculum level 0. */
  readonly easy: number;
  /** The training range at full difficulty. */
  readonly lo: number;
  readonly hi: number;
  readonly help: string;
  /** The values training met: from `easy` to the far edge of the training range (absent in older tables). */
  readonly train?: readonly number[]; // [lo, hi]
}

/** One value per parameter name. */
export type Params<Name extends string = string> = Record<Name, number>;

/** A validated parameter table for a mission whose simulator needs exactly the names in `names`. */
export class ParamTable<Name extends string> {
  readonly specs: readonly ParamSpec[];
  private readonly byName: ReadonlyMap<string, ParamSpec>;

  constructor(specs: readonly ParamSpec[], names: readonly Name[]) {
    this.specs = specs;
    this.byName = new Map(specs.map((s) => [s.name, s]));
    const missing = names.filter((n) => !this.byName.has(n));
    if (missing.length) throw new Error(`Parameter table lacks ${missing.join(", ")}`);
  }

  spec(name: string): ParamSpec | undefined {
    return this.byName.get(name);
  }

  /** Nominal values, overridden by a scenario's values where it sets them. */
  values(overrides: Readonly<Record<string, number>> = {}): Params<Name> {
    return Object.fromEntries(this.specs.map((s) => [s.name, overrides[s.name] ?? s.nominal])) as Params<Name>;
  }
}

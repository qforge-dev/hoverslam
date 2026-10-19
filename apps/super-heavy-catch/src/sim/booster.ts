// Super Heavy Block 1 as it comes home: the hot-stage ring already jettisoned, 33 Raptor 2 engines in three rings
// of which only the inner 13 can light again, four grid fins, two catch pins, and the landing propellant lying in
// the bottoms of the LOX and methane tanks. Every figure is in RESEARCH.md under the section named beside it;
// "estimated" there says why where nothing was published.

import { GridFins, rad, type Vec2, type Vec3 } from "@hoverslam/sim";

export const G0 = 9.80665;

// ------------------------------------------------------------------ the body (RESEARCH.md §1)

/** Height after the hot-stage ring is jettisoned (71 m with it, 69 m without). */
export const LENGTH = 69.0;
export const RADIUS = 4.5;

// ------------------------------------------------------------------ the engines (RESEARCH.md §3)

export interface EngineRing {
  readonly name: "centre" | "inner" | "outer";
  readonly count: number;
  /** Distance of the engines from the axis, m (estimated from how the nozzles pack). */
  readonly radius: number;
  /** Azimuth of the ring's first engine, rad. */
  readonly phase: number;
  /** Whether its engines swivel (thrust vector control). */
  readonly gimballed: boolean;
  /** Whether its engines can start in flight: Block 1's outer 20 are spun up by the launch mount and cannot. */
  readonly relight: boolean;
}

export const RINGS: readonly EngineRing[] = [
  { name: "centre", count: 3, radius: 0.95, phase: Math.PI / 2, gimballed: true, relight: true },
  { name: "inner", count: 10, radius: 2.45, phase: 0, gimballed: true, relight: true },
  { name: "outer", count: 20, radius: 4.16, phase: Math.PI / 20, gimballed: false, relight: false },
];

export interface Engine {
  readonly ring: number;
  /** Where it pushes from, body frame, from the centre of the base. */
  readonly position: Vec2;
  /** Unit vector around the body at the engine: the way a roll gimbal tilts it. */
  readonly tangent: Vec2;
  readonly gimballed: boolean;
}

export const ENGINES: readonly Engine[] = RINGS.flatMap((ring, r) =>
  Array.from({ length: ring.count }, (_, i): Engine => {
    const a = ring.phase + (2 * Math.PI * i) / ring.count;
    return { ring: r, position: [ring.radius * Math.cos(a), ring.radius * Math.sin(a)], tangent: [-Math.sin(a), Math.cos(a)], gimballed: ring.gimballed };
  }),
);

/** Raptor 2 sea-level nozzle exit, 1.3 m across. */
export const ENGINE_EXIT_AREA = Math.PI * 0.65 ** 2;
export const ENGINE_MASS = 1630;
/** Height of an engine's centre of mass above the base: about half its 3.1 m length. */
export const ENGINE_HEIGHT = 1.6;
export const SEA_LEVEL_PRESSURE = 101325;

// ------------------------------------------------------------------ grid fins and catch pins (RESEARCH.md §5)

export const FIN_COUNT = 4;
export const FIN_MASS = 3000;
/** Fins about 4.9 m along the body and 2.4 m out from it, their centres 3 m below the top of the landing stack. */
export const FIN_HEIGHT = LENGTH - 3.0;
export const FIN_SPAN = 2.4;

export const FINS = new GridFins({
  azimuths: [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2],
  height: FIN_HEIGHT,
  radius: RADIUS + FIN_SPAN / 2,
  area: 4.9 * FIN_SPAN,
  maxDeflection: rad(20),
  stallFalloff: rad(4),
  dragArea: 2.5,
  inducedDrag: 1.0,
});

/** Two catch pins on opposite sides under the fins on the body x axis, about 10 m apart tip to tip. */
export const PIN_AZIMUTHS: readonly number[] = [0, Math.PI];
export const PIN_HEIGHT = FIN_HEIGHT - 3.5;
export const PIN_REACH = 5.0;

// ------------------------------------------------------------------ propellant (RESEARCH.md §2)

/** Oxidiser to fuel by mass. */
export const MIXTURE_RATIO = 3.6;
/** Normal-boiling-point densities, kg/m³; Starbase loads them subcooled, a few per cent denser. */
export const LOX_DENSITY = 1141;
export const CH4_DENSITY = 422.6;
/** Tank bottoms above the base: the LOX aft dome above the engine bay, the common dome above the LOX tank. */
export const LOX_FLOOR = 6.0;
export const CH4_FLOOR = 40.0;
/** Inner radius of the 3.97 mm steel wall. */
export const TANK_RADIUS = RADIUS - 0.004;
/** First lateral slosh root of a cylindrical tank: J₁'(ξ) = 0. */
export const SLOSH_ROOT = 1.8412;

// ------------------------------------------------------------------ mass properties

/** The landing propellant as two puddles: LOX in the aft tank, methane on the common dome. */
export interface Puddle {
  readonly mass: number;
  /** Bottom of the tank and depth of the liquid, m. */
  readonly floor: number;
  readonly depth: number;
}

export function puddles(propellant: number): [Puddle, Puddle] {
  const lox = (propellant * MIXTURE_RATIO) / (1 + MIXTURE_RATIO);
  const ch4 = propellant - lox;
  const area = Math.PI * TANK_RADIUS ** 2;
  return [
    { mass: lox, floor: LOX_FLOOR, depth: lox / (LOX_DENSITY * area) },
    { mass: ch4, floor: CH4_FLOOR, depth: ch4 / (CH4_DENSITY * area) },
  ];
}

/**
 * The first slosh mode of a flat-bottomed cylinder as a spring-mass (Abramson, NASA SP-106; Dodge, SwRI 2000):
 * the share of the liquid that sloshes, its natural frequency per unit of settling acceleration, and the height
 * the sloshing mass acts at. A shallow puddle sloshes almost as a whole, slowly; a deep column mostly sits still.
 */
export function sloshMode(p: Puddle, settling: number): { share: number; omega: number; height: number } {
  const R = TANK_RADIUS;
  const x = SLOSH_ROOT * Math.max(p.depth, 1e-3) / R;
  const share = (2 * Math.tanh(x)) / (SLOSH_ROOT * (SLOSH_ROOT ** 2 - 1) * (Math.max(p.depth, 1e-3) / R));
  const omega = Math.sqrt(((settling * SLOSH_ROOT) / R) * Math.tanh(x));
  const height = p.floor + p.depth - ((2 * R) / SLOSH_ROOT) * Math.tanh(x / 2);
  return { share, omega, height };
}

/** The dry stage in three parts: the engines at the base, the fins at the top, and the steel tube between. */
export function dryParts(dryMass: number): { engines: number; fins: number; tube: number } {
  const engines = ENGINES.length * ENGINE_MASS;
  const fins = FIN_COUNT * FIN_MASS;
  return { engines, fins, tube: dryMass - engines - fins };
}

/** Height of the dry stage's centre of mass above the base. */
export function dryComHeight(dryMass: number): number {
  const { engines, fins, tube } = dryParts(dryMass);
  return (engines * ENGINE_HEIGHT + fins * FIN_HEIGHT + tube * (LENGTH / 2)) / dryMass;
}

/** Height of the whole stage's centre of mass above the base, the puddles at their centres. */
export function comHeight(dryMass: number, propellant: number): number {
  const [lox, ch4] = puddles(propellant);
  return (dryMass * dryComHeight(dryMass) + lox.mass * (lox.floor + lox.depth / 2) + ch4.mass * (ch4.floor + ch4.depth / 2)) / (dryMass + propellant);
}

/**
 * Principal moments of inertia about the centre of mass (pitch, yaw, roll). The tube is a thin shell, the engines
 * and fins are point masses at their radii, the puddles are point masses in pitch and yaw; in roll the liquid barely
 * turns with the tank, so it adds nothing.
 */
export function inertia(dryMass: number, propellant: number): Vec3 {
  const { engines, fins, tube } = dryParts(dryMass);
  const h = comHeight(dryMass, propellant);
  const [lox, ch4] = puddles(propellant);
  const engineRadius2 = ENGINES.reduce((s, e) => s + e.position[0] ** 2 + e.position[1] ** 2, 0) / ENGINES.length;
  const finRadius = RADIUS + FIN_SPAN / 2;
  const iLat =
    tube * (RADIUS ** 2 / 2 + LENGTH ** 2 / 12 + (LENGTH / 2 - h) ** 2) +
    engines * (engineRadius2 / 2 + (ENGINE_HEIGHT - h) ** 2) +
    fins * (finRadius ** 2 / 2 + (FIN_HEIGHT - h) ** 2) +
    lox.mass * (lox.floor + lox.depth / 2 - h) ** 2 +
    ch4.mass * (ch4.floor + ch4.depth / 2 - h) ** 2;
  const iAx = tube * RADIUS ** 2 + engines * engineRadius2 + fins * finRadius ** 2;
  return [iLat, iLat, iAx];
}

// ------------------------------------------------------------------ one engine

/**
 * Thrust of one Raptor at a throttle setting and ambient pressure: the vacuum thrust less the air pushing on the
 * nozzle exit, so `seaLevelThrust` at sea level and full throttle, more in thin air, relatively less throttled down.
 */
export function engineThrust(throttle: number, ambient: number, seaLevelThrust: number): number {
  const vacuum = seaLevelThrust + SEA_LEVEL_PRESSURE * ENGINE_EXIT_AREA;
  return Math.max(throttle * vacuum - ambient * ENGINE_EXIT_AREA, 0);
}

/** Propellant flow of one engine, kg/s: set by the throttle alone; isp is the sea-level figure at full thrust. */
export const engineFlow = (throttle: number, seaLevelThrust: number, isp: number): number => (throttle * seaLevelThrust) / (isp * G0);

// What counts as progress for a booster learning to land on a droneship, found from the exam statistics.

import type { ExamRecord, MilestoneBook, MilestoneKind, MilestoneRule, ScenarioStats } from "@hoverslam/data";

export const MILESTONE_KINDS: Readonly<Record<string, MilestoneKind>> = {
  control: { label: "Control", color: "#c3a6dd" },
  aim: { label: "Aim", color: "#8fb8d8" },
  landing: { label: "Landing", color: "#b5d7b4" },
  weather: { label: "Weather", color: "#7fc8c0" },
  finesse: { label: "Finesse", color: "#e9d29a" },
  curriculum: { label: "Curriculum", color: "#a3aca4" },
};

/** Share of attempts that got to the deck at all, landed or not. */
const reachesDeck = (s: ScenarioStats) => (s.rate_landed ?? 0) + (s.rate_crashed ?? 0) + (s.rate_tipped ?? 0);

export const droneshipMilestones: MilestoneBook = (ctx) => {
  const rules: MilestoneRule[] = [];
  const rule = (kind: string, key: string, title: string, detail: string, reached: (e: ExamRecord) => boolean) => rules.push({ kind, key, title, detail, reached });
  const calm = (e: ExamRecord) => ctx.stats(e, "calm");
  const rate = (e: ExamRecord, key: string) => ctx.stats(e, key).landing_rate ?? 0;

  // Control: from tumbling and splashing to a booster that flies.
  rule("control", "engine", "Discovers the engine", "Lights the engine on purpose in calm conditions", (e) => (calm(e).ignitions ?? 0) >= 0.9);
  rule("control", "upright", "Stays upright", "Nine of ten calm attempts end without losing control", (e) => (calm(e).rate_lost ?? 1) < 0.1 && (calm(e).rate_splashed ?? 1) < 0.5);
  rule("control", "oneburn", "One burn, no relights", "Lights the engine once and keeps it lit to the end", (e) => Math.abs((calm(e).ignitions ?? 0) - 1) < 0.08 && (calm(e).rate_lost ?? 1) < 0.2);
  rule("control", "notimeout", "Commits to the descent", "Stops hovering until the clock runs out", (e) => (calm(e).ignitions ?? 0) >= 0.9 && (calm(e).rate_timeout ?? 1) === 0 && (calm(e).rate_lost ?? 1) < 0.2);
  // Aim: getting to the droneship at all, then to its centre.
  rule("aim", "firsthit", "Hits the droneship", "An attempt reaches the deck for the first time, landed or not", (e) => reachesDeck(calm(e)) > 0);
  rule("aim", "deck", "Finds the droneship", "Most calm attempts reach the deck", (e) => (calm(e).rate_splashed ?? 1) < 0.25 && (calm(e).rate_lost ?? 1) < 0.25);
  rule("aim", "aim20", "Aims within 20 m", "Half of calm attempts reach the deck, within 20 m of the target on average", (e) => reachesDeck(calm(e)) >= 0.5 && (calm(e).miss_distance ?? 1e9) < 20);
  rule("aim", "aim10", "Aims within 10 m", "Most calm attempts reach the deck, within 10 m of the target on average", (e) => reachesDeck(calm(e)) >= 0.6 && (calm(e).miss_distance ?? 1e9) < 10);
  rule("aim", "bullseye", "Bullseye", "Calm attempts end within 4 m of the centre of the deck", (e) => reachesDeck(calm(e)) >= 0.7 && (calm(e).miss_distance ?? 1e9) < 4);
  // Landing: the first one, then reliability.
  rule("landing", "first", "First landing", "A landing in any exam scenario", (e) => Object.values(e.stats).some((s) => (s.landing_rate ?? 0) > 0));
  rule("landing", "calm10", "Lands one in ten", "10% of calm attempts land", (e) => rate(e, "calm") >= 0.1);
  rule("landing", "calm25", "Lands one in four", "25% of calm attempts land", (e) => rate(e, "calm") >= 0.25);
  rule("landing", "calm50", "Lands half the time", "50% of calm attempts land", (e) => rate(e, "calm") >= 0.5);
  rule("landing", "calm75", "Lands three in four", "75% of calm attempts land", (e) => rate(e, "calm") >= 0.75);
  rule("landing", "calm90", "Reliable in calm weather", "90% of calm attempts land", (e) => rate(e, "calm") >= 0.9);
  rule("landing", "nocrash", "Stops crashing", "Fewer than one calm attempt in ten hits the deck too hard", (e) => rate(e, "calm") >= 0.3 && (calm(e).rate_crashed ?? 1) < 0.1);
  rule("landing", "notip", "Stops tipping over", "Almost no calm landing topples after touchdown", (e) => rate(e, "calm") >= 0.3 && (calm(e).rate_tipped ?? 1) < 0.05);
  rule("landing", "three", "Lands in three conditions", "Landings in three different trained scenarios", (e) => ctx.landedIn(e) >= 3);
  rule("landing", "every", "Lands in every condition", "At least one landing in every trained scenario", (e) => ctx.landedIn(e) === ctx.trained.length);
  // Weather and trouble: the first landing in each harder scenario, then mastering it.
  const firsts: [string, string][] = [
    ["breezy", "First landing in a breeze"], ["shear", "First landing through wind shear"], ["rough_sea", "First landing on a rough sea"],
    ["storm", "First landing in a storm"], ["microburst", "Survives a microburst"], ["low_fuel", "Lands on fumes"],
    ["hot_approach", "Saves a hot approach"], ["degraded", "Lands half-blind"],
  ];
  for (const [key, title] of firsts) {
    if (ctx.has(key)) rule("weather", `first_${key}`, title, `A landing in the ${ctx.title(key).toLowerCase()} exam`, (e) => ctx.lands(e, key));
  }
  rule("weather", "waves", "Times the waves", "80% landings on a rough sea", (e) => rate(e, "rough_sea") >= 0.8);
  rule("weather", "storm", "Masters the storm", "Half of the storm attempts land", (e) => rate(e, "storm") >= 0.5);
  rule("weather", "burst", "Rides out microbursts", "Half of the microburst attempts land", (e) => rate(e, "microburst") >= 0.5);
  rule("weather", "blind", "Flies half-blind", "Half of the degraded-sensor attempts land", (e) => rate(e, "degraded") >= 0.5);
  rule("weather", "all", "Masters every condition", "90% landings averaged over all trained scenarios", (e) => ctx.trainedLandingRate(e) >= 0.9);
  if (ctx.has("mars")) rule("weather", "mars", "Lands on Mars", "A landing on Mars, which it never trained for", (e) => ctx.lands(e, "mars"));
  // Finesse: flying it like the real thing.
  rule("finesse", "later", "Burns later", "Lights the landing burn below 2 km and still lands", (e) => rate(e, "calm") >= 0.2 && (calm(e).burn_altitude ?? 1e9) < 2000);
  rule("finesse", "hoverslam", "Learns the hoverslam", "Lights the landing burn below 1.2 km and still lands", (e) => rate(e, "calm") >= 0.5 && (calm(e).burn_altitude ?? 1e9) < 1200);
  rule("finesse", "gentle", "Gentle touchdowns", "Average touchdown below 5 m/s", (e) => rate(e, "calm") >= 0.3 && (calm(e).touchdown_speed ?? 99) < 5);
  rule("finesse", "soft", "Soft touch", "Average touchdown below 3 m/s", (e) => rate(e, "calm") >= 0.5 && (calm(e).touchdown_speed ?? 99) < 3);
  rule("finesse", "fuel", "Saves fuel", "Lands with more than a third of the propellant left", (e) => rate(e, "calm") >= 0.3 && (calm(e).fuel_left ?? 0) > 0.33);
  // Curriculum: how hard the world it trains in has become.
  for (const level of [0.25, 0.5, 0.75, 1]) {
    rule(
      "curriculum",
      `level${level}`,
      level < 1 ? `Curriculum at ${level * 100}%` : "Full difficulty",
      level < 1 ? `Earned harder training weather: ${level * 100}% of the full range` : "Trains in the full range of weather and faults",
      (e) => (e.difficulty ?? 0) >= level,
    );
  }
  return rules;
};

// What counts as progress for a booster learning to be caught by the tower, found from the exam statistics.

import type { ExamRecord, MilestoneBook, MilestoneKind, MilestoneRule } from "@hoverslam/data";

export const MILESTONE_KINDS: Readonly<Record<string, MilestoneKind>> = {
  control: { label: "Control", color: "#c3a6dd" },
  aim: { label: "Aim", color: "#8fb8d8" },
  catch: { label: "Catch", color: "#b5d7b4" },
  weather: { label: "Weather", color: "#7fc8c0" },
  finesse: { label: "Finesse", color: "#e9d29a" },
  curriculum: { label: "Curriculum", color: "#a3aca4" },
};

export const catchMilestones: MilestoneBook = (ctx) => {
  const rules: MilestoneRule[] = [];
  const rule = (kind: string, key: string, title: string, detail: string, reached: (e: ExamRecord) => boolean) => rules.push({ kind, key, title, detail, reached });
  const calm = (e: ExamRecord) => ctx.stats(e, "calm");
  const rate = (e: ExamRecord, key: string) => ctx.rate(e, key);
  const reachesArms = (e: ExamRecord) => (calm(e).rate_caught ?? 0) + (calm(e).rate_slid ?? 0) + (calm(e).rate_crushed ?? 0);

  rule("control", "engines", "Lights the landing burn", "Starts its engines on purpose in calm conditions", (e) => (calm(e).starts ?? 0) >= 0.9);
  rule("control", "upright", "Stays upright", "Nine of ten calm attempts end without losing control", (e) => (calm(e).rate_lost ?? 1) < 0.1);
  rule("control", "commits", "Commits to the approach", "Stops hovering until the clock runs out", (e) => (calm(e).rate_timeout ?? 1) < 0.05 && (calm(e).starts ?? 0) >= 0.9);
  rule("aim", "home", "Comes home", "Most calm attempts reach the tower instead of crashing on the ground", (e) => (calm(e).rate_ground ?? 1) < 0.25);
  rule("aim", "clear", "Misses the tower", "Fewer than one calm attempt in ten strikes the tower or its arms", (e) => (calm(e).rate_struck ?? 1) < 0.1 && (calm(e).rate_ground ?? 1) < 0.25);
  rule("aim", "rails", "Finds the rails", "A calm attempt brings its pins down on the arms", (e) => reachesArms(e) > 0);
  rule("aim", "rails50", "Lands on the arms", "Half of calm attempts bring their pins down on the arms", (e) => reachesArms(e) >= 0.5);
  rule("catch", "first", "First catch", "A catch in any exam scenario", (e) => Object.keys(e.stats).some((k) => rate(e, k) > 0));
  rule("catch", "calm10", "Catches one in ten", "10% of calm attempts are caught", (e) => rate(e, "calm") >= 0.1);
  rule("catch", "calm50", "Catches half", "50% of calm attempts are caught", (e) => rate(e, "calm") >= 0.5);
  rule("catch", "calm90", "Reliable in calm weather", "90% of calm attempts are caught", (e) => rate(e, "calm") >= 0.9);
  rule("catch", "every", "Caught in every condition", "At least one catch in every trained scenario", (e) => ctx.landedIn(e) === ctx.trained.length);
  const firsts: [string, string][] = [
    ["sea_breeze", "First catch in a sea breeze"], ["gusty", "First catch in gusts"], ["engine_out", "Caught with an engine out"],
    ["low_propellant", "Caught on fumes"], ["late_divert", "Saves a late divert"], ["roll_error", "Rolls round and is caught"],
    ["degraded", "Caught half-blind"], ["abort", "Sets down at the abort site when the catch is called off"], ["slow_arms", "Waits for slow arms"],
  ];
  for (const [key, title] of firsts) {
    if (ctx.has(key)) rule("weather", `first_${key}`, title, `A success in the ${ctx.title(key).toLowerCase()} exam`, (e) => ctx.lands(e, key));
  }
  rule("weather", "all", "Masters every condition", "90% success averaged over all trained scenarios", (e) => ctx.trainedLandingRate(e) >= 0.9);
  rule("finesse", "centred", "Dead centre", "Calm catches within 15 cm of the middle of the arms", (e) => rate(e, "calm") >= 0.3 && (calm(e).miss_across ?? 9) < 0.15);
  rule("finesse", "gentle", "Gentle on the rails", "Calm catches settle on the rails below 0.7 m/s", (e) => rate(e, "calm") >= 0.3 && (calm(e).contact_sink ?? 9) < 0.7);
  rule("finesse", "fuel", "Saves propellant", "Calm catches with more than a third of the propellant left", (e) => rate(e, "calm") >= 0.3 && (calm(e).propellant_left ?? 0) > 0.33);
  for (const level of [0.25, 0.5, 0.75, 1]) {
    rule(
      "curriculum",
      `level${level}`,
      level < 1 ? `Curriculum at ${level * 100}%` : "Full difficulty",
      level < 1 ? `Earned harder training conditions: ${level * 100}% of the full range` : "Trains from the full range of heights, distances, weather and faults",
      (e) => (e.difficulty ?? 0) >= level,
    );
  }
  return rules;
};

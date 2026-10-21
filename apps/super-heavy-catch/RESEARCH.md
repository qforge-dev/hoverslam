# Super Heavy and Mechazilla: research

The real figures behind the catch simulator (Phase 0 of [the plan](../../docs/plans/super-heavy-catch.md)),
gathered 20 Oct 2026. Every constant and parameter in `src/sim/` names the section here it comes from; the
[constants index](#constants-index) at the end lists them all.

**How to read the markers:**
- No marker: the figure is published, by SpaceX directly or through a reliable secondary source.
- **[conflict]**: sources disagree. The value used and the reason are given.
- **[estimated]**: nothing was published. The figure is derived (method given), measured from OpenStreetMap
  geometry, or judged, and the reason is given.

**About the sources:**
- spacex.com pages only render with JavaScript and could not be read. SpaceX statements are quoted through
  outlets that reproduced them.
- NASASpaceflight (NSF) articles returned HTTP 403, so NSF facts come from search excerpts.
- No FAA PDF was downloaded. The FAA 2022 PEA, the 2025 tiered EA and FAA OE/AAA cases 619974437 (Pad 1) and
  619969843 (Pad 2) are the best next sources for heights and the site plan.

## Which booster: Block 1

The user asked for the latest booster if all the needed data could be found, and Block 1 otherwise. We model
**Block 1** (B12, B14, B15 at Pad 1), because for the latest booster (Block 3 / V3, flying since Flight 12) the
data is not there:
- **No V3 booster has been caught.** Flights 12–14 (May–Sep 2026) launched from Pad 2 with V3 boosters; B19 and
  B20 were lost and B21 splashed down in the Gulf
  ([Wikipedia flight tests](https://en.wikipedia.org/wiki/SpaceX_Starship_flight_tests),
  [Flight 14](https://en.wikipedia.org/wiki/Starship_flight_test_14)). Nothing exists to check a V3 catch against.
- **V3 dry mass is unpublished.** Raptor 3 saves about 1 t per engine and the hot-stage ring is gone, but the
  vehicle is longer ([Teslarati](https://www.teslarati.com/spacex-unveils-sweeping-starship-v3-upgrades-ahead-may-19-launch/)).
- **V3 grid fin size and rotation range are unpublished.** We only know they are "50% larger"
  ([SpaceX on X](https://x.com/SpaceX/status/1955715300256616451)).
- **The V3 catch points conflict.** NSF says the two opposite fins carry the catch points; Basenor says every fin
  does ([NSF](https://www.nasaspaceflight.com/2026/05/super-heavy-block-3-booster-future/),
  [Basenor](https://www.basenor.com/blogs/news/spacex-v3-super-heavy-lost-a-grid-fin-heres-why)).
- **The V3 tower is different.** It is caught at Pad 2, whose arms are about 10 m shorter, with redesigned rails
  and electromechanical actuators, and has no catch yet (§8).
- **Raptor 3 thrust conflicts:** 250 tf as flown versus 280 tf at its reveal (§3).

Block 1, in contrast, has three real catches with timelines, engine counts, photos and video.

The simulator keeps fin count, fin azimuths and engine ring data as data (`booster.ts`), so a V3 variant can be
added later. **A V3 variant would be a separate pilot with its own interface.**

## 1. The booster's body

| Figure | Value | Source |
|---|---|---|
| Diameter | 9 m | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) |
| Height, Block 1/2 | 71 m with the vented hot-stage interstage, 69 m without it | same |
| Height on return | 69 m: the hot-stage ring was jettisoned after boostback from Flight 5 on, at about T+3:42 | [Everyday Astronaut F5](https://everydayastronaut.com/starship-super-heavy-flight-5), [Wikipedia F5](https://en.wikipedia.org/wiki/Starship_flight_test_5) |
| Material | Stainless steel: 9 m rings, each 1.83 m tall with a 3.97 mm wall and about 1.6 t; about 33 rings plus 4 shorter aft rings | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) |
| Chines | Aerodynamic fairings along the body on Block 1/2 | [Space Bucket](https://thespacebucket.com/a-closer-look-at-the-catch-of-super-heavy/) |

**How the simulator uses these:**
- `LENGTH` = 69 m and `RADIUS` = 4.5 m.
- `TANK_RADIUS` is the radius less the 3.97 mm wall.
- The air sees a 9 m disc (63.6 m²) end on and a 69 m × 9 m side.
- **Side load: the slender-body model** (Allen & Perkins, NACA TR 1048, 1951; Jorgensen, NASA TR R-474, 1977),
  the same as Falcon 9's: C_N = (A_base/A_ref)·sin 2α·cos(α/2) + η·Cdc·(A_plan/A_ref)·sin²α. Potential-flow lift
  acts at the leading end (the engine end, falling engine first, which makes the bare body unstable; the grid
  fins hold it), crossflow drag along the length, summed over 8 slices so turning is damped by the same physics.
  The earlier model, side drag linear in the sideways airspeed over the whole side area, pushed 2–5× too hard at
  small angles.
- **[estimated] Crossflow factor η:** 0.64, read from Jorgensen's curve of η against length/diameter at Super
  Heavy's 7.7 (Falcon 9 uses 0.68 at 13).
- **[estimated] Crossflow drag:** a cylinder's 1.2, rising half again from crossflow Mach 0.4 to 1 (Jorgensen,
  fig. 3).
- **Chines:** not modelled separately.

## 2. Masses and propellant

| Figure | Value | Source |
|---|---|---|
| Dry mass, Block 1/2 | 275 t | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) infobox. **[conflict]** Musk's 2021 target was under 200 t ([Everyday Astronaut](https://everydayastronaut.com/starbase-tour-and-interview-with-elon-musk/)); Ad Astra says about 200 t |
| Hot-stage ring | about 9 t, jettisoned before landing | [Ad Astra](https://www.adastraspace.com/p/spacex-super-heavy-catch), [Xataka](https://www.xatakaon.com/space/spacex-has-realized-that-starship-is-too-heavy-to-land-its-going-to-try-something-new-in-a-few-days) **[estimated by those sources]** |
| Propellant, Block 1/2 | 3,400 t | Wikipedia: Super Heavy. **[conflict]** Wikipedia: Starship gives 3,250 t |
| Mixture ratio | O/F about 3.6 (Block 3: 2,860 t LOX to 790 t CH₄) | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) |
| Tank layout | LOX tank aft and CH₄ tank forward, sharing a common dome; a CH₄ downcomer runs through the LOX tank | same |
| Landing feed | The landing burn draws from header tanks; a wall-mounted LOX "landing tank" feeds the inner engines | same, [Ringwatchers](https://ringwatchers.com/article/prop-dist-29v33) |
| Landing propellant | **Not published.** A third party estimates 7–10% of the load for the whole return (boostback and landing) | [orbiter-forum](https://orbiter-forum.com/goto/post?id=580512) |

### What the simulator uses

**Dry mass at landing: 266 t.** This is 275 t less the 9 t ring (**[estimated]**, because the infobox figure
may include the ring). It is randomised over 245–285 t, which covers the conflict.

**The dry stage in three parts:**
- 33 engines at 1,630 kg each, 53.8 t in all, centred 1.6 m above the base (half the 3.1 m engine length, §3).
- 4 fins at 3 t each (§5).
- The steel tube (the rest), spread evenly over the 69 m.

The parts put the dry centre of mass about 29 m up. **[estimated]** No centre of mass has been published; this
is the simplest mass layout that respects the engine and fin masses.

**Landing propellant: 60 t at the start, trained over 50–75 t (the full range 50–110 t for sweeps).**
**[estimated]** from the landing burn's Δv:
- The burn starts at about 280 m/s and ends at a hover after 24–28 s (§4), so it needs about
  280 + g × 26 ≈ 535 m/s.
- At 327 s Isp and 266 t dry, that is about 50 t.
- Flying a crude 13-then-3 burn in the simulator from 1 km at 285 m/s uses about 29 t to slow to 40 m/s and
  then about 1.2 t/s hovering on three engines.
- **Measured on Flight 5's webcast** (the booster's speed and altitude overlay, read second by second,
  2026-10-21): the burn lit at T+6:30 about 1 km up at about 1,250 km/h, braked at about 5 g on 13 engines to
  417 km/h by T+6:35, came down on three engines alongside the tower (38 km/h at T+6:49, 10 km/h at 6:52), held
  1–2 km/h for about 4 s beside the arms and was held by T+6:58: about 27 s of burn.
- It was 75 t until 2026-10-21. With 25 t to spare (about 20 s on three engines), trained pilots lit their
  engines about 3 km up and burnt about 45 s, slow and safe, nothing like the real burn. A scripted pilot in the
  simulator (true state, calm air) braking at 5 g to 20 m/s at 100 m above the rails, then sinking slower and
  slower onto them, catches from 6–8 km at 300–380 m/s on 50 t with about 10 t left (a 16 s burn), so 50 t is
  the floor of the trained range.

**Tank floors [estimated]:**
- The LOX aft dome is 6 m above the base (above the engine bay).
- The common dome is 40 m above the base.
- Method: about 2,660 t of LOX at 1,141 kg/m³ fills about 37 m of a 9 m tank, less the domes' volume. Tank
  lengths are not published.

**Densities:**
- LOX 1,141 kg/m³ and CH₄ 422.6 kg/m³, at normal boiling point.
- Starbase loads subcooled propellant a few per cent denser, which makes no difference to centimetre-scale
  puddle depths.

**Where the landing propellant sits:** we put it as two puddles, LOX on the aft dome and CH₄ on the common dome.
- **[estimated]** The real Block 1 keeps some in header and landing tanks of unpublished size.
- The main tanks are the larger, more sloshing case, so this errs towards harder control.
- `slosh_damping` is randomised widely.

**Slosh** follows the first lateral mode of a flat-bottomed cylinder as a spring-mass. Sources: Abramson (ed.),
*The Dynamic Behavior of Liquids in Moving Containers*, NASA SP-106, 1966; Dodge, *The New "Dynamic Behavior of
Liquids in Moving Containers"*, Southwest Research Institute, 2000. With ξ = 1.8412 (the first root of J₁′):
- Sloshing share: m₁/m = 2 tanh(ξh/R) / (ξ(ξ²−1)·h/R).
- Frequency: ω² = (a ξ / R) tanh(ξh/R).
- Height it acts at: h − (2R/ξ) tanh(ξh/2R) above the floor.

A shallow puddle sloshes almost whole (83.7% in the limit), slowly. The tests check both limits.

**Slosh damping: 0.05 [estimated].** Baffled tanks typically give 1–5%. Super Heavy's baffles are unpublished.

## 3. Engines

| Figure | Value | Source |
|---|---|---|
| Count and rings | 33 Raptors: 3 centre and 10 middle, gimballed with electric actuators; 20 outer, fixed | [Everyday Astronaut](https://everydayastronaut.com/starship-super-heavy-flight-5), [Wikipedia](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) |
| Outer ring cannot relight | The outer 20 are spun up through the launch mount by ground equipment and cannot restart in flight; the inner 13 do the boostback and landing burns | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy), [marefa mirror](https://www.marefa.org/SpaceX_Super_Heavy) |
| Raptor 2 sea-level thrust | 230 tf (2,256 kN) | [Wikipedia: Raptor](https://en.wikipedia.org/wiki/SpaceX_Raptor) |
| Raptor 2 mass | 1,630 kg | same |
| Raptor 2 Isp, sea level | 327 s | Wikipedia: Super Heavy. **[conflict]** The Raptor versions table gives 347 s for the sea-level variant; 327 s matches the booster's quoted figures and is the conservative choice |
| Nozzle exit | 1.3 m across | Wikipedia: Raptor (2018 sea-level figure) |
| Engine length | 3.1 m | same |
| Throttle range | 40–100% | Wikipedia: Raptor (generic, not per version) |
| Gimbal range | 15° | [Everyday Astronaut](https://everydayastronaut.com/spacex-raptor-engine-comparison/), [Wikipedia: Starship](https://en.wikipedia.org/wiki/SpaceX_Starship) |
| Booster thrust, Block 1 | 73.5 MN | Wikipedia: Super Heavy |
| Relight record | F5: 13 of 13; F7: 13 of 13 (12 of 13 on boostback, igniter); F8: 12 of 13; F13: 10 of 13; F14: 11 of 13 | §6 |

**How the simulator uses these:**
- **Thrust with ambient pressure** follows Falcon 9's law: vacuum thrust is the sea-level thrust plus 101,325 Pa
  over the 1.33 m² exit.
- **Three centre engines at 40%** give 2.71 MN against the empty booster's 2.61 MN weight. The booster can just
  about hover on them, which agrees with the real hover-and-slide on the centre three.

**Ring radii [estimated]:** centre 0.95 m, middle 2.45 m, outer 4.16 m.
- Nothing has been published.
- Twenty 1.3 m nozzles need a ring of at least 4.14 m, which is why photos show the outer ring right at the
  skirt.
- Ten need at least 2.07 m, and three need at least 0.75 m.
- Each ring sits at least one nozzle diameter inside the next.
- The tests check that no nozzles overlap.

**Other engine figures [estimated]:**
- **`ignition_delay` 2 s (1.5–3 s):** Raptor start time is unpublished. Webcast engine-status graphics show the
  13 engines lighting within a couple of seconds of the burn start.
- **`throttle_lag` 0.3 s and `gimbal_rate` 20°/s:** unpublished. Similar to Falcon 9's figures.
- **Roll by gimbal:** the 13 gimballed engines tilt around the body by up to a third of their range. The share is
  unpublished.
- **`max_ignitions` 2 per ring:** the landing burn is one relight, and a second start covers a failed one.

**Settling the propellant (ullage), [estimated]:**
- A start needs a push along the stage of at least `ullage_min` (0.5 m/s²). Otherwise the start is used up and
  nothing lights, because the pumps would be fed gas.
- Falling engine first, air drag supplies far more than this.
- The real booster also vents ullage gas through thrusters for settling and attitude
  ([Universe Today/astrospace summary](https://www.astrospace.it/?p=11098)). Their thrust is unpublished, so they
  are not modelled.

**Faults:**
- `relight_failure` is the chance each engine fails to light. Its nominal 3% is one failure in about 40 Block 1
  relights (§6); the range reaches 20% for the V3-era record.
- `engine_out_chance` is the chance one lit engine quits during the burn.

**Engine use by phase:**

| Phase | Block 1/2 | V3 |
|---|---|---|
| Hot staging | 3 centre stay lit | 5 stay lit |
| Boostback | 13 | 33 |
| Landing | 13, then 3 centre | 13, then 5 (divert), then 3 |

Sources: [Wikipedia F12](https://en.wikipedia.org/wiki/Starship_flight_test_12),
[NSF](https://www.nasaspaceflight.com/2026/05/starship-flight-12-v3-follow/),
[SpaceX via Sawyer Merritt](https://x.com/SawyerMerritt/status/1972806017328074960).

## 4. Flight profile: boostback to catch

**Block 1 timeline (Flights 5, 7, 8):**

| Event | Time |
|---|---|
| MECO | T+2:32 to 2:35 |
| Hot staging | T+2:40 |
| Boostback | T+2:44 to about 3:40 (F8 to 4:06 after engine-outs) |
| Ring jettison | T+3:42 |
| Transonic on descent | T+6:08 to 6:26 |
| Landing burn start | T+6:30 to 6:34 |
| Catch | T+6:54 to 7:02 |

The landing burn lasts about 24–28 s. Sources: [Wikipedia F5](https://en.wikipedia.org/wiki/Starship_flight_test_5),
[F7](https://en.wikipedia.org/wiki/Starship_flight_test_7), [F8](https://en.wikipedia.org/wiki/Starship_flight_test_8).

**Speeds, altitudes and loads:**
- **Apogee after boostback:** about 96 km; slowing to about 1,200 km/h near apogee
  ([IMechE](https://imeche.org/news/news-article/how-to-catch-a-rocket-the-engineering-behind-our-generation-s-man-on-the-moon-moment)).
  **[conflict]** Separation at 70–74 km against 69 km.
- **Landing burn ignition:** about 1 km up at over 1,000 km/h (about 280 m/s), on 13 engines and then the
  centre 3 ([IMechE](https://imeche.org/news/news-article/how-to-catch-a-rocket-the-engineering-behind-our-generation-s-man-on-the-moon-moment),
  [Ad Astra](https://www.adastraspace.com/p/spacex-super-heavy-catch)). This agrees with Flight 9 breaking up
  at about 1 km just after ignition.
- **Peak deceleration:** about 5.5 g ([Medium](https://medium.com/@aeroz.io/the-telemetry-that-caught-a-giant-lessons-from-starship-flight-5-7550f939f6e3))
  **[estimated by that source]**.

**The approach:**
- The booster slows to a near hover, then makes a lateral slide between the arms. The arms close before
  engine shutdown ([Wikipedia F5](https://en.wikipedia.org/wiki/Starship_flight_test_5)).
- **Go/no-go:** the catch must be commanded manually by the Flight Director before the end of boostback, and
  thousands of vehicle and tower criteria must pass. Otherwise the booster flies its default trajectory to a
  soft splashdown in the Gulf
  ([Spaceflight Now](https://spaceflightnow.com/2024/10/13/live-coverage-spacex-to-launch-5th-flight-test-of-starship-from-starbase-in-southern-texas/)).
  On Flight 6 the call "booster offshore divert" came at about T+4:00.
- **[conflict/estimated] Aiming offshore:** that the booster aims offshore and diverts to the tower at
  landing-burn start (as Falcon 9 does on return-to-launch-site landings) is stated by no source we found.
  The V3 landing has an explicit five-engine "divert phase" that fine-tunes the path.

**Drag coefficient: 1.0 (0.8–1.25), [estimated, fitted].**
- Chosen so the booster falling from the start reaches about 300 m/s at 1 km (Mach 0.89).
- With it, the simulator's fall matches the timeline: Mach 1.03 at 7 km (transonic around T+6:10) and 1 km
  about 19 s later (landing burn at T+6:30).

**The start, [estimated]:**
- `start_altitude` 7,000 m and `start_speed` 340 m/s put the attempt at about T+6:10, roughly 20 s before the
  landing burn.
- `start_offset` is 1,500 m offshore. No divert distance has been published; the range 200–3,000 m covers a
  straight-in approach as well as a real divert.

## 5. Grid fins and catch pins

| Figure | Value | Source |
|---|---|---|
| Count, Block 1 | 4, spaced 90°, at the top under the hot-stage ring | [IMechE](https://imeche.org/news/news-article/how-to-catch-a-rocket-the-engineering-behind-our-generation-s-man-on-the-moon-moment), [Payload](https://payloadspace.com/spacex-launches-starship-v3-for-the-first-time/) |
| Mass | about 3 t each | IMechE |
| Size | **[conflict]** about 4.9 × 2.4 m, or "about 7 m tall"; neither is official | [Digital Trends](https://www.digitaltrends.com/space/spacex-super-heavy-new-grid-fin/) |
| Folding | Fixed, not folding (unlike Falcon 9's fins) | Payload, Teslarati |
| Actuation | Electric; rotation range not published | Wikipedia: Super Heavy |
| V3 (not modelled) | 3 fins, 50% larger, at 90/90/180°, lower on the body | §Which booster |
| Catch pins | Two, on opposite sides: "protruding bars under the four forward grid fins". They rest on the arms' rails and carry the booster's weight; the booster does not hang on the fins | [Inverse](https://www.inverse.com/heres-how-spacexs-chopsticks-caught-a-rocket), [Space Bucket](https://thespacebucket.com/a-closer-look-at-the-catch-of-super-heavy/), [PBS/AP](https://www.pbs.org/newshour/science/in-engineering-feat-by-spacex-mechanical-arms-catch-starship-booster-back-at-its-launch-pad) |
| Pin spacing | About 10 m tip to tip | [The Shamblog](https://theshamblog.com/can-spacex-land-a-rocket-with-1-2-cm-accuracy/) **[estimated from video by that source]** |

**Fins in the simulator:**
- Each of the four fins is 4.9 × 2.4 m. The smaller size is used **[conflict]**; `grid_fin_authority` (0.7–1.3)
  covers the difference.
- They sit at body azimuths 0°, 90°, 180° and 270°.
- **[estimated] Centre of pressure:** 1.2 m out from the skin, 3 m below the top of the 69 m landing stack.
- **[estimated] Deflection:** ±20°, as on Falcon 9's model; Super Heavy's range is unpublished.
- **[estimated] Drag area:** 2.5 m² each.
- **[estimated] `fin_rate`:** 2 per second. Large electric fins, slower than Falcon 9's hydraulic ones.

**The fin model:** `packages/sim` `GridFins` gives each fin its own airflow, its own lift law (the same law as
Falcon 9's) and its own lever arm, so the fins roll the booster as well as steer it. A mixer turns the pilot's
three numbers (push in x, push in y, roll) into per-fin deflections. A test checks that four fins of half the
area reproduce Falcon 9's two-pair model.

**Pins in the simulator:**
- They sit under the fins on body ±x.
- Each pin tip is 5.0 m from the axis, which gives the 10 m spacing.
- **[estimated] Height:** 3.5 m below the fins, at 62.5 m.

## 6. Catch history

| Flight | Date | Booster | Outcome |
|---|---|---|---|
| 1 | 20 Apr 2023 | B7 | Lost on ascent |
| 2 | 18 Nov 2023 | B9 | Lost during boostback (LOX filter blockage) |
| 3 | 14 Mar 2024 | B10 | Lost during the landing attempt at about 462 m |
| 4 | 6 Jun 2024 | B11 | Soft Gulf splashdown, tipped over |
| **5** | **13 Oct 2024** | **B12** | **Caught.** Landing burn T+6:30–6:54. About 1 s from an abort (a misconfigured spin-gas ramp-time parameter); some outer nozzles warped |
| **6** | 19 Nov 2024 | B13 | **Catch aborted.** Tower health checks failed: lost comms to the tower computer and launch damage to tower sensors **[conflict on the exact cause]**. Gulf splashdown |
| **7** | 16 Jan 2025 | B14 | **Caught** at T+6:55. Boostback lit 12 of 13 (igniter); landing burn all 13 |
| **8** | 6 Mar 2025 | B15 | **Caught** at T+7:02. Boostback relit 8 of 10; landing burn lit 12 of 13 |
| 9 | 27 May 2025 | B14-2 | First reflight; Gulf experiment at high angle of attack. Broke up at about 1 km just after landing-burn ignition |
| 10 | 26 Aug 2025 | B16 | Gulf; a centre engine disabled on purpose, a middle engine standing in; hover, then splashdown |
| 11 | 13 Oct 2025 | B15-2 | Gulf; the V3-style 13 → 5 → 3 landing, then hover |
| 12 | 22 May 2026 | B19 (V3) | Boostback relit 20 of 28; landing burn relit 1. Hit the Gulf at about 1,450 km/h |
| 13 | 24 Jul 2026 | B20 | First 33-engine boostback; landing burn relit 10 of 13 **[conflict: 8 of 13]**. Destroyed |
| 14 | 28 Sep 2026 | B21 | Landing burn relit 11 of 13 (13 → 5 → 3); controlled Gulf splashdown. No catch planned |

So there have been **three catches in four attempts, all Block 1, all at Pad 1**. Spaceflight Now's Flight 14
piece reportedly says "four"; every other source says three.

**Sources:**
- Flight list and outcomes: [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) and the
  per-flight pages (e.g. [F6](https://en.wikipedia.org/wiki/Starship_flight_test_6),
  [F13](https://en.wikipedia.org/wiki/Starship_flight_test_13)).
- Flight 5 near-abort: [Space.com](https://www.space.com/spacex-starship-super-heavy-chopsticks-catch-near-abort),
  [TechCrunch](https://techcrunch.com/2024/10/25/yikes-while-gaming-musk-inadvertently-broadcasts-scary-near-abort-of-starship-booster-landing).
- Flight 6: [Payload](https://payloadspace.com/spacex-launches-starship-flight-6-forgoes-a-booster-catch-attempt/).
- Flights 13–14: [Spaceflight Now](https://spaceflightnow.com/?p=74429).

**How the history feeds the simulator:**
- **Aborts:** `catch_abort_chance` (0–0.3; one abort in four attempts) calls the catch off at the start. The arms
  then stay open, and the booster must set down softly at the abort site on land (§10). The real aborts ditch in
  the Gulf, but the simulator has no sea: a design decision, so the site is land all round.
- **Relight failures:** set `relight_failure` (§3).

## 7. Weather at Starbase

| Figure | Value | Source |
|---|---|---|
| Wind | Prevailing SE to SSE. Brownsville annual mean about 5 m/s (11.3 mph), highest in April (6.1 m/s), lowest in September (4.2 m/s) | [climate-zone](https://www.climate-zone.com/climate/united-states/texas/brownsville) **[averaging period unstated]**; [NOAA engineering weather data](https://www.ncei.noaa.gov/pub/data/EngineeringWeatherData_CDROM/engwx/brownsville_tx.pdf) |
| Temperature | Annual mean about 23 °C (73.8 °F) | climate-zone |
| Storms | Tropical storms June–November; Flight 13 was delayed by TS Bertha (Jul 2026) | [Scientific American](https://www.scientificamerican.com/article/spacexs-latest-starship-launch-attempt-ends-in-a-scrub/) |
| Catch wind limit | **Not published.** The closest analog is Falcon 9: no launch above 30 kt sustained at 49 m | [Launch commit criteria](https://en.wikipedia.org/wiki/Launch_commit_criteria) |

**How the simulator uses these:**
- **Wind:** `wind_speed` 5 m/s blowing towards 135° (from the south-east), randomised over 0–15 m/s, about the
  Falcon 9 limit.
- **Earth only:** gravity is fixed at 9.81 m/s², and the air's ranges are those of Starbase itself, from a 5 °C
  winter morning to a humid 35 °C summer day at about 1,013 hPa. No other planet's values are trained on.
- **Air density:** `air_density` 1.18 kg/m³, which is dry air at 23 °C, less a little for humidity; 1.13–1.27
  across that range (1.15 dry at 35 °C, less about 1.5% for humidity; 1.27 at 5 °C).
- **Scale height:** `scale_height` 8,650 m, R T / g at 23 °C; 8,100–9,000 m across that range.
- **Storms:** catches are not flown in storms, so `microburst_chance` is 0 nominally (up to 0.1).

## 8. The tower and its arms (Pad 1)

We model Pad 1 as it was for Flights 5, 7 and 8. Its launch mount was demolished in November 2025 for a rebuild
with a flame trench ([NSF](https://www.nasaspaceflight.com/2025/10/starbase-pad-1-demolition-upgrades/)).

| Figure | Value | Source |
|---|---|---|
| Height | 143 m of steel (469 ft), plus a 3 m lightning rod: 146 m (479 ft) | FAA filing via [CNBC](https://www.cnbc.com/2021/07/14/faa-warns-spacex-it-has-not-approved-new-texas-launch-site-tower.html); [Guinness](https://www.guinnessworldrecords.com/world-records/694843-tallest-launch-tower); OSM tag citing FAA OE/AAA 619974437 |
| Structure | Steel lattice truss; nine large sections | [Wikipedia: Starbase](https://en.wikipedia.org/wiki/SpaceX_Starbase) |
| Footprint | About 12 × 12.9 m; sides on bearings of about 124° and 215° | **[estimated]** from OSM way 968227813 |
| Arm length | "More than 30 m" (Teslarati); about 36 m in secondary blogs | [Teslarati](https://www.teslarati.com/spacex-starship-chopstick-arms-near-first-tests/) **[conflict]** |
| Arm truss depth | 5–10 m | Teslarati |
| Arm mass | "Hundreds of tons" for the assembly | Teslarati **[estimated by that source]** |
| Proof load | Water bags of 120–300 t, lifted and swung in January 2022 | [Teslarati](https://www.teslarati.com/spacex-starship-catch-arms-water-balloon-stress-test/) |
| Actuation | Hydraulic arms on a carriage hoisted by cable from a drawworks | Teslarati, Wikipedia |
| Carriage travel | About 120 m | [NSF 2022](https://www.nasaspaceflight.com/2022/01/chopsticks-tested-first-mechazilla-stacking/), Teslarati |
| Carriage speed | Full travel in about 7–9 min (0.22–0.28 m/s), during stacking tests | same |
| Arm swing speed | **Not published** | — |
| Gap between arms | **Not published.** One analysis puts the open catch zone at 22 m across at its narrowest | [The Shamblog](https://theshamblog.com/can-spacex-land-a-rocket-with-1-2-cm-accuracy/) **[estimated by that source]** |
| Pad 2 (not modelled) | Arms about 10 m shorter, electromechanical, one sled per arm plus a telescopic pusher, rails redesigned for V3 pins; 144.5 m tall; no catch yet | [NSF Aug 2025](https://nasaspaceflight.com/2025/08/starbase-pad-2-advancements-pad-1/), [NSF Jan 2026](https://www.nasaspaceflight.com/2026/01/pad-1-tower-launch-mount-future/) |

**Tower figures in the simulator:**
- **Tower:** a square of half-width 6.2 m and 143 m tall.
- **Arm direction [estimated]:** the arms reach at a heading of −34° (from east, anticlockwise; compass 124°,
  ESE), from the tower face towards the mount. From the OSM footprint and the mount's position, to be checked
  against imagery.

**Arm figures in the simulator:**
- **Size:** 36 m long (the secondary figure, consistent with "more than 30 m"), 2.5 m wide **[estimated]**, and a
  7 m deep truss (the middle of 5–10 m).
- **Opening and closing [estimated]:**
  - Closed, each arm's inner face sits 4.6 m from the catch line: the booster's skin plus a 0.1 m bumper.
  - Open, each arm swings out 15°. Measured from the arms' hinge 23.8 m from the catch point, that gives an inner
    face about 11 m off the line there, matching the 22 m open catch zone.
  - `arm_close_time` is 6 s (4–10 s). The swing speed is unpublished; video shows the arms closing in a few
    seconds.
  - An arm closing onto the booster stops where its bumper meets the skin, as the real arms adjust independently.
    Either arm can swing in up to 10° past closed **[estimated]**, to meet a booster that came down off the catch
    line (its face then reaches within about 0.5 m of the line at the catch point). With arms that stopped at
    closed, a booster 0.4 m off centre would always leave one pin off its rail, against the ±6.5 m approach box
    estimated from video (§9) and the rails' sleds that centre the booster.

**Carriage figures in the simulator:**
- `carriage_speed` 0.25 m/s (the stacking speed; catch-time motion is unpublished).
- Travel from 60 m below to 30 m above the catch position, inside the 120 m total.

**[estimated] The tower's wake.** Behind the lattice the wind drops by `tower_wake` (0.3; 0–0.6). The wake
spreads to about three tower widths and fades over ten. This is a bluff-body judgement; no measurement exists.

**[estimated] The tower's own sensing.** The tower's computer tracks the booster with `tower_sensor_noise`
(0.05 m) after `tower_latency` (0.1 s). How the real tower measures the booster is not published.

## 9. The catch

**How a catch works:**
- Each catch pin comes down onto the rail on top of its arm. The rails have shock absorbers ("extendable…
  absorb the impact", about 85 cm of stroke, "hardly any compression" on Flight 5), and sleds on the rails
  centre the booster ([fandom](https://starship-spacex.fandom.com/wiki/Chopsticks),
  [The Shamblog](https://theshamblog.com/can-spacex-land-a-rocket-with-1-2-cm-accuracy/),
  [NSF](https://www.nasaspaceflight.com/2026/01/pad-1-tower-launch-mount-future/)).
- After cutoff the booster's whole weight rests on the two pins, well above the mount
  ([PBS/AP](https://www.pbs.org/newshour/science/in-engineering-feat-by-spacex-mechanical-arms-catch-starship-booster-back-at-its-launch-pad)).

**Speed and tolerances:**
- **Vertical speed at contact:** not published. It is a near hover, roughly 1 m/s or less **[estimated]**.
- **Tolerances:** not published by SpaceX. One video analysis estimates ±6.5 m sideways, ±9 m fore-aft and
  ±2.5 m vertically for the approach box, and roll ±10°, pitch ±15°, yaw ±5° **[estimated by that source]**.
  SpaceX cited "half a centimetre accuracy" for the Flight 4 virtual-tower landing.

**Where the catch point is:**
- Above the mount's centre, 30 m from the tower's centre **[estimated, OSM]**.
- The rails' top sits 88.5 m up. **[estimated]** This is the mount's 22 m top (20–25 m; no reliable figure,
  §10), plus 4 m of clearance under the base seen in catch photos, plus the 62.5 m pin height.
- Research estimate for comparison: 85–95 m.

**How Phase 1 judges the catch.** The pins reaching the rails' top while over the rails is the moment of the
catch, and the engines are cut, as on every catch. It is then judged as follows:
- **Caught:** both pins on their rails, both arms closed or stopped against the skin, and all of the following
  within limits:
  - sink at most `catch_sink_speed` (1.5 m/s);
  - drift at most `catch_drift_speed` (1.5 m/s);
  - lean at most `catch_tilt` (3°);
  - turning at most `catch_rate` (3°/s).
- **Crushed a pin:** sinking faster than `pin_crush_speed` (4 m/s).
- **Slid off:** anything else.

All of these limits are **[estimated]**. They are judged from the near-hover arrivals on video and the 85 cm
rail stroke:
- Stopping a 4 m/s arrival takes the whole stroke at about 1 g beyond the booster's weight, so anything faster
  counts as a crushed pin.
- A 1.5 m/s arrival needs under a tenth of the stroke.

**Phase 2 parameters,** already in the table so pilots trained now keep their inputs, **[estimated]**:
- `rail_stiffness` 7 MN/m: about 0.2 m of compression under half the booster's weight, matching "hardly any
  compression".
- `rail_damping` 1 MN·s/m: about half critical for 140 t per rail.
- `rail_stroke` 0.85 m.
- `rail_friction` 0.3: greased steel sleds.
- `bumper_stiffness` 2 MN/m.
- `catch_hold_time` 3 s.

**Setting down.** When the catch is called off, touching the ground within the abort site at no more than
`set_down_speed` (5 m/s), upright within 10°, is setting down under control; any other touchdown is a crash on the
ground. **[estimated]** The real aborts splash down in the Gulf and no touchdown speed has been published; the figure
is the one the simulator used for its splashdowns before the sea was removed.

## 10. The site

| Figure | Value | Source |
|---|---|---|
| Pad 1 tower | 25.99613 N, 97.15474 W; ground about 2.5 m above sea level | [OSM/Nominatim](https://nominatim.openstreetmap.org/search?q=Starbase&format=json&viewbox=-97.17,26.01,-97.14,25.98&bounded=1&extratags=1) |
| Pad 2 tower | 25.99705 N, 97.15807 W: about 348 m WNW of Pad 1 | same **[estimated]** |
| Pad 1 tank farm | About 120 m north of tower 1 | OSM |
| Shoreline | Runs about N4°W, with the Gulf to the east; Pad 1's tower about 420 m from the waterline, Pad 2's about 750 m | **[estimated]** from the OSM beach polygon |
| SH-4 | Ends at Boca Chica Beach about 350 m NE of Pad 1 | OSM **[estimated]** |
| Launch mount | Six legs carrying a ring-shaped table of about 370 t with 20 clamps, over a water-cooled steel plate. Height about 20–25 m **[conflict/estimated]** | [Wikipedia: Starbase](https://en.wikipedia.org/wiki/SpaceX_Starbase), [NSF](https://nasaspaceflight.com/2025/08/starbase-pad-2-advancements-pad-1/) |
| Sea | Nearshore significant wave height 0.8–1.0 m (1976–95 USACE hindcast, Padre Island); tidal range under 1 m | [USGS OF 2004-1090](https://pubs.usgs.gov/of/2004/1090/html/ppvariables.htm) |
| Splashdowns | Flight 6 about 32 km downrange, or "just offshore" **[conflict]**; Flights 9–11 and 14 at an "offshore landing point" (distance not published) | [Wikipedia F6](https://en.wikipedia.org/wiki/Starship_flight_test_6), [F11](https://en.wikipedia.org/wiki/Starship_flight_test_11) |

**Frame and ground:**
- The frame's origin is the foot of the tower's centre, with x east and y north.
- The ground is z = 0 everywhere, 2.5 m above sea level (for the air's pressure). **No sea is simulated:** a design
  decision for this mission, so an attempt never ends in water. The figures above describe the real site.
- **[estimated] Abort site:** a cleared site on land 1,020 m east of the tower along a heading of 4°, 150 m in
  radius, where a booster whose catch was called off sets down. It stands where the real aborts' Gulf would begin.

**Launch mount [estimated]:** a square footprint of half-width 10 m, 22 m tall.


## 11. Not modelled yet

- **Pad 2 and the V3 booster:** see "Which booster: Block 1" above.
- **The ullage/attitude gas thrusters (§3):** their thrust is unpublished.
- **The ship QD arm:** it is swung clear during catches.
- **The tank farm and other pad buildings:** they are obstacles the booster would only meet far off course.
  These count as hitting the ground.
- **The rails' and bumpers' contact forces, and the booster rocking on the arms:** these are Phase 2. Their
  parameters and observation slots already exist.
- **The ring jettison and boostback:** the attempt starts after them.

## Constants index

### Constants in code

| Constant | Value | Section | Status |
|---|---|---|---|
| `LENGTH`, `RADIUS` | 69 m, 4.5 m | §1 | sourced |
| `TANK_RADIUS` | 4.496 m | §1 | sourced |
| `RINGS` counts, gimballed, relight | 3/10/20; yes/yes/no; yes/yes/no | §3 | sourced |
| `RINGS` radii | 0.95, 2.45, 4.16 m | §3 | estimated (packing) |
| `ENGINE_EXIT_AREA` | π·0.65² m² | §3 | sourced |
| `ENGINE_MASS` | 1,630 kg | §3 | sourced |
| `ENGINE_HEIGHT` | 1.6 m | §3 | estimated (half the 3.1 m length) |
| `ROLL_GIMBAL_SHARE` | 1/3 | §3 | estimated |
| `FIN_COUNT`, `FIN_MASS` | 4, 3 t | §5 | sourced |
| Fin size | 4.9 × 2.4 m | §5 | conflict |
| Fin height, deflection, drag area | 66 m; ±20°; 2.5 m² | §5 | estimated |
| `PIN_AZIMUTHS`, `PIN_REACH` | ±x; 5.0 m | §5 | sourced / estimated (video) |
| `PIN_HEIGHT` | 62.5 m | §5 | estimated |
| `MIXTURE_RATIO` | 3.6 | §2 | sourced |
| `LOX_DENSITY`, `CH4_DENSITY` | 1,141 and 422.6 kg/m³ | §2 | sourced (NBP) |
| `LOX_FLOOR`, `CH4_FLOOR` | 6 m, 40 m | §2 | estimated |
| `SLOSH_ROOT` and slosh mode | 1.8412 | §2 | sourced (NASA SP-106) |
| `BODY` (aero) | slender-body side load, η 0.64, crossflow 1.2, plume shield as Falcon 9 | §1 | η and Cdc estimated |
| `PAD_1` heading, half-width, height | −34°, 6.2 m, 143 m | §8 | estimated (OSM) / sourced |
| `PAD_1` mount distance, half-width, top | 30 m, 10 m, 22 m | §9, §10 | estimated |
| `PAD_1` arm length, width, depth | 36 m, 2.5 m, 7 m | §8 | conflict / estimated / sourced range |
| `PAD_1` closed face, open angle, close-past angle, bumper | 4.6 m, 15°, 10°, 0.1 m | §8 | estimated |
| `PAD_1` rail top | 88.5 m | §9 | estimated |
| `PAD_1` carriage range | −60 to +30 m | §8 | estimated within the sourced 120 m |
| `PAD_1` abort site, radius, ground | 1,020 m east (heading 4°), 150 m, 2.5 m | §10 | estimated |
| `MAX_TIME` | 90 s | §4 | the 20 s fall plus a 28 s burn, with room for a hover |
| `ScriptedTower` trigger | 4 m sideways, 20 m above | §9 | estimated |

### Parameters in `src/sim/params.ts`

Every parameter's help text names its section. In brief:
- **Sourced:** `max_thrust`, `isp`, `min_throttle`, `gimbal_range`, `carriage_speed`, `rail_stroke`, and
  `dry_mass`'s range.
- **Fitted to observations:** `drag_coefficient`, `start_altitude`, `start_speed`.
- **Estimated, with the reason in the section:** the rest.

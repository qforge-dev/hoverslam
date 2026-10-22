// The composition root: builds every service once and hands them to the viewer with the catch mission.

import "@rud/viewer/style.css";
import { RunStore } from "@rud/data";
import {
  Announcer, CameraHelp, Effects, Environment, ExhaustEmitter, Hud, Keyboard, MissionViewer, Recorder, Sound, Stage, byId,
} from "@rud/viewer";
import { catchMission, towerPilot } from "./mission";
import { CATCH_TABLE } from "./sim/params";

/**
 * Test the model's choice of who drives the tower, below the pilot: the learned tower or the rule. Shown only for a run
 * that ships a learned tower; a change relaunches the attempt.
 */
function towerChoice(): void {
  const label = document.createElement("label");
  label.className = "sb-field";
  label.title = "Who drives the tower's arms and carriage: a neural network trained to catch this booster, or a fixed rule";
  label.append("Tower");
  const select = document.createElement("select");
  select.id = "tower-pilot";
  select.innerHTML = `<option value="learned">Learned (neural network)</option><option value="scripted">Scripted (fixed rule)</option>`;
  label.append(select);
  label.style.display = "none";
  byId("pilot").closest("label")?.after(label);
  select.onchange = () => {
    towerPilot.useLearned = select.value === "learned";
    select.blur();
    byId("sandbox-launch").click();
  };
  document.addEventListener("tower-pilot", (e) => {
    const learned = (e as CustomEvent<{ learned: boolean }>).detail.learned;
    label.style.display = learned ? "" : "none";
    select.value = towerPilot.flying;
  });
}

async function main(): Promise<void> {
  towerChoice();
  const stage = new Stage(byId("stage"));
  const environment = new Environment(stage.renderer, stage.scene);
  const viewer = new MissionViewer(catchMission, CATCH_TABLE, {
    stage,
    environment,
    effects: new Effects(stage.scene),
    exhaust: new ExhaustEmitter(stage.scene),
    sound: new Sound("sounds/"),
    recorder: new Recorder(stage),
    runs: new RunStore("runs"),
    keyboard: new Keyboard(),
    help: new CameraHelp(),
    announcer: new Announcer(),
    hud: new Hud(),
  });
  // For screenshots and debugging from the console.
  Object.assign(window, { hoverslam: { stage, environment, ...viewer.debug() } });
  await viewer.start();
}

main().catch((err: unknown) => {
  const loading = document.getElementById("loading");
  if (loading) loading.textContent = `Failed to load: ${err instanceof Error ? err.message : String(err)}`;
  console.error(err);
});

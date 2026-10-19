// The composition root: builds every service once and hands them to the viewer with the catch mission.

import "@hoverslam/viewer/style.css";
import { RunStore } from "@hoverslam/data";
import {
  Announcer, CameraHelp, Effects, Environment, ExhaustEmitter, Hud, Keyboard, MissionViewer, Recorder, Sound, Stage, byId,
} from "@hoverslam/viewer";
import { catchMission } from "./mission";
import { CATCH_TABLE } from "./sim/params";

async function main(): Promise<void> {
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

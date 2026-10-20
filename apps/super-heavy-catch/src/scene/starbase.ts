// Starbase Pad 1, drawn in the simulator frame (origin at the foot of the tower, x east, y north, z up) at the real
// layout and orientation (tower.ts, RESEARCH.md §8-§10): the 143 m lattice tower with its carriage and two arms
// moving as the frames say (mechazilla.ts), the launch mount, the tank farm to the north and the pad's concrete
// (pad.ts). The site is drawn as land only: no sea (the simulator still ends attempts that come down offshore in
// the Gulf).

import * as THREE from "three";
import type { Environment, LandingSite, ParamValues, Particles, Surface } from "@hoverslam/viewer";
import type { CatchFrame } from "../sim/catch";
import { PAD_1, Tower } from "../sim/tower";
import { Mechazilla, towerMaterials } from "./mechazilla";
import { launchMount, tankFarm } from "./pad";
import { canvasTexture, speckle } from "./steelwork";

const G = PAD_1;

function repeated(tex: THREE.Texture, n: number): THREE.Texture {
  tex.repeat.set(n, n);
  return tex;
}

export class StarbaseSite implements LandingSite<CatchFrame> {
  /** Everything on land, in the simulator frame. */
  readonly site = new THREE.Group();
  private readonly tower = new Tower(G);
  private readonly mechazilla: Mechazilla;
  private readonly probe = new THREE.Vector3();
  private readonly beacon = new THREE.PointLight(0xff3020, 0, 120, 2);

  constructor(private readonly environment: Environment) {
    const materials = towerMaterials();
    const concrete = new THREE.MeshStandardMaterial({
      map: repeated(canvasTexture(512, 512, (g) => speckle(g, 512, "#8d8a83", 9000, [130, 126, 118], 40)), 30),
      roughness: 0.95,
    });
    const scrub = new THREE.MeshStandardMaterial({ map: repeated(canvasTexture(512, 512, (g) => speckle(g, 512, "#8a8a5c", 12000, [110, 112, 70], 60)), 60), roughness: 1 });

    // Land out to the horizon in every direction. No water is drawn at all (the viewer's sea is hidden for this site),
    // so no shoreline either. The pad's concrete lies centimetres above the land, too close for the depth buffer
    // from a camera kilometres up (it flickered through it): it is drawn pulled towards the camera by a polygon
    // offset, so it always wins. Everything standing on it starts a little below the ground.
    const above = (material: THREE.MeshStandardMaterial, layer: number) => {
      const m = material.clone();
      m.polygonOffset = true;
      m.polygonOffsetFactor = -layer;
      m.polygonOffsetUnits = -4 * layer;
      return m;
    };
    const u = this.tower.u;
    const far = 40000;
    const land = new THREE.Mesh(new THREE.PlaneGeometry(far, far), scrub);
    land.position.set(0, 0, -0.05);
    land.receiveShadow = true;
    environment.ocean.mesh.visible = false;
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(260, 220), above(concrete, 2));
    pad.position.set(u[0] * 20, u[1] * 20 + 40, 0.01);
    pad.rotation.z = G.heading;
    pad.receiveShadow = true;
    this.site.add(land, pad);

    // The tower, square to its own frame: its arms reach towards the launch mount along u.
    this.mechazilla = new Mechazilla(G, materials);
    this.mechazilla.group.rotation.z = G.heading;
    this.mechazilla.group.add(this.beacon);
    this.beacon.position.set(0, 0, G.height + 3.2);
    this.site.add(this.mechazilla.group);

    // The launch mount, centred under the catch point.
    const mount = launchMount(G, materials);
    mount.position.set(u[0] * G.mountDistance, u[1] * G.mountDistance, 0);
    mount.rotation.z = G.heading;
    this.site.add(mount);

    // The tank farm about 120 m north, the deluge tanks and the pipe rack to the pad.
    const v = this.tower.v;
    this.site.add(tankFarm(G, materials, (a, b) => [a * u[0] + b * v[0], a * u[1] + b * v[1]]));

    // The pad stands 2.5 m above the Gulf: lift the whole simulator frame so the viewer's sea, at y = 0, is where
    // the simulator puts it.
    environment.root.position.y = G.groundElevation;
    environment.root.add(this.site);
  }

  configure(params: ParamValues): void {
    void params;
  }

  update(f: CatchFrame, time: number): void {
    this.mechazilla.update(f.carriage ?? 0, f.arm_a ?? 1, f.arm_b ?? 1);
    this.beacon.intensity = Math.sin(time * 3) > 0.7 ? 400 : 0;
  }

  /** The catch point: where the cameras look. */
  anchor(out: THREE.Vector3): THREE.Vector3 {
    const c = this.tower.catchPoint();
    return this.environment.root.localToWorld(out.set(c[0], c[1], G.mountTop));
  }

  floor(): number {
    return G.groundElevation + 2;
  }

  /** The mount's deck over it, else the ground: there is no water to fall into here. */
  surfaceAt(p: THREE.Vector3): Surface {
    const local = this.environment.root.worldToLocal(this.probe.copy(p));
    const [a, b] = this.tower.local([local.x, local.y, local.z]);
    if (Math.abs(a - G.mountDistance) < G.mountHalfWidth && Math.abs(b) < G.mountHalfWidth) return { deck: true, y: G.groundElevation + G.mountTop };
    return { deck: true, y: G.groundElevation };
  }

  resetEffects(): void {}

  emitEffects(dt: number, smoke: Particles): void {
    void dt;
    void smoke;
  }
}

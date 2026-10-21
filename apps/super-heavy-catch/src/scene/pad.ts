// The rest of Pad 1 around the tower: the deluge water tanks beside the pad and the tank farm to the north with its
// pipe rack. Sizes follow RESEARCH.md §10 where known and photographs' proportions where not. No launch mount is
// drawn (the simulator still has one under the catch point, tower.ts).

import * as THREE from "three";
import type { TowerGeometry } from "../sim/tower";
import type { TowerMaterials } from "./mechazilla";
import { canvasTexture, rod, seeded, Steelwork, type V3 } from "./steelwork";

/** Stainless tank steel: weld seams every ring, a soft vertical sheen and dirt from the ground up. */
function tankTexture(rings: number, tone: number): THREE.CanvasTexture {
  const random = seeded(rings * 7 + tone);
  return canvasTexture(256, 512, (g) => {
    g.fillStyle = `rgb(${tone},${tone + 2},${tone + 5})`;
    g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < rings; i++) {
      const y = (i * 512) / rings;
      const v = tone - 12 + random() * 24;
      g.fillStyle = `rgba(${v},${v + 2},${v + 4},0.5)`;
      g.fillRect(0, y, 256, 512 / rings);
      g.fillStyle = "rgba(70,68,64,0.5)";
      g.fillRect(0, y, 256, 2);
    }
    for (let x = 0; x < 256; x += 2) {
      g.fillStyle = `rgba(255,255,255,${0.06 * (1 + Math.sin((x / 256) * Math.PI * 6))})`;
      g.fillRect(x, 0, 2, 512);
    }
    const dirt = g.createLinearGradient(0, 512, 0, 300);
    dirt.addColorStop(0, "rgba(110,95,70,0.4)");
    dirt.addColorStop(1, "rgba(110,95,70,0)");
    g.fillStyle = dirt;
    g.fillRect(0, 300, 256, 212);
  });
}

/** A vertical tank with a dome on top, standing on the ground at its origin. */
function verticalTank(radius: number, height: number, material: THREE.Material, rings = 0, ringMat?: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 48, 1, true), material);
  shell.rotation.x = Math.PI / 2;
  shell.position.z = height / 2 - 0.3;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 12, 0, Math.PI * 2, 0, Math.PI / 2), material);
  dome.rotation.x = Math.PI / 2;
  dome.scale.set(1, 0.35, 1);
  dome.position.z = height - 0.3;
  group.add(shell, dome);
  if (ringMat) {
    const band = new THREE.TorusGeometry(radius + 0.08, 0.14, 6, 48);
    for (let k = 1; k <= rings; k++) {
      const b = new THREE.Mesh(band, ringMat);
      b.position.z = (k / (rings + 1)) * height;
      group.add(b);
    }
  }
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
  });
  return group;
}

/** A horizontal tank on two saddles, centred on its origin at ground level, its axis along x. */
function horizontalTank(radius: number, length: number, material: THREE.Material, saddles: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const lift = radius + 1.2;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 32, 1, true), material);
  shell.rotation.z = Math.PI / 2;
  shell.position.z = lift;
  group.add(shell);
  for (const sx of [1, -1]) {
    const head = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), material);
    head.rotation.z = -sx * (Math.PI / 2);
    head.scale.set(1, 0.4, 1);
    head.position.set((sx * length) / 2, 0, lift);
    group.add(head);
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(1.2, radius * 1.8, lift), saddles);
    saddle.position.set(sx * length * 0.3, 0, lift / 2 - 0.3);
    group.add(saddle);
  }
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
  });
  return group;
}

/**
 * The tank farm north of the tower, in the site's frame (x east, y north): the tall vertical propellant tanks, some in
 * insulating shrouds, a row of horizontal tanks, the deluge water tanks by the pad, and the pipe rack carrying the
 * lines south to the tower's foot. `toWorld` turns the tower's (u, v) into the site's (x, y).
 */
export function tankFarm(g: TowerGeometry, m: TowerMaterials, toWorld: (u: number, v: number) => [number, number]): THREE.Group {
  const group = new THREE.Group();
  const stainless = tankTexture(14, 196);
  stainless.repeat.set(3, 1);
  const shroudTex = tankTexture(8, 214);
  shroudTex.repeat.set(4, 1);
  const tankMat = new THREE.MeshStandardMaterial({ map: stainless, roughness: 0.32, metalness: 0.75, side: THREE.DoubleSide });
  const shroudMat = new THREE.MeshStandardMaterial({ map: shroudTex, roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide });
  const smallTex = tankTexture(6, 204);
  const horizMat = new THREE.MeshStandardMaterial({ map: smallTex, roughness: 0.38, metalness: 0.7, side: THREE.DoubleSide });

  // The farm sits square to the pad's axes, centred about 120 m north of the tower.
  const farm = new THREE.Group();
  farm.position.set(-22, 128, 0);
  farm.rotation.z = g.heading;
  group.add(farm);
  const pads = new Steelwork(81, 0.04, 0.02);
  pads.box([0, 0, -0.1], [92, 58, 0.6]);
  // Vertical tanks: the back row in shrouds, the front row bare stainless with skirts.
  for (let i = 0; i < 4; i++) {
    const shrouded = verticalTank(6.4, 30, shroudMat, 4, m.steel);
    shrouded.position.set(-31 + i * 15, 14, 0);
    farm.add(shrouded);
    const bare = verticalTank(4.6, 26, tankMat);
    bare.position.set(-31 + i * 15, -1, 0);
    farm.add(bare);
    pads.box([-31 + i * 15, -1, 0.8], [10.5, 10.5, 1.6]);
  }
  // Horizontal tanks in a row to the south, and the subcooler skids beside them.
  for (let i = 0; i < 6; i++) {
    const t = horizontalTank(2.1, 21, horizMat, m.darkSteel);
    t.rotation.z = Math.PI / 2;
    t.position.set(28 + (i % 3) * 6.2, -18 + Math.floor(i / 3) * 26, 0);
    farm.add(t);
  }
  farm.add(pads.mesh(new THREE.MeshStandardMaterial({ color: 0x9a968d, roughness: 0.95 }), false));
  const sheds = new Steelwork(83, 0.1, 0.03);
  for (let i = 0; i < 3; i++) sheds.box([12 + i * 5, -20, 2.5], [4, 9, 5]);
  farm.add(sheds.mesh(m.cladding));

  // The deluge water tanks: tall pressure vessels at the pad's edge, behind the tower.
  for (let i = 0; i < 4; i++) {
    const t = verticalTank(2.6, 21, horizMat);
    const [x, y] = toWorld(-30 - i * 7, -30);
    t.position.set(x, y, 0);
    group.add(t);
  }

  // The pipe rack: T-frames every 9 m carrying four lines from the farm to the tower's foot.
  const rack = new Steelwork(87, 0.08, 0.04);
  const pipes: [V3, V3][] = [];
  const route: [number, number][] = [
    [farm.position.x + 6 * Math.cos(g.heading) + 32 * Math.sin(g.heading), farm.position.y + 6 * Math.sin(g.heading) - 32 * Math.cos(g.heading)],
    toWorld(-12, 16),
    toWorld(-3, 9.5),
  ];
  for (let k = 0; k + 1 < route.length; k++) {
    const [ax, ay] = route[k]!;
    const [bx, by] = route[k + 1]!;
    const length = Math.hypot(bx - ax, by - ay);
    const dx = (bx - ax) / length;
    const dy = (by - ay) / length;
    const steps = Math.max(1, Math.round(length / 9));
    const h = 5.5;
    for (let i = 0; i <= steps; i++) {
      const x = ax + (dx * length * i) / steps;
      const y = ay + (dy * length * i) / steps;
      rack.member([x, y, -0.3], [x, y, h], 0.4, 0.4);
      rack.member([x - dy * 1.6, y + dx * 1.6, h], [x + dy * 1.6, y - dx * 1.6, h], 0.35, 0.45);
    }
    for (const off of [-1.1, -0.35, 0.35, 1.1]) {
      pipes.push([
        [ax - dy * off, ay + dx * off, h + 0.55],
        [bx - dy * off, by + dx * off, h + 0.55],
      ]);
    }
  }
  group.add(rack.mesh(m.darkSteel));
  pipes.forEach(([a, b], i) => group.add(rod(a, b, i % 4 === 0 ? 0.42 : 0.3, m.insulated, 10)));
  return group;
}

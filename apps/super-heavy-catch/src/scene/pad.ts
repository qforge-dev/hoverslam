// The rest of Pad 1 around the tower: the orbital launch mount (six round steel-sleeved legs under the 370 t ring
// table with its 20 hold-down clamps and the booster quick disconnect, the water-cooled steel plate on the ground
// beneath), the deluge water tanks beside the pad, and the tank farm to the north with its pipe rack. Sizes follow
// RESEARCH.md §10 where known and photographs' proportions where not; the mount fills the simulator's square
// footprint (half-width mountHalfWidth) up to mountTop.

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

/** The steel plate's top: welded plates in rings, scorched dark from the middle by the engines' exhaust. */
function plateTexture(): THREE.CanvasTexture {
  const random = seeded(5);
  return canvasTexture(1024, 1024, (g) => {
    g.fillStyle = "#77797b";
    g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) {
      const v = 90 + random() * 50;
      g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`;
      g.fillRect(random() * 1024, random() * 1024, 2 + random() * 6, 2 + random() * 6);
    }
    g.strokeStyle = "rgba(40,40,40,0.55)";
    g.lineWidth = 3;
    for (let r = 90; r < 512; r += 85) {
      g.beginPath();
      g.arc(512, 512, r, 0, Math.PI * 2);
      g.stroke();
      const n = Math.round(r / 30);
      for (let k = 0; k < n; k++) {
        const a = ((k + (r % 2) * 0.5) / n) * Math.PI * 2;
        g.beginPath();
        g.moveTo(512 + Math.cos(a) * r, 512 + Math.sin(a) * r);
        g.lineTo(512 + Math.cos(a) * (r + 85), 512 + Math.sin(a) * (r + 85));
        g.stroke();
      }
    }
    // The water outlets: rows of small dark holes.
    g.fillStyle = "rgba(20,20,20,0.6)";
    for (let r = 130; r < 500; r += 42) {
      const n = Math.round(r / 7);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        g.fillRect(512 + Math.cos(a) * r - 2, 512 + Math.sin(a) * r - 2, 4, 4);
      }
    }
    const soot = g.createRadialGradient(512, 512, 30, 512, 512, 512);
    soot.addColorStop(0, "rgba(18,15,12,0.92)");
    soot.addColorStop(0.45, "rgba(35,28,22,0.65)");
    soot.addColorStop(0.8, "rgba(60,48,36,0.2)");
    soot.addColorStop(1, "rgba(60,48,36,0)");
    g.fillStyle = soot;
    g.fillRect(0, 0, 1024, 1024);
  });
}

/** The legs' steel sleeves, sooty and streaked from the top down. */
function legTexture(): THREE.CanvasTexture {
  const random = seeded(9);
  return canvasTexture(256, 512, (g) => {
    g.fillStyle = "#8f9193";
    g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 70; i++) {
      const x = random() * 256;
      const len = 40 + random() * 200;
      const grad = g.createLinearGradient(0, 0, 0, len);
      grad.addColorStop(0, `rgba(40,36,32,${0.08 + random() * 0.18})`);
      grad.addColorStop(1, "rgba(30,26,22,0)");
      g.fillStyle = grad;
      g.fillRect(x, 0, 2 + random() * 8, len);
    }
    for (let y = 0; y < 512; y += 64) {
      g.fillStyle = "rgba(50,50,50,0.4)";
      g.fillRect(0, y, 256, 2);
    }
  });
}

/** The orbital launch mount, centred on its own origin: x along the tower's u (towards the tower is −x), z up. */
export function launchMount(g: TowerGeometry, m: TowerMaterials): THREE.Group {
  const group = new THREE.Group();
  const top = g.mountTop;
  const thickness = 3.6;
  const tableBottom = top - thickness;
  const hole = 4.45;

  // The water-cooled steel plate, standing a little proud of the pad.
  const plateTop = new THREE.MeshStandardMaterial({ map: plateTexture(), roughness: 0.75, metalness: 0.55 });
  const plateSide = new THREE.MeshStandardMaterial({ color: 0x55575a, roughness: 0.8, metalness: 0.5 });
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 13.2, 1.2, 64), [plateSide, plateTop, plateSide]);
  plate.rotation.x = Math.PI / 2;
  plate.position.z = 0.35;
  plate.receiveShadow = true;
  group.add(plate);

  // Six round legs: rebar and concrete in steel sleeves, each on a footing, each with a capital under the table.
  const legMat = new THREE.MeshStandardMaterial({ map: legTexture(), roughness: 0.85, metalness: 0.25 });
  const legRadius = 1.6;
  const legRing = 8.2;
  const legGeo = new THREE.CylinderGeometry(legRadius, legRadius * 1.05, tableBottom - 0.4, 32);
  const s = new Steelwork(71, 0.08, 0.05);
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    const x = Math.cos(a) * legRing;
    const y = Math.sin(a) * legRing;
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.rotation.x = Math.PI / 2;
    leg.position.set(x, y, (tableBottom - 0.4) / 2 + 0.2);
    group.add(leg);
    s.box([x, y, tableBottom - 0.6], [3.9, 3.9, 1.2], undefined, a);
    s.box([x, y, 1.3], [4.4, 4.4, 1.6], undefined, a);
  }
  // Ring girder under the table, from leg to leg.
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    const b = ((i + 1.5) / 6) * Math.PI * 2;
    s.ibeam([Math.cos(a) * legRing, Math.sin(a) * legRing, tableBottom - 1.0], [Math.cos(b) * legRing, Math.sin(b) * legRing, tableBottom - 1.0], 1.2, 0.8);
  }

  // The table: an octagon filling the mount's square, with the ring opening the engines fire through.
  const half = g.mountHalfWidth;
  const chamfer = 3.2;
  const outline = new THREE.Shape();
  const corners: [number, number][] = [
    [half, -half + chamfer], [half, half - chamfer], [half - chamfer, half], [-half + chamfer, half],
    [-half, half - chamfer], [-half, -half + chamfer], [-half + chamfer, -half], [half - chamfer, -half],
  ];
  outline.moveTo(corners[0]![0], corners[0]![1]);
  for (const [x, y] of corners.slice(1)) outline.lineTo(x, y);
  outline.closePath();
  const opening = new THREE.Path();
  opening.absarc(0, 0, hole, 0, Math.PI * 2, true);
  outline.holes.push(opening);
  const table = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: thickness, bevelEnabled: false, curveSegments: 48 }), m.darkSteel);
  table.position.z = tableBottom;
  group.add(table);
  // Stiffener ribs round the table's edge.
  for (let i = 0; i < 8; i++) {
    const [x0, y0] = corners[i]!;
    const [x1, y1] = corners[(i + 1) % 8]!;
    for (let k = 1; k < 4; k++) {
      const t = k / 4;
      const nx = (y1 - y0) / Math.hypot(x1 - x0, y1 - y0);
      const ny = -(x1 - x0) / Math.hypot(x1 - x0, y1 - y0);
      s.box([x0 + (x1 - x0) * t + nx * 0.12, y0 + (y1 - y0) * t + ny * 0.12, tableBottom + thickness / 2], [0.3, 0.3, thickness - 0.3], undefined, Math.atan2(ny, nx));
    }
  }

  // The raised ring the booster stands on and the twenty hold-down clamps round it.
  const ringShape: THREE.Vector2[] = [
    new THREE.Vector2(hole + 0.05, 0),
    new THREE.Vector2(5.7, 0),
    new THREE.Vector2(5.7, 0.55),
    new THREE.Vector2(hole + 0.05, 0.55),
    new THREE.Vector2(hole + 0.05, 0),
  ];
  const ring = new THREE.Mesh(new THREE.LatheGeometry(ringShape, 64), m.steel);
  ring.rotation.x = Math.PI / 2;
  ring.position.z = top;
  group.add(ring);
  const clamps = new Steelwork(73, 0.06, 0.03);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const c = Math.cos(a);
    const sn = Math.sin(a);
    clamps.box([c * 5.35, sn * 5.35, top + 0.55 + 0.8], [1.1, 0.9, 1.6], undefined, a);
    clamps.box([c * 4.95, sn * 4.95, top + 0.55 + 1.75], [0.9, 0.7, 0.3], undefined, a);
    clamps.box([c * 6.3, sn * 6.3, top + 0.5], [1.4, 0.7, 1.1], undefined, a);
  }
  group.add(clamps.mesh(m.darkSteel));

  // The booster quick disconnect: its housing on the table's tower side and the hood reaching to the ring.
  const bqd = new Steelwork(79, 0.06, 0.04);
  bqd.box([-7.6, 0, top + 2.0], [3.2, 4.6, 4.0]);
  bqd.box([-6.2, 0, top + 1.6], [2.4, 2.6, 1.6]);
  bqd.box([-8.6, 0, top + 4.3], [1.4, 3.6, 0.6]);
  group.add(bqd.mesh(m.steel));
  // Its lines up the tower-side leg.
  for (const [dy, r] of [[-1.0, 0.35], [0.9, 0.3]] as const) {
    group.add(rod([-legRing - 2.2, dy, 0], [-legRing - 2.2, dy, top + 0.3], r, m.insulated, 12));
    group.add(rod([-legRing - 2.2, dy, top + 0.3], [-8.9, dy, top + 0.3], r, m.insulated, 12));
  }

  // The deluge ring hanging under the table, which floods the plate and the exhaust with water.
  const deluge = new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.4, 10, 48), m.insulated);
  deluge.position.z = tableBottom - 0.9;
  group.add(deluge);

  group.add(s.mesh(m.darkSteel));
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
  });
  plate.castShadow = false;
  return group;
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
 * lines south to the tower and the mount. `toWorld` turns the tower's (u, v) into the site's (x, y).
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

  // The pipe rack: T-frames every 9 m carrying four lines from the farm to the tower's foot, and on to the mount.
  const rack = new Steelwork(87, 0.08, 0.04);
  const pipes: [V3, V3][] = [];
  const route: [number, number][] = [
    [farm.position.x + 6 * Math.cos(g.heading) + 32 * Math.sin(g.heading), farm.position.y + 6 * Math.sin(g.heading) - 32 * Math.cos(g.heading)],
    toWorld(-12, 16),
    toWorld(14, 16),
    toWorld(g.mountDistance - 13, 12),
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

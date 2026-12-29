// Decoração do teatro abandonado: decalques de sangue/rachaduras, entulho, teias, vigas, barris com fogo, feixes de luar.
import * as THREE from 'three';
import * as T from './textures.js';
import * as P from './procgeo.js';
const WALL_H = 4.5;

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
export const BARREL_CELLS = [[13, 6], [43, 6], [31, 9], [48, 41], [41, 38], [26, 37]];

export function buildTheatreDecor(r) {
  const m = r.game.map, rand = rng(1337), q = r.q;
  const isSolid = (c) => c === '#' || c === ' ';
  const floorCell = (x, z) => m.g[z]?.[x] === '.' || m.g[z]?.[x] === 'T';
  const mats = {};
  const decalMat = (kind) => mats[kind] || (mats[kind] = new THREE.MeshLambertMaterial({ map: T.decalTexture(kind), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const plane = new THREE.PlaneGeometry(1, 1);
  const groups = {};  // kind -> [matrix]
  const add = (kind, pos, rotY, sx, sy, flat) => {
    const o = new THREE.Object3D(); o.position.copy(pos);
    if (flat) { o.rotation.set(-Math.PI / 2, 0, rotY); } else o.rotation.y = rotY;
    o.scale.set(sx, sy, 1); o.updateMatrix(); (groups[kind] || (groups[kind] = [])).push(o.matrix.clone());
  };
  // ---- decalques nas paredes (faces voltadas para o piso) ----
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const faces = [];
  for (let z = 1; z < m.H - 1; z++) for (let x = 1; x < m.W - 1; x++) {
    if (m.g[z][x] !== '#') continue;
    for (const [dx, dz] of dirs) if (floorCell(x + dx, z + dz) && m.g[z + dz][x + dx] === '.') faces.push([x, z, dx, dz]);
  }
  const place = (kind, f, y, sx, sy) => {
    const [x, z, dx, dz] = f, h = m.hAt(x + dx, z + dz);
    add(kind, new THREE.Vector3(x + 0.5 + dx * 0.508, y + h, z + 0.5 + dz * 0.508), Math.atan2(dx, dz), sx, sy, false);
  };
  const pick = () => faces[Math.floor(rand() * faces.length)];
  const nWall = Math.round(46 * (q.maxAlive >= 18 ? 1 : 0.6));
  const kinds = ['blood', 'drip', 'hand', 'bullets', 'crack', 'poster', 'crack', 'drip', 'bullets', 'poster'];
  for (let i = 0; i < nWall; i++) { const f = pick(); const k = kinds[i % kinds.length]; const s = 0.8 + rand() * 0.9; place(k, f, 1.2 + rand() * 1.7, s, s * (k === 'crack' ? 2.2 : 1)); }
  // frase em sangue nas paredes principais
  const helpFaces = faces.filter(f => f[3] === 1 || f[3] === -1).filter((f, i) => i % 11 === 0).slice(0, 3);
  for (const f of helpFaces) place('help', f, 2.0, 2.6, 2.6);
  // ---- decalques no chão ----
  const floors = [];
  for (let z = 1; z < m.H - 1; z++) for (let x = 1; x < m.W - 1; x++) if (m.g[z][x] === '.' || m.g[z][x] === 'T') floors.push([x, z]);
  const nFloor = Math.round(50 * (q.maxAlive >= 18 ? 1 : 0.6));
  for (let i = 0; i < nFloor; i++) {
    const [x, z] = floors[Math.floor(rand() * floors.length)], h = m.hAt(x, z);
    const k = i % 3 === 0 ? 'blood' : i % 3 === 1 ? 'debris' : 'drip';
    add(k, new THREE.Vector3(x + 0.5 + (rand() - 0.5) * 0.6, h + 0.012 + i * 0.00003, z + 0.5 + (rand() - 0.5) * 0.6), rand() * 6.28, 1.2 + rand() * 1.3, 1.2 + rand() * 1.3, true);
  }
  for (const [kind, list] of Object.entries(groups)) {
    const im = new THREE.InstancedMesh(plane, decalMat(kind), list.length);
    list.forEach((mx, i) => im.setMatrixAt(i, mx)); im.instanceMatrix.needsUpdate = true; im.renderOrder = 1; r.scene.add(im);
  }
  // ---- teias de aranha nos cantos ----
  const webMat = new THREE.MeshBasicMaterial({ map: T.decalTexture('web'), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.8 });
  let nw = 0;
  for (const [x, z] of floors) {
    if (nw >= 26) break;
    const sx = [1, -1].find(d => isSolid(m.g[z][x + d]) && m.g[z][x + d] !== ' '), sz = [1, -1].find(d => isSolid(m.g[z + d]?.[x]) && m.g[z + d]?.[x] !== ' ');
    if (!sx || !sz || rand() < 0.5) continue;
    const web = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), webMat);
    web.position.set(x + 0.5 + sx * 0.42, WALL_H - 0.6, z + 0.5 + sz * 0.42);
    web.rotation.set(0, Math.atan2(-sx, -sz) + Math.PI / 2 * 0, 0); web.rotation.y = Math.atan2(sx, sz) + Math.PI; web.rotation.x = 0.15;
    web.scale.set(1, 1, 1); r.scene.add(web); nw++;
  }
  // ---- vigas e canos no teto da plateia e do saguão ----
  const beamMat = new THREE.MeshLambertMaterial({ map: T.woodTexture('#2c1d12', 24), color: 0xa08870 });
  const pipeMat = new THREE.MeshLambertMaterial({ color: 0x3a2f2a });
  for (const [x0, x1, z0, z1] of [[10, 46, 14, 32], [4, 38, 34, 43]]) {
    for (let z = z0 + 2; z < z1; z += 4) { const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.28, 0.3), beamMat); b.position.set((x0 + x1) / 2, WALL_H - 0.14, z); r.scene.add(b); }
    for (let k = 0; k < 2; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, z1 - z0, 6).rotateX(Math.PI / 2), pipeMat); p.position.set(x0 + 4 + k * 20 + rand() * 4, WALL_H - 0.45, (z0 + z1) / 2); r.scene.add(p); }
  }
  // cabos pendurados
  const cableMat = new THREE.MeshBasicMaterial({ color: 0x0c0a09 });
  for (let i = 0; i < 18; i++) { const [x, z] = floors[Math.floor(rand() * floors.length)]; const len = 0.8 + rand() * 1.6; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 4), cableMat); c.position.set(x + rand(), WALL_H - len / 2, z + rand()); c.rotation.z = (rand() - 0.5) * 0.2; r.scene.add(c); }
  // ---- barris enferrujados (alguns com fogo) nas células 'c' ----
  const barrelTex = T.barrelTexture();
  const bMat = new THREE.MeshLambertMaterial({ map: barrelTex });
  const fireTex = T.decalTexture('fire');
  r.fires = [];
  BARREL_CELLS.forEach(([x, z], i) => {
    if (m.g[z]?.[x] !== 'c') return;
    const h = m.hAt(x, z), grp = new THREE.Group(); grp.position.set(x + 0.5, h, z + 0.5);
    const body = new THREE.Mesh(P.barrelGeo(), bMat); body.position.y = 0; grp.add(body);
    for (const [y, rr] of [[0.15, 0.378], [0.55, 0.422], [0.92, 0.383]]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.016, 5, 16).rotateX(Math.PI / 2), pipeMat); ring.position.y = y; grp.add(ring); }
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.03, 5, 14).rotateX(Math.PI / 2), pipeMat); lip.position.y = 1.05; grp.add(lip);
    if (i % 2 === 0) {
      const coals = new THREE.Mesh(new THREE.CircleGeometry(0.36, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff7a22 })); coals.position.y = 1.02; grp.add(coals);
      const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      fire.scale.set(1.2, 1.5, 1); fire.position.y = 1.55; grp.add(fire);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: r.tex.glow, color: 0xff8a30, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
      glow.scale.set(5, 4, 1); glow.position.y = 1.5; grp.add(glow);
      r.fires.push({ fire, glow, ph: rand() * 6, x: x + 0.5, y: h + 1.6, z: z + 0.5 });
    }
    r.scene.add(grp);
  });
  // ---- feixes de luar atravessando as janelas ----
  if (q.fogParticles >= 12) {
    const shaftMat = new THREE.MeshBasicMaterial({ map: T.decalTexture('shaft'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: 0.55, fog: false });
    for (const wv of m.windows) {
      if (wv.kind === 'spawn') continue;
      const L = 3.6, wdt = wv.width || 1.6;
      const geo = new THREE.PlaneGeometry(wdt, L); geo.translate(0, -L / 2, 0);
      const s = new THREE.Mesh(geo, shaftMat);
      s.position.set(wv.cx + wv.n.x * 0.2, 2.5 + (wv.fh || 0), wv.cz + wv.n.z * 0.2);
      s.rotation.order = 'YXZ'; s.rotation.y = Math.atan2(wv.n.x, wv.n.z); s.rotation.x = 0.55; r.scene.add(s);
    }
  }
}

export function updateDecor(r, t) {
  if (!r.fires) return;
  for (const f of r.fires) {
    const k = 0.85 + 0.15 * Math.sin(t * 11 + f.ph) * Math.sin(t * 7.3 + f.ph * 2);
    f.fire.scale.set(1.1 * k, 1.5 * (0.9 + 0.2 * Math.sin(t * 9 + f.ph)), 1); f.glow.material.opacity = 0.45 * k;
  }
}

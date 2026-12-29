// Visual 3D da Floresta Sombria: terreno em relevo, montanhas, túneis, árvores, céu estrelado.
import * as P from './procgeo.js';
import * as THREE from 'three';
import * as T from './textures.js';
import { KIND } from './forest.js';

function hash(x, z, s = 0) { let n = (x * 374761393 + z * 668265263 + s * 982451653) | 0; n = (n ^ (n >> 13)) * 1274126177; return (((n ^ (n >> 16)) >>> 0) % 10000) / 10000; }

export function setupForestScene(r) {
  r.scene.background = new THREE.Color(0x0e1c3a);
  r.scene.fog = new THREE.FogExp2(0x16294d, 0.017);
  r.camera.far = 140; r.camera.updateProjectionMatrix();
  r.gl.toneMappingExposure = 1.35;
  r.ambient = new THREE.AmbientLight(0x7d93cf, 2.0); r.scene.add(r.ambient);
  r.hemi = new THREE.HemisphereLight(0x9fbcff, 0x2b3a2a, 1.3); r.scene.add(r.hemi);
  r.moonLight = new THREE.DirectionalLight(0xb9ceff, 2.1); r.moonLight.position.set(-30, 50, -20); r.scene.add(r.moonLight);
  // céu
  const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 12), new THREE.MeshBasicMaterial({ map: T.skyTexture(), side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.renderOrder = -10; r.sky = sky; r.scene.add(sky);
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.moonTexture(), fog: false, depthWrite: false, transparent: true }));
  moon.scale.set(34, 34, 1); moon.position.set(-60, 70, -70); r.moon = moon; r.scene.add(moon);
}

export function buildForestWorld(r) {
  const g = r.game, m = g.map, W = m.W, H = m.H, kind = m.cellKind, h = m.h;
  const idx = (x, z) => z * W + x;
  const at = (x, z) => h[idx(Math.max(0, Math.min(W - 1, x)), Math.max(0, Math.min(H - 1, z)))];

  // ---- terreno suave (vértices nos centros das células + borda) ----
  const xs = [0]; for (let i = 0; i < W; i++) xs.push(i + 0.5); xs.push(W);
  const zs = [0]; for (let i = 0; i < H; i++) zs.push(i + 0.5); zs.push(H);
  const NX = xs.length, NZ = zs.length;
  const pos = new Float32Array(NX * NZ * 3), col = new Float32Array(NX * NZ * 3), uv = new Float32Array(NX * NZ * 2);
  const cOpen = new THREE.Color(0xb9a47e), cTun = new THREE.Color(0x9a9088), cForest = new THREE.Color(0x58783f), cRock = new THREE.Color(0x857d74);
  const tmp = new THREE.Color();
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const cx = Math.max(0, Math.min(W - 1, Math.round(xs[i] - 0.5))), cz = Math.max(0, Math.min(H - 1, Math.round(zs[j] - 0.5)));
    // média das 4 células em torno do vértice para misturar cores
    let rr = 0, gg = 0, bb = 0, n = 0;
    for (let dz = -1; dz <= 0; dz++) for (let dx = -1; dx <= 0; dx++) {
      const ax = Math.max(0, Math.min(W - 1, Math.floor(xs[i]) + dx + (xs[i] % 1 ? 0 : 0))), az = Math.max(0, Math.min(H - 1, Math.floor(zs[j]) + dz));
      const k = kind[idx(ax, az)];
      tmp.copy(k === KIND.OPEN ? cOpen : k === KIND.TUNNEL ? cTun : k === KIND.MOUNT ? cRock : cForest);
      rr += tmp.r; gg += tmp.g; bb += tmp.b; n++;
    }
    const v = 0.82 + hash(i, j, 3) * 0.3, p = (j * NX + i);
    col[p * 3] = rr / n * v; col[p * 3 + 1] = gg / n * v; col[p * 3 + 2] = bb / n * v;
    pos[p * 3] = xs[i]; pos[p * 3 + 1] = m.hAtF(xs[i], zs[j]); pos[p * 3 + 2] = zs[j];
    uv[p * 2] = xs[i] / 5; uv[p * 2 + 1] = zs[j] / 5;
  }
  const idxArr = [];
  for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) {
    const a = j * NX + i, b = a + 1, c = a + NX, d = c + 1;
    idxArr.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idxArr); geo.computeVertexNormals();
  r.scene.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: T.groundTexture(), vertexColors: true })));

  // ---- montanhas (colunas em terraços) e tetos dos túneis ----
  const rockTex = T.rockTexture();
  const rockMat = new THREE.MeshLambertMaterial({ map: rockTex, color: 0xd2cbc4 });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const mt = [], rf = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const i = idx(x, z), k = kind[i], d = m.depthWalk[i], ch = m.g[z][x];
    if (k === KIND.MOUNT && d <= 9) mt.push(i);
    else if (k === KIND.TUNNEL) rf.push(i);
    else if (k === KIND.OPEN && ch >= 'A' && ch <= 'G') { /* porta é desenhada à parte */ }
  }
  const mkInst = (list, yBot, yTop) => {
    const im = new THREE.InstancedMesh(box, rockMat, Math.max(1, list.length));
    const M = new THREE.Matrix4(), c = new THREE.Color();
    list.forEach((i, n) => {
      const x = i % W, z = (i / W) | 0, y0 = yBot(i), y1 = yTop(i);
      M.compose(new THREE.Vector3(x + 0.5, (y0 + y1) / 2, z + 0.5), new THREE.Quaternion(), new THREE.Vector3(1.0, y1 - y0, 1.0));
      im.setMatrixAt(n, M);
      const v = 0.75 + hash(x, z, 9) * 0.45; c.setRGB(v, v * 0.97, v * 0.94); im.setColorAt(n, c);
    });
    im.count = list.length; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    r.scene.add(im); return im;
  };
  mkInst(mt, i => h[i] - 2.5, i => m.mtop[i]);
  mkInst(rf, i => m.roof[i], i => Math.max(m.roof[i] + 1.5, m.mtop[i]));

  // ---- árvores (pinheiros) e arbustos nas bordas da floresta densa ----
  const trunks = [], low = [], high = [], dead = [], bushes = [];
  for (let z = 1; z < H - 1; z++) for (let x = 1; x < W - 1; x++) {
    const i = idx(x, z);
    if (kind[i] !== KIND.TREE || m.depthWalk[i] > 7) continue;
    const d = m.depthWalk[i], rr = hash(x, z, 1);
    const prob = d <= 1 ? 1 : d <= 3 ? 0.8 : 0.5;
    if (rr > prob) continue;
    const px = x + 0.15 + hash(x, z, 2) * 0.7, pz = z + 0.15 + hash(x, z, 4) * 0.7, py = m.hAtF(px, pz);
    const s = 0.85 + hash(x, z, 5) * 0.7;
    if (hash(x, z, 6) < 0.09 && d <= 4) dead.push([px, py, pz, s]); else { trunks.push([px, py, pz, s]); low.push([px, py, pz, s]); high.push([px, py, pz, s]); }
    if (d <= 2 && hash(x, z, 7) < 0.55) bushes.push([x + 0.5 + (hash(x, z, 8) - 0.5) * 0.4, m.hAtF(x + 0.5, z + 0.5), z + 0.5, 0.8 + hash(x, z, 10) * 0.6]);
  }
  const instAt = (geoM, mat, list, yOff, sc = 1) => {
    const im = new THREE.InstancedMesh(geoM, mat, Math.max(1, list.length));
    const M = new THREE.Matrix4(), c = new THREE.Color(), q = new THREE.Quaternion();
    list.forEach(([px, py, pz, s], n) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash(n, 3) * 6.28);
      M.compose(new THREE.Vector3(px, py + yOff * s, pz), q, new THREE.Vector3(s * sc, s * sc, s * sc)); im.setMatrixAt(n, M);
      const v = 0.8 + hash(n, 11) * 0.4; c.setRGB(v * 0.8, v, v * 0.85); im.setColorAt(n, c);
    });
    im.count = list.length; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    r.scene.add(im); return im;
  };
  const bark = new THREE.MeshLambertMaterial({ map: T.barkTexture(), color: 0xb09a86 });
  const leaf = new THREE.MeshLambertMaterial({ color: 0x2f6b43 });
  const leaf2 = new THREE.MeshLambertMaterial({ color: 0x3a7a4d });
  const part = (list, k, n) => list.filter((_, i) => i % n === k);
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x3a7348, vertexColors: true, flatShading: true });
  for (let k = 0; k < 3; k++) {   // 3 variações de pinheiro: cada uma com formas geradas por ruído
    instAt(P.pineTrunk(k + 1), bark, part(trunks, k, 3), 0);
    instAt(P.pineFoliage(k + 1, 4 + k), leafMat, part(low, k, 3), 0);
  }
  // árvores secas com galhos recursivos
  {
    const deadMat = new THREE.MeshLambertMaterial({ map: T.barkTexture(), color: 0x7a6a62 });
    for (let k = 0; k < 2; k++) instAt(P.deadTreeGeo(k + 3), deadMat, part(dead, k, 2), 0);
  }
  const bushMat = new THREE.MeshLambertMaterial({ color: 0x8a9f84, vertexColors: true, flatShading: true });
  for (let k = 0; k < 3; k++) instAt(P.bushGeo(k + 1), bushMat, part(bushes, k, 3), 0);

  // ---- pedras, cogumelos brilhantes, troncos caídos ao longo das trilhas ----
  const rocks = [], shrooms = [], logs = [];
  for (let z = 2; z < H - 2; z++) for (let x = 2; x < W - 2; x++) {
    const i = idx(x, z); if (kind[i] > KIND.TUNNEL || m.g[z][x] !== '.') continue;
    const rr = hash(x, z, 20);
    if (!DIRS.some(([dx, dz]) => m.g[z + dz][x + dx] === '#')) continue;
    if (rr < 0.12) rocks.push([x + 0.5 + (hash(x, z, 21) - 0.5) * 0.6, m.hAtF(x + 0.5, z + 0.5), z + 0.5, 0.45 + hash(x, z, 22) * 0.7]);
    else if (rr < 0.19) shrooms.push([x + 0.5, m.hAtF(x + 0.5, z + 0.5), z + 0.5, 0.7 + hash(x, z, 23) * 0.6]);
    else if (rr < 0.22) logs.push([x + 0.5, m.hAtF(x + 0.5, z + 0.5), z + 0.5, 1]);
  }
  const stoneMat = new THREE.MeshLambertMaterial({ map: rockTex, color: 0x9a9ca8, flatShading: true });
  for (let k = 0; k < 4; k++) instAt(P.rockGeo(k + 1, 0.5 + k * 0.1), stoneMat, part(rocks, k, 4), 0.18);
  instAt(P.mushroomGeo(), new THREE.MeshBasicMaterial({ color: 0x7affc0 }), shrooms, 0);
  for (let k = 0; k < 2; k++) instAt(P.logGeo(k + 1), bark, part(logs, k, 2), 0.2);

  // ---- marcas de nascimento: túmulo + cruz + brilho ----
  const moundMat = new THREE.MeshLambertMaterial({ color: 0x3b2c22 });
  const crossMat = new THREE.MeshLambertMaterial({ color: 0x6a5846 });
  r.spawnGlows = [];
  for (const s of m.spawns) {
    const y = m.hAtF(s.x, s.z), grp = new THREE.Group(); grp.position.set(s.x, y, s.z);
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 0.35, 10), moundMat); mound.position.y = 0.05; grp.add(mound);
    for (let k = 0; k < 4; k++) {
      const a = k * 1.7 + hash(k, 1, 30) * 2, rad = 1.2 + hash(k, 2, 31) * 1.2;
      const cr = new THREE.Group(); cr.position.set(Math.cos(a) * rad, 0.1, Math.sin(a) * rad); cr.rotation.set((hash(k, 3, 32) - 0.5) * 0.4, a, (hash(k, 4, 33) - 0.5) * 0.4);
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1 + hash(k, 5, 34) * 0.4, 0.1), crossMat); v.position.y = 0.55; cr.add(v);
      const hh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.1), crossMat); hh.position.y = 0.85; cr.add(hh);
      grp.add(cr);
    }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 2.3, 24), new THREE.MeshBasicMaterial({ color: 0x66ff99, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.28; grp.add(ring);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: r.tex.glow, color: 0x55ff88, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.set(5, 3.2, 1); sp.position.y = 1.2; grp.add(sp);
    r.scene.add(grp); r.spawnGlows.push({ ring, sp });
  }

  // ---- paredões das compras de arma (rocha) ----
  const wallCells = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { const ch = m.g[z][x]; if (ch >= '1' && ch <= '9') wallCells.push(idx(x, z)); }
  mkInst(wallCells, i => h[i] - 1, i => h[i] + 3.4);

  // ---- portas: barricadas de troncos ----
  r.winViews = [];
  r.doorViews = {};
  const doorTex = T.doorTexture();
  for (const d of Object.values(m.doors)) {
    const sx = d.rect.x1 - d.rect.x0, sz = d.rect.z1 - d.rect.z0;
    const dm = doorTex.clone(); dm.needsUpdate = true; dm.repeat.set(d.vertical ? sz / 2 : sx / 2, 1);
    const hgt = d.top - d.base, cy = d.base + hgt / 2;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, hgt, sz), new THREE.MeshLambertMaterial({ map: dm, color: 0xb59a80 }));
    const grp = new THREE.Group(); grp.position.set(d.cx, cy, d.cz); grp.add(mesh);
    const lab = new THREE.MeshBasicMaterial({
      map: T.labelTexture([{ text: d.name, size: 26, color: '#e8dcc0' }, { text: 'ABRIR  ' + d.price, size: 44, color: '#ffcc33', shadow: '#000' }], { w: 320, h: 140, bg: 'rgba(10,8,6,0.85)', border: '#a98a4a' }), transparent: true,
    });
    const mk = (off, rot) => { const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.85), lab); pl.position.set(...off); pl.rotation.y = rot; grp.add(pl); };
    const py = 1.7 - hgt / 2 - (d.base + 0.4 - (d.base + 0.4));
    if (d.vertical) { mk([sx / 2 + 0.02, py, 0], Math.PI / 2); mk([-sx / 2 - 0.02, py, 0], -Math.PI / 2); }
    else { mk([0, py, sz / 2 + 0.02], 0); mk([0, py, -sz / 2 - 0.02], Math.PI); }
    r.scene.add(grp);
    r.doorViews[d.letter] = { grp, open: false, t: 0, d, cy, hgt };
  }

  // ---- vaga-lumes ----
  const N = r.q.fogParticles ? 90 : 40, fp = new Float32Array(N * 3);
  r.fireflies = { N, pos: fp, seed: Array.from({ length: N }, (_, n) => [hash(n, 1, 50) * 6.28, hash(n, 2, 51) * 6.28, 0.3 + hash(n, 3, 52)]) };
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  r.fireflies.pts = new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.16, color: 0xd8ff7a, map: r.tex.glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  r.fireflies.pts.frustumCulled = false; r.scene.add(r.fireflies.pts);
}

const TUN_COL = new THREE.Color(0xb2b0b8), OUT_COL = new THREE.Color(0x7d93cf);
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function updateForest(r, dt) {
  const g = r.game, p = g.player, m = g.map, t = r.time;
  r.sky.position.set(r.camera.position.x, 0, r.camera.position.z);
  r.moon.position.set(r.camera.position.x - 60, 70, r.camera.position.z - 70);
  const cx = Math.floor(p.x), cz = Math.floor(p.z);
  const inTun = cx >= 0 && cz >= 0 && cx < m.W && cz < m.H && m.roof[cz * m.W + cx] > 0;
  const k = Math.min(1, dt * 4);
  r.ambient.intensity += ((inTun ? 1.7 : 2.0) - r.ambient.intensity) * k;
  r.ambient.color.lerp(inTun ? TUN_COL : OUT_COL, k);
  r.hemi.intensity += ((inTun ? 0.7 : 1.3) - r.hemi.intensity) * k;
  r.moonLight.intensity += ((inTun ? 0.0 : 2.1) - r.moonLight.intensity) * k;
  for (const s of r.spawnGlows) { const f = 0.75 + 0.25 * Math.sin(t * 2.2); s.ring.material.opacity = 0.3 * f; s.sp.material.opacity = 0.45 * f; }
  const F = r.fireflies;
  for (let n = 0; n < F.N; n++) {
    const [a, b, sp] = F.seed[n];
    F.pos[n * 3] = p.x + Math.sin(a + t * 0.2 * sp) * (4 + n % 9);
    F.pos[n * 3 + 2] = p.z + Math.cos(b + t * 0.17 * sp) * (4 + (n * 7) % 9);
    F.pos[n * 3 + 1] = m.hAtF(F.pos[n * 3], F.pos[n * 3 + 2]) + 0.8 + Math.sin(t * sp + n) * 0.5 + (n % 3) * 0.4;
  }
  F.pts.geometry.attributes.position.needsUpdate = true;
}

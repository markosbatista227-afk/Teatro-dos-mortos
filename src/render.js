// Renderizador 3D (three.js): constrói o teatro a partir do mapa e sincroniza com a simulação.
import * as THREE from 'three';
import { QUALITY, WEAPONS, PERKS, PLAYER } from './config.js';
import { isDoorChar, isDigitChar } from './map.js';
import * as T from './textures.js';
import { buildTheatreDecor, updateDecor, BARREL_CELLS } from './decor.js';
import { setupForestScene, buildForestWorld, updateForest } from './forestview.js';
import { buildZombieRig, styleZombie, poseZombie, buildGun } from './models.js';

const WALL_H = 4.5;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function remapV(geo, v0, v1) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, v0 + uv.getY(i) * (v1 - v0));
  uv.needsUpdate = true; return geo;
}

class Pool {
  constructor(max, mat, grav, fade) {
    this.max = max; this.grav = grav; this.fade = fade; this.next = 0; this.floor = null;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.base = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.ttl = new Float32Array(max);
    for (let i = 0; i < max; i++) this.pos[i * 3 + 1] = -100;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.points = new THREE.Points(geo, mat); this.points.frustumCulled = false;
  }
  emit(x, y, z, vx, vy, vz, life, r, g, b) {
    const i = this.next; this.next = (i + 1) % this.max; const k = i * 3;
    this.pos[k] = x; this.pos[k + 1] = y; this.pos[k + 2] = z;
    this.vel[k] = vx; this.vel[k + 1] = vy; this.vel[k + 2] = vz;
    this.life[i] = life; this.ttl[i] = life;
    this.base[k] = r; this.base[k + 1] = g; this.base[k + 2] = b;
    this.col[k] = r; this.col[k + 1] = g; this.col[k + 2] = b;
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      const k = i * 3;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.pos[k + 1] = -100; continue; }
      this.vel[k + 1] -= this.grav * dt;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      const fl = (this.floor ? this.floor(this.pos[k], this.pos[k + 2]) : 0) + 0.03;
      if (this.pos[k + 1] < fl) { this.pos[k + 1] = fl; this.vel[k] *= 0.3; this.vel[k + 1] = 0; this.vel[k + 2] *= 0.3; }
      if (this.fade) { const f = this.life[i] / this.ttl[i]; this.col[k] = this.base[k] * f; this.col[k + 1] = this.base[k + 1] * f; this.col[k + 2] = this.base[k + 2] * f; }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    if (this.fade) this.points.geometry.attributes.color.needsUpdate = true;
  }
}

export class Renderer {
  constructor(canvas, game, quality = 'medium') {
    this.canvas = canvas;
    this.q = QUALITY[quality] || QUALITY.medium;
    const gl = new THREE.WebGLRenderer({ canvas, antialias: this.q.antialias, powerPreference: 'high-performance', alpha: false });
    this.gl = gl; gl.autoClear = false;
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.q.pixelRatio));
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.5;
    this.scene = null;
    this.attachGame(game);
  }

  disposeAll() {
    const kill = (root) => root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
    });
    if (this.scene) kill(this.scene);
    if (this.vmScene) kill(this.vmScene);
  }

  // (Re)constrói a cena inteira para uma partida nova, reaproveitando o contexto WebGL.
  attachGame(game) {
    this.disposeAll();
    this.game = game;
    this.floorAt = game.map.smooth ? ((x, z) => game.map.hAtF(x, z)) : ((x, z) => game.map.hAt(Math.floor(x), Math.floor(z)));
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07080d);
    this.scene.fog = new THREE.FogExp2(0x1a2030, 0.03);
    this.camera = new THREE.PerspectiveCamera(74, 1, 0.05, 90);
    this.camera.rotation.order = 'YXZ';
    this.time = 0; this.shake = 0; this.flash = 0;
    this.tex = {
      glow: T.glowTexture(), fog: T.fogTexture(),
    };
    if (game.map.kind === 'forest') setupForestScene(this); else { this.camera.far = 90; this.gl.toneMappingExposure = 1.65; this.scene.add(new THREE.AmbientLight(0x6a76a0, 3.4)); this.scene.add(new THREE.HemisphereLight(0x8fa0cc, 0x4a3a2e, 1.4)); }
    this.buildLights();
    this.buildWorld();
    this.buildProps();
    if (game.map.kind !== 'forest') buildTheatreDecor(this);
    this.buildFx();
    this.buildViewmodel();
    this.rigs = new Map(); this.freeRigs = [];
    this.zGroup = new THREE.Group(); this.scene.add(this.zGroup);
    this.resize();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.gl.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.vmCam.aspect = w / h; this.vmCam.updateProjectionMatrix();
  }

  // ---------- iluminação ----------
  buildLights() {
    const g = this.game, K = this.q.lamps;
    this.slots = [];
    for (let i = 0; i < K; i++) {
      const l = new THREE.PointLight(0xffa060, 0, 24, 1.6);
      this.scene.add(l); this.slots.push({ light: l, lamp: null, k: 0, target: 0 });
    }
    this.fxLight = new THREE.PointLight(0xffaa55, 0, 14, 1.5); this.scene.add(this.fxLight);
    this.fxLightT = 0;
    // lâmpadas visíveis
    const bulb = new THREE.SphereGeometry(0.12, 8, 6);
    this.lampMeshes = [];
    g.map.lamps.forEach((lp, i) => {
      const m = new THREE.Mesh(bulb, new THREE.MeshBasicMaterial({ color: lp.color }));
      m.position.set(lp.x, lp.y, lp.z); this.scene.add(m);
      if (g.map.kind === 'forest') {
        if (lp.pole !== null) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, lp.y - lp.pole, 5), new THREE.MeshLambertMaterial({ color: 0x3a2d22 }));
          pole.position.set(lp.x, lp.pole + (lp.y - lp.pole) / 2, lp.z); this.scene.add(pole);
          const cage = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), new THREE.MeshBasicMaterial({ color: lp.color, transparent: true, opacity: 0.85 }));
          cage.position.copy(m.position); cage.position.y -= 0.05; this.scene.add(cage);
        }
      } else {
        const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, WALL_H - lp.y, 4), new THREE.MeshBasicMaterial({ color: 0x15110e }));
        chain.position.set(lp.x, lp.y + (WALL_H - lp.y) / 2, lp.z); this.scene.add(chain);
      }
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: lp.color, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
      sp.scale.set(2.4, 2.4, 1); sp.position.copy(m.position); this.scene.add(sp);
      this.lampMeshes.push({ m, sp, base: 0.7 });
    });
  }

  updateLights(dt) {
    const g = this.game, p = g.player, lamps = g.map.lamps, K = this.slots.length;
    const order = lamps.map((l, i) => ({ i, d: (l.x - p.x) ** 2 + (l.z - p.z) ** 2 + 0.6 * (l.y - (p.y + 1.6)) ** 2 })).sort((a, b) => a.d - b.d).slice(0, K).map(o => o.i);
    for (const s of this.slots) {
      if (s.lamp !== null && !order.includes(s.lamp)) { s.target = 0; if (s.k <= 0.02) s.lamp = null; }
    }
    for (const li of order) {
      if (this.slots.some(s => s.lamp === li)) { this.slots.find(s => s.lamp === li).target = 1; continue; }
      const free = this.slots.find(s => s.lamp === null);
      if (!free) continue;
      free.lamp = li; free.target = 1; free.k = 0;
      const lp = lamps[li]; free.light.position.set(lp.x, lp.y - 0.2, lp.z); free.light.color.setHex(lp.color);
      free.light.distance = lp.d * 1.3;
    }
    const t = this.time;
    for (const s of this.slots) {
      s.k += (s.target - s.k) * Math.min(1, dt * 4);
      if (s.lamp === null) { s.light.intensity = 0; continue; }
      const lp = lamps[s.lamp];
      let f = 0.9 + 0.1 * Math.sin(t * 11 + s.lamp * 3) * Math.sin(t * 5.3 + s.lamp);
      if (s.lamp % 3 === 1 && Math.sin(t * 0.55 + s.lamp * 5) > 0.93) f *= 0.2; // lâmpadas piscando
      s.light.intensity = lp.i * 46 * s.k * f;
    }
    this.lampMeshes.forEach((l, i) => {
      let f = 1; if (i % 3 === 1 && Math.sin(t * 0.55 + i * 5) > 0.93) f = 0.25;
      l.sp.material.opacity = l.base * f; l.m.material.color.setHex(g.map.lamps[i].color).multiplyScalar(0.4 + 0.6 * f);
    });
    // luz de efeito (disparo / explosão)
    this.fxLightT = Math.max(0, this.fxLightT - dt);
    this.fxLight.intensity = this.fxLightT > 0 ? this.fxLightI * (this.fxLightT / this.fxLightDur) : 0;
  }

  fxFlash(x, y, z, color, intensity, dur) {
    this.fxLight.position.set(x, y, z); this.fxLight.color.setHex(color);
    this.fxLightI = intensity; this.fxLightDur = dur; this.fxLightT = dur;
  }

  // ---------- mundo ----------
  buildWorld() {
    if (this.game.map.kind === 'forest') return buildForestWorld(this);
    const g = this.game, m = g.map, W = m.W, H = m.H;
    const kindAt = (x, z, ch) => {
      if (ch === 'T') return 'stage';
      if (x >= 28 && x <= 31 && z >= 14 && z <= 32) return 'carpet';   // tapete da escadaria central
      if (x >= 12 && x <= 47 && z >= 14 && z <= 32) return 'wood';     // degraus da arquibancada
      if (x >= 22 && x <= 37 && z >= 33) return 'tile';
      if (x >= 3 && x <= 22 && z >= 33) return 'wood';
      if (x >= 37 && z >= 33) return 'concrete';
      if (x >= 11 && x <= 48 && z >= 4 && z <= 33) return 'carpet';
      return 'plank';
    };
    this.buildFloor(kindAt);
    // teto (e tetos mais baixos de ambientes especiais, como o camarim)
    const ct = T.ceilingTexture(); ct.repeat.set(W / 2, H / 2);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: ct }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(W / 2, WALL_H, H / 2); this.scene.add(ceil);
    for (const c of m.ceilings) {
      const cw = c.x1 - c.x0, cd = c.z1 - c.z0, tx = T.ceilingTexture(); tx.repeat.set(cw / 2, cd / 2);
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), new THREE.MeshLambertMaterial({ map: tx }));
      cm.rotation.x = Math.PI / 2; cm.position.set(c.x0 + cw / 2, c.y, c.z0 + cd / 2); this.scene.add(cm);
    }

    const wallTex = T.wallTexture();
    const wallMat = new THREE.MeshLambertMaterial({ map: wallTex });
    const cells = { wall: [], low: [], high: [], seat: [], crate: [] };
    const nonEmpty = (x, z) => { const c = m.at(x, z); return c !== ' ' && c !== '#'; };
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const ch = m.g[z][x];
      const near = nonEmpty(x + 1, z) || nonEmpty(x - 1, z) || nonEmpty(x, z + 1) || nonEmpty(x, z - 1);
      if (ch === '#' && near) cells.wall.push([x, z]);
      else if (isDigitChar(ch) || ch === 'u' || ch === 'x' || ch === 'y' || ch === 'z' || ch === 'b' || ch === 'k') {
        // paredes atrás de compras/perks: desenhar parede inteira só se estiver encostado numa parede
        if (isDigitChar(ch)) cells.wall.push([x, z]);
      }
      else if (ch === 'w') { cells.low.push([x, z]); cells.high.push([x, z]); }
      else if (ch === 'q') cells.seat.push([x, z]);
      else if (ch === 'c') cells.crate.push([x, z]);
    }
    const inst = (geo, mat, list, y, useH = false) => {
      const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
      const mt = new THREE.Matrix4();
      list.forEach(([x, z], i) => { mt.makeTranslation(x + 0.5, y + (useH ? m.hAt(x, z) : 0), z + 0.5); im.setMatrixAt(i, mt); });
      im.count = list.length; im.instanceMatrix.needsUpdate = true; this.scene.add(im); return im;
    };
    inst(new THREE.BoxGeometry(1, WALL_H, 1), wallMat, cells.wall, WALL_H / 2);
    // base das paredes que descem até pisos mais baixos (camarim, fosso da plateia)
    {
      const byDepth = new Map();
      for (const [x, z] of cells.wall) {
        let low = 0;
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const c2 = m.at(x + dx, z + dz);
          if (c2 === ' ' || c2 === '#' || c2 === 'w' || isDigitChar(c2)) continue;
          low = Math.min(low, m.hAt(x + dx, z + dz));
        }
        if (low < -0.01) { const k = Math.round(-low * 10) / 10; if (!byDepth.has(k)) byDepth.set(k, []); byDepth.get(k).push([x, z]); }
      }
      for (const [depth, list] of byDepth) inst(remapV(new THREE.BoxGeometry(1, depth, 1), 0.02, 0.2), wallMat, list, -depth / 2);
    }
    inst(remapV(new THREE.BoxGeometry(1, 0.9, 1), 0, 0.2), wallMat, cells.low, 0.45);
    inst(remapV(new THREE.BoxGeometry(1, 2.1, 1), 0.533, 1), wallMat, cells.high, 3.45);
    if (m.kind !== 'forest') cells.crate = cells.crate.filter(([x, z]) => !BARREL_CELLS.some(([bx, bz]) => bx === x && bz === z));
    // balcões
    const cr = T.woodTexture('#5b3f27', 32); cr.repeat.set(1, 1);
    inst(new THREE.BoxGeometry(1, 1.1, 1), new THREE.MeshLambertMaterial({ map: cr }), cells.crate, 0.55, true);
    // poltronas
    const velvet = new THREE.MeshLambertMaterial({ map: T.curtainTexture(), color: 0xcc8888 });
    const seatBase = inst(new THREE.BoxGeometry(0.82, 0.42, 0.72), velvet, cells.seat, 0.25, true);
    const seatBack = new THREE.InstancedMesh(new THREE.BoxGeometry(0.82, 0.78, 0.12), velvet, Math.max(1, cells.seat.length));
    { const mt = new THREE.Matrix4(); cells.seat.forEach(([x, z], i) => { mt.makeTranslation(x + 0.5, 0.62 + m.hAt(x, z), z + 0.88); seatBack.setMatrixAt(i, mt); }); seatBack.count = cells.seat.length; this.scene.add(seatBack); }

    // cortinas do palco
    const curt = new THREE.MeshLambertMaterial({ map: T.curtainTexture(), side: THREE.DoubleSide });
    const addCurtain = (x0, x1, z, rot = 0) => {
      const w = x1 - x0, mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, WALL_H - 0.3), curt.clone());
      mesh.material.map = mesh.material.map.clone(); mesh.material.map.repeat.set(w / 1.2, 1); mesh.material.map.needsUpdate = true;
      mesh.position.set((x0 + x1) / 2, (WALL_H - 0.3) / 2 + 0.3, z); mesh.rotation.y = rot; this.scene.add(mesh);
    };
    addCurtain(13, 19.6, 5.12); addCurtain(23.4, 36.6, 5.12); addCurtain(40.4, 46, 5.12);

    // janelas: moldura, tábuas, brilho lunar
    this.winViews = [];
    const plankTex = T.plankTexture();
    const plankMat = new THREE.MeshLambertMaterial({ map: plankTex });
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x1d130d });
    const moon = new THREE.MeshBasicMaterial({ color: 0x20345c, fog: false });
    for (const w of m.windows) {
      const grp = new THREE.Group();
      const ang = Math.atan2(-w.t.z, w.t.x);
      grp.rotation.y = ang; grp.position.set(w.cx - w.n.x * 0.36, w.fh, w.cz - w.n.z * 0.36);
      const wd = w.width;
      // moldura
      const fr = (sx, sy, sz, x, y) => { const f = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), frameMat); f.position.set(x, y, 0); grp.add(f); };
      fr(wd + 0.1, 0.1, 0.18, 0, 0.9); fr(wd + 0.1, 0.1, 0.18, 0, 2.4); fr(0.1, 1.6, 0.18, -wd / 2, 1.65); fr(0.1, 1.6, 0.18, wd / 2, 1.65);
      const planks = [];
      for (let i = 0; i < 6; i++) {
        const pm = new THREE.Mesh(new THREE.BoxGeometry(wd * 0.98 + 0.06, 0.21, 0.06), plankMat);
        pm.position.set(((i * 37) % 7 - 3) * 0.02, 0.98 + i * 0.25, ((i % 2) ? 0.04 : -0.04));
        pm.rotation.z = (((i * 53) % 9) - 4) * 0.018; grp.add(pm); planks.push(pm);
      }
      this.scene.add(grp);
      // céu noturno atrás da janela
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(wd + 1.5, 3.2), moon);
      glow.position.set(w.cx + w.n.x * 0.9, 1.65 + w.fh, w.cz + w.n.z * 0.9); glow.rotation.y = Math.atan2(-w.n.x, -w.n.z); this.scene.add(glow);
      this.winViews.push({ w, planks, shown: 6 });
    }

    // portas
    this.doorViews = {};
    const doorTex = T.doorTexture();
    for (const d of Object.values(m.doors)) {
      const sx = d.rect.x1 - d.rect.x0, sz = d.rect.z1 - d.rect.z0;
      const dm = doorTex.clone(); dm.needsUpdate = true; dm.repeat.set(d.vertical ? sz / 2 : sx / 2, 1);
      const mat = new THREE.MeshLambertMaterial({ map: dm });
      const hgt = WALL_H - d.base, cy = d.base + hgt / 2;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, hgt, sz), mat);
      const grp = new THREE.Group(); grp.position.set(d.cx, cy, d.cz); grp.add(mesh);
      // placas de preço nas duas faces
      const lab = new THREE.MeshBasicMaterial({
        map: T.labelTexture([{ text: d.name, size: 26, color: '#e8dcc0' }, { text: 'ABRIR  ' + d.price, size: 44, color: '#ffcc33', shadow: '#000' }], { w: 320, h: 140, bg: 'rgba(10,8,6,0.85)', border: '#a98a4a' }),
        transparent: true,
      });
      const mk = (off, rot) => {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.75), lab); pl.position.set(...off); pl.rotation.y = rot; grp.add(pl);
      };
      const py = 1.65 - hgt / 2;
      if (d.vertical) { mk([sx / 2 + 0.02, py, 0], Math.PI / 2); mk([-sx / 2 - 0.02, py, 0], -Math.PI / 2); }
      else { mk([0, py, sz / 2 + 0.02], 0); mk([0, py, -sz / 2 - 0.02], Math.PI); }
      this.scene.add(grp);
      this.doorViews[d.letter] = { grp, open: false, t: 0, d, cy, hgt };
    }
  }

  // Piso em relevo: um quadrado por célula na altura dela + "espelhos" nos degraus
  buildFloor(kindAt) {
    const m = this.game.map, W = m.W, H = m.H;
    const wallish = (ch) => ch === ' ' || ch === '#' || ch === 'w' || isDigitChar(ch);
    const tp = [], tu = [], rp = [], ru = [];
    const quad = (P, U, hint, pos, uv) => {
      const ax = P[1][0] - P[0][0], ay = P[1][1] - P[0][1], az = P[1][2] - P[0][2];
      const bx = P[2][0] - P[0][0], by = P[2][1] - P[0][1], bz = P[2][2] - P[0][2];
      const dot = (ay * bz - az * by) * hint[0] + (az * bx - ax * bz) * hint[1] + (ax * by - ay * bx) * hint[2];
      const o = dot >= 0 ? [0, 1, 2, 0, 2, 3] : [0, 3, 2, 0, 2, 1];
      for (const i of o) { pos.push(...P[i]); uv.push(...U[i]); }
    };
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const ch = m.g[z][x];
      if (wallish(ch)) continue;
      const h = m.hAt(x, z);
      const u0 = x / W, u1 = (x + 1) / W, v0 = 1 - z / H, v1 = 1 - (z + 1) / H;
      quad([[x, h, z], [x + 1, h, z], [x + 1, h, z + 1], [x, h, z + 1]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [0, 1, 0], tp, tu);
      for (const [dx, dz] of [[1, 0], [0, 1]]) {
        const nx = x + dx, nz = z + dz;
        if (nx >= W || nz >= H || wallish(m.g[nz][nx])) continue;
        const hn = m.hAt(nx, nz);
        if (Math.abs(hn - h) < 0.01) continue;
        const lo = Math.min(h, hn), hi = Math.max(h, hn), toward = h > hn ? 1 : -1;
        const vh = (hi - lo) / 1.2;
        if (dx) quad([[nx, lo, z], [nx, lo, z + 1], [nx, hi, z + 1], [nx, hi, z]], [[0, 0], [1, 0], [1, vh], [0, vh]], [toward, 0, 0], rp, ru);
        else quad([[x, lo, nz], [x + 1, lo, nz], [x + 1, hi, nz], [x, hi, nz]], [[0, 0], [1, 0], [1, vh], [0, vh]], [0, 0, toward], rp, ru);
      }
    }
    const mkMesh = (pos, uv, mat) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.computeVertexNormals();
      this.scene.add(new THREE.Mesh(geo, mat));
    };
    mkMesh(tp, tu, new THREE.MeshLambertMaterial({ map: T.floorTexture(m, kindAt) }));
    const riserTex = T.woodTexture('#2b1b11', 28); riserTex.repeat.set(1, 1);
    mkMesh(rp, ru, new THREE.MeshLambertMaterial({ map: riserTex, color: 0xb09078 }));
  }

  // ---------- compras, perks, caixa ----------
  buildProps() {
    const g = this.game, m = g.map;
    // placas de armas
    for (const wb of m.wallbuys) {
      let tex, w = 1.6, h = 1.0;
      if (wb.grenades) tex = T.labelTexture([{ text: 'GRANADAS', size: 34, color: '#e6d9b0' }, { text: '250', size: 38, color: '#ffd24a' }], { w: 256, h: 160, bg: 'rgba(8,8,10,0.92)', border: '#d2be8c' });
      else tex = T.wallbuyTexture(WEAPONS[wb.weapon]);
      const mat = new THREE.MeshBasicMaterial({ map: tex });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      pl.position.set(wb.x + 0.5 + wb.face.x * 0.505, 1.55 + wb.fh, wb.z + 0.5 + wb.face.z * 0.505);
      pl.rotation.y = Math.atan2(wb.face.x, wb.face.z); this.scene.add(pl);
    }
    // máquinas de perks
    for (const pk of m.perks) {
      const def = PERKS[pk.perk];
      const body = new THREE.MeshLambertMaterial({ color: new THREE.Color(def.color).multiplyScalar(0.45) });
      const lab = new THREE.MeshBasicMaterial({
        map: T.labelTexture([{ text: '▮', size: 90, color: def.color }, { text: def.name.toUpperCase(), size: 30, color: '#f3ead2' }, { text: String(def.cost), size: 34, color: '#ffd24a' }], { w: 256, h: 384, bg: '#12100e', border: def.color }),
      });
      const mats = [body, body, body, body, body, body];
      const fi = pk.face.x === 1 ? 0 : pk.face.x === -1 ? 1 : pk.face.z === 1 ? 4 : 5;
      mats[fi] = lab;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.1, 0.92), mats);
      mesh.position.set(pk.cx, 1.05 + pk.fh, pk.cz); this.scene.add(mesh);
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.16, 0.96), new THREE.MeshBasicMaterial({ color: def.color }));
      top.position.set(pk.cx, 2.12 + pk.fh, pk.cz); this.scene.add(top);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: def.color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      sp.scale.set(3, 3, 1); sp.position.set(pk.cx + pk.face.x * 0.7, 1.6 + pk.fh, pk.cz + pk.face.z * 0.7); this.scene.add(sp);
    }
    // caixas de munição
    for (const cr of m.crates) {
      const grp = new THREE.Group(); grp.position.set(cr.cx - cr.face.x * 0.1, cr.fh, cr.cz - cr.face.z * 0.1);
      grp.rotation.y = Math.atan2(cr.face.x, cr.face.z);
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.5), new THREE.MeshLambertMaterial({ color: 0x3a4a2a }));
      body.position.y = 0.5; grp.add(body);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), new THREE.MeshBasicMaterial({ map: T.labelTexture([{ text: 'MUNIÇÃO', size: 52, color: '#f1e6c0' }], { w: 256, h: 100, bg: '#262d1c', border: '#8f9a60' }) }));
      lab.position.set(0, 0.55, 0.255); grp.add(lab);
      this.scene.add(grp);
    }
    // caixa misteriosa (um modelo por local)
    this.boxViews = m.boxLocs.map(loc => {
      const grp = new THREE.Group(); grp.position.set(loc.cx - loc.face.x * 0.18, loc.fh, loc.cz - loc.face.z * 0.18);
      grp.rotation.y = Math.atan2(loc.face.x, loc.face.z);
      const wood = new THREE.MeshLambertMaterial({ map: T.woodTexture('#3a2514', 40), color: 0xaa8866 });
      const trim = new THREE.MeshLambertMaterial({ color: 0x9c7c32 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.55, 0.62), wood); body.position.y = 0.4; grp.add(body);
      for (const x of [-0.45, 0.45]) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 0.66), trim); t.position.set(x, 0.4, 0); grp.add(t); }
      const lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.68, -0.31); grp.add(lidPivot);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.62), wood); lid.position.z = 0.31; lidPivot.add(lid);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshBasicMaterial({ map: T.labelTexture([{ text: '?', size: 120, color: '#7fd0ff', shadow: '#2090ff' }], { w: 128, h: 128 }), transparent: true }));
      q.position.set(0, 0.45, 0.32); grp.add(q);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0x66bbff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.y = 2.65; beam.visible = false; grp.add(beam);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: 0x55aaff, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.scale.set(3.5, 3.5, 1); glow.position.y = 1.1; grp.add(glow);
      // bichinho de pelúcia para o "ursinho"
      const bear = new THREE.Group();
      const bm = new THREE.MeshLambertMaterial({ color: 0x7a4a2a });
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), bm); const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), bm); b2.position.y = 0.2;
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), bm); e1.position.set(-0.08, 0.3, 0); const e2 = e1.clone(); e2.position.x = 0.08;
      bear.add(b1, b2, e1, e2); bear.visible = false; grp.add(bear);
      this.scene.add(grp); grp.visible = false;
      return { grp, lidPivot, beam, glow, bear, display: null, displayId: null };
    });
    this.gunCache = {};
  }

  gunModel(id, display) {
    const key = id + (display ? 'd' : 'v');
    if (!this.gunCache[key]) this.gunCache[key] = buildGun(id, display);
    return this.gunCache[key];
  }

  // ---------- efeitos ----------
  buildFx() {
    const q = this.q;
    this.blood = new Pool(q.particles, new THREE.PointsMaterial({ size: 0.09, map: this.tex.glow, vertexColors: true, transparent: true, depthWrite: false }), 9, false);
    this.sparks = new Pool(q.particles, new THREE.PointsMaterial({ size: 0.1, map: this.tex.glow, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 7, true);
    this.blood.floor = this.sparks.floor = this.floorAt;
    this.scene.add(this.blood.points, this.sparks.points);
    // tracers
    this.tracers = [];
    for (let i = 0; i < 14; i++) {
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const ln = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffe3a0, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
      ln.visible = false; ln.frustumCulled = false; this.scene.add(ln); this.tracers.push({ ln, t: 0 });
    }
    this.tracerNext = 0;
    // explosões
    this.booms = [];
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff9a33, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
      mesh.visible = false; this.scene.add(mesh); this.booms.push({ mesh, t: 0, dur: 0.45, r: 3 });
    }
    this.boomNext = 0;
    // projéteis e granadas
    this.projSprites = [];
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: 0x66ff88, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.scale.set(0.9, 0.9, 1); s.visible = false; this.scene.add(s); this.projSprites.push(s);
    }
    this.nadeMeshes = [];
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshLambertMaterial({ color: 0x3a4a2a }));
      s.visible = false; this.scene.add(s); this.nadeMeshes.push(s);
    }
    // neblina volumétrica falsa
    this.fogSprites = [];
    for (let i = 0; i < q.fogParticles; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.fog, color: 0x8a94b0, transparent: true, opacity: 0.05 + Math.random() * 0.05, depthWrite: false }));
      const sz = 5 + Math.random() * 5; s.scale.set(sz, sz * 0.6, 1);
      s.userData = { vx: (Math.random() - 0.5) * 0.4, vz: (Math.random() - 0.5) * 0.4, ox: (Math.random() - 0.5) * 28, oz: (Math.random() - 0.5) * 28, y: 0.5 + Math.random() * 1.6 };
      s.position.set(0, s.userData.y, 0); this.scene.add(s); this.fogSprites.push(s);
    }
  }

  // ---------- arma em primeira pessoa ----------
  buildViewmodel() {
    this.vmScene = new THREE.Scene();
    this.vmCam = new THREE.PerspectiveCamera(58, 1, 0.02, 10);
    this.vmAmb = new THREE.AmbientLight(0x707590, 1.4); this.vmScene.add(this.vmAmb);
    const dl = new THREE.DirectionalLight(0xffe0c0, 2.2); dl.position.set(-1, 2, 1); this.vmScene.add(dl);
    this.vmFlashLight = new THREE.PointLight(0xffaa44, 0, 3, 1.5); this.vmScene.add(this.vmFlashLight);
    this.vmRoot = new THREE.Group(); this.vmRoot.scale.setScalar(0.78); this.vmScene.add(this.vmRoot);
    this.vmCurrent = null; this.vmKick = 0; this.vmFlash = 0; this.vmMelee = 0; this.vmReload = null; this.vmBob = 0;
    this.flashSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glow, color: 0xffcc66, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
    this.flashSprite.scale.set(0.3, 0.3, 1); this.vmScene.add(this.flashSprite);
    this.vmId = null;
  }

  setViewmodel(id) {
    if (this.vmId === id) return;
    this.vmId = id;
    if (this.vmCurrent) this.vmRoot.remove(this.vmCurrent);
    const gm = this.gunModel(id, false);
    this.vmCurrent = gm.group; this.vmMuzzle = gm.muzzle;
    this.vmRoot.add(gm.group);
    const tint = id === 'raygun' ? 0xaaffbb : 0xffcc66;
    this.flashSprite.material.color.setHex(tint);
    this.vmFlashLight.color.setHex(id === 'raygun' ? 0x44ff77 : 0xffaa44);
  }

  updateViewmodel(dt) {
    const g = this.game, p = g.player, w = g.curSlot();
    this.setViewmodel(w.id);
    const def = WEAPONS[w.id];
    this.vmKick = Math.max(0, this.vmKick - dt * 9);
    this.vmFlash = Math.max(0, this.vmFlash - dt);
    this.vmMelee = Math.max(0, this.vmMelee - dt);
    const ads = p.ads;
    const hip = [0.15, -0.135, -0.42], aim = [0.0, -0.125, -0.27];
    let x = hip[0] + (aim[0] - hip[0]) * ads, y = hip[1] + (aim[1] - hip[1]) * ads, z = hip[2] + (aim[2] - hip[2]) * ads;
    // balanço
    const speed = p.moving ? (p.sprinting ? 1.6 : 1) : 0;
    this.vmBob += dt * (p.sprinting ? 11 : 7.5) * speed;
    const bobAmt = (1 - ads * 0.85);
    x += Math.sin(this.vmBob) * 0.012 * speed * bobAmt; y += Math.abs(Math.cos(this.vmBob)) * 0.01 * speed * bobAmt;
    // respiração
    y += Math.sin(this.time * 1.4) * 0.002;
    let rx = 0, ry = 0, rz = 0;
    // recuo
    z += this.vmKick * 0.07 * def.kick * 12; rx += this.vmKick * 0.12 * (def.kick * 12);
    // sprint
    if (p.sprinting) { ry += 0.55; rx -= 0.25; x -= 0.05; y -= 0.03; }
    // troca de arma
    if (p.swapT > 0) { const k = p.swapT / 0.35; y -= k * 0.3; rx -= k * 0.5; }
    // recarga
    if (p.reload) {
      const k = clamp(p.reload.t / p.reload.dur, 0, 1), s = Math.sin(k * Math.PI);
      y -= s * 0.16; rx -= s * 0.5; rz += s * 0.3; x -= s * 0.05;
    }
    // corpo a corpo
    if (this.vmMelee > 0) { const k = 1 - this.vmMelee / 0.3; const s = Math.sin(k * Math.PI); z -= s * 0.22; ry += s * 0.8; rx += s * 0.3; }
    this.vmRoot.position.set(x, y, z);
    this.vmRoot.rotation.set(rx, ry, rz);
    // clarão do cano
    const mz = this.vmMuzzle;
    if (this.vmFlash > 0) {
      const f = this.vmFlash / 0.06;
      const wp = new THREE.Vector3(mz.x, mz.y, mz.z - 0.02).applyMatrix4(this.vmRoot.matrixWorld.identity().compose(this.vmRoot.position, new THREE.Quaternion().setFromEuler(this.vmRoot.rotation), new THREE.Vector3(1, 1, 1)));
      this.flashSprite.position.copy(wp); const s = 0.25 + Math.random() * 0.25; this.flashSprite.scale.set(s, s, 1);
      this.flashSprite.material.opacity = Math.min(1, f * 1.3); this.vmFlashLight.position.copy(wp); this.vmFlashLight.intensity = 6 * f;
    } else { this.flashSprite.material.opacity = 0; this.vmFlashLight.intensity = 0; }
    // brilho do ambiente conforme a luz perto do jogador
    let near = 99; for (const l of g.map.lamps) near = Math.min(near, Math.hypot(l.x - p.x, l.z - p.z));
    this.vmAmb.intensity = 0.9 + 1.4 * clamp(1 - near / 14, 0, 1);
    this.vmCam.fov = 58 - ads * 12; this.vmCam.updateProjectionMatrix();
  }

  // ---------- eventos visuais ----------
  handleEvent(e) {
    const g = this.game, p = g.player;
    switch (e.type) {
      case 'shot': {
        const def = WEAPONS[e.weapon];
        this.vmKick = 1; this.vmFlash = 0.06;
        this.fxFlash(p.x - Math.sin(p.yaw) * 0.8, p.y + 1.6, p.z - Math.cos(p.yaw) * 0.8, e.weapon === 'raygun' ? 0x44ff77 : 0xffaa44, def.pellets > 1 ? 70 : 45, 0.07);
        this.shake = Math.max(this.shake, def.pellets > 1 ? 0.012 : 0.004);
        break;
      }
      case 'tracers': {
        const cam = this.camera, f = new THREE.Vector3(); cam.getWorldDirection(f);
        const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize();
        const sx = cam.position.x + f.x * 0.6 + r.x * 0.16, sy = cam.position.y - 0.13 + f.y * 0.6, sz = cam.position.z + f.z * 0.6 + r.z * 0.16;
        const n = Math.min(3, e.ends.length);
        for (let i = 0; i < n; i++) {
          const tr = this.tracers[this.tracerNext]; this.tracerNext = (this.tracerNext + 1) % this.tracers.length;
          const a = tr.ln.geometry.attributes.position;
          a.setXYZ(0, sx, sy, sz); a.setXYZ(1, e.ends[i][0], e.ends[i][1], e.ends[i][2]); a.needsUpdate = true;
          tr.ln.visible = true; tr.t = 0.06;
        }
        break;
      }
      case 'impact':
        for (let i = 0; i < 4; i++) this.sparks.emit(e.x, e.y, e.z, (Math.random() - 0.5) * 2 + e.nx * 1.5, Math.random() * 2 + 0.5, (Math.random() - 0.5) * 2 + e.nz * 1.5, 0.35, 1, 0.8, 0.4);
        break;
      case 'zhit': {
        const n = e.kind === 'explosive' ? 3 : 5;
        for (let i = 0; i < n; i++) this.blood.emit(e.x, e.y, e.z, (Math.random() - 0.5) * 2.5, Math.random() * 2.2, (Math.random() - 0.5) * 2.5, 0.8 + Math.random() * 0.6, 0.45 + Math.random() * 0.2, 0.02, 0.02);
        break;
      }
      case 'kill':
        for (let i = 0; i < 14; i++) this.blood.emit(e.x, (e.y || 0) + 0.6 + Math.random() * 0.9, e.z, (Math.random() - 0.5) * 4, Math.random() * 3, (Math.random() - 0.5) * 4, 1.2, 0.4 + Math.random() * 0.2, 0.02, 0.02);
        break;
      case 'rise':
        for (let i = 0; i < 14; i++) this.blood.emit(e.x + (Math.random() - 0.5), e.y + 0.1, e.z + (Math.random() - 0.5), (Math.random() - 0.5) * 2, 1 + Math.random() * 2.5, (Math.random() - 0.5) * 2, 1.0, 0.3, 0.22, 0.12);
        break;
      case 'boardTear':
        for (let i = 0; i < 8; i++) this.blood.emit(e.x, 1.2 + Math.random() * 0.6, e.z, (Math.random() - 0.5) * 3, Math.random() * 2.5, (Math.random() - 0.5) * 3, 1.0, 0.42, 0.28, 0.14);
        break;
      case 'explosion': {
        const b = this.booms[this.boomNext]; this.boomNext = (this.boomNext + 1) % this.booms.length;
        b.t = b.dur; b.r = e.kind === 'ray' ? e.radius * 0.7 : e.radius * 0.55; b.mesh.position.set(e.x, Math.max(this.floorAt(e.x, e.z) + 0.4, e.y), e.z);
        b.mesh.material.color.setHex(e.kind === 'ray' ? 0x44ff77 : 0xff9a33); b.mesh.visible = true;
        const c = e.kind === 'ray' ? [0.3, 1, 0.5] : [1, 0.7, 0.3];
        for (let i = 0; i < 26; i++) this.sparks.emit(e.x, e.y, e.z, (Math.random() - 0.5) * 12, Math.random() * 8, (Math.random() - 0.5) * 12, 0.7, c[0], c[1], c[2]);
        this.fxFlash(e.x, Math.max(this.floorAt(e.x, e.z) + 1, e.y + 0.5), e.z, e.kind === 'ray' ? 0x44ff77 : 0xff8833, 180, 0.35);
        const d = Math.hypot(p.x - e.x, p.z - e.z); this.shake = Math.max(this.shake, clamp(0.05 * (1 - d / 14), 0, 0.05));
        break;
      }
      case 'hurt': this.shake = Math.max(this.shake, 0.03); break;
      case 'melee': this.vmMelee = 0.3; break;
      case 'revive': this.flash = 1; break;
    }
  }

  // ---------- zumbis ----------
  syncZombies(dt) {
    const g = this.game, seen = new Set();
    for (const z of g.zombies) {
      seen.add(z.id);
      let rig = this.rigs.get(z.id);
      if (!rig) {
        rig = this.freeRigs.pop() || buildZombieRig();
        styleZombie(rig, z); rig.visible = true; this.zGroup.add(rig); this.rigs.set(z.id, rig);
      }
      const sink = z.state === 'dead' && z.deadT > 2.3 ? (z.deadT - 2.3) * 0.7 : 0;
      rig.position.set(z.x, (z.y || 0) + (z.yOff || 0) - sink, z.z);
      rig.rotation.y = z.yaw;
      poseZombie(rig, z, dt);
    }
    for (const [id, rig] of this.rigs) {
      if (!seen.has(id)) { this.rigs.delete(id); this.zGroup.remove(rig); rig.visible = false; this.freeRigs.push(rig); }
    }
  }

  syncWorld(dt) {
    const g = this.game, m = g.map;
    for (const wv of this.winViews) {
      const b = wv.w.boards;
      if (b !== wv.shown) { wv.planks.forEach((pm, i) => { pm.visible = i < b; }); wv.shown = b; }
    }
    for (const dv of Object.values(this.doorViews)) {
      if (dv.d.open && !dv.open) { dv.open = true; dv.t = 0; }
      if (dv.open && dv.grp.visible) {
        dv.t += dt / 0.9; const k = Math.min(1, dv.t);
        dv.grp.position.y = dv.cy - k * k * (dv.hgt + 0.2);
        if (k >= 1) dv.grp.visible = false;
      }
    }
    // caixa misteriosa
    const bx = g.box;
    this.boxViews.forEach((bv, i) => {
      bv.grp.visible = i === bx.loc;
      if (i !== bx.loc) return;
      const open = bx.state === 'spinning' || bx.state === 'ready' || bx.state === 'leaving';
      const target = open ? -1.15 : 0;
      bv.lidPivot.rotation.x += (target - bv.lidPivot.rotation.x) * Math.min(1, dt * 8);
      bv.beam.visible = open; bv.glow.material.opacity = open ? 0.6 + 0.25 * Math.sin(this.time * 6) : 0;
      let show = null, y = 1.1;
      if (bx.state === 'spinning') { show = bx.display; y = 0.7 + Math.min(1, bx.t / bx.spinDur) * 0.6; }
      else if (bx.state === 'ready') { show = bx.display; y = 1.3 + Math.sin(this.time * 3) * 0.05; }
      if (bv.displayId !== show) {
        if (bv.display) bv.grp.remove(bv.display);
        bv.display = null; bv.displayId = show;
        if (show) { const gm = buildGun(show, true); gm.group.scale.setScalar(1.35); bv.display = gm.group; bv.grp.add(gm.group); }
      }
      if (bv.display) { bv.display.position.set(0, y, 0); bv.display.rotation.y = this.time * 1.8; }
      bv.bear.visible = bx.state === 'leaving' || (bx.state === 'spinning' && bx.teddy && bx.t > bx.spinDur * 0.85);
      if (bv.bear.visible) { bv.bear.position.set(0, 1.0 + Math.min(1, bx.t / 1.5) * 0.8, 0); bv.bear.rotation.y = this.time * 3; }
    });
    // projéteis e granadas
    this.projSprites.forEach((s, i) => {
      const pr = g.projectiles[i];
      if (pr) { s.visible = true; s.position.set(pr.x, pr.y, pr.z); const k = 0.8 + 0.25 * Math.sin(this.time * 40 + i); s.scale.set(k, k, 1); } else s.visible = false;
    });
    this.nadeMeshes.forEach((s, i) => {
      const gr = g.grenadesActive[i];
      if (gr) { s.visible = true; s.position.set(gr.x, gr.y, gr.z); } else s.visible = false;
    });
  }

  updateFx(dt) {
    this.blood.update(dt); this.sparks.update(dt);
    for (const t of this.tracers) { if (t.t > 0) { t.t -= dt; if (t.t <= 0) t.ln.visible = false; } }
    for (const b of this.booms) {
      if (b.t <= 0) continue;
      b.t -= dt; const k = 1 - Math.max(0, b.t) / b.dur;
      b.mesh.scale.setScalar(0.3 + b.r * Math.sqrt(k)); b.mesh.material.opacity = 0.85 * (1 - k);
      if (b.t <= 0) b.mesh.visible = false;
    }
    const p = this.game.player;
    for (const s of this.fogSprites) {
      const u = s.userData; u.ox += u.vx * dt; u.oz += u.vz * dt;
      if (u.ox > 14) u.ox = -14; if (u.ox < -14) u.ox = 14; if (u.oz > 14) u.oz = -14; if (u.oz < -14) u.oz = 14;
      s.position.set(p.x + u.ox, p.y + u.y, p.z + u.oz);
    }
  }

  // Ajuste dinâmico de resolução para manter a fluidez em celulares fracos
  adapt(fps) {
    this.adaptLow = fps < 38 ? (this.adaptLow || 0) + 1 : 0;
    this.adaptHigh = fps > 57 ? (this.adaptHigh || 0) + 1 : 0;
    const cur = this.gl.getPixelRatio(), max = Math.min(window.devicePixelRatio || 1, this.q.pixelRatio);
    if (this.adaptLow >= 3 && cur > 0.5) { this.gl.setPixelRatio(Math.max(0.5, cur - 0.1)); this.resize(); this.adaptLow = 0; }
    else if (this.adaptHigh >= 10 && cur < max) { this.gl.setPixelRatio(Math.min(max, cur + 0.05)); this.resize(); this.adaptHigh = 0; }
  }

  // ---------- quadro ----------
  frame(dt) {
    this.time += dt;
    const g = this.game, p = g.player, cam = this.camera;
    this.shake = Math.max(0, this.shake - dt * 0.12);
    const sh = this.shake;
    const bobY = p.moving ? Math.sin(this.vmBob * 1.0) * 0.015 * (p.sprinting ? 1.6 : 1) : 0;
    cam.position.set(p.x + (Math.random() - 0.5) * sh, p.y + PLAYER.eyeHeight + bobY + (Math.random() - 0.5) * sh, p.z + (Math.random() - 0.5) * sh);
    cam.rotation.y = p.yaw; cam.rotation.x = p.pitch;
    cam.rotation.z = g.state === 'dead' ? 0.25 : Math.sin(this.vmBob * 0.5) * 0.004 * (p.moving ? 1 : 0);
    if (g.state === 'dead') cam.position.y = Math.max(p.y + 0.35, cam.position.y - 1.2 * Math.min(1, (g.time - (this.deadAt ??= g.time)) * 0.7));
    else this.deadAt = undefined;
    const ads = p.ads; cam.fov = 74 - ads * 14 + (p.sprinting ? 4 : 0); cam.updateProjectionMatrix();

    this.updateLights(dt);
    if (g.map.kind === 'forest') updateForest(this, dt); else updateDecor(this, this.time);
    this.syncZombies(dt);
    this.syncWorld(dt);
    this.updateFx(dt);
    this.updateViewmodel(dt);

    const gl = this.gl;
    gl.clear();
    gl.render(this.scene, cam);
    if (g.state === 'playing') { gl.clearDepth(); gl.render(this.vmScene, this.vmCam); }
  }
}

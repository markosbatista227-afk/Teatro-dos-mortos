// Campo de fluxo (BFS a partir do jogador) para os zumbis perseguirem pelo mapa.

import { isSolidChar } from './map.js';
import { STEP_UP } from './config.js';

const NEIGH = [
  [1, 0], [-1, 0], [0, 1], [0, -1],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
];

export class Nav {
  constructor(map) {
    this.map = map;
    this.W = map.W; this.H = map.H;
    this.h = map.h;
    this.walk = new Uint8Array(this.W * this.H);
    this.dist = new Int16Array(this.W * this.H);
    this.queue = new Int32Array(this.W * this.H);
    this.lastCell = -1;
    this.dirty = true;
    this.refresh();
  }

  refresh() {
    const { W, H, map } = this;
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      this.walk[z * W + x] = isSolidChar(map.g[z][x]) ? 0 : 1;
    }
    this.dirty = true;
  }

  // Os dois pisos se ligam andando? (degrau pequeno o bastante)
  linked(a, b) { return Math.abs(this.h[a] - this.h[b]) <= STEP_UP; }

  // Passo entre duas células vizinhas (diagonal exige as duas ortogonais livres)
  canStep(x, z, nx, nz) {
    const { W } = this;
    const i = z * W + x, ni = nz * W + nx;
    if (!this.walk[ni] || !this.linked(i, ni)) return false;
    if (nx !== x && nz !== z) {
      const a = z * W + nx, b = nz * W + x;
      if (!this.walk[a] || !this.walk[b]) return false;
      if (!this.linked(i, a) || !this.linked(a, ni) || !this.linked(i, b) || !this.linked(b, ni)) return false;
    }
    return true;
  }

  isWalk(x, z) {
    if (x < 0 || x >= this.W || z < 0 || z >= this.H) return false;
    return this.walk[z * this.W + x] === 1;
  }

  // Recalcula o campo apenas quando o jogador troca de célula ou o mapa muda.
  update(px, pz) {
    let cx = Math.floor(px), cz = Math.floor(pz);
    if (!this.isWalk(cx, cz)) {
      let found = false;
      for (let r = 1; r < 3 && !found; r++) {
        for (let dz = -r; dz <= r && !found; dz++) for (let dx = -r; dx <= r; dx++) {
          if (this.isWalk(cx + dx, cz + dz)) { cx += dx; cz += dz; found = true; break; }
        }
      }
      if (!found) return;
    }
    const idx = cz * this.W + cx;
    if (!this.dirty && idx === this.lastCell) return;
    this.lastCell = idx; this.dirty = false;
    this.compute(cx, cz);
  }

  compute(sx, sz) {
    const { W, H, dist, queue, walk } = this;
    dist.fill(32767);
    let head = 0, tail = 0;
    const s = sz * W + sx;
    dist[s] = 0; queue[tail++] = s;
    while (head < tail) {
      const i = queue[head++];
      const x = i % W, z = (i / W) | 0;
      const d = dist[i] + 1;
      for (let k = 0; k < 8; k++) {
        const nx = x + NEIGH[k][0], nz = z + NEIGH[k][1];
        if (nx < 0 || nx >= W || nz < 0 || nz >= H) continue;
        const ni = nz * W + nx;
        if (dist[ni] <= d || !this.canStep(x, z, nx, nz)) continue;
        dist[ni] = d; queue[tail++] = ni;
      }
    }
  }

  // Retorna o centro da melhor célula vizinha para chegar ao jogador, ou null.
  next(x, z) {
    const { W, H, dist, walk } = this;
    const cx = Math.floor(x), cz = Math.floor(z);
    if (cx < 0 || cx >= W || cz < 0 || cz >= H) return null;
    let best = dist[cz * W + cx], bx = -1, bz = -1;
    for (let k = 0; k < 8; k++) {
      const nx = cx + NEIGH[k][0], nz = cz + NEIGH[k][1];
      if (nx < 0 || nx >= W || nz < 0 || nz >= H) continue;
      const ni = nz * W + nx;
      if (!this.canStep(cx, cz, nx, nz)) continue;
      if (dist[ni] < best) { best = dist[ni]; bx = nx; bz = nz; }
    }
    if (bx < 0) return null;
    return { x: bx + 0.5, z: bz + 0.5 };
  }

  // Visão direta entre dois pontos (com folga lateral para o raio do zumbi)
  lineClear(x0, z0, x1, z1, pad = 0.3) {
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return true;
    const ux = dx / len, uz = dz / len;
    const px = -uz * pad, pz = ux * pad;
    const { W } = this;
    let prev = this.h[Math.floor(z0) * W + Math.floor(x0)];
    for (let s = 0; s <= len; s += 0.3) {
      const x = x0 + ux * s, z = z0 + uz * s;
      const cx = Math.floor(x), cz = Math.floor(z);
      if (!this.isWalk(cx, cz)) return false;
      const hh = this.h[cz * W + cx];
      if (Math.abs(hh - prev) > STEP_UP) return false;
      prev = hh;
      for (const sg of [1, -1]) {
        const lx = Math.floor(x + px * sg), lz = Math.floor(z + pz * sg);
        if (!this.isWalk(lx, lz) || Math.abs(this.h[lz * W + lx] - hh) > STEP_UP) return false;
      }
    }
    return true;
  }
}

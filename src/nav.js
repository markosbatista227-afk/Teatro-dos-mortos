// Campo de fluxo (BFS a partir do jogador) para os zumbis perseguirem pelo mapa.

import { isSolidChar } from './map.js';

const NEIGH = [
  [1, 0], [-1, 0], [0, 1], [0, -1],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
];

export class Nav {
  constructor(map) {
    this.map = map;
    this.W = map.W; this.H = map.H;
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
        if (!walk[ni] || dist[ni] <= d) continue;
        if (k >= 4) { // diagonal: exige as duas ortogonais livres
          if (!walk[z * W + nx] || !walk[nz * W + x]) continue;
        }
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
      if (!walk[ni]) continue;
      if (k >= 4 && (!walk[cz * W + nx] || !walk[nz * W + cx])) continue;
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
    for (let s = 0; s <= len; s += 0.3) {
      const x = x0 + ux * s, z = z0 + uz * s;
      if (!this.isWalk(Math.floor(x), Math.floor(z))) return false;
      if (!this.isWalk(Math.floor(x + px), Math.floor(z + pz))) return false;
      if (!this.isWalk(Math.floor(x - px), Math.floor(z - pz))) return false;
    }
    return true;
  }
}

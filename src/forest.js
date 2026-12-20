// Mapa da Floresta Sombria (gerado a partir do desenho do jogador). Grade de 80x80 células de 1 m.
import { finalizeMap } from './map.js';

const RAW = [
  'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWW',
  'MMMMMMMMMGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWW',
  'MMMMMMMMGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWW',
  'MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWW',
  'MMMMMMMGGGGGGGGGMMRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWRRRRRWWWW',
  'MMMMMMGGGGGGGGGGGRRRRMMMMMMMMMMMMMGGGGGGMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWRRRRWWWWW',
  'MMMMMRGGGGGGGGGGGGRRRRMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMMWWWWWWWWWWWWWWWWBBBBBBBWWWW',
  'MMMMRRGGGGGGGGGGGGGRRRMMMMMMMMMMMGGGGGGGGGGMMMMMMMMMWWWWWWWWWWWWWWBBBBBBBBBBWWWW',
  'MMMRRRGGGGGGGGGGGGGGRRGGMMMMMMMMGGGGGGGGGGGGMMMMMMWWWWWWWWWWWWWBBBBBBBBBBBBBWWWW',
  'MMMRRGGGGGGGGGGGGGGGGGGGGGMMMMMMGGGGMMMGGGGGGGMMWWWWRRRRRWWWWBBBBBBBBBBBBBBBWWWW',
  'MMRRRGGGGGGGGGGGGGGGGGGGGGGMMMMGGGGMMMMMMGGGGGGWWWWRRRRRBBBBBBBBBBBBBBBBBBBBWWWW',
  'MMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMGGGGMMMMMMGGGGGGGWBBRRBBBBBBBBBBBBBBBBBBBBBBBWWWW',
  'MMMMMMGGGGGGGGGGGGGGGMMGGGGGGMMGGGGMMMMMMMGGGBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBWWWW',
  'MMMMMMGGGGGGGGGGGGGGMMMMGGGGGMMGGGMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWBBWWWWW',
  'MMMMMMGGGGGGGGGGGGGMMMMMGGGGGGGGGGMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWBBBWWWWW',
  'MMMMMMGGGGGGGGGGGGMMMMMMGGGGGGGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWBBBWWWWW',
  'MMMMMMGGGGGGGGGGGGMMMMMGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW',
  'MMMMMMGGGGGGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW',
  'MMMMMGGGMMGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBWWWWWW',
  'MMMMMGGMMMGGGGGMMMMMGGGGGGMMMGGGGMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBWWWWWW',
  'MMMMGGGMMGGGGGMMMMMMGGGGGGGMGGGGMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBBWWWWW',
  'MMMMGGGMMGGGMMMMMMMMGGGGGGGGGGGGMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRWWBBBBWWWWW',
  'MMMGGGGMGGGMMMMMMMMMGGGGGGGGGGGMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWBBBBBWWWWW',
  'MMGGGGGGGGGMMMMMMMMMMGGGGGGGGMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW',
  'MMGGGGGGGGGMMMMMMMMMMMGGGGGMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW',
  'MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW',
  'MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW',
  'MMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW',
  'MMMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW',
  'MMMMMGGGGGGGGMMMMMMMMMMMMMMMMMMMMWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBWWWWW',
  'MMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW',
  'MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBGGGMMMMM',
  'MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWMGGGGMMMMM',
  'MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMGGGGMMMMM',
  'MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWMMMGGGGGGMMMM',
  'MMMMMMMMMGGGGGMMMMMMMMMMMMMBBBBBWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMMGGGGGGGMMMM',
  'MMMMMMMMMGGGGGMMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGMMM',
  'MMMMMMMMMGGGGGMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGGGMM',
  'MMMMMMMMMGGGGGMMMMMMMMMMBBBBBBBWWWWWWWWWWWWWWWWWWBBBBBBRRWWWWWWMMMGGGGGGGGGGGGRR',
  'MMMMMMMMMGGGGGMMMMMMMMMBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWMMGGGGGGGGGGGGGRR',
  'MMMMMMMMMGGGGGMMMMMMWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWMMMGGGGGGGGGGGGGRR',
  'WWWMMMMMMGGGGGMMMWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWMMMMGGGGGGGGGGGGGR',
  'WWWWWWMBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMGGGGGGGGGG',
  'WWWWWWBBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGGGG',
  'WWWWWBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGMMM',
  'WWWWBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM',
  'WWRRBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM',
  'WRRRBBBBBBBBBBBBWWWWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMGGGGGGMMMMM',
  'WRRRBBBBBBBBBBBBBWWWWBBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBBWWWWMMGGGGGGGGGGGGGMMMMM',
  'WRRRBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBBBBBWGGGGGGGGGGGGGGGGGGMMMM',
  'WWWBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMMM',
  'WWWBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM',
  'WWWBBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM',
  'WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMM',
  'WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMM',
  'WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMGGGGGGGGGGGGGGGMM',
  'WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMMMGGGGGGGGGGGGGGMM',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGMMGGGGGGGGM',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMMGGGGMMMMMGGGGGGG',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGG',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGGMMMMMMMGGGGGG',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMGGGGMMMMMMGGGGGGG',
  'WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGGM',
  'WWWBBBBBBBBBBBBWWWWWWWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGMMMMMMMGGGMMMMMMMGGGGGMM',
  'WWWWRRRRBBBBBBBBBBBBWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGGGGMMMMMGGGGMMMMMGGGGGGMM',
  'WWWWRRRRWBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWMMMMMMMMMGGGGGGGGGMMMGGGGMMMMGGGGGGRRM',
  'WWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBMMMMMMMMMMMMMMMMMMGGGGGGGGGGGMGGGGGGMMGGGGGGRRRM',
  'WWWWWWWWWBBBBBBBBBBBBBBBBBBGGGGGMMMMMMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGGGGRRRM',
  'WWWWWWWWWWBBBBBBWWWWWWWWWMGGGGGGMMMMMMMMMMMMMMMMGGGGGGMMMGGGGGGGGGGGGGGGGGGGRRRM',
  'WWWWWWWWWWWWWWWWWWWWWWWWMMMGGGGGGMMMMMMMMMMMMMMGGGGGGMMMMMGGGGGGGGGGGGGGGGGGGRMM',
  'WWWWWWWWWWWWWWWWWWWWWWMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGGMMM',
  'WWWWWWWWWWWWWWWWWWWWMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGMMMM',
  'WWWWWWWWWWWWWWWWWWWMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGGMMMMM',
  'WWWWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGMMMMMM',
  'WWWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGGGGMMMMMMMMMGGGGGGGGGGGMMMMMMMM',
  'WWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMGRRRRRGMMMMMMMMMMM',
  'WWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGRMMMMMMMMMMMRRRRRMMMMMMMMMMMM',
  'WWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGRRRMMMMMMMMMMMRRRMMMMMMMMMMMMM',
  'WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGRRRRMMMMMMMMMMMMMMMMMMMMMMMMMMM',
  'WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGRRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
];

export const KIND = { OPEN: 1, TUNNEL: 2, MOUNT: 3, TREE: 4 };
const S = 1.5;                       // escala do mapa em relação ao desenho
const W = Math.round(80 * S), H = Math.round(80 * S);
const sc = (v) => Math.round(v * S);
const DIRS4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// Portas: retângulos (x0,z0,x1,z1 inclusivos); só células andáveis viram porta
const DOOR_RECTS = {
  A: [23, 43, 25, 44], B: [30, 60, 34, 61], C: [9, 38, 13, 39], D: [41, 10, 47, 11],
  E: [58, 49, 59, 54], F: [71, 32, 74, 33], G: [26, 68, 32, 69],
};
export const FOREST_DOOR_NAMES = {
  A: 'Trilha do Riacho', B: 'Clareira Sul', C: 'Caverna Oeste', D: 'Boca da Gruta',
  E: 'Túnel Leste', F: 'Passagem do Oval', G: 'Túnel Profundo',
};

function hash(x, z) { let n = (x * 374761393 + z * 668265263) | 0; n = (n ^ (n >> 13)) * 1274126177; return (((n ^ (n >> 16)) >>> 0) % 10000) / 10000; }

function terrain(x, z) {
  let v = 1.0 * Math.sin(x * 0.11 + 0.6) * Math.cos(z * 0.085)
    + 0.55 * Math.sin((x + z) * 0.13 + 1.3)
    + 0.35 * Math.cos(x * 0.2 - z * 0.17)
    + 1.7 * Math.exp(-((x - 52) ** 2 + (z - 24) ** 2) / 90)
    + 1.3 * Math.exp(-((x - 9) ** 2 + (z - 56) ** 2) / 70)
    - 1.1 * Math.exp(-((x - 72) ** 2 + (z - 20) ** 2) / 120)
    + 1.2 * Math.exp(-((x - 40) ** 2 + (z - 53) ** 2) / 60);
  return v;
}

export function buildForest() {
  // 1) tipos de célula a partir do desenho
  const kind = new Uint8Array(W * H);
  const idx = (x, z) => z * W + x;
  const rawKind = (ch) => ch === 'B' ? KIND.OPEN : ch === 'G' ? KIND.TUNNEL : ch === 'M' ? KIND.MOUNT : KIND.TREE;
  const isR = new Uint8Array(W * H);
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = RAW[Math.min(79, Math.floor(z / S))][Math.min(79, Math.floor(x / S))];
    if (ch === 'R') { isR[idx(x, z)] = 1; continue; }
    kind[idx(x, z)] = rawKind(ch);
  }
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (!isR[idx(x, z)]) continue;
    const cnt = [0, 0, 0, 0, 0];
    for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) {
      const nx = x + dx, nz = z + dz;
      if (nx < 0 || nz < 0 || nx >= W || nz >= H || isR[idx(nx, nz)]) continue;
      cnt[kind[idx(nx, nz)]]++;
    }
    kind[idx(x, z)] = cnt[KIND.TUNNEL] > cnt[KIND.OPEN] ? KIND.TUNNEL : (cnt[KIND.OPEN] + cnt[KIND.TUNNEL] > 0 ? KIND.OPEN : KIND.TREE);
  }
  { // caminhos mais largos: expande as células andáveis em 1 célula
    const src = kind.slice();
    for (let z = 1; z < H - 1; z++) for (let x = 1; x < W - 1; x++) {
      if (src[idx(x, z)] <= KIND.TUNNEL) continue;
      let o = 0, t = 0;
      for (const [dx, dz] of DIRS4) { const k = src[idx(x + dx, z + dz)]; if (k === KIND.OPEN) o++; else if (k === KIND.TUNNEL) t++; }
      if (o + t > 0) kind[idx(x, z)] = t > o ? KIND.TUNNEL : KIND.OPEN;
    }
  }
  for (let i = 0; i < W; i++) for (const [x, z] of [[i, 0], [i, H - 1], [0, i], [W - 1, i]]) {
    if (kind[idx(x, z)] <= KIND.TUNNEL) kind[idx(x, z)] = KIND.MOUNT;
  }
  const walk = (x, z) => x >= 0 && z >= 0 && x < W && z < H && kind[idx(x, z)] <= KIND.TUNNEL;

  // 2) altura do terreno (suave, com inclinação limitada para dar para subir andando)
  const h = new Float32Array(W * H);
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) h[idx(x, z)] = terrain((x + 0.5) / S, (z + 0.5) / S) * 1.3;
  for (let pass = 0; pass < 40; pass++) {
    let changed = false;
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) for (const [dx, dz] of [[1, 0], [0, 1]]) {
      const nx = x + dx, nz = z + dz; if (nx >= W || nz >= H) continue;
      const a = idx(x, z), b = idx(nx, nz), d = h[b] - h[a], lim = 0.22;
      if (Math.abs(d) > lim) { const e = (Math.abs(d) - lim) / 2 * Math.sign(d); h[a] += e; h[b] -= e; changed = true; }
    }
    if (!changed) break;
  }

  // 3) grade de caracteres
  const g = [];
  for (let z = 0; z < H; z++) { const row = []; for (let x = 0; x < W; x++) row.push(walk(x, z) ? '.' : '#'); g.push(row); }

  // portas
  for (const [letter, [a0, b0, a1, b1]] of Object.entries(DOOR_RECTS)) {
    const x0 = sc(a0) - 1, z0 = sc(b0) - 1, x1 = sc(a1 + 1) + 0, z1 = sc(b1 + 1) + 0;
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (walk(x, z)) g[z][x] = letter;
  }

  // 4) spawns (marcas vermelhas): componentes conectados
  const seen = new Uint8Array(W * H), spawns = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (!isR[idx(x, z)] || seen[idx(x, z)]) continue;
    const st = [[x, z]], cells = []; seen[idx(x, z)] = 1;
    while (st.length) {
      const [cx, cz] = st.pop(); cells.push([cx, cz]);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const nx = cx + dx, nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= W || nz >= H || !isR[idx(nx, nz)] || seen[idx(nx, nz)]) continue;
        seen[idx(nx, nz)] = 1; st.push([nx, nz]);
      }
    }
    let sx = 0, sz = 0; for (const [cx, cz] of cells) { sx += cx; sz += cz; }
    sx /= cells.length; sz /= cells.length;
    let best = null, bd = 1e9;
    for (const [cx, cz] of cells) {
      if (!walk(cx, cz) || g[cz][cx] !== '.' || cx < 2 || cz < 2 || cx > W - 3 || cz > H - 3) continue;
      const d = (cx - sx) ** 2 + (cz - sz) ** 2; if (d < bd) { bd = d; best = [cx, cz]; }
    }
    if (best) spawns.push({ x: best[0] + 0.5, z: best[1] + 0.5, size: cells.length });
  }

  // 5) objetos: compras na parede, perks, caixas, munição, início
  const taken = new Set();
  const nearTaken = (x, z) => { for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) if (taken.has((x + dx) + ',' + (z + dz))) return true; return false; };
  const nearSpawn = (x, z) => spawns.some(s => Math.hypot(s.x - x - 0.5, s.z - z - 0.5) < 5);
  const isDoorCh = (c) => c >= 'A' && c <= 'G';
  const doorNear = (x, z) => { for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) { const c = g[z + dz]?.[x + dx]; if (c && isDoorCh(c)) return true; } return false; };
  const search = (tx, tz, test) => {
    for (let r = 0; r < 14; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
      const x = tx + dx, z = tz + dz;
      if (x < 3 || z < 3 || x > W - 4 || z > H - 4) continue;
      if (test(x, z)) return [x, z];
    }
    throw new Error('sem lugar para ' + tx + ',' + tz);
  };
  const walkN = (x, z) => DIRS4.reduce((n, [dx, dz]) => n + (g[z + dz][x + dx] === '.' ? 1 : 0), 0);
  const wallN = (x, z) => DIRS4.reduce((n, [dx, dz]) => n + (g[z + dz][x + dx] === '#' ? 1 : 0), 0);
  const placeWall = (ch, tx, tz) => {
    const [x, z] = search(tx, tz, (x, z) => g[z][x] === '#' && walkN(x, z) === 1 && !nearTaken(x, z) && !nearSpawn(x, z) && !doorNear(x, z)
      && DIRS4.every(([dx, dz]) => { const c = g[z + dz][x + dx]; return !(c === '.' && DIRS4.every(([ex, ez]) => g[z + dz + ez]?.[x + dx + ex] !== '#' || true) && walkN(x + dx, z + dz) < 3); }));
    g[z][x] = ch; taken.add(x + ',' + z);
  };
  const placeStand = (ch, tx, tz) => {
    const [x, z] = search(tx, tz, (x, z) => g[z][x] === '.' && wallN(x, z) >= 1 && walkN(x, z) >= 2 && !nearTaken(x, z) && !nearSpawn(x, z) && !doorNear(x, z)
      && DIRS4.every(([dx, dz]) => g[z + dz][x + dx] !== '.' || walkN(x + dx, z + dz) >= 2));
    g[z][x] = ch; taken.add(x + ',' + z);
  };
  // Zona 0: sudoeste (início)
  placeWall('1', sc(3), sc(56)); placeWall('2', sc(16), sc(54)); placeWall('9', sc(15), sc(60)); placeStand('z', sc(5), sc(60)); placeStand('b', sc(14), sc(50));
  // Zona 1: arena central, trilhas e oval
  placeWall('3', sc(30), sc(36)); placeWall('4', sc(48), sc(13)); placeWall('5', sc(63), sc(36)); placeStand('u', sc(40), sc(31)); placeStand('b', sc(60), sc(26)); placeStand('k', sc(52), sc(44)); placeStand('k', sc(70), sc(12));
  // Zona 2: caverna oeste
  placeWall('6', sc(10), sc(15)); placeStand('x', sc(37), sc(8)); placeStand('b', sc(28), sc(15));
  // Zona 3: túneis leste/sul
  placeWall('7', sc(70), sc(60)); placeWall('8', sc(73), sc(70)); placeStand('y', sc(55), sc(72)); placeStand('b', sc(66), sc(52)); placeStand('k', sc(62), sc(70));
  g[sc(56)][sc(8)] = 'S';

  // 6) finaliza (zonas, portas, compras...)
  const m = finalizeMap(g, W, H, { h, lamps: [] });
  m.kind = 'forest'; m.name = 'Floresta Sombria'; m.smooth = true;
  m.cellKind = kind;
  for (const d of Object.values(m.doors)) {
    d.name = FOREST_DOOR_NAMES[d.letter];
    let lo = 99, hi = -99; for (const c of d.cells) { lo = Math.min(lo, h[idx(c.x, c.z)]); hi = Math.max(hi, h[idx(c.x, c.z)]); }
    d.base = lo - 0.4; d.top = hi + 4.2;
  }
  // alturas absolutas do topo dos sólidos e dos tetos dos túneis
  const dw = new Int16Array(W * H).fill(-1), dsky = new Int16Array(W * H).fill(-1);
  const bfs = (src, dist, pass) => {
    const q = [];
    for (let i = 0; i < W * H; i++) if (src(i)) { dist[i] = 0; q.push(i); }
    for (let qi = 0; qi < q.length; qi++) {
      const i = q[qi], x = i % W, z = (i / W) | 0;
      for (const [dx, dz] of DIRS4) {
        const nx = x + dx, nz = z + dz; if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
        const j = idx(nx, nz); if (dist[j] >= 0 || !pass(j)) continue;
        dist[j] = dist[i] + 1; q.push(j);
      }
    }
  };
  bfs(i => kind[i] <= KIND.TUNNEL, dw, () => true);
  bfs(i => kind[i] === KIND.OPEN, dsky, i => kind[i] !== KIND.OPEN);
  m.depthWalk = dw; m.depthSky = dsky;
  const wt = new Float32Array(W * H), roof = new Float32Array(W * H), mtop = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const x = i % W, z = (i / W) | 0, n = hash(x, z);
    const d = Math.max(0, dsky[i]);
    mtop[i] = h[i] + 5.5 + Math.min(d, 8) * 1.15 + Math.round(n * 3) * 0.5;
    if (kind[i] === KIND.TUNNEL) roof[i] = h[i] + 4.4;
    const ch = g[z][x];
    if (kind[i] === KIND.MOUNT) wt[i] = mtop[i];
    else if (kind[i] === KIND.TREE) wt[i] = h[i] + 4.6;
    if (ch >= 'A' && ch <= 'G') wt[i] = h[i] + 4.2;
    if (ch >= '1' && ch <= '9') wt[i] = h[i] + 3.4;
  }
  m.wt = wt; m.roof = roof; m.mtop = mtop;
  // altura contínua (interpolação bilinear entre centros de células)
  m.hAtF = (x, z) => {
    const u = Math.max(0, Math.min(W - 1.001, x - 0.5)), v = Math.max(0, Math.min(H - 1.001, z - 0.5));
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j;
    const a = h[j * W + i], b = h[j * W + i + 1], c = h[(j + 1) * W + i], d = h[(j + 1) * W + i + 1];
    return a + (b - a) * fu + (c - a) * fv + (a - b - c + d) * fu * fv;
  };
  // spawns como "janelas" especiais
  for (const s of spawns) {
    const zone = m.zoneAt(Math.floor(s.x), Math.floor(s.z));
    m.windows.push({ id: m.windows.length, kind: 'spawn', cells: [], n: { x: 0, z: 1 }, t: { x: -1, z: 0 }, cx: s.x, cz: s.z, width: 3, zone, boards: 6, attackers: 0, fh: m.hAtF(s.x, s.z) });
  }
  m.spawns = spawns;
  // lampiões ao longo das trilhas e túneis
  const lamps = [];
  for (let z = 6; z < H - 4; z += 4) for (let x = 6; x < W - 4; x += 4) {
    if (!walk(x, z) || g[z][x] !== '.' || wallN(x, z) < 0) continue;
    if (!DIRS4.some(([dx, dz]) => g[z + dz][x + dx] === '#')) continue;       // junto a uma borda
    if (lamps.some(l => Math.hypot(l.x - x, l.z - z) < 12)) continue;
    const tun = kind[idx(x, z)] === KIND.TUNNEL, gy = h[idx(x, z)];
    lamps.push({ x: x + 0.5, y: gy + (tun ? 3.0 : 3.1), z: z + 0.5, color: tun ? 0xffa458 : 0xa9c8ff, i: tun ? 1.5 : 1.35, d: 26, pole: gy, tunnel: tun });
  }
  for (const s of spawns) lamps.push({ x: s.x, y: m.hAtF(s.x, s.z) + 0.6, z: s.z, color: 0x7dff9a, i: 0.8, d: 11, pole: null, tunnel: false });
  m.lamps = lamps;
  return m;
}

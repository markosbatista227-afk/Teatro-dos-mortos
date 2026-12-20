// Mapa do "Teatro Abandonado" (original, inspirado na atmosfera de um teatro em ruínas).
// O mapa é uma grade de 1m x 1m. Eixo X = leste, eixo Z = sul. Altura = eixo Y.
//
// Legenda:
//  '#' parede   '.' piso   'T' palco   ' ' exterior
//  'w' janela barricada (parede com abertura)
//  'A'..'G' portas compráveis
//  'q' poltrona   'c' balcão/caixote   'S' início do jogador
//  '1'..'9' armas na parede (9 = granadas)
//  'u' Juggernog  'x' Speed Cola  'y' Double Tap  'z' Quick Revive
//  'b' possível local da Caixa Misteriosa   'k' caixa de munição

import { DOOR_PRICES, DOOR_NAMES } from './config.js';

export const MAP_W = 60;
export const MAP_H = 46;

export const WALLBUY_DEFS = {
  '1': { weapon: 'olympia' },
  '2': { weapon: 'm14' },
  '3': { weapon: 'mp40' },
  '4': { weapon: 'mp5k' },
  '5': { weapon: 'ak74u' },
  '6': { weapon: 'stakeout' },
  '7': { weapon: 'galil' },
  '8': { weapon: 'commando' },
  '9': { grenades: true },
};

export const PERK_CHARS = { u: 'jug', x: 'speed', y: 'dtap', z: 'qr' };

const DIRS4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function isDoorChar(ch) { return ch >= 'A' && ch <= 'G'; }
export function isDigitChar(ch) { return ch >= '1' && ch <= '9'; }

// Caracteres que bloqueiam o movimento
export function isSolidChar(ch) {
  if (ch === '.' || ch === 'T' || ch === 'S') return false;
  return true; // tudo o mais (parede, janela, porta, móveis, máquinas, exterior)
}

// Altura de bloqueio (para tiros / projéteis)
export function charHeight(ch) {
  switch (ch) {
    case '#': return 4.5;
    case 'q': return 1.0;
    case 'c': return 1.1;
    case 'b': return 0.9;
    case 'k': return 1.0;
    case 'u': case 'x': case 'y': case 'z': return 2.1;
    case ' ': return 0;
    default:
      if (isDoorChar(ch)) return 4.5;
      if (isDigitChar(ch)) return 4.5;
      return 0;
  }
}

export function buildMap() {
  const W = MAP_W, H = MAP_H;
  const g = Array.from({ length: H }, () => Array(W).fill(' '));
  const set = (x, z, c) => { if (x >= 0 && x < W && z >= 0 && z < H) g[z][x] = c; };
  const fill = (x0, z0, x1, z1, c) => {
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) set(x, z, c);
  };

  // Salas (retângulos externos, paredes compartilhadas)
  const rooms = [
    [22, 33, 37, 44], // foyer (início)
    [3, 33, 22, 44],  // bar
    [37, 33, 56, 44], // sala de projeção / bilheteria
    [11, 4, 48, 33],  // teatro (plateia + palco)
    [2, 4, 11, 24],   // bastidores esquerdo
    [48, 4, 57, 24],  // bastidores direito
    [4, 24, 9, 33],   // corredor esquerdo
    [50, 24, 55, 33], // corredor direito
  ];
  rooms.forEach(r => fill(r[0], r[1], r[2], r[3], '#'));
  rooms.forEach(r => fill(r[0] + 1, r[1] + 1, r[2] - 1, r[3] - 1, '.'));

  // Aberturas livres entre corredores e salas
  fill(5, 33, 8, 33, '.');
  fill(51, 33, 54, 33, '.');

  // Portas
  fill(22, 38, 22, 40, 'A');
  fill(37, 38, 37, 40, 'B');
  fill(28, 33, 31, 33, 'C');
  fill(11, 14, 11, 16, 'D');
  fill(48, 7, 48, 9, 'E');   // no nível do palco
  fill(5, 24, 8, 24, 'F');
  fill(51, 24, 54, 24, 'G');

  // Palco
  fill(12, 5, 47, 13, 'T');

  // Arquibancada: uma fileira de poltronas por degrau. Corredores laterais (x=27, x=32)
  // e escadaria central (x=28..31) em direção ao palco.
  for (let z = 17; z <= 31; z += 2) {
    fill(14, z, 26, z, 'q');
    fill(33, z, 45, z, 'q');
  }

  // Pilares junto ao fosso da plateia
  fill(19, 15, 20, 16, '#');
  fill(39, 15, 40, 16, '#');

  // Balcões e caixotes
  fill(26, 37, 33, 37, 'c');            // bilheteria do foyer
  fill(7, 39, 15, 39, 'c');             // balcão do bar
  fill(44, 38, 46, 39, 'c');            // caixotes sala de projeção
  fill(50, 41, 51, 42, 'c');
  fill(14, 6, 15, 6, 'c');              // caixotes do palco
  fill(44, 6, 45, 6, 'c');
  fill(33, 9, 34, 9, 'c');

  // Divisórias dos camarins (bastidores). O camarim esquerdo (z 12..18) fica rebaixado
  // e só se entra por ele pela porta D, descendo a escadinha.
  fill(3, 11, 10, 11, '#');
  fill(3, 19, 10, 19, '#');
  fill(11, 6, 11, 8, '.');              // lado esquerdo do palco abre para os bastidores
  fill(50, 11, 54, 11, '#');
  fill(49, 19, 53, 19, '#');

  // Janelas
  const windows = [
    // foyer
    [26, 44], [27, 44], [32, 44], [33, 44],
    // bar
    [3, 37], [3, 38], [8, 44], [9, 44], [15, 44], [16, 44],
    // sala de projeção
    [56, 37], [56, 38], [42, 44], [43, 44], [49, 44], [50, 44],
    // teatro (atrás do palco)
    [20, 4], [21, 4], [22, 4], [37, 4], [38, 4], [39, 4],
    // bastidores esquerdo
    [2, 8], [2, 9], [2, 22], [2, 23], [5, 4], [6, 4],
    // bastidores direito
    [57, 8], [57, 9], [57, 18], [57, 19], [51, 4], [52, 4],
    // corredores
    [4, 28], [4, 29], [55, 28], [55, 29],
  ];
  windows.forEach(([x, z]) => set(x, z, 'w'));

  // Armas na parede
  set(24, 44, '1'); // Olympia (foyer)
  set(35, 44, '2'); // M14 (foyer)
  set(12, 44, '3'); // MP40 (bar)
  set(46, 44, '4'); // MP5K (projeção)
  set(29, 4, '5');  // AK-74u (palco)
  set(57, 13, '6'); // Stakeout (bastidores dir.)
  set(2, 13, '7');  // Galil (bastidores esq.)
  set(56, 41, '8'); // Commando (projeção)
  set(30, 44, '9'); // granadas (foyer)

  // Perks
  set(23, 36, 'z'); // Quick Revive (foyer)
  set(12, 9, 'u');  // Juggernog (palco, esq.)
  set(3, 21, 'x');  // Speed Cola (bastidores esq.)
  set(56, 21, 'y'); // Double Tap (bastidores dir.)

  // Caixas de munição
  set(36, 35, 'k');
  set(47, 28, 'k');

  // Locais possíveis da Caixa Misteriosa
  set(4, 35, 'b');   // bar
  set(54, 35, 'b');  // projeção
  set(10, 6, 'b');   // bastidores esq.
  set(46, 20, 'b');  // plateia, lado direito do palco (sem poltrona)

  // Início do jogador
  set(30, 40, 'S');

  return finalizeMap(g, W, H);
}

export function finalizeMap(g, W, H, opts = {}) {
  const at = (x, z) => (x < 0 || x >= W || z < 0 || z >= H) ? ' ' : g[z][x];
  const isZoneCell = (ch) => {
    if (ch === ' ' || ch === '#' || ch === 'w') return false;
    if (isDoorChar(ch) || isDigitChar(ch)) return false;
    return true;
  };

  // Zonas = regiões conectadas separadas por portas
  const zoneId = new Int8Array(W * H).fill(-1);
  let zoneCount = 0;
  for (let z = 0; z < H; z++) {
    for (let x = 0; x < W; x++) {
      if (!isZoneCell(g[z][x]) || zoneId[z * W + x] >= 0) continue;
      const id = zoneCount++;
      const stack = [[x, z]];
      zoneId[z * W + x] = id;
      while (stack.length) {
        const [cx, cz] = stack.pop();
        for (const [dx, dz] of DIRS4) {
          const nx = cx + dx, nz = cz + dz;
          if (nx < 0 || nx >= W || nz < 0 || nz >= H) continue;
          if (zoneId[nz * W + nx] >= 0 || !isZoneCell(g[nz][nx])) continue;
          zoneId[nz * W + nx] = id;
          stack.push([nx, nz]);
        }
      }
    }
  }
  const zoneAt = (x, z) => (x < 0 || x >= W || z < 0 || z >= H) ? -1 : zoneId[z * W + x];

  // Relevo: altura do piso de cada célula (m). Paredes e exterior ficam em 0.
  const rawH = (x, z) => {
    if (x >= 3 && x <= 11 && z >= 12 && z <= 18) {            // camarim esquerdo (escadinha de 4 degraus)
      if (x === 11) return -1.6;
      return Math.max(-2.8, -1.9 - (10 - x) * 0.3);
    }
    if (x >= 28 && x <= 31 && z >= 10 && z <= 13) return -0.45 * (z - 10);   // escada do palco
    if (x >= 12 && x <= 47 && z >= 14 && z <= 32) return -0.2 * Math.floor((32 - z) / 2); // arquibancada
    return 0;
  };
  const h = opts.h || new Float32Array(W * H);
  if (!opts.h) for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = g[z][x];
    h[z * W + x] = (ch === ' ' || ch === '#' || ch === 'w' || isDigitChar(ch)) ? 0 : rawH(x, z) || 0;
  }
  const hAt = (x, z) => (x < 0 || x >= W || z < 0 || z >= H) ? 0 : h[z * W + x];

  // Portas
  const doors = {};
  for (let z = 0; z < H; z++) {
    for (let x = 0; x < W; x++) {
      const ch = g[z][x];
      if (!isDoorChar(ch)) continue;
      const d = doors[ch] || (doors[ch] = {
        letter: ch, cells: [], price: DOOR_PRICES[ch], name: DOOR_NAMES[ch], open: false, zones: new Set(),
      });
      d.cells.push({ x, z });
      for (const [dx, dz] of DIRS4) {
        const zn = zoneAt(x + dx, z + dz);
        if (zn >= 0) d.zones.add(zn);
      }
    }
  }
  for (const d of Object.values(doors)) {
    d.zones = [...d.zones];
    const xs = d.cells.map(c => c.x), zs = d.cells.map(c => c.z);
    d.rect = { x0: Math.min(...xs), x1: Math.max(...xs) + 1, z0: Math.min(...zs), z1: Math.max(...zs) + 1 };
    d.cx = (d.rect.x0 + d.rect.x1) / 2; d.cz = (d.rect.z0 + d.rect.z1) / 2;
    d.vertical = (d.rect.z1 - d.rect.z0) > (d.rect.x1 - d.rect.x0);
    d.base = hAt(d.cells[0].x, d.cells[0].z);
  }

  // Janelas (agrupa células contíguas com a mesma normal)
  const winCells = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (g[z][x] !== 'w') continue;
    let n = null;
    for (const [dx, dz] of DIRS4) {
      if (at(x + dx, z + dz) === ' ' && isZoneCell(at(x - dx, z - dz))) { n = { x: dx, z: dz }; break; }
    }
    if (n) winCells.push({ x, z, n });
  }
  const windows = [];
  const used = new Set();
  for (const wc of winCells) {
    const key = wc.x + ',' + wc.z;
    if (used.has(key)) continue;
    const group = [wc];
    used.add(key);
    // expande ao longo da tangente
    const tx = Math.abs(wc.n.z), tz = Math.abs(wc.n.x);
    for (const sgn of [1, -1]) {
      let cx = wc.x + sgn * tx, cz = wc.z + sgn * tz;
      for (;;) {
        const k = cx + ',' + cz;
        const found = winCells.find(o => o.x === cx && o.z === cz && o.n.x === wc.n.x && o.n.z === wc.n.z);
        if (!found || used.has(k)) break;
        used.add(k); group.push(found);
        cx += sgn * tx; cz += sgn * tz;
      }
    }
    const cx = group.reduce((s, c) => s + c.x + 0.5, 0) / group.length;
    const cz = group.reduce((s, c) => s + c.z + 0.5, 0) / group.length;
    const inside = { x: wc.x - wc.n.x, z: wc.z - wc.n.z };
    windows.push({
      id: windows.length, cells: group, n: wc.n, t: { x: -wc.n.z, z: wc.n.x },
      cx, cz, width: group.length, zone: zoneAt(inside.x, inside.z), boards: 6, attackers: 0,
      fh: hAt(inside.x, inside.z),
    });
  }

  // Compras na parede, perks, caixa, munição
  const wallbuys = [], perks = [], boxLocs = [], crates = [];
  let start = { x: 30.5, z: 40.5 };
  const floorFace = (x, z) => {
    for (const [dx, dz] of DIRS4) if (isZoneCell(at(x + dx, z + dz))) return { x: dx, z: dz };
    return { x: 0, z: 1 };
  };
  const wallFace = (x, z) => { // direção do rosto da máquina (oposto à parede)
    for (const [dx, dz] of DIRS4) {
      if (at(x + dx, z + dz) === '#') return { x: -dx, z: -dz };
    }
    return { x: 0, z: 1 };
  };
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = g[z][x];
    if (isDigitChar(ch)) {
      const def = WALLBUY_DEFS[ch];
      const face = floorFace(x, z);
      wallbuys.push({
        id: wallbuys.length, ch, x, z, face, weapon: def.weapon || null, grenades: !!def.grenades,
        px: x + 0.5 + face.x * 0.62, pz: z + 0.5 + face.z * 0.62, zone: zoneAt(x + face.x, z + face.z),
        fh: hAt(x + face.x, z + face.z),
      });
    } else if (PERK_CHARS[ch]) {
      const face = wallFace(x, z);
      perks.push({ perk: PERK_CHARS[ch], x, z, face, cx: x + 0.5, cz: z + 0.5, zone: zoneAt(x + face.x, z + face.z), fh: hAt(x, z) });
    } else if (ch === 'b') {
      const face = wallFace(x, z);
      boxLocs.push({ x, z, face, cx: x + 0.5, cz: z + 0.5, zone: zoneAt(x + face.x, z + face.z), fh: hAt(x, z) });
    } else if (ch === 'k') {
      const face = wallFace(x, z);
      crates.push({ x, z, face, cx: x + 0.5, cz: z + 0.5, zone: zoneAt(x + face.x, z + face.z), fh: hAt(x, z) });
    } else if (ch === 'S') {
      start = { x: x + 0.5, z: z + 0.5 };
    }
  }

  // Luminárias (posições dos lustres e lâmpadas)
  const lamps = opts.lamps || [
    { x: 30, y: 3.4, z: 39, color: 0xffb066, i: 1.5, d: 20 },   // foyer
    { x: 12, y: 3.2, z: 39, color: 0xffa050, i: 1.3, d: 18 },   // bar
    { x: 47, y: 3.2, z: 39, color: 0xb0c8ff, i: 1.2, d: 18 },   // projeção
    { x: 20, y: 3.0, z: 27, color: 0xffa860, i: 1.6, d: 22 },   // plateia
    { x: 30, y: 2.0, z: 21, color: 0xff8c50, i: 1.6, d: 22 },
    { x: 40, y: 3.0, z: 27, color: 0xffa860, i: 1.6, d: 22 },
    { x: 30, y: 0.9, z: 15.5, color: 0xff9a60, i: 1.5, d: 18 },  // pé da escadaria do palco
    { x: 18, y: 3.8, z: 9, color: 0xff6a4a, i: 1.7, d: 22 },    // palco
    { x: 41, y: 3.8, z: 9, color: 0xff6a4a, i: 1.7, d: 22 },
    { x: 6.5, y: 0.2, z: 15, color: 0x9ad0a0, i: 1.5, d: 14 },  // camarim rebaixado
    { x: 53, y: 3.0, z: 15, color: 0xd0a070, i: 1.3, d: 16 },
    { x: 6.5, y: 3.0, z: 29, color: 0xffa050, i: 1.2, d: 14 },
    { x: 52.5, y: 3.0, z: 29, color: 0x9ab0ff, i: 1.2, d: 14 },
    { x: 6, y: 3.0, z: 5.5, color: 0xff7040, i: 1.0, d: 12 },
    { x: 53, y: 3.0, z: 6, color: 0xff7040, i: 1.0, d: 12 },
  ];

  // Zonas conectadas por porta
  const startZone = zoneAt(Math.floor(start.x), Math.floor(start.z));

  return {
    g, W, H, h, hAt, zoneId, zoneCount, zoneAt, doors, windows, wallbuys, perks, boxLocs, crates, lamps,
    ceilings: opts.h ? [] : [{ x0: 3, z0: 12, x1: 11, z1: 19, y: 1.0 }],
    start, startZone, isZoneCell, at,
  };
}

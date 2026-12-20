// Texturas procedurais (desenhadas em canvas) para não depender de arquivos externos.
import * as THREE from 'three';

let seed = 987654;
function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function mk(c, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function grain(ctx, w, h, n, a, dark = true) {
  for (let i = 0; i < n; i++) {
    const v = dark ? 0 : 255;
    ctx.fillStyle = `rgba(${v},${v},${v},${rnd() * a})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
  }
}
function blotches(ctx, w, h, n, color, a, rmin, rmax) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = rmin + rnd() * (rmax - rmin);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${color},${a * (0.4 + rnd() * 0.6)})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}


// Envelhecimento: manchas de umidade, mofo, ferrugem, rachaduras e sangue seco sobre a textura base
function weather(c, kind = 'wall', k = 1) {
  const w = c.width, h = c.height, x = c.getContext('2d');
  const n = (a) => Math.max(1, Math.round(a * k));
  // escorridos de umidade (do topo para baixo)
  for (let i = 0; i < n(kind === 'wood' ? 4 : 7); i++) {
    const px = rnd() * w, len = h * (0.25 + rnd() * 0.6), wd = 3 + rnd() * 10;
    const g = x.createLinearGradient(0, 0, 0, len); g.addColorStop(0, 'rgba(20,14,8,0.32)'); g.addColorStop(1, 'rgba(20,14,8,0)');
    x.fillStyle = g; x.fillRect(px, 0, wd, len);
  }
  // sujeira acumulada embaixo
  const gd = x.createLinearGradient(0, h * 0.65, 0, h); gd.addColorStop(0, 'rgba(0,0,0,0)'); gd.addColorStop(1, 'rgba(0,0,0,0.28)');
  x.fillStyle = gd; x.fillRect(0, h * 0.65, w, h * 0.35);
  // mofo
  blotches(x, w, h, n(6), kind === 'wood' ? '30,48,30' : '36,52,34', 0.22, 4, 18);
  // ferrugem (escorrida a partir de pontos)
  const rustN = kind === 'concrete' ? 5 : kind === 'metal' ? 22 : 3;
  for (let i = 0; i < n(rustN); i++) {
    const px = rnd() * w, py = rnd() * h * 0.7, len = 12 + rnd() * h * 0.4;
    const g = x.createLinearGradient(0, py, 0, py + len); g.addColorStop(0, 'rgba(140,62,18,0.5)'); g.addColorStop(1, 'rgba(110,44,12,0)');
    x.fillStyle = g; x.fillRect(px, py, 2 + rnd() * 5, len);
    x.fillStyle = 'rgba(150,70,20,0.45)'; x.beginPath(); x.arc(px + 1, py, 2 + rnd() * 3, 0, 7); x.fill();
  }
  if (kind === 'metal') blotches(x, w, h, n(14), '130,60,20', 0.4, 4, 14);
  // rachaduras
  for (let i = 0; i < n(kind === 'concrete' ? 8 : 4); i++) {
    x.strokeStyle = `rgba(8,6,4,${0.4 + rnd() * 0.3})`; x.lineWidth = 1; x.beginPath();
    let px = rnd() * w, py = rnd() * h; x.moveTo(px, py);
    for (let t = 0; t < 6; t++) { px += (rnd() - 0.5) * 16; py += 5 + rnd() * 14; x.lineTo(px, py); if (rnd() < 0.2) { x.moveTo(px, py); x.lineTo(px + (rnd() - 0.5) * 18, py + rnd() * 10); x.moveTo(px, py); } }
    x.stroke();
  }
  // tinta descascada
  if (kind === 'wall') for (let i = 0; i < n(5); i++) { const px = rnd() * w, py = rnd() * h; x.fillStyle = `rgba(${150 + rnd() * 50},${135 + rnd() * 40},${110 + rnd() * 40},0.14)`; x.beginPath(); x.moveTo(px, py); for (let t = 0; t < 6; t++) x.lineTo(px + Math.cos(t) * (4 + rnd() * 9), py + Math.sin(t) * (4 + rnd() * 9)); x.fill(); }
  // sangue seco
  if (kind !== 'wood' && rnd() < 0.35) for (let i = 0; i < 1; i++) {
    const px = rnd() * w, py = rnd() * h * 0.8, r = 3 + rnd() * 7;
    x.fillStyle = `rgba(${70 + rnd() * 30},4,6,0.5)`; x.beginPath(); x.ellipse(px, py, r, r * 0.7, rnd() * 3, 0, 7); x.fill();
    x.fillRect(px - 1, py, 1.5 + rnd(), 8 + rnd() * 22);
    for (let t = 0; t < 5; t++) { x.beginPath(); x.arc(px + (rnd() - 0.5) * r * 4, py + (rnd() - 0.5) * r * 3, 0.7 + rnd() * 1.4, 0, 7); x.fill(); }
  }
  grain(x, w, h, Math.round(w * h / 22), 0.22, true);
  return c;
}

export function wallTexture() {
  const w = 128, h = 512, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#5a3a32'; x.fillRect(0, 0, w, h);
  // papel de parede com listras
  for (let i = 0; i < w; i += 16) {
    x.fillStyle = i % 32 === 0 ? 'rgba(150,110,70,0.22)' : 'rgba(20,8,8,0.12)';
    x.fillRect(i, 0, 8, h);
  }
  for (let i = 0; i < 24; i++) { // ornamentos
    for (let j = 0; j < 4; j++) {
      x.fillStyle = 'rgba(170,130,70,0.18)';
      x.beginPath(); x.arc(8 + j * 32, 40 + i * 14, 2.5, 0, 7); x.fill();
    }
  }
  // lambri de madeira (parte inferior, ~1.1m)
  const wy = h * 0.76;
  x.fillStyle = '#2a1a12'; x.fillRect(0, wy, w, h - wy);
  for (let i = 0; i < w; i += 32) { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(i, wy, 2, h - wy); }
  x.fillStyle = '#3d2a1c'; x.fillRect(0, wy - 6, w, 8);
  x.fillStyle = '#1a0f0a'; x.fillRect(0, wy + 2, w, 2);
  // moldura de teto
  x.fillStyle = '#2d1f18'; x.fillRect(0, 0, w, 22);
  x.fillStyle = '#4b372a'; x.fillRect(0, 20, w, 4);
  blotches(x, w, h, 14, '10,6,4', 0.55, 14, 60);
  blotches(x, w, h, 5, '40,70,40', 0.25, 10, 30);
  // papel descascando
  for (let i = 0; i < 2; i++) {
    x.fillStyle = 'rgba(190,170,140,0.25)';
    const px = rnd() * w, py = 40 + rnd() * 250;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + 10 + rnd() * 16, py + 6); x.lineTo(px + 4, py + 22 + rnd() * 16); x.closePath(); x.fill();
  }
  grain(x, w, h, 900, 0.3);
  return mk(weather(c, 'wall', 1));
}

export function woodTexture(base = '#4b3322', plank = 32) {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, w, h);
  for (let i = 0; i < h; i += plank) {
    x.fillStyle = `rgba(0,0,0,${0.18 + rnd() * 0.18})`; x.fillRect(0, i, w, 2);
    x.fillStyle = `rgba(255,220,170,${0.02 + rnd() * 0.06})`; x.fillRect(0, i + 3, w, plank - 4);
    for (let k = 0; k < 6; k++) {
      x.strokeStyle = `rgba(0,0,0,${0.1 + rnd() * 0.15})`; x.lineWidth = 1;
      const yy = i + 4 + rnd() * (plank - 8);
      x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(w * 0.3, yy + rnd() * 3, w * 0.6, yy - rnd() * 3, w, yy); x.stroke();
    }
    x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(rnd() * w, i, 1.5, plank);
  }
  grain(x, w, h, 400, 0.25);
  return mk(weather(c, 'wood', 1));
}

export function plankTexture() {
  const w = 128, h = 32, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#6b4a2b'; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 10; k++) {
    x.strokeStyle = `rgba(30,15,5,${0.25 + rnd() * 0.3})`; x.lineWidth = 1;
    const yy = 3 + rnd() * 26;
    x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(w * 0.3, yy + rnd() * 4 - 2, w * 0.6, yy + rnd() * 4 - 2, w, yy); x.stroke();
  }
  x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, w, 2); x.fillRect(0, h - 2, w, 2);
  x.fillStyle = '#222'; x.beginPath(); x.arc(10, 16, 2, 0, 7); x.arc(w - 10, 16, 2, 0, 7); x.fill();
  grain(x, w, h, 120, 0.35);
  return mk(weather(c, 'wood', 1));
}

export function carpetTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#5a1018'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(190,140,60,0.35)'; x.lineWidth = 2;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const cx = 32 + i * 64, cy = 32 + j * 64;
    x.beginPath(); x.moveTo(cx, cy - 22); x.lineTo(cx + 22, cy); x.lineTo(cx, cy + 22); x.lineTo(cx - 22, cy); x.closePath(); x.stroke();
    x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.stroke();
  }
  grain(x, w, h, 1500, 0.22); grain(x, w, h, 500, 0.08, false);
  blotches(x, w, h, 5, '10,0,0', 0.45, 10, 30);
  return mk(weather(c, 'wall', 0.8));
}

export function tileTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    x.fillStyle = (i + j) % 2 ? '#1c1815' : '#b8ab92'; x.fillRect(i * 64, j * 64, 64, 64);
  }
  x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 2;
  x.strokeRect(1, 1, 62, 62); x.strokeRect(65, 1, 62, 62); x.strokeRect(1, 65, 62, 62); x.strokeRect(65, 65, 62, 62);
  blotches(x, w, h, 8, '30,20,10', 0.5, 10, 40);
  grain(x, w, h, 900, 0.3);
  return mk(weather(c, 'concrete', 0.8));
}

export function concreteTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#4a4a48'; x.fillRect(0, 0, w, h);
  blotches(x, w, h, 18, '15,15,15', 0.4, 8, 40);
  blotches(x, w, h, 6, '90,90,86', 0.3, 8, 30);
  x.strokeStyle = 'rgba(0,0,0,0.5)'; x.beginPath(); x.moveTo(0, 20); x.lineTo(40, 30); x.lineTo(70, 22); x.lineTo(128, 50); x.stroke();
  grain(x, w, h, 1300, 0.3);
  return mk(weather(c, 'concrete', 1.3));
}

export function ceilingTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#2a2420'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 2;
  for (let i = 0; i < w; i += 64) { x.strokeRect(i, 0, 64, 64); x.strokeRect(i, 64, 64, 64); }
  blotches(x, w, h, 12, '8,6,4', 0.55, 10, 45);
  blotches(x, w, h, 4, '70,60,40', 0.25, 10, 25);
  grain(x, w, h, 600, 0.3);
  return mk(weather(c, 'wall', 1.2));
}

export function doorTexture() {
  const w = 128, h = 256, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#3b2a1c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < w; i += 21) {
    x.fillStyle = `rgba(0,0,0,${0.3 + rnd() * 0.2})`; x.fillRect(i, 0, 2, h);
    x.fillStyle = `rgba(255,210,150,${0.04 + rnd() * 0.05})`; x.fillRect(i + 2, 0, 18, h);
  }
  // barras de ferro
  x.fillStyle = '#1b1b1d';
  x.fillRect(0, 28, w, 16); x.fillRect(0, h - 44, w, 16);
  x.fillStyle = '#5b5b60';
  for (let i = 8; i < w; i += 24) { x.beginPath(); x.arc(i, 36, 2.5, 0, 7); x.arc(i, h - 36, 2.5, 0, 7); x.fill(); }
  // tábuas cruzadas
  x.save(); x.translate(w / 2, h / 2); x.rotate(-0.55); x.fillStyle = '#6d4c2d'; x.fillRect(-120, -9, 240, 18);
  x.fillStyle = 'rgba(0,0,0,0.4)'; x.fillRect(-120, -9, 240, 2); x.restore();
  x.save(); x.translate(w / 2, h / 2); x.rotate(0.55); x.fillStyle = '#5e4125'; x.fillRect(-120, -9, 240, 18);
  x.fillStyle = 'rgba(0,0,0,0.4)'; x.fillRect(-120, -9, 240, 2); x.restore();
  blotches(x, w, h, 8, '10,5,0', 0.5, 10, 40);
  grain(x, w, h, 700, 0.3);
  return mk(weather(c, 'wood', 1.2));
}

export function curtainTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  for (let i = 0; i < w; i += 8) {
    const g = x.createLinearGradient(i, 0, i + 8, 0);
    g.addColorStop(0, '#2a0409'); g.addColorStop(0.5, '#7a0f1c'); g.addColorStop(1, '#2a0409');
    x.fillStyle = g; x.fillRect(i, 0, 8, h);
  }
  blotches(x, w, h, 8, '0,0,0', 0.5, 10, 40);
  grain(x, w, h, 500, 0.3);
  return mk(c);
}

export function clothTexture() {
  const w = 64, h = 64, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#9a9a9a'; x.fillRect(0, 0, w, h);
  blotches(x, w, h, 10, '20,10,10', 0.6, 4, 16);
  blotches(x, w, h, 3, '110,0,0', 0.6, 3, 10);
  for (let i = 0; i < 5; i++) { // rasgos
    x.strokeStyle = 'rgba(0,0,0,0.5)'; x.beginPath(); const px = rnd() * w, py = rnd() * h; x.moveTo(px, py); x.lineTo(px + rnd() * 14 - 7, py + 8 + rnd() * 8); x.stroke();
  }
  grain(x, w, h, 500, 0.4);
  return mk(c);
}

export function faceTexture() {
  const w = 128, c = cv(w, w), x = c.getContext('2d');
  x.clearRect(0, 0, w, w);
  // órbitas fundas
  for (const ex of [26, 76]) {
    const g = x.createRadialGradient(ex + 13, 50, 2, ex + 13, 50, 20); g.addColorStop(0, 'rgba(8,2,2,0.95)'); g.addColorStop(1, 'rgba(8,2,2,0)');
    x.fillStyle = g; x.fillRect(ex - 8, 28, 42, 44);
  }
  // olhos leitosos com brilho âmbar
  x.shadowColor = '#ff9a00'; x.shadowBlur = 10;
  x.fillStyle = '#e8d890'; x.beginPath(); x.ellipse(39, 50, 8, 5, 0, 0, 7); x.ellipse(89, 50, 8, 5, 0, 0, 7); x.fill();
  x.shadowBlur = 0; x.fillStyle = '#4a1a08'; x.beginPath(); x.arc(40, 50, 2.6, 0, 7); x.arc(88, 50, 2.6, 0, 7); x.fill();
  x.fillStyle = 'rgba(120,0,0,0.6)'; x.fillRect(30, 55, 18, 2); x.fillRect(80, 55, 18, 2);          // olheiras de sangue
  // nariz quebrado
  x.fillStyle = 'rgba(20,6,6,0.6)'; x.fillRect(60, 70, 3, 6); x.fillRect(66, 70, 3, 6);
  // boca aberta com dentes
  x.fillStyle = 'rgba(25,2,2,0.95)'; x.beginPath(); x.moveTo(40, 92); x.quadraticCurveTo(64, 108, 88, 92); x.quadraticCurveTo(64, 120, 40, 92); x.fill();
  x.fillStyle = 'rgba(214,204,172,0.95)';
  for (let i = 0; i < 6; i++) x.fillRect(45 + i * 6.5, 93 + (i % 2) * 1, 4, 5 + (i % 3));
  for (let i = 0; i < 5; i++) x.fillRect(48 + i * 7, 106 - Math.abs(i - 2) * 2, 3, 4);
  // sangue no queixo e cicatriz
  x.fillStyle = 'rgba(110,5,8,0.85)'; x.fillRect(58, 108, 6, 16); x.fillRect(72, 106, 3, 10);
  x.strokeStyle = 'rgba(70,10,10,0.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(98, 34); x.lineTo(104, 74); x.stroke();
  x.strokeStyle = 'rgba(40,10,10,0.7)'; x.lineWidth = 1; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(98 + (k % 2) * 6 - 3, 40 + k * 6); x.lineTo(106 - (k % 2) * 6, 42 + k * 6); x.stroke(); }
  return mk(c, false);
}

export function glowTexture() {
  const c = cv(64, 64), x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return mk(c, false);
}

export function fogTexture() {
  const c = cv(128, 128), x = c.getContext('2d');
  for (let i = 0; i < 9; i++) {
    const px = 30 + rnd() * 68, py = 30 + rnd() * 68, r = 26 + rnd() * 34;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,0.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }
  // borda suave
  const m = x.createRadialGradient(64, 64, 20, 64, 64, 64);
  m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = m; x.fillRect(0, 0, 128, 128);
  return mk(c, false);
}

// ---- piso do mapa inteiro em uma textura ----
export function floorTexture(map, kindAt) {
  const S = 16, w = map.W * S, h = map.H * S, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
  const wood = woodTexture('#4a3220', 32).image, carpet = carpetTexture().image, tile = tileTexture().image, conc = concreteTexture().image;
  const stage = woodTexture('#6a4a2a', 40).image;
  const plank = woodTexture('#3b2a1e', 24).image;
  const pat = { wood, carpet, tile, concrete: conc, stage, plank };
  for (let z = 0; z < map.H; z++) for (let xx = 0; xx < map.W; xx++) {
    const ch = map.g[z][xx];
    if (ch === '#' || ch === ' ') continue;
    const k = kindAt(xx, z, ch);
    const img = pat[k] || plank;
    // recorta um pedaço 16x16 do padrão com deslocamento para não repetir tanto
    const ox = ((xx * 37 + z * 11) % 7) * 16, oz = ((z * 29 + xx * 5) % 7) * 16;
    x.drawImage(img, ox, oz, 16, 16, xx * S, z * S, S, S);
  }
  // sujeira e manchas
  blotches(x, w, h, 140, '8,4,2', 0.5, 12, 60);
  blotches(x, w, h, 26, '70,0,0', 0.4, 6, 22); // manchas de sangue
  blotches(x, w, h, 20, '20,40,20', 0.25, 8, 30);
  grain(x, w, h, 12000, 0.25);
  const t = mk(c, false);
  t.anisotropy = 4;
  return t;
}

// ---- rótulos ----
export function labelTexture(lines, opts = {}) {
  const w = opts.w || 256, h = opts.h || 128, c = cv(w, h), x = c.getContext('2d');
  if (opts.bg) { x.fillStyle = opts.bg; x.fillRect(0, 0, w, h); }
  if (opts.border) { x.strokeStyle = opts.border; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8); }
  x.textAlign = 'center'; x.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((ln, i) => {
    const size = ln.size || 36;
    x.font = `${ln.weight || 'bold'} ${size}px ${ln.font || 'sans-serif'}`;
    x.fillStyle = ln.color || '#fff';
    if (ln.shadow) { x.shadowColor = ln.shadow; x.shadowBlur = 10; }
    x.fillText(ln.text, w / 2, h * (i + 1) / (n + 1));
    x.shadowBlur = 0;
  });
  const t = mk(c, false);
  return t;
}

// silhueta simples de arma para as placas de parede
export function wallbuyTexture(def) {
  const w = 256, h = 160, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = 'rgba(8,8,10,0.92)'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(210,190,140,0.8)'; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = '#e8e2d0';
  x.save(); x.translate(128, 66);
  const r = (a, b, cc, d) => x.fillRect(a, b, cc, d);
  switch (def.cls) {
    case 'shotgun': r(-100, -6, 130, 7); r(-100, 3, 130, 7); r(30, -8, 40, 22); r(70, 4, 30, 12); break;
    case 'rifle': r(-105, -6, 150, 8); r(-30, 2, 40, 10); r(45, -8, 60, 20); r(-10, 12, 10, 18); break;
    case 'lmg': r(-105, -6, 150, 9); r(-30, 3, 55, 22); r(45, -8, 60, 20); r(-60, 3, 8, 20); break;
    case 'smg': r(-80, -7, 110, 10); r(-20, 3, 14, 30); r(30, -8, 50, 18); r(-80, -9, 24, 4); break;
    case 'pistol': r(-30, -8, 70, 12); r(10, 4, 20, 28); break;
    default: r(-80, -8, 140, 14); r(10, 4, 20, 24);
  }
  x.restore();
  x.textAlign = 'center'; x.fillStyle = '#e6d9b0'; x.font = 'bold 26px sans-serif'; x.fillText(def.name.toUpperCase(), 128, 112);
  x.fillStyle = '#ffd24a'; x.font = 'bold 22px sans-serif'; x.fillText(`${def.price}`, 128, 140);
  return mk(c, false);
}

// ---------- Floresta ----------
export function groundTexture() {
  const w = 256, c = cv(w, w), x = c.getContext('2d');
  x.fillStyle = '#b4b4b4'; x.fillRect(0, 0, w, w);
  blotches(x, w, w, 40, '60,60,60', 0.45, 10, 40);
  blotches(x, w, w, 30, '200,200,200', 0.3, 8, 30);
  grain(x, w, w, 900, 0.25, true); grain(x, w, w, 500, 0.2, false);
  for (let i = 0; i < 70; i++) { // pedrinhas
    const px = rnd() * w, py = rnd() * w, r = 1.5 + rnd() * 3;
    x.fillStyle = `rgba(${90 + rnd() * 80},${90 + rnd() * 80},${90 + rnd() * 80},0.9)`;
    x.beginPath(); x.ellipse(px, py, r, r * 0.7, rnd() * 3, 0, 7); x.fill();
  }
  for (let i = 0; i < 90; i++) { // folhas secas e capim
    const px = rnd() * w, py = rnd() * w;
    x.strokeStyle = rnd() < 0.5 ? 'rgba(40,40,30,0.6)' : 'rgba(210,210,190,0.5)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rnd() - 0.5) * 7, py - 3 - rnd() * 6); x.stroke();
  }
  return mk(c);
}

export function rockTexture() {
  const w = 128, c = cv(w, w), x = c.getContext('2d');
  x.fillStyle = '#6d6f78'; x.fillRect(0, 0, w, w);
  for (let i = 0; i < 9; i++) { // estratos
    const y0 = i * 15 + rnd() * 6;
    x.fillStyle = `rgba(${rnd() < 0.5 ? '30,32,40' : '150,155,170'},${0.12 + rnd() * 0.18})`;
    x.fillRect(0, y0, w, 6 + rnd() * 9);
  }
  blotches(x, w, w, 22, '20,24,30', 0.5, 8, 28);
  blotches(x, w, w, 8, '70,100,60', 0.32, 8, 22); // musgo
  for (let i = 0; i < 24; i++) { // rachaduras
    x.strokeStyle = 'rgba(10,12,16,0.55)'; x.lineWidth = 1; x.beginPath();
    let px = rnd() * w, py = rnd() * w; x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { px += (rnd() - 0.5) * 18; py += 4 + rnd() * 10; x.lineTo(px, py); }
    x.stroke();
  }
  grain(x, w, w, 900, 0.4, true); grain(x, w, w, 500, 0.3, false);
  return mk(c);
}

export function skyTexture() {
  const w = 512, h = 256, c = cv(w, h), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#050a1c'); g.addColorStop(0.55, '#10234a'); g.addColorStop(1, '#2b4676');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const a = 0.35 + rnd() * 0.65, y = rnd() * h * 0.8;
    x.fillStyle = `rgba(255,255,${220 + rnd() * 35},${a * (1 - y / h)})`;
    const s = rnd() < 0.08 ? 2 : 1; x.fillRect(rnd() * w, y, s, s);
  }
  blotches(x, w, h, 7, '120,150,220', 0.1, 40, 90);
  return mk(c, false);
}

export function moonTexture() {
  const s = 128, c = cv(s, s), x = c.getContext('2d');
  let g = x.createRadialGradient(64, 64, 8, 64, 64, 64);
  g.addColorStop(0, 'rgba(210,225,255,0.9)'); g.addColorStop(0.3, 'rgba(150,185,255,0.25)'); g.addColorStop(1, 'rgba(120,160,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  x.fillStyle = '#eef3ff'; x.beginPath(); x.arc(64, 64, 17, 0, 7); x.fill();
  x.fillStyle = 'rgba(150,165,200,0.5)'; x.beginPath(); x.arc(58, 60, 4, 0, 7); x.arc(70, 69, 3, 0, 7); x.fill();
  return mk(c, false);
}

export function barkTexture() {
  const w = 64, c = cv(w, w), x = c.getContext('2d');
  x.fillStyle = '#4a3526'; x.fillRect(0, 0, w, w);
  for (let i = 0; i < w; i += 4) { x.fillStyle = `rgba(0,0,0,${0.15 + rnd() * 0.3})`; x.fillRect(i, 0, 2, w); }
  grain(x, w, w, 200, 0.4, true);
  return mk(c);
}


// ---------- Zumbis ----------
export function zombieDetailTexture() {
  const w = 128, c = cv(w, w), x = c.getContext('2d');
  x.fillStyle = '#c4c0b8'; x.fillRect(0, 0, w, w);
  blotches(x, w, w, 26, '60,52,44', 0.4, 4, 18);        // sujeira
  blotches(x, w, w, 12, '90,70,50', 0.3, 6, 20);
  for (let i = 0; i < 9; i++) {                           // respingos de sangue
    const px = rnd() * w, py = rnd() * w, r = 3 + rnd() * 9;
    x.fillStyle = `rgba(${90 + rnd() * 40},6,8,${0.45 + rnd() * 0.35})`;
    x.beginPath(); x.ellipse(px, py, r, r * (0.5 + rnd() * 0.6), rnd() * 3, 0, 7); x.fill();
    for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(px + (rnd() - 0.5) * r * 3, py + (rnd() - 0.5) * r * 3, 0.8 + rnd() * 1.6, 0, 7); x.fill(); }
  }
  for (let i = 0; i < 6; i++) {                           // escorridos
    const px = rnd() * w; x.fillStyle = 'rgba(80,4,6,0.5)'; x.fillRect(px, rnd() * w * 0.5, 1.5 + rnd(), 10 + rnd() * 26);
  }
  for (let i = 0; i < 14; i++) {                          // veias esverdeadas e rasgos
    x.strokeStyle = i < 8 ? 'rgba(60,100,80,0.35)' : 'rgba(20,10,8,0.55)'; x.lineWidth = 1; x.beginPath();
    let px = rnd() * w, py = rnd() * w; x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { px += (rnd() - 0.5) * 22; py += (rnd() - 0.5) * 22; x.lineTo(px, py); }
    x.stroke();
  }
  grain(x, w, w, 1400, 0.35, true); grain(x, w, w, 500, 0.25, false);
  return mk(c);
}

export function shadowBlobTexture() {
  const s = 64, c = cv(s, s), x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.55, 'rgba(0,0,0,0.4)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  return mk(c, false);
}

// ---------- Decalques e adereços do cenário ----------
export function decalTexture(kind) {
  const w = 128, c = cv(w, w), x = c.getContext('2d');
  x.clearRect(0, 0, w, w);
  const blood = (px, py, r, a = 0.8) => {
    x.fillStyle = `rgba(${85 + rnd() * 35},5,7,${a})`; x.beginPath();
    for (let t = 0; t < 12; t++) { const an = t / 12 * 6.283, rr = r * (0.65 + rnd() * 0.55); x.lineTo(px + Math.cos(an) * rr, py + Math.sin(an) * rr * 0.8); }
    x.fill();
    for (let t = 0; t < 9; t++) { x.beginPath(); x.arc(px + (rnd() - 0.5) * r * 3.2, py + (rnd() - 0.5) * r * 2.6, 0.8 + rnd() * 2.2, 0, 7); x.fill(); }
  };
  if (kind === 'blood') { blood(64, 64, 26, 0.85); blood(40, 80, 12, 0.7); blood(92, 50, 9, 0.7); }
  else if (kind === 'drip') {
    blood(64, 30, 14, 0.85);
    for (let i = 0; i < 6; i++) { const px = 40 + rnd() * 48; x.fillStyle = 'rgba(90,4,6,0.85)'; x.fillRect(px, 30, 2 + rnd() * 2, 20 + rnd() * 70); x.beginPath(); x.arc(px + 1.5, 52 + rnd() * 70, 2.5, 0, 7); x.fill(); }
  }
  else if (kind === 'hand') {
    x.fillStyle = 'rgba(95,5,8,0.85)'; x.fillRect(46, 60, 34, 38);
    for (let i = 0; i < 4; i++) x.fillRect(46 + i * 9, 28 + (i === 1 || i === 2 ? -6 : 4), 7, 36);
    x.save(); x.translate(40, 78); x.rotate(-0.8); x.fillRect(0, 0, 8, 24); x.restore();
    for (let i = 0; i < 5; i++) x.fillRect(50 + i * 7, 98, 2, 10 + rnd() * 18);
  }
  else if (kind === 'help') {
    x.font = 'bold 30px Impact, Arial Black, sans-serif'; x.textAlign = 'center'; x.fillStyle = 'rgba(120,6,10,0.92)';
    x.fillText('SOCORRO', 64, 62);
    for (let i = 0; i < 8; i++) { const px = 16 + i * 14 + rnd() * 6; x.fillRect(px, 62, 2.2, 8 + rnd() * 40); x.beginPath(); x.arc(px + 1, 72 + rnd() * 40, 2.2, 0, 7); x.fill(); }
  }
  else if (kind === 'bullets') {
    for (let i = 0; i < 9; i++) {
      const px = 30 + rnd() * 68, py = 30 + rnd() * 68;
      const g = x.createRadialGradient(px, py, 0, px, py, 7); g.addColorStop(0, 'rgba(0,0,0,0.95)'); g.addColorStop(0.5, 'rgba(30,24,20,0.6)'); g.addColorStop(1, 'rgba(30,24,20,0)');
      x.fillStyle = g; x.fillRect(px - 8, py - 8, 16, 16);
      x.strokeStyle = 'rgba(20,14,10,0.5)'; x.lineWidth = 1; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rnd() - 0.5) * 22, py + (rnd() - 0.5) * 22); x.stroke(); }
    }
  }
  else if (kind === 'crack') {
    x.strokeStyle = 'rgba(8,6,4,0.8)'; x.lineWidth = 1.6; x.beginPath(); let px = 60, py = 6; x.moveTo(px, py);
    for (let t = 0; t < 12; t++) { px += (rnd() - 0.5) * 18; py += 9 + rnd() * 6; x.lineTo(px, py); if (rnd() < 0.35) { x.moveTo(px, py); x.lineTo(px + (rnd() - 0.5) * 36, py + 10 + rnd() * 10); x.moveTo(px, py); } }
    x.stroke();
  }
  else if (kind === 'poster') {
    x.fillStyle = 'rgba(205,190,150,0.95)'; x.beginPath(); x.moveTo(24, 10); x.lineTo(100, 14); x.lineTo(96, 60); x.lineTo(104, 112); x.lineTo(28, 118); x.lineTo(34, 70); x.closePath(); x.fill();
    x.fillStyle = 'rgba(70,20,16,0.9)'; x.fillRect(38, 24, 52, 14); x.fillStyle = 'rgba(40,30,24,0.7)'; for (let i = 0; i < 6; i++) x.fillRect(38, 50 + i * 9, 40 + rnd() * 14, 3);
    blotches(x, w, w, 5, '90,70,40', 0.3, 4, 12); blood(86, 100, 8, 0.6);
  }
  else if (kind === 'debris') {
    for (let i = 0; i < 6; i++) { x.save(); x.translate(20 + rnd() * 90, 20 + rnd() * 90); x.rotate(rnd() * 3.14); x.fillStyle = `rgb(${70 + rnd() * 40},${48 + rnd() * 24},${28 + rnd() * 14})`; x.fillRect(-26, -3, 52 + rnd() * 20, 5 + rnd() * 3); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(-26, 1, 70, 2); x.restore(); }
    for (let i = 0; i < 7; i++) { x.save(); x.translate(rnd() * w, rnd() * w); x.rotate(rnd() * 3); x.fillStyle = `rgba(${210 + rnd() * 30},${205 + rnd() * 30},${180 + rnd() * 30},0.9)`; x.fillRect(-8, -6, 14, 11); x.restore(); }
    x.fillStyle = 'rgba(160,200,210,0.6)'; for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(rnd() * w, rnd() * w); x.lineTo(rnd() * w, rnd() * w); x.lineTo(rnd() * w, rnd() * w); x.fill(); }
  }
  else if (kind === 'web') {
    x.strokeStyle = 'rgba(225,225,230,0.55)'; x.lineWidth = 1;
    for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 126, Math.sin(a) * 126); x.stroke(); }
    for (let r = 20; r < 126; r += 17) { x.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2, rr = r - (i % 2) * 5 * 0 - 3; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (i) x.quadraticCurveTo((px + Math.cos(a - 0.13) * rr) / 2 * 0.92, (py + Math.sin(a - 0.13) * rr) / 2 * 0.92, px, py); else x.moveTo(px, py); } x.stroke(); }
  }
  else if (kind === 'shaft') {
    const g = x.createLinearGradient(0, 0, 0, w); g.addColorStop(0, 'rgba(160,190,255,0.5)'); g.addColorStop(1, 'rgba(160,190,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
    const gx = x.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = gx; x.fillRect(0, 0, w, w);
  }
  else if (kind === 'fire') {
    for (const [r, col] of [[56, 'rgba(255,90,10,0.35)'], [36, 'rgba(255,150,30,0.6)'], [18, 'rgba(255,230,120,0.9)']]) {
      const g = x.createRadialGradient(64, 78, 2, 64, 78, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,60,0,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(64 - r * 0.5, 100); x.quadraticCurveTo(64 - r * 0.7, 54, 64, 128 - r * 1.8 - 30 + 30); x.quadraticCurveTo(64 + r * 0.7, 54, 64 + r * 0.5, 100); x.closePath(); x.fill();
    }
  }
  return mk(c, false);
}

export function barrelTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#7a3a22'; x.fillRect(0, 0, w, h);
  blotches(x, w, h, 26, '110,50,20', 0.5, 6, 22); blotches(x, w, h, 18, '40,20,14', 0.5, 5, 18);
  x.fillStyle = 'rgba(25,14,10,0.7)'; for (const y of [14, 54, 94]) x.fillRect(0, y, w, 6);
  x.fillStyle = 'rgba(220,200,60,0.55)'; x.fillRect(0, 28, w, 14); x.fillStyle = 'rgba(20,20,20,0.6)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(i * 12, 28); x.lineTo(i * 12 + 6, 28); x.lineTo(i * 12 - 2, 42); x.lineTo(i * 12 - 8, 42); x.fill(); }
  for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(${150 + rnd() * 50},${70 + rnd() * 30},20,0.55)`; x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 6 + rnd() * 28); }
  grain(x, w, h, 900, 0.35, true);
  return mk(c);
}

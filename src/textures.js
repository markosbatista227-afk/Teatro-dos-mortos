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
  return mk(c);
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
  return mk(c);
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
  return mk(c);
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
  return mk(c);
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
  return mk(c);
}

export function concreteTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#4a4a48'; x.fillRect(0, 0, w, h);
  blotches(x, w, h, 18, '15,15,15', 0.4, 8, 40);
  blotches(x, w, h, 6, '90,90,86', 0.3, 8, 30);
  x.strokeStyle = 'rgba(0,0,0,0.5)'; x.beginPath(); x.moveTo(0, 20); x.lineTo(40, 30); x.lineTo(70, 22); x.lineTo(128, 50); x.stroke();
  grain(x, w, h, 1300, 0.3);
  return mk(c);
}

export function ceilingTexture() {
  const w = 128, h = 128, c = cv(w, h), x = c.getContext('2d');
  x.fillStyle = '#2a2420'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 2;
  for (let i = 0; i < w; i += 64) { x.strokeRect(i, 0, 64, 64); x.strokeRect(i, 64, 64, 64); }
  blotches(x, w, h, 12, '8,6,4', 0.55, 10, 45);
  blotches(x, w, h, 4, '70,60,40', 0.25, 10, 25);
  grain(x, w, h, 600, 0.3);
  return mk(c);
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
  return mk(c);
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
  const w = 64, h = 64, c = cv(w, h), x = c.getContext('2d');
  x.clearRect(0, 0, w, h);
  x.fillStyle = 'rgba(10,4,4,0.85)';
  x.fillRect(10, 20, 17, 12); x.fillRect(37, 20, 17, 12);
  x.fillStyle = '#ffd35a';
  x.shadowColor = '#ff9a00'; x.shadowBlur = 8;
  x.fillRect(15, 24, 8, 5); x.fillRect(41, 24, 8, 5);
  x.shadowBlur = 0;
  x.fillStyle = 'rgba(15,0,0,0.9)'; x.fillRect(20, 42, 24, 10);
  x.fillStyle = 'rgba(210,200,170,0.9)';
  for (let i = 0; i < 5; i++) x.fillRect(21 + i * 5, 42, 3, 3);
  x.fillStyle = 'rgba(120,0,0,0.7)'; x.fillRect(28, 50, 4, 10);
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

// Geometria procedural: árvores, pedras, arbustos, troncos, barris, caixas arredondadas.
// Tudo gerado por código com ruído determinístico (mesma semente = mesma forma).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ruído de valor 3D suave
function h3(x, y, z, s) { let n = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 982451653) | 0; n = (n ^ (n >> 13)) * 1274126177; return (((n ^ (n >> 16)) >>> 0) % 100000) / 100000; }
export function noise3(x, y, z, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(h3(xi, yi, zi, s), h3(xi + 1, yi, zi, s), u), L(h3(xi, yi + 1, zi, s), h3(xi + 1, yi + 1, zi, s), u), v),
           L(L(h3(xi, yi, zi + 1, s), h3(xi + 1, yi, zi + 1, s), u), L(h3(xi, yi + 1, zi + 1, s), h3(xi + 1, yi + 1, zi + 1, s), u), v), w);
}
const fbm = (x, y, z, s) => noise3(x, y, z, s) * 0.6 + noise3(x * 2.1, y * 2.1, z * 2.1, s + 7) * 0.3 + noise3(x * 4.3, y * 4.3, z * 4.3, s + 13) * 0.1;

// deforma uma malha ao longo das normais com ruído (pedras, arbustos)
export function displace(geo, amp, freq, seed) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  const p = geo.attributes.position, key = new Map();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = x.toFixed(3) + y.toFixed(3) + z.toFixed(3);
    let d = key.get(k); if (d === undefined) { d = (fbm(x * freq, y * freq, z * freq, seed) - 0.5) * 2 * amp; key.set(k, d); }
    const l = Math.hypot(x, y, z) || 1; p.setXYZ(i, x + x / l * d, y + y / l * d, z + z / l * d);
  }
  geo.computeVertexNormals(); return geo;
}

// tubo afilado com raio por altura, curvatura e ruído: troncos, galhos, toras
export function tube(h, rAt, { seg = 7, rings = 8, bend = 0, seed = 0, noise = 0.12, dir = [0, 1, 0], uvRep = 1 } = {}) {
  const pos = [], uv = [], idx = [], r = rng(seed + 3), ph = r() * 6.28, bx = (r() - 0.5) * bend, bz = (r() - 0.5) * bend;
  for (let j = 0; j <= rings; j++) {
    const t = j / rings, y = t * h, cx = bx * t * t * h, cz = bz * t * t * h;
    for (let i = 0; i <= seg; i++) {
      const a = i / seg * Math.PI * 2, nz = 1 + (noise3(Math.cos(a) * 1.5 + 5, y * 1.3, Math.sin(a) * 1.5, seed) - 0.5) * 2 * noise, rad = rAt(t) * nz;
      pos.push(cx + Math.cos(a + ph) * rad, y, cz + Math.sin(a + ph) * rad); uv.push(i / seg * uvRep, t * h * 0.4);
    }
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const d = new THREE.Vector3(...dir).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); g.applyQuaternion(q);
  return g;
}

function colored(geo, rgb, jitter = 0, seed = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, c = new Float32Array(n * 3), r = rng(seed + 99);
  for (let i = 0; i < n; i += 3) { const v = 1 + (r() - 0.5) * jitter; for (let k = 0; k < 3; k++) { c[(i + k) * 3] = rgb[0] * v; c[(i + k) * 3 + 1] = rgb[1] * v; c[(i + k) * 3 + 2] = rgb[2] * v; } }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); return g;
}
const strip = (g) => { const o = g.index ? g.toNonIndexed() : g; return o; };

// tronco de pinheiro: base alargada (raízes), afinando, levemente torto
export function pineTrunk(seed) {
  return tube(4.2, t => 0.3 * (1 - t * 0.78) + 0.16 * Math.pow(1 - t, 8), { seg: 7, rings: 9, bend: 0.5, seed, noise: 0.16, uvRep: 1.5 });
}
// copa: camadas de galhos caídos, cada ponta de galho é um bico; cor mais clara nas pontas
export function pineFoliage(seed, tiers = 5) {
  const r = rng(seed + 11), parts = [];
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1), y0 = 1.5 + f * 2.7, R = (1.7 - f * 1.25) * (0.9 + r() * 0.2), spikes = 8 + ((r() * 4) | 0), pos = [], col = [], ind = [];
    const top = [0, y0 + 1.05 - f * 0.3, 0];
    pos.push(...top); col.push(0.72, 0.95, 0.72);
    const ring = [];
    for (let i = 0; i < spikes * 2; i++) {
      const a = i / (spikes * 2) * Math.PI * 2 + r() * 0.15, tip = i % 2 === 0, rad = R * (tip ? 1 + (r() - 0.5) * 0.35 : 0.52), yy = y0 - (tip ? 0.38 + r() * 0.2 : 0.02);
      ring.push(pos.length / 3); pos.push(Math.cos(a) * rad, yy, Math.sin(a) * rad); tip ? col.push(0.95, 1.1, 0.8) : col.push(0.55, 0.7, 0.55);
    }
    const cb = pos.length / 3; pos.push(0, y0 - 0.18, 0); col.push(0.35, 0.45, 0.35);
    for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length]; ind.push(0, b, a); ind.push(cb, a, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ind);
    const ng = g.toNonIndexed(); ng.computeVertexNormals(); ng.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ng.attributes.position.count * 2), 2));
    parts.push(ng);
  }
  return mergeGeometries(parts);
}
export function rockGeo(seed, flat = 0.65) {
  const g = displace(new THREE.IcosahedronGeometry(0.6, 2), 0.22, 1.6, seed); g.scale(1.1 + (seed % 3) * 0.1, flat, 0.95); g.computeVertexNormals(); return g;
}
export function bushGeo(seed) {
  const r = rng(seed + 5), parts = [];
  for (let i = 0; i < 4; i++) { const s = displace(new THREE.IcosahedronGeometry(0.4 + r() * 0.2, 1), 0.12, 2.5, seed + i); s.translate((r() - 0.5) * 0.6, 0.2 + r() * 0.2, (r() - 0.5) * 0.6); parts.push(colored(s, [0.25 + r() * 0.1, 0.42 + r() * 0.12, 0.22], 0.35, seed + i)); }
  return mergeGeometries(parts);
}
// árvore seca com galhos recursivos
export function deadTreeGeo(seed) {
  const r = rng(seed + 21), parts = [tube(5.2, t => 0.26 * (1 - t * 0.9) + 0.1 * Math.pow(1 - t, 6), { seg: 6, rings: 9, bend: 0.8, seed, noise: 0.2 })];
  const branch = (x, y, z, dir, len, rad, depth) => {
    const g = tube(len, t => rad * (1 - t * 0.85), { seg: 4, rings: 3, bend: 0.4, seed: seed + depth * 7 + ((len * 100) | 0), noise: 0.15, dir }); g.translate(x, y, z); parts.push(g);
    if (depth < 2) for (let k = 0; k < 2; k++) { const d2 = new THREE.Vector3(...dir).add(new THREE.Vector3((r() - 0.5) * 1.2, 0.3 + r() * 0.5, (r() - 0.5) * 1.2)).normalize(); const e = new THREE.Vector3(...dir).multiplyScalar(len * (0.5 + k * 0.4)); branch(x + e.x, y + e.y, z + e.z, d2.toArray(), len * 0.6, rad * 0.55, depth + 1); }
  };
  for (let i = 0; i < 6; i++) { const a = r() * 6.28, y = 2 + r() * 2.8, d = new THREE.Vector3(Math.cos(a), 0.5 + r() * 0.6, Math.sin(a)).normalize(); branch(0, y, 0, d.toArray(), 1.1 + r() * 0.9, 0.07, 0); }
  return mergeGeometries(parts.map(strip));
}
export function logGeo(seed) { const g = tube(2.2, t => 0.2 + 0.03 * Math.sin(t * 9), { seg: 8, rings: 7, bend: 0.25, seed, noise: 0.14 }); g.rotateZ(Math.PI / 2); g.translate(-1.1, 0, 0); return g; }
export function stumpGeo(seed) { return tube(0.5, t => 0.3 + 0.12 * Math.pow(1 - t, 3), { seg: 8, rings: 3, seed, noise: 0.18 }); }
export function mushroomGeo() { const stem = new THREE.CylinderGeometry(0.03, 0.05, 0.14, 6); stem.translate(0, 0.07, 0); const cap = new THREE.SphereGeometry(0.13, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2); cap.scale(1, 0.7, 1); cap.translate(0, 0.14, 0); return mergeGeometries([strip(stem), strip(cap)].map(g => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; })); }

// caixa de cantos arredondados: normais suaves nas quinas, UVs mantidos
export function roundedBox(w, h, d, r = 0.05, seg = 2) {
  const g = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2), p = g.attributes.position, n = g.attributes.normal;
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ix = Math.max(-hx, Math.min(hx, x)), iy = Math.max(-hy, Math.min(hy, y)), iz = Math.max(-hz, Math.min(hz, z));
    v.set(x - ix, y - iy, z - iz); const l = v.length();
    if (l > 1e-6) { v.divideScalar(l); p.setXYZ(i, ix + v.x * r, iy + v.y * r, iz + v.z * r); n.setXYZ(i, v.x, v.y, v.z); }
  }
  return g;
}
// barril torneado (perfil) com aros de metal embutidos
export function barrelGeo() {
  const pts = [[0, 0], [0.34, 0], [0.37, 0.04], [0.4, 0.3], [0.42, 0.52], [0.4, 0.78], [0.37, 1.0], [0.36, 1.05], [0.33, 1.05], [0.32, 1.02], [0, 1.02]].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, 14);
}
// poltrona: assento almofadado + encosto curvo (peças separadas para instanciar)
export function seatCushionGeo() { return roundedBox(0.82, 0.42, 0.72, 0.12, 2); }
export function seatBackGeo() {
  const g = roundedBox(0.82, 0.78, 0.14, 0.06, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) - 0.08 * (x * x) * 1.6 + 0.05 * Math.max(0, y)); }   // curva e inclina
  g.computeVertexNormals(); return g;
}

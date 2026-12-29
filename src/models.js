// Modelos 3D low poly semi-realistas: zumbis articulados (mesclados por parte) e armas em primeira pessoa.
import * as THREE from 'three';
import { roundedBox } from './procgeo.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { zombieDetailTexture, faceTexture, shadowBlobTexture } from './textures.js';

// papéis de cor por vértice
const R = { SKIN: 0, SHIRT: 1, PANTS: 2, DARK: 3, BONE: 4, BLOOD: 5, HAIR: 6, SLEEVE: 7, MOUTH: 8, LOWLEG: 9, RIB: 10, SCALP: 11 };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const cyl = (rt, rb, h, s = 7) => new THREE.CylinderGeometry(rt, rb, h, s, 1);
const bx = (w, h, d) => { const r = Math.min(0.03, Math.min(w, h, d) * 0.32); return r > 0.004 ? roundedBox(w, h, d, r, 1) : new THREE.BoxGeometry(w, h, d); };   // membros com quinas suaves
function prim(geo, role, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const g = geo.clone();
  _m.compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(_m);
  g.setAttribute('role', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(role), 1));
  return g;
}
const merge = (list) => mergeGeometries(list, false);

let PARTS = null;
function parts() {
  if (PARTS) return PARTS;
  const P = {};
  P.pelvis = merge([
    prim(cyl(0.2, 0.18, 0.26, 8), R.PANTS, 0, 0, 0, 0, 0, 0, 1.2, 1, 0.78),
    prim(bx(0.46, 0.05, 0.22), R.DARK, 0, 0.12, 0),                    // cinto
    prim(bx(0.06, 0.05, 0.02), R.BONE, 0, 0.12, 0.115),                // fivela
  ]);
  const flaps = [];
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; flaps.push(prim(bx(0.1 + (i % 2) * 0.03, 0.13 + (i % 3) * 0.05, 0.012), R.SHIRT, Math.sin(a) * 0.255, 0.0 - (i % 3) * 0.015, Math.cos(a) * 0.16, 0.12, a, 0)); }
  P.torso = merge([
    prim(cyl(0.21, 0.17, 0.58, 8), R.SHIRT, 0, 0.31, 0, 0, 0, 0, 1.3, 1, 0.78),
    prim(bx(0.58, 0.11, 0.23), R.SHIRT, 0, 0.58, 0),                    // ombros
    prim(bx(0.5, 0.05, 0.2), R.SHIRT, 0, 0.03, 0),
    prim(bx(0.14, 0.03, 0.05), R.SHIRT, -0.09, 0.64, 0.1, 0.2, 0, -0.5), prim(bx(0.14, 0.03, 0.05), R.SHIRT, 0.09, 0.64, 0.1, 0.2, 0, 0.5),   // gola
    prim(bx(0.1, 0.17, 0.012), R.BLOOD, 0.1, 0.35, 0.168),              // ferida
    prim(bx(0.018, 0.012, 0.1), R.RIB, 0.07, 0.4, 0.17, 0, 0, 0.0), prim(bx(0.018, 0.012, 0.1), R.RIB, 0.07, 0.36, 0.17), prim(bx(0.018, 0.012, 0.1), R.RIB, 0.07, 0.32, 0.17), prim(bx(0.018, 0.012, 0.1), R.RIB, 0.07, 0.28, 0.17),
    prim(bx(0.1, 0.012, 0.22), R.DARK, 0, 0.02, 0), ...flaps,
  ]);
  P.head = merge([
    prim(cyl(0.05, 0.055, 0.12, 6), R.SKIN, 0, 0.05, 0),                // pescoço
    prim(cyl(0.112, 0.092, 0.24, 8), R.SKIN, 0, 0.22, 0, 0, 0, 0, 1, 1, 1.04), // crânio
    prim(bx(0.13, 0.06, 0.15), R.SKIN, 0, 0.11, 0.025),                 // mandíbula
    prim(bx(0.085, 0.03, 0.02), R.MOUTH, 0, 0.115, 0.106),
    prim(bx(0.03, 0.05, 0.04), R.SKIN, 0, 0.17, 0.118, 0.2),            // nariz
    prim(bx(0.18, 0.025, 0.03), R.SKIN, 0, 0.255, 0.105),               // sobrancelha
    prim(bx(0.02, 0.05, 0.04), R.SKIN, -0.115, 0.2, 0), prim(bx(0.02, 0.05, 0.04), R.SKIN, 0.115, 0.2, 0),
    prim(bx(0.2, 0.05, 0.23), R.HAIR, 0, 0.325, -0.005, 0, 0, 0, 1, 1, 1), // cabelo (ou couro cabeludo)
    prim(bx(0.04, 0.12, 0.2), R.HAIR, -0.1, 0.27, -0.02), prim(bx(0.04, 0.12, 0.2), R.HAIR, 0.1, 0.27, -0.02),
    prim(bx(0.2, 0.14, 0.04), R.HAIR, 0, 0.26, -0.115),
    prim(bx(0.05, 0.03, 0.01), R.BLOOD, 0.06, 0.3, 0.118, 0, 0, 0.5),   // ferimento na testa
    prim(bx(0.012, 0.09, 0.012), R.BLOOD, 0.045, 0.07, 0.115),          // sangue escorrendo
  ]);
  P.upperArm = merge([
    prim(cyl(0.062, 0.05, 0.31, 7), R.SLEEVE, 0, -0.155, 0),
    prim(bx(0.045, 0.1, 0.012), R.SLEEVE, 0.03, -0.3, 0.04, 0, 0, 0.15), prim(bx(0.04, 0.12, 0.012), R.SLEEVE, -0.025, -0.3, -0.04, 0, 0, -0.1),
  ]);
  P.foreArm = merge([
    prim(cyl(0.047, 0.036, 0.26, 7), R.SKIN, 0, -0.13, 0),
    prim(cyl(0.05, 0.047, 0.08, 7), R.SLEEVE, 0, -0.04, 0),
    prim(bx(0.07, 0.085, 0.032), R.SKIN, 0, -0.3, 0),
    prim(bx(0.014, 0.06, 0.014), R.SKIN, -0.026, -0.37, 0.006, -0.25), prim(bx(0.014, 0.065, 0.014), R.SKIN, -0.009, -0.375, 0.008, -0.3),
    prim(bx(0.014, 0.065, 0.014), R.SKIN, 0.009, -0.375, 0.008, -0.3), prim(bx(0.014, 0.055, 0.014), R.SKIN, 0.026, -0.365, 0.006, -0.25),
    prim(bx(0.012, 0.04, 0.014), R.SKIN, 0.045, -0.3, 0.02, 0, 0, -0.5),
    prim(bx(0.03, 0.02, 0.012), R.BLOOD, 0.01, -0.12, 0.04),
  ]);
  P.thigh = merge([
    prim(cyl(0.105, 0.078, 0.43, 7), R.PANTS, 0, -0.215, 0),
    prim(bx(0.06, 0.07, 0.012), R.PANTS, 0.06, -0.38, 0.07, 0, 0, 0.2),
  ]);
  P.shin = merge([
    prim(cyl(0.075, 0.052, 0.4, 7), R.LOWLEG, 0, -0.2, 0),
    prim(bx(0.1, 0.07, 0.24), R.DARK, 0, -0.43, 0.045),                   // sapato
    prim(bx(0.09, 0.03, 0.08), R.DARK, 0, -0.455, 0.12),
    prim(bx(0.05, 0.1, 0.012), R.PANTS, 0.03, -0.32, 0.06, 0, 0, -0.2),   // barra rasgada
    prim(bx(0.04, 0.03, 0.012), R.BLOOD, -0.02, -0.12, 0.06),
  ]);
  PARTS = P; return P;
}

const SHIRTS = [0x7a7a80, 0x5a3b34, 0x3d4a58, 0x6a6048, 0x4a2b3a, 0x8a8a7a, 0x2f3d2f, 0x6a3a2a];
const PANTS = [0x3b3f4a, 0x4a4034, 0x2f3a3a, 0x50463a, 0x2a2a30, 0x5a4b4b];
const SKINS = [0x7f8f78, 0x8d9788, 0x748a70, 0x9a9a88, 0x667a68];
const HAIRS = [0x1a1410, 0x3a2a1a, 0x6a6a66, 0x2a1a10, 0x4a3a20];
const PAL = Array.from({ length: 12 }, () => new THREE.Color());

let detailTex = null, faceTex = null, blobTex = null;

export function buildZombieRig() {
  detailTex = detailTex || zombieDetailTexture();
  faceTex = faceTex || faceTexture();
  blobTex = blobTex || shadowBlobTexture();
  const P = parts();
  const mat = new THREE.MeshLambertMaterial({ map: detailTex, vertexColors: true, color: 0xffffff });
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false });
  const meshes = [];
  const M = (key) => { const g = P[key].clone(); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); const m = new THREE.Mesh(g, mat); meshes.push(m); return m; };

  const root = new THREE.Group();     // posição / yaw
  const body = new THREE.Group();     // inclinação e queda
  root.add(body);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.8 }));
  blob.position.y = 0.025; blob.renderOrder = 1; root.add(blob);

  const pelvis = M('pelvis'); pelvis.position.y = 0.93; body.add(pelvis);
  const torsoPivot = new THREE.Group(); torsoPivot.position.y = 1.0; body.add(torsoPivot);
  const torso = M('torso'); torsoPivot.add(torso);
  const neck = new THREE.Group(); neck.position.set(0, 0.62, 0.0); torsoPivot.add(neck);
  const head = M('head'); neck.add(head);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.205, 0.205), faceMat); face.position.set(0, 0.2, 0.117); head.add(face);
  const mkArm = (sx) => {
    const sh = M('upperArm'); sh.position.set(sx * 0.33, 0.58, 0); torsoPivot.add(sh);
    const el = M('foreArm'); el.position.y = -0.3; sh.add(el); return [sh, el];
  };
  const [armL, foreL] = mkArm(-1), [armR, foreR] = mkArm(1);
  const mkLeg = (sx) => {
    const hip = M('thigh'); hip.position.set(sx * 0.115, 0.92, 0); body.add(hip);
    const kn = M('shin'); kn.position.y = -0.43; hip.add(kn); return [hip, kn];
  };
  const [legL, shinL] = mkLeg(-1), [legR, shinR] = mkLeg(1);

  root.userData = { body, torsoPivot, neck, head, armL, armR, foreL, foreR, legL, legR, shinL, shinR, mat, meshes, blob, flash: 0, limp: 0 };
  return root;
}

export function styleZombie(rig, z) {
  const u = rig.userData;
  const v = (Math.imul(z.id + 7, 2654435761) >>> 0);
  const bald = (v & 3) === 0, bareArm = ((v >> 2) & 3) === 0, wound = ((v >> 4) & 1) === 1, tornLeg = ((v >> 5) & 3) === 0;
  const shirt = SHIRTS[z.outfit % SHIRTS.length], pants = PANTS[(z.outfit + (v >> 8)) % PANTS.length];
  const skin = SKINS[z.skin % SKINS.length], hair = HAIRS[(v >> 11) % HAIRS.length];
  const set = (i, hex, k = 1) => PAL[i].setHex(hex).multiplyScalar(k);
  set(R.SKIN, skin); set(R.SHIRT, shirt); set(R.PANTS, pants); set(R.DARK, 0x1c1a18); set(R.BONE, 0xcfc6a6); set(R.BLOOD, 0x5a0c0c);
  set(R.HAIR, hair); set(R.MOUTH, 0x2a0808); set(R.SCALP, skin, 0.75);
  PAL[R.SLEEVE].copy(bareArm ? PAL[R.SKIN] : PAL[R.SHIRT]);
  PAL[R.LOWLEG].copy(tornLeg ? PAL[R.SKIN] : PAL[R.PANTS]);
  PAL[R.RIB].copy(wound ? PAL[R.BONE] : PAL[R.SHIRT]);
  if (bald) PAL[R.HAIR].copy(PAL[R.SCALP]);
  for (const m of u.meshes) {
    const role = m.geometry.attributes.role, col = m.geometry.attributes.color;
    for (let i = 0; i < role.count; i++) { const c = PAL[role.getX(i)]; col.setXYZ(i, c.r, c.g, c.b); }
    col.needsUpdate = true;
  }
  u.mat.emissive.setHex(0);
  u.limp = (v >> 14) % 4 === 0 ? 1 : 0; u.hunch = 0.05 + ((v >> 16) & 7) * 0.025; u.phase = ((v >> 19) & 15) / 16 * 6;
  const s = 0.95 + ((z.id * 37) % 13) / 100;
  rig.scale.set(s * (0.94 + ((v >> 6) & 3) * 0.04), s, s);
}

// Animação por estado. t = tempo, retorna nada. Mutação direta nas juntas.
export function poseZombie(rig, z, dt) {
  const u = rig.userData;
  const a = z.anim;
  const sp = z.type === 'walk' ? 0.55 : z.type === 'run' ? 0.85 : 1.1;
  let legSwing = 0, armPitch = -1.35, armSway = 0, lean = 0.12, tilt = 0, drop = 0;
  switch (z.state) {
    case 'toWin':
      legSwing = Math.sin(a) * 0.7; armSway = Math.sin(a * 0.5) * 0.15; lean = 0.1; break;
    case 'tear': {
      const k = z.swing ? 1 : 0;
      armPitch = -2.2 + Math.sin(a * 2.6) * 0.9 * (0.4 + k); legSwing = 0; lean = 0.18 + k * 0.15; break;
    }
    case 'climb':
      legSwing = Math.sin(a * 2) * 0.9; armPitch = -1.9; lean = 0.2; break;
    case 'hunt':
      if (z.attackT >= 0) { const t = Math.min(1, z.attackT / 0.42); armPitch = -2.3 + t * 2.0; lean = 0.1 + t * 0.4; legSwing = 0; }
      else {
        legSwing = Math.sin(a) * (0.55 + sp * 0.35);
        armPitch = z.type === 'sprint' ? -0.5 + Math.sin(a) * 0.7 : -1.3 + Math.sin(a * 0.5) * 0.1;
        armSway = z.type === 'walk' ? Math.sin(a * 0.5) * 0.18 : 0;
        lean = z.type === 'walk' ? 0.12 : z.type === 'run' ? 0.28 : 0.5;
      }
      break;
    case 'dead': {
      const t = Math.min(1, z.deadT / 0.55);
      tilt = -1.55 * t * t; drop = (1 - 0.25) * t * 0.0;
      legSwing = 0; armPitch = -1.3 + t * 1.2; lean = 0; break;
    }
  }
  const lm = u.limp ? 0.55 : 1;
  const lL = legSwing, lR = -legSwing * lm;
  u.legL.rotation.x = lL; u.legR.rotation.x = lR;
  const kneeK = z.state === 'dead' ? 0 : 1.15;
  u.shinL.rotation.x = Math.max(0, lL) * kneeK + (z.state === 'hunt' ? 0.12 : 0.04);
  u.shinR.rotation.x = Math.max(0, lR) * kneeK + (z.state === 'hunt' ? 0.12 : 0.04) + (u.limp ? 0.25 : 0);
  const ph = u.phase || 0;
  const elbow = z.state === 'dead' ? -0.2 : z.state === 'tear' ? -0.5 + Math.sin(a * 2.6) * 0.4 : (z.type === 'sprint' && z.state === 'hunt' ? -1.2 : -0.35 + Math.sin(a * 0.5 + ph) * 0.15);
  u.foreL.rotation.x = elbow; u.foreR.rotation.x = elbow * (u.limp ? 0.5 : 1);
  u.foreL.rotation.z = 0.08; u.foreR.rotation.z = -0.08;
  u.neck.rotation.x = z.state === 'dead' ? 0.2 : (u.hunch || 0.1) + (z.state === 'hunt' ? 0.1 : 0);
  u.neck.rotation.y = z.state === 'hunt' ? Math.sin(a * 0.35 + ph) * 0.25 : 0;
  u.armL.rotation.x = armPitch + armSway; u.armR.rotation.x = armPitch - armSway;
  u.armL.rotation.z = 0.06; u.armR.rotation.z = -0.06;
  u.torsoPivot.rotation.x = lean;
  u.head.rotation.z = z.state === 'hunt' ? Math.sin(a * 0.7 + ph) * 0.2 + (u.limp ? 0.12 : 0) : 0;
  u.head.rotation.x = z.state === 'dead' ? 0.3 : 0.05;
  u.torsoPivot.rotation.z = z.state === 'hunt' ? Math.sin(a) * 0.06 + (u.limp ? 0.08 : 0) : 0;
  u.torsoPivot.rotation.y = z.state === 'hunt' ? Math.sin(a) * 0.12 : 0;
  u.body.rotation.x = tilt;
  u.body.position.y = z.state === 'dead' ? Math.max(0, 0.9 * Math.sin(Math.min(1, z.deadT / 0.55) * Math.PI / 2)) * 0 + (tilt * -0.05) : Math.abs(Math.sin(a)) * 0.04 * (z.state === 'hunt' ? 1 : 0);
  u.body.position.z = z.state === 'dead' ? tilt * 0.35 : 0;
  u.blob.visible = z.state !== 'dead' || z.deadT < 1.5; u.blob.material.opacity = z.state === 'rise' ? 0.2 : 0.8;
  // flash de dano
  const f = z.hitFlash > 0 ? 0.55 : 0;
  if (f !== u.flash) { u.mat.emissive.setRGB(f, 0, 0); u.flash = f; }
}

// ---------- Armas em primeira pessoa ----------
export { buildGun } from './guns.js';

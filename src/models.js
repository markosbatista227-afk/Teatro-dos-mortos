// Modelos 3D construídos com caixas: zumbis articulados e armas em primeira pessoa.
import * as THREE from 'three';
import { clothTexture, faceTexture } from './textures.js';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const G = {
  torso: box(0.5, 0.62, 0.26), pelvis: box(0.44, 0.24, 0.24), head: box(0.27, 0.3, 0.27),
  arm: box(0.13, 0.66, 0.13), leg: box(0.19, 0.84, 0.19), face: new THREE.PlaneGeometry(0.27, 0.27),
};
G.arm.translate(0, -0.3, 0);   // pivô no ombro
G.leg.translate(0, -0.4, 0);   // pivô no quadril

let clothTex = null, faceTex = null;

const OUTFITS = [0x7a7a80, 0x5a3b34, 0x3d4a58, 0x6a6048, 0x4a2b3a, 0x8a8a7a];
const SKINS = [0x7d8a6a, 0x8a8f78, 0x6f7a66, 0x93957f];

export function buildZombieRig() {
  clothTex = clothTex || clothTexture();
  faceTex = faceTex || faceTexture();
  const cloth = new THREE.MeshLambertMaterial({ map: clothTex, color: 0x888888 });
  const skin = new THREE.MeshLambertMaterial({ color: 0x7d8a6a });
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false });

  const root = new THREE.Group();     // posição / yaw
  const body = new THREE.Group();     // inclinação e queda
  root.add(body);

  const pelvis = new THREE.Mesh(G.pelvis, cloth); pelvis.position.y = 0.92; body.add(pelvis);
  const torsoPivot = new THREE.Group(); torsoPivot.position.y = 1.04; body.add(torsoPivot);
  const torso = new THREE.Mesh(G.torso, cloth); torso.position.y = 0.31; torsoPivot.add(torso);
  const head = new THREE.Mesh(G.head, skin); head.position.y = 0.78; torsoPivot.add(head);
  const face = new THREE.Mesh(G.face, faceMat); face.position.set(0, 0, 0.138); head.add(face);

  const armL = new THREE.Mesh(G.arm, skin); armL.position.set(-0.32, 0.58, 0); torsoPivot.add(armL);
  const armR = new THREE.Mesh(G.arm, skin); armR.position.set(0.32, 0.58, 0); torsoPivot.add(armR);
  const legL = new THREE.Mesh(G.leg, cloth); legL.position.set(-0.12, 0.9, 0); body.add(legL);
  const legR = new THREE.Mesh(G.leg, cloth); legR.position.set(0.12, 0.9, 0); body.add(legR);

  root.userData = { body, torsoPivot, head, armL, armR, legL, legR, cloth, skin, flash: 0 };
  root.traverse(o => { o.frustumCulled = true; });
  return root;
}

export function styleZombie(rig, z) {
  const u = rig.userData;
  u.cloth.color.setHex(OUTFITS[z.outfit % OUTFITS.length]);
  u.skin.color.setHex(SKINS[z.skin % SKINS.length]);
  u.cloth.emissive.setHex(0); u.skin.emissive.setHex(0);
  const s = 0.94 + ((z.id * 37) % 13) / 100;
  rig.scale.set(s, s, s);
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
  u.legL.rotation.x = legSwing; u.legR.rotation.x = -legSwing;
  u.armL.rotation.x = armPitch + armSway; u.armR.rotation.x = armPitch - armSway;
  u.armL.rotation.z = 0.06; u.armR.rotation.z = -0.06;
  u.torsoPivot.rotation.x = lean;
  u.head.rotation.z = z.state === 'hunt' ? Math.sin(a * 0.7) * 0.18 : 0;
  u.head.rotation.x = z.state === 'dead' ? 0.3 : 0.05;
  u.body.rotation.x = tilt;
  u.body.position.y = z.state === 'dead' ? Math.max(0, 0.9 * Math.sin(Math.min(1, z.deadT / 0.55) * Math.PI / 2)) * 0 + (tilt * -0.05) : Math.abs(Math.sin(a)) * 0.04 * (z.state === 'hunt' ? 1 : 0);
  u.body.position.z = z.state === 'dead' ? tilt * 0.35 : 0;
  // flash de dano
  const f = z.hitFlash > 0 ? 0.55 : 0;
  if (f !== u.flash) { u.cloth.emissive.setRGB(f, 0, 0); u.skin.emissive.setRGB(f, 0, 0); u.flash = f; }
}

// ---------- Armas em primeira pessoa ----------
const METAL = new THREE.MeshLambertMaterial({ color: 0x2b2d31 });
const METAL2 = new THREE.MeshLambertMaterial({ color: 0x505358 });
const WOOD = new THREE.MeshLambertMaterial({ color: 0x6a4126 });
const WOOD2 = new THREE.MeshLambertMaterial({ color: 0x3e2716 });
const BLACK = new THREE.MeshLambertMaterial({ color: 0x141416 });
const GLOW = new THREE.MeshBasicMaterial({ color: 0x66ff77 });
const GLOW2 = new THREE.MeshLambertMaterial({ color: 0x33d65a, emissive: 0x0f8a2a });
const BRASS = new THREE.MeshLambertMaterial({ color: 0xb08a3a });
const SKIN = new THREE.MeshLambertMaterial({ color: 0xc9a07c });
const SLEEVE = new THREE.MeshLambertMaterial({ color: 0x3a4a3a });

function part(g, geo, mat, x, y, z) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m;
}
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// A arma aponta para -Z. Retorna { group, muzzle: Vector3 (local), hands }
export function buildGun(id, forDisplay = false) {
  const g = new THREE.Group();
  let muzzleZ = -0.6, muzzleY = 0;
  const add = (w, h, d, mat, x, y, z) => part(g, B(w, h, d), mat, x, y, z);
  switch (id) {
    case 'm1911':
      add(0.05, 0.075, 0.3, METAL2, 0, 0, -0.12); add(0.045, 0.1, 0.1, WOOD2, 0, -0.08, 0.0);
      add(0.04, 0.02, 0.06, BLACK, 0, -0.045, -0.05); muzzleZ = -0.29; break;
    case 'olympia':
      add(0.025, 0.03, 0.62, METAL, -0.016, 0.0, -0.3); add(0.025, 0.03, 0.62, METAL, 0.016, 0.0, -0.3);
      add(0.07, 0.07, 0.2, METAL2, 0, -0.01, 0.05); add(0.065, 0.06, 0.3, WOOD, 0, -0.045, 0.28); add(0.055, 0.04, 0.2, WOOD2, 0, -0.025, -0.1);
      muzzleZ = -0.62; break;
    case 'stakeout':
      add(0.06, 0.06, 0.6, METAL, 0, 0.01, -0.3); add(0.04, 0.04, 0.42, METAL2, 0, -0.04, -0.28);
      add(0.07, 0.07, 0.22, METAL2, 0, -0.01, 0.06); add(0.06, 0.12, 0.08, BLACK, 0, -0.1, 0.06); add(0.05, 0.05, 0.3, BLACK, 0, -0.04, 0.3);
      muzzleZ = -0.6; break;
    case 'm14':
      add(0.045, 0.06, 0.52, METAL, 0, 0.02, -0.32); add(0.06, 0.07, 0.2, WOOD, 0, -0.01, -0.1); add(0.06, 0.09, 0.4, WOOD, 0, -0.03, 0.2);
      add(0.05, 0.1, 0.05, METAL2, 0, -0.1, -0.02); add(0.02, 0.025, 0.04, BLACK, 0, 0.06, -0.52);
      muzzleZ = -0.62; break;
    case 'mp40':
      add(0.055, 0.07, 0.35, METAL2, 0, 0, -0.15); add(0.025, 0.2, 0.025, METAL, 0, -0.14, -0.14); add(0.05, 0.07, 0.1, BLACK, 0, -0.07, 0.07);
      add(0.03, 0.03, 0.24, METAL, 0, 0.01, -0.42); add(0.03, 0.03, 0.2, BLACK, 0, -0.01, 0.32);
      muzzleZ = -0.55; break;
    case 'ak74u':
      add(0.05, 0.08, 0.34, METAL2, 0, 0, -0.1); add(0.045, 0.05, 0.22, WOOD2, 0, -0.01, -0.34); add(0.03, 0.03, 0.14, METAL, 0, 0.0, -0.52);
      add(0.04, 0.17, 0.07, METAL, 0, -0.13, -0.08); add(0.045, 0.1, 0.06, WOOD2, 0, -0.08, 0.1); add(0.03, 0.03, 0.14, BLACK, 0, -0.02, 0.26);
      muzzleZ = -0.6; break;
    case 'mp5k':
      add(0.055, 0.08, 0.34, BLACK, 0, 0, -0.12); add(0.03, 0.03, 0.2, METAL, 0, 0.01, -0.38); add(0.03, 0.17, 0.04, BLACK, 0, -0.13, -0.1);
      add(0.04, 0.1, 0.05, BLACK, 0, -0.08, 0.06); add(0.03, 0.04, 0.16, METAL2, 0, 0.05, -0.02);
      muzzleZ = -0.5; break;
    case 'galil':
      add(0.055, 0.085, 0.5, METAL2, 0, 0, -0.15); add(0.03, 0.03, 0.3, METAL, 0, 0.005, -0.55); add(0.05, 0.15, 0.06, METAL, 0, -0.12, -0.12);
      add(0.04, 0.1, 0.06, BLACK, 0, -0.08, 0.08); add(0.03, 0.06, 0.28, BLACK, 0, -0.01, 0.35); add(0.02, 0.05, 0.08, BLACK, 0, 0.065, -0.7);
      muzzleZ = -0.73; break;
    case 'commando':
      add(0.055, 0.085, 0.46, METAL2, 0, 0, -0.12); add(0.035, 0.035, 0.3, METAL, 0, 0.0, -0.5); add(0.05, 0.16, 0.07, METAL, 0, -0.13, -0.1);
      add(0.04, 0.09, 0.06, WOOD2, 0, -0.08, 0.1); add(0.03, 0.055, 0.28, WOOD2, 0, -0.01, 0.34); add(0.03, 0.05, 0.12, METAL, 0, 0.065, -0.05);
      muzzleZ = -0.66; break;
    case 'rpk':
      add(0.06, 0.09, 0.52, METAL2, 0, 0, -0.14); add(0.032, 0.032, 0.42, METAL, 0, 0.005, -0.62); add(0.06, 0.2, 0.2, BLACK, 0, -0.15, -0.1);
      add(0.04, 0.09, 0.06, WOOD2, 0, -0.08, 0.12); add(0.04, 0.06, 0.3, WOOD2, 0, -0.01, 0.38); add(0.016, 0.09, 0.016, METAL, -0.02, -0.06, -0.78);
      muzzleZ = -0.84; break;
    case 'raygun': {
      add(0.07, 0.09, 0.3, METAL2, 0, 0, -0.05); add(0.05, 0.05, 0.22, METAL2, 0, 0.0, -0.3);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 14), GLOW); ring.position.set(0, 0, -0.34); g.add(ring);
      const ring2 = ring.clone(); ring2.position.z = -0.22; g.add(ring2);
      add(0.04, 0.04, 0.14, GLOW2, 0, 0, -0.45); add(0.05, 0.12, 0.07, METAL, 0, -0.1, 0.03); add(0.045, 0.07, 0.2, METAL2, 0, -0.01, 0.2);
      const fin = add(0.015, 0.12, 0.14, GLOW2, 0, 0.09, -0.12); add(0.1, 0.03, 0.03, METAL, 0, 0.05, -0.28);
      muzzleZ = -0.55; break;
    }
    default:
      add(0.05, 0.07, 0.4, METAL, 0, 0, -0.2);
  }
  if (!forDisplay) {
    // mãos e antebraços (só na primeira pessoa)
    part(g, B(0.075, 0.075, 0.13), SKIN, 0.0, -0.1, -0.2 + (id === 'm1911' ? 0.2 : 0));
    part(g, B(0.075, 0.075, 0.12), SKIN, 0.0, -0.07, Math.min(-0.32, muzzleZ * 0.45));
    part(g, B(0.11, 0.1, 0.4), SLEEVE, 0.02, -0.12, 0.28);
    part(g, B(0.11, 0.1, 0.4), SLEEVE, -0.02, -0.1, -0.05 + Math.min(-0.2, muzzleZ * 0.25)).rotation.x = 0;
  }
  return { group: g, muzzle: new THREE.Vector3(0, muzzleY, muzzleZ) };
}

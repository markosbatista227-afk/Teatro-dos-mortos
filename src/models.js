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
export { buildGun } from './guns.js';

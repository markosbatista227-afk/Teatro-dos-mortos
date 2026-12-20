// Armas em primeira pessoa, inspiradas nos modelos reais, e mãos com luvas detalhadas.
// A arma aponta para -Z. Retorna { group, muzzle }.
import * as THREE from 'three';
import { woodTexture } from './textures.js';

const lam = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
const STEEL = lam(0x2a2c31), STEEL2 = lam(0x4b4e55), BLUED = lam(0x1a1c20), PARK = lam(0x363a36), POLY = lam(0x16171a), POLY2 = lam(0x25262b);
const BRIGHT = lam(0x8d9096), BRASS = lam(0xb08a3a), RUBBER = lam(0x0e0e10), ORANGE = lam(0x7a3a1a);
const GLOW = new THREE.MeshBasicMaterial({ color: 0x66ff77 });
const GLOW2 = lam(0x33d65a, { emissive: 0x0f8a2a });
let WOODM = null, WOODD = null;
const wood = () => WOODM || (WOODM = lam(0x8a5a34, { map: woodTexture('#8a5a34', 16) }));
const woodDark = () => WOODD || (WOODD = lam(0x5a3a22, { map: woodTexture('#5a3a22', 16) }));
const GLOVE = lam(0x2b2824), GLOVE2 = lam(0x1c1a17), PAD = lam(0x111111), SLEEVE = lam(0x3a4a3a), SLEEVE2 = lam(0x2c3a2c), SKINW = lam(0xc9a07c);

function mk(g) {
  const o = {
    box(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; },
    // cilindro com eixo em Z (r1 = ponta de trás, r2 = ponta da frente)
    cyl(r1, r2, len, mat, x, y, z, seg = 8) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg).rotateX(Math.PI / 2), mat); m.position.set(x, y, z); g.add(m); return m; },
    // cilindro vertical
    cylY(r, len, mat, x, y, z, seg = 8) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat); m.position.set(x, y, z); g.add(m); return m; },
  };
  return o;
}

// ---- mãos e braços ----
function handRight(g, x, y, z, trig = true) {          // empunhadura (mão de tiro)
  const o = mk(g);
  o.box(0.075, 0.07, 0.085, GLOVE, x, y, z + 0.03);              // dorso/palma
  o.box(0.06, 0.012, 0.07, PAD, x, y + 0.04, z + 0.03);          // protetor de nós
  o.box(0.026, 0.026, 0.07, GLOVE, x - 0.05, y + 0.012, z - 0.005, 0, 0.35, 0);    // polegar
  o.box(0.022, 0.022, 0.04, GLOVE2, x - 0.058, y + 0.012, z - 0.04, 0, 0.5, 0);
  for (let i = 0; i < 3; i++) {                                    // dedos que envolvem
    o.box(0.022, 0.024, 0.06, GLOVE, x + 0.042, y - 0.012 - i * 0.026, z - 0.0);
    o.box(0.022, 0.024, 0.03, GLOVE2, x + 0.036, y - 0.012 - i * 0.026, z - 0.04);
  }
  if (trig) { o.box(0.02, 0.02, 0.06, GLOVE, x + 0.03, y + 0.03, z - 0.04); o.box(0.018, 0.018, 0.03, GLOVE2, x + 0.03, y + 0.028, z - 0.085); }
  // pulso, luva (punho) e manga
  o.box(0.07, 0.065, 0.07, GLOVE2, x, y + 0.015, z + 0.1);
  o.box(0.095, 0.09, 0.24, SLEEVE, x + 0.005, y + 0.0, z + 0.26, 0.28, 0, 0);
  o.box(0.1, 0.095, 0.05, SLEEVE2, x + 0.005, y + 0.01, z + 0.15, 0.28, 0, 0);     // barra
  o.box(0.105, 0.1, 0.3, SLEEVE, x + 0.01, y - 0.02, z + 0.5, 0.42, 0, 0);
}
function handLeft(g, x, y, z, cup = true) {            // mão de apoio por baixo do guarda-mão
  const o = mk(g);
  o.box(0.085, 0.045, 0.085, GLOVE, x - 0.005, y - 0.045, z);             // palma
  o.box(0.07, 0.012, 0.06, PAD, x - 0.005, y - 0.072, z);
  for (let i = 0; i < 4; i++) {                                              // dedos subindo pelo lado direito
    o.box(0.022, 0.05, 0.02, GLOVE, x + 0.047, y - 0.015, z - 0.032 + i * 0.022);
    o.box(0.02, 0.018, 0.02, GLOVE2, x + 0.035, y + 0.018, z - 0.032 + i * 0.022);
  }
  o.box(0.026, 0.026, 0.065, GLOVE, x - 0.052, y - 0.01, z - 0.012, 0, -0.3, 0.3);   // polegar
  o.box(0.07, 0.06, 0.07, GLOVE2, x - 0.01, y - 0.05, z + 0.08);
  o.box(0.09, 0.085, 0.32, SLEEVE, x - 0.03, y - 0.075, z + 0.28, 0.0, 0.1, 0);
  o.box(0.095, 0.09, 0.05, SLEEVE2, x - 0.025, y - 0.07, z + 0.14, 0, 0.1, 0);
  o.box(0.1, 0.095, 0.3, SLEEVE, x - 0.07, y - 0.1, z + 0.55, 0.12, 0.2, 0);
}

// ---- peças comuns ----
function sights(o, z, zr, y = 0.06) { // massa de mira e alça
  o.box(0.01, 0.028, 0.012, BLUED, 0, y + 0.014, z); o.box(0.004, 0.012, 0.004, BRIGHT, 0, y + 0.034, z);
  o.box(0.03, 0.016, 0.014, BLUED, 0, y, zr); o.box(0.006, 0.014, 0.01, BLUED, -0.011, y + 0.014, zr); o.box(0.006, 0.014, 0.01, BLUED, 0.011, y + 0.014, zr);
}
function triggerGuard(o, y, z, len = 0.09) {
  o.box(0.012, 0.01, len, STEEL, 0, y - 0.03, z); o.box(0.012, 0.035, 0.01, STEEL, 0, y - 0.012, z - len / 2); o.box(0.012, 0.035, 0.01, STEEL, 0, y - 0.012, z + len / 2);
  o.box(0.008, 0.026, 0.008, BLUED, 0, y - 0.01, z + len * 0.15, 0.3, 0, 0);                    // gatilho
}
function ribs(o, mat, n, x0, y, z0, step, w, h, d) { for (let i = 0; i < n; i++) o.box(w, h, d, mat, x0, y, z0 + i * step); }
function perforations(o, n, zs, z0, step, y, rad) {   // furos do refrigerador (MP40 etc.)
  for (let i = 0; i < n; i++) { o.box(rad * 2 + 0.004, 0.012, 0.016, RUBBER, 0, y + 0.012, z0 + i * step); }
}

const SPECS = {
  // grip (mão de tiro): [y, z] ; fore (mão de apoio): [y, z] ; z do muzzle
  m1911: { muzzle: -0.31, grip: [-0.08, 0.02], fore: null },
  olympia: { muzzle: -0.64, grip: [-0.06, 0.12], fore: [-0.03, -0.2] },
  stakeout: { muzzle: -0.58, grip: [-0.1, 0.12], fore: [-0.04, -0.3] },
  m14: { muzzle: -0.66, grip: [-0.07, 0.12], fore: [-0.05, -0.28] },
  mp40: { muzzle: -0.56, grip: [-0.08, 0.04], fore: [-0.17, -0.14] },
  ak74u: { muzzle: -0.58, grip: [-0.1, 0.07], fore: [-0.045, -0.3] },
  mp5k: { muzzle: -0.5, grip: [-0.1, 0.06], fore: [-0.14, -0.14] },
  galil: { muzzle: -0.76, grip: [-0.1, 0.08], fore: [-0.04, -0.34] },
  commando: { muzzle: -0.7, grip: [-0.1, 0.07], fore: [-0.05, -0.3] },
  rpk: { muzzle: -0.88, grip: [-0.1, 0.09], fore: [-0.05, -0.34] },
  raygun: { muzzle: -0.56, grip: [-0.1, 0.04], fore: [-0.05, -0.2] },
};

export function buildGun(id, forDisplay = false) {
  const g = new THREE.Group(), o = mk(g);
  const spec = SPECS[id] || SPECS.m1911;
  switch (id) {
    case 'm1911': {
      o.box(0.032, 0.048, 0.27, STEEL2, 0, 0.0, -0.13);                      // ferrolho (slide)
      o.box(0.034, 0.012, 0.26, BLUED, 0, 0.03, -0.13);                       // topo
      ribs(o, BLUED, 6, 0.0, 0.0, 0.0, 0.0, 0, 0, 0);
      for (let i = 0; i < 6; i++) { o.box(0.036, 0.04, 0.006, BLUED, 0, 0.003, -0.01 + i * 0.012 - 0.0); }  // serrilhas traseiras
      for (let i = 0; i < 4; i++) { o.box(0.036, 0.04, 0.006, BLUED, 0, 0.003, -0.205 + i * 0.011); }           // serrilhas dianteiras
      o.box(0.002, 0.018, 0.05, RUBBER, 0.017, 0.012, -0.1);                  // janela de ejeção
      o.box(0.026, 0.03, 0.24, STEEL, 0, -0.034, -0.1);                       // armação
      o.box(0.024, 0.012, 0.06, STEEL, 0, -0.045, -0.235);                    // trilho
      o.cyl(0.011, 0.011, 0.03, BRIGHT, 0, -0.005, -0.27);                    // bucha do cano
      o.cyl(0.006, 0.006, 0.02, BLUED, 0, -0.005, -0.295);                    // boca do cano
      sights(o, -0.255, -0.0, 0.026);
      o.box(0.026, 0.05, 0.05, STEEL, 0, -0.045, 0.06, -0.25, 0, 0);           // punho
      o.box(0.008, 0.026, 0.04, STEEL, 0, -0.01, 0.03);                       // guarda do punho (beavertail)
      o.box(0.01, 0.02, 0.012, BLUED, 0.0, 0.024, 0.012, 0.4, 0, 0);           // cão
      o.box(0.006, 0.014, 0.03, BRIGHT, -0.018, -0.016, -0.03);               // trava
      for (const sx of [-1, 1]) o.box(0.006, 0.085, 0.066, wood(), sx * 0.019, -0.095, 0.04, -0.22, 0, 0);          // cabos de madeira
      for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) o.box(0.007, 0.005, 0.06, woodDark(), sx * 0.02, -0.07 - i * 0.017, 0.045 - i * 0.014, -0.22, 0, 0);
      o.box(0.024, 0.014, 0.05, STEEL2, 0, -0.145, 0.057, -0.22, 0, 0);       // base do carregador
      o.box(0.02, 0.02, 0.012, BLUED, 0, -0.018, -0.145);                     // pino da trava do ferrolho
      triggerGuard(o, 0.0, -0.01, 0.075);
      break;
    }
    case 'olympia': {
      for (const sx of [-1, 1]) {
        o.cyl(0.0175, 0.0175, 0.58, STEEL, sx * 0.0185, 0.012, -0.34, 10);   // canos lado a lado
        o.cyl(0.0125, 0.0125, 0.012, RUBBER, sx * 0.0185, 0.012, -0.636, 10);
        o.box(0.009, 0.012, 0.09, BLUED, sx * 0.0185, -0.01, -0.07);
      }
      o.box(0.016, 0.01, 0.56, BRIGHT, 0, 0.034, -0.34);                       // alça central
      o.cyl(0.005, 0.005, 0.012, BRASS, 0, 0.044, -0.62);                      // mira de ponta
      o.box(0.07, 0.056, 0.16, STEEL2, 0, -0.005, -0.01);                      // caixa da culatra
      o.box(0.074, 0.06, 0.012, BRIGHT, 0, -0.005, -0.09);                     // dobradiça/chaveta
      for (const sx of [-1, 1]) { o.box(0.014, 0.03, 0.016, STEEL, sx * 0.022, 0.04, 0.05, -0.5, 0, 0); o.box(0.01, 0.014, 0.012, BLUED, sx * 0.022, 0.056, 0.062); } // cães externos
      o.box(0.03, 0.008, 0.012, BRIGHT, 0, 0.026, 0.07);                       // trava de topo
      o.box(0.048, 0.046, 0.26, wood(), 0, -0.045, -0.2);                      // guarda-mão
      o.box(0.054, 0.012, 0.26, woodDark(), 0, -0.07, -0.2);
      o.box(0.01, 0.03, 0.01, BRIGHT, 0, -0.075, -0.075);
      o.box(0.05, 0.06, 0.1, wood(), 0, -0.02, 0.12, 0.0, 0, 0);               // pescoço da coronha
      o.box(0.05, 0.085, 0.2, wood(), 0, -0.045, 0.27, -0.16, 0, 0);           // coronha inclinada
      o.box(0.052, 0.1, 0.014, RUBBER, 0, -0.06, 0.38, -0.16, 0, 0);           // soleira de borracha
      for (let i = 0; i < 5; i++) o.box(0.051, 0.004, 0.14, woodDark(), 0, -0.035 - i * 0.012, 0.25, -0.16, 0, 0);
      triggerGuard(o, -0.01, 0.07, 0.1); o.box(0.006, 0.02, 0.008, BLUED, 0.01, -0.02, 0.05, 0.3, 0, 0);
      break;
    }
    case 'stakeout': {
      o.cyl(0.0185, 0.0185, 0.5, BLUED, 0, 0.018, -0.32, 10);                   // cano curto
      o.cyl(0.015, 0.015, 0.01, RUBBER, 0, 0.018, -0.572, 10);
      o.cyl(0.015, 0.015, 0.42, STEEL2, 0, -0.025, -0.28, 8);                   // tubo-carregador
      o.cyl(0.02, 0.02, 0.016, BRIGHT, 0, -0.025, -0.495, 8);                   // tampa do tubo
      o.box(0.032, 0.012, 0.4, BRIGHT, 0, 0.038, -0.3);                         // alça ventilada
      for (let i = 0; i < 14; i++) o.box(0.034, 0.003, 0.008, BLUED, 0, 0.0445, -0.12 - i * 0.026);
      o.cyl(0.005, 0.005, 0.014, BRASS, 0, 0.043, -0.545, 6);
      o.box(0.062, 0.066, 0.24, STEEL, 0, -0.0, 0.03);                          // receptor
      o.box(0.002, 0.016, 0.06, RUBBER, 0.032, 0.012, 0.02);                    // porta de ejeção
      o.box(0.066, 0.02, 0.05, STEEL2, 0, -0.03, 0.15);                         // carregador de cartuchos
      o.box(0.058, 0.052, 0.19, wood(), 0, -0.032, -0.31);                      // bomba (pump)
      for (let i = 0; i < 6; i++) o.box(0.06, 0.054, 0.006, woodDark(), 0, -0.032, -0.4 + i * 0.03);       // ranhuras
      o.box(0.012, 0.012, 0.012, BLUED, 0, -0.03, -0.17);
      o.box(0.048, 0.08, 0.1, wood(), 0, -0.07, 0.15, 0.55, 0, 0);               // empunhadura em pistola
      for (let i = 0; i < 3; i++) o.box(0.05, 0.003, 0.085, woodDark(), 0, -0.06 - i * 0.015, 0.145 + i * 0.008, 0.55, 0, 0);
      o.box(0.05, 0.062, 0.1, RUBBER, 0, -0.025, 0.35, -0.12, 0, 0);            // soleira de borracha
      triggerGuard(o, -0.01, 0.1, 0.09);
      break;
    }
    case 'm14': {
      o.cyl(0.0105, 0.0105, 0.5, BLUED, 0, 0.022, -0.36, 8);                    // cano
      o.cyl(0.015, 0.012, 0.06, BLUED, 0, 0.022, -0.64, 8);                     // quebra-chamas
      for (let i = 0; i < 3; i++) o.box(0.007, 0.034, 0.012, RUBBER, 0, 0.022, -0.625 - i * 0.015);
      o.cyl(0.012, 0.012, 0.15, STEEL2, 0, -0.005, -0.5, 8);                    // cilindro de gás
      o.box(0.006, 0.05, 0.012, BLUED, 0, 0.055, -0.6);                         // massa de mira (aba)
      o.box(0.032, 0.012, 0.012, BLUED, 0, 0.082, -0.6);
      o.box(0.034, 0.045, 0.3, STEEL, 0, 0.01, -0.13);                          // receptor
      o.box(0.034, 0.006, 0.1, BRIGHT, 0, 0.037, -0.17);                        // tampa
      o.cyl(0.011, 0.011, 0.018, BLUED, -0.001, 0.045, 0.02, 8);                // alça de mira em diopter
      o.box(0.002, 0.014, 0.06, RUBBER, 0.018, 0.015, -0.1);                    // ejeção
      o.box(0.007, 0.007, 0.07, BRIGHT, 0.02, 0.0, -0.05);                      // alavanca de manejo
      o.box(0.014, 0.02, 0.014, BRIGHT, 0.025, 0.0, -0.01);
      o.box(0.05, 0.05, 0.5, wood(), 0, -0.032, -0.2);                          // coronha/guarda-mão longos
      o.box(0.044, 0.01, 0.16, woodDark(), 0, 0.014, -0.4);                     // capa superior do guarda-mão
      o.box(0.046, 0.026, 0.2, wood(), 0, -0.018, -0.46);
      o.box(0.05, 0.08, 0.28, wood(), 0, -0.05, 0.17, -0.1, 0, 0);              // coronha
      o.box(0.052, 0.095, 0.014, RUBBER, 0, -0.06, 0.315, -0.1, 0, 0);          // soleira
      o.box(0.034, 0.1, 0.04, STEEL2, 0, -0.1, -0.12);                          // carregador 20 tiros
      o.box(0.036, 0.012, 0.045, BRIGHT, 0, -0.152, -0.12);
      o.box(0.01, 0.01, 0.01, BRIGHT, 0.027, -0.04, -0.36);                     // fiador de bandoleira
      triggerGuard(o, -0.02, 0.05, 0.1);
      break;
    }
    case 'mp40': {
      o.cyl(0.0205, 0.0205, 0.3, PARK, 0, 0.005, -0.1, 10);                     // tubo do receptor
      o.cyl(0.0205, 0.0205, 0.012, STEEL2, 0, 0.005, 0.054, 10);
      o.cyl(0.0185, 0.0185, 0.2, PARK, 0, 0.012, -0.36, 10);                    // camisa do cano
      for (let i = 0; i < 6; i++) o.box(0.042, 0.011, 0.012, RUBBER, 0, 0.012, -0.28 - i * 0.026);   // furos
      o.cyl(0.0085, 0.0085, 0.05, BLUED, 0, 0.012, -0.5, 8);                    // boca do cano
      o.box(0.034, 0.02, 0.02, BLUED, 0, 0.04, -0.5);                           // proteção da massa de mira
      o.box(0.005, 0.02, 0.008, BRIGHT, 0, 0.056, -0.5);
      o.box(0.01, 0.014, 0.012, BLUED, 0, 0.045, -0.03); o.box(0.026, 0.008, 0.012, BLUED, 0, 0.037, -0.03);     // alça de mira
      o.box(0.01, 0.01, 0.07, BRIGHT, 0.024, 0.014, -0.1);                      // trilho do ferrolho
      o.box(0.016, 0.016, 0.016, BLUED, 0.03, 0.014, -0.04);                    // manete de armar
      o.box(0.038, 0.07, 0.15, POLY2, 0, -0.045, 0.01);                         // caixa do gatilho (baquelite)
      for (let i = 0; i < 6; i++) o.box(0.04, 0.062, 0.005, POLY, 0, -0.045, -0.055 + i * 0.022);
      o.box(0.034, 0.075, 0.05, POLY2, 0, -0.1, 0.06, -0.22, 0, 0);              // empunhadura
      o.box(0.026, 0.28, 0.04, STEEL2, 0, -0.18, -0.12);                         // carregador longo de 32 tiros
      for (let i = 0; i < 7; i++) o.box(0.028, 0.004, 0.042, BLUED, 0, -0.07 - i * 0.034, -0.12);
      o.box(0.034, 0.014, 0.05, STEEL, 0, -0.325, -0.12);
      o.box(0.01, 0.012, 0.16, STEEL, 0.017, -0.04, 0.18);                       // coronha de arame dobrada
      o.box(0.01, 0.012, 0.16, STEEL, -0.017, -0.04, 0.18);
      o.box(0.044, 0.05, 0.016, STEEL, 0, -0.04, 0.27);
      triggerGuard(o, -0.01, 0.03, 0.07);
      break;
    }
    case 'ak74u': {
      o.box(0.044, 0.06, 0.26, PARK, 0, 0.0, -0.06);                            // receptor
      o.box(0.046, 0.016, 0.26, STEEL2, 0, 0.035, -0.06);                       // tampa estampada
      for (let i = 0; i < 4; i++) o.box(0.048, 0.01, 0.006, BLUED, 0, 0.037, -0.14 + i * 0.05);
      o.cyl(0.0105, 0.0105, 0.2, BLUED, 0, 0.02, -0.35, 8);                      // cano curto
      o.cyl(0.0125, 0.0125, 0.026, BLUED, 0, 0.02, -0.28, 8);                    // bloco de gás
      o.cyl(0.011, 0.011, 0.14, STEEL, 0, 0.044, -0.3, 8);                       // tubo de gás
      o.cyl(0.012, 0.016, 0.07, BLUED, 0, 0.02, -0.5, 8);                        // freio de boca cônico (74u)
      for (let i = 0; i < 2; i++) o.box(0.036, 0.007, 0.012, RUBBER, 0, 0.02, -0.51 - i * 0.02);
      o.box(0.006, 0.04, 0.008, BLUED, 0, 0.06, -0.47); o.box(0.026, 0.01, 0.01, BLUED, 0, 0.082, -0.47);      // mira frontal
      o.box(0.022, 0.012, 0.028, BLUED, 0, 0.049, -0.17);                        // alça de mira
      o.box(0.042, 0.042, 0.13, POLY2, 0, -0.014, -0.32);                        // guarda-mão (polímero)
      for (let i = 0; i < 5; i++) o.box(0.044, 0.044, 0.005, POLY, 0, -0.014, -0.37 + i * 0.022);
      o.box(0.008, 0.008, 0.05, BRIGHT, 0.027, 0.02, -0.05);                     // manete de armar
      o.box(0.012, 0.016, 0.014, BRIGHT, 0.03, 0.016, -0.02);
      // carregador curvo (banana)
      o.box(0.032, 0.09, 0.05, ORANGE, 0, -0.085, -0.075, 0.12, 0, 0); o.box(0.032, 0.08, 0.05, ORANGE, 0, -0.165, -0.04, 0.3, 0, 0);
      o.box(0.034, 0.012, 0.052, BLUED, 0, -0.21, -0.02, 0.3, 0, 0);
      for (let i = 0; i < 4; i++) o.box(0.034, 0.003, 0.05, POLY, 0, -0.06 - i * 0.03, -0.07 + i * 0.012, 0.2, 0, 0);
      o.box(0.034, 0.075, 0.046, POLY, 0, -0.065, 0.075, -0.3, 0, 0);            // empunhadura
      o.box(0.011, 0.011, 0.17, STEEL, 0.021, 0.0, 0.2);                         // coronha de aço dobrável (estendida)
      o.box(0.011, 0.011, 0.17, STEEL, -0.021, 0.0, 0.2);
      o.box(0.05, 0.075, 0.014, STEEL2, 0, 0.0, 0.29); o.box(0.011, 0.06, 0.011, STEEL, 0, -0.0, 0.12);
      triggerGuard(o, -0.01, 0.03, 0.08);
      break;
    }
    case 'mp5k': {
      o.box(0.044, 0.062, 0.22, POLY, 0, 0.0, -0.05);                           // receptor
      o.cyl(0.0095, 0.0095, 0.18, BLUED, 0, 0.012, -0.28, 8);                    // cano
      o.cyl(0.0125, 0.0125, 0.03, BLUED, 0, 0.012, -0.4, 8);                     // supressor de chama
      for (let i = 0; i < 3; i++) o.box(0.028, 0.006, 0.01, RUBBER, 0, 0.012, -0.4 - i * 0.012);
      o.box(0.046, 0.05, 0.16, POLY, 0, -0.008, -0.24);                          // guarda-mão
      for (let i = 0; i < 5; i++) o.box(0.048, 0.003, 0.14, POLY2, 0, 0.012 - i * 0.012, -0.24);
      o.box(0.032, 0.05, 0.03, POLY, 0, -0.07, -0.3);                            // empunhadura vertical
      for (let i = 0; i < 4; i++) o.box(0.034, 0.004, 0.032, RUBBER, 0, -0.05 - i * 0.012, -0.3);
      o.cylY(0.014, 0.022, BLUED, 0, 0.046, -0.01, 8);                           // alça tambor
      o.box(0.008, 0.028, 0.01, BLUED, 0, 0.044, -0.36); o.cylY(0.01, 0.01, BLUED, 0, 0.048, -0.37, 8);    // massa com anel
      o.box(0.036, 0.04, 0.07, POLY, 0, -0.03, 0.08);                           // caixa do gatilho
      o.box(0.034, 0.075, 0.046, POLY, 0, -0.075, 0.09, -0.3, 0, 0);             // punho
      o.box(0.008, 0.018, 0.012, BRIGHT, -0.024, -0.02, 0.07);                   // seletor
      // carregador curvo 30 tiros
      o.box(0.028, 0.1, 0.045, POLY, 0, -0.08, -0.07, 0.07, 0, 0); o.box(0.028, 0.08, 0.045, POLY, 0, -0.17, -0.052, 0.17, 0, 0);
      o.box(0.03, 0.012, 0.048, STEEL, 0, -0.215, -0.04, 0.17, 0, 0);
      o.box(0.012, 0.016, 0.07, STEEL, 0, 0.0, 0.14);                            // placa traseira (sem coronha)
      o.box(0.04, 0.05, 0.018, POLY2, 0, 0.0, 0.18);
      o.cyl(0.011, 0.011, 0.03, STEEL, 0.0, 0.0, 0.205, 8);                      // tampa traseira
      o.box(0.008, 0.008, 0.05, BRIGHT, 0.026, 0.018, -0.07);                    // manete
      triggerGuard(o, -0.01, 0.06, 0.07);
      break;
    }
    case 'galil': {
      o.box(0.042, 0.062, 0.34, PARK, 0, 0.0, -0.08);                           // receptor estampado
      o.box(0.044, 0.014, 0.34, STEEL2, 0, 0.037, -0.08);
      o.cyl(0.0115, 0.0115, 0.3, BLUED, 0, 0.02, -0.44, 8);                      // cano
      o.cyl(0.015, 0.015, 0.07, BLUED, 0, 0.02, -0.74, 8);                       // quebra-chamas
      for (let i = 0; i < 3; i++) o.box(0.006, 0.036, 0.01, RUBBER, 0, 0.02, -0.73 + i * 0.018);
      o.cyl(0.014, 0.014, 0.03, STEEL, 0, 0.026, -0.56, 8);                      // bloco de gás
      o.cyl(0.008, 0.008, 0.2, STEEL, 0, 0.046, -0.48, 6);                       // tubo de gás
      o.box(0.054, 0.046, 0.22, POLY, 0, -0.005, -0.36);                         // guarda-mão
      for (let i = 0; i < 8; i++) o.box(0.056, 0.048, 0.005, POLY2, 0, -0.005, -0.455 + i * 0.026);
      o.box(0.022, 0.04, 0.012, BLUED, 0, 0.065, -0.62); o.box(0.004, 0.026, 0.004, BRIGHT, 0, 0.09, -0.62);   // mira frontal com proteção
      o.box(0.008, 0.044, 0.01, BLUED, -0.011, 0.066, -0.62); o.box(0.008, 0.044, 0.01, BLUED, 0.011, 0.066, -0.62);
      o.box(0.044, 0.01, 0.012, BLUED, 0, 0.056, -0.05); o.box(0.01, 0.03, 0.012, BLUED, 0.014, 0.07, -0.05); o.box(0.01, 0.03, 0.012, BLUED, -0.014, 0.07, -0.05);   // alça
      o.box(0.012, 0.012, 0.012, STEEL, 0.032, 0.02, -0.07);                     // manete (lado)
      o.box(0.008, 0.008, 0.07, BRIGHT, 0.026, 0.022, -0.1);
      o.box(0.034, 0.095, 0.05, STEEL2, 0, -0.08, -0.08, 0.1, 0, 0); o.box(0.034, 0.085, 0.05, STEEL2, 0, -0.16, -0.055, 0.25, 0, 0);   // carregador curvo
      for (let i = 0; i < 4; i++) o.box(0.036, 0.003, 0.05, BLUED, 0, -0.06 - i * 0.03, -0.075 + i * 0.012, 0.18, 0, 0);
      o.box(0.034, 0.075, 0.046, POLY, 0, -0.075, 0.085, -0.3, 0, 0);            // empunhadura
      o.box(0.01, 0.012, 0.22, STEEL, 0.02, 0.012, 0.28); o.box(0.01, 0.012, 0.22, STEEL, -0.02, 0.012, 0.28);   // coronha esqueleto
      o.box(0.01, 0.07, 0.012, STEEL, 0.02, -0.02, 0.2); o.box(0.01, 0.06, 0.012, STEEL, -0.02, -0.02, 0.2);
      o.box(0.054, 0.08, 0.016, RUBBER, 0, -0.01, 0.395);
      triggerGuard(o, -0.01, 0.045, 0.08);
      break;
    }
    case 'commando': {
      o.box(0.04, 0.052, 0.2, PARK, 0, 0.0, -0.01);                              // receptor superior
      o.box(0.038, 0.04, 0.14, PARK, 0, -0.045, 0.01);                           // inferior
      o.box(0.01, 0.026, 0.05, BLUED, 0.0, 0.048, 0.0);                           // alça de transporte (rail)
      o.box(0.01, 0.008, 0.14, STEEL2, 0, 0.066, -0.02); o.box(0.01, 0.018, 0.012, BLUED, 0, 0.058, 0.04);
      o.cylY(0.01, 0.02, BLUED, 0, 0.03, 0.06, 8);                                // alavanca de armar
      o.box(0.024, 0.012, 0.05, BLUED, 0, 0.027, 0.08);
      o.cyl(0.0105, 0.0105, 0.34, BLUED, 0, 0.012, -0.32, 8);                     // cano fino
      o.box(0.048, 0.056, 0.15, POLY, 0, -0.006, -0.19);                          // guarda-mão triangular
      for (let i = 0; i < 6; i++) o.box(0.05, 0.003, 0.14, POLY2, 0, 0.018 - i * 0.012, -0.19);
      o.cyl(0.0165, 0.0165, 0.17, STEEL, 0, 0.012, -0.6, 10);                     // moderador longo (XM177)
      for (let i = 0; i < 4; i++) o.box(0.036, 0.003, 0.008, BLUED, 0, 0.012, -0.55 - i * 0.03);
      o.box(0.012, 0.05, 0.02, BLUED, 0, 0.044, -0.38);                           // suporte da massa de mira
      o.box(0.004, 0.02, 0.004, BRIGHT, 0, 0.07, -0.38);
      o.box(0.032, 0.1, 0.05, STEEL2, 0, -0.1, -0.03, 0.08, 0, 0); o.box(0.032, 0.012, 0.052, BLUED, 0, -0.155, -0.02, 0.08, 0, 0);   // carregador 30
      for (let i = 0; i < 4; i++) o.box(0.034, 0.003, 0.05, BLUED, 0, -0.07 - i * 0.025, -0.03, 0.08, 0, 0);
      o.box(0.034, 0.075, 0.046, POLY, 0, -0.092, 0.09, -0.3, 0, 0);              // empunhadura
      o.box(0.014, 0.014, 0.1, STEEL2, 0, -0.018, 0.2);                           // tubo da coronha retrátil
      o.box(0.04, 0.052, 0.2, POLY, 0, -0.03, 0.27, 0.05, 0, 0);                  // coronha
      o.box(0.042, 0.06, 0.014, RUBBER, 0, -0.03, 0.375, 0.05, 0, 0);
      o.box(0.01, 0.014, 0.02, BRIGHT, 0.021, -0.016, 0.0);                       // porta de ejeção
      triggerGuard(o, -0.02, 0.04, 0.08);
      break;
    }
    case 'rpk': {
      o.box(0.044, 0.064, 0.3, PARK, 0, 0.0, -0.1);                              // receptor
      o.box(0.046, 0.014, 0.3, STEEL2, 0, 0.038, -0.1);
      o.cyl(0.0125, 0.0125, 0.52, BLUED, 0, 0.02, -0.52, 8);                      // cano longo e pesado
      o.cyl(0.0145, 0.0145, 0.05, BLUED, 0, 0.02, -0.82, 8);                      // freio de boca
      for (let i = 0; i < 3; i++) o.box(0.034, 0.006, 0.01, RUBBER, 0, 0.02, -0.82 - i * 0.012);
      o.cyl(0.01, 0.01, 0.34, STEEL, 0, 0.048, -0.52, 6);                         // tubo de gás
      o.box(0.05, 0.05, 0.24, wood(), 0, -0.008, -0.44);                          // guarda-mão de madeira
      o.box(0.044, 0.014, 0.18, woodDark(), 0, 0.032, -0.45);
      o.box(0.012, 0.036, 0.012, BLUED, 0, 0.06, -0.78); o.box(0.03, 0.01, 0.014, BLUED, 0, 0.086, -0.78);
      o.box(0.024, 0.018, 0.026, BLUED, 0, 0.052, -0.14);                         // alça
      // bipé dobrado
      o.cyl(0.004, 0.004, 0.18, STEEL, -0.016, -0.04, -0.68, 5); o.cyl(0.004, 0.004, 0.18, STEEL, 0.016, -0.04, -0.68, 5);
      o.box(0.044, 0.016, 0.02, STEEL, 0, -0.03, -0.6);
      // carregador longo curvo de 40
      o.box(0.034, 0.1, 0.06, ORANGE, 0, -0.1, -0.1, 0.06, 0, 0); o.box(0.034, 0.1, 0.06, ORANGE, 0, -0.2, -0.085, 0.14, 0, 0);
      o.box(0.036, 0.014, 0.064, BLUED, 0, -0.255, -0.07, 0.14, 0, 0);
      for (let i = 0; i < 6; i++) o.box(0.036, 0.003, 0.06, POLY, 0, -0.06 - i * 0.034, -0.1 + i * 0.01, 0.1, 0, 0);
      o.box(0.034, 0.075, 0.046, woodDark(), 0, -0.075, 0.08, -0.3, 0, 0);       // empunhadura de madeira
      o.box(0.048, 0.074, 0.3, wood(), 0, -0.01, 0.31, 0.0, 0, 0);               // coronha fixa
      o.box(0.044, 0.05, 0.12, wood(), 0, 0.0, 0.14);
      o.box(0.05, 0.084, 0.014, RUBBER, 0, -0.02, 0.465);
      o.box(0.008, 0.008, 0.05, BRIGHT, 0.028, 0.02, -0.05);                      // manete de armar
      o.box(0.012, 0.016, 0.014, BRIGHT, 0.03, 0.02, -0.02);
      triggerGuard(o, -0.01, 0.045, 0.08);
      break;
    }
    case 'raygun': {
      o.cyl(0.04, 0.04, 0.26, STEEL2, 0, 0.0, -0.03, 14);                         // corpo cilíndrico
      o.cyl(0.03, 0.025, 0.2, STEEL, 0, 0.0, -0.27, 12);                          // câmara frontal
      for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.036 - i * 0.003, 0.008, 6, 14), GLOW); r.position.set(0, 0, -0.14 - i * 0.05); g.add(r); }
      o.cyl(0.02, 0.012, 0.1, GLOW2, 0, 0, -0.43, 10);                            // ponteira brilhante
      o.cyl(0.014, 0.014, 0.012, GLOW, 0, 0, -0.485, 10);
      o.box(0.012, 0.13, 0.16, GLOW2, 0, 0.09, -0.1); o.box(0.012, 0.1, 0.12, METALX(), 0, -0.07, -0.13);    // aletas
      o.box(0.1, 0.012, 0.12, METALX(), 0, 0.01, -0.12);
      o.cyl(0.018, 0.018, 0.1, GLOW2, 0.052, 0.012, 0.0, 8); o.cyl(0.018, 0.018, 0.1, GLOW2, -0.052, 0.012, 0.0, 8);    // tubos de energia laterais
      o.cyl(0.022, 0.022, 0.014, STEEL, 0.052, 0.012, 0.055, 8); o.cyl(0.022, 0.022, 0.014, STEEL, -0.052, 0.012, 0.055, 8);
      o.box(0.05, 0.1, 0.06, STEEL, 0, -0.08, 0.05, -0.3, 0, 0);                  // empunhadura
      for (let i = 0; i < 3; i++) o.box(0.052, 0.006, 0.062, BLUED, 0, -0.06 - i * 0.02, 0.05 - i * 0.006, -0.3, 0, 0);
      o.box(0.06, 0.07, 0.16, STEEL2, 0, -0.01, 0.17);                            // coronha traseira
      o.cyl(0.03, 0.03, 0.012, GLOW, 0, -0.01, 0.255, 10);
      o.box(0.012, 0.04, 0.1, GLOW2, 0, 0.055, 0.1);
      triggerGuard(o, -0.0, 0.0, 0.08);
      break;
    }
    default:
      o.box(0.05, 0.07, 0.4, STEEL, 0, 0, -0.2);
  }
  if (!forDisplay) {
    const [gy, gz] = spec.grip;
    handRight(g, 0.0, gy + 0.006, gz);
    if (spec.fore) handLeft(g, 0.0, spec.fore[0], spec.fore[1]);
    else { // pistola: duas mãos
      handLeft(g, -0.012, -0.075, 0.035, false);
    }
  }
  return { group: g, muzzle: new THREE.Vector3(0, 0, spec.muzzle) };
}
let _mx = null; const METALX = () => _mx || (_mx = lam(0x5a5e66));

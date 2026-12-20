// Configuração central do jogo: armas, perks, progressão de rounds.

export const PLAYER = {
  radius: 0.34,
  eyeHeight: 1.62,
  walk: 3.4,
  sprint: 5.4,
  adsMul: 0.62,
  maxHp: 100,
  regenDelay: 4.5,
  regenRate: 38,
};

// Maior degrau (m) que jogador e zumbis conseguem subir andando.
export const STEP_UP = 0.46;

export const VICTORY_ROUND = 15;

// cls: define o modelo na mão, a plaqueta na parede e o som.
export const WEAPONS = {
  m1911: {
    id: 'm1911', name: 'M1911', cls: 'pistol', auto: false, dmg: 36, interval: 0.16,
    mag: 8, reserve: 80, reload: 1.6, pellets: 1, spread: 0.012, ads: 0.004,
    kick: 0.018, range: 90, falloff: [40, 90], price: 0, ammoPrice: 200, snd: 'pistol', headMul: 2.0,
  },
  olympia: {
    id: 'olympia', name: 'Cano Duplo', cls: 'shotgun', auto: false, dmg: 26, interval: 0.2,
    mag: 2, reserve: 38, reload: 2.4, pellets: 8, spread: 0.055, ads: 0.04,
    kick: 0.07, range: 30, falloff: [5, 15], price: 500, ammoPrice: 250, snd: 'shotgun', headMul: 1.5,
  },
  m14: {
    id: 'm14', name: 'M14', cls: 'rifle', auto: false, dmg: 125, interval: 0.22,
    mag: 8, reserve: 96, reload: 2.1, pellets: 1, spread: 0.006, ads: 0.0012,
    kick: 0.03, range: 120, falloff: [60, 120], price: 500, ammoPrice: 250, snd: 'rifle', headMul: 2.2,
  },
  mp40: {
    id: 'mp40', name: 'MP40', cls: 'smg', auto: true, dmg: 40, interval: 0.085,
    mag: 32, reserve: 192, reload: 2.0, pellets: 1, spread: 0.022, ads: 0.009,
    kick: 0.012, range: 70, falloff: [20, 60], price: 1000, ammoPrice: 500, snd: 'smg', headMul: 2.0,
  },
  ak74u: {
    id: 'ak74u', name: 'AK-74u', cls: 'smg', auto: true, dmg: 46, interval: 0.078,
    mag: 30, reserve: 270, reload: 2.1, pellets: 1, spread: 0.024, ads: 0.009,
    kick: 0.016, range: 80, falloff: [25, 70], price: 1200, ammoPrice: 600, snd: 'smg2', headMul: 2.0,
  },
  mp5k: {
    id: 'mp5k', name: 'MP5K', cls: 'smg', auto: true, dmg: 40, interval: 0.068,
    mag: 30, reserve: 240, reload: 1.9, pellets: 1, spread: 0.02, ads: 0.008,
    kick: 0.011, range: 70, falloff: [20, 60], price: 1000, ammoPrice: 500, snd: 'smg', headMul: 2.0,
  },
  stakeout: {
    id: 'stakeout', name: 'Pump 12', cls: 'shotgun', auto: false, dmg: 34, interval: 0.85,
    mag: 6, reserve: 54, reload: 3.2, pellets: 8, spread: 0.048, ads: 0.032,
    kick: 0.09, range: 35, falloff: [6, 18], price: 1500, ammoPrice: 750, snd: 'shotgun2', headMul: 1.5,
  },
  galil: {
    id: 'galil', name: 'Galil', cls: 'rifle', auto: true, dmg: 64, interval: 0.095,
    mag: 35, reserve: 315, reload: 2.4, pellets: 1, spread: 0.018, ads: 0.006,
    kick: 0.02, range: 110, falloff: [50, 110], price: 2000, ammoPrice: 1000, snd: 'rifle2', headMul: 2.0,
  },
  commando: {
    id: 'commando', name: 'Fuzil C-33', cls: 'rifle', auto: true, dmg: 74, interval: 0.1,
    mag: 30, reserve: 270, reload: 2.3, pellets: 1, spread: 0.016, ads: 0.005,
    kick: 0.021, range: 110, falloff: [50, 110], price: 1200, ammoPrice: 600, snd: 'rifle2', headMul: 2.0,
  },
  rpk: {
    id: 'rpk', name: 'RPK', cls: 'lmg', auto: true, dmg: 68, interval: 0.085,
    mag: 100, reserve: 400, reload: 4.6, pellets: 1, spread: 0.024, ads: 0.009,
    kick: 0.017, range: 110, falloff: [50, 110], price: 0, ammoPrice: 1200, snd: 'rifle2', headMul: 2.0,
  },
  raygun: {
    id: 'raygun', name: 'Desintegrador', cls: 'raygun', auto: false, dmg: 1000, interval: 0.28,
    mag: 20, reserve: 160, reload: 3.0, pellets: 1, spread: 0.004, ads: 0.0, kick: 0.03,
    range: 100, falloff: [100, 100], price: 0, ammoPrice: 4500, snd: 'raygun', headMul: 1.0,
    projectile: true, speed: 62, splash: 2.6,
  },
};

// Armas que podem sair da Caixa Misteriosa (peso maior = mais comum)
export const BOX_POOL = [
  ['olympia', 10], ['m14', 10], ['mp40', 10], ['ak74u', 9], ['mp5k', 9],
  ['stakeout', 8], ['galil', 7], ['commando', 7], ['rpk', 6], ['raygun', 3],
];

export const PERKS = {
  jug: { id: 'jug', name: 'Tônico Vital', cost: 2500, color: '#c4121a', desc: 'Vida máxima 250' },
  speed: { id: 'speed', name: 'Elixir Ágil', cost: 3000, color: '#1f9d55', desc: 'Recarga 2x mais rápida' },
  dtap: { id: 'dtap', name: 'Dedo Nervoso', cost: 2000, color: '#d99a1a', desc: 'Cadência de tiro +50%' },
  qr: { id: 'qr', name: 'Segunda Chance', cost: 1500, color: '#2b7bd6', desc: 'Reanima você uma vez' },
};

export const DOOR_PRICES = { A: 750, B: 750, C: 1000, D: 1250, E: 1250, F: 1000, G: 1000 };
export const DOOR_NAMES = {
  A: 'Bar do Teatro', B: 'Sala de Projeção', C: 'Plateia', D: 'Bastidores (esq.)',
  E: 'Bastidores (dir.)', F: 'Corredor dos Camarins', G: 'Corredor dos Camarins',
};

export const BOX_COST = 950;
export const GRENADE_PRICE = 250;
export const MAX_GRENADES = 4;

export const SCORE = { hit: 10, kill: 60, head: 100, melee: 130, explosive: 50, repair: 10 };

export function zombieHealth(r) {
  if (r < 10) return 150 + 100 * (r - 1);
  let h = 950;
  for (let i = 10; i <= r; i++) h *= 1.08;
  return Math.round(h);
}

export function zombieCount(r) {
  const t = [6, 8, 12, 16, 22];
  if (r <= 5) return t[r - 1];
  const k = r - 5;
  return Math.round(22 + k * 5.5 + k * k * 0.15);
}

export const QUALITY = {
  low: { maxAlive: 14, pixelRatio: 0.7, fogParticles: 0, lamps: 2, antialias: false, particles: 80 },
  medium: { maxAlive: 18, pixelRatio: 0.9, fogParticles: 10, lamps: 3, antialias: false, particles: 160 },
  high: { maxAlive: 24, pixelRatio: 1.25, fogParticles: 22, lamps: 4, antialias: true, particles: 260 },
};

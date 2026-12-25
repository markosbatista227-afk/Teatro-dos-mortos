// Simulação do jogo (sem gráficos). Toda a lógica de jogo vive aqui para poder ser testada em Node.

import {
  PLAYER, STEP_UP, WEAPONS, BOX_POOL, PERKS, BOX_COST, GRENADE_PRICE, MAX_GRENADES, SCORE,
  VICTORY_ROUND, zombieHealth, zombieCount, QUALITY,
} from './config.js';
import { buildMap, isSolidChar, charHeight, isDoorChar, isDigitChar } from './map.js';
import { Nav } from './nav.js';
import { buildForest } from './forest.js';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function makeInput() {
  return {
    moveX: 0, moveZ: 0, lookX: 0, lookY: 0,
    fire: false, aim: false, sprint: false, interactHeld: false,
    autoFire: false, aimAssist: false,
    pressed: { reload: false, swap: false, grenade: false, melee: false, interact: false },
  };
}

export class Game {
  constructor(opts = {}) {
    this.rand = mulberry32(opts.seed ?? (Date.now() & 0x7fffffff));
    this.quality = opts.quality || 'medium';
    this.maxAlive = QUALITY[this.quality].maxAlive;
    this.map = opts.map === 'floresta' ? buildForest() : buildMap();
    this.events = [];
    this.time = 0;
    this.round = 0;
    this.state = 'playing'; // 'playing' | 'dead'
    this.zombies = [];
    this.nextZid = 1;
    this.grenadesActive = [];
    this.projectiles = [];
    this.victoryReached = false;
    this.stats = { kills: 0, headshots: 0, shots: 0, hits: 0, pointsEarned: 0, repairs: 0 };
    this.spawn = { total: 0, spawned: 0, killed: 0, timer: 0, inter: 3.0, active: false };

    // Caixa Misteriosa: só um local ativo por vez
    const m = this.map;
    for (const loc of m.boxLocs) m.g[loc.z][loc.x] = '.';
    const early = m.boxLocs.filter(l => m.zoneAt(l.x, l.z) !== undefined);
    const pickFrom = m.boxLocs.filter(l => Math.hypot(l.cx - m.start.x, l.cz - m.start.z) < 40);
    const first = pickFrom[Math.floor(this.rand() * pickFrom.length)] || early[0];
    this.box = {
      loc: m.boxLocs.indexOf(first), state: 'closed', t: 0, weapon: null, display: null,
      uses: 0, teddy: false, spinDur: 4.0, readyDur: 9.0, cycleT: 0,
    };
    m.g[first.z][first.x] = 'b';

    this.nav = new Nav(m);
    this.zoneActive = new Uint8Array(m.zoneCount);
    this.recomputeZones();

    this.player = {
      x: m.start.x, z: m.start.z, y: 0, vy: 0, yaw: Math.PI, pitch: 0, hp: PLAYER.maxHp, maxHp: PLAYER.maxHp,
      points: 500, weapons: [{ id: 'm1911', mag: WEAPONS.m1911.mag, reserve: WEAPONS.m1911.reserve, nextShot: 0 }, null],
      cur: 0, grenades: 2, perks: { jug: false, speed: false, dtap: false, qr: false }, qrUsed: 0,
      reload: null, triggerHeld: false, lastHurt: -99, ads: 0, sprinting: false, moving: false,
      invuln: 0, meleeCool: 0, grenadeCool: 0, stepDist: 0, repairT: 0, prompt: null, emptyClicked: false,
      swapT: 0,
    };
    if (m.smooth) this.player.y = m.hAtF(m.start.x, m.start.z);
    this.nav.update(this.player.x, this.player.z);
  }

  emit(type, data = {}) { data.type = type; this.events.push(data); }
  drainEvents() { const e = this.events; this.events = []; return e; }

  // ---------- utilidades de mapa ----------
  cellChar(cx, cz) {
    const m = this.map;
    if (cx < 0 || cx >= m.W || cz < 0 || cz >= m.H) return ' ';
    return m.g[cz][cx];
  }
  solidAt(cx, cz) { return isSolidChar(this.cellChar(cx, cz)); }

  // ---------- relevo ----------
  // Altura do piso (ou do topo do móvel) de uma célula
  topOf(ch, fh, i) {
    if (ch === '#' || isDoorChar(ch) || isDigitChar(ch)) return this.map.wt && i !== undefined ? this.map.wt[i] : 4.5;
    if (ch === ' ') return 0;
    return fh + charHeight(ch);
  }
  // O ponto (célula, altura y) está dentro de algo sólido?
  blocksAt(cx, cz, y) {
    const m = this.map;
    if (cx < 0 || cx >= m.W || cz < 0 || cz >= m.H) return y < 0;
    const ch = m.g[cz][cx], fh = m.h[cz * m.W + cx];
    if (ch === 'w') return y < fh + 0.9 || y > fh + 2.4;
    return y < this.topOf(ch, fh, cz * m.W + cx);
  }
  ceilAt(x, z) {
    const m = this.map;
    if (m.roof) {
      const cx = Math.floor(x), cz = Math.floor(z);
      if (cx < 0 || cz < 0 || cx >= m.W || cz >= m.H) return 60;
      const r = m.roof[cz * m.W + cx];
      return r > 0 ? r : 60;
    }
    for (const c of this.map.ceilings) if (x >= c.x0 && x < c.x1 && z >= c.z0 && z < c.z1) return c.y;
    return 4.6;
  }
  // Piso sob um círculo (raio r) em (x,z), para quem está na altura y
  groundAt(x, z, y, r = 0.2) {
    const m = this.map, W = m.W;
    if (m.smooth) return m.hAtF(x, z);
    let best = -Infinity;
    const x0 = Math.floor(x - r), x1 = Math.floor(x + r), z0 = Math.floor(z - r), z1 = Math.floor(z + r);
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      if (cx < 0 || cx >= W || cz < 0 || cz >= m.H || this.solidAt(cx, cz)) continue;
      const h = m.h[cz * W + cx];
      if (h > y + STEP_UP + 0.01) continue;
      if (h > best) best = h;
    }
    return best === -Infinity ? y : best;
  }

  // Sobe degraus rápido, desce suave e cai com gravidade
  updateVertical(p, dt) {
    const g = this.groundAt(p.x, p.z, p.y);
    if (p.y < g) { p.y = Math.min(g, p.y + 14 * dt); p.vy = 0; }
    else if (p.y > g + 1e-4) {
      if (p.vy === 0 && p.y - g <= 0.5) p.y = Math.max(g, p.y - 8 * dt);
      else {
        p.vy -= 22 * dt; p.y += p.vy * dt;
        if (p.y <= g) { if (p.vy < -5) this.emit('land'); p.y = g; p.vy = 0; }
      }
    } else { p.y = g; p.vy = 0; }
  }

  // Zumbis acompanham o piso (a navegação já evita desníveis grandes)
  followGround(z, dt) {
    const g = this.groundAt(z.x, z.z, z.y, 0.2), d = g - z.y;
    if (Math.abs(d) > 0.7) z.y = g;
    else z.y += clamp(d, -9 * dt, 9 * dt);
  }

  // drop: maior queda que o corpo aceita ao entrar numa célula (zumbis não pulam de degraus altos)
  resolveWalls(p, r, drop = Infinity) {
    const m = this.map, W = m.W, py = p.y || 0;
    for (let it = 0; it < 3; it++) {
      const x0 = Math.floor(p.x - r), x1 = Math.floor(p.x + r);
      const z0 = Math.floor(p.z - r), z1 = Math.floor(p.z + r);
      for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
        let solid = this.solidAt(cx, cz);
        if (!solid) {
          const h = m.h[cz * W + cx];
          solid = h > py + STEP_UP + 0.01 || h < py - drop - 0.01;
        }
        if (!solid) continue;
        const nx = clamp(p.x, cx, cx + 1), nz = clamp(p.z, cz, cz + 1);
        const dx = p.x - nx, dz = p.z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = r - d;
          p.x += dx / d * push; p.z += dz / d * push;
        } else {
          const l = p.x - cx, rr = cx + 1 - p.x, t = p.z - cz, b = cz + 1 - p.z;
          const mn = Math.min(l, rr, t, b);
          if (mn === l) p.x = cx - r; else if (mn === rr) p.x = cx + 1 + r;
          else if (mn === t) p.z = cz - r; else p.z = cz + 1 + r;
        }
      }
    }
  }

  recomputeZones() {
    const m = this.map;
    this.zoneActive.fill(0);
    const stack = [m.startZone];
    this.zoneActive[m.startZone] = 1;
    while (stack.length) {
      const z = stack.pop();
      for (const d of Object.values(m.doors)) {
        if (!d.open) continue;
        if (!d.zones.includes(z)) continue;
        for (const zn of d.zones) if (!this.zoneActive[zn]) { this.zoneActive[zn] = 1; stack.push(zn); }
      }
    }
  }

  // ---------- armas ----------
  curSlot() { return this.player.weapons[this.player.cur]; }
  curDef() { return WEAPONS[this.curSlot().id]; }

  forward() {
    const p = this.player, cp = Math.cos(p.pitch);
    return { x: -Math.sin(p.yaw) * cp, y: Math.sin(p.pitch), z: -Math.cos(p.yaw) * cp };
  }

  rayWall(ox, oy, oz, dx, dy, dz, maxT) {
    const step = 0.12;
    for (let t = step; t <= maxT; t += step) {
      const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t;
      if (y > this.ceilAt(x, z)) return t;
      if (this.blocksAt(Math.floor(x), Math.floor(z), y)) return t;
    }
    return Infinity;
  }

  rayZombies(ox, oy, oz, dx, dy, dz, maxT, assist) {
    let best = null;
    const R = 0.38 + (assist ? 0.12 : 0), HR = 0.22 + (assist ? 0.08 : 0);
    for (const z of this.zombies) {
      if (z.state === 'dead' || z.state === 'rise') continue;
      const cxz = z.x - ox, czz = z.z - oz;
      if (cxz * cxz + czz * czz > (maxT + 2) * (maxT + 2)) continue;
      // cabeça
      const hy = z.y + 1.62 + (z.yOff || 0);
      const ocx = ox - z.x, ocy = oy - hy, ocz = oz - z.z;
      const b = ocx * dx + ocy * dy + ocz * dz;
      const c = ocx * ocx + ocy * ocy + ocz * ocz - HR * HR;
      const disc = b * b - c;
      let tHead = Infinity;
      if (disc >= 0) { const t = -b - Math.sqrt(disc); if (t > 0 && t <= maxT) tHead = t; }
      // corpo (cilindro vertical)
      const a = dx * dx + dz * dz;
      let tBody = Infinity;
      if (a > 1e-6) {
        const bq = ((ox - z.x) * dx + (oz - z.z) * dz);
        const cq = (ox - z.x) * (ox - z.x) + (oz - z.z) * (oz - z.z) - R * R;
        const dq = bq * bq - a * cq;
        if (dq >= 0) {
          const t = (-bq - Math.sqrt(dq)) / a;
          if (t > 0 && t <= maxT) {
            const y = oy + dy * t - (z.yOff || 0) - z.y;
            if (y >= 0 && y <= 1.85) tBody = t;
          }
        }
      }
      const t = Math.min(tHead, tBody);
      if (t === Infinity) continue;
      const head = tHead <= tBody + 0.25;
      if (!best || t < best.t) best = { z, t: head ? tHead : tBody, head };
    }
    return best;
  }

  // O alvo no centro da mira (usado pelo disparo automático em celulares)
  aimTarget(assist = true) {
    const p = this.player, f = this.forward();
    const ey = p.y + PLAYER.eyeHeight;
    const tw = this.rayWall(p.x, ey, p.z, f.x, f.y, f.z, 60);
    const hit = this.rayZombies(p.x, ey, p.z, f.x, f.y, f.z, Math.min(tw, 60), assist);
    return !!hit;
  }

  startReload() {
    const p = this.player, w = this.curSlot(), def = WEAPONS[w.id];
    if (p.reload || w.mag >= def.mag || w.reserve <= 0) return false;
    const dur = def.reload * (p.perks.speed ? 0.5 : 1);
    p.reload = { t: 0, dur };
    this.emit('reloadStart', { weapon: w.id, dur });
    return true;
  }

  finishReload() {
    const p = this.player, w = this.curSlot(), def = WEAPONS[w.id];
    const need = def.mag - w.mag, take = Math.min(need, w.reserve);
    w.mag += take; w.reserve -= take;
    p.reload = null;
    this.emit('reloadEnd', { weapon: w.id });
  }

  shoot() {
    const p = this.player, w = this.curSlot(), def = WEAPONS[w.id];
    w.mag--;
    w.nextShot = this.time + def.interval * (p.perks.dtap ? 0.66 : 1);
    this.stats.shots++;
    const ox = p.x, oy = p.y + PLAYER.eyeHeight, oz = p.z;
    const f = this.forward();
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const ux = -rz * f.y, uy = rz * f.x - rx * f.z, uz = rx * f.y;
    const moveMul = p.moving ? 1.6 : 1;
    const spread = (def.spread + (def.ads - def.spread) * p.ads) * moveMul;

    this.emit('shot', { weapon: w.id, snd: def.snd, kick: def.kick * (1 - p.ads * 0.5), pellets: def.pellets, x: ox, z: oz });
    p.pitch = clamp(p.pitch + def.kick * 0.22 * (1 - p.ads * 0.4), -1.45, 1.45);

    if (def.projectile) {
      const d = this.spreadDir(f, rx, rz, ux, uy, uz, spread);
      this.projectiles.push({
        x: ox + d.x * 0.6 + rx * 0.2, y: oy - 0.15 + d.y * 0.6, z: oz + d.z * 0.6 + rz * 0.2,
        vx: d.x * def.speed, vy: d.y * def.speed, vz: d.z * def.speed, life: 2.2, def,
      });
      return;
    }

    const hitSet = new Map();
    const tracers = [];
    const aimAssist = !!this.assistActive;
    for (let i = 0; i < def.pellets; i++) {
      const d = this.spreadDir(f, rx, rz, ux, uy, uz, spread);
      const tw = this.rayWall(ox, oy, oz, d.x, d.y, d.z, def.range);
      const hit = this.rayZombies(ox, oy, oz, d.x, d.y, d.z, Math.min(tw, def.range), aimAssist);
      let tEnd = Math.min(tw, def.range);
      if (hit) {
        tEnd = hit.t;
        const dist = hit.t;
        const fo = def.falloff;
        const fall = dist <= fo[0] ? 1 : dist >= fo[1] ? 0.4 : 1 - 0.6 * (dist - fo[0]) / (fo[1] - fo[0]);
        const dmg = def.dmg * fall * (hit.head ? def.headMul : 1);
        const hx = ox + d.x * hit.t, hy = oy + d.y * hit.t, hz = oz + d.z * hit.t;
        const killed = this.damageZombie(hit.z, dmg, 'bullet', hit.head, { x: hx, y: hy, z: hz });
        if (!killed) hitSet.set(hit.z.id, true);
        this.stats.hits++;
        this.emit('hitmarker', { head: hit.head, kill: killed });
      } else if (tw !== Infinity && tw <= def.range) {
        this.emit('impact', { x: ox + d.x * tw, y: oy + d.y * tw, z: oz + d.z * tw, nx: -d.x, ny: -d.y, nz: -d.z });
      }
      tracers.push([ox + d.x * tEnd, oy + d.y * tEnd, oz + d.z * tEnd]);
    }
    if (hitSet.size) this.addPoints(SCORE.hit * hitSet.size);
    this.emit('tracers', { from: [ox, oy, oz], ends: tracers });
  }

  spreadDir(f, rx, rz, ux, uy, uz, spread) {
    const th = this.rand() * Math.PI * 2, rad = spread * Math.sqrt(this.rand());
    const c = Math.cos(th) * rad, s = Math.sin(th) * rad;
    let x = f.x + rx * c + ux * s, y = f.y + uy * s, z = f.z + rz * c + uz * s;
    const l = Math.hypot(x, y, z);
    return { x: x / l, y: y / l, z: z / l };
  }

  addPoints(n) {
    this.player.points += n;
    if (n > 0) this.stats.pointsEarned += n;
    this.emit('points', { n });
  }

  damageZombie(z, dmg, kind, head, at) {
    if (z.state === 'dead') return false;
    z.hp -= dmg;
    z.hitFlash = 0.1;
    this.emit('zhit', { id: z.id, x: at ? at.x : z.x, y: at ? at.y : z.y + 1.2, z: at ? at.z : z.z, head, kind });
    if (z.hp <= 0) {
      this.killZombie(z, kind, head);
      return true;
    }
    if (kind !== 'explosive') z.stagger = 0.2;
    return false;
  }

  killZombie(z, kind, head) {
    if (z.win && (z.state === 'toWin' || z.state === 'tear' || z.state === 'climb')) z.win.attackers = Math.max(0, z.win.attackers - 1);
    z.state = 'dead'; z.deadT = 0;
    z.deathDir = kind === 'explosive' ? 1 : 0;
    this.spawn.killed++;
    this.stats.kills++;
    let pts = SCORE.kill;
    if (kind === 'melee') pts = SCORE.melee;
    else if (kind === 'explosive') pts = SCORE.explosive;
    else if (head) { pts = SCORE.head; this.stats.headshots++; }
    this.addPoints(pts);
    this.emit('kill', { id: z.id, x: z.x, y: z.y, z: z.z, head, kind, pts });
  }

  // ---------- jogador ----------
  hurt(dmg, sx, sz) {
    const p = this.player;
    if (p.invuln > 0 || this.state !== 'playing') return;
    p.hp -= dmg; p.lastHurt = this.time;
    this.emit('hurt', { dmg, sx, sz });
    if (p.hp <= 0) {
      if (p.perks.qr) {
        p.perks.qr = false; p.qrUsed++;
        p.hp = p.maxHp * 0.6; p.invuln = 2.5;
        for (const z of this.zombies) {
          if (z.state === 'dead') continue;
          const dx = z.x - p.x, dz = z.z - p.z, d = Math.hypot(dx, dz) || 1;
          if (d < 6) { z.x += dx / d * 3; z.z += dz / d * 3; this.resolveWalls(z, 0.3, STEP_UP); z.stagger = 1.2; }
        }
        this.emit('revive');
      } else {
        p.hp = 0; this.state = 'dead';
        this.emit('gameOver', { round: this.round });
      }
    }
  }

  updatePlayer(dt, input) {
    const p = this.player;
    p.yaw += input.lookX; p.pitch = clamp(p.pitch + input.lookY, -1.45, 1.45);
    input.lookX = 0; input.lookY = 0;
    p.invuln = Math.max(0, p.invuln - dt);
    p.meleeCool = Math.max(0, p.meleeCool - dt);
    p.grenadeCool = Math.max(0, p.grenadeCool - dt);

    let mx = input.moveX, mz = input.moveZ;
    const len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; }
    p.moving = len > 0.15;
    const w = this.curSlot();
    p.sprinting = input.sprint && mz > 0.3 && !(input.aim) && !p.reload && !(input.fire && w.mag > 0);
    const aimTarget = input.aim && !p.sprinting && !p.reload ? 1 : 0;
    p.ads += (aimTarget - p.ads) * Math.min(1, dt * 12);

    let speed = p.sprinting ? PLAYER.sprint : PLAYER.walk;
    speed *= 1 - p.ads * (1 - PLAYER.adsMul);
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const vx = (fx * mz + rx * mx) * speed, vz = (fz * mz + rz * mx) * speed;
    const steps = 2;
    for (let s = 0; s < steps; s++) {
      p.x += vx * dt / steps; p.z += vz * dt / steps;
      this.resolveWalls(p, PLAYER.radius);
      this.pushOutOfZombies(p);
      this.updateVertical(p, dt / steps);
    }
    const moved = Math.hypot(vx, vz) * dt;
    p.stepDist += moved;
    const stride = p.sprinting ? 1.9 : 1.3;
    if (p.stepDist > stride) { p.stepDist = 0; this.emit('step', { sprint: p.sprinting }); }

    // regeneração
    const delay = p.perks.qr ? PLAYER.regenDelay * 0.5 : PLAYER.regenDelay;
    if (this.time - p.lastHurt > delay && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + PLAYER.regenRate * dt);

    this.nav.update(p.x, p.z);
  }

  pushOutOfZombies(p) {
    for (const z of this.zombies) {
      if (z.state === 'dead' || z.state === 'toWin' || z.state === 'tear' || z.state === 'rise' || Math.abs(z.y - p.y) > 1.0) continue;
      const dx = p.x - z.x, dz = p.z - z.z, d = Math.hypot(dx, dz), min = PLAYER.radius + 0.3;
      if (d < min && d > 1e-4) { p.x += dx / d * (min - d); p.z += dz / d * (min - d); this.resolveWalls(p, PLAYER.radius); }
    }
  }

  updateWeapon(dt, input) {
    const p = this.player;
    let w = this.curSlot(), def = WEAPONS[w.id];
    p.swapT = Math.max(0, p.swapT - dt);

    if (input.pressed.swap && p.weapons[1] && !p.reload) {
      p.cur = 1 - p.cur; p.swapT = 0.35; w = this.curSlot(); def = WEAPONS[w.id];
      w.nextShot = Math.max(w.nextShot, this.time + 0.3);
      this.emit('swap', { weapon: w.id });
    } else if (input.pressed.swap && p.weapons[1] && p.reload) {
      p.reload = null; p.cur = 1 - p.cur; p.swapT = 0.35; w = this.curSlot(); def = WEAPONS[w.id];
      this.emit('swap', { weapon: w.id });
    }
    if (input.pressed.reload) this.startReload();

    if (p.reload) {
      p.reload.t += dt;
      if (p.reload.t >= p.reload.dur) this.finishReload();
    }

    const trigger = input.fire && !p.sprinting;
    this.assistActive = !!input.aimAssist;
    if (trigger && !p.reload && this.time >= w.nextShot && p.swapT <= 0) {
      if (w.mag > 0) {
        const ok = true;   // segurar o botão repete o tiro em todas as armas (semiautomáticas respeitam o intervalo de cada uma)
        if (ok) { this.shoot(); p.emptyClicked = false; }
      } else {
        if (w.reserve > 0) this.startReload();
        else if (!p.emptyClicked) { this.emit('empty'); p.emptyClicked = true; }
      }
    }
    if (!input.fire) p.emptyClicked = false;
    p.triggerHeld = input.fire;
    if (w.mag === 0 && w.reserve > 0 && !p.reload && !input.fire) this.startReload();
  }

  melee() {
    const p = this.player;
    if (p.meleeCool > 0 || p.reload) return;
    p.meleeCool = 0.55;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    let best = null, bd = 1.9;
    for (const z of this.zombies) {
      if (z.state === 'dead') continue;
      const dx = z.x - p.x, dz = z.z - p.z, d = Math.hypot(dx, dz);
      if (d > bd || Math.abs(z.y - p.y) > 1.2) continue;
      if ((dx * fx + dz * fz) / (d || 1) < 0.45) continue;
      best = z; bd = d;
    }
    this.emit('melee', { hit: !!best });
    if (best) {
      const killed = this.damageZombie(best, 150, 'melee', false, { x: best.x, y: best.y + 1.2, z: best.z });
      if (!killed) { this.addPoints(SCORE.hit); best.stagger = 0.5; }
      this.emit('hitmarker', { head: false, kill: killed });
    }
  }

  throwGrenade() {
    const p = this.player;
    if (p.grenades <= 0 || p.grenadeCool > 0) return;
    p.grenades--; p.grenadeCool = 0.9;
    const f = this.forward();
    this.grenadesActive.push({
      x: p.x + f.x * 0.5, y: p.y + PLAYER.eyeHeight - 0.15, z: p.z + f.z * 0.5,
      vx: f.x * 13, vy: f.y * 13 + 3.2, vz: f.z * 13, t: 0,
    });
    this.emit('grenadeThrow');
  }

  updateGrenades(dt) {
    for (const g of this.grenadesActive) {
      g.t += dt;
      g.vy -= 15 * dt;
      const nx = g.x + g.vx * dt, nz = g.z + g.vz * dt;
      if (this.blocksAt(Math.floor(nx), Math.floor(g.z), g.y)) { g.vx *= -0.4; } else g.x = nx;
      if (this.blocksAt(Math.floor(g.x), Math.floor(nz), g.y)) { g.vz *= -0.4; } else g.z = nz;
      g.y += g.vy * dt;
      const cx = Math.floor(g.x), cz = Math.floor(g.z), m = this.map;
      let floor = 0;
      if (cx >= 0 && cx < m.W && cz >= 0 && cz < m.H) {
        const ch = m.g[cz][cx], fh = m.h[cz * m.W + cx];
        floor = (ch === '#' || ch === 'w' || isDoorChar(ch) || isDigitChar(ch)) ? fh : this.topOf(ch, fh);
        if (m.smooth && floor === fh) floor = m.hAtF(g.x, g.z);
      }
      if (g.y < floor + 0.1) { g.y = floor + 0.1; g.vy = -g.vy * 0.35; g.vx *= 0.72; g.vz *= 0.72; if (Math.abs(g.vy) < 0.6) g.vy = 0; }
      const ceil = this.ceilAt(g.x, g.z) - 0.4;
      if (g.y > ceil) { g.y = ceil; g.vy = -Math.abs(g.vy) * 0.3; }
    }
    const rest = [];
    for (const g of this.grenadesActive) {
      if (g.t < 2.3) { rest.push(g); continue; }
      this.explode(g.x, g.y, g.z, 6.5, 1400, 'explosive', true);
    }
    this.grenadesActive = rest;
  }

  explode(x, y, z, radius, maxDmg, kind, hurtsPlayer) {
    this.emit('explosion', { x, y, z, radius, kind });
    for (const zb of this.zombies) {
      if (zb.state === 'dead') continue;
      const d = Math.hypot(zb.x - x, zb.z - z);
      if (d > radius || Math.abs(zb.y + 1 - y) > 2.6) continue;
      const dmg = maxDmg * (1 - d / radius * 0.75);
      this.damageZombie(zb, dmg, kind === 'ray' ? 'bullet' : 'explosive', false, { x: zb.x, y: zb.y + 1.2, z: zb.z });
    }
    if (hurtsPlayer) {
      const p = this.player, d = Math.hypot(p.x - x, p.z - z);
      if (d < radius * 0.7 && Math.abs(p.y + 1 - y) < 2.6) this.hurt(Math.round(70 * (1 - d / (radius * 0.7))) + 10, x, z);
    }
  }

  updateProjectiles(dt) {
    const keep = [];
    for (const pr of this.projectiles) {
      pr.life -= dt;
      const steps = 3;
      let dead = pr.life <= 0;
      for (let s = 0; s < steps && !dead; s++) {
        pr.x += pr.vx * dt / steps; pr.y += pr.vy * dt / steps; pr.z += pr.vz * dt / steps;
        if (pr.y > this.ceilAt(pr.x, pr.z) || this.blocksAt(Math.floor(pr.x), Math.floor(pr.z), pr.y)) dead = true;
        if (!dead) {
          for (const z of this.zombies) {
            if (z.state === 'dead') continue;
            const dx = z.x - pr.x, dz = z.z - pr.z;
            if (dx * dx + dz * dz < 0.5 * 0.5 && pr.y > z.y && pr.y < z.y + 1.9) { dead = true; break; }
          }
        }
      }
      if (dead) { this.explode(pr.x, pr.y, pr.z, pr.def.splash, pr.def.dmg, 'ray', false); }
      else keep.push(pr);
    }
    this.projectiles = keep;
  }

  // ---------- interações ----------
  hasWeapon(id) { return this.player.weapons.some(w => w && w.id === id); }
  weaponSlotOf(id) { return this.player.weapons.findIndex(w => w && w.id === id); }

  sideOk(px, pz, cx, cz, face) {
    return (px - cx) * face.x + (pz - cz) * face.z > 0;
  }

  computePrompt() {
    const p = this.player, m = this.map;
    let best = null, bestD = Infinity;
    const cand = (d, obj) => { if (d < bestD) { bestD = d; best = obj; } };

    for (const door of Object.values(m.doors)) {
      if (door.open) continue;
      const r = door.rect;
      const dx = Math.max(r.x0 - p.x, 0, p.x - r.x1), dz = Math.max(r.z0 - p.z, 0, p.z - r.z1);
      const d = Math.hypot(dx, dz);
      if (d < 1.7 && Math.abs(p.y - door.base) < 1.3) cand(d, { type: 'door', door, cost: door.price, text: `Abrir porta: ${door.name}`, hold: false });
    }
    for (const wb of m.wallbuys) {
      const d = Math.hypot(p.x - wb.px, p.z - wb.pz);
      if (d > 1.7 || Math.abs(p.y - wb.fh) > 1.3 || !this.sideOk(p.x, p.z, wb.x + 0.5, wb.z + 0.5, wb.face)) continue;
      if (wb.grenades) {
        const full = p.grenades >= MAX_GRENADES;
        cand(d, { type: 'grenades', cost: GRENADE_PRICE, text: full ? 'Granadas cheias' : 'Comprar granada', disabled: full });
      } else {
        const def = WEAPONS[wb.weapon];
        if (this.hasWeapon(wb.weapon)) {
          const slot = p.weapons[this.weaponSlotOf(wb.weapon)];
          const full = slot.reserve >= def.reserve && slot.mag >= def.mag;
          cand(d, { type: 'ammo', weapon: wb.weapon, cost: def.ammoPrice, text: full ? `${def.name}: munição cheia` : `Comprar munição: ${def.name}`, disabled: full });
        } else {
          cand(d, { type: 'weapon', weapon: wb.weapon, cost: def.price, text: `Comprar ${def.name}` });
        }
      }
    }
    for (const pk of m.perks) {
      const d = Math.hypot(p.x - pk.cx, p.z - pk.cz);
      if (d > 1.9 || Math.abs(p.y - pk.fh) > 1.3 || !this.sideOk(p.x, p.z, pk.cx, pk.cz, pk.face)) continue;
      const def = PERKS[pk.perk];
      if (p.perks[pk.perk]) cand(d, { type: 'perk', perk: pk.perk, cost: 0, text: `${def.name} ativo`, disabled: true, noCost: true });
      else cand(d, { type: 'perk', perk: pk.perk, cost: def.cost, text: `Comprar ${def.name}` });
    }
    for (const cr of m.crates) {
      const d = Math.hypot(p.x - cr.cx, p.z - cr.cz);
      if (d > 1.9 || Math.abs(p.y - cr.fh) > 1.3 || !this.sideOk(p.x, p.z, cr.cx, cr.cz, cr.face)) continue;
      const def = this.curDef(), w = this.curSlot();
      const full = w.reserve >= def.reserve && w.mag >= def.mag;
      cand(d, { type: 'crate', cost: def.ammoPrice, text: full ? `${def.name}: munição cheia` : `Caixa de munição: ${def.name}`, disabled: full });
    }
    const loc = m.boxLocs[this.box.loc];
    {
      const d = Math.hypot(p.x - loc.cx, p.z - loc.cz);
      if (d < 2.1 && Math.abs(p.y - loc.fh) < 1.3 && this.sideOk(p.x, p.z, loc.cx, loc.cz, loc.face)) {
        if (this.box.state === 'closed' && this.zoneActive[loc.zone]) cand(d, { type: 'box', cost: BOX_COST, text: 'Baú Sinistro' });
        else if (this.box.state === 'ready') cand(d, { type: 'boxTake', cost: 0, noCost: true, text: `Pegar ${WEAPONS[this.box.weapon].name}` });
      }
    }
    for (const win of m.windows) {
      if (win.boards >= 6 || win.attackers > 0) continue;
      const ix = win.cx - win.n.x * 1.0, iz = win.cz - win.n.z * 1.0;
      const d = Math.hypot(p.x - ix, p.z - iz);
      if (d < 1.4 + win.width * 0.4 && Math.abs(p.y - win.fh) < 1.3 && this.sideOk(p.x, p.z, win.cx, win.cz, { x: -win.n.x, z: -win.n.z })) {
        cand(d - 0.5, { type: 'repair', win, cost: 0, noCost: true, text: 'Segure para reparar a barricada', hold: true });
      }
    }
    return best;
  }

  buy(pr) {
    const p = this.player;
    if (!pr || pr.disabled) { if (pr && pr.disabled) this.emit('denied', { reason: pr.text }); return; }
    if (pr.cost > p.points) { this.emit('denied', { reason: 'Pontos insuficientes' }); return; }
    switch (pr.type) {
      case 'door': {
        p.points -= pr.cost; this.openDoor(pr.door); break;
      }
      case 'weapon': {
        p.points -= pr.cost;
        this.giveWeapon(pr.weapon, false);
        this.emit('buy', { what: 'weapon', weapon: pr.weapon });
        break;
      }
      case 'ammo': case 'crate': {
        p.points -= pr.cost;
        const w = pr.type === 'ammo' ? p.weapons[this.weaponSlotOf(pr.weapon)] : this.curSlot();
        const def = WEAPONS[w.id];
        w.reserve = def.reserve; w.mag = def.mag;
        if (p.reload && this.curSlot() === w) p.reload = null;
        this.emit('buy', { what: 'ammo' });
        break;
      }
      case 'grenades': {
        p.points -= pr.cost; p.grenades = Math.min(MAX_GRENADES, p.grenades + 2);
        this.emit('buy', { what: 'grenades' });
        break;
      }
      case 'perk': {
        p.points -= pr.cost; this.givePerk(pr.perk);
        this.emit('perk', { perk: pr.perk });
        break;
      }
      case 'box': {
        p.points -= pr.cost; this.startBox(); break;
      }
      case 'boxTake': {
        this.takeBoxWeapon(); break;
      }
    }
    this.emit('pointsChanged');
  }

  giveWeapon(id, fromBox) {
    const p = this.player, def = WEAPONS[id];
    const slot = { id, mag: def.mag, reserve: def.reserve, nextShot: this.time + 0.4 };
    p.reload = null;
    if (!p.weapons[1] && p.cur === 0) { p.weapons[1] = slot; p.cur = 1; }
    else if (!p.weapons[1]) { p.weapons[1] = slot; p.cur = 1; }
    else p.weapons[p.cur] = slot;
    p.swapT = 0.4;
    this.emit('swap', { weapon: id });
  }

  givePerk(perk) {
    const p = this.player;
    p.perks[perk] = true;
    if (perk === 'jug') { p.maxHp = 250; p.hp = 250; }
  }

  openDoor(door) {
    door.open = true;
    for (const c of door.cells) this.map.g[c.z][c.x] = '.';
    this.nav.refresh();
    this.recomputeZones();
    this.emit('doorOpen', { letter: door.letter });
  }

  // ---------- caixa misteriosa ----------
  pickBoxWeapon() {
    const pool = BOX_POOL.filter(([id]) => !this.hasWeapon(id));
    const total = pool.reduce((s, [, w]) => s + w, 0);
    let r = this.rand() * total;
    for (const [id, w] of pool) { r -= w; if (r <= 0) return id; }
    return pool[0][0];
  }

  startBox() {
    const b = this.box;
    b.state = 'spinning'; b.t = 0; b.uses++;
    const teddyChance = b.uses >= 3 ? Math.min(0.55, 0.15 + (b.uses - 3) * 0.1) : 0;
    b.teddy = this.rand() < teddyChance;
    b.weapon = this.pickBoxWeapon();
    b.cycleT = 0; b.display = b.weapon;
    this.emit('boxOpen');
  }

  takeBoxWeapon() {
    const b = this.box;
    if (b.state !== 'ready') return;
    this.giveWeapon(b.weapon, true);
    b.state = 'closed'; b.weapon = null;
    this.emit('boxTake');
  }

  updateBox(dt) {
    const b = this.box, m = this.map;
    if (b.state === 'closed') return;
    b.t += dt;
    if (b.state === 'spinning') {
      b.cycleT -= dt;
      if (b.cycleT <= 0) {
        b.cycleT = 0.11 + (b.t / b.spinDur) * 0.18;
        const ids = Object.keys(WEAPONS).filter(i => i !== 'm1911');
        b.display = ids[Math.floor(this.rand() * ids.length)];
      }
      if (b.t >= b.spinDur) {
        if (b.teddy) { b.state = 'leaving'; b.t = 0; this.player.points += BOX_COST; this.emit('boxTeddy'); }
        else { b.state = 'ready'; b.t = 0; b.display = b.weapon; this.emit('boxReady', { weapon: b.weapon }); }
      }
    } else if (b.state === 'ready') {
      if (b.t >= b.readyDur) { b.state = 'closed'; b.weapon = null; this.emit('boxClose'); }
    } else if (b.state === 'leaving') {
      if (b.t >= 3.2) {
        const old = m.boxLocs[b.loc];
        m.g[old.z][old.x] = '.';
        const opts = m.boxLocs.map((l, i) => i).filter(i => i !== b.loc);
        b.loc = opts[Math.floor(this.rand() * opts.length)];
        const nl = m.boxLocs[b.loc];
        m.g[nl.z][nl.x] = 'b';
        this.nav.refresh();
        b.state = 'closed'; b.t = 0; b.uses = 0; b.weapon = null;
        this.emit('boxMoved');
      }
    }
  }

  updateInteraction(dt, input) {
    const p = this.player;
    const prompt = this.computePrompt();
    p.prompt = prompt;
    if (input.pressed.interact && prompt && !prompt.hold) this.buy(prompt);
    // reparar barricada (segurando)
    if (input.interactHeld && prompt && prompt.type === 'repair') {
      p.repairT += dt;
      if (p.repairT >= 0.75) {
        p.repairT = 0;
        prompt.win.boards = Math.min(6, prompt.win.boards + 1);
        this.stats.repairs++;
        this.addPoints(SCORE.repair);
        this.emit('boardRepair', { win: prompt.win.id });
      }
    } else p.repairT = 0;
  }

  // ---------- rounds e zumbis ----------
  startRound(r) {
    this.round = r;
    const s = this.spawn;
    s.total = zombieCount(r); s.spawned = 0; s.killed = 0; s.timer = 1.5; s.inter = 0; s.active = true;
    this.emit('roundStart', { round: r, total: s.total });
  }

  pickWindow() {
    const p = this.player, m = this.map;
    const act = m.windows.filter(w => w.zone >= 0 && this.zoneActive[w.zone]);
    if (!act.length) return null;
    const withD = act.map(w => ({ w, d: Math.hypot(w.cx - p.x, w.cz - p.z) })).sort((a, b) => a.d - b.d);
    let pool = withD.filter(o => o.d > 4);
    if (!pool.length) pool = withD;
    pool = pool.slice(0, 5);
    return pool[Math.floor(this.rand() * pool.length)].w;
  }

  spawnZombie() {
    const win = this.pickWindow();
    if (!win) return false;
    if (win.kind === 'spawn') return this.spawnRising(win);
    const r = this.round, rnd = this.rand();
    let type = 'walk';
    const sprintP = clamp((r - 5) * 0.12, 0, 0.65);
    const runP = clamp((r - 1) * 0.22, 0, 0.75);
    if (rnd < sprintP) type = 'sprint'; else if (rnd < sprintP + runP * (1 - sprintP)) type = 'run';
    const base = type === 'walk' ? 1.35 : type === 'run' ? 2.7 : 4.3;
    const off = (this.rand() - 0.5) * Math.max(0.4, win.width - 1.1);
    const tx = win.cx + win.n.x * 1.05 + win.t.x * off, tz = win.cz + win.n.z * 1.05 + win.t.z * off;
    const hp = zombieHealth(r);
    const z = {
      id: this.nextZid++, x: tx + win.n.x * 3.2, z: tz + win.n.z * 3.2, y: win.fh, yaw: Math.atan2(-win.n.x, -win.n.z),
      hp, maxHp: hp, speed: base * (0.9 + this.rand() * 0.2), type, state: 'toWin', win, off,
      tear: { x: tx, z: tz }, tearTimer: 0.5, attackCool: 0.5, attackT: -1, stagger: 0, hitFlash: 0,
      anim: this.rand() * 10, climbT: 0, deadT: 0, yOff: 0, groanT: 2 + this.rand() * 5, swing: 0,
      skin: Math.floor(this.rand() * 4), outfit: Math.floor(this.rand() * 6), deathDir: 0,
    };
    win.attackers++;
    this.zombies.push(z);
    this.spawn.spawned++;
    this.emit('spawn', { id: z.id });
    return true;
  }

  // Floresta: o zumbi sai do chão numa marca de nascimento
  spawnRising(win) {
    const r = this.round, rnd = this.rand();
    let type = 'walk';
    const sprintP = clamp((r - 5) * 0.12, 0, 0.65);
    const runP = clamp((r - 1) * 0.22, 0, 0.75);
    if (rnd < sprintP) type = 'sprint'; else if (rnd < sprintP + runP * (1 - sprintP)) type = 'run';
    const base = type === 'walk' ? 1.35 : type === 'run' ? 2.7 : 4.3;
    const m = this.map;
    let x = win.cx, zz = win.cz;
    for (let k = 0; k < 6; k++) {
      const tx = win.cx + (this.rand() - 0.5) * 2.6, tz = win.cz + (this.rand() - 0.5) * 2.6;
      if (!this.solidAt(Math.floor(tx), Math.floor(tz))) { x = tx; zz = tz; break; }
    }
    const hp = zombieHealth(r);
    const z = {
      id: this.nextZid++, x, z: zz, y: m.hAtF(x, zz), yaw: this.rand() * 6.28,
      hp, maxHp: hp, speed: base * (0.9 + this.rand() * 0.2), type, state: 'rise', win, off: 0,
      tear: { x, z: zz }, tearTimer: 0, attackCool: 0.5, attackT: -1, stagger: 0, hitFlash: 0,
      anim: this.rand() * 10, climbT: 0, deadT: 0, yOff: -2.2, groanT: 2 + this.rand() * 5, swing: 0,
      skin: Math.floor(this.rand() * 4), outfit: Math.floor(this.rand() * 6), deathDir: 0,
    };
    this.zombies.push(z);
    this.spawn.spawned++;
    this.emit('spawn', { id: z.id });
    this.emit('rise', { x, y: z.y, z: zz });
    return true;
  }

  alive() { let n = 0; for (const z of this.zombies) if (z.state !== 'dead') n++; return n; }

  updateRounds(dt) {
    const s = this.spawn;
    if (!s.active) {
      s.inter -= dt;
      if (s.inter <= 0) this.startRound(this.round + 1);
      return;
    }
    s.timer -= dt;
    if (s.spawned < s.total && s.timer <= 0 && this.alive() < this.maxAlive) {
      if (this.spawnZombie()) s.timer = Math.max(0.45, 2.0 - this.round * 0.12);
      else s.timer = 1;
    }
    if (s.spawned >= s.total && this.alive() === 0) {
      s.active = false; s.inter = 8.0;
      this.emit('roundEnd', { round: this.round });
      if (this.round >= VICTORY_ROUND && !this.victoryReached) {
        this.victoryReached = true;
        this.emit('victory', { round: this.round });
      }
    }
  }

  updateZombies(dt) {
    const p = this.player, nav = this.nav;
    for (const z of this.zombies) {
      z.hitFlash = Math.max(0, z.hitFlash - dt);
      z.anim += dt * (z.type === 'walk' ? 3.2 : z.type === 'run' ? 5.5 : 8.0);
      if (z.state === 'dead') { z.deadT += dt; continue; }
      z.stagger = Math.max(0, z.stagger - dt);
      z.attackCool -= dt;
      z.groanT -= dt;
      if (z.groanT <= 0 && this.state === 'playing') {
        z.groanT = 3 + this.rand() * 6;
        this.emit('groan', { x: z.x, y: z.y, z: z.z, zt: z.type });
      }

      switch (z.state) {
        case 'toWin': {
          const dx = z.tear.x - z.x, dz = z.tear.z - z.z, d = Math.hypot(dx, dz);
          if (d < 0.12) { z.state = 'tear'; z.tearTimer = 0.4 + this.rand() * 0.5; break; }
          const sp = Math.min(d, 2.2 * dt);
          z.x += dx / d * sp; z.z += dz / d * sp;
          z.yaw = Math.atan2(dx, dz);
          break;
        }
        case 'tear': {
          z.yaw = Math.atan2(-z.win.n.x, -z.win.n.z);
          if (z.win.boards > 0) {
            z.tearTimer -= dt;
            z.swing = Math.max(0, z.tearTimer) < 0.35 ? 1 : 0;
            if (z.tearTimer <= 0) {
              z.win.boards--;
              z.tearTimer = 1.1 + this.rand() * 0.9;
              this.emit('boardTear', { win: z.win.id, x: z.x, z: z.z });
            }
          } else {
            z.state = 'climb'; z.climbT = 0; z.swing = 0;
            z.from = { x: z.x, z: z.z };
            z.to = { x: z.win.cx - z.win.n.x * 1.5 + z.win.t.x * z.off, z: z.win.cz - z.win.n.z * 1.5 + z.win.t.z * z.off };
          }
          break;
        }
        case 'climb': {
          z.climbT += dt / 1.5;
          const t = Math.min(1, z.climbT);
          z.x = z.from.x + (z.to.x - z.from.x) * t; z.z = z.from.z + (z.to.z - z.from.z) * t;
          z.yOff = Math.sin(Math.PI * t) * 0.3;
          if (t >= 1) { z.state = 'hunt'; z.yOff = 0; z.win.attackers = Math.max(0, z.win.attackers - 1); }
          break;
        }
        case 'rise': {
          z.climbT += dt / 1.7;
          const k = Math.min(1, z.climbT);
          z.yOff = -2.2 * (1 - k) * (1 - k * 0.3);
          z.y = this.groundAt(z.x, z.z, z.y);
          if (k >= 1) { z.state = 'hunt'; z.yOff = 0; }
          break;
        }
        case 'hunt': this.huntPlayer(z, dt); break;
      }
    }
    // separação entre zumbis
    const act = this.zombies.filter(z => z.state === 'hunt');
    for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) {
      const a = act[i], b = act[j];
      const dx = b.x - a.x, dz = b.z - a.z, d2 = dx * dx + dz * dz;
      if (d2 < 0.5 * 0.5 && d2 > 1e-6) {
        const d = Math.sqrt(d2), push = (0.5 - d) * 0.5;
        a.x -= dx / d * push; a.z -= dz / d * push; b.x += dx / d * push; b.z += dz / d * push;
      }
    }
    for (const z of act) { this.resolveWalls(z, 0.28, STEP_UP); this.followGround(z, dt); }
    // remove cadáveres antigos
    this.zombies = this.zombies.filter(z => z.state !== 'dead' || z.deadT < 3.2);
  }

  huntPlayer(z, dt) {
    const p = this.player;
    const dx = p.x - z.x, dz = p.z - z.z, dist = Math.hypot(dx, dz);
    // ataque
    if (z.attackT >= 0) {
      z.attackT += dt;
      if (z.attackT >= 0.42) {
        z.attackT = -1; z.attackCool = 1.05;
        if (dist < 1.55 && Math.abs(p.y - z.y) < 1.1) { this.hurt(50, z.x, z.z); this.emit('zattack', { x: z.x, z: z.z }); }
      }
      z.yaw = Math.atan2(dx, dz);
      return;
    }
    if (dist < 1.1 && Math.abs(p.y - z.y) < 1.1 && z.attackCool <= 0 && this.state === 'playing') { z.attackT = 0; return; }

    let tx, tz;
    if (dist < 7 && this.nav.lineClear(z.x, z.z, p.x, p.z, 0.3)) { tx = p.x; tz = p.z; }
    else {
      const n = this.nav.next(z.x, z.z);
      if (n) { tx = n.x; tz = n.z; } else { tx = p.x; tz = p.z; }
    }
    const mx = tx - z.x, mz = tz - z.z, md = Math.hypot(mx, mz) || 1;
    const targetYaw = Math.atan2(mx, mz);
    let dy = targetYaw - z.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    z.yaw += dy * Math.min(1, dt * 9);
    if (dist > 0.85 || this.state !== 'playing') {
      const sp = z.speed * (z.stagger > 0 ? 0.25 : 1) * dt;
      z.x += mx / md * sp; z.z += mz / md * sp;
    }
  }

  // ---------- atualização principal ----------
  update(dt, input) {
    if (this.state !== 'playing') {
      // morto: zumbis continuam a animar
      this.time += dt;
      this.updateZombies(dt);
      input.pressed.reload = input.pressed.swap = input.pressed.grenade = input.pressed.melee = input.pressed.interact = false;
      return;
    }
    this.time += dt;
    this.updatePlayer(dt, input);
    this.updateWeapon(dt, input);
    if (input.pressed.melee) this.melee();
    if (input.pressed.grenade) this.throwGrenade();
    this.updateInteraction(dt, input);
    this.updateGrenades(dt);
    this.updateProjectiles(dt);
    this.updateBox(dt);
    this.updateRounds(dt);
    this.updateZombies(dt);
    input.pressed.reload = input.pressed.swap = input.pressed.grenade = input.pressed.melee = input.pressed.interact = false;
  }
}

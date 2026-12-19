// Interface do jogo: atualiza elementos HTML a partir do estado da simulação.
import { WEAPONS, PERKS, MAX_GRENADES } from './config.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = {
      round: $('round-num'), points: $('points-val'), pointsBox: $('points'), wname: $('wname'), mag: $('mag'), res: $('res'), ammo: $('ammo'),
      nades: $('nades'), health: $('health').firstElementChild, prompt: $('prompt'), banner: $('banner'), vignette: $('vignette'),
      arcs: $('arcs'), hit: $('hit'), cross: $('crosshair'), perks: $('perks'), perkMsg: $('perk-msg'), flash: $('flash'), use: $('btn-use'),
    };
    this.cache = {};
    this.hitTimer = null;
    this.lastPrompt = '';
  }

  set(key, val, fn) { if (this.cache[key] !== val) { this.cache[key] = val; fn(val); } }

  reset() { this.cache = {}; this.el.perks.innerHTML = ''; this.perkIcons = {}; this.el.banner.classList.remove('show'); this.el.arcs.innerHTML = ''; }

  update(game) {
    const p = game.player, w = game.curSlot(), def = WEAPONS[w.id], e = this.el;
    this.set('round', game.round || 1, v => { e.round.textContent = v; });
    this.set('points', p.points, v => { e.points.textContent = v; });
    this.set('wname', def.name, v => { e.wname.textContent = v; });
    this.set('mag', w.mag, v => { e.mag.textContent = v; });
    this.set('res', w.reserve, v => { e.res.textContent = v; });
    const low = w.mag <= Math.max(1, Math.floor(def.mag * 0.25));
    this.set('low', low, v => e.ammo.classList.toggle('low', v));
    this.set('nades', p.grenades, v => { e.nades.textContent = 'GRANADAS ×' + v + (v >= MAX_GRENADES ? ' (máx.)' : ''); });
    const hpPct = Math.max(0, Math.round(p.hp / p.maxHp * 100));
    this.set('hp', hpPct, v => { e.health.style.width = v + '%'; e.vignette.style.opacity = v < 60 ? ((60 - v) / 60 * 0.95).toFixed(2) : 0; });
    this.set('ads', p.ads > 0.5, v => e.cross.classList.toggle('ads', v));
    // perks
    for (const id of Object.keys(PERKS)) {
      if (p.perks[id] && !(this.perkIcons && this.perkIcons[id])) {
        this.perkIcons = this.perkIcons || {};
        const d = document.createElement('div'); d.className = 'perk'; d.style.background = PERKS[id].color; d.textContent = PERKS[id].name[0]; d.title = PERKS[id].name;
        e.perks.appendChild(d); this.perkIcons[id] = d;
      } else if (!p.perks[id] && this.perkIcons && this.perkIcons[id]) { this.perkIcons[id].remove(); delete this.perkIcons[id]; }
    }
    // prompt
    const pr = p.prompt;
    let txt = '', cls = '';
    if (pr) {
      const no = pr.disabled || (!pr.noCost && pr.cost > p.points);
      txt = pr.text + (pr.noCost || !pr.cost ? '' : ` <span class="cost">[${pr.cost}]</span>`);
      cls = no ? 'no' : '';
    }
    const key = txt + cls;
    if (key !== this.lastPrompt) {
      this.lastPrompt = key;
      e.prompt.innerHTML = txt; e.prompt.className = 'hud' + (txt ? ' on' : '') + (cls ? ' ' + cls : '');
      e.use.classList.toggle('ready', !!pr && !cls);
    }
  }

  onEvent(ev, game) {
    const e = this.el;
    switch (ev.type) {
      case 'points': if (ev.n > 0) this.pop('+' + ev.n); break;
      case 'hitmarker':
        e.hit.className = 'hud on' + (ev.kill ? ' kill' : ev.head ? ' head' : '');
        clearTimeout(this.hitTimer); this.hitTimer = setTimeout(() => { e.hit.className = 'hud'; }, 90); break;
      case 'roundStart': this.banner('ROUND ' + ev.round, ev.round === 1 ? 'Eles estão chegando...' : ''); break;
      case 'roundEnd': this.banner('ROUND ' + ev.round + ' COMPLETO', 'Prepare-se'); break;
      case 'perk': this.perkMsg(PERKS[ev.perk].name + ': ' + PERKS[ev.perk].desc); break;
      case 'doorOpen': break;
      case 'boxTeddy': this.perkMsg('O baú fugiu! Pontos devolvidos.'); break;
      case 'denied': this.perkMsg(ev.reason || 'Não foi possível'); break;
      case 'revive': this.perkMsg('Segunda Chance usada!'); e.flash.className = 'hud on'; setTimeout(() => { e.flash.className = 'hud'; }, 600); break;
      case 'hurt': {
        if (ev.sx === undefined) break;
        const p = game.player, dx = ev.sx - p.x, dz = ev.sz - p.z;
        const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
        const a = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz) * 180 / Math.PI;
        const d = document.createElement('div'); d.className = 'arc'; d.style.transform = `rotate(${a}deg)`;
        e.arcs.appendChild(d); setTimeout(() => d.remove(), 1200);
        break;
      }
    }
  }

  pop(t) {
    const d = document.createElement('span'); d.className = 'pop'; d.textContent = t;
    this.el.pointsBox.appendChild(d); setTimeout(() => d.remove(), 900);
    // evita acúmulo
    while (this.el.pointsBox.querySelectorAll('.pop').length > 6) this.el.pointsBox.querySelector('.pop').remove();
  }
  banner(title, sub) {
    const b = this.el.banner; b.innerHTML = title + (sub ? `<small>${sub}</small>` : '');
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  }
  perkMsg(t) {
    const m = this.el.perkMsg; m.textContent = t; m.classList.remove('show'); void m.offsetWidth; m.classList.add('show');
  }
}

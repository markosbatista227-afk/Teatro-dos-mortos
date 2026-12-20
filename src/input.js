// Entrada: controles de toque (joystick virtual, olhar, botões) e teclado/mouse para testes no computador.
import { makeInput } from './sim.js';

export class Input {
  constructor(root) {
    this.inp = makeInput();
    this.root = root;
    this.sens = 1.0;
    this.touchMode = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.keys = new Set();
    this.stick = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.looks = new Map();
    this.btnHeld = {};
    this.aimToggle = false;
    this.fireLook = true;
    this.enabled = false;
    this.onPause = null;
    this.bindTouch();
    this.bindKeyboard();
  }

  setEnabled(v) {
    this.enabled = v;
    if (!v) { this.release(); }
  }

  release() {
    const i = this.inp;
    i.moveX = i.moveZ = 0; i.fire = false; i.aim = false; i.sprint = false; i.interactHeld = false;
    this.stick.id = null; this.looks.clear(); this.keys.clear(); this.aimToggle = false;
    document.getElementById('stick-base')?.classList.remove('on');
    document.querySelectorAll('.btn.held').forEach(b => b.classList.remove('held'));
  }

  bindTouch() {
    const zone = document.getElementById('touch-zone');
    const base = document.getElementById('stick-base'), knob = document.getElementById('stick-knob');
    const R = 62;
    const st = this.stick, inp = this.inp;

    const onDown = (e) => {
      if (!this.enabled || e.target.closest('.btn')) return;
      e.preventDefault();
      const leftHalf = e.clientX < window.innerWidth * 0.42;
      if (leftHalf && st.id === null) {
        st.id = e.pointerId; st.ox = e.clientX; st.oy = e.clientY; st.x = 0; st.y = 0;
        base.style.left = (e.clientX - 70) + 'px'; base.style.top = (e.clientY - 70) + 'px';
        knob.style.transform = 'translate(0px,0px)'; base.classList.add('on');
      } else if (!leftHalf) {
        this.looks.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      try { zone.setPointerCapture?.(e.pointerId); } catch { /* ponteiro já encerrado */ }
    };
    const onMove = (e) => {
      if (!this.enabled) return;
      if (e.pointerId === st.id) {
        let dx = e.clientX - st.ox, dy = e.clientY - st.oy;
        const d = Math.hypot(dx, dy);
        if (d > R) { dx = dx / d * R; dy = dy / d * R; }
        st.x = dx / R; st.y = dy / R;
        knob.style.transform = `translate(${dx}px,${dy}px)`;
        // arrasta a base junto quando o dedo vai muito além
        if (d > R * 2.2) { st.ox += (e.clientX - st.ox) * 0.08; st.oy += (e.clientY - st.oy) * 0.08; base.style.left = (st.ox - 70) + 'px'; base.style.top = (st.oy - 70) + 'px'; }
        const dead = 0.12, mag = Math.hypot(st.x, st.y);
        if (mag < dead) { inp.moveX = 0; inp.moveZ = 0; }
        else { const k = (mag - dead) / (1 - dead) / mag; inp.moveX = st.x * k; inp.moveZ = -st.y * k; }
        inp.sprint = mag > 0.93 && st.y < -0.5;
      } else if (this.looks.has(e.pointerId)) {
        const l = this.looks.get(e.pointerId);
        const dx = e.clientX - l.x, dy = e.clientY - l.y; l.x = e.clientX; l.y = e.clientY;
        const s = 0.0042 * this.sens * (inp.aim ? 0.6 : 1);
        inp.lookX -= dx * s; inp.lookY -= dy * s;
      }
    };
    const onUp = (e) => {
      if (e.pointerId === st.id) {
        st.id = null; inp.moveX = 0; inp.moveZ = 0; inp.sprint = false; base.classList.remove('on');
      }
      this.looks.delete(e.pointerId);
    };
    zone.addEventListener('pointerdown', onDown);
    zone.addEventListener('pointermove', onMove);
    zone.addEventListener('pointerup', onUp);
    zone.addEventListener('pointercancel', onUp);
    zone.addEventListener('contextmenu', e => e.preventDefault());

    // botões
    const bind = (id, down, up) => {
      const el = document.getElementById(id); if (!el) return;
      el.addEventListener('pointerdown', (e) => {
        if (!this.enabled) return; e.preventDefault(); e.stopPropagation(); try { el.setPointerCapture?.(e.pointerId); } catch { /* ignorar */ }
        el.classList.add('held'); down && down();
      });
      const end = (e) => { el.classList.remove('held'); up && up(); };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
      el.addEventListener('contextmenu', e => e.preventDefault());
    };
    bind('btn-fire', () => { inp.fire = true; }, () => { inp.fire = false; });
    // arrastar o dedo no botão ATIRAR também gira a câmera (mira e atira ao mesmo tempo)
    const fireEl = document.getElementById('btn-fire');
    let fl = null;
    fireEl?.addEventListener('pointerdown', (e) => { if (this.enabled) fl = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
    fireEl?.addEventListener('pointermove', (e) => {
      if (!this.enabled || !fl || e.pointerId !== fl.id || !this.fireLook) return;
      const dx = e.clientX - fl.x, dy = e.clientY - fl.y; fl.x = e.clientX; fl.y = e.clientY;
      const s = 0.0042 * this.sens * (inp.aim ? 0.6 : 1);
      inp.lookX -= dx * s; inp.lookY -= dy * s;
    });
    const endFl = (e) => { if (fl && e.pointerId === fl.id) fl = null; };
    fireEl?.addEventListener('pointerup', endFl); fireEl?.addEventListener('pointercancel', endFl);
    bind('btn-aim', () => { this.aimToggle = !this.aimToggle; inp.aim = this.aimToggle; document.getElementById('btn-aim').classList.toggle('active', this.aimToggle); });
    bind('btn-reload', () => { inp.pressed.reload = true; });
    bind('btn-swap', () => { inp.pressed.swap = true; });
    bind('btn-grenade', () => { inp.pressed.grenade = true; });
    bind('btn-melee', () => { inp.pressed.melee = true; });
    bind('btn-use', () => { inp.pressed.interact = true; inp.interactHeld = true; }, () => { inp.interactHeld = false; });
    bind('btn-sprint', () => { inp.sprint = !inp.sprint; });
    const pauseBtn = document.getElementById('btn-pause');
    pauseBtn?.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.onPause && this.onPause(); });
  }

  bindKeyboard() {
    const inp = this.inp;
    const map = { KeyW: 'f', KeyS: 'b', KeyA: 'l', KeyD: 'r', ArrowUp: 'f', ArrowDown: 'b', ArrowLeft: 'l', ArrowRight: 'r' };
    const recompute = () => {
      if (this.stick.id !== null) return;
      const k = this.keys;
      inp.moveZ = (k.has('f') ? 1 : 0) - (k.has('b') ? 1 : 0);
      inp.moveX = (k.has('r') ? 1 : 0) - (k.has('l') ? 1 : 0);
      inp.sprint = k.has('sprint') && inp.moveZ > 0;
    };
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'Escape') { this.onPause && this.onPause(); return; }
      if (!this.enabled) return;
      if (map[e.code]) { this.keys.add(map[e.code]); recompute(); }
      else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { this.keys.add('sprint'); recompute(); }
      else if (e.code === 'KeyR') inp.pressed.reload = true;
      else if (e.code === 'KeyQ' || e.code === 'Tab' || e.code === 'Digit1' || e.code === 'Digit2') { inp.pressed.swap = true; e.preventDefault(); }
      else if (e.code === 'KeyG') inp.pressed.grenade = true;
      else if (e.code === 'KeyV') inp.pressed.melee = true;
      else if (e.code === 'KeyE' || e.code === 'KeyF') { inp.pressed.interact = true; inp.interactHeld = true; }
      else if (e.code === 'Space') { inp.fire = true; }
    });
    window.addEventListener('keyup', (e) => {
      if (map[e.code]) { this.keys.delete(map[e.code]); recompute(); }
      else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { this.keys.delete('sprint'); recompute(); }
      else if (e.code === 'KeyE' || e.code === 'KeyF') inp.interactHeld = false;
      else if (e.code === 'Space') inp.fire = false;
    });
    // mouse (somente desktop)
    const canvas = document.getElementById('game');
    window.addEventListener('mousemove', (e) => {
      if (!this.enabled || document.pointerLockElement !== canvas) return;
      const s = 0.0022 * this.sens * (inp.aim ? 0.6 : 1);
      inp.lookX -= e.movementX * s; inp.lookY -= e.movementY * s;
    });
    window.addEventListener('mousedown', (e) => {
      if (!this.enabled || this.touchMode) return;
      if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.(); return; }
      if (e.button === 0) inp.fire = true; else if (e.button === 2) inp.aim = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (this.touchMode) return;
      if (e.button === 0) inp.fire = false; else if (e.button === 2) inp.aim = false;
    });
    window.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('blur', () => this.release());
  }
}

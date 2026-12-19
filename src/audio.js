// Áudio 100% sintetizado com WebAudio (sem arquivos): tiros, zumbis, ambiente de terror, interface.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class GameAudio {
  constructor() {
    this.ctx = null; this.on = true; this.listener = { x: 0, z: 0, yaw: 0 };
    this.lastGroan = 0; this.voices = 0; this.ambient = null; this.heart = 0; this.boxLoop = null;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = 0.85;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
    this.master.connect(comp); comp.connect(c.destination);
    // buffer de ruído
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    // reverb simples (impulso de ruído decaindo) para o ambiente do teatro
    const rl = c.sampleRate * 1.8, rb = c.createBuffer(2, rl, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const rd = rb.getChannelData(ch); for (let i = 0; i < rl; i++) rd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / rl, 2.6); }
    this.reverb = c.createConvolver(); this.reverb.buffer = rb;
    this.revGain = c.createGain(); this.revGain.gain.value = 0.28;
    this.reverb.connect(this.revGain); this.revGain.connect(this.master);
    this.startAmbient();
  }

  setListener(p) { this.listener.x = p.x; this.listener.z = p.z; this.listener.yaw = p.yaw; }
  setEnabled(v) { this.on = v; if (this.master) this.master.gain.value = v ? 0.85 : 0; }

  // saída com posição 3D simples (pan + atenuação)
  out(x, z, wet = 0.3) {
    const c = this.ctx, g = c.createGain();
    let node = g;
    if (x !== undefined) {
      const dx = x - this.listener.x, dz = z - this.listener.z, d = Math.hypot(dx, dz) || 0.001;
      const rx = Math.cos(this.listener.yaw), rz = -Math.sin(this.listener.yaw);
      const pan = clamp((dx * rx + dz * rz) / d, -1, 1) * clamp(d / 3, 0, 1);
      g.gain.value = 1 / (1 + d * d * 0.03);
      if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    }
    node.connect(this.master);
    if (wet > 0) { const w = c.createGain(); w.gain.value = wet; g.connect(w); w.connect(this.reverb); }
    return g;
  }

  // ---- blocos básicos ----
  noise(dest, t0, dur, type, f0, f1, vol, q = 1) {
    const c = this.ctx, s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = c.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
  }
  tone(dest, t0, dur, type, f0, f1, vol, attack = 0.005) {
    const c = this.ctx, o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    o.connect(g); g.connect(dest); o.start(t0); o.stop(t0 + dur + 0.05);
  }

  // ---- armas ----
  shot(snd, x, z) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, o = this.out(x, z, 0.35);
    switch (snd) {
      case 'pistol': this.noise(o, t, 0.16, 'bandpass', 2600, 500, 0.9, 0.8); this.tone(o, t, 0.12, 'sine', 180, 50, 0.7); break;
      case 'shotgun': this.noise(o, t, 0.4, 'lowpass', 3500, 250, 1.1, 0.7); this.tone(o, t, 0.3, 'sine', 120, 38, 1.0); this.noise(o, t + 0.04, 0.25, 'bandpass', 900, 200, 0.4); break;
      case 'shotgun2': this.noise(o, t, 0.5, 'lowpass', 3000, 200, 1.2, 0.7); this.tone(o, t, 0.4, 'sine', 100, 32, 1.1); this.noise(o, t + 0.05, 0.3, 'bandpass', 700, 150, 0.5); break;
      case 'rifle': this.noise(o, t, 0.28, 'bandpass', 2200, 300, 1.0, 0.7); this.tone(o, t, 0.22, 'sine', 150, 40, 0.9); break;
      case 'rifle2': this.noise(o, t, 0.22, 'bandpass', 2000, 350, 0.95, 0.7); this.tone(o, t, 0.16, 'sine', 160, 45, 0.8); break;
      case 'smg': this.noise(o, t, 0.13, 'bandpass', 3000, 700, 0.8, 0.9); this.tone(o, t, 0.08, 'sine', 200, 70, 0.5); break;
      case 'smg2': this.noise(o, t, 0.15, 'bandpass', 2400, 550, 0.9, 0.8); this.tone(o, t, 0.1, 'sine', 170, 55, 0.6); break;
      case 'raygun':
        this.tone(o, t, 0.35, 'sawtooth', 1400, 180, 0.35); this.tone(o, t, 0.3, 'square', 700, 120, 0.2); this.noise(o, t, 0.2, 'highpass', 4000, 1500, 0.25);
        this.tone(o, t + 0.03, 0.25, 'sine', 90, 40, 0.6); break;
    }
  }
  reload(weapon, dur) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, o = this.out(undefined, undefined, 0.1);
    const click = (at, f, v = 0.5) => { this.noise(o, t + at, 0.05, 'bandpass', f, f * 0.5, v, 3); this.tone(o, t + at, 0.04, 'square', f * 0.4, f * 0.2, v * 0.3); };
    click(dur * 0.18, 1800); click(dur * 0.45, 1200, 0.6); click(dur * 0.78, 2200, 0.7); click(dur * 0.92, 900, 0.8);
  }
  empty() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0); this.noise(o, t, 0.04, 'bandpass', 2400, 1500, 0.5, 4); }
  melee(hit) { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.1); this.noise(o, t, 0.15, 'bandpass', 700, 300, 0.5); if (hit) this.tone(o, t + 0.07, 0.12, 'sine', 120, 50, 0.8); }
  swap() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0); this.noise(o, t, 0.08, 'bandpass', 1000, 500, 0.4, 2); this.noise(o, t + 0.12, 0.05, 'bandpass', 1600, 800, 0.4, 3); }
  grenadeThrow() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.1); this.noise(o, t, 0.2, 'bandpass', 600, 1400, 0.4); }
  explosion(x, z, ray) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, o = this.out(x, z, 0.5);
    if (ray) { this.tone(o, t, 0.5, 'sawtooth', 600, 60, 0.45); this.noise(o, t, 0.4, 'lowpass', 2500, 200, 0.7); this.tone(o, t, 0.4, 'sine', 90, 30, 1.0); return; }
    this.noise(o, t, 1.1, 'lowpass', 2200, 80, 1.4, 0.6); this.tone(o, t, 0.9, 'sine', 80, 24, 1.3); this.noise(o, t + 0.08, 0.6, 'bandpass', 500, 100, 0.6);
  }
  impact(x, z) { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(x, z, 0.1); this.noise(o, t, 0.06, 'bandpass', 3500, 1500, 0.2, 2); }
  hitmarker(head, kill) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0);
    this.tone(o, t, 0.05, 'square', head ? 1800 : 1200, head ? 1500 : 900, 0.12);
    if (kill) this.tone(o, t + 0.04, 0.09, 'triangle', 700, 400, 0.18);
  }

  // ---- zumbis ----
  groan(x, z, type) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, now = c.currentTime;
    if (now - this.lastGroan < 0.18 || this.voices > 6) return;
    const d = Math.hypot(x - this.listener.x, z - this.listener.z); if (d > 26) return;
    this.lastGroan = now; this.voices++;
    const o = this.out(x, z, 0.4), base = (type === 'walk' ? 62 : type === 'run' ? 78 : 92) + Math.random() * 28;
    const dur = 0.9 + Math.random() * 0.9;
    const osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base, now); osc.frequency.linearRampToValueAtTime(base * (0.65 + Math.random() * 0.2), now + dur);
    const vib = c.createOscillator(); vib.frequency.value = 5 + Math.random() * 4; const vg = c.createGain(); vg.gain.value = 6; vib.connect(vg); vg.connect(osc.frequency);
    const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 5; f1.frequency.setValueAtTime(420, now); f1.frequency.linearRampToValueAtTime(260 + Math.random() * 250, now + dur);
    const f2 = c.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 6; f2.frequency.value = 900 + Math.random() * 500;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.5, now + 0.12); g.gain.linearRampToValueAtTime(0.35, now + dur * 0.6); g.gain.linearRampToValueAtTime(0.0001, now + dur);
    osc.connect(f1); osc.connect(f2); f1.connect(g); const g2 = c.createGain(); g2.gain.value = 0.35; f2.connect(g2); g2.connect(g); g.connect(o);
    osc.start(now); vib.start(now); osc.stop(now + dur + 0.05); vib.stop(now + dur + 0.05);
    setTimeout(() => { this.voices = Math.max(0, this.voices - 1); }, dur * 1000);
    if (type !== 'walk' && Math.random() < 0.5) this.noise(o, now, 0.35, 'bandpass', 1500, 600, 0.12, 2); // chiado
  }
  zattack(x, z) { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(x, z, 0.2); this.noise(o, t, 0.15, 'bandpass', 900, 300, 0.5); this.tone(o, t, 0.12, 'sine', 100, 50, 0.6); }
  kill(x, z) { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(x, z, 0.25); this.noise(o, t, 0.25, 'lowpass', 1200, 200, 0.7); this.tone(o, t, 0.2, 'sine', 90, 40, 0.5); }
  boardTear(x, z) { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(x, z, 0.3); this.noise(o, t, 0.28, 'bandpass', 1800, 400, 0.7, 1.5); this.tone(o, t, 0.1, 'square', 300, 120, 0.25); }
  boardRepair() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.2); this.tone(o, t, 0.08, 'square', 260, 90, 0.35); this.noise(o, t, 0.1, 'bandpass', 1400, 600, 0.5, 2); this.tone(o, t + 0.1, 0.06, 'square', 300, 100, 0.25); }
  step(sprint) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.15);
    this.noise(o, t, 0.09, 'lowpass', 500 + Math.random() * 200, 150, sprint ? 0.32 : 0.2, 1);
  }
  hurt() {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.2);
    this.tone(o, t, 0.25, 'sine', 90, 40, 1.0); this.noise(o, t, 0.2, 'lowpass', 900, 200, 0.7);
    this.tone(o, t + 0.02, 0.5, 'sine', 3200, 3000, 0.04); // zumbido no ouvido
  }

  // ---- interface ----
  buy() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.15);
    this.tone(o, t, 0.12, 'triangle', 1318, 1318, 0.25); this.tone(o, t + 0.09, 0.3, 'triangle', 1976, 1976, 0.25); this.noise(o, t, 0.06, 'highpass', 6000, 6000, 0.15);
  }
  denied() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0); this.tone(o, t, 0.2, 'sawtooth', 130, 110, 0.3); this.tone(o, t + 0.01, 0.2, 'square', 135, 105, 0.15); }
  door() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.5);
    this.noise(o, t, 1.1, 'lowpass', 400, 120, 0.8); this.tone(o, t, 1.0, 'sawtooth', 70, 45, 0.3); this.noise(o, t + 0.8, 0.4, 'bandpass', 600, 200, 0.5);
  }
  perk(color) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.4);
    [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(o, t + i * 0.11, 0.35, 'triangle', f, f, 0.22));
  }
  pickup() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.2); this.tone(o, t, 0.1, 'triangle', 600, 900, 0.25); this.tone(o, t + 0.08, 0.2, 'triangle', 900, 1200, 0.25); }
  boxOpen() {
    if (!this.ctx || !this.on) return; this.stopBoxLoop();
    const c = this.ctx, t0 = c.currentTime, o = this.out(undefined, undefined, 0.5);
    const notes = [392, 494, 587, 523, 659, 784, 698, 587, 523, 440, 494, 587, 659, 784, 880, 988];
    this.boxLoop = { stop: false };
    const lp = this.boxLoop;
    notes.forEach((f, i) => this.tone(o, t0 + i * 0.25, 0.3, 'triangle', f, f, 0.18));
    this.tone(o, t0, 4.0, 'sine', 196, 196, 0.15);
  }
  stopBoxLoop() { this.boxLoop = null; }
  boxReady() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.5); [880, 1109, 1319].forEach((f, i) => this.tone(o, t + i * 0.07, 0.5, 'sine', f, f, 0.22)); }
  teddy() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.5);
    [659, 622, 587, 554, 523, 494, 466].forEach((f, i) => this.tone(o, t + i * 0.18, 0.3, 'sawtooth', f, f * 0.98, 0.15));
  }
  roundStart(round) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.7);
    this.tone(o, t, 2.2, 'sawtooth', 55, 40, 0.3); this.tone(o, t, 2.0, 'sawtooth', 82.4, 58, 0.2);
    this.noise(o, t, 1.8, 'lowpass', 300, 60, 0.6); this.thunder(0.6);
  }
  roundEnd() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.8);
    [220, 261.6, 329.6, 440].forEach((f, i) => this.tone(o, t + i * 0.16, 2.2, 'sine', f, f, 0.14, 0.05));
    this.tone(o, t, 2.6, 'triangle', 110, 110, 0.12, 0.05);
  }
  gameOver() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.8);
    this.tone(o, t, 3.5, 'sawtooth', 130, 30, 0.4); this.tone(o, t, 3.5, 'sawtooth', 138, 32, 0.3); this.noise(o, t, 3.0, 'lowpass', 600, 60, 0.7);
  }
  victory() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.6);
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this.tone(o, t + i * 0.2, 0.6, 'triangle', f, f, 0.2));
  }
  thunder(vol = 1) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.8);
    this.noise(o, t, 3.2, 'lowpass', 600, 40, 0.9 * vol, 0.7); this.noise(o, t + 0.4, 2.2, 'lowpass', 400, 40, 0.6 * vol); this.tone(o, t, 2.5, 'sine', 55, 28, 0.5 * vol);
  }
  heartbeat() {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0);
    this.tone(o, t, 0.14, 'sine', 62, 38, 0.9); this.tone(o, t + 0.2, 0.14, 'sine', 56, 34, 0.65);
  }

  // ---- ambiente ----
  startAmbient() {
    const c = this.ctx, o = c.createGain(); o.gain.value = 0.55; o.connect(this.master);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 160; lp.connect(o);
    [41, 41.6, 61.5].forEach((f, i) => {
      const osc = c.createOscillator(); osc.type = i === 2 ? 'sine' : 'sawtooth'; osc.frequency.value = f;
      const g = c.createGain(); g.gain.value = i === 2 ? 0.1 : 0.16;
      const l = c.createOscillator(); l.frequency.value = 0.07 + i * 0.03; const lg = c.createGain(); lg.gain.value = 0.05; l.connect(lg); lg.connect(g.gain);
      osc.connect(g); g.connect(lp); osc.start(); l.start();
    });
    // vento
    const ns = c.createBufferSource(); ns.buffer = this.noiseBuf; ns.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4; bp.frequency.value = 420;
    const wg = c.createGain(); wg.gain.value = 0.09;
    const wl = c.createOscillator(); wl.frequency.value = 0.11; const wlg = c.createGain(); wlg.gain.value = 0.07; wl.connect(wlg); wlg.connect(wg.gain);
    const wf = c.createOscillator(); wf.frequency.value = 0.07; const wfg = c.createGain(); wfg.gain.value = 180; wf.connect(wfg); wfg.connect(bp.frequency);
    ns.connect(bp); bp.connect(wg); wg.connect(o); ns.start(); wl.start(); wf.start();
    // eventos ocasionais: ranger de madeira, trovão distante
    const rare = () => {
      if (!this.ctx) return;
      if (this.on) {
        const r = Math.random(), t = c.currentTime;
        if (r < 0.4) this.thunder(0.35);
        else if (r < 0.75) { const og = this.out(Math.random() * 60, Math.random() * 46, 0.6); this.tone(og, t, 0.9, 'sawtooth', 200, 140, 0.1, 0.2); this.noise(og, t, 0.8, 'bandpass', 700, 300, 0.12, 6); }
        else { const og = this.out(Math.random() * 60, Math.random() * 46, 0.7); this.noise(og, t, 0.3, 'bandpass', 300, 150, 0.4, 3); this.tone(og, t, 0.25, 'sine', 80, 40, 0.5); }
      }
      this.ambTimer = setTimeout(rare, 9000 + Math.random() * 14000);
    };
    this.ambTimer = setTimeout(rare, 6000);
  }
}

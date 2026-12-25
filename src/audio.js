// Áudio 100% sintetizado com WebAudio (sem arquivos): tiros, zumbis, ambiente de terror, interface.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));


// [f0, f1, dur, vol]
const GUNS = {
  m1911:    { crack: [4500, 2000, 0.035, 0.9], body: [1800, 400, 0.13, 0.85], thump: [170, 55, 0.13, 0.8], wet: 0.35, tail: 0.22, slap: 0.09, casing: true },
  olympia:  { crack: [3000, 900, 0.06, 1.0], body: [2600, 200, 0.42, 1.15], thump: [95, 30, 0.38, 1.25], wet: 0.55, tail: 0.4, slap: 0.12, casing: true, ring: 0 },
  stakeout: { crack: [3200, 1000, 0.05, 1.0], body: [2800, 220, 0.34, 1.1], thump: [105, 32, 0.32, 1.2], wet: 0.5, tail: 0.35, slap: 0.11, rack: true },
  m14:      { crack: [5200, 1800, 0.05, 1.0], body: [1500, 250, 0.3, 1.0], thump: [130, 35, 0.26, 1.0], wet: 0.5, tail: 0.32, slap: 0.1, casing: true },
  mp40:     { crack: [3800, 1500, 0.03, 0.8], body: [1600, 500, 0.1, 0.75], thump: [150, 60, 0.09, 0.6], wet: 0.25, tail: 0.14, slap: 0.08, ring: 2300 },
  ak74u:    { crack: [4600, 1800, 0.035, 0.9], body: [1900, 450, 0.15, 0.9], thump: [140, 50, 0.13, 0.8], wet: 0.3, tail: 0.18, slap: 0.09 },
  mp5k:     { crack: [5400, 2600, 0.025, 0.7], body: [2400, 800, 0.09, 0.62], thump: [200, 80, 0.07, 0.5], wet: 0.22, tail: 0.12, slap: 0.07 },
  galil:    { crack: [5000, 2000, 0.04, 0.9], body: [1700, 300, 0.2, 0.95], thump: [120, 40, 0.17, 0.9], wet: 0.4, tail: 0.25, slap: 0.1 },
  commando: { crack: [5400, 2200, 0.04, 0.9], body: [1800, 330, 0.19, 0.95], thump: [125, 42, 0.16, 0.9], wet: 0.4, tail: 0.25, slap: 0.1 },
  rpk:      { crack: [4400, 1500, 0.045, 1.0], body: [1300, 220, 0.27, 1.05], thump: [100, 32, 0.23, 1.0], wet: 0.5, tail: 0.3, slap: 0.11 },
};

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
  // Perfis por arma: estalo (crack), corpo, baque grave (thump), eco no ambiente e ruídos mecânicos.
  shot(snd, x, z, wid) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime;
    if (snd === 'raygun') {
      const o = this.out(x, z, 0.4);
      this.tone(o, t, 0.38, 'sawtooth', 1800, 160, 0.32); this.tone(o, t, 0.3, 'square', 900, 110, 0.18); this.tone(o, t + 0.02, 0.5, 'sine', 90, 36, 0.7);
      this.noise(o, t, 0.2, 'highpass', 5000, 1800, 0.25); this.tone(o, t + 0.05, 0.25, 'triangle', 2600, 700, 0.12);
      return;
    }
    const P = GUNS[wid] || GUNS[{ pistol: 'm1911', shotgun: 'olympia', shotgun2: 'stakeout', rifle: 'm14', rifle2: 'galil', smg: 'mp40', smg2: 'mp5k' }[snd] || 'm1911'];
    const rapid = t - (this.lastShot || 0) < 0.11; this.lastShot = t;
    const o = this.out(x, z, rapid ? P.wet * 0.5 : P.wet);
    this.noise(o, t, P.crack[2], 'highpass', P.crack[0], P.crack[1], P.crack[3], 0.7);                  // estalo supersônico
    this.noise(o, t, P.body[2], 'bandpass', P.body[0], P.body[1], P.body[3], 0.8);                       // corpo do disparo
    this.noise(o, t, P.body[2] * 1.5, 'lowpass', P.body[0] * 0.8, 120, P.body[3] * 0.55, 0.6);
    this.tone(o, t, P.thump[2], 'sine', P.thump[0], P.thump[1], P.thump[3]);                              // baque grave
    this.tone(o, t, P.thump[2] * 0.6, 'triangle', P.thump[0] * 2, P.thump[1] * 1.6, P.thump[3] * 0.35);
    if (P.ring) this.tone(o, t + 0.005, 0.07, 'square', P.ring, P.ring * 0.8, 0.08);                       // ressonância metálica
    if (!rapid) {
      this.noise(o, t + P.slap, 0.28, 'lowpass', 1500, 180, P.tail, 0.6);                                  // eco das paredes
      this.noise(o, t + P.slap * 2.1, 0.35, 'lowpass', 900, 120, P.tail * 0.6, 0.6);
      if (P.casing) for (let i = 0; i < 3; i++) this.tone(o, t + 0.24 + i * 0.07 + Math.random() * 0.03, 0.09, 'sine', 3800 + Math.random() * 2500, 3200, 0.05 / (i + 1));   // cápsula no chão
    }
    if (P.rack) { this.noise(o, t + 0.34, 0.06, 'bandpass', 1400, 600, 0.45, 3); this.tone(o, t + 0.34, 0.05, 'square', 420, 220, 0.12); this.noise(o, t + 0.5, 0.07, 'bandpass', 1900, 800, 0.5, 3); this.tone(o, t + 0.5, 0.05, 'square', 520, 260, 0.12); }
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
    if (Math.random() < 0.5) { this.voices--; return this.growl(x, z, type); }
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
    if (this.mapKind === 'forest') {
      this.noise(o, t, 0.1, 'bandpass', 1800 + Math.random() * 900, 700, sprint ? 0.28 : 0.17, 1.2);     // folhas secas
      this.noise(o, t + 0.02, 0.07, 'lowpass', 500, 150, 0.15);
      if (Math.random() < 0.05) this.twig();
      return;
    }
    this.noise(o, t, 0.09, 'lowpass', 500 + Math.random() * 200, 150, sprint ? 0.32 : 0.2, 1);
    if (Math.random() < (sprint ? 0.1 : 0.07)) this.creak(undefined, undefined, 0.5);   // tábua rangendo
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

  // ---- vozes, vidro, madeira ----
  // voz sintética: serra com glissando + vibrato + 2 formantes + sopro
  voice(dest, t0, dur, f0, f1, forms, vol, vib = 6, breath = 0.2, peak = 0.3) {
    const c = this.ctx, osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f0, t0); osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
    const v = c.createOscillator(); v.frequency.value = vib; const vg = c.createGain(); vg.gain.value = f0 * 0.03; v.connect(vg); vg.connect(osc.frequency);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + dur * peak); g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    forms.forEach((f, i) => {
      const b = c.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = 6 + i * 2; b.frequency.value = f;
      const bg = c.createGain(); bg.gain.value = i === 0 ? 1 : 0.6 / i; osc.connect(b); b.connect(bg); bg.connect(g);
    });
    g.connect(dest); osc.start(t0); v.start(t0); osc.stop(t0 + dur + 0.05); v.stop(t0 + dur + 0.05);
    if (breath) this.noise(dest, t0, dur, 'bandpass', forms[1] || 1500, (forms[1] || 1500) * 0.8, breath * vol, 1.5);
  }
  // rosnado: modulação de amplitude áspera + gargarejo
  growl(x, z, type) {
    const c = this.ctx, now = c.currentTime;
    const o = this.out(x, z, 0.4), base = (type === 'walk' ? 55 : type === 'run' ? 72 : 85) + Math.random() * 25;
    const dur = 0.7 + Math.random() * 0.9, kind = Math.random();
    this.voices++;
    const osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base * 1.3, now); osc.frequency.linearRampToValueAtTime(base * 0.7, now + dur);
    const am = c.createOscillator(); am.type = 'square'; am.frequency.value = kind < 0.5 ? 22 + Math.random() * 12 : 9 + Math.random() * 5;   // aspereza / gargarejo
    const amg = c.createGain(); amg.gain.value = 0.5; const base0 = c.createGain(); base0.gain.value = 0.5;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.55, now + 0.1); g.gain.linearRampToValueAtTime(0.0001, now + dur);
    const mod = c.createGain(); mod.gain.value = 0.5; am.connect(amg); amg.connect(mod.gain);
    const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 4; f1.frequency.value = 300 + Math.random() * 200;
    const f2 = c.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 5; f2.frequency.value = 1000 + Math.random() * 600;
    osc.connect(mod); mod.connect(f1); mod.connect(f2); f1.connect(g); const g2 = c.createGain(); g2.gain.value = 0.4; f2.connect(g2); g2.connect(g); g.connect(o);
    osc.start(now); am.start(now); osc.stop(now + dur + 0.05); am.stop(now + dur + 0.05);
    this.noise(o, now, dur * 0.8, 'bandpass', 700, 350, 0.18, 1.2);
    setTimeout(() => { this.voices = Math.max(0, this.voices - 1); }, dur * 1000);
  }
  // vidro quebrando: estilhaço + chuva de tinidos
  glass(x, z, vol = 1) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, o = this.out(x, z, 0.5);
    this.noise(o, t, 0.09, 'highpass', 4500, 7000, 0.9 * vol, 0.7); this.noise(o, t, 0.35, 'bandpass', 6500, 3500, 0.5 * vol, 1.2);
    this.tone(o, t, 0.12, 'sine', 120, 50, 0.4 * vol);
    for (let i = 0; i < 14; i++) {
      const at = t + 0.03 + Math.random() * 0.65 * (0.3 + i / 14), f = 2500 + Math.random() * 5500;
      this.tone(o, at, 0.05 + Math.random() * 0.14, 'sine', f, f * (0.97 + Math.random() * 0.05), (0.11 + Math.random() * 0.12) * vol, 0.001);
      if (i % 3 === 0) this.noise(o, at, 0.04, 'highpass', 6000, 8000, 0.15 * vol);
    }
  }
  // tábua rangendo
  creak(x, z, vol = 1) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, o = this.out(x, z, 0.35), dur = 0.35 + Math.random() * 0.7;
    const f0 = 110 + Math.random() * 160, up = Math.random() < 0.5;
    const osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f0, t); osc.frequency.linearRampToValueAtTime(f0 * (up ? 1.5 : 0.7), t + dur);
    const jit = c.createOscillator(); jit.type = 'square'; jit.frequency.value = 28 + Math.random() * 30; const jg = c.createGain(); jg.gain.value = f0 * 0.12; jit.connect(jg); jg.connect(osc.frequency);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 9; bp.frequency.setValueAtTime(700, t); bp.frequency.linearRampToValueAtTime(380 + Math.random() * 500, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.32 * vol, t + dur * 0.25); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    osc.connect(bp); bp.connect(g); g.connect(o); osc.start(t); jit.start(t); osc.stop(t + dur + 0.05); jit.stop(t + dur + 0.05);
    this.noise(o, t, dur, 'bandpass', 1200, 500, 0.06 * vol, 3);
  }
  twig() { if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.2); this.noise(o, t, 0.03, 'highpass', 2500, 4000, 0.5, 1); this.noise(o, t + 0.05, 0.05, 'bandpass', 1800, 900, 0.3, 4); }
  // gritos humanos distantes: socorro, grito agudo, choro, berro desesperado
  scream(kind) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime + 0.02, pan = (Math.random() * 2 - 1) * 0.9;
    const a = Math.random() * Math.PI * 2, d = 14 + Math.random() * 20;
    const o = this.out(this.listener.x + Math.cos(a) * d, this.listener.z + Math.sin(a) * d, 0.8);
    const fem = Math.random() < 0.55, f0 = fem ? 520 + Math.random() * 180 : 250 + Math.random() * 90;
    const A = [800, 1200, 2800], E = [400, 2000, 2600], O = [500, 900, 2500], I = [300, 2300, 3000];
    kind = kind || ['help', 'shriek', 'cry', 'yell', 'wail'][(Math.random() * 5) | 0];
    if (kind === 'help') {            // "socorro!" — duas sílabas, subindo
      this.voice(o, t, 0.4, f0, f0 * 1.25, O, 0.5, 6, 0.1, 0.4); this.voice(o, t + 0.45, 0.8, f0 * 1.3, f0 * 1.8, A, 0.65, 7, 0.15, 0.3);
    } else if (kind === 'shriek') {   // grito agudo longo
      this.voice(o, t, 1.5, f0 * 1.6, f0 * 2.2, A, 0.6, 8, 0.3, 0.2); this.voice(o, t, 1.5, f0 * 2.4, f0 * 3, I, 0.2, 9, 0.2, 0.2);
    } else if (kind === 'cry') {      // choro / lamento curto repetido
      for (let i = 0; i < 3; i++) this.voice(o, t + i * 0.55, 0.45, f0 * 1.1, f0 * 0.8, E, 0.4, 5, 0.25, 0.3);
    } else if (kind === 'yell') {     // berro de dor
      this.voice(o, t, 0.9, f0 * 0.9, f0 * 1.5, A, 0.65, 10, 0.35, 0.15); this.noise(o, t, 0.6, 'bandpass', 2000, 900, 0.1, 1);
    } else {                          // lamento longo e arrastado
      this.voice(o, t, 2.2, f0, f0 * 0.6, O, 0.45, 4.5, 0.2, 0.5);
    }
    if (Math.random() < 0.3 && this.round > 4) setTimeout(() => this.scream('shriek'), 700 + Math.random() * 900);
  }
  // sussurros / arranhões / rangidos metálicos / pad dissonante
  whisper() {
    const c = this.ctx, t = c.currentTime, o = this.out(this.listener.x + (Math.random() - 0.5) * 12, this.listener.z + (Math.random() - 0.5) * 12, 0.6);
    for (let i = 0; i < 6; i++) this.noise(o, t + i * 0.22 + Math.random() * 0.1, 0.18, 'bandpass', 2500 + Math.random() * 1500, 1800, 0.17, 5);
  }
  scrape() { const t = this.ctx.currentTime, o = this.out(undefined, undefined, 0.6); this.noise(o, t, 1.6, 'bandpass', 900, 3200, 0.15, 7); this.tone(o, t, 1.6, 'sawtooth', 600, 1500, 0.04, 0.4); }
  swell() {   // acorde dissonante crescendo (tritono / segunda menor)
    const c = this.ctx, t = c.currentTime, o = this.out(undefined, undefined, 0.8), dur = 5 + Math.random() * 3;
    const root = 55 * Math.pow(2, ((Math.random() * 5) | 0) / 12);
    [1, 1.0595, 1.4142, 2.0, 2.12].forEach((r, i) => {
      const osc = c.createOscillator(); osc.type = i % 2 ? 'sine' : 'triangle'; osc.frequency.value = root * r * (i > 2 ? 2 : 1);
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + dur * 0.6); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(o); osc.start(t); osc.stop(t + dur + 0.1);
    });
    this.tone(o, t + dur * 0.5, dur * 0.5, 'sine', 2200, 1900, 0.025, 1.5);
  }
  howl() {    // lobo distante
    const t = this.ctx.currentTime, a = Math.random() * 6.28, d = 40, o = this.out(this.listener.x + Math.cos(a) * d, this.listener.z + Math.sin(a) * d, 0.9);
    this.voice(o, t, 3.2, 300, 520, [600, 1100, 2400], 0.35, 5, 0.05, 0.35); setTimeout(() => this.ctx && this.voice(o, this.ctx.currentTime, 2, 520, 330, [600, 1100, 2400], 0.25, 5, 0.05, 0.3), 3000);
  }
  owl() { const t = this.ctx.currentTime, o = this.out(this.listener.x + 18, this.listener.z - 14, 0.6); [0, 0.55, 1.4].forEach((d, i) => this.tone(o, t + d, 0.35, 'sine', 420 - i * 20, 360 - i * 20, 0.18, 0.08)); }
  // diretor de eventos de suspense: dispara coisas aleatórias com frequência crescente por rodada
  startDirector() {
    const tick = () => {
      this.ambTimer = setTimeout(tick, (4 + Math.random() * 7) * 1000 * Math.max(0.45, 1 - (this.round || 1) * 0.04));
      if (!this.ctx || !this.on || this.ctx.state !== 'running') return;
      const forest = this.mapKind === 'forest', r = Math.random();
      if (r < 0.2) this.scream();
      else if (r < 0.3) this.swell();
      else if (r < 0.4) forest ? this.howl() : this.creak(this.listener.x + (Math.random() - 0.5) * 20, this.listener.z + (Math.random() - 0.5) * 20, 0.9);
      else if (r < 0.48) this.thunder(0.6);
      else if (r < 0.56) this.whisper();
      else if (r < 0.63) this.scrape();
      else if (r < 0.71) this.glass(this.listener.x + (Math.random() - 0.5) * 50, this.listener.z + (Math.random() - 0.5) * 50, 0.55);
      else if (r < 0.8) { const o = this.out(this.listener.x + (Math.random() - 0.5) * 16, this.listener.z + (Math.random() - 0.5) * 16, 0.4); this.noise(o, this.ctx.currentTime, 0.14, 'lowpass', 300, 80, 0.9); this.tone(o, this.ctx.currentTime, 0.2, 'sine', 100, 40, 0.6); }
      else if (r < 0.88) forest ? this.owl() : this.groan(this.listener.x + (Math.random() - 0.5) * 40, this.listener.z + (Math.random() - 0.5) * 40, 'walk');
      else this.scream(Math.random() < 0.5 ? 'help' : undefined);
    };
    this.ambTimer = setTimeout(tick, 6000);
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
    this.startDirector();
  }
}

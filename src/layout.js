// Interface personalizável: no modo de edição cada botão e bloco do HUD pode ser arrastado
// para qualquer lugar da tela. As posições ficam salvas no aparelho (proporção da tela).
const KEY = 'tdm-layout';
export const DRAGGABLE = [
  'hud-top-left', 'hud-top-right', 'health', 'btn-pause',
  'btn-fire', 'btn-aim', 'btn-use', 'btn-reload', 'btn-swap', 'btn-grenade', 'btn-melee', 'btn-sprint',
];

export class Layout {
  constructor() {
    this.editing = false;
    this.saved = this.load();
    this.drag = null;
    for (const id of DRAGGABLE) this.bindDrag(document.getElementById(id));
    window.addEventListener('resize', () => this.apply());
    window.addEventListener('orientationchange', () => setTimeout(() => this.apply(), 250));
    this.apply();
  }

  load() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '{}');
      return v && typeof v === 'object' ? v : {};
    } catch { return {}; }
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.saved)); } catch { /* sem armazenamento */ } }

  // Coloca o elemento com o canto superior esquerdo em (fx, fy) (proporção da tela), sempre dentro da tela
  place(el, fx, fy) {
    const W = window.innerWidth, H = window.innerHeight;
    const w = el.offsetWidth, h = el.offsetHeight;
    const x = Math.min(Math.max(fx * W, 0), Math.max(0, W - w));
    const y = Math.min(Math.max(fy * H, 0), Math.max(0, H - h));
    const s = el.style;
    s.left = x + 'px'; s.top = y + 'px'; s.right = 'auto'; s.bottom = 'auto';
    if (el.id === 'health') s.transform = 'none';
    return [x / W, y / H];
  }

  apply() {
    for (const id of DRAGGABLE) {
      const el = document.getElementById(id), p = this.saved[id];
      if (el && p) this.place(el, p[0], p[1]);
    }
  }

  reset() {
    this.saved = {}; this.save();
    for (const id of DRAGGABLE) {
      const s = document.getElementById(id)?.style;
      if (s) { s.left = s.top = s.right = s.bottom = s.transform = ''; }
    }
  }

  setEditing(v) {
    this.editing = v;
    document.body.classList.toggle('editing', v);
    for (const id of DRAGGABLE) document.getElementById(id)?.classList.toggle('drag', v);
    this.apply();
  }

  bindDrag(el) {
    if (!el) return;
    // fase de captura: no modo de edição, nada do jogo (pausa, botões) pode reagir ao toque
    el.addEventListener('pointerdown', (e) => {
      if (!this.editing) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const r = el.getBoundingClientRect();
      this.drag = { el, id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top };
      try { el.setPointerCapture?.(e.pointerId); } catch { /* ponteiro já encerrado */ }
      document.body.classList.add('dragging');
    }, true);
    el.addEventListener('pointermove', (e) => {
      const d = this.drag;
      if (!this.editing || !d || d.el !== el || d.id !== e.pointerId) return;
      e.preventDefault();
      this.saved[el.id] = this.place(el, (e.clientX - d.dx) / window.innerWidth, (e.clientY - d.dy) / window.innerHeight);
    });
    const end = (e) => {
      if (!this.drag || this.drag.id !== e.pointerId) return;
      this.drag = null; document.body.classList.remove('dragging'); this.save();
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
}

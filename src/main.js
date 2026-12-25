// Ponto de entrada: liga simulação, renderização, áudio, entrada e interface.
import { Game } from './sim.js';
import { Renderer } from './render.js';
import { Input } from './input.js';
import { GameAudio } from './audio.js';
import { Hud } from './hud.js';
import { Layout } from './layout.js';
import { WEAPONS } from './config.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// ---------- configurações ----------
const defaults = () => {
  const mobile = matchMedia('(pointer: coarse)').matches;
  const weak = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 3;
  return { quality: mobile ? (weak ? 'low' : 'medium') : 'high', sens: 1, auto: false, fireLook: true, sound: true, best: 0, map: 'teatro' };
};
function loadSettings() {
  try { return Object.assign(defaults(), JSON.parse(localStorage.getItem('tdm-settings') || '{}')); } catch { return defaults(); }
}
function saveSettings() { try { localStorage.setItem('tdm-settings', JSON.stringify(settings)); } catch { /* sem armazenamento */ } }
const settings = loadSettings();
if (params.get('q')) settings.quality = params.get('q');
if (params.get('map')) settings.map = params.get('map');

// ---------- inicialização ----------
const canvas = $('game');
const input = new Input(document.body);
const audio = new GameAudio();
const hud = new Hud();
const layout = new Layout();
let game = new Game({ quality: settings.quality, map: settings.map, seed: params.get('seed') ? +params.get('seed') : undefined });
let renderer;
try { renderer = new Renderer(canvas, game, settings.quality); }
catch (err) {
  document.body.insertAdjacentHTML('beforeend', '<div class="screen show" style="z-index:200"><h2>WebGL indisponível</h2><div class="sub">Este navegador/dispositivo não conseguiu iniciar os gráficos 3D.</div></div>');
  throw err;
}
let mode = 'menu'; // menu | playing | paused | over | win
input.sens = settings.sens; input.fireLook = settings.fireLook;
if (input.touchMode) document.body.classList.add('touch');
else { $('help-touch').style.display = 'none'; $('help-kb').style.display = 'block'; }

// controles do menu
$('opt-map').value = settings.map; $('opt-map').onchange = (e) => { settings.map = e.target.value; saveSettings(); location.reload(); };
$('opt-q').value = settings.quality; $('opt-s').value = settings.sens; $('opt-a').checked = settings.auto; $('opt-m').checked = settings.sound; $('opt-f').checked = settings.fireLook;
$('opt-q').onchange = (e) => { settings.quality = e.target.value; saveSettings(); location.reload(); };
$('opt-s').oninput = (e) => { settings.sens = +e.target.value; input.sens = settings.sens; saveSettings(); };
$('opt-a').onchange = (e) => { settings.auto = e.target.checked; saveSettings(); };
$('opt-f').onchange = (e) => { settings.fireLook = e.target.checked; input.fireLook = settings.fireLook; saveSettings(); };
$('opt-m').onchange = (e) => { settings.sound = e.target.checked; audio.setEnabled(settings.sound); saveSettings(); };

function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('show', s.id === id)); }
async function goFullscreen() {
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
    if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
  } catch { /* nem todo navegador permite */ }
}

// personalizar HUD: some o menu, deixa arrastar e volta para a tela de onde veio
let editFrom = 'scr-start';
function editHud(from) { editFrom = from; show(''); layout.setEditing(true); }
function doneEdit() { layout.setEditing(false); show(editFrom); }
$('edit-hud-1').onclick = () => editHud('scr-start');
$('edit-hud-2').onclick = () => editHud('scr-pause');
$('edit-done').onclick = doneEdit;
$('edit-reset').onclick = () => { layout.reset(); layout.setEditing(true); };

function newGame() {
  game = new Game({ quality: settings.quality, map: settings.map });
  renderer.attachGame(game);
  hud.reset();
  input.release();
  acc = 0;
}

function startPlaying() {
  audio.init(); audio.setEnabled(settings.sound); audio.mapKind = settings.map === 'floresta' ? 'forest' : 'theatre';
  show(''); mode = 'playing'; input.setEnabled(true);
  if (input.touchMode) goFullscreen();
}

function startFresh() { newGame(); startPlaying(); }

function pause() {
  if (mode === 'playing') { mode = 'paused'; input.setEnabled(false); show('scr-pause'); document.exitPointerLock?.(); }
  else if (mode === 'paused') resume();
}
function resume() { if (mode !== 'paused') return; show(''); mode = 'playing'; input.setEnabled(true); }
input.onPause = pause;

$('play').onclick = () => { if (game.time > 0) newGame(); startPlaying(); };
$('resume').onclick = resume;
$('restart1').onclick = startFresh;
$('restart2').onclick = startFresh;
$('restart3').onclick = startFresh;
$('keep').onclick = () => { show(''); mode = 'playing'; input.setEnabled(true); };
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'playing') pause(); });
window.addEventListener('resize', () => renderer.resize());
// perda de contexto WebGL (GPU do celular): impede o travamento e reajusta ao voltar
const cv = document.getElementById('game');
cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
cv.addEventListener('webglcontextrestored', () => { try { renderer.resize(); } catch (_) {} });
window.addEventListener('orientationchange', () => setTimeout(() => renderer.resize(), 200));

function statsHtml(g) {
  const s = g.stats, acc = s.shots ? Math.round(s.hits / s.shots * 100) : 0;
  const rows = [['Round alcançado', g.round], ['Zumbis eliminados', s.kills], ['Tiros na cabeça', s.headshots], ['Precisão', acc + '%'], ['Pontos ganhos', s.pointsEarned], ['Barricadas reparadas', s.repairs], ['Melhor round', settings.best]];
  return rows.map(r => `<span>${r[0]}</span><b>${r[1]}</b>`).join('');
}

// ---------- eventos da simulação ----------
function dispatch(ev) {
  renderer.handleEvent(ev);
  hud.onEvent(ev, game);
  switch (ev.type) {
    case 'shot': audio.shot(ev.snd, ev.x, ev.z, ev.weapon); break;
    case 'reloadStart': audio.reload(ev.weapon, ev.dur); break;
    case 'empty': audio.empty(); break;
    case 'melee': audio.melee(ev.hit); break;
    case 'swap': audio.swap(); break;
    case 'grenadeThrow': audio.grenadeThrow(); break;
    case 'explosion': audio.explosion(ev.x, ev.z, ev.kind === 'ray'); break;
    case 'impact': audio.impact(ev.x, ev.z); break;
    case 'hitmarker': audio.hitmarker(ev.head, ev.kill); break;
    case 'kill': audio.kill(ev.x, ev.z); break;
    case 'zattack': audio.zattack(ev.x, ev.z); break;
    case 'groan': audio.groan(ev.x, ev.z, ev.zt || 'walk'); break;
    case 'boardTear': audio.boardTear(ev.x, ev.z); if (Math.random() < 0.3) audio.glass(ev.x, ev.z, 0.8); break;
    case 'boardRepair': audio.boardRepair(); break;
    case 'step': audio.step(ev.sprint); break;
    case 'land': audio.step(true); audio.step(true); break;
    case 'hurt': audio.hurt(); break;
    case 'buy': audio.buy(); break;
    case 'denied': audio.denied(); break;
    case 'doorOpen': audio.buy(); audio.door(); break;
    case 'perk': audio.perk(); break;
    case 'boxOpen': audio.boxOpen(); break;
    case 'boxReady': audio.boxReady(); break;
    case 'boxTake': audio.pickup(); break;
    case 'boxTeddy': audio.teddy(); break;
    case 'roundStart': audio.round = ev.round; audio.roundStart(ev.round); if (ev.round > 1) setTimeout(() => audio.scream(), 2500); break;
    case 'roundEnd': audio.roundEnd(); break;
    case 'revive': audio.perk(); break;
    case 'gameOver':
      audio.gameOver();
      settings.best = Math.max(settings.best, ev.round); saveSettings();
      mode = 'over'; input.setEnabled(false); document.exitPointerLock?.();
      $('over-sub').textContent = `Você sobreviveu até o round ${ev.round}`;
      $('over-stats').innerHTML = statsHtml(game);
      setTimeout(() => { if (mode === 'over') show('scr-over'); }, 1800);
      break;
    case 'victory':
      audio.victory();
      settings.best = Math.max(settings.best, ev.round); saveSettings();
      mode = 'win'; input.setEnabled(false); document.exitPointerLock?.();
      $('win-stats').innerHTML = statsHtml(game);
      setTimeout(() => { if (mode === 'win') show('scr-win'); }, 1200);
      break;
  }
}

// ---------- laço principal ----------
const STEP = 1 / 60;
let acc = 0, last = performance.now(), hbT = 0, fpsAcc = 0, fpsN = 0, fpsT = 0;
const fpsEl = $('fps'); if (params.get('fps')) fpsEl.style.display = 'block';

function loop(now) {
  requestAnimationFrame(loop);
  let dt = (now - last) / 1000; last = now;
  if (dt > 0.1) dt = 0.1;
  const active = mode === 'playing' || mode === 'over' || mode === 'win';
  if (active) {
    acc += dt;
    let n = 0;
    while (acc >= STEP && n++ < 4) {
      // disparo automático ao mirar em um zumbi (opcional, ajuda em telas de toque)
      const inp = input.inp;
      inp.aimAssist = input.touchMode && settings.auto;
      inp.autoFire = false;
      let fireBackup = inp.fire;
      if (settings.auto && mode === 'playing' && !inp.fire && game.aimTarget(true)) { inp.fire = true; inp.autoFire = true; }
      game.update(STEP, inp);
      if (inp.autoFire) { inp.fire = fireBackup; }
      acc -= STEP;
      const evs = game.drainEvents();
      for (const ev of evs) {
        dispatch(ev);
      }
    }
    if (n >= 4) acc = 0;
    audio.setListener(game.player);
    // batimentos com pouca vida
    const p = game.player;
    if (mode === 'playing' && p.hp / p.maxHp < 0.35) { hbT -= dt; if (hbT <= 0) { audio.heartbeat(); hbT = 0.75 + (p.hp / p.maxHp) * 1.2; } }
    hud.update(game);
  }
  renderer.frame(active ? dt : dt * 0.0 + 0.016);
  // contador de FPS e ajuste automático de resolução
  fpsAcc += dt; fpsN++; fpsT += dt;
  if (fpsT > 1) {
    const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; fpsT = 0;
    if (fpsEl.style.display === 'block') fpsEl.textContent = fps.toFixed(0) + ' fps  zumbis:' + game.alive();
    if (mode === 'playing') renderer.adapt(fps);
  }
}

// gancho de depuração/teste automatizado
window.__tdm = {
  get game() { return game; }, get renderer() { return renderer; }, input, audio, hud,
  get mode() { return mode; }, layout, start: startFresh, pause, dispatch,
};

requestAnimationFrame((t) => { last = t; loop(t); });
if (params.get('autostart')) startFresh();

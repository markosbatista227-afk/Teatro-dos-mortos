// Chama todos os sons num AudioContext real (chromium headless) e confere que nada lança erro.
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { build } from 'esbuild';
const out = await build({ entryPoints: ['src/audio.js'], bundle: true, format: 'iife', globalName: 'A', write: false });
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.setContent('<html><body></body></html>');
await p.addScriptTag({ content: out.outputFiles[0].text });
const res = await p.evaluate(async () => {
  const a = new A.GameAudio(); a.init(); a.setEnabled(true); a.setListener({ x: 0, z: 0, yaw: 0 }); a.mapKind = 'theatre'; a.round = 8;
  const log = [];
  const t = (n, f) => { try { f(); } catch (e) { log.push(n + ': ' + e.message); } };
  const ids = ['m1911','olympia','m14','mp40','ak74u','mp5k','stakeout','galil','commando','rpk'];
  ids.forEach(id => t('shot ' + id, () => a.shot('x', 3, 3, id)));
  t('ray', () => a.shot('raygun', 2, 2, 'raygun'));
  for (const k of ['help','shriek','cry','yell','wail']) t('scream ' + k, () => a.scream(k));
  ['walk','run','sprint'].forEach(ty => { for (let i = 0; i < 4; i++) { a.lastGroan = 0; t('groan', () => a.groan(5, 5, ty)); t('growl', () => a.growl(5, 5, ty)); } });
  for (const k of ['hSpeech','hGurgle','hWail','hRasp']) for (let i=0;i<3;i++) t(k, () => a[k](a.out(4,4,0.3), a.ctx.currentTime, 1.2));
  t('hJaw', () => a.hJaw(a.out(4,4,0.3), a.ctx.currentTime)); t('zattack', () => a.zattack(3,3)); t('kill', () => a.kill(3,3));
  for (let i=0;i<30;i++) { a.lastGroan=0; a.voices=0; t('horror', () => a.horror(4,4,['walk','run','sprint'][i%3])); }
  t('glass', () => a.glass(4, 4)); t('creak', () => a.creak(3, 3)); t('twig', () => a.twig());
  t('whisper', () => a.whisper()); t('scrape', () => a.scrape()); t('swell', () => a.swell()); t('howl', () => a.howl()); t('owl', () => a.owl());
  for (let i = 0; i < 20; i++) { t('step', () => a.step(i % 2)); }
  a.mapKind = 'forest'; for (let i = 0; i < 20; i++) t('stepf', () => a.step(false));
  await new Promise(r => setTimeout(r, 800));
  return { log, state: a.ctx.state };
});
console.log(JSON.stringify(res), errs);
await b.close();
if (res.log.length || errs.length) process.exit(1);
console.log('AUDIO OK');

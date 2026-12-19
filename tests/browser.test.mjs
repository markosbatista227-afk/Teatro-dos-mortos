// Teste de ponta a ponta no Chromium: carrega o jogo, joga, captura erros e tira screenshots.
import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';

const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 440 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message + '\n' + (e.stack || '').split('\n').slice(0, 4).join('\n')));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });

const q = process.argv[2] || 'low';
await page.goto(url + `?autostart=1&q=${q}&seed=7&fps=1`);
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing', null, { timeout: 30000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: 'shots/01_inicio.png' });

const st = () => page.evaluate(() => { const g = window.__tdm.game; return { round: g.round, hp: Math.round(g.player.hp), pts: g.player.points, alive: g.alive(), kills: g.stats.kills, mode: window.__tdm.mode, zombies: g.zombies.length }; });
console.log('inicio', JSON.stringify(await st()));

// teleporta o jogador para pontos do mapa e fotografa
const spots = [
  ['02_foyer_olhando_parede', 30.5, 41.5, Math.PI],
  ['03_plateia', 30.5, 27.5, 0],
  ['04_palco', 30.5, 10.5, 0],
  ['05_bar', 12.5, 42, Math.PI / 2],
];
for (const [name, x, z, yaw] of spots) {
  await page.evaluate(([x, z, yaw]) => { const g = window.__tdm.game; for (const d of Object.values(g.map.doors)) if (!d.open) g.openDoor(d); const p = g.player; p.x = x; p.z = z; p.yaw = yaw; p.pitch = 0; }, [x, z, yaw]);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `shots/${name}.png` });
}
console.log('apos teleportes', JSON.stringify(await st()));
console.log('ERROS:', errors.length ? '\n' + errors.slice(0, 15).join('\n') : 'nenhum');
await browser.close();
process.exit(errors.some(e => e.startsWith('pageerror')) ? 1 : 0);

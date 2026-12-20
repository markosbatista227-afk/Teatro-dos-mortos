import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(url + '?autostart=1&q=medium&seed=5&map=floresta');
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing');
const shot = async (n, wait = 700) => { await page.waitForTimeout(wait); await page.screenshot({ path: `shots/${n}.png` }); };
const put = (x, z, yaw, pitch, calm = true) => page.evaluate(([x, z, yaw, pitch, calm]) => {
  const g = window.__tdm.game, p = g.player;
  for (const d of Object.values(g.map.doors)) g.openDoor(d);
  if (calm) { g.zombies = []; g.spawn.active = false; g.spawn.inter = 999; }
  Object.assign(p, { x, z, y: g.map.hAtF(x, z), vy: 0, yaw, pitch });
}, [x, z, yaw, pitch, calm]);
await put(12.5, 84.5, 0, 0); await shot('f1_inicio');
await put(45.5, 54.5, -Math.PI / 2, 0.05); await shot('f2_arena_oeste');
await put(78.5, 60.5, 0, 0.1); await shot('f3_tronco_sul');
await put(60.5, 30.5, Math.PI, 0); await shot('f4_arena');
await put(18.5, 22.5, 0, 0); await shot('f5_caverna');
await put(90.5, 105.5, Math.PI / 2, 0); await shot('f6_tunel');
await put(12.5, 90.5, Math.PI, 0.1, false); await page.evaluate(() => { window.__tdm.game.spawn.inter = 0; }); await shot('f7_spawn', 5000);
console.log('erros:', errors.length ? errors.join('\n') : 'nenhum');
await browser.close();

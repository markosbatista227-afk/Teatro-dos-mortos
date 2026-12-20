import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.goto(url + '?autostart=1&q=medium&seed=5');
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing');
const ids = ['m1911','olympia','ak74u','raygun'];
for (const id of ids) {
  await page.evaluate((id) => { const g = window.__tdm.game, p = g.player; g.zombies = []; g.spawn.inter = 999; p.hp = p.maxHp = 9999; p.weapons[p.cur] = { id, ammo: 10, reserve: 50, mag: 10 }; Object.assign(p.weapons[p.cur], { ammo: 10 }); }, id);
  await page.evaluate(() => { document.querySelectorAll('#hud, .hud, #touch, .btn, #controls').forEach(e => e.style.visibility = 'hidden'); }); await page.waitForTimeout(500);
  await page.screenshot({ path: `shots/gun_${id}.png`, fullPage: false });
}
console.log('erros:', errors.join('\n') || 'nenhum');
await browser.close();

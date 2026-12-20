import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const map = process.argv[2] || 'teatro', q = process.argv[3] || 'medium';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.goto(url + `?autostart=1&q=${q}&seed=5&map=${map}`);
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing');
await page.evaluate(() => { const g = window.__tdm.game; g.player.hp = g.player.maxHp = 9999; g.round = 5; });
await page.waitForTimeout(9000);
await page.evaluate(() => {
  const g = window.__tdm.game, p = g.player; let n = 0;
  p.x = 22.5; p.z = 39.5; p.yaw = Math.PI; p.pitch = 0.0;
  for (const z of g.zombies) { z.state = 'hunt'; z.attackT = -1; z.x = p.x + (n - 2) * 1.5; z.z = p.z + 3 + (n % 3) * 1.7; z.y = p.y; z.yOff = 0; n++; if (n > 5) break; }
});
await page.waitForTimeout(250);
await page.screenshot({ path: `shots/zomb_${map}_${q}.png` });
console.log('erros:', errors.join('\n') || 'nenhum');
await browser.close();

import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.goto(url + '?autostart=1&q=medium&seed=5');
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing');
const shot = async (n, wait = 500) => { await page.waitForTimeout(wait); await page.screenshot({ path: `shots/${n}.png` }); };

// cena: zumbis na plateia diante do jogador
await page.evaluate(() => {
  const g = window.__tdm.game, p = g.player;
  for (const d of Object.values(g.map.doors)) g.openDoor(d);
  g.spawn.spawned = g.spawn.total = 99; g.round = 3; g.spawn.active = true; g.zombies = [];
  p.x = 24.5; p.z = 30.0; p.yaw = 0; p.pitch = 0.02;
  const types = ['walk', 'run', 'sprint', 'walk', 'run'];
  [[24.0, 24.0], [25.6, 25.5], [23.2, 22.5], [25.0, 21.5], [24.4, 27.0]].forEach(([x, z], i) => {
    g.spawnZombie(); const zb = g.zombies[g.zombies.length - 1];
    zb.state = 'hunt'; zb.x = x; zb.z = z; zb.type = types[i]; zb.attackCool = 999; zb.speed = 0.0001; zb.win.attackers = 0; zb.yaw = Math.PI; zb.outfit = i; zb.skin = i;
  });
});
await shot('20_zumbis_plateia', 900);
// arma Desintegrador + tiro
await page.evaluate(() => { const g = window.__tdm.game, p = g.player; p.weapons[1] = { id: 'raygun', mag: 20, reserve: 160, nextShot: 0 }; p.cur = 1; });
await page.waitForTimeout(500);
await page.evaluate(() => { window.__tdm.input.inp.fire = true; });
await page.waitForTimeout(120);
await shot('21_raygun', 20);
await page.evaluate(() => { window.__tdm.input.inp.fire = false; });
await shot('22_explosao', 100);
// morte dos zumbis (corpos caídos)
await page.waitForTimeout(700);
await shot('23_corpos', 100);
// caixa misteriosa aberta
await page.evaluate(() => {
  const g = window.__tdm.game, p = g.player, loc = g.map.boxLocs[g.box.loc];
  p.x = loc.cx + loc.face.x * 1.8; p.z = loc.cz + loc.face.z * 1.8; p.yaw = Math.atan2(loc.face.x, loc.face.z); p.pitch = -0.1; p.points = 5000; g.zombies = [];
  g.spawn.active = false; g.spawn.inter = 99; g.rand = () => 0.99; g.startBox();
});
await shot('24_caixa', 2200);
// perk e porta
await page.evaluate(() => { const g = window.__tdm.game, p = g.player, pk = g.map.perks.find(x => x.perk === 'jug'); p.x = pk.cx + pk.face.x * 2.2; p.z = pk.cz + pk.face.z * 2.2; p.yaw = Math.atan2(pk.face.x, pk.face.z); p.pitch = 0; });
await shot('25_perk', 700);
console.log('erros:', errors.length ? errors.join('\n') : 'nenhum');
await browser.close();

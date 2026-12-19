// Teste de resistência no navegador: um bot joga por ~40s (tempo acelerado) com compras, e verificamos erros e estado.
import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 800, height: 380 }, hasTouch: true, isMobile: true })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
await page.goto(url + '?autostart=1&q=low&seed=11');
await page.waitForFunction(() => window.__tdm && window.__tdm.mode === 'playing');
const res = await page.evaluate(async () => {
  const T = window.__tdm, g = T.game, inp = T.input.inp, p = g.player;
  for (const d of Object.values(g.map.doors)) g.openDoor(d);
  p.weapons[1] = { id: 'galil', mag: 35, reserve: 315, nextShot: 0 }; p.cur = 1; p.perks.jug = true; p.maxHp = 250; p.hp = 250;
  const t0 = performance.now(); let maxRound = 0, frames = 0;
  await new Promise(resolve => {
    const tick = () => {
      frames++;
      let near = null, nd = 1e9;
      for (const z of g.zombies) if (z.state === 'hunt') { const d = Math.hypot(z.x - p.x, z.z - p.z); if (d < nd) { nd = d; near = z; } }
      inp.fire = false; inp.moveX = inp.moveZ = 0;
      if (near) { const dx = near.x - p.x, dz = near.z - p.z; p.yaw = Math.atan2(-dx, -dz); p.pitch = Math.atan2(1.2 - 1.62, Math.hypot(dx, dz)); inp.fire = true; if (nd < 3) { inp.moveZ = -1; } }
      else { const dx = 24.5 - p.x, dz = 28.5 - p.z; if (Math.hypot(dx, dz) > 1) { p.yaw = Math.atan2(-dx, -dz); inp.moveZ = 1; } }
      p.weapons[1].reserve = 315;
      // acelera o tempo da simulação (3 passos extras por quadro)
      for (let i = 0; i < 3 && g.state === 'playing'; i++) { g.update(1 / 60, inp); for (const ev of g.drainEvents()) T.dispatch(ev); }
      maxRound = Math.max(maxRound, g.round);
      if (performance.now() - t0 > 40000 || g.state !== 'playing' || g.round >= 9) return resolve();
      requestAnimationFrame(tick);
    };
    tick();
  });
  return { round: g.round, kills: g.stats.kills, state: g.state, frames, zombies: g.zombies.length, points: p.points, secs: ((performance.now() - t0) / 1000).toFixed(1), simTime: g.time.toFixed(0) };
});
console.log(JSON.stringify(res));
console.log('erros JS:', errors.length ? errors.slice(0, 5).join('\n') : 'nenhum');
await page.screenshot({ path: 'shots/30_soak.png' });
await browser.close(); process.exit(errors.length ? 1 : 0);

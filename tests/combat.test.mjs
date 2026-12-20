// Teste de combate no navegador: zumbis ao redor, tiros reais via entrada simulada, toque nos botões.
import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message + '\n' + (e.stack || '').split('\n').slice(0, 3).join('\n')));
await page.goto(url + '?q=low&seed=3&fps=1');
// clica em JOGAR (gesto real do usuário)
await page.tap('#play');
await page.waitForFunction(() => window.__tdm.mode === 'playing');
let ok = (c, m) => console.log((c ? '  OK  ' : ' FALHA ') + m);
const T = (fn, arg) => page.evaluate(fn, arg);
const ptr = (sel, type, x, y, id = 1) => page.evaluate(([sel, type, x, y, id]) => {
  const el = document.querySelector(sel); el.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: x, clientY: y, bubbles: true, pointerType: 'touch', isPrimary: true }));
}, [sel, type, x, y, id]);

// 1) joystick virtual: empurra para frente
await T(() => { const g = window.__tdm.game; g.player.x = 30.5; g.player.z = 40.5; g.player.yaw = 0; });
const z0 = await T(() => window.__tdm.game.player.z);
await ptr('#touch-zone', 'pointerdown', 120, 330, 11);
await ptr('#touch-zone', 'pointermove', 120, 280, 11);
await page.waitForTimeout(800);
const z1 = await T(() => window.__tdm.game.player.z);
ok(z1 < z0 - 1, `joystick move o jogador para frente (z ${z0.toFixed(1)} -> ${z1.toFixed(1)})`);
await ptr('#touch-zone', 'pointerup', 120, 280, 11);
// 2) olhar arrastando na metade direita
const yaw0 = await T(() => window.__tdm.game.player.yaw);
await ptr('#touch-zone', 'pointerdown', 700, 200, 12);
for (let i = 1; i <= 10; i++) await ptr('#touch-zone', 'pointermove', 700 + i * 20, 200, 12);
await ptr('#touch-zone', 'pointerup', 900, 200, 12);
await page.waitForTimeout(200);
const yaw1 = await T(() => window.__tdm.game.player.yaw);
ok(yaw1 < yaw0 - 0.3, `arrastar para a direita gira a câmera para a direita (yaw ${yaw0.toFixed(2)} -> ${yaw1.toFixed(2)})`);

// 3) aguarda zumbis entrarem e coloca alguns perto
await T(() => { const g = window.__tdm.game; for (const d of Object.values(g.map.doors)) g.openDoor(d); const p = g.player; p.x = 30.5; p.z = 27.5; p.y = g.map.hAt(30, 27); p.yaw = 0; p.pitch = 0; p.points = 6000; p.hp = p.maxHp = 9999; });
await page.waitForFunction(() => window.__tdm.game.zombies.filter(z => z.state === 'hunt').length >= 1, null, { timeout: 40000 });
await T(() => { const g = window.__tdm.game; let i = 0; for (const z of g.zombies) { if (z.state !== 'hunt') continue; z.x = 30.5 + (i - 1) * 1.6; z.z = 23.5 - i * 0.8; z.attackCool = 3; i++; } });
await page.waitForTimeout(150);
await T(() => { const g = window.__tdm.game, p = g.player, z = g.zombies.find(z => z.state === 'hunt'); if (z) { const dx = z.x - p.x, dz = z.z - p.z; p.yaw = Math.atan2(-dx, -dz); p.pitch = Math.atan2(z.y + 1.2 - (p.y + 1.62), Math.hypot(dx, dz)); } });
await page.screenshot({ path: 'shots/10_zumbis.png' });
// 4) atira com o botão ATIRAR (toque real)
const k0 = await T(() => ({ k: window.__tdm.game.stats.kills, mag: window.__tdm.game.curSlot().mag, pts: window.__tdm.game.player.points }));
await ptr('#btn-fire', 'pointerdown', 880, 370, 21);
await page.waitForTimeout(60);
await page.screenshot({ path: 'shots/11_tiro.png' });
await page.waitForTimeout(1400);
await ptr('#btn-fire', 'pointerup', 880, 370, 21);
const k1 = await T(() => ({ k: window.__tdm.game.stats.kills, mag: window.__tdm.game.curSlot().mag, pts: window.__tdm.game.player.points, shots: window.__tdm.game.stats.shots }));
ok(k1.shots > 0 && k1.mag < k0.mag, `botão ATIRAR disparou (${k1.shots} tiros, carregador ${k0.mag} -> ${k1.mag})`);
ok(k1.pts > k0.pts, `pontos subiram (${k0.pts} -> ${k1.pts}), kills ${k1.k}`);
// 5) botões: recarregar, trocar, granada, faca
await ptr('#btn-reload', 'pointerdown', 780, 290, 22); await ptr('#btn-reload', 'pointerup', 780, 290, 22);
await page.waitForTimeout(300);
ok(await T(() => !!window.__tdm.game.player.reload || window.__tdm.game.curSlot().mag === 8), 'botão RECAR. inicia recarga');
const gr0 = await T(() => window.__tdm.game.player.grenades);
await ptr('#btn-grenade', 'pointerdown', 910, 190, 23); await ptr('#btn-grenade', 'pointerup', 910, 190, 23);
await page.waitForTimeout(200);
ok(await T(() => window.__tdm.game.player.grenades) === gr0 - 1, 'botão GRANADA lança granada');
await page.waitForTimeout(2200);
await ptr('#btn-aim', 'pointerdown', 790, 370, 24); await ptr('#btn-aim', 'pointerup', 790, 370, 24);
await page.waitForTimeout(500);
ok(await T(() => window.__tdm.game.player.ads) > 0.5, 'botão MIRAR ativa a mira');
// 6) compra via botão USAR
await T(() => { const g = window.__tdm.game, p = g.player; g.player.points = 5000; const wb = g.map.wallbuys.find(w => w.weapon === 'mp40'); p.x = wb.px; p.z = wb.pz; p.yaw = Math.atan2(wb.face.x, wb.face.z) + Math.PI; });
await page.waitForTimeout(250);
const prompt = await T(() => document.getElementById('prompt').textContent);
ok(/MP40/.test(prompt), `prompt na tela: "${prompt}"`);
await ptr('#btn-use', 'pointerdown', 900, 270, 25); await ptr('#btn-use', 'pointerup', 900, 270, 25);
await page.waitForTimeout(200);
ok(await T(() => window.__tdm.game.hasWeapon('mp40')), 'botão USAR comprou a MP40');
await page.screenshot({ path: 'shots/12_mp40.png' });
// 7) pausa e morte
await ptr('#btn-pause', 'pointerdown', 920, 30, 26);
ok(await T(() => window.__tdm.mode) === 'paused', 'botão pausa funciona');
await page.tap('#resume'); ok(await T(() => window.__tdm.mode) === 'playing', 'continuar funciona');
await T(() => { const g = window.__tdm.game; g.player.invuln = 0; g.hurt(9999, 0, 0); });
await page.waitForTimeout(2600);
ok(await T(() => document.getElementById('scr-over').classList.contains('show')), 'tela de derrota aparece');
await page.screenshot({ path: 'shots/13_derrota.png' });
await page.tap('#restart2');
await page.waitForTimeout(500);
ok(await T(() => window.__tdm.mode === 'playing' && window.__tdm.game.state === 'playing' && window.__tdm.game.round === 0), 'reiniciar cria partida nova');
await page.waitForTimeout(3500);
ok(await T(() => window.__tdm.game.round === 1), 'round 1 começa na nova partida');
console.log('ERROS JS:', errors.length ? '\n' + errors.join('\n') : 'nenhum');
await browser.close(); process.exit(errors.length ? 1 : 0);

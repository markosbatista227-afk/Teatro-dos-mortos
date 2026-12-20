import { createRequire } from 'node:module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve('dist/teatro-dos-mortos.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 440 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
let fails = 0; const ok = (c, m) => { console.log(c ? '  OK ' : ' FALHA', m); if (!c) fails++; };
await page.goto(url + '?seed=5');
await page.waitForSelector('#edit-hud-1');
const rect = (id) => page.evaluate((id) => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, id);
// 1) abre o editor pelo menu inicial
await page.tap('#edit-hud-1');
ok(await page.evaluate(() => document.body.classList.contains('editing') && !document.querySelector('.screen.show')), 'editor abre e esconde o menu');
const f0 = await rect('btn-fire');
// 2) arrasta ATIRAR para o canto superior esquerdo (com mouse, pois o touch do playwright não faz drag)
const cx = f0.x + f0.w / 2, cy = f0.y + f0.h / 2;
await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(200, 150, { steps: 6 }); await page.mouse.move(120, 120, { steps: 4 }); await page.mouse.up();
const f1 = await rect('btn-fire');
ok(Math.abs(f1.x + f1.w / 2 - 120) < 3 && Math.abs(f1.y + f1.h / 2 - 120) < 3, `ATIRAR foi para o canto (${f1.x.toFixed(0)},${f1.y.toFixed(0)})`);
// 3) arrasta o bloco de munição e tenta jogá-lo para fora da tela: fica contido
const a0 = await rect('hud-top-right');
await page.mouse.move(a0.x + 20, a0.y + 10); await page.mouse.down(); await page.mouse.move(-300, 900, { steps: 8 }); await page.mouse.up();
const a1 = await rect('hud-top-right');
ok(a1.x >= -0.5 && a1.y + a1.h <= 440.5, `munição fica dentro da tela (${a1.x.toFixed(0)},${a1.y.toFixed(0)})`);
// 4) botão de pausa também arrasta sem pausar
const pz = await rect('btn-pause');
await page.mouse.move(pz.x + 10, pz.y + 10); await page.mouse.down(); await page.mouse.move(480, 300, { steps: 5 }); await page.mouse.up();
const pz1 = await rect('btn-pause');
ok(Math.abs(pz1.x - pz.x) > 100 && await page.evaluate(() => window.__tdm.mode === 'menu'), 'botão de pausa move sem acionar a pausa');
// 5) concluído volta ao menu; posições persistem após recarregar
await page.tap('#edit-done');
ok(await page.evaluate(() => !document.body.classList.contains('editing') && document.getElementById('scr-start').classList.contains('show')), 'concluído volta ao menu');
await page.reload(); await page.waitForSelector('#edit-hud-1');
const f2 = await rect('btn-fire');
ok(Math.abs(f2.x - f1.x) < 2 && Math.abs(f2.y - f1.y) < 2, 'posição salva depois de recarregar');
// 6) em jogo, o botão continua funcionando na nova posição
await page.evaluate(() => window.__tdm.start());
await page.waitForTimeout(400);
const f3 = await rect('btn-fire');
await page.mouse.move(f3.x + f3.w / 2, f3.y + f3.h / 2); await page.mouse.down(); await page.waitForTimeout(250); await page.mouse.up();
await page.waitForTimeout(200);
ok(await page.evaluate(() => window.__tdm.game.stats.shots) > 0, 'ATIRAR dispara na nova posição');
await page.screenshot({ path: 'shots/40_hud_custom.png' });
// 7) editar pelo menu de pausa e restaurar o padrão
await page.evaluate(() => window.__tdm.pause());
await page.tap('#edit-hud-2');
await page.screenshot({ path: 'shots/41_editor.png' });
await page.tap('#edit-reset');
const f4 = await rect('btn-fire');
ok(Math.abs(f4.x - f0.x) < 2 && Math.abs(f4.y - f0.y) < 2, 'PADRÃO restaura a posição original');
await page.tap('#edit-done');
ok(await page.evaluate(() => document.getElementById('scr-pause').classList.contains('show') && window.__tdm.mode === 'paused'), 'volta para a tela de pausa');
console.log('erros JS:', errors.length ? errors.join('; ') : 'nenhum');
await browser.close(); process.exit(fails || errors.length ? 1 : 0);

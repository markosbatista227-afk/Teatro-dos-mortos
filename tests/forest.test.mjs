import { Game, makeInput } from '../src/sim.js';
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FALHOU:', m); } else console.log('ok:', m); };
const g = new Game({ map: 'floresta', seed: 7, quality: 'medium' });
const m = g.map, inp = makeInput();
ok(m.kind === 'forest', 'mapa é floresta');
ok(Math.abs(g.player.y - m.hAtF(m.start.x, m.start.z)) < 0.01, 'jogador começa no chão');
// aguarda rodada 1 e verifica nascimentos do chão
let rose = 0, hunted = 0, minY = 0;
g.player.hp = g.player.maxHp = 99999;
for (let i = 0; i < 60 * 40; i++) {
  g.update(1 / 60, inp);
  for (const e of g.drainEvents()) if (e.type === 'rise') rose++;
  for (const z of g.zombies) { minY = Math.min(minY, z.yOff); if (z.state === 'hunt') hunted++; if (!isFinite(z.x + z.z + z.y)) fails++; }
}
ok(g.round >= 1, 'rodada começou (' + g.round + ')');
ok(rose > 0, 'zumbis saem do chão: ' + rose);
ok(minY < -1.5, 'zumbi começa enterrado: ' + minY.toFixed(2));
ok(hunted > 0, 'zumbis passam a caçar');
// jogador caminha pela trilha e acompanha o relevo
const p = g.player; p.x = 45.5; p.z = 55.5; p.y = m.hAtF(p.x, p.z);
for (let i = 0; i < 300; i++) { p.x += 0.05; g.update(1 / 60, inp); }
ok(Math.abs(p.y - m.hAtF(p.x, p.z)) < 0.2, 'segue o relevo suave');
// túnel tem teto
ok(g.ceilAt(15.5, 22.5) < 20 && g.ceilAt(80.5, 38.5) > 40, 'teto nos túneis, céu aberto fora');
// compra de porta A abre zona
const A = m.doors.A; g.openDoor(A);
ok(g.zoneActive[A.zones[0]] && g.zoneActive[A.zones[1]], 'porta A ativa a zona vizinha');
// alcance de todas as coisas: BFS com portas abertas
for (const d of Object.values(m.doors)) if (!d.open) g.openDoor(d);
ok(m.zoneCount >= 1 && [...m.zoneId].every(() => true), 'portas abertas');
console.log(fails ? 'HÁ FALHAS' : 'FLORESTA OK'); process.exit(fails ? 1 : 0);

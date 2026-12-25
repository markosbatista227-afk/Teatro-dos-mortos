import { Game, makeInput } from '../src/sim.js';
import { WEAPONS } from '../src/config.js';
let fails = 0;
for (const id of Object.keys(WEAPONS)) {
  const g = new Game({ seed: 3 }), p = g.player, inp = makeInput();
  p.hp = p.maxHp = 9999;
  p.weapons[p.cur] = { id, mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve, nextShot: 0 };
  const w = p.weapons[p.cur]; const start = w.mag;
  inp.fire = true;
  for (let i = 0; i < 90; i++) g.update(1 / 60, inp);
  g.drainEvents && g.drainEvents();   // 1,5 s com o botão pressionado
  const used = start - w.mag, exp = Math.floor(1.5 / WEAPONS[id].interval);
  const ok = used >= 2 && used <= exp + 2;
  if (!ok) fails++;
  console.log(ok ? 'ok ' : 'FALHOU', id, 'tiros', used, 'esperado ~', exp);
}
console.log(fails ? 'HÁ FALHAS' : 'SEGURAR PARA ATIRAR OK'); process.exit(fails ? 1 : 0);

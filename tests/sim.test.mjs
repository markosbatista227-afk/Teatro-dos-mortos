// Teste da simulação com um bot: joga de verdade (anda, atira, compra, abre portas) e valida os sistemas.
import { Game, makeInput } from '../src/sim.js';
import { WEAPONS, zombieHealth, zombieCount, PERKS } from '../src/config.js';

let fails = 0;
const ok = (c, msg) => { console.log((c ? '  OK  ' : ' FALHA ') + msg); if (!c) fails++; };
const section = (s) => console.log('\n== ' + s);
const DT = 1 / 60;

function step(g, inp, n = 1) { for (let i = 0; i < n; i++) g.update(DT, inp); }
function aimAt(g, tx, tz, ty = 1.4) { // ty = altura absoluta do alvo
  const p = g.player;
  const dx = tx - p.x, dz = tz - p.z;
  p.yaw = Math.atan2(-dx, -dz);
  p.pitch = Math.atan2(ty - (p.y + 1.62), Math.hypot(dx, dz));
}

section('Mapa');
{
  const g = new Game({ seed: 1 });
  const m = g.map;
  ok(m.zoneCount >= 6, `zonas separadas por portas: ${m.zoneCount}`);
  ok(Object.keys(m.doors).length === 7, `7 portas: ${Object.keys(m.doors).join('')}`);
  ok(m.windows.length >= 16, `janelas barricadas: ${m.windows.length}`);
  ok(m.windows.every(w => w.zone >= 0), 'toda janela dá para uma zona válida');
  ok(m.wallbuys.length === 9, `compras na parede: ${m.wallbuys.length}`);
  ok(m.perks.length === 4, `perks: ${m.perks.map(p => p.perk).join(',')}`);
  ok(m.boxLocs.length >= 3, `locais da caixa: ${m.boxLocs.length}`);
  ok(m.startZone >= 0, 'zona inicial válida');
  const startOpen = [...g.zoneActive].filter(Boolean).length;
  ok(startOpen === 1, `só a zona inicial ativa no começo (${startOpen})`);
  const startWins = m.windows.filter(w => g.zoneActive[w.zone]).length;
  ok(startWins >= 2, `janelas ativas no começo: ${startWins}`);
  // cada porta liga ao menos 2 zonas
  for (const d of Object.values(m.doors)) ok(d.zones.length >= 2, `porta ${d.letter} liga zonas ${d.zones}`);
  // todas as zonas alcançáveis abrindo todas as portas
  for (const d of Object.values(m.doors)) g.openDoor(d);
  ok([...g.zoneActive].every(v => v === 1), 'abrindo todas as portas todas as zonas ficam ativas');
  // compras e perks alcançáveis
  const nav = g.nav; nav.compute(Math.floor(m.start.x), Math.floor(m.start.z));
  const reach = (x, z) => nav.dist[z * m.W + x] < 32000;
  let unreachable = [];
  for (const wb of m.wallbuys) if (!reach(Math.floor(wb.px), Math.floor(wb.pz))) unreachable.push('wallbuy ' + wb.ch);
  for (const pk of m.perks) if (!reach(pk.x + pk.face.x, pk.z + pk.face.z)) unreachable.push('perk ' + pk.perk);
  for (const w of m.windows) if (!reach(Math.floor(w.cx - w.n.x * 1.5), Math.floor(w.cz - w.n.z * 1.5))) unreachable.push('janela ' + w.id);
  for (const b of m.boxLocs) if (!reach(b.x + b.face.x, b.z + b.face.z)) unreachable.push('caixa ' + b.x + ',' + b.z);
  ok(unreachable.length === 0, 'tudo alcançável com portas abertas' + (unreachable.length ? ': ' + unreachable.join(' | ') : ''));
}

section('Relevo: arquibancada, escadaria central e camarim');
{
  const walk = (g, yaw, secs, mz = 1, mx = 0) => {
    const inp = makeInput(); g.player.yaw = yaw; inp.moveZ = mz; inp.moveX = mx;
    for (let i = 0; i < secs * 60; i++) { inp.lookX = 0; g.update(DT, inp); }
  };
  const open = (g) => { for (const d of Object.values(g.map.doors)) g.openDoor(d); };
  // 1) subir a escadaria central da plateia até o palco
  {
    const g = new Game({ seed: 3 }); open(g); const p = g.player;
    p.x = 29.5; p.z = 31.5; p.y = 0;
    walk(g, 0, 1.5);  // norte (~5 m)
    ok(p.y < -0.5 && p.z < 27, `descendo a arquibancada pelo centro: y=${p.y.toFixed(2)} z=${p.z.toFixed(1)}`);
    walk(g, 0, 3);
    ok(p.z < 17.5 && p.z > 14.5 && Math.abs(p.y + 1.6) < 0.25, `chega à frente da plateia, 1.6 m abaixo do palco: y=${p.y.toFixed(2)} z=${p.z.toFixed(2)}`);
    walk(g, 0, 2);
    ok(Math.abs(p.y) < 0.05 && p.z < 10, `sobe a escadinha do palco sem travar: y=${p.y.toFixed(2)} z=${p.z.toFixed(2)}`);
  }
  // 2) o degrau alto do palco bloqueia fora da escada
  {
    const g = new Game({ seed: 3 }); open(g); const p = g.player;
    p.x = 22.5; p.z = 16.0; p.y = -1.6;
    walk(g, 0, 3);
    ok(p.z > 14.2 && p.y < -1.5, `paredão do palco bloqueia (z=${p.z.toFixed(2)} y=${p.y.toFixed(2)})`);
  }
  // 3) pular do palco: cai, 'land' e continua jogando
  {
    const g = new Game({ seed: 3 }); open(g); const p = g.player;
    p.x = 22.5; p.z = 12.0; p.y = 0; g.drainEvents();
    walk(g, Math.PI, 1.5); // sul
    const ev = g.drainEvents().map(e => e.type);
    ok(p.y < -1.5 && p.z > 14, `cai do palco para a plateia: y=${p.y.toFixed(2)} z=${p.z.toFixed(2)}`);
    ok(ev.includes('land'), 'evento de pouso');
    walk(g, 0, 2);
    ok(p.z > 14.2, 'não consegue voltar subindo pelo paredão');
  }
  // 4) camarim esquerdo: porta D e escadinha descendo
  {
    const g = new Game({ seed: 3 }); const p = g.player; const m = g.map;
    ok(m.hAt(7, 15) < -2.7 && m.hAt(11, 15) > -1.7, `camarim rebaixado (${m.hAt(7, 15).toFixed(1)}) / porta (${m.hAt(11, 15).toFixed(1)})`);
    p.x = 12.5; p.z = 15.5; p.y = -1.6;
    walk(g, Math.PI / 2, 2); // oeste, porta fechada
    ok(p.x > 11.9, 'porta D fechada bloqueia');
    p.points = 5000; g.update(DT, makeInput());
    const pr = g.computePrompt();
    ok(pr && pr.type === 'door' && pr.door.letter === 'D', 'prompt da porta D aparece no nível da plateia');
    g.buy(pr);
    walk(g, Math.PI / 2, 3);
    ok(p.x < 8 && Math.abs(p.y + 2.8) < 0.05, `desce a escadinha até o camarim: x=${p.x.toFixed(1)} y=${p.y.toFixed(2)}`);
    // Galil na parede do camarim
    p.x = 3.6; p.z = 13.5; p.y = -2.8; p.points = 5000; g.update(DT, makeInput());
    const pr2 = g.computePrompt();
    ok(pr2 && pr2.type === 'weapon' && pr2.weapon === 'galil', 'compra do Galil no camarim');
    p.z = 15.5; walk(g, -Math.PI / 2, 4); // leste, volta
    ok(p.x > 11 && p.y > -1.9, `volta subindo a escada: x=${p.x.toFixed(1)} y=${p.y.toFixed(2)}`);
  }
  // 5) zumbi no fosso contorna pelas escadas até o jogador no palco
  {
    const g = new Game({ seed: 4 }); open(g); const p = g.player;
    p.x = 22.5; p.z = 11.5; p.y = 0; p.hp = 9999; p.maxHp = 9999; g.nav.update(p.x, p.z);
    g.spawnZombie();
    const z = g.zombies[0]; z.win.attackers = 0;
    Object.assign(z, { state: 'hunt', x: 22.5, z: 15.5, y: -1.8, speed: 4, hp: 1e9 });
    let minD = 99, maxZ = 0, reachedStage = false;
    for (let i = 0; i < 60 * 14; i++) {
      g.update(DT, makeInput());
      const d = Math.hypot(z.x - p.x, z.z - p.z);
      if (d < minD) minD = d;
      if (z.z < 13 && z.y > -0.2) reachedStage = true;
      if (i < 90) maxZ = Math.max(maxZ, z.z);
    }
    ok(reachedStage, `zumbi do fosso chega ao palco pela escada (y=${z.y.toFixed(2)})`);
    ok(p.hp < 9999, 'e consegue atacar o jogador lá em cima');
  }
  // 6) no fosso, mesmo colado ao palco, o zumbi não alcança quem está em cima
  {
    const g = new Game({ seed: 4 }); open(g); const p = g.player;
    p.x = 22.5; p.z = 12.5; p.y = 0; p.hp = 100;
    g.spawnZombie();
    const z = g.zombies[0]; z.win.attackers = 0;
    Object.assign(z, { state: 'hunt', x: 22.5, z: 14.4, y: -1.8, speed: 0.01, attackCool: 0, hp: 1e9 });
    for (let i = 0; i < 90; i++) { g.nav.update(p.x, p.z); g.update(DT, makeInput()); z.x = 22.5; z.z = 14.4; z.y = -1.8; }
    ok(p.hp === 100, 'zumbi 1.8 m abaixo não acerta o jogador (desnível)');
  }
  // 7) tiro: bala não atravessa o piso nem o paredão
  {
    const g = new Game({ seed: 5 }); open(g); const p = g.player;
    p.x = 22.5; p.z = 16.5; p.y = -1.6; // no fosso, olhando para o palco, mira bem baixa
    const t = g.rayWall(p.x, p.y + 1.62, p.z, 0, -0.9, -0.44, 50);
    ok(t < 10, 'tiro para baixo bate no piso do fosso');
    const t2 = g.rayWall(p.x, p.y + 1.62, p.z, 0, 0.1, -1, 50);
    ok(t2 === Infinity || t2 > 10, 'tiro reto para o palco passa por cima do paredão');
  }
}

section('Progressão de dificuldade');
{
  ok(zombieHealth(1) === 150 && zombieHealth(2) === 250 && zombieHealth(9) === 950, 'vida round 1/2/9 = 150/250/950');
  ok(zombieHealth(10) > zombieHealth(9) && zombieHealth(20) > zombieHealth(10), 'vida cresce a partir do round 10');
  let mono = true; for (let r = 2; r < 40; r++) if (zombieCount(r) <= zombieCount(r - 1)) mono = false;
  ok(mono, `quantidade cresce a cada round (r1=${zombieCount(1)} r5=${zombieCount(5)} r10=${zombieCount(10)} r20=${zombieCount(20)})`);
}

section('Tiro, dano, pontos e recarga');
{
  const g = new Game({ seed: 2 });
  const inp = makeInput();
  const p = g.player;
  step(g, inp, 5);
  ok(g.round === 0, 'round 0 antes do início');
  // espera primeiro round e zumbi sair da janela
  let guard = 0;
  while (g.round < 1 && guard++ < 2000) step(g, inp);
  ok(g.round === 1, 'round 1 começou');
  guard = 0;
  while (!g.zombies.some(z => z.state === 'hunt') && guard++ < 4000) step(g, inp);
  const z = g.zombies.find(z => z.state === 'hunt');
  ok(!!z, 'zumbi atravessou a janela e está caçando');
  // teleporta o zumbi 6m à frente em campo aberto
  p.x = 30.5; p.z = 40.5; z.x = 30.5; z.z = 35.0; z.attackCool = 99;
  aimAt(g, z.x, z.z, 1.0);
  const pts0 = p.points, mag0 = g.curSlot().mag, hp0 = z.hp;
  inp.fire = true; step(g, inp, 2); inp.fire = false;
  ok(g.curSlot().mag === mag0 - 1, `tiro consumiu munição (${mag0} -> ${g.curSlot().mag})`);
  ok(z.hp < hp0, `zumbi levou dano (${hp0} -> ${z.hp})`);
  ok(p.points === pts0 + 10 || z.state === 'dead', `+10 pontos por acerto (${pts0} -> ${p.points})`);
  // elimina o zumbi
  z.attackCool = 99; let n = 0;
  while (z.state !== 'dead' && n++ < 30) { z.x = 30.5; z.z = 35.0; z.attackCool = 99; aimAt(g, z.x, z.z, 1.0); inp.fire = true; step(g, inp, 1); inp.fire = false; step(g, inp, 12); }
  ok(z.state === 'dead', 'zumbi morreu');
  ok(g.stats.kills === 1, 'kill contabilizada');
  ok(p.points >= pts0 + 60, `pontos por morte somados (${p.points})`);
  // recarga (isola o jogador: remove zumbis restantes e para o spawn)
  g.zombies = []; g.spawn.spawned = g.spawn.total = 99; p.reload = null; p.hp = 100;
  g.curSlot().mag = 1; inp.pressed.reload = true; step(g, inp, 1);
  ok(!!p.reload, 'recarga iniciou');
  const res0 = g.curSlot().reserve;
  step(g, inp, 120);
  ok(g.curSlot().mag === WEAPONS.m1911.mag, `carregador cheio após recarga (${g.curSlot().mag})`);
  ok(g.curSlot().reserve === res0 - 7, `reserva debitou 7 (${res0} -> ${g.curSlot().reserve})`);
}

section('Headshot');
{
  const g = new Game({ seed: 3 });
  const inp = makeInput(); const p = g.player;
  g.spawnZombie();
  const z = g.zombies[0]; z.state = 'hunt'; z.attackCool = 999;
  p.x = 30.5; p.z = 40.5; z.x = 30.5; z.z = 36.5;
  aimAt(g, z.x, z.z, 1.62);
  const hp0 = z.hp;
  inp.fire = true; step(g, inp, 1);
  ok(hp0 - z.hp >= 60, `headshot causa dano dobrado (${hp0 - z.hp} de dano com M1911 de 36)`);
}

section('Compras: arma, munição, granada');
{
  const g = new Game({ seed: 4 });
  const inp = makeInput(); const p = g.player;
  const wb = g.map.wallbuys.find(w => w.weapon === 'olympia');
  p.x = wb.px; p.z = wb.pz; p.points = 400; step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'weapon', `prompt de compra: "${p.prompt && p.prompt.text}" custo ${p.prompt && p.prompt.cost}`);
  inp.pressed.interact = true; step(g, inp, 1);
  ok(!g.hasWeapon('olympia') && p.points === 400, 'sem pontos suficientes: compra negada');
  p.points = 1200; inp.pressed.interact = true; step(g, inp, 1);
  ok(g.hasWeapon('olympia') && p.points === 700, `comprou Olympia por 500 (sobraram ${p.points})`);
  ok(g.curSlot().id === 'olympia', 'arma nova equipada');
  // munição
  g.curSlot().reserve = 0; g.curSlot().mag = 0; step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'ammo', `agora oferece munição: "${p.prompt && p.prompt.text}"`);
  inp.pressed.interact = true; step(g, inp, 1);
  ok(g.curSlot().reserve === WEAPONS.olympia.reserve && p.points === 450, `munição comprada por 250 (reserva ${g.curSlot().reserve}, pontos ${p.points})`);
  // troca de arma
  inp.pressed.swap = true; step(g, inp, 1);
  ok(g.curSlot().id === 'm1911', 'trocar de arma volta à M1911');
  // granada
  const gr = g.map.wallbuys.find(w => w.grenades);
  p.x = gr.px; p.z = gr.pz; p.points = 1000; p.grenades = 1; step(g, inp, 2);
  inp.pressed.interact = true; step(g, inp, 1);
  ok(p.grenades === 3 && p.points === 750, `comprou granadas (${p.grenades}) por 250`);
}

section('Portas');
{
  const g = new Game({ seed: 5 });
  const inp = makeInput(); const p = g.player;
  const A = g.map.doors.A;
  p.x = A.rect.x1 + 0.6; p.z = A.cz; p.points = 100; step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'door' && p.prompt.cost === 750, `prompt da porta A: "${p.prompt && p.prompt.text}" (${p.prompt && p.prompt.cost})`);
  // bloqueia o jogador
  p.yaw = Math.PI / 2; inp.moveZ = 1; step(g, inp, 120); inp.moveZ = 0;
  ok(p.x > A.rect.x1 - 0.01, `porta fechada bloqueia (x=${p.x.toFixed(2)})`);
  p.points = 750; inp.pressed.interact = true; step(g, inp, 1);
  ok(A.open && p.points === 0, 'porta A aberta por 750');
  const act = [...g.zoneActive].filter(Boolean).length;
  ok(act >= 2, `zona nova ativada (${act} zonas ativas)`);
  inp.moveZ = 1; step(g, inp, 180); inp.moveZ = 0;
  ok(p.x < A.rect.x0, `jogador atravessa a porta aberta (x=${p.x.toFixed(2)})`);
}

section('Perks');
{
  const g = new Game({ seed: 6 });
  const inp = makeInput(); const p = g.player;
  for (const [pk, cost] of [['jug', 2500], ['speed', 3000], ['dtap', 2000], ['qr', 1500]]) {
    const loc = g.map.perks.find(x => x.perk === pk);
    p.x = loc.cx + loc.face.x * 1.1; p.z = loc.cz + loc.face.z * 1.1; p.points = cost; step(g, inp, 2);
    inp.pressed.interact = true; step(g, inp, 1);
    ok(p.perks[pk] && p.points === 0, `${PERKS[pk].name} comprado por ${cost}`);
  }
  ok(p.maxHp === 250 && p.hp === 250, 'Juggernog: vida 250');
  p.reload = null; g.curSlot().mag = 0; inp.pressed.reload = true; step(g, inp, 1);
  ok(Math.abs(p.reload.dur - WEAPONS.m1911.reload * 0.5) < 1e-6, 'Speed Cola: recarga pela metade');
  // Quick Revive salva uma vez
  g.hurt(9999, 0, 0);
  ok(g.state === 'playing' && !p.perks.qr && p.hp > 0, 'Quick Revive reanimou uma vez');
  p.invuln = 0;
  g.hurt(9999, 0, 0);
  ok(g.state === 'dead', 'segunda queda é fatal');
}

section('Caixa Misteriosa');
{
  const g = new Game({ seed: 7 });
  const inp = makeInput(); const p = g.player;
  const loc = g.map.boxLocs[g.box.loc];
  // garante que a zona esteja ativa
  for (const d of Object.values(g.map.doors)) g.openDoor(d);
  p.x = loc.cx + loc.face.x * 1.2; p.z = loc.cz + loc.face.z * 1.2; p.points = 3000; step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'box', `prompt: "${p.prompt && p.prompt.text}" custo ${p.prompt && p.prompt.cost}`);
  g.box.uses = 0; g.rand = () => 0.99; // sem teddy
  inp.pressed.interact = true; step(g, inp, 1);
  ok(g.box.state === 'spinning' && p.points === 2050, 'caixa abriu por 950');
  const got = g.box.weapon;
  step(g, inp, 60 * 5);
  ok(g.box.state === 'ready', `arma pronta: ${got}`);
  step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'boxTake', `prompt: "${p.prompt && p.prompt.text}"`);
  inp.pressed.interact = true; step(g, inp, 1);
  ok(g.hasWeapon(got) && g.curSlot().id === got, `recebeu ${got}`);
  ok(g.box.state === 'closed', 'caixa fechou');
  // sorteio nunca repete arma que o jogador já tem
  let dup = false; for (let i = 0; i < 400; i++) { g.rand = Math.random; if (g.hasWeapon(g.pickBoxWeapon())) dup = true; }
  ok(!dup, 'caixa não sorteia arma que você já tem');
  // teddy bear: devolve pontos e muda de lugar
  g.box.uses = 10; g.rand = () => 0.0; p.points = 1000;
  p.x = loc.cx + loc.face.x * 1.2; p.z = loc.cz + loc.face.z * 1.2; step(g, inp, 2);
  const oldLoc = g.box.loc;
  inp.pressed.interact = true; step(g, inp, 1);
  g.rand = Math.random;
  ok(g.box.teddy, 'ursinho sorteado');
  step(g, inp, 60 * 4); step(g, inp, 60 * 4);
  ok(g.box.state === 'closed' && g.box.loc !== oldLoc, `caixa mudou de lugar (${oldLoc} -> ${g.box.loc})`);
  ok(p.points === 1000, 'pontos devolvidos no ursinho');
}

section('Barricadas e reparo');
{
  const g = new Game({ seed: 8 });
  const inp = makeInput(); const p = g.player;
  const win = g.map.windows.find(w => g.zoneActive[w.zone]);
  win.boards = 2;
  const ix = win.cx - win.n.x * 1.0, iz = win.cz - win.n.z * 1.0;
  p.x = ix; p.z = iz; p.yaw = Math.atan2(win.n.x, win.n.z); const pts0 = p.points;
  step(g, inp, 2);
  ok(p.prompt && p.prompt.type === 'repair', `prompt: "${p.prompt && p.prompt.text}"`);
  inp.interactHeld = true; step(g, inp, 60 * 3.5); inp.interactHeld = false;
  ok(win.boards === 6, `barricada reparada (${win.boards}/6)`);
  ok(p.points === pts0 + 40, `+10 pontos por tábua (${p.points - pts0})`);
}

section('Zumbis rasgam barricada, entram e atacam');
{
  const g = new Game({ seed: 9 });
  const inp = makeInput(); const p = g.player;
  let guard = 0;
  while (g.round < 1 && guard++ < 1000) step(g, inp);
  const wins = g.map.windows.filter(w => g.zoneActive[w.zone]);
  const before = wins.reduce((s, w) => s + w.boards, 0);
  step(g, inp, 60 * 10);
  const after = wins.reduce((s, w) => s + w.boards, 0);
  ok(after < before, `zumbis arrancaram tábuas (${before} -> ${after})`);
  const hunting = g.zombies.filter(z => z.state === 'hunt').length;
  ok(hunting > 0, `zumbis dentro do teatro caçando: ${hunting}`);
  // ataque causa dano
  p.hp = 100; p.lastHurt = -99;
  const z = g.zombies.find(z => z.state === 'hunt');
  z.x = p.x + 0.8; z.z = p.z; z.attackCool = 0;
  const hurtEvents = []; let n = 0;
  while (p.hp >= 100 && n++ < 200) { step(g, inp); }
  ok(p.hp < 100, `zumbi atacou e causou dano (hp ${p.hp.toFixed(0)})`);
  // regeneração
  p.hp = 30; p.lastHurt = g.time; for (const zz of g.zombies) zz.state = 'dead', zz.deadT = 99;
  g.spawn.spawned = 99; g.spawn.total = 99;
  step(g, inp, 60 * 3); const mid = p.hp;
  step(g, inp, 60 * 4);
  ok(p.hp > mid && mid <= 30.5, `vida regenera após ${4.5}s sem dano (30 -> ${p.hp.toFixed(0)})`);
}

section('Morte e reinício');
{
  const g = new Game({ seed: 10 });
  const inp = makeInput(); const p = g.player;
  g.hurt(60, 0, 0); ok(g.state === 'playing', 'sobrevive a 60 de dano');
  g.hurt(60, 0, 0); ok(g.state === 'dead' && p.hp === 0, 'morre quando a vida chega a 0');
  const ev = g.drainEvents(); ok(ev.some(e => e.type === 'gameOver'), 'evento gameOver emitido');
  const g2 = new Game({ seed: 11 });
  ok(g2.state === 'playing' && g2.player.hp === 100 && g2.round === 0, 'nova partida limpa');
}

section('Granada e Ray Gun');
{
  const g = new Game({ seed: 12 });
  const inp = makeInput(); const p = g.player;
  g.spawnZombie(); g.spawnZombie();
  g.zombies.forEach((z, i) => { z.state = 'hunt'; z.attackCool = 99; z.x = 30.5 + i * 0.6; z.z = 35.5; });
  p.x = 30.5; p.z = 40.5; aimAt(g, 30.5, 35.5, 0); p.pitch = 0.1;
  inp.pressed.grenade = true; step(g, inp, 1);
  ok(p.grenades === 1 && g.grenadesActive.length === 1, 'granada lançada');
  g.grenadesActive[0].x = 30.8; g.grenadesActive[0].z = 35.5; g.grenadesActive[0].y = 0.5; g.grenadesActive[0].vx = g.grenadesActive[0].vy = g.grenadesActive[0].vz = 0; g.grenadesActive[0].t = 2.29;
  const hp = g.zombies.map(z => z.hp);
  step(g, inp, 3);
  ok(g.zombies.every(z => z.state === 'dead'), 'explosão matou os zumbis próximos');
  // ray gun
  const g2 = new Game({ seed: 13 }); const p2 = g2.player; const inp2 = makeInput();
  p2.weapons[1] = { id: 'raygun', mag: 20, reserve: 160, nextShot: 0 }; p2.cur = 1;
  g2.spawnZombie(); const z = g2.zombies[0]; z.state = 'hunt'; z.attackCool = 99; p2.x = 30.5; p2.z = 40.5; z.x = 30.5; z.z = 35.5;
  aimAt(g2, z.x, z.z, 1.0);
  inp2.fire = true; step(g2, inp2, 2); inp2.fire = false; step(g2, inp2, 60);
  ok(z.state === 'dead', 'projétil da Ray Gun matou o zumbi');
}

section('Todas as armas disparam');
{
  for (const id of Object.keys(WEAPONS)) {
    const g = new Game({ seed: 20 }); const inp = makeInput(); const p = g.player;
    p.weapons[1] = { id, mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve, nextShot: 0 }; p.cur = 1;
    g.spawnZombie(); const z = g.zombies[0]; z.state = 'hunt'; z.attackCool = 99; z.x = 30.5; z.z = 38.0; p.x = 30.5; p.z = 40.5; z.hp = 1e9; z.maxHp = 1e9;
    aimAt(g, z.x, z.z, 1.0);
    const hp0 = z.hp;
    inp.fire = true; step(g, inp, 90); inp.fire = false; step(g, inp, 60);
    const used = WEAPONS[id].mag - p.weapons[1].mag;
    ok(used >= 1 && (z.hp < hp0), `${WEAPONS[id].name.padEnd(9)} disparou ${used} tiro(s) e causou ${Math.round(hp0 - z.hp)} de dano`);
  }
}

section('Bot joga rounds (simulação longa)');
{
  const g = new Game({ seed: 42 });
  const inp = makeInput(); const p = g.player;
  for (const d of Object.values(g.map.doors)) g.openDoor(d);
  const rpk = { id: 'rpk', mag: 100, reserve: 400, nextShot: 0 };
  p.weapons[1] = rpk; p.cur = 1; p.points = 0;
  p.perks.jug = true; p.maxHp = 250; p.hp = 250;
  let maxRound = 0, ticks = 0;
  const events = {};
  const T0 = Date.now();
  while (ticks++ < 60 * 60 * 25 && g.state === 'playing' && g.round < 8) {
    // bot: mira no zumbi mais próximo vivo no estado hunt e atira; recua se estiver perto
    let near = null, nd = 1e9;
    for (const z of g.zombies) if (z.state === 'hunt') { const d = Math.hypot(z.x - p.x, z.z - p.z); if (d < nd) { nd = d; near = z; } }
    inp.fire = false; inp.moveX = inp.moveZ = 0;
    if (near) {
      aimAt(g, near.x, near.z, 1.2);
      inp.fire = true;
      if (nd < 3) { // foge para o lado oposto
        const dx = p.x - near.x, dz = p.z - near.z, l = Math.hypot(dx, dz) || 1;
        const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
        inp.moveZ = (dx / l) * fx + (dz / l) * fz; inp.moveX = (dx / l) * rx + (dz / l) * rz;
      }
    } else {
      // vai até um ponto aberto da plateia
      const tx = 30.5, tz = 26.5, dx = tx - p.x, dz = tz - p.z;
      p.yaw = Math.atan2(-dx, -dz); inp.moveZ = Math.hypot(dx, dz) > 1 ? 1 : 0;
    }
    if (g.curSlot().mag === 0) inp.pressed.reload = true;
    // munição infinita para o teste
    p.weapons[1].reserve = 400;
    step(g, inp);
    for (const e of g.drainEvents()) events[e.type] = (events[e.type] || 0) + 1;
    if (g.round > maxRound) maxRound = g.round;
  }
  const secs = ((Date.now() - T0) / 1000).toFixed(1);
  console.log(`  (simulou ${(ticks / 3600).toFixed(1)} min de jogo em ${secs}s reais)`);
  ok(g.round >= 8 || g.state === 'dead', `chegou ao round ${g.round}, estado: ${g.state}`);
  ok(g.stats.kills >= 40, `${g.stats.kills} zumbis eliminados`);
  ok(events.roundStart >= 5 && events.roundEnd >= events.roundStart - 1, `eventos de round: ${events.roundStart} inícios, ${events.roundEnd} fins`);
  ok(p.points > 0, `pontuação acumulada: ${p.points}`);
  console.log('  eventos:', JSON.stringify(events));
}

section('Condição de vitória');
{
  const g = new Game({ seed: 50 }); const inp = makeInput();
  g.round = 14; g.spawn.active = true; g.spawn.spawned = 5; g.spawn.total = 5; g.spawn.killed = 5; g.zombies = [];
  g.round = 15;
  step(g, inp, 2);
  ok(g.victoryReached, 'vitória atingida ao concluir o round 15');
}

console.log('\n' + (fails ? `*** ${fails} FALHA(S) ***` : 'TODOS OS TESTES PASSARAM'));
process.exit(fails ? 1 : 0);

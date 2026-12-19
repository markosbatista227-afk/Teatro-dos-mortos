# Teatro dos Mortos

Jogo de sobrevivência contra zumbis em 3D, em primeira pessoa, para Android (controles de toque).
Criação original: nome, mapa, zumbis, armas especiais, bebidas, efeitos visuais e sons próprios,
inspirada no estilo de jogo de "ondas infinitas" dos clássicos de zumbis.

Tudo é gerado por código (texturas, modelos 3D e sons sintetizados), sem arquivos de mídia externos.

## Como jogar no celular (mais rápido)

1. Copie `dist/teatro-dos-mortos.html` para o celular (ou hospede a pasta `www/` em qualquer servidor HTTPS).
2. Abra no Chrome do Android, toque em JOGAR. O jogo vira tela cheia em paisagem.
3. Opcional: menu do Chrome > "Adicionar à tela inicial" (a pasta `www/` já é um PWA com manifest e service worker).

## Como gerar o APK (Android Studio)

O projeto Android (Capacitor) já está em `android/`, configurado para tela cheia em paisagem.

```bash
npm install
npm run build          # gera dist/ e www/
npx cap sync android   # copia www/ para o projeto Android
npx cap open android   # abre o Android Studio: Build > Build APK(s)
```

Por linha de comando (precisa do Android SDK e JDK 17+): `cd android && ./gradlew assembleDebug`
e o APK sai em `android/app/build/outputs/apk/debug/app-debug.apk`.

## Controles

| Toque | Ação |
|---|---|
| Arrastar na metade esquerda | Andar (joystick aparece onde você toca; empurre até a borda para correr) |
| Arrastar na metade direita | Olhar |
| ATIRAR / MIRAR (liga e desliga) / RECAR. / TROCAR | Combate |
| GRANADA / FACA | Granada e corpo a corpo |
| USAR | Toque: comprar/abrir. Segure: reparar barricada |

No menu há a opção "Disparo automático ao mirar" (atira sozinho quando a mira está sobre um zumbi) e ajuste de sensibilidade.
No computador: WASD, mouse, Shift, R, Q, G, V, E, Esc.

## O que tem no jogo

- Teatro abandonado: foyer, bar, sala de projeção, plateia com palco, bastidores e corredores, 7 portas pagas, 18 janelas barricadas, luz dinâmica, lâmpadas que piscam, neblina.
- Rounds infinitos (vitória no round 15, com opção de continuar). Vida e quantidade crescem a cada round; zumbis andam, correm e disparam.
- Zumbis com IA: entram pelas janelas, arrancam as tábuas, escalam, perseguem pelo mapa (campo de fluxo) e atacam.
- 11 armas: M1911, Cano Duplo, M14, MP40, AK-74u, MP5K, Pump 12, Galil, Fuzil C-33, RPK e Desintegrador (energia, explosivo).
  Cada uma com dano, cadência, carregador, recarga, dispersão, recuo e som próprios.
- Pontuação: acertos, mortes (tiro na cabeça, faca, granada), reparo de barricadas. Gasta-se em armas na parede, munição, granadas, portas, bebidas e no Baú Sinistro (950, pode "fugir").
- Bebidas: Tônico Vital (vida 250), Elixir Ágil (recarga 2x), Dedo Nervoso (cadência +50%), Segunda Chance (reanima uma vez).
- Vida que regenera, morte, tela de derrota e reinício, melhor round salvo no aparelho.
- Desempenho: 3 níveis de gráficos, resolução dinâmica automática, no máximo 14 a 24 zumbis vivos ao mesmo tempo.

## Estrutura

- `src/sim.js`: toda a lógica do jogo (sem gráficos).
- `src/map.js`, `src/nav.js`: mapa e navegação dos zumbis.
- `src/render.js`, `src/models.js`, `src/textures.js`: 3D (three.js).
- `src/audio.js`: sons sintetizados. `src/input.js`, `src/hud.js`, `src/main.js`: controles, interface, laço principal.
- `tests/`: `sim.test.mjs` (lógica, no Node), `combat.test.mjs`, `visual.test.mjs`, `soak.test.mjs` (navegador).

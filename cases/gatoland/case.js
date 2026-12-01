// Texto do case em Markdown. Edite só o que está entre as crases.
window.CASE_MD = window.CASE_MD || {};
window.CASE_MD["gatoland"] = `
## O que é

Um joguinho de roleta: gasta uma energia, gira, ganha um sticker de gato e vai montando a coleção, a GatoPédia, agrupada por raridade e com os não descobertos em silhueta. Não resolve problema nenhum de ninguém. Foi feito pra descansar a cabeça depois de um mês inteiro de SisGeral, e pra exercitar uma coisa que os outros cases não exercitam: estado de jogo com tempo real e economia interna.

[Está no ar](https://mmbrosium.github.io/gatoland/) e o [código é público](https://github.com/mmbrosium/gatoland).

![A roleta, com energia e ração em cima e o botão de girar](00-capa.png)

## Resultado

- Dezesseis gatos em quatro raridades (comum, raro, épico, lendário) com chances de 60, 25, 12 e 3%.
- Energia que regenera sozinha, um ponto a cada cinco minutos, até o teto de dez; a conta é feita pela diferença de horário, então funciona mesmo com a aba fechada.
- Duplicata vira ração, ração vira energia, e cada três cópias sobem o nível do gato. Uma economia pequena, mas fechada.
- Progresso salvo no navegador com esquema versionado, pra migrar pra servidor sem perder coleção.

## Como funciona

Toda a regra está em um objeto de configuração no topo do código: catálogo de gatos, raridades, chances, tempo de regeneração, teto de energia. O sorteio é uma única função que recebe as chances e devolve a raridade; o gato sai de dentro da raridade sorteada. Mudou a chance, muda num lugar só, o mesmo princípio do SisGeral.

A animação da roleta é só visual: o resultado já está decidido antes de ela girar, e a fita de stickers rola até parar no gato certo. Fica justo, e o código não depende de onde a animação parou.

## O que faltou

- **Batalha.** Cada gato já tem ataque, defesa, velocidade e vida; o deck e o combate são o próximo passo.
- **Música ambiente**, ligada no primeiro giro, com botão pra desligar.
- **Conta na nuvem**, pra coleção sobreviver à troca de celular.

## Como foi feito

HTML, CSS e JavaScript puros, sem build, servido pelo GitHub Pages. Feito primeiro pra celular; no computador só fica mais largo.
`;

window.CASE_MD_EN = window.CASE_MD_EN || {};
window.CASE_MD_EN["gatoland"] = `
## What it is

A little gacha game: spend one energy, spin, win a cat sticker and build the collection, the GatoPédia, grouped by rarity with undiscovered cats shown as silhouettes. It solves nobody's problem. It was made to rest the head after a whole month of SisGeral, and to exercise something the other cases do not: game state with real time and an internal economy.

It is [live](https://mmbrosium.github.io/gatoland/) and the [code is public](https://github.com/mmbrosium/gatoland).

![The wheel, with energy and kibble on top and the spin button](00-capa.png)

## Result

- Sixteen cats in four rarities (common, rare, epic, legendary) with odds of 60, 25, 12 and 3%.
- Energy that regenerates on its own, one point every five minutes up to a cap of ten; computed from the time difference, so it works even with the tab closed.
- Duplicates become kibble, kibble becomes energy, and every three copies level the cat up. A small but closed economy.
- Progress saved in the browser with a versioned schema, so it can move to a server without losing the collection.

## How it works

Every rule lives in one configuration object at the top of the code: the cat catalogue, rarities, odds, regeneration time, energy cap. The draw is a single function that takes the odds and returns a rarity; the cat comes from inside that rarity. Change the odds, change one place, the same principle as SisGeral.

The wheel animation is only visual: the result is decided before it spins, and the sticker strip scrolls until it stops on the right cat. It stays fair, and the code never depends on where the animation stopped.

## What was left

- **Battle.** Each cat already has attack, defense, speed and health; the deck and combat are the next step.
- **Ambient music**, started on the first spin, with a button to turn it off.
- **Cloud account**, so the collection survives a phone swap.

## How it was built

Plain HTML, CSS and JavaScript, no build step, served by GitHub Pages. Made for the phone first; on a computer it only gets wider.
`;

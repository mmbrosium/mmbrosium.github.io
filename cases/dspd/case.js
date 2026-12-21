// Texto do case em Markdown. Edite só o que está entre as crases.
window.CASE_MD = window.CASE_MD || {};
window.CASE_MD["dspd"] = `
## O que é

**Dread & Starvation Pixel Dungeon** (DSPD) é um mod do Shattered Pixel Dungeon 4.0.3, o roguelike de código aberto do Evan Debenham. Mantém a cara do jogo original e acrescenta um desafio de sobrevivência, o **Pavor e Inanição**: fome, sede, sono, sanidade, ferimentos por parte do corpo, comida que estraga, luz e escuridão. A inspiração vem de Fear & Hunger, Project Zomboid e Funger.

Roda no celular ([APK Android](https://mmbrosium.github.io/dspd/app/seshpd.apk), instala ao lado do jogo oficial, com saves próprios) e no PC ([pacote para Windows](https://mmbrosium.github.io/dspd/app/seshpd-pc.zip)). O [código é público](https://github.com/mmbrosium/dspd/tree/app). É o meu projeto mais ambicioso até aqui: uma base grande de Java que não é minha, mexida de forma cirúrgica, com regra de jogo, arte e equilíbrio feitos a partir dela. Código aberto, GPLv3, como o original.

![Luz e escuridão: tochas, lampiões e fogueiras iluminam a área; longe delas o mapa fica no escuro. A fogueira recupera um pouco de cada atributo e serve pra cozinhar](01-luz-e-fogueira.png)

## Resultado

- Um desafio inteiro de sobrevivência por cima do jogo, ligado ou desligado como os desafios originais. Sem ele, o jogo continua sendo o Shattered.
- Sistemas novos: fome e sede, cansaço e sono, mente e medo, braço e perna machucados, sangramento, peso e mochila que evolui, comida perecível em três estágios, ervas que se misturam, 30 plantas e receitas, bebidas, lampião com óleo.
- Masmorra mais viva: quarto seguro antes de cada chefe (com cama e baú compartilhado entre andares), andar 0, corredores largos, armadilhas escondidas, pontos de interesse por região, salas com história, inimigos raros e variações visuais.
- Ferramentas dentro do jogo: Seed Finder (acha a seed com os itens que você quer, a partir da lógica do shpd-seed-finder), editor na partida e um mapa de teste com todos os inimigos, armas, varinhas, poções e pergaminhos.
- Dezenas de versões testadas no celular em poucas semanas, cada uma registrada nas notas do projeto.

## Como é feito

O trabalho é de diretor: eu defino a regra, o número e o visual, testo no celular em pé (o formato em que eu jogo) e devolvo o que precisa mudar. O código é escrito em par com uma IA de código (Claude), em cima do Java do jogo original. Três regras seguram o projeto:

- **Tudo que mexe no original fica marcado.** Cada trecho alterado leva o comentário do mod, e o código novo mora numa pasta própria. Dá pra acompanhar uma versão nova do jogo base sem se perder.
- **Todo castigo tem conserto visível.** Somando todos os efeitos, dano, precisão e esquiva nunca caem abaixo de 66%. O jogo fica mais duro sem ficar injusto.
- **Nada fica preso só no código.** As decisões, os números e o "onde paramos" ficam em notas no repositório; as tabelas de inimigos, ataques e ícones são planilhas que eu preencho e o código lê.

![O painel de atributos no celular: dano, precisão, esquiva, defesa, fome, sede, mente, lampião e carga, em tempo real](02-painel.png)

## O combate

Cada tipo de arma tem o seu efeito de golpe: corte, estocada e impacto, com a cor mudando pela força da arma, crítico mais forte, e inimigos que pulam e esmagam. Os inimigos ganharam golpes próprios (mordida, garra, ferrão, chicote, cuspe) e, no desafio, efeitos ao acertar: um gnoll pode deixar o herói sangrando ou aleijado. Cada armadura ganhou um atributo próprio, e armaduras leves e pesadas mudam a esquiva e a defesa conforme a classe do herói.

![Efeitos de golpe por tipo de arma e o inimigo que pula e esmaga](04-golpes.gif)

## A arte

A regra combinada é partir da arte original do jogo: recortar, recolorir e recombinar os sprites que já existem, e só desenhar do zero quando não houver base. Pra cenário e ícones novos, montei um ciclo com IA de imagem: o desenho sai em alta resolução, um importador em Python reduz pra 16×16 ou 16×32, tira o fundo, monta a paleta e aplica a sombra no padrão do jogo. Um verificador de estilo compara antes e depois. Eu aprovo peça por peça.

![Pontos de interesse por região da masmorra: o que dá pra vasculhar, ler ou beber, em tamanho de jogo e ampliado](05-pontos-de-interesse.png)

![Ícones de itens novos, duas versões de cada lado a lado: a comparação usada pra escolher qual entra no jogo](06-icones.png)

## O que falta

- Equilíbrio fino dos números, que só sai jogando.
- Visual das armaduras novas nas outras cinco classes (o Guerreiro já tem).
- Menu de missões no editor, Seed Finder em janela própria e um modo celular no PC.
- Ideias na fila: uma vila no andar 0 com lojas, um desafio "Desprovido de tudo" e NPCs nas salas com história.

## Como foi feito

Java sobre o motor do Shattered Pixel Dungeon (libGDX), Gradle pra gerar o APK e o pacote de PC. Python pras ferramentas de sprite: importador, recolorização das armaduras e verificador de estilo. Planilhas como fonte de dados do equilíbrio. Teste numa tela virtual de PC no formato de celular e, depois, no celular de verdade. Licença GPLv3, com crédito ao jogo original.
`;

window.CASE_MD_EN = window.CASE_MD_EN || {};
window.CASE_MD_EN["dspd"] = `
## What it is

**Dread & Starvation Pixel Dungeon** (DSPD) is a mod of Shattered Pixel Dungeon 4.0.3, Evan Debenham's open-source roguelike. It keeps the original game's look and adds a survival challenge, **Dread and Starvation**: hunger, thirst, sleep, sanity, wounds per body part, food that spoils, light and darkness. The inspiration comes from Fear & Hunger, Project Zomboid and Funger.

It runs on the phone ([Android APK](https://mmbrosium.github.io/dspd/app/seshpd.apk), installed next to the official game, with its own saves) and on PC ([a Windows package](https://mmbrosium.github.io/dspd/app/seshpd-pc.zip)). The [code is public](https://github.com/mmbrosium/dspd/tree/app). It is my most ambitious project so far: a large Java codebase that is not mine, changed surgically, with game rules, art and balance built on top of it. Open source, GPLv3, like the original.

![Light and darkness: torches, lamps and campfires light the area; away from them the map goes dark. The campfire restores a little of each attribute and is where you cook](01-luz-e-fogueira.png)

## Result

- A whole survival challenge on top of the game, switched on or off like the original challenges. Without it, the game is still Shattered.
- New systems: hunger and thirst, tiredness and sleep, mind and fear, injured arm and leg, bleeding, weight and an evolving backpack, perishable food in three stages, mixable herbs, 30 plants and recipes, drinks, an oil lamp.
- A livelier dungeon: a safe room before each boss (with a bed and a stash shared across floors), floor 0, wide corridors, hidden traps, points of interest per region, rooms with a story, rare enemies and visual variants.
- In-game tools: a Seed Finder (finds the seed with the items you want, based on shpd-seed-finder's logic), an in-run editor and a test map with every enemy, weapon, wand, potion and scroll.
- Dozens of versions tested on the phone in a few weeks, each recorded in the project notes.

## How it is made

The work is a director's: I set the rule, the number and the look, test on the phone in portrait (the way I play) and send back what needs to change. The code is written in pair with a coding AI (Claude), on top of the original game's Java. Three rules hold the project together:

- **Everything that touches the original is marked.** Each changed spot carries the mod's comment, and new code lives in its own folder. A new version of the base game can be followed without getting lost.
- **Every penalty has a visible fix.** Adding every effect together, damage, accuracy and evasion never drop below 66%. The game gets harder without getting unfair.
- **Nothing lives only in the code.** Decisions, numbers and "where we stopped" sit in notes in the repository; the enemy, attack and icon tables are spreadsheets I fill in and the code reads.

![The attribute panel on the phone: damage, accuracy, evasion, defense, hunger, thirst, mind, lamp and load, in real time](02-painel.png)

## Combat

Each weapon type has its own hit effect: slash, thrust and blunt, with the color changing with the weapon's strength, a stronger critical, and enemies that leap and crush. Enemies got their own attacks (bite, claw, sting, whip, spit) and, in the challenge, on-hit effects: a gnoll can leave the hero bleeding or crippled. Each armor got its own trait, and light and heavy armors shift evasion and defense depending on the hero's class.

![Hit effects per weapon type and the enemy that leaps and crushes](04-golpes.gif)

## The art

The agreed rule is to start from the game's original art: cut, recolor and recombine existing sprites, and only draw from scratch when there is no base. For new scenery and icons I set up a loop with an image AI: the drawing comes out at high resolution, a Python importer reduces it to 16×16 or 16×32, removes the background, builds the palette and applies the game's shadow style. A style checker compares before and after. I approve piece by piece.

![Points of interest per dungeon region: what can be searched, read or drunk, at game size and enlarged](05-pontos-de-interesse.png)

![New item icons, two versions of each side by side: the comparison used to pick which goes into the game](06-icones.png)

## What is left

- Fine balance of the numbers, which only comes from playing.
- The new armors' look on the other five classes (the Warrior has it).
- A quest menu in the editor, the Seed Finder in its own window and a phone mode on PC.
- Ideas in the queue: a village on floor 0 with shops, a "Stripped of everything" challenge and NPCs in the story rooms.

## How it was built

Java on the Shattered Pixel Dungeon engine (libGDX), Gradle to build the APK and the PC package. Python for the sprite tools: importer, armor recoloring and style checker. Spreadsheets as the data source for balance. Testing on a virtual PC screen in phone format, then on a real phone. GPLv3 license, crediting the original game.
`;

// Texto do case em Markdown. Edite só o que está entre as crases.
window.CASE_MD = window.CASE_MD || {};
window.CASE_MD["onibus"] = `
## O que é

Um localizador de rotas de ônibus pra Curitiba inteira: você diz de onde sai e pra onde vai, e o app lista as combinações de linhas com horário de saída, baldeação, tempo a pé e chegada estimada. O foco é o que os apps genéricos fazem mal: **menos caminhada e menos espera no terminal**. Gratuito, sem anúncio, sem cadastro, e instala no celular como app.

Começou como "meu trajeto casa–trabalho", com o horário de uma linha só no código. Em seis semanas virou um roteador de verdade, rodando inteiro no navegador. É um projeto próprio, em evolução contínua: [está no ar](https://mmbrosium.github.io/onibus-curitiba/), em uso, e o [código é público](https://github.com/mmbrosium/onibus-curitiba) (GPLv3).

![As rotas de um terminal a outro. Selos marcam a mais rápida e a de menos caminhada; cada cartão diz quando sair, onde esperar e quantas passagens](01-rotas.png)

## Resultado

- Rota de A a B em toda a rede da URBS: 310 linhas, 7.248 paradas, 185 terminais e tubos. Calculada no próprio celular, sem servidor.
- O app compara sempre todas as distâncias a pé (de 300 m a 1,5 km) e marca **Mais rápida**, **Menos caminhada** e **Menos baldeações**. A preferência só muda a ordem.
- Os tempos vêm da tabela da própria URBS, não de média genérica: entre os pontos de regulação, o tempo de tabela da hora do dia; no resto, a velocidade medida da mesma categoria de linha.
- Instala como app (PWA) no celular e no PC e funciona sem internet, com os horários guardados.
- Os horários se atualizam sozinhos: duas vezes por semana um robô baixa o feed oficial, regera os dados só se algo mudou, testa o roteador e publica.
- Dezessete versões em seis semanas, cada uma registrada no changelog.

## Como funciona

O dado é o GTFS da URBS, publicado pela comunidade a partir dos dados abertos do C3SL/UFPR. Pesado demais pra um celular ler. O trabalho se divide em dois lados:

- **No computador (ou no GitHub Actions)**, um extrator em Python lê o GTFS e gera arquivos enxutos: a rede (paradas, estações, linhas e percursos com o modelo de tempo), os horários por tipo de dia e o traçado de cada linha, carregado só quando aparece no mapa.
- **No celular**, o app só lê esses arquivos. Nenhum horário está escrito no código: mudou o feed, roda o extrator de novo, e o app passa a mostrar o horário novo.

Essa separação vem da versão 0.4 e é o mesmo princípio dos outros cases: entrada, cálculo e visualização em lugares diferentes. Mudou a regra, muda num lugar só.

**Uma descoberta no dado.** O GTFS da URBS não diz quanto tempo o ônibus leva entre um ponto e outro: cada ponto de regulação vira uma "viagem" própria. Linhas com dois ou mais pontos no mesmo sentido (a 203, por exemplo) entregam então o tempo de tabela entre terminais, hora a hora. Isso virou o modelo de tempo: o trecho com tabela usa a tabela; o resto é estimado pela distância do traçado e marcado com ~.

![O detalhe da rota: o mapa com o traçado real das linhas e o painel que desliza de baixo](02-detalhe.png)

![O passo a passo: ligeirinho até o tubo, caminhada até o outro tubo, expresso até o terminal. "Pega a que vier" lista as outras linhas que fazem o mesmo trecho](03-passo-a-passo.png)

## O roteador

O cálculo é o RAPTOR, o algoritmo de rota por rodadas que os planejadores de transporte usam: cada rodada acrescenta um ônibus (até três), e o app guarda a melhor chegada em cada parada. Roda uma vez pra cada raio de caminhada e junta tudo num custo que pesa caminhada, espera e baldeação. O resultado são poucas opções, diferentes de verdade entre si, cada uma com o motivo de estar ali.

Detalhes que vieram do uso:

- **Pega a que vier**: quando outra linha faz o mesmo trecho em tempo parecido, ela aparece junto, em vez de esperar a linha "certa".
- **Uma passagem ou duas**: a troca dentro de terminal ou tubo é integrada; a troca na rua avisa "nova passagem".
- **A mesma linha partida em dois percursos** (a 250 na Estação Central, por exemplo) é emendada numa viagem só.

Na tela larga, o passo a passo fica à esquerda e o mapa grande à direita.

![No PC: o passo a passo à esquerda e o mapa à direita](04-pc.png)

## Ponto de encontro

A aba Encontro responde a outra pergunta: onde marcar com os amigos pra ninguém atravessar a cidade sozinho. Cada um coloca de onde sai, de duas a seis pessoas. O app roda o roteador a partir de cada pessoa, sem destino, e cruza as chegadas em todas as paradas. O lugar escolhido é o que deixa **a viagem mais longa do grupo a menor possível**; no empate, a menor soma, e estação ganha de ponto de rua. Mostra quatro opções afastadas entre si, com o tempo e as linhas de cada um, um botão pra mandar o resumo pro grupo e "O que tem perto" (cafés, bares e restaurantes do OpenStreetMap).

![Três pessoas, três bairros: os lugares mais justos pra todo mundo](05-encontro.png)

![O ponto escolhido no mapa, com a rota de cada pessoa até lá](06-encontro-detalhe.png)

## Linhas

Busca por número ou nome em todas as linhas, com o traçado no mapa, as saídas do dia de cada terminal e a lista de paradas com horário.

![A 203 (Santa Cândida / Capão Raso): traçado e saídas de hoje](07-linha.png)

## O que falta

- **Caminho a pé rua a rua.** Hoje a caminhada é estimada em linha reta, com um fator de correção.
- **Região metropolitana** (linhas da AMEP, cartão Metrocard), que não têm GTFS aberto. Os pedidos de dados já foram escritos, em tom de parceria, com o texto da Lei de Acesso à Informação como plano B.
- **Histórico de GPS** dos ônibus (dado aberto, diário) pra trocar a estimativa por tempo medido, faixa a faixa de horário.
- **Tempo real**, quando a credencial da URBS chegar.

## Como foi feito

HTML, CSS e JavaScript sem framework, separados em arquivos. Python pro extrator. Leaflet embutido no repositório, sobre o OpenStreetMap. Um teste do roteador em Node roda a cada atualização automática dos dados. Endereços, favoritos e pessoas do Encontro ficam só no navegador de quem usa. Apoio voluntário por PIX (QR e copia-e-cola gerados no aparelho), que só libera enfeites: temas de cor, nunca vantagem de uso.
`;

window.CASE_MD_EN = window.CASE_MD_EN || {};
window.CASE_MD_EN["onibus"] = `
## What it is

A bus route finder for all of Curitiba: you say where you leave from and where you are going, and the app lists the line combinations with departure time, transfers, walking time and estimated arrival. The focus is what generic apps do poorly: **less walking and less waiting at the terminal**. Free, no ads, no sign-up, and it installs on the phone as an app.

It started as "my home–work route", with a single line's timetable in the code. In six weeks it became a real router, running entirely in the browser. It is an own project, in continuous evolution: it is [live](https://mmbrosium.github.io/onibus-curitiba/), in use, and the [code is public](https://github.com/mmbrosium/onibus-curitiba) (GPLv3).

![Routes from one terminal to another. Badges mark the fastest and the least walking; each card says when to leave, where to wait and how many fares](01-rotas.png)

## Result

- A to B routing across the whole URBS network: 310 lines, 7,248 stops, 185 terminals and tube stations. Computed on the phone itself, no server.
- The app always compares every walking distance (300 m to 1.5 km) and marks **Fastest**, **Least walking** and **Fewest transfers**. The preference only changes the order.
- Times come from URBS's own timetable, not a generic average: between timing points, the scheduled time for that hour of the day; elsewhere, the measured speed of the same line category.
- Installs as an app (PWA) on phone and PC and works offline with the stored timetables.
- Timetables update themselves: twice a week a bot downloads the official feed, regenerates the data only if something changed, tests the router and publishes.
- Seventeen versions in six weeks, each recorded in the changelog.

## How it works

The data is URBS's GTFS, published by the community from C3SL/UFPR open data. Too heavy for a phone to read. The work splits in two:

- **On the computer (or in GitHub Actions)**, a Python extractor reads the GTFS and produces lean files: the network (stops, stations, lines and patterns with the time model), timetables per day type and each line's shape, loaded only when it shows on the map.
- **On the phone**, the app only reads those files. No timetable is written in the code: when the feed changes, the extractor runs again and the app shows the new times.

That split dates from version 0.4 and is the same principle as the other cases: input, calculation and display in different places. When the rule changes, it changes in one place.

**A finding in the data.** URBS's GTFS does not say how long a bus takes between stops: each timing point becomes a "trip" of its own. Lines with two or more timing points in the same direction (the 203, for instance) therefore yield the scheduled time between terminals, hour by hour. That became the time model: the stretch with a timetable uses the timetable; the rest is estimated from the shape's distance and marked with ~.

![Route detail: the map with the lines' real shapes and the sheet that slides up from the bottom](02-detalhe.png)

![Step by step: express bus to the tube station, walk to the next tube, trunk line to the terminal. "Take whichever comes" lists other lines that do the same stretch](03-passo-a-passo.png)

## The router

The calculation is RAPTOR, the round-based routing algorithm transit planners use: each round adds one bus (up to three), and the app keeps the best arrival at every stop. It runs once per walking radius and merges everything into a cost that weighs walking, waiting and transfers. The result is a few options, genuinely different from each other, each with the reason it is there.

Details that came from use:

- **Take whichever comes**: when another line does the same stretch in similar time, it shows alongside, instead of waiting for the "right" line.
- **One fare or two**: a transfer inside a terminal or tube station is integrated; a transfer on the street warns "new fare".
- **The same line split into two patterns** (the 250 at Estação Central, for instance) is stitched back into a single ride.

On a wide screen, the step by step sits on the left and the large map on the right.

![On PC: step by step on the left, map on the right](04-pc.png)

## Meeting point

The Meeting tab answers another question: where to meet friends so nobody crosses the city alone. Each person enters where they leave from, two to six people. The app runs the router from each person, with no destination, and crosses the arrivals at every stop. The chosen place is the one that makes **the group's longest trip as short as possible**; on a tie, the smallest sum, and a station beats a street stop. It shows four options spread apart, with each person's time and lines, a button to send the summary to the group and "What's nearby" (cafés, bars and restaurants from OpenStreetMap).

![Three people, three neighborhoods: the fairest places for everyone](05-encontro.png)

![The chosen spot on the map, with each person's route there](06-encontro-detalhe.png)

## Lines

Search by number or name across all lines, with the shape on the map, the day's departures from each terminal and the stop list with times.

![The 203 (Santa Cândida / Capão Raso): shape and today's departures](07-linha.png)

## What is left

- **Street-by-street walking.** Walking is estimated in a straight line today, with a correction factor.
- **Metropolitan region** (AMEP lines, Metrocard), which has no open GTFS. The data requests are written, in a partnership tone, with the Access to Information Act text as plan B.
- **Bus GPS history** (open, daily data) to replace the estimate with measured time, by time band.
- **Real time**, once the URBS credential arrives.

## How it was built

HTML, CSS and JavaScript without a framework, in separate files. Python for the extractor. Leaflet bundled in the repository, over OpenStreetMap. A router test in Node runs on every automatic data update. Addresses, favorites and Meeting people stay only in the user's browser. Voluntary support via PIX (QR and copy-paste code generated on the device), which unlocks only cosmetics: color themes, never a usage advantage.
`;

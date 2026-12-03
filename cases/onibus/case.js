// Texto do case em Markdown. Edite só o que está entre as crases.
window.CASE_MD = window.CASE_MD || {};
window.CASE_MD["onibus"] = `
## O que é

Um app de celular pra uma pergunta só: a que horas sai o próximo ônibus do seu trajeto. Você informa casa e trabalho, e ele monta Ida e Volta com a baldeação no terminal, o aviso de que dá pra ir com uma passagem só, o trecho a pé até o ponto e o mapa das linhas que entram no caminho. Além do trajeto, a busca em todas as 309 linhas da cidade, por número ou nome. Versão atual: 0.13.

É um projeto próprio, em evolução contínua. Nasceu de uma irritação de todo dia: o app oficial responde a tudo, menos à pergunta de quem já sabe o caminho e só quer o horário. [Está no ar](https://mmbrosium.github.io/onibus-curitiba/), em uso, e o [código é público](https://github.com/mmbrosium/onibus-curitiba).

![O mapa do trajeto, com o troncal em vermelho e as alimentadoras em laranja. O trecho que você usa é linha cheia; o resto do percurso, pontilhado](01-mapa.png)

## Resultado

- Horários reais da cidade num app que abre em dois segundos no celular, sem instalar nada.
- O feed oficial tem 78 MB. O que o app carrega são três JSONs que somam 55 KB.
- Ida e Volta calculadas a partir da hora que você sai: estimativa de chegada no tubo, no terminal e em casa.
- Evoluiu rápido: treze versões em quatro semanas, do protótipo com o horário fixo no código até o layout de mapa em tela cheia — cada passo registrado no changelog.

## Como funciona

O dado é o GTFS da URBS, mantido pela comunidade a partir dos dados abertos do C3SL/UFPR. Pesado demais pra um celular ler. Então o trabalho se divide em dois lados:

- **No computador**, três extratores em Python leem o GTFS e produzem os arquivos pequenos: a lista das 309 linhas, os horários do trajeto e o traçado das rotas no mapa.
- **No celular**, o app só lê esses arquivos. Nenhum horário está escrito no código: atualizou o feed, rodam os extratores de novo, e o app passa a mostrar o horário novo.

Essa separação foi a "virada da fiação" da versão 0.4, e é o mesmo princípio dos outros cases: entrada, cálculo e visualização em lugares diferentes. Mudou a regra, muda num lugar só.

![A Volta: sai do trabalho às 00:20, a pé até o tubo, troncal até o terminal, baldeia com uma passagem, alimentadora pra casa](02-volta.png)

![A Ida, com as três alimentadoras que servem e a troncal sentido centro](03-ida.png)

## A tela

Desde a 0.12 o app é uma tela só, no desenho de app de mapa: o mapa ocupa tudo, o trajeto passo a passo é um painel que desliza de baixo, e no topo fica a pílula Casa ⇄ Trabalho. Nada aparece antes de os dois endereços estarem preenchidos; a busca é restrita a Curitiba e prefere o resultado com número da casa. O endereço fica só no navegador de quem usa.

Sobre o mapa, três coisas que o celular precisa: o trecho a pé da sua posição até o ponto de embarque, em azul pontilhado, com o tempo estimado a 5 km/h; setas de sentido sobre o trecho usado, que invertem quando você troca de Ida pra Volta; e um botão de legenda no canto, em vez de legenda fixa roubando tela.

## O mapa

Leaflet embutido no repositório, sem depender de CDN, sobre o OpenStreetMap. Cada linha é desenhada em duas partes: o trecho que você usa em linha cheia e o resto do percurso em pontilhado. Os traçados vêm dos shapes do GTFS, casados a cada linha por proximidade, então a linha segue a rua em vez de cortar quarteirão. Contorno branco em cada traçado, técnica de mapa de metrô, pra separar uma linha da outra. Tocar na linha abre uma gaveta com número, nome, tipo e sentido.

![Todas as linhas, 309, em ordem alfabética](04-linhas.png)

![Busca por número: 203, Santa Cândida / Capão Raso](05-busca.png)

## O que faltou

- **Roteador.** Casa e trabalho marcam o pino e definem o trecho a pé, mas as linhas ainda são as do trajeto fixo. O próximo passo é calcular quais linhas e pontos a partir dos dois endereços.
- **Horários da Ida direto da URBS.** O extrator da tabela já existe (lê a "fita" do site da URBS); falta a chave de acesso pra ligar.
- **Consolidado**: ida e volta num resumo só.
- **Tempo real**, com o GPS dos ônibus, e as linhas metropolitanas. Dependem de dado que ainda não existe aberto.

## Como foi feito

HTML, CSS e JavaScript sem framework, separados em arquivos. Python pros extratores. Serve pelo GitHub Pages porque o navegador bloqueia a leitura dos JSONs quando o arquivo é aberto solto. Localização do usuário pelo GPS do navegador, com permissão. Endereços de casa e trabalho ficam só no navegador de quem usa.
`;

window.CASE_MD_EN = window.CASE_MD_EN || {};
window.CASE_MD_EN["onibus"] = `
## What it is

A phone app for a single question: what time is the next bus on your route. You enter home and work, and it builds the outbound and return trips with the transfer at the terminal, the notice that a single fare covers it, the walk to the stop and a map of the lines on the way. Beyond the route, a search across all 309 lines in the city, by number or name. Current version: 0.13.

It is an own project, in continuous evolution. It came from a daily annoyance: the official app answers everything except the question of someone who already knows the way and only wants the time. It is [live](https://mmbrosium.github.io/onibus-curitiba/), in use, and the [code is public](https://github.com/mmbrosium/onibus-curitiba).

![The route map, trunk line in red and feeders in orange. The stretch you use is solid; the rest of the route, dotted](01-mapa.png)

## Result

- The city's real timetables in an app that opens in two seconds on a phone, nothing to install.
- The official feed is 78 MB. What the app loads is three JSONs adding up to 55 KB.
- Outbound and return computed from the time you leave: estimated arrival at the tube stop, the terminal and home.
- It evolved fast: thirteen versions in four weeks, from the prototype with hardcoded timetables to the full-screen map layout — each step recorded in the changelog.

## How it works

The data is URBS's GTFS, maintained by the community from C3SL/UFPR open data. Too heavy for a phone to read. So the work splits in two:

- **On the computer**, three Python extractors read the GTFS and produce the small files: the list of 309 lines, the route timetables and the shapes for the map.
- **On the phone**, the app only reads those files. No timetable is written in the code: when the feed updates, the extractors run again and the app shows the new times.

That split was the "rewiring" of version 0.4, and it is the same principle as the other cases: input, calculation and display in different places. When the rule changes, it changes in one place.

![Return: leaving work at 00:20, walk to the tube stop, trunk line to the terminal, single-fare transfer, feeder home](02-volta.png)

![Outbound, with the three feeders that serve and the trunk line towards downtown](03-ida.png)

## The screen

Since 0.12 the app is a single screen, laid out like a maps app: the map fills everything, the step-by-step route is a sheet that slides up from the bottom, and the Home ⇄ Work pill sits on top. Nothing shows until both addresses are filled in; the search is restricted to Curitiba and prefers the result with a house number. The address stays only in the user's browser.

On the map, three things a phone needs: the walking stretch from your position to the boarding stop, dotted blue, with an estimate at 5 km/h; direction arrows over the stretch you use, which flip when you switch from outbound to return; and a legend button in the corner instead of a fixed legend eating the screen.

## The map

Leaflet bundled in the repository, no CDN, over OpenStreetMap. Each line is drawn in two parts: the stretch you use solid and the rest of the route dotted. Shapes come from the GTFS, matched to each line by proximity, so the line follows the street instead of cutting through blocks. A white outline on each line, the subway-map technique, keeps one line apart from the next. Tapping a line opens a drawer with number, name, type and direction.

![All 309 lines, alphabetical](04-linhas.png)

![Search by number: 203, Santa Cândida / Capão Raso](05-busca.png)

## What was left

- **Router.** Home and work place the pin and define the walk, but the lines are still the fixed route's. The next step is computing which lines and stops from the two addresses.
- **Outbound timetables straight from URBS.** The table parser already exists (it reads the "tape" from the URBS site); the access key is missing to switch it on.
- **Consolidated view**: outbound and return in a single summary.
- **Real time**, with the buses' GPS, and metropolitan lines. Both depend on data that is not open yet.

## How it was built

HTML, CSS and JavaScript without a framework, in separate files. Python for the extractors. Served by GitHub Pages because the browser blocks reading the JSONs when the file is opened directly. User location through the browser's GPS, with permission. Home and work addresses stay only in the user's browser.
`;

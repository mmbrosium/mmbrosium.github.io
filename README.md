# Portfólio de cases

**Site no ar:** [mmbrosium.github.io](https://mmbrosium.github.io/)

Atalhos: [Sobre](https://mmbrosium.github.io/sobre.html) · [Changelog](https://mmbrosium.github.io/changelog.html) · [SisGeral](https://mmbrosium.github.io/case.html?c=sisgeral) · [Apresentação do SisGeral](https://mmbrosium.github.io/apresentacao-sisgeral/)

Site estático em HTML, CSS e JavaScript. Sem framework, sem build. Abre em qualquer navegador.

## Como publicar no GitHub Pages (uma vez)

1. No GitHub, crie um repositório **público** chamado exatamente `mmbrosium.github.io`.
2. Clique em **Add file → Upload files**, arraste todos os arquivos e pastas deste pacote (`index.html`, `case.html`, `style.css`, `app.js`, `cases.js`, `README.md`, pastas `assets/`, `cases/` e `dashboards/`) e clique em **Commit changes**.
3. Em **Settings → Pages**, confira que está em **Deploy from a branch**, branch `main`, pasta `/ (root)`. Para repositório com esse nome o GitHub já deixa assim sozinho; não precisa salvar nada.
4. Em um ou dois minutos o site está em [mmbrosium.github.io](https://mmbrosium.github.io/).

Link de um case: [mmbrosium.github.io/case.html?c=psat](https://mmbrosium.github.io/case.html?c=psat).
Link direto para uma seção: [mmbrosium.github.io/case.html?c=psat#dashboard](https://mmbrosium.github.io/case.html?c=psat#dashboard).

## Como adicionar um case (sem mexer em código)

1. Crie uma pasta em `cases/` com um nome curto, só letras minúsculas: `cases/novo-case/`.
2. Dentro dela, crie `case.js` com o texto. Copie o de outro case e troque o nome entre aspas e o texto entre as crases. Modelo:

   ```js
   window.CASE_MD = window.CASE_MD || {};
   window.CASE_MD["novo-case"] = `
   ## Problema
   Texto.

   ## Ação
   - item
   - item

   ![Legenda da imagem](tela-1.png)

   ## Resultado
   - item
   `;
   ```

   As duas primeiras linhas e a última são fixas. Entre as crases é Markdown normal. Só não use o caractere crase (`) dentro do texto.

   `##` vira título de seção. `-` vira item de lista. `**texto**` fica em negrito.
   `![Legenda](arquivo.png)` mostra a imagem que está na mesma pasta, com a legenda embaixo.

3. Suba as imagens na mesma pasta (**Add file → Upload files** dentro da pasta).
4. Abra `cases.js`, clique no lápis (editar) e acrescente um bloco dentro de `"cases": [ ... ]`:

   ```json
   {
     "id": "novo-case",
     "titulo": "Título completo do case",
     "curto": "Nome curto no card",
     "categorias": ["planilhas"],
     "empresa": "Empresa · Projeto",
     "ferramentas": "Google Sheets, ...",
     "resumo": "Uma frase sobre o problema e o resultado.",
     "destaque": "O número-chave, ex.: De 2 h para 15 min",
     "capa": "tela-1.png"
   }
   ```

   `card` / `card_en` é o nome que aparece no card da página inicial, dizendo o que o case é (ex.: "Atendimento guiado por e-mail"). Opcional; se existir, o `nome` (o nome-código) aparece pequeno embaixo. O `destaque` também aparece no card, sem precisar abrir: use o número de antes e depois.

   `tldr` / `tldr_en` é o resumo de três linhas no topo do case, nesta ordem: `["problema", "o que fiz", "resultado"]`.

   `nome` / `nome_en` é o nome do projeto (aparece como título do card e da página; o `titulo` vira subtítulo). Opcional.

   `capa` é a imagem que aparece no card da página inicial (um arquivo da pasta do case). Deixe `""` para card sem imagem. Se o case está em duas colunas e quer capas diferentes, acrescente `"capa_dashboards": "outra-tela.png"`.

   - `id` tem que ser igual ao nome da pasta.
   - `categorias` aceita mais de uma: `["planilhas", "dashboards"]`. O case aparece nas duas colunas.
   - Um case em duas categorias tem um card em cada coluna. O card da categoria secundária abre **só aquela parte**:
     - `"ancora_dashboards": "dashboard"` → abre a seção "## Dashboard" do case sozinha (`case.html?c=id&sec=dashboard`), com link pro case completo. O nome da seção vai em minúsculas, sem acento, com hífens.
     - `"link_dashboards": "dashboards/esteira.html"` → abre direto um arquivo (um dashboard vivo, por exemplo). Dashboards ficam na pasta `dashboards/`.
   - Na página do case, a barra fixa mostra só as categorias do case, mais os botões ⌂ (início) e ← (voltar aos cases).
   - Separe os blocos com vírgula. O último não leva vírgula.

5. Commit. O site atualiza sozinho em um ou dois minutos.

## Dois idiomas (PT-BR / EN-US)

O botão com a bandeira na barra troca o idioma e o navegador lembra a escolha. Os textos em inglês ficam no mesmo arquivo dos textos em português:

- `cases.js`: campos com sufixo `_en` (`titulo_en`, `curto_en`, `resumo_en`, `destaque_en`, `ferramentas_en`; nas categorias, `titulo_en` e `sub_en`; no autor, `cargo_en` e `descricao_en`).
- `cases/<id>/case.js`: um segundo bloco `window.CASE_MD_EN["id"] = \`...\`` depois do bloco em português. Mesmas imagens, legendas traduzidas.
- `sobre.js`: `window.SOBRE_MD_EN`.

Se faltar a tradução de alguma coisa, o site mostra o português no lugar. Os dashboards e as planilhas ficam em português.

## Testar no computador antes de publicar

Use sempre o pacote completo (`portfolio.zip`), nunca só uma pasta de atualização: as páginas dependem de `assets/` e das pastas de todos os cases. Duplo clique no `index.html`. Tudo funciona local, inclusive as páginas dos cases e as imagens. A única coisa que depende de internet é a fonte (Cinzel); sem ela o site usa a fonte do sistema.

## Som de interface

O botão ♪ na barra liga um som curto ao passar o mouse e ao clicar. Vem desligado e o navegador lembra a escolha. É gerado pelo próprio navegador (Web Audio), sem arquivo de áudio. Para remover de vez, apague o bloco "Som de interface" no `app.js` e o botão `#snd` nos dois HTML.

## Página "Sobre"

O texto está em `sobre.js`, em Markdown, igual aos cases. Cada `##` vira uma seção e um item da barra fixa. Para a barra usar um rótulo mais curto que o título, escreva entre chaves: `## Como cheguei aqui {Trajetória}`. Para tirar o "Sobre" do site, acrescente `"sobre": false` no bloco `"autor"` do `cases.js`.

## Como trocar uma imagem

Suba o arquivo novo **com o mesmo nome** na mesma pasta. O GitHub substitui.

## Como mudar o texto do cabeçalho ou os links

Está tudo em `cases.js`, no bloco `"autor"`.

## Como mudar as categorias ou as cores

Uma categoria com `"home": false` não vira coluna nem item da barra na página inicial (é o caso de Dashboards: os cases com dashboard ficam na coluna de Planilhas, com o selo "+ dashboard vivo"). `titulo_home` e `sub_home` trocam o título e o subtítulo da coluna só na página inicial.

Categorias: bloco `"categorias"` do `cases.js`. Cores: as três variáveis `--planilhas`, `--dashboards` e `--sistemas` no topo do `style.css`. Se criar uma categoria nova, crie a variável com o mesmo nome.

## Estrutura

```
index.html      página inicial (três colunas)
case.html       página de um case (lê ?c=id)
sobre.html      página "Sobre" (texto em sobre.js)
style.css       visual
app.js          lê cases.js e os case.js de cada case e monta as páginas
cases.js      lista de cases e dados do cabeçalho
assets/         ornamentos, colchetes e a biblioteca marked (Markdown → HTML)
cases/<id>/     case.js (texto em Markdown) + imagens de cada case
dashboards/     dashboards em HTML, arquivo único cada (abrem sem internet)
```

## Links dentro do texto de um case

Imagens são relativas à pasta do case (`![legenda](tela.png)`). Links comuns são relativos à raiz do site: `[Abrir o dashboard](dashboards/esteira.html)`.

## Changelog

A engrenagem (⚙) na barra abre `changelog.html`. A lista fica em `changelog.js`: um bloco por versão, com `versao`, `data` (AAAA-MM-DD), `itens` (PT) e `itens_en` (EN). O primeiro da lista ganha a etiqueta "atual". Cor da página: ciano (`--log` no `style.css`).

## Dashboards

Os três dashboards (`dashboards/psat.html`, `esteira.html`, `abs.html`) são arquivos únicos: HTML, CSS, JavaScript, Chart.js e os dados fictícios embutidos. Todos têm a faixa do portfólio no topo (nome, categorias, idioma, changelog), seguem o idioma escolhido no site (`localStorage.lang`) e os filtros valem pra todas as seções. Pra mexer, edite direto o arquivo; o script do painel fica no final.

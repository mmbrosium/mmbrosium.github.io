# CLAUDE.md — contexto do portfólio (leia primeiro)

Este arquivo existe pra que **qualquer sessão** (do Claude ou de outra pessoa) pegue o
portfólio do ponto onde parou.

> **Leia também [`PORTFOLIO_NOTAS.md`](PORTFOLIO_NOTAS.md)**: decisões combinadas com o
> dono, "onde paramos" e a fila de pedidos. **Atualize esse arquivo ao fim de cada bloco de
> trabalho** (é o que mantém o contexto quando a conversa é compactada ou trocada de chat).

## O que é
Portfólio de cases do Paulo Guilherme (mmbrosium.github.io), publicado pelo GitHub Pages a
partir da `main`. Site estático: HTML, CSS e JavaScript sem framework e sem build. O README
explica como adicionar um case e o formato de cada campo.

Público: recrutadores e gestores de três perfis de vaga, nesta ordem de força hoje:
1. Analista de processos e melhoria contínua (onde o portfólio é mais forte).
2. Analista de dados.
3. Desenvolvedor (Sistemas).

## Estrutura
- `index.html` + `app.js`: home com três colunas (Planilhas, Dashboards, Sistemas). Case com
  duas categorias aparece nas duas colunas de propósito (ver decisões nas notas).
- `case.html?c=<id>`: página de um case. `cases/<id>/case.js` tem o texto em Markdown (PT e EN)
  e as imagens; `pontos.js` (opcional) tem os pontos explicados sobre as telas.
- `cases.js`: lista de cases, categorias e dados do autor. Campos que importam:
  `card` (nome descritivo no card), `nome` (nome-código), `destaque` (o número de antes e
  depois, aparece no card), `tldr` (resumo de três linhas: problema, o que fiz, resultado),
  `link_dashboards`, `demo`, `repo`, `apresentacao` (botão extra com rótulo próprio).
- `dashboards/`: dashboards vivos, arquivo único cada, com dados fictícios.
- `sobre.js`: página Sobre em Markdown. `changelog.js`: histórico de versões.

## Convenções
- Textos e commits em **português**. Todo texto novo tem versão em inglês (`_en`).
- Versão nova = entrada no topo de `changelog.js` (versão, data, itens PT e EN).
- **Nunca inventar número.** Resultado só com o que o dono mediu ou está no case.
- Dados de empresa sempre fictícios nas telas (campo `ficticio: true` mostra o aviso).
- Testar local: `python3 -m http.server` na raiz e abrir no navegador (PC ~1080/1300 px e
  celular 390 px). Conferir em PT e EN.
- Trabalho do Claude vai num branch `claude/...` e entra na `main` por PR que o dono aprova.

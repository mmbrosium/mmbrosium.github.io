# Portfólio — anotações para continuar o trabalho

Ponto de partida pra uma sessão nova (ou depois de a conversa ser compactada).

## Regras deste arquivo (para o Claude)
1. Leia este arquivo e o `CLAUDE.md` antes de qualquer coisa numa sessão nova.
2. Atualize ao fim de cada bloco de trabalho: "Onde paramos", "Fila" e, se for o caso,
   "Combinado com o dono". Faça commit junto com o trabalho.
3. Datas no formato DD/MM/AAAA.
4. **Este arquivo é público** (fica no GitHub). Sem telefone, endereço, CPF, senha ou
   credencial. Nada de opinião sobre empresas ou pessoas citadas nos cases.

## Quem é o dono
Paulo Guilherme. Analista de processos e melhoria contínua, também se apresenta como
desenvolvedor de sistemas. Constrói as ferramentas em par com IA (Claude): ele define o
problema, as regras e o visual, testa no uso real e revisa; a IA escreve boa parte do código.
Fala português, conversa por texto longo/voz, gosta de opinião franca e aprova olhando o
resultado no navegador.

## Combinado com o dono (não mudar sem perguntar)
- **Três colunas na home: Planilhas, Dashboards e Sistemas.** Em 21/12 testamos juntar
  Planilhas e Dashboards numa coluna só (pra não repetir card) e ele preferiu voltar: a
  coluna Dashboards abre o dashboard direto, e isso é a intenção. A repetição é aceita.
- **Card mostra o que o case é** (`card`) e **o resultado** (`destaque`) sem precisar abrir.
  O nome-código (Sextante, Pulso...) fica pequeno embaixo.
- **Resumo de três linhas** (`tldr`) no topo de todo case.
- Visual atual (fonte Cinzel, ornamentos, tema escuro) fica. Ele gosta e é a identidade.
- O case do DSPD diz abertamente que o código é escrito em par com IA.
- Echo Prism (ideia de jogo, repo vazio): **fora do portfólio** até ele decidir mostrar.

## Repositórios ligados ao portfólio
| Case | Repositório | Observação |
|---|---|---|
| Ônibus Curitiba | `mmbrosium/onibus-curitiba` | Tem CLAUDE.md e ONIBUS_NOTAS.md próprios. Case atualizado pra v0.17 em 11/12. |
| DSPD | `mmbrosium/dspd` (antigo `seshpd`) | O jogo está no branch `app`; `main` é o editor de save antigo; APK e pacote de PC no `gh-pages` em `/app/`. Imagens do case vieram de `docs/previews` no branch `claude/update-spd-4.0.3`. |
| GatoLand | `mmbrosium/gatoland` | |
| SisGeral | `mmbrosium/sisgeral` + `mmbrosium/apresentacao-sisgeral` | |

## Onde paramos (21/12/2026)
- **PR #3** aprovado e no ar em 21/12 (v1.19 e v1.20). **PR #4** aberto com o que veio depois: volta às três colunas, foto sem cobrir os atalhos e estas notas.
  - v1.19: case do Ônibus refeito pra v0.17 (7 telas novas, capa nova); case novo do DSPD.
  - v1.20: card com nome descritivo e resultado à vista; resumo de três linhas nos 13 cases;
    celular (foto menor ao lado do nome, menu compacto que rola pro lado, som escondido).
- Avaliação franca feita em 21/12 (resumo): forte pra melhoria contínua; pra dados falta
  SQL/Power BI/Python à mostra; pra dev o risco é a entrevista técnica (saber explicar o
  código). Guia de estudo do código do Ônibus entregue ao dono (fora do repositório).

## Fila (ordem de prioridade)
1. Dono revisar os 13 resumos (`tldr`) e corrigir o que não soar como ele.
2. Dono testar os links de download do DSPD depois da troca de nome do repositório.
3. Case de SQL + Power BI com dataset público, **se** analista de dados virar alvo.
4. Destacar o extrator Python do Ônibus como pipeline de dados (pra vaga de dados).
5. Se dev virar alvo sério: um projeto com React/TypeScript e backend.
6. Fixar no perfil do GitHub os 4 melhores repositórios, com README bom.

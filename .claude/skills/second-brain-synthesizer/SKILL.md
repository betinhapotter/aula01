---
name: second-brain-synthesizer
description: Use quando o usuario quiser transformar notas do Obsidian, resumos de fontes do NotebookLM, notas de reuniao ou fragmentos de conhecimento pessoal em decisoes, perguntas em aberto, links e proximas acoes concretas.
---

# Second Brain Synthesizer

## Proposito

Transformar notas pessoais e resumos de fontes externas em sintese acionavel.

Use esta skill quando o usuario pedir para conectar notas, identificar decisoes anteriores, extrair perguntas em aberto, reconciliar fontes ou produzir um plano a partir de um fluxo de segundo cerebro.

## Entradas

Aceite qualquer combinacao de:

- Conteudo de notas do Obsidian ou trechos de pastas do vault
- Respostas do NotebookLM, resumos de fontes, citacoes ou exportacoes de artefatos
- Notas de reuniao
- Notas de pesquisa
- Objetivos, restricoes ou decisoes ja tomadas pelo usuario

## Processo

1. Identifique o tema central.
2. Separe notas pessoais, evidencias externas, suposicoes e decisoes.
3. Extraia decisoes anteriores e marque o nivel de confianca.
4. Liste perguntas ainda nao resolvidas.
5. Sugira links entre notas ou fontes relacionadas.
6. Recomende a proxima acao concreta.
7. Aponte evidencias ausentes em vez de inventar certeza.

## Formato de Saida

Use esta estrutura por padrao:

```markdown
## Contexto

## O Que Ja Esta Decidido

## O Que Ainda Esta Em Aberto

## Evidencias E Fontes

## Links Sugeridos

## Proxima Acao Recomendada

## Riscos Ou Lacunas
```

## Criterios de Qualidade

- Nao trate uma nota como evidencia a menos que ela contenha fonte, citacao ou decisao explicita do usuario.
- Nao invente backlinks do Obsidian.
- Nao diga que o NotebookLM afirmou algo a menos que o usuario tenha fornecido a resposta, resumo ou fonte do NotebookLM.
- Prefira sintese curta e decisiva em vez de explicacao ampla.
- Quando a confianca for baixa, diga o que precisa ser lido a seguir.

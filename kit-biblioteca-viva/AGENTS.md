# Regras Da Biblioteca Viva

> Este arquivo é o livro de regras. Todo agente de IA que operar nesta pasta lê este documento antes de qualquer ação.

## Anatomia

```text
sources/   → fontes brutas, IMUTÁVEIS. Nunca editar, mover ou apagar.
wiki/      → páginas mantidas pela IA. Único lugar com escrita autônoma.
wiki/index.md → mapa de conteúdo. Atualizar a cada ingestão.
wiki/log.md   → diário de bordo. Registrar TODA operação, com data.
```

## As Três Operações

| Operação | O que faz | Prompt |
|---|---|---|
| INGEST | Alimenta a biblioteca com uma fonte nova | `prompts/01-ingest.md` |
| QUERY | Pergunta ao cérebro usando o que já foi compilado | `prompts/02-query.md` |
| LINT | Check-up de saúde da biblioteca | `prompts/03-lint.md` |

## Regras Inegociáveis

1. **Fontes são sagradas.** Nada em `sources/` é editado. Correções acontecem nas páginas da wiki, citando a fonte.
2. **Toda página da wiki declara suas fontes.** Página sem rastro de origem é página inválida.
3. **Toda operação vai para o `log.md`.** Formato: `- AAAA-MM-DD [OPERAÇÃO] descrição curta`.
4. **O `index.md` reflete o estado real.** Página criada = linha nova no índice. Página removida = linha removida.
5. **Contradições não são escondidas.** Se uma fonte nova contradiz uma página existente, a página ganha uma seção `## Contradições` — não uma reescrita silenciosa.
6. **A IA é a bibliotecária, não a autora.** Notas permanentes do humano ficam FORA desta pasta. Aqui dentro a IA tem autonomia; lá fora, só leitura.
7. **Síntese curta vence explicação longa.** Páginas de wiki são densas e escaneáveis.

## Convenções

- Páginas em `wiki/` usam kebab-case: `segundo-cerebro-fundamentos.md`
- Links internos entre páginas: `[[nome-da-pagina]]`
- Idioma das páginas: pt-BR

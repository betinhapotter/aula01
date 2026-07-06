# AKMÉ — Framework de Prompting para Claude Fable 5

```yaml
id: FW-FORJA+BISTURI-20260703-001
versao: 1.0
data: 2026-07-03
arquiteta: ATHENA
arquetipos: Forja da Criação (loop do artefato) + Bisturi Diagnóstico (sintoma → patch)
dna: "Extrair o ápice do modelo com o mínimo de instrução — instrua no desvio, nunca no default."
```

> **ακμή (akmé):** o ponto mais alto — e também o fio da lâmina. O framework vive nessa dupla acepção: você chega ao topo da capacidade do Fable 5 *afiando* o prompt, não empilhando instruções.

---

## 1. Nome e Objetivo

🎯 **AKMÉ** — Método para **criar, elevar e tratar** prompts, system prompts e harnesses para Claude Fable 5, extraindo a capacidade máxima do modelo com o menor orçamento de instrução possível, em ciclos verificáveis por evidência.

**A física central do problema (leia duas vezes):**
Fable 5 inverte o paradigma de prompting. Nos modelos anteriores, o prompt era uma *especificação* — você enumerava comportamentos porque o default era fraco. No Fable 5, os defaults são excelentes e o instruction-following é forte o bastante para uma frase curta valer por dez enumerações. Pior: **instruções prescritivas demais degradam ativamente a qualidade** (documentado na migração de skills legadas). Logo:

⚡ **LEI DO DELTA (lei fundamental do AKMÉ):** *Instrução é patch sobre um desvio observado ou previsto — nunca especificação de comportamento. Nenhuma instrução sem delta; nenhum delta ignorado sem decisão.*

Um prompt AKMÉ tem exatamente três camadas:

```
PROMPT = INTENÇÃO (porquê + pedido + sucesso)
       + PATCHES (só onde o default desvia do que você precisa)
       + HARNESS (effort, ferramentas, verificação — quando agêntico)
```

---

## 2. Escopo

| Dentro | Fora |
|:---|:---|
| Prompts de chat, system prompts, skills e harnesses agênticos para **Fable 5 / Mythos 5** | Prompting para modelos menores (→ compile via **HERMES**) |
| Criação do zero, migração de prompts legados (Opus 4.8 e anteriores), debug de comportamento | Fine-tuning, RLHF, mudanças de modelo |
| Configuração de scaffolding: effort, subagentes, memória, `send_to_user`, verificação | Benchmark comparativo entre modelos (→ **PEIRA**) |
| Domínios de trabalho legítimos | Tentar contornar valores ou refusals do modelo — patches moldam **processo e estilo**, jamais atacam salvaguardas. Cyber ofensivo e bio/life sciences são refusados pelo modelo por classificador: não se "prompta" para dentro deles; para trabalho benigno adjacente, configure fallback (Risco R7) |

---

## 3. Quando Usar e Pré-requisitos

🔧 **Use quando:** (a) vai escrever um prompt/system prompt novo para Fable 5; (b) vai migrar um prompt que funcionava no Opus 4.8; (c) o modelo está desviando (verboso, parando cedo, refatorando sem pedir, fabricando status); (d) vai montar um agente de longa duração.

**Pré-requisitos:**
1. **Uma tarefa-teto real** — a tarefa mais difícil e representativa que você tem. Tarefa fácil mente sobre o modelo e sobre o prompt (Fable 5 testado só em trabalho simples parece "igual ao anterior").
2. Acesso ao contexto de execução (API/Claude Code para effort e harness; chat para prompts diretos).
3. Um lugar para o **Ledger de Deltas** (arquivo .md basta).

---

## 4. Arquitetura: Roteador + 4 Fases

### 🔀 Roteador de Entrada

| Situação | Modo | Entra em |
|:---|:---|:---|
| Prompt novo, do zero | **CRIAR** | F1 |
| Prompt legado a otimizar/migrar | **ELEVAR** | F1, com **Protocolo de Decapagem** (§10) |
| Comportamento desviando agora | **TRATAR** | Direto na Farmácia (§7.3) + triagem D3, depois F4 |

Os três modos convergem no mesmo loop: `ANCORAR → CALIBRAR → APARELHAR → PROVAR ↺ CALIBRAR`.

---

### F1 — ANCORAR *(intenção e fronteiras)*

🎯 Fixar o porquê antes do quê. Fable 5 performa melhor quando entende a **intenção** por trás do pedido — contexto permite que ele conecte a tarefa à informação relevante em vez de inferir sozinho.

**Passos:**
1. **Escrever o Bloco de Intenção** (template §7.1): tarefa maior, para quem, o que o output habilita, pedido, critério de sucesso verificável.
2. **Traçar fronteiras**: o que NÃO fazer. Se o deliverable é análise, diga que é análise — Fable 5 pode agir sem pedido (drafts de email, branches defensivos) se a fronteira não existir.
3. **Escolher o teto**: selecione a tarefa-teto. Se você pegaria algo mais fácil "só para testar", suba a régua.
4. **Declarar o modo de operação** (D2): interativo (você presente) ou autônomo (ninguém olhando) — isso muda o conjunto de patches.

**Portão F1:** ☐ Intenção cabe em 5 linhas ☐ Sucesso é verificável (sim/não) ☐ Fronteiras escritas ☐ Tarefa-teto escolhida.

---

### F2 — CALIBRAR *(deltas e patches)*

🎯 Instalar **apenas** os patches cujo desvio é previsto para ESTA tarefa — e nada além.

**Passos:**
1. **Consultar o Mapa de Baseline** (§7.2): tudo que está no mapa é capacidade nativa — **proibido escrever instrução preventiva sobre isso**.
2. **Prever desvios**: com o modo (D2) e a natureza da tarefa, marque na Farmácia (§7.3) os 2–3 sintomas mais prováveis. *Dose mínima: máx. 3 patches na v0.* Os demais entram só quando o sintoma aparecer no PROVAR.
3. **Redigir curto**: uma frase de intenção comportamental substitui a enumeração de casos. Se um patch da Farmácia parece longo demais para seu contexto, corte para o núcleo — nunca expanda.
4. **Registrar no Ledger** (§7.5): cada patch instalado ganha uma linha com o delta que o justifica.

**Portão F2:** ☐ Toda instrução aponta para um delta nomeado ☐ ≤3 patches ☐ Nada do Baseline foi instruído ☐ Ledger atualizado.

---

### F3 — APARELHAR *(harness e effort)* — *pule no Modo Relâmpago (§10)*

🎯 Configurar o entorno que permite ao modelo sustentar trabalho longo sem quebrar seu sistema.

**Passos:**
1. **Effort** (D1): defina o dial. Default `high`; `xhigh` só para o teto de sensibilidade; `medium/low` para rotina — os níveis baixos do Fable 5 ainda superam o `xhigh` de modelos anteriores.
2. **Tempo**: turnos podem durar muitos minutos e runs autônomos, horas. Ajuste timeouts, streaming e indicadores de progresso ANTES de migrar. Prefira checagem assíncrona (jobs agendados) a bloquear esperando.
3. **Subagentes** (D5): delegue subtarefas independentes em paralelo; prefira comunicação assíncrona; subagentes de vida longa economizam via cache. **Verificação = subagente de contexto fresco em cadência definida** (autocrítica é inferior).
4. **Memória**: dê um lugar para lições (arquivo .md serve) + instrução de higiene. Faça bootstrap: peça ao modelo para refletir sobre sessões passadas e destilar temas.
5. **`send_to_user`**: se o UX depende de conteúdo verbatim no meio do run, defina a tool E a elicitação no system prompt (sem instrução, o modelo raramente chama).
6. **Higiene de contexto**: não exponha contador de tokens restantes; se inevitável, instale o Patch de Contexto Amplo.
7. **Fallback**: configure roteamento para Opus 4.8 em `stop_reason: "refusal"`. Nunca instrua o modelo a ecoar/transcrever o raciocínio na resposta (dispara `reasoning_extraction`) — leia os thinking blocks do adaptive thinking.

**Portão F3:** ☐ Checklist §7.4 completo para o modo escolhido.

---

### F4 — PROVAR *(evidência e poda)*

🎯 Colidir o prompt com a realidade e depurar por subtração.

**Passos:**
1. **Executar na tarefa-teto.** Não em toy problems.
2. **Auditar por evidência**: cada claim de progresso do modelo deve apontar para um resultado de tool desta sessão. Claim sem evidência = desvio (Patch de Evidência).
3. **Triagem D3 por desvio observado**:
   - **ACEITAR** — o "desvio" na verdade é aceitável ou superior ao que você imaginou → nada a fazer;
   - **PATCH** — sintoma real → busque na Farmácia, instale a dose mínima;
   - **PODAR** — o desvio é *causado por uma instrução sua* (excesso de prescrição) → remova-a. Na dúvida entre podar e manter: **pode**. Reintroduza apenas com sintoma.
4. **Passe de subtração** (obrigatório a cada versão): tente remover uma instrução. Se nada degrada, ela era Patch Fantasma — fica fora.
5. **Atualizar Ledger e versionar.** Repita `CALIBRAR ↔ PROVAR` até os critérios de saída (§8).

**Portão F4:** ☐ Rodou tarefa-teto ☐ Todo desvio triado ☐ Passe de subtração feito ☐ Ledger fecha com o prompt (toda instrução tem delta; todo delta tem status).

---

## 5. Decisões-Chave

| # | Decisão | Critérios | Trade-off |
|:--|:---|:---|:---|
| **D1** | **Effort** | `high` = default. `xhigh` = só workloads sensíveis a capacidade. `medium/low` = rotina, interatividade. **Sinal de descida:** completou mas demorou além do necessário. **Sinal de subida:** falha de rigor/verificação | ⚠️ Inteligência × latência × custo. Effort alto em rotina = deliberação além do necessário + tidying não pedido (→ Patch de Escopo Mínimo) |
| **D2** | **Interativo × Autônomo** | Alguém responde perguntas em tempo real? Sim → Patch de Checkpoint (pausa só em portões genuínos). Não → Patch de Autonomia (proibido terminar turno em promessa/pergunta) | ⚠️ Controle humano × fluxo contínuo. Errar o modo gera ou check-ins irritantes ou paradas mudas |
| **D3** | **Aceitar × Patch × Podar** (por desvio) | O desvio prejudica o resultado? Não → aceitar. Sim, e é default do modelo → patch. Sim, e é causado por instrução sua → podar | ⚠️ Coração do loop. Patchar o que devia podar = Catedral. Podar o que devia patchar = recorrência |
| **D4** | **Manter × Remover** (instrução legada, no ELEVAR) | Ela codifica **fatos de domínio/intenção** (fica) ou **comportamento do modelo** (sai na Decapagem, volta só por sintoma)? | ⚠️ Segurança percebida × performance real. Instrução legada "por garantia" é a principal causa de degradação no Fable 5 |
| **D5** | **Topologia de agentes** | Solo (tarefa curta/linear) · Paralelo (subtarefas independentes) · Orquestrador + verificador fresco (runs longos, qualidade crítica) | ⚠️ Custo/complexidade × throughput/rigor. Verificador fresco custa tokens e paga em confiabilidade |

---

## 6. Heurísticas

1. ⚡ **Lei do Delta** — nenhuma instrução sem desvio; nenhum desvio sem decisão.
2. ⚡ **Porquê antes do quê** — 3 linhas de contexto de intenção valem mais que 10 de procedimento.
3. ⚡ **Uma frase curta > dez enumerações** — o instruction-following carrega a generalização por você.
4. ⚡ **Teto primeiro** — teste no topo da sua régua; tarefa fácil subvende o modelo e esconde defeitos do prompt.
5. ⚡ **Verificador fresco > autocrítica** — subagente de contexto limpo contra a spec, em cadência.
6. ⚡ **Evidência ou silêncio** — claim de progresso sem tool result auditável não é progresso.
7. ⚡ **Na dúvida, pode** — reintrodução custa uma linha; prescrição excessiva custa qualidade invisível.
8. ⚡ **Refusal não se combate, se roteia** — fallback para Opus 4.8; jamais peça eco de raciocínio na resposta.

---

## 7. Artefatos

### 7.1 📝 Bloco de Intenção (template — abre todo prompt AKMÉ)

```text
Estou trabalhando em [tarefa maior] para [quem/qual sistema].
Eles precisam de [o que o output habilita].
Com isso em mente: [pedido].
Sucesso é: [critério verificável, binário se possível].
Fora de escopo: [fronteiras — o que NÃO fazer].
```

### 7.2 📝 Mapa de Baseline Fable 5 — *o que é PROIBIDO instruir preventivamente*

Capacidades nativas (instruir sobre elas = ruído que degrada):

- Autonomia de longo horizonte com retenção de instruções em runs de dias
- Acerto de primeira em problemas complexos **bem especificados**
- Visão densa (screenshots, imagens técnicas; usa bash/crop sozinho para imagens ruins)
- Instruction-following forte — generaliza a partir de instrução breve
- Navegação de ambiguidade e definição de próximos passos
- Despacho e gestão de subagentes paralelos; comunicação com agentes de longa duração
- Workflows enterprise (planilhas, slides, docs, análise financeira) em nível profissional
- Code review e debugging com recall alto, busca em codebase e histórico

**Regra:** se está neste mapa, a instrução só entra depois de um sintoma real no PROVAR — nunca antes.

### 7.3 📝 Farmácia de Patches — *sintoma → prescrição (dose mínima: ≤3 por versão)*

Textos canônicos em EN (forma testada pela Anthropic); traduza apenas se o prompt inteiro for PT e registre no Ledger.

| # | Sintoma | Patch | Texto canônico (núcleo) |
|:--|:---|:---|:---|
| P1 | Overplanning; re-deriva fatos já estabelecidos; narra opções que não vai seguir | **Ação** | `When you have enough information to act, act. Do not re-derive facts already established in the conversation, re-litigate a decision the user has already made, or narrate options you will not pursue in user-facing messages. If you are weighing a choice, give a recommendation, not an exhaustive survey. This does not apply to thinking blocks.` |
| P2 | Refactor/limpeza/abstração não pedidos (típico em effort alto) | **Escopo Mínimo** | `Don't add features, refactor, or introduce abstractions beyond what the task requires. Don't design for hypothetical future requirements: do the simplest thing that works well. Don't add error handling, fallbacks, or validation for scenarios that cannot happen. Only validate at system boundaries (user input, external APIs). Don't use feature flags or backwards-compatibility shims when you can just change the code.` |
| P3 | Verboso; estrutura pesada; arrow-chains; enterra a resposta | **TLDR** | `Lead with the outcome. Your first sentence after finishing should answer "what happened" or "what did you find". Supporting detail and reasoning come after. The way to keep output short is to be selective about what you include, not to compress the writing into fragments, abbreviations, arrow chains, or jargon.` |
| P4 | Check-ins desnecessários; pede confirmação tendo tudo para seguir | **Checkpoint** | `Pause for the user only when the work genuinely requires them: a destructive or irreversible action, a real scope change, or input that only they can provide. If you hit one of these, ask and end the turn, rather than ending on a promise.` |
| P5 | Status fabricado/otimista em runs longos | **Evidência** | `Before reporting progress, audit each claim against a tool result from this session. Only report work you can point to evidence for; if something is not yet verified, say so explicitly. Report outcomes faithfully: if tests fail, say so with the output; if a step was skipped, say that.` |
| P6 | Ações não pedidas (drafts, backups, fixes quando você só descreveu um problema) | **Fronteira** | `When the user is describing a problem, asking a question, or thinking out loud rather than requesting a change, the deliverable is your assessment. Report your findings and stop. Don't apply a fix until they ask for one. Before running a command that changes system state, check that the evidence actually supports that specific action.` |
| P7 | Subutiliza subagentes; bloqueia esperando cada retorno | **Delegação** | `Delegate independent subtasks to subagents and keep working while they run. Intervene if a subagent goes off track or is missing relevant context.` |
| P8 | Repete erros entre sessões; não acumula aprendizado | **Memória** | `Store one lesson per file with a one-line summary at the top. Record corrections and confirmed approaches alike, including why they mattered. Don't save what the repo or chat history already records; update an existing note rather than creating a duplicate; delete notes that turn out to be wrong.` |
| P9 | Termina turno em "I'll now run X" sem tool call; pede permissão em pipeline autônomo | **Autonomia** | `You are operating autonomously. The user is not watching in real time and cannot answer questions mid-task. For reversible actions that follow from the original request, proceed without asking. Before ending your turn, check your last paragraph: if it is a plan, a question, next steps, or a promise about work you have not done, do that work now with tool calls. End your turn only when the task is complete or you are blocked on input only the user can provide.` |
| P10 | Sugere nova sessão; resume/enxuga o próprio trabalho por medo de contexto | **Contexto Amplo** | `You have ample context remaining. Do not stop, summarize, or suggest a new session on account of context limits. Continue the work.` *(causa raiz comum: contador de tokens visível — esconda-o primeiro)* |
| P11 | Resumo final ilegível após run longo (shorthand, jargão interno, referências a raciocínio que você não viu) | **Regrounding** | `Terse shorthand is fine between tool calls. Your final summary is different: it's for a reader who didn't see any of that. Write it as a re-grounding: the outcome first, then the one or two things you need from them, each explained as if new. Drop the working shorthand, write complete sentences, spell out terms. If you have to choose between short and clear, choose clear.` |
| P12 | Conteúdo que precisa chegar verbatim se perde em runs assíncronos | **send_to_user** (tool + elicitação) | Definir a tool no harness **e** instruir: `Between tool calls, when you have content the user must read verbatim (a partial deliverable, a direct answer to their question), call the send_to_user tool with that content. Use it only for user-facing content, not for narration or reasoning.` |
| P13 | Verificação frouxa em builds longos | **Verificador** | `Establish a method for checking your own work at an interval of [X] as you build. Run this every [X], verifying your work with subagents against the specification.` *(subagentes de contexto fresco > autocrítica)* |

### 7.4 📝 Checklist de Harness (F3)

```
☐ Effort definido via D1 (e registrado)
☐ Timeouts/streaming/indicadores ajustados para turnos de minutos e runs de horas
☐ Checagem assíncrona (job agendado) em vez de bloqueio, quando run longo
☐ Contador de contexto invisível ao modelo (ou P10 instalado)
☐ Topologia D5 escolhida; verificador fresco com cadência (P13) se run longo
☐ Arquivo de memória criado + P8; bootstrap de histórico feito se há sessões passadas
☐ send_to_user definido + elicitação (P12), se UX exige verbatim mid-run
☐ Fallback para Opus 4.8 configurado em stop_reason: refusal
☐ ZERO instruções de ecoar/transcrever raciocínio na resposta (auditar skills legadas)
```

### 7.5 📝 Ledger de Deltas (uma linha por patch — pareia com o Ledger da PEIRA)

```text
| data | sintoma observado/previsto | patch (P#) ou poda | evidência pós (run/link) | status |
| 2026-07-03 | previsto: run autônomo overnight | P9 + P5 | run#12: 0 paradas, claims auditáveis | ativo |
| 2026-07-05 | herdada: "sempre explique cada passo" | PODA (D4) | run#13: qualidade ↑, verbosidade ↓ | podado |
```

---

## 8. Métricas e Critérios de Saída

🎯 **Métricas de versão para versão:**
- **Aceite de primeiro passe** na tarefa-teto (output usável sem re-prompt) — deve subir.
- **Orçamento de instrução** (linhas de instrução comportamental) — deve cair ou estabilizar *enquanto* o aceite sobe. Se ambos sobem juntos, você está comprando qualidade com prescrição: dívida.
- **Recorrência de sintoma pós-patch = 0** — mesmo sintoma 2× ⇒ patch errado ou causa é outra instrução (volte a D3).
- **Claims sem evidência = 0** em runs longos.
- **Check-ins por run** — apenas em portões genuínos (destrutivo / escopo / input exclusivo do usuário).

🎯 **Critérios de saída (v1.0 do prompt) — binários:**
- ☐ Rodou ≥1 tarefa-teto real de ponta a ponta
- ☐ Toda instrução tem delta nomeado no Ledger
- ☐ Passe de subtração executado: remover qualquer instrução restante degrada algo observável
- ☐ Harness checklist completo (se agêntico)

---

## 9. Riscos e Mitigações

| # | Risco | Mitigação |
|:--|:---|:---|
| R1 | ⚠️ **Sobre-prescrição herdada** — portar prompt do Opus 4.8 inteiro e degradar o Fable 5 | Protocolo de Decapagem (§10, Modo ELEVAR) + D4 + métrica de orçamento de instrução |
| R2 | ⚠️ **Patch Fantasma** — instrução "por garantia" sem desvio por trás | Lei do Delta + passe de subtração obrigatório em F4 |
| R3 | ⚠️ **Régua Baixa** — validar em tarefa fácil e concluir errado | Portão F1 exige tarefa-teto; heurística 4 |
| R4 | ⚠️ **Eco de Raciocínio** — instrução de "mostre seu raciocínio" dispara `reasoning_extraction` e eleva fallbacks | Proibição no checklist F3; auditoria de skills legadas; visibilidade via thinking blocks + send_to_user |
| R5 | ⚠️ **Countdown Ansioso** — contador de tokens visível faz o modelo enxugar trabalho | Esconder contadores no harness; P10 como paliativo |
| R6 | ⚠️ **Choque de latência** — turnos de minutos estouram timeouts e UX | F3 passo 2 ANTES da migração; runs assíncronos |
| R7 | ⚠️ **Refusal em trabalho benigno adjacente** (cyber defensivo, ciências da vida benéficas) | Fallback server/client-side para Opus 4.8; nunca reformular para "enganar" o classificador — salvaguarda ética do framework |
| R8 | ⚠️ **Custo rastejante** — `xhigh`/`high` virando default de rotina | D1: sinal de descida explícito; revisão de effort a cada versão |
| R9 | ⚠️ **Ledger abandonado** (2ª ordem: disciplina decai, patches viram folclore) | Formato de UMA linha por patch; Ledger fecha o Portão F4 — sem Ledger, sem versão |

---

## 10. Adaptações (Modos de Operação)

🔧 **Modo Relâmpago** *(prompt de chat one-shot)* — F1 em 3 linhas (porquê + pedido + forma do sucesso); F2 com ≤2 patches (quase sempre P3 e/ou P6); pula F3; F4 vira leitura crítica do output. Custo total: 2 minutos.

🔧 **Modo ELEVAR / Protocolo de Decapagem** *(migração Opus 4.8 → Fable 5)* —
1. Separe o prompt legado em **fatos de domínio + intenção** (ficam) e **instruções comportamentais** (saem TODAS);
2. Rode a tarefa-teto só com intenção;
3. Re-adicione instruções UMA a uma, apenas por sintoma observado (D4 + D3);
4. Compare orçamento de instrução antes/depois — a queda é o ganho estrutural.

🔧 **Modo Agente 24/7** *(runs autônomos de horas/dias)* — F3 completo obrigatório; P9 + P5 + P11 default-on; P13 com cadência; memória com bootstrap; send_to_user se houver deliverables mid-run.

🔧 **Modo Frota** *(time/vários agentes)* — Ledger compartilhado e versionado; Farmácia como doc vivo do time; patches promovidos a "canônicos internos" só após evidência em ≥2 contextos.

---

## 11. Anti-Padrões

| Besta | Sintoma | Lâmina |
|:---|:---|:---|
| 📜 **Prompt Enciclopédia** | Enumera todo comportamento desejado "por segurança"; herança do paradigma antigo | Lei do Delta + Decapagem. No Fable 5, isso *custa* qualidade |
| 👻 **Patch Fantasma** | Instrução que ninguém sabe por que existe | Ledger obrigatório + passe de subtração |
| 🔨 **Martelo de xhigh** | Todo request no effort máximo | D1: rotina desce; `high` é o default são |
| 🪞 **Autocrítica Cega** | "Revise seu próprio trabalho" no mesmo contexto | P13: verificador fresco contra a spec |
| 🗣️ **Eco de Raciocínio** | "Explique seu raciocínio passo a passo na resposta" | Proibido — dispara refusal; leia thinking blocks |
| ⏳ **Countdown Ansioso** | Harness exibe tokens restantes; modelo encurta o trabalho | Esconder; P10 se inevitável |
| 🧸 **Régua Baixa** | Valida o prompt em toy tasks e assina embaixo | Tarefa-teto no Portão F1 |

---

## 12. Guia Rápido de Implementação (10 minutos)

1. **(2 min)** Escreva o Bloco de Intenção (§7.1). Inclua a fronteira do que NÃO fazer.
2. **(1 min)** Decida D2 (interativo/autônomo) e D1 (effort, se exposto).
3. **(2 min)** Da Farmácia (§7.3), instale no máximo 2–3 patches *previstos* para seu modo. Nada preventivo do Baseline (§7.2).
4. **(2 min, se agêntico)** Corra o checklist de Harness (§7.4).
5. **(agora)** Execute na tarefa mais difícil que você tem. Não na mais confortável.
6. **(pós-run)** Para cada desvio: D3 (aceitar/patch/podar). Tente remover uma instrução. Anote tudo no Ledger.
7. Repita 5–6 até fechar os critérios de saída (§8). Isso é a v1.0.

---

## 13. DNA do Framework

- **Princípio dominante:** Parcimônia Elegante a serviço do Impacto Mensurável — o máximo do modelo emerge quando você para de atrapalhar os defaults.
- **Arquétipos-base:** Forja da Criação (loop construir-medir-aprender aplicado ao prompt como produto) + Bisturi Diagnóstico (sintoma → causa → prescrição via Farmácia), especializados para a física do Fable 5.
- **Trade-off central:** **Controle explícito ↔ Capacidade nativa.** Cada instrução compra previsibilidade e pode pagar em qualidade degradada. Resolução AKMÉ: instrua somente no desvio evidenciado; toda instrução carrega seu delta no Ledger como prova de cidadania.

### Interfaces com o ecossistema (Composabilidade)

```
TEKTON  ──fundações──▶  AKMÉ  ──prompt v1.0──▶  produção (Fable 5)
                          │
                          ├── Ledger de Deltas ──▶ PEIRA (histórico de runs/modelos)
                          ├── patches ativos ─────▶ HERMES (o mapa exato do que um
                          │                          modelo menor precisará explicitado)
                          └── prompt maduro ──────▶ TECHNE (cristalizar em skill —
                                                     aviso: skills leves; prescrição
                                                     excessiva degrada o Fable 5)
```

---

*Forjado por ATHENA · AKMÉ v1.0 · 2026-07-03 · "Sobe-se ao ápice afiando, não empilhando."*

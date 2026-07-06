# Roteiro De Palco — A Biblioteca Encantada Tecnológica

> Versão de performance. O esqueleto conceitual vive em `roteiro-biblioteca-encantada-tecnologica.md`; o plano de experiência em `plano-experiencia-aula-lendaria.md`; a validação técnica desta máquina em `Aula-da-Jaya.md`. Este documento é o que a Jaya leva para o palco.

---

## Ficha Técnica

| Item | Valor |
|---|---|
| Duração total | ~95 min (90 de conteúdo + folga) |
| Formato | Jornada em 6 salas + entrada + demo final + juramento |
| Regra de ouro | Cada sala termina com uma MISSÃO cumprida na tela. Ninguém muda de sala sem ver a magia funcionar. |
| Estética | Biblioteca arcana + central de comando. Inspiração Hogwarts na atmosfera, nunca no nome, brasão ou personagem. |
| Ponto de falha nº 1 | Sala 4 (MCP ao vivo). Fallback obrigatório preparado. |

### Legenda do roteiro

- 🗣 **FALA** — texto narrado (pode adaptar, mas o ritmo importa)
- 🎬 **TELA** — o que está sendo projetado
- 🪄 **DEMO** — ação executada ao vivo
- 🎯 **MISSÃO** — a prova de que a sala foi vencida
- 🧯 **FALLBACK** — plano B se a demo falhar
- 🔑 **FRASE-MARTELO** — a linha que a pessoa leva para casa

---

## Checklist 30 Minutos Antes (inegociável)

1. `notebooklm list --json` retorna notebooks sem erro (NÃO confiar em `auth check` — ele passa com sessão morta).
2. Se falhar: `notebooklm login` manual → login no Chromium → **ENTER no terminal depois da homepage carregar**.
3. Claude Desktop **fechado e reaberto** — MCP não sobe sem reiniciar.
4. Teste na conversa: `liste os arquivos da minha pasta Downloads` → precisa listar arquivos reais.
5. Vault local acessível: `C:\Users\Jaya\cerebelo-da-jaya`. As 3 notas da demo (trio autoral em `Arquitetura Relacional dos 5 Elementos™/`: Fundamentos + Plano de Tratamento + Playbook) abrem sem atraso. Fallback extra em `docs/notas-demo-fallback/` do projeto.
6. Notebook de demo no NotebookLM com 1 fonte `ready` e **síntese já salva em Markdown** (fallback).
7. Áudio NotebookLM **pré-gerado** (nunca gerar ao vivo esperando — 3 a 15 min).
8. Skill `second-brain-synthesizer` instalada e testada com as 3 frases de gatilho.
9. Pasta-exemplo da wiki viva: `sources/`, `wiki/`, `index.md`, `log.md`, `AGENTS.md`.
10. Slide do mapa da biblioteca aberto em segunda tela.

---

## ENTRADA — O Portal (5 min)

🎬 **TELA:** desktop caótico de verdade — Obsidian aberto, 6 abas, pasta Downloads lotada, um PDF perdido, histórico de chat com IA.

🗣 **FALA:**

> "Antes de eu falar de qualquer ferramenta, eu quero que você olhe para esta tela. Isso aqui não é bagunça. Isso é uma biblioteca. Uma biblioteca valiosa — só que com um problema grave: os livros estão trancados em salas que não conversam entre si.
>
> Suas notas estão numa sala. Seus PDFs em outra. Suas melhores conversas com IA? Evaporaram quando você fechou a aba. E toda vez que você quer pensar de verdade, você vira carregador de caixa: copia daqui, cola ali, procura aquele arquivo, tenta lembrar onde estava aquela ideia.
>
> Imagina agora uma biblioteca daquelas de história de magia. Prateleiras infinitas. Livros que sussurram quando você passa. Mapas que se redesenham conforme a pergunta. Portas que só aparecem quando você sabe o nome certo.
>
> Agora troca os pergaminhos por notas no Obsidian. Os grimórios raros por PDFs no NotebookLM. E coloca, no centro de tudo, uma mesa de comando onde mora um estrategista chamado Claude.
>
> Hoje a gente não vai aprender cinco ferramentas. A gente vai atravessar seis salas de uma biblioteca. E quando você sair da última, a sua biblioteca vai estar **viva**: as notas vão lembrar, as fontes vão responder, e os seus melhores processos vão virar feitiços que funcionam de novo."

🔑 **FRASE-MARTELO:**

> "Seu conhecimento não está perdido. Ele está trancado em salas que ainda não conversam."

🎯 **MISSÃO DE ABERTURA (interação no chat):**

```text
Onde você mais perde conhecimento hoje?
1. notas soltas
2. PDFs e fontes
3. conversas com IA
4. decisões de projeto
5. ideias de conteúdo
```

🗣 **Transição:** "Guarda a sua resposta. No final da aula, eu quero que você me diga em qual sala mora o seu problema — porque cada uma dessas dores tem uma sala nessa biblioteca."

🎬 **TELA:** mapa da biblioteca (slide). Nomear as 6 salas em voz alta, apontando.

---

## SALA 1 — O Grimório Vivo (10 min)

**Ferramenta:** Obsidian · **Personagem:** o grimório pessoal

🗣 **FALA DE ENTRADA:**

> "A primeira sala é a mais íntima da biblioteca. É onde fica o seu grimório: tudo que você pensou, decidiu, rabiscou e esqueceu. O Obsidian parece um app de notas. Não é. É um cofre de Markdown — texto puro, local, seu. E texto puro tem uma propriedade mágica que pouca gente percebe: **é a única língua que humanos e IAs leem com a mesma fluência.**
>
> Uma nota solta é lembrança. Mas quando você liga uma nota na outra com esses colchetes duplos, algo muda: o pensamento vira navegável. O grafo que o Obsidian desenha não é decoração — é o formato do seu pensamento, visível pela primeira vez."

🎬 **TELA:** vault real ("cerebelo-da-jaya", 18 mil+ notas) → uma nota curta → links internos `[[ ]]` → grafo.

🪄 **DEMO** (Claude lendo o trio autoral de `Arquitetura Relacional dos 5 Elementos™/`: `Fundamentos` + `Plano de Tratamento` + `Playbook de Atendimento` — notas do MEU método, conectadas por wikilinks):

```text
Leia estas 3 notas e identifique:
1. decisões já tomadas
2. perguntas em aberto
3. conexões possíveis entre elas
4. uma nova nota que deveria existir
```

🎯 **MISSÃO DA SALA:** Claude aponta uma conexão entre duas notas que a plateia consegue verificar na tela. A prova é o "ahh" — ele viu algo que estava lá e ninguém tinha ligado.

🔑 **FRASE-MARTELO:**

> "Nota solta é memória. Nota conectada vira pensamento navegável."

🧯 **FALLBACK:** se o vault travar, usar as 3 notas já copiadas em `docs/notas-demo-fallback/` do projeto.

⚠️ **CUIDADO DE TELA:** o vault é pessoal de verdade. NÃO listar a pasta raiz nem a `Método dos 5 Elementos/` inteira ao vivo (há títulos íntimos e notas de clientes). Apontar sempre para as 3 notas específicas.

---

## SALA 2 — A Torre Das Fontes (12 min)

**Ferramenta:** NotebookLM · **Personagem:** o bibliotecário das fontes

🗣 **FALA DE ENTRADA:**

> "A segunda sala é uma torre. E no topo dela mora o personagem mais desconfiado da biblioteca inteira: o bibliotecário das fontes.
>
> Ele tem uma regra, e é inegociável: **ele só fala sobre os livros que você entregou na mão dele.** Você pergunta qualquer coisa fora das fontes, ele responde 'isso não está nos meus livros'. Parece limitação. É a maior proteção que existe.
>
> Porque o maior perigo de estudar com IA não é ela não saber — é ela *inventar com confiança*. O NotebookLM é o anticorpo disso: toda resposta vem com citação, com a página, com o trecho. Ele não é o cérebro da operação. Ele é quem **segura a verdade** enquanto o resto do sistema trabalha."

🎬 **TELA:** notebook com 1 fonte → pergunta → resposta com citações numeradas → clicar numa citação e mostrar o trecho original.

🪄 **DEMO:**

```text
Resuma esta fonte separando:
1. teses principais
2. evidências
3. contradições
4. perguntas que ainda precisam ser verificadas
```

**Momento extra de encanto:** tocar 30 segundos do áudio pré-gerado (podcast). "Ele fez isso sozinho, com base só nas minhas fontes. Eu gerei antes da aula porque demora uns minutos — mas o comando é uma linha."

🎯 **MISSÃO DA SALA:** fazer o bibliotecário responder uma pergunta usando SÓ as fontes — e mostrar a citação de onde veio.

🔑 **FRASE-MARTELO:**

> "NotebookLM segura a verdade. Claude faz a verdade trabalhar."

🧯 **FALLBACK:** síntese já exportada em Markdown. Nunca fazer login ao vivo.

---

## SALA 3 — A Mesa De Estratégia (12 min)

**Ferramenta:** Claude · **Personagem:** o mago estrategista

🗣 **FALA DE ENTRADA:**

> "No centro da biblioteca existe uma mesa. E na mesa, o estrategista. O Claude não é a biblioteca — ele é quem sabe **atravessá-la com você**.
>
> Aqui mora o erro que quase todo mundo comete: tratar o estrategista como gênio da lâmpada. Chegar e falar 'me escreve um texto'. Gênio da lâmpada atende pedido mal feito com resultado mal feito.
>
> Estrategista trabalha diferente. Ele precisa de três coisas na mesa: **a sua memória** (o que veio do grimório), **a evidência** (o que o bibliotecário validou) e **o seu objetivo**. Com esses três elementos, ele não te devolve texto. Ele te devolve decisão."

🎬 **TELA:** Claude recebendo a síntese do NotebookLM + a nota do Obsidian, lado a lado.

🪄 **DEMO** (o prompt de palco):

```text
Com base nesta nota do Obsidian e nesta síntese ancorada em fontes, monte:
1. tese central
2. decisões já tomadas
3. lacunas
4. riscos de confusão
5. próxima ação
```

🎯 **MISSÃO DA SALA:** a resposta do Claude precisa conter uma **decisão ou lacuna que não estava explícita** em nenhum dos dois insumos — a prova de que ele cruzou, não resumiu.

🔑 **FRASE-MARTELO:**

> "Claude não é a biblioteca. Claude é quem sabe atravessar a biblioteca com você."

---

## SALA 4 — A Porta Secreta (8 min) ⚠️ ponto de falha nº 1

**Ferramenta:** MCP / Desktop Commander · **Personagem:** a chave mestra

🗣 **FALA DE ENTRADA:**

> "Até agora, tudo que o estrategista leu, fui eu que carreguei até a mesa. Copiei, colei, entreguei na mão. Ele é brilhante — mas está trancado do lado de fora da biblioteca.
>
> Esta sala tem uma porta que quase ninguém vê. E a chave dela se chama MCP. Não é mágica abstrata: é **permissão operacional**. Quando eu entrego essa chave, o Claude deixa de ser um chat que recebe texto e vira um operador que entra nas estantes reais da minha máquina.
>
> Eu vou fazer agora o teste mais simples e mais impressionante da aula inteira. Uma frase. Sete palavras."

🪄 **DEMO 1 (o momento de quebra psicológica):**

```text
liste os arquivos da minha pasta Downloads
```

*(pausa. deixar a lista aparecer. não falar por 3 segundos — o silêncio vende.)*

> "Ele acabou de olhar dentro da minha máquina. Com a minha permissão, pela porta que eu abri, e só leitura — escrever, mover ou apagar, ele sempre pede antes."

🪄 **DEMO 2:**

```text
leia a nota "Fundamentos da Arquitetura Relacional dos 5 Elementos.md" da pasta C:\Users\Jaya\cerebelo-da-jaya\Arquitetura Relacional dos 5 Elementos™ e me diga o que eu já decidi nela
```

*(nota específica, não a pasta inteira — o vault tem conteúdo pessoal e de clientes que não deve aparecer na tela)*

🎯 **MISSÃO DA SALA:** Claude lê o conteúdo real de uma nota do vault sem copy-paste. O grimório e o estrategista se encontraram.

🔑 **FRASE-MARTELO:**

> "A IA não precisa adivinhar a biblioteca se você entrega a chave da porta certa."

🧯 **FALLBACK (regra dura):** se o Desktop Commander não responder em 60 segundos, **não depurar ao vivo**. Frase pronta: "A porta emperrou — acontece em biblioteca antiga. Eu deixei uma cópia das notas aqui do lado justamente para isso." → usar arquivos já copiados no workspace e seguir. Debugar depois.

**Aviso honesto (30 segundos, obrigatório):** "Duas verdades: primeiro, depois de instalar o MCP, tem que fechar e reabrir o Claude Desktop — faz parte do ritual. Segundo, o que o Claude lê segue a política de retenção da conta que você usa. Obsidian é local e privado; a conversa com a IA, não necessariamente. Não prometo sigilo que o contrato não prometa."

---

## SALA 5 — A Câmara Dos Feitiços (15 min)

**Ferramenta:** Skills · **Personagem:** os feitiços registrados

🗣 **FALA DE ENTRADA:**

> "Tudo que a gente fez até aqui funcionou. E amanhã, quando você quiser repetir... vai ter que explicar tudo de novo. O prompt bom que você escreveu hoje evapora junto com a aba.
>
> Esta sala existe para resolver isso. É a câmara onde os feitiços ficam **registrados**.
>
> Prompt é pedir uma magia. Skill é escrever o feitiço no grimório para ele funcionar de novo. E tem uma sutileza que separa quem brinca de quem domina: skill não é prompt salvo. Skill é **critério de roteamento** mais **procedimento operacional**. Ela tem um gatilho — a description — que decide QUANDO o feitiço acorda. E tem um processo que decide COMO ele executa."

🎬 **TELA:** abrir o `SKILL.md` da `second-brain-synthesizer`. Apontar: name, description, processo, formato de saída, critérios de qualidade.

🪄 **DEMO — o jogo do gatilho** (a plateia vota antes de cada teste):

| Frase | Dispara? | Por quê |
|---|---|---|
| "resume isso pra mim" | Provavelmente não | Genérica — compete com o comportamento padrão e perde |
| "transforma minhas notas da reunião num plano de ação" | Sim | Notas + transformação + artefato acionável |
| "o que eu decidi sobre X semana passada?" | Depende | Só se a description mencionar decisões e memória |

*(testar as 3 ao vivo depois da votação — o erro da plateia é o momento didático)*

🎯 **MISSÃO DA SALA:** a plateia prevê corretamente o terceiro gatilho. Quando erram e entendem POR QUE erraram, a description deixou de ser detalhe técnico e virou conceito.

🔑 **FRASE-MARTELO:**

> "Prompt é pedir magia. Skill é escrever o feitiço no grimório."

---

## SALA 6 — A Biblioteca Viva (18 min)

**Conceito:** LLM Wiki · **Personagem:** a biblioteca que se mantém sozinha

🗣 **FALA DE ENTRADA:**

> "Última sala. E é aqui que eu te conto o segredo que muda o jogo inteiro.
>
> Tudo que existe hoje de 'IA + documentos' funciona assim: você pergunta, ela procura trechos, responde, e **esquece**. Amanhã, a mesma pergunta custa o mesmo trabalho. Isso tem nome técnico — RAG — e tem um defeito de nascença: ele recupera, mas não acumula.
>
> Uma biblioteca viva é outra criatura. Cada fonte que entra vira uma página escrita. Cada página se conecta às anteriores. Existe um índice que se atualiza, um diário que registra tudo que aconteceu, e um livro de regras que diz como a biblioteca funciona. A IA não redescobre seu conhecimento a cada pergunta — ela **constrói em cima** do que já entendeu.
>
> RAG responde uma pergunta. Uma wiki viva muda o estado do seu conhecimento."

🎬 **TELA:** a anatomia, pasta por pasta:

```text
sources/   → fontes brutas, imutáveis (ninguém mexe no original)
wiki/      → páginas que a IA escreve e mantém
AGENTS.md  → o livro de regras da biblioteca
index.md   → o mapa que se redesenha
log.md     → o diário de bordo
```

E as três operações: **INGEST** (alimentar) · **QUERY** (perguntar) · **LINT** (check-up).

🪄 **DEMO:**

```text
Ingira esta fonte na wiki viva:
1. crie uma página de resumo
2. atualize o index.md
3. registre a operação no log.md
4. sugira links internos
5. aponte contradições ou lacunas
```

🎯 **MISSÃO DA SALA:** ver o `index.md` e o `log.md` mudarem ao vivo. Este é o instante em que "segundo cérebro" deixa de ser metáfora e vira sistema.

**Carta na manga (a demo mais forte da aula):** em vez do kit-exemplo, mostrar a biblioteca viva REAL — `C:\Users\Jaya\cerebelo-da-jaya\cerebro\` com seu `index.md` e `log.md` operantes, e o `CLAUDE.md` na raiz do cofre como livro de regras vivo (modelo LLM-wiki do Karpathy). Fala pronta: *"Isso não é slide. É o meu cérebro de verdade, com 18 mil notas, rodando esse exato sistema que acabei de te ensinar."* O kit continua sendo o entregável que o aluno leva.

**Aviso do guardião (1 min, protege o aluno de si mesmo):**

> "Uma regra antes de você sair construindo: **você é o autor; a IA é a bibliotecária.** Não cole texto de IA nas suas notas permanentes — escreva com as suas palavras. Dê à IA uma ala isolada da biblioteca onde ela tem autonomia total, e faça poda regular. Biblioteca sem curadoria não vira segundo cérebro. Vira depósito."

🔑 **FRASE-MARTELO:**

> "RAG responde uma pergunta. Uma wiki viva muda o estado do seu conhecimento."

---

## DEMO FINAL — O Primeiro Feitiço Completo (12 min)

🗣 **FALA:**

> "Você atravessou as seis salas. Agora eu vou fazer o percurso inteiro, de ponta a ponta, em uma única jogada. Presta atenção em quantas ferramentas aparecem — e em como você não vê nenhuma delas. Você só vê o conhecimento circulando."

🪄 **SEQUÊNCIA (narrar cada passo com o nome da sala):**

1. "Do grimório..." — abrir a nota real no Obsidian
2. "...à torre das fontes..." — mostrar a síntese ancorada do NotebookLM
3. "...para a mesa de estratégia..." — entregar os dois ao Claude
4. "...pela porta secreta..." — Claude lendo a nota via MCP, sem copy-paste
5. "...com o feitiço registrado..." — disparar a skill
6. "...e a biblioteca respondeu." — página de wiki criada, `index.md` e `log.md` atualizados

**Prompt final:**

```text
Use a skill second-brain-synthesizer.

Considere:
1. esta nota do meu Obsidian: C:\Users\Jaya\cerebelo-da-jaya\Arquitetura Relacional dos 5 Elementos™\Fundamentos da Arquitetura Relacional dos 5 Elementos.md
2. esta síntese do NotebookLM: [síntese do notebook "Aula — Biblioteca Encantada", 743669da]

Entregue:
1. o que já está decidido
2. o que ainda está em aberto
3. quais fontes sustentam cada ponto
4. quais links internos deveriam existir
5. qual é a próxima ação recomendada
6. que página devo salvar na minha wiki viva
```

🎯 **MISSÃO FINAL:** o artefato salvo na wiki, na frente de todos. Não é resposta de chat. É patrimônio.

---

## FECHAMENTO — O Juramento Da Biblioteca (3 min)

🗣 **FALA:**

> "Toda biblioteca encantada tem um juramento. O nosso tem seis linhas. Lê comigo:"

🎬 **TELA (slide final):**

```text
Eu capturo no Obsidian.
Eu ancoro no NotebookLM.
Eu penso com Claude.
Eu conecto com MCP.
Eu repito com Skills.
Eu mantenho vivo com uma wiki.
```

🗣 **ÚLTIMA FALA:**

> "Você não precisa de mais um app. Você precisa que as ferramentas que já tem virem uma biblioteca viva.
>
> E o futuro não é ter uma IA que sabe tudo. É ter uma IA conectada ao jeito como **você** pensa, pesquisa, decide e cria.
>
> A biblioteca está aberta. A chave é sua."

**Entregável anunciado:** o **Kit da Primeira Biblioteca Viva** — `sources/`, `wiki/` com `index.md` e `log.md`, `AGENTS.md`, a skill `second-brain-synthesizer` e os 3 prompts de operação (ingest, query, lint).

---

## Mapa De Tempo (referência rápida)

| Bloco | Min | Acumulado |
|---|---:|---:|
| Portal | 5 | 5 |
| Sala 1 — Grimório | 10 | 15 |
| Sala 2 — Torre das Fontes | 12 | 27 |
| Sala 3 — Mesa de Estratégia | 12 | 39 |
| Sala 4 — Porta Secreta | 8 | 47 |
| Sala 5 — Câmara dos Feitiços | 15 | 62 |
| Sala 6 — Biblioteca Viva | 18 | 80 |
| Demo Final | 12 | 92 |
| Juramento | 3 | 95 |

**Se estourar o tempo, corta nesta ordem:** áudio da Sala 2 → segunda demo da Sala 1 → encurtar o jogo do gatilho para 2 frases. **Nunca cortar:** a listagem do Downloads (Sala 4), o jogo do gatilho em si (Sala 5), o `log.md` mudando ao vivo (Sala 6).

## O Que Não Fazer (herdado e válido)

- Não virar tutorial de instalação — conceito na aula, setup em material de apoio.
- Não usar Hogwarts literal em nome, brasão ou personagem.
- Não depurar MCP ao vivo por mais de 60 segundos.
- Não prometer privacidade além do contrato real da conta.
- Não gerar áudio do NotebookLM esperando na frente da turma.
- Não fazer três demos desconectadas — é UMA história com seis capítulos.

# Aula: Obsidian + NotebookLM + Claude Skills

## Tese da aula

Notas viram memoria. Fontes viram evidencia. Skills viram comportamento repetivel. Claude vira o cockpit.

Esta aula nao e "como usar Obsidian" nem "como usar NotebookLM". E como fazer conhecimento pessoal, fontes externas e IA trabalharem no mesmo fluxo sem friccao.

## Estado real validado nesta maquina

Data da validacao: 2026-07-03

### NotebookLM CLI

Instalado:

```powershell
c:\users\jaya\appdata\roaming\python\python314\scripts\notebooklm.exe
```

Versao:

```text
NotebookLM CLI, version 0.3.4
```

Comando `doctor`:

```text
Nao existe nesta versao.
```

Substituto correto:

```powershell
notebooklm auth check
```

Resultado local:

```text
Storage exists: pass
JSON valid: pass
Cookies present: pass
SID cookie: pass
Token fetch: skipped
Authentication is valid.
```

Teste real de API:

```powershell
notebooklm list --json
```

Resultado real:

```json
{
  "error": true,
  "code": "ERROR",
  "message": "Authentication expired or invalid. Redirected to Google login. Run 'notebooklm login' to re-authenticate."
}
```

Decisao didatica:

O slide nao deve dizer "se o doctor ficar verde, esta pronto". A frase correta e:

> "`auth check` valida cookies locais. O teste que prova conexao real e `notebooklm list --json`."

Login:

```powershell
notebooklm login
```

Observacao real:

O comando abre navegador e exige ENTER no terminal depois que a homepage do NotebookLM carregar. Em terminal nao interativo, ele aborta. Para a aula, o login precisa ser feito manualmente antes da transmissao.

Importante:

Nesta versao `0.3.4`, nao existe:

```powershell
notebooklm auth refresh
notebooklm login --browser chrome
```

Portanto, nao ensine esses comandos nesta maquina.

### Obsidian + MCP

Node:

```text
v24.16.0
```

npx:

```text
11.13.0
```

Desktop Commander instalado com:

```powershell
npx -y @wonderwhy-er/desktop-commander setup
```

Resultado:

```text
Desktop Commander MCP successfully added to Claude's configuration.
Configuration location: C:\Users\Jaya\AppData\Roaming\Claude\claude_desktop_config.json
Windows: Claude restart skipped - requires manual restart
```

MCPs configurados no Claude Desktop:

```text
hostinger-mcp
desktop-commander
```

Acao obrigatoria antes da aula:

Fechar e reabrir o Claude Desktop.

Teste manual no Claude Desktop:

```text
liste os arquivos da minha pasta Downloads
```

Se ele listar arquivos reais, o MCP esta vivo.

Teste com Obsidian:

```text
leia as notas da pasta [CAMINHO_DO_VAULT_OBSIDIAN]
```

Se ele ler conteudo real das notas, o fluxo Obsidian -> Claude esta pronto.

## Estrutura da aula

### Modulo 1 - Skill: o gatilho e o que mais quebra ao vivo

Objetivo:

Ensinar que o disparo da skill depende principalmente da `description`, em competicao com todas as outras descricoes disponiveis no prompt de sistema.

Exercicio:

| Frase do aluno | Deve disparar `second-brain-synthesizer`? | Explicacao |
|---|---:|---|
| "resume isso pra mim" | Nao necessariamente | Generica demais. Pode cair em comportamento padrao de resumo. |
| "transforma minhas notas da reuniao num plano de acao" | Sim | Tem notas + transformacao + artefato acionavel. |
| "o que eu decidi sobre X semana passada?" | Talvez | Dispara bem se a description mencionar decisoes, notas pessoais ou memoria. |

Frase de aula:

> "Skill nao e prompt salvo. Skill e criterio de roteamento mais procedimento operacional."

### Modulo 2 - NotebookLM CLI

Comandos corretos para Windows:

```powershell
Get-Command notebooklm
notebooklm --version
notebooklm auth check
notebooklm list --json
```

Se `list --json` pedir login:

```powershell
notebooklm login
```

Depois de logar manualmente:

```powershell
notebooklm list --json
```

Fluxo de demo, depois do login validado:

```powershell
notebooklm create "Teste Aula" --json
notebooklm source add "https://example.com" --json --notebook "<notebook_id>"
notebooklm source list --notebook "<notebook_id>" --json
notebooklm generate audio --notebook "<notebook_id>" --language pt_BR --json "Resumo em portugues brasileiro para aula sobre segundos cerebros."
notebooklm artifact list --notebook "<notebook_id>" --json
```

Download, quando o audio completar:

```powershell
notebooklm download audio "$env:USERPROFILE\Downloads\teste-aula.mp3" --notebook "<notebook_id>" --artifact "<artifact_id>"
```

Nota didatica:

Nao espere audio ao vivo. Gera, mostra o ID, segue para Obsidian/MCP, e volta depois para checar status.

### Modulo 3 - Obsidian + MCP

Ponto conceitual:

Sao duas pecas separadas:

1. MCP: da acesso aos arquivos.
2. Skill: ensina Claude a organizar o que leu.

Setup ja feito:

```powershell
npx -y @wonderwhy-er/desktop-commander setup
```

Acao pendente:

Reiniciar Claude Desktop.

Teste 1:

```text
liste os arquivos da minha pasta Downloads
```

Teste 2:

```text
leia as notas da pasta C:\caminho\para\seu\vault
```

Exercicio de aula:

```text
Ache notas orfas nesta pasta e sugira links entre elas. Separe:
1. nota
2. motivo de estar orfa
3. link sugerido
4. por que esse link faz sentido
```

### Modulo 4 - Fluxo fechado

Prompt final:

```text
Leia minha nota [X] no Obsidian e considere a fonte [Y] no NotebookLM.
Separe:
1. o que eu ja decidi
2. o que ainda esta em aberto
3. quais fontes sustentam cada ponto
4. qual e a proxima acao recomendada
```

Mensagem central:

> "Obsidian guarda o pensamento em andamento. NotebookLM organiza fontes. Claude opera. Skill torna o fluxo repetivel."

### Modulo 5 - Perguntas que vao aparecer

| Pergunta | Resposta curta |
|---|---|
| Isso funciona no Claude do celular? | NotebookLM pode entrar pelo fluxo web/app, mas acesso local ao Obsidian via MCP exige desktop. |
| Preciso pagar para usar skill? | Depende do ambiente Claude e dos recursos habilitados; para aula, valide na conta que sera usada ao vivo. |
| E se eu nao tiver Chrome? | Nesta instalacao o CLI usa navegador padrao; nao ha flag `--browser`. |
| Isso mexe nos arquivos originais? | O MCP permite acesso a arquivo; qualquer escrita/move/delete deve ser pedido explicitamente e confirmado. |
| Minhas notas ficam expostas? | Sim, o conteudo enviado ao Claude segue a politica de retencao do plano/conta usado. Nao prometa ZDR se nao for contrato Enterprise com configuracao apropriada. |

## Checklist antes da aula

1. Rodar `notebooklm login` manualmente.
2. Confirmar `notebooklm list --json` sem erro.
3. Criar um notebook real de teste.
4. Adicionar uma fonte real e esperar status `ready`.
5. Reiniciar Claude Desktop.
6. Confirmar que `desktop-commander` aparece e lista arquivos reais.
7. Testar leitura de uma pasta real do vault Obsidian.
8. Ter um audio NotebookLM pre-gerado como fallback.
9. Ter uma fonte curta e uma nota curta para demo rapida.
10. Ter uma skill `second-brain-synthesizer` instalada e testada com 3 frases de gatilho.

## O que nao prometer

- Nao prometer que `auth check` prova conexao. Ele pode passar e o `list` falhar.
- Nao prometer `auth refresh`; o comando nao existe nesta versao.
- Nao prometer `login --browser chrome`; a flag nao existe nesta versao.
- Nao prometer que MCP sobe sem reiniciar Claude Desktop.
- Nao prometer privacidade/retencao alem do contrato real da conta usada.


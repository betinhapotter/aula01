---
name: notebooklm
description: >-
  Use when the user wants to work with Google NotebookLM — create notebooks, add
  sources (PDF, URL, text, YouTube, Google Drive), ask questions to a notebook,
  generate an Audio Overview (podcast), summaries/briefing docs, mind maps, or
  chat with a source-grounded notebook. Primary path is the `notebooklm` CLI
  (notebooklm-py) — fast and browser-free. Browser is only needed once, for login.
---

# NotebookLM

Drive Google NotebookLM from the command line. The **CLI is the primary path**
and needs **no browser** for day-to-day use. A browser opens only **once**, for
the initial Google login.

This skill works with **your own** NotebookLM account (notebooklm.google.com).

## First run: bootstrap (do this automatically if not set up)

1. **Is the CLI installed?**
   ```bash
   notebooklm --version
   ```

2. **Check local auth state (cookies only — does not prove live session):**
   ```bash
   notebooklm auth check
   ```

3. **Confirm the session is actually alive against the server:**
   ```bash
   notebooklm list --json
   ```
   `auth check` passing does NOT mean this will work — a valid local cookie
   can still return "Authentication expired or invalid" here. THIS is the
   real test.

4. **Login (only when `list --json` fails):**
   ```bash
   notebooklm login
   ```
   Opens a browser. Sign in, wait for the NotebookLM homepage to load, then
   go back to the terminal and press ENTER manually — the script won't
   detect it automatically. Non-interactive terminals abort here.

   Confirmed on v0.3.4 (2026-07-03): there is NO `--browser` flag and NO
   `auth refresh` command. If the session expires, `login` is the only path.

> Set `NB="$HOME/.notebooklm-venv/bin/notebooklm"` once, then use `$NB ...`.

## Essential commands

| Task | Command |
|------|---------|
| List your notebooks | `$NB list` |
| Create a notebook | `$NB create "Title"` |
| Set current notebook | `$NB use <partial-id>`  (or pass `-n <id>` per command) |
| Add a source (auto-detects url/file/youtube/text) | `$NB source add "<url\|path\|text>" -n <id>` |
| Add from Google Drive | `$NB source add-drive ... -n <id>` |
| List sources | `$NB source list -n <id>` |
| Ask a question | `$NB ask "your question" -n <id>` |
| Notebook summary | `$NB summary -n <id>` |
| Chat history | `$NB history -n <id>` |
| **Generate Audio Overview** | `$NB generate audio "optional focus" -n <id> [--format deep-dive\|brief\|critique\|debate] [--length short\|default\|long] [--language en\|pt-BR\|...]` |
| **Download audio** | `$NB download audio "<path.mp3>" -n <id>`  (defaults to latest) |
| Wait for an artifact | `$NB artifact wait -n <id>`  /  `$NB artifact poll` |
| Other artifacts | `$NB generate {mind-map\|report\|slide-deck\|flashcards\|quiz\|infographic\|data-table\|video} -n <id>` |

`-n` accepts **partial IDs** (e.g. `-n 1e6926`). Add `--json` for machine-readable
output when you need to parse results.

## Rules

1. **Audio Overview is asynchronous.** After `generate audio`, run `artifact wait`
   (or `poll`) before `download audio`. Large notebooks (~10 sources) can take
   **10–15 min**; small ones 3–7 min. Don't regenerate before it finishes.
2. Save downloaded files where the user expects (default: `~/Downloads/`).
3. To find a notebook's ID, run `$NB list` — never hardcode IDs.
4. If `notebooklm list --json` reports expired auth, re-run `notebooklm login`.
   Do not attempt `auth refresh`; it does not exist in v0.3.4.

## Notes & limitations (be honest with the user)

- Built on **notebooklm-py**, an *unofficial* library — it can break if Google
  changes its backend. Update with: `"$HOME/.notebooklm-venv/bin/pip" install -U
  notebooklm-py`.
- Works with **consumer** NotebookLM accounts. (Google's official *Enterprise*
  API exists but only covers NotebookLM Enterprise / Google Agentspace, not
  consumer accounts.)
- The session expires periodically — when it does, just re-run `login`.

## Browser fallback

If the CLI can't do something (a brand-new UI feature), fall back to Playwright
against https://notebooklm.google.com (notebook at `/notebook/[ID]`). Detailed
browser steps are in `workflows.md`.

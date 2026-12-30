# Shaar HaLashon — שַׁעַר הַלָּשׁוֹן

Static web application suite for Hebrew reading, vocabulary, roots, and classical text study.

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, and JavaScript (no build step, no framework, no custom backend server; hosted as static files / GitHub Pages).
- **State & Sync:** Browser `localStorage` for passwordless reader profiles and progress, with optional cross-device sync via a **Family Code** using Firebase Firestore REST (`reader-engine/sync-ui.js`).
- **CLI Tooling:** PowerShell scripts (`scripts/`) and Node.js (`vm` sandbox) for lexicon audits and word/passage testing.

## Folder Structure

- `index.html` — Main hub, profile switcher, and room launcher.
- `letter-playground/` — **Kids Playground** (Bubble Pop, Hungry Frog, Flip & Match, Flashlight Seek for Alphabet & Alephbet).
- `grade3-reading/` — **Story Explorer Club** (Starter to Grade 3 stories in English & Hebrew, quizzes, scramble, flashcards).
- `shoresh-lab/` — **Shoresh Lab** (50 Hebrew verbs: Time Machine, Shoresh Detective, Prefix Peeler).
- `adult-seforim/` — **Beit HaMidrash (`בֵּית הַמִּדְרָשׁ`)** (Rambam, Birkat HaMazon, Mesillat Yesharim — read, highlight, quiz, flashcards).
- `find-and-seek/` — **Find and Seek** (144 Hebrew nouns across Grocery Store & Family Home scenes).
- `reader-engine/` — Shared lexical engine, dictionaries, phrases, rich flashcards, profile core, and sync (`lexical-engine.js`, `reader-core.js`, `sync-ui.js`, `tests/`).
- `scripts/` — Validation and CLI testing scripts (`check-lexicon.ps1`, `check-roots.ps1`, `test-word.ps1`, `test-word.cmd`).
- `CONTENT_WORKFLOW.md` — Checklist for adding new texts, dictionary entries, and rich flashcards.
- `LEXICAL_ENGINE_SPEC.md` — Authoritative specification for the lexical, definition, and flashcard engine.

## Key Conventions

- **Lexicon Isolation:** Kids (`grade3-reading/`) and Adult (`adult-seforim/`) lexicons are strictly isolated and never read from or overwrite each other.
- **Nikudot & Accuracy:** Observed Hebrew tokens and *nikudot* are preserved; inferred matches (clitic splits, consonantal fallbacks) are labeled `≈ estimated`. Correctness beats coverage.
- **ID Stability:** Published `lex.*`, `root.*`, `sense.*`, `abbr.*`, and `phrase.*` IDs are never reused; renames/splits go in migrations.
- **Branching:** Develop changes on feature branches off `main` (e.g., `feat/...`) and run all checks before merging into `main`.

## Running the App & Tests

- **Run the App:** Serve the repository root with any static HTTP server (or open `index.html` in a browser).
- **Browser Tests & Inspector:** Open `reader-engine/tests/golden-tests.html` or `reader-engine/tests/inspector.html` in a browser.
- **Test a Word or Passage (CLI):**
  ```powershell
  .\scripts\test-word.ps1 "בַּר"
  .\scripts\test-word.ps1 "בִּנְיָן בָּרִיא עַל גַּבֵּי הַנָּהָר" -Book talmud-torah -Chapter 2 -Halachah 6
  ```
- **Run Lexicon & Root Audits:**
  ```powershell
  Invoke-Expression (Get-Content scripts\check-lexicon.ps1 -Raw -Encoding UTF8)
  Invoke-Expression (Get-Content scripts\check-roots.ps1 -Raw -Encoding UTF8)
  ```

# Shaar HaLashon — Lexical, Definition & Flashcard Engine Specification (Final)

> **Purpose:** Single authoritative blueprint for Shaar HaLashon's Hebrew dictionary, morphological lookup, phrase recognition, concordance, flashcards, and cloud sync. Once approved, this document will be committed to the repository root as `LEXICAL_ENGINE_SPEC.md` and followed as permanent law for all future changes.

---

## 1. Goal & Constraints

- **One Shared Engine (`reader-engine/`), Two Independent Apps:**
  1. **Kids App (`grade3-reading/` — Story Explorer Club):** Vocalized Grade 1–3 Hebrew stories with simple, child-friendly definitions.
  2. **Adult App (`adult-seforim/` — Beit Midrash):** Classical Jewish texts (*Mishneh Torah*, *Birkat HaMazon*, *Mesillat Yesharim*, plus live-fetched Sefaria chapters and future seforim). Every Hebrew word on the page is hover-translatable and clickable to save to flashcards.
- **Technical Environment:**
  - Static Vanilla JS, HTML, and CSS hosted on GitHub Pages (no custom backend server, no runtime AI or linguistic API).
  - No-password one-click profiles in `localStorage`, synced across devices via **Family Code** through Firebase Firestore REST (`reader-engine/sync-ui.js`).
  - Static JS lexicon files hold all authoritative linguistic data; user profiles store only lightweight references, SRS progress, and personal notes.
  - Nikudot can be toggled ON/OFF visually without losing vocalization data for lookups, phrases, or flashcards.
- **Guiding Principle:** **Correctness beats coverage.** Showing multiple candidates — or saying *"unresolved"* — is always better than displaying a confident wrong definition or invented root.

---

## 2. Permanent Invariants (Non-Negotiable Rules)

1. **The fundamental unit is a Lexical Entry (`lexemeId`), never a raw Hebrew spelling.**
2. **A root links lexemes and is not itself a dictionary entry.** Different binyanim (`לִלְמֹד` vs. `לְלַמֵּד`) and different parts of speech (`תַּלְמִיד`, `מְלַמֵּד`) stay separate lexemes linked by `rootId`. Loanwords, particles, proper nouns, and uncertain words legitimately have `rootId: null`.
3. **Homonymous roots receive separate IDs** (e.g., `root.b-r-a.1` *create* vs. `root.b-r-a.2` *healthy / strong / fat*; `root.a-n-h.1` *answer* vs. `root.a-n-h.2` *afflict / humble*).
4. **Kids and Adult lexicons are strictly isolated** and never read from or overwrite each other.
5. **The observed Hebrew token is immutable.** Original nikudot are preserved and never overwritten with a dictionary headword's vowels.
6. **Passage-specific meanings live in `CONTEXT_RULES` and never mutate general dictionary entries.**
7. **Anything inferred (clitic split, consonantal fallback) is visibly labeled `≈ estimated`.**
8. **A word inside a phrase can always be inspected and saved on its own** (as well as saving the full phrase).
9. **Flashcards store references to lexicon entries.** Copied word/meaning strings are strictly an offline/legacy fallback.
10. **Definitions stay concise and readable** (2–3 clear senses separated by `;` in tooltips; concise summarized sections on flashcards — no raw Jastrow/Klein dumps).
11. **A published ID is never reused.** Renames, merges, and splits are recorded permanently in `LEGACY_MIGRATIONS` / aliases.
12. **Hebrew and Aramaic stay distinct and clearly labeled.** Aramaic lexemes (`language: 'aramaic'`, ID prefix `lex.arc.*`) are never merged with Hebrew lexemes (`lex.he.*`) even when spelled identically (e.g. `בַּר` = Hebrew *grain / pure / outside* vs. Aramaic *son of*; `מָר` = Hebrew *bitter* vs. Aramaic *master / sir*). When a word matches both Hebrew and Aramaic candidates (or multiple meanings across both languages), the engine returns **all compatible candidates clearly tagged `[Hebrew]` / `[Aramaic]`** so the reader can decide which fits the passage.

---

## 3. Core Data Model

Derived fields (`unvocalized` keys, normalized matching keys, and root-family member lists) are **generated automatically at load time using the exact same normalization functions as page text**, eliminating manual duplication and drift.

### 3.1 Lexical Entry (`LEXEMES`)

```js
'lex.he.binyan': {
  id: 'lex.he.binyan',
  language: 'hebrew',              // 'hebrew' | 'aramaic'
  headword: {
    vocalized: 'בִּנְיָן'           // unvocalized & normalized keys generated at load time
  },
  spellings: ['בניין'],            // Optional ktiv male / orthographic variants
  partOfSpeech: 'noun',            // 'noun' | 'verb' | 'adj' | 'adv' | 'particle' | 'proper'
  binyan: null,                    // Verbs only: 'paal'|'nifal'|'piel'|'pual'|'hifil'|'hufal'|'hitpael'
  rootId: 'root.b-n-h',            // Nullable! null if loanword / particle / uncertain

  senses: [
    {
      id: 'sense.binyan.structure',
      gloss: 'building / physical structure',
      domain: ['general', 'halachah'],
      explanation: 'A constructed edifice, permanent structure, or bridge.'
    },
    {
      id: 'sense.binyan.construction',
      gloss: 'construction / rebuilding',
      domain: ['general', 'liturgy'],
      explanation: 'The act of building or rebuilding (e.g., בִּנְיַן יְרוּשָׁלַיִם).'
    },
    {
      id: 'sense.binyan.grammar',
      gloss: 'verb stem pattern (grammar)',
      domain: ['grammar'],
      explanation: 'One of the seven Hebrew verbal patterns in dikduk.'
    }
  ],

  // Verified inflected, construct, suffixed, pausal/article-shifted (e.g. הָאָרֶץ), or prefixed forms
  forms: [
    { vocalized: 'בִּנְיָן', grammar: 'm. sg.' },
    { vocalized: 'בִּנְיַן', grammar: 'construct (building of)' },
    { vocalized: 'לְבִנְיַן', grammar: 'prep. + construct (for the building of)' },
    { vocalized: 'בִּנְיָנוֹ', grammar: 'm. sg. + his/its' },
    { vocalized: 'בִּנְיָנִים', grammar: 'm. pl.' }
  ],

  // Reader-friendly summarized flashcard content (optional for simple function words)
  rich: {
    core: 'A building, physical structure, or the act of building/rebuilding.',
    biblical: 'Ezekiel 40–42 (the Temple edifice). In Halachah, a sturdy physical structure or bridge (בִּנְיָן בָּרִיא), rebuilding Jerusalem (בִּנְיַן יְרוּשָׁלַיִם), or a grammatical verb stem.',
    daily: [
      'בִּנְיַן מְגוּרִים — apartment building',
      'בִּנְיָן בָּרִיא — a sturdy, solidly built structure'
    ],
    extraRelated: ''               // Optional: ONLY for synonyms/cross-family words outside rootId
  },

  provenance: {
    source: 'curated-adult-core',
    status: 'reviewed'             // 'reviewed' ships as verified; 'draft' never ships; 'imported' labels as imported
  }
}
```

> **Pausal & Article Vowel Shifts:** Forms whose stem vowels shift under the definite article or in pause (e.g., `אֶרֶץ` → `הָאָרֶץ` / `בָּאָרֶץ`, `מֶלֶךְ` → `מָלֶךְ`) are **explicitly listed in `forms[]`** so they resolve cleanly at Tier 2 (`verified`) without relaxing the Vowel Compatibility Rule.

### 3.2 Root Family (`ROOTS`)

```js
'root.l-m-d': {
  id: 'root.l-m-d',
  radicals: ['ל', 'מ', 'ד'],
  display: 'ל–מ–ד',
  explanation: 'Learning, studying, training, and teaching.',
  status: 'reviewed'
  // Member lexeme list is auto-built at load time from every lexeme's rootId — zero drift!
}
```

### 3.3 Phrase (`PHRASES`)

```js
'phrase.al-gabei': {
  id: 'phrase.al-gabei',
  headword: 'עַל גַּבֵּי',
  gloss: 'on top of / over / upon',
  literal: 'upon the back/surface of',
  allowedLeadingClitics: ['ו', 'ש'],
  variants: [],                    // Optional verified variant forms
  notes: 'Standard Rabbinic preposition meaning directly on top of or spanning over.',
  status: 'reviewed'
}
```

### 3.4 Context Rule (`CONTEXT_RULES`)

```js
{
  id: 'ctx.tt2.6.binyan',
  scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 5 }, // 0-based halachah index
  targetToken: 'בִּנְיָן',
  occurrence: 1,                   // 1-based instance in the passage, or 'all'
  lexemeId: 'lex.he.binyan',
  preferredSenseId: 'sense.binyan.structure',
  note: 'Refers to a sturdy bridge/structure spanning a river.',
  status: 'reviewed'
}
```

### 3.5 Abbreviations (`ABBREVIATIONS`)

```js
'abbr.rambam': {
  id: 'abbr.rambam',
  headword: 'רַמְבַּ״ם',
  expansion: 'רַבֵּנוּ מֹשֶׁה בֶּן מַיְמוֹן',
  gloss: 'Rambam (Maimonides)',
  status: 'reviewed'
}
```

### 3.6 Imported Legacy Fallback Layer
- Existing ~4,200 flat adult entries (`hebrew-dict-rambam.js`, `hebrew-dict-library.js`, `hebrew-dict-sefaria.js`) remain loaded at lower priority than `reviewed` lexemes so **zero words break on Day 1**.
- Each imported entry receives a one-time generated, **frozen ID** (`imp.000001` … `imp.004200`) so flashcards can reference it stably and migrate cleanly to `lex.he.*` later via `LEGACY_MIGRATIONS`.

---

## 4. Text Processing, Normalization & Abbreviations

Both **page tokens** and **lexicon entries (at load time)** pass through the exact same normalization steps **in this exact order**:

1. **Sanitize Sefaria Artifacts:** Strip any HTML tags and the invisible Combining Grapheme Joiner (`\u034F`), which appears in Sefaria's vocalized Hebrew texts.
2. **Unicode NFC:** Normalize to NFC (`str.normalize('NFC')`).
3. **Preserve Raw Token:** Store the untouched original string in `dataset.vocal` (for rendering, flashcards, and concordance).
4. **Trim Edge Punctuation (matching only, geresh-safe):**
   - Strip surrounding punctuation (`.,!?;:()[]—–`, sof pasuq `׃` `\u05C3`, paseq `׀` `\u05C0`, and curly/double quotes `“”"`).
   - **Preserve a trailing geresh (`׳` or `'`)** unless the token begins with a matching opening single quote — so abbreviations like `וְכוּ׳`, `ה׳`, `א׳`, `וְכוּ'` are never destroyed before abbreviation lookup.
   - Normalize ASCII `'` / `"` inside/at the end of Hebrew abbreviations to match Hebrew `׳` / `״`.
5. **Split on Maqaf (`־` `U+05BE`) FIRST:** Always split maqaf **before** any mark-stripping regex (`U+05BE` lies inside `U+0591–U+05C7`, so stripping `U+0591–U+05C7` first silently deletes maqaf).
6. **Build Vocalized Key (`normalizeVocalized`):**
   - Remove **only** cantillation marks (`\u0591-\u05AF`), meteg (`\u05BD`), and rafe (`\u05BF`).
   - **Keep** vowels (`\u05B0-\u05BC`, `\u05C7`), dagesh/mapiq (`\u05BC`), and shin/sin dots (`\u05C1`, `\u05C2`).
7. **Build Consonantal Key (`normalizeConsonantal`):** Remove all remaining Hebrew marks (`\u0591-\u05BD`, `\u05BF`, `\u05C1-\u05C2`, `\u05C4-\u05C5`, `\u05C7`).

### Vowel Compatibility Rule (Prevents Homograph Corruption)
A consonantal match is allowed **only if no vowel or shin/sin mark present on the observed token contradicts the candidate form**:
- Missing marks on either side are allowed (unpointed text matches pointed lexemes).
- **Contradicting marks reject the match:** a token pointed `שֵׁכָר` (*strong drink*) can **never** fall back to `שָׂכָר` (*reward*), even if `שֵׁכָר` is not yet in `LEXEMES`.
- Explicit harmless allowances:
  - Dagesh lene differences on `בג״ד כפ״ת` letters (e.g., after prefixes).
  - Kamatz (`\u05B8`) vs. Kamatz Katan (`\u05C7`).

### Abbreviations Lookup (Runs Before General Clitic Peeling)
- Checked immediately when a token contains geresh (`׳`/`'`) or gershayim (`״`/`"`).
- First checks exact match in `ABBREVIATIONS`; if not exact, checks whether stripping a valid grammar-ordered clitic chain (e.g., `הָרַמְבַּ״ם`, `לָרַמְבַּ״ם`, `לְהָרַמְבַּ״ם`, `לַקב״ה`) leaves an exact hit in `ABBREVIATIONS`.
- Abbreviation tokens **never** fall through to general Hebrew word clitic peeling.

### Nikud Display Toggle
- Turning nikud OFF updates **only** `span.textContent` (display). Lookups, phrase matching, and flashcard saving always read `span.dataset.vocal`.

---

## 5. Complete Resolution Pipeline

### 5.1 Phrase Recognition (Runs Alongside Single-Word Lookup)
1. Scan each passage for 2–5 word spans, longest first, left to right, non-overlapping.
2. Allow only each phrase's explicit `allowedLeadingClitics` and `variants[]`, respecting the **Vowel Compatibility Rule**.
3. Curated distributive repetition constructions (`בְּכָל X וְX`) match explicitly; arbitrary repeated words are not blindly translated as *"each and every"*.
4. Matched tokens receive `.hw-phrase` + `data-phrase-id` while keeping their full individual word lookup intact.

### 5.2 Single-Word 7-Tier Lookup (`engine.analyzeWord(vocalToken, context)`)
**All whole-word matches (reviewed, then imported) are tried BEFORE any clitic splitting** so a prefix guess (e.g., `שֶׁ + בַּת`) can never beat a real whole word (`שַׁבָּת`).

Stop at the **first tier** with at least one match and return **all** matching candidates in that tier — **with one explicit exception:** if a Tier 2 or Tier 3 whole-word hit *also* has a valid Tier 5 reviewed clitic split, include that split as a secondary candidate.

| Tier | Source | Confidence Label |
|---|---|---|
| **1** | `CONTEXT_RULES` matching `(bookId, chapter, halachahIdx, occurrence)` | `verified` (passage sense) |
| **2** | `ABBREVIATIONS` (exact or clitic+exact) or `LEXEMES` headword / `forms[]`, exact vocalized whole word | `verified` (or `multiple` if 2+ lexemes share exact vocalization, e.g. `אַף`) |
| **3** | `LEXEMES` headword / `forms[]` / `spellings[]`, consonantal whole word passing **Vowel Compatibility Rule** | `estimated` (or `multiple` if 2+ candidates) |
| **4** | Imported entry (`imp.*`), whole word (passing compatibility rule if vocalized) | `imported` |
| **5** | `LEXEMES` headword / `forms[]` after valid clitic chain (exact vocalized stem first, then compatible consonantal stem; plausible clitic vowels) | `estimated` (or `multiple`) |
| **6** | Imported entry (`imp.*`) after valid clitic chain (passing compatibility rule; plausible clitic vowels) | `estimated` |
| **7** | No match | `unresolved` |

**Additional Tier Rules:**
- **Pre-verified prefixed forms:** Listing `לְבִנְיַן` or `הָאָרֶץ` in `forms[]` promotes it directly to Tier 2 (`verified`).
- **Maqaf compounds (`עַל־פִּי`):** First tried as a phrase; otherwise each hyphenated part runs through Tiers 1–7 independently so one unknown part never hides the known part.

### 5.3 Grammar-Ordered Clitic Chain
Clitics are parsed strictly in Hebrew grammatical slot order (at most one per slot):
1. Optional conjunction: `ו` *(plausible vowels: shva, patach, kamatz, chirik, segol, shuruk)*
2. Optional subordinator: `ש`, `כש`, `מש`, `לכש` *(plausible vowels on `ש`: segol, patach, kamatz, shva)*
3. Optional preposition: `ב`, `כ`, `ל`, `מ` *(plausible vowels: `ב/כ/ל` shva, patach, kamatz, chirik, segol — with patach/kamatz recognizing assimilated article `הַ`; `מ` chirik, tzere)*
4. Optional definite article: `ה` *(plausible vowels: patach, kamatz, segol)*
5. **Aramaic Clitic & Morphology Guard:** Aramaic `דְּ־` (*of / that*) is **strictly language-gated** — it may only split onto lexemes marked `language: 'aramaic'` (e.g. `דִּגְמָרָא`, `דִּשְׁמַיָּא`, `דְּבֵי`), never onto Hebrew lexemes and never in Tier 6 imported fallback. Aramaic emphatic `-א` forms (`גְּמָרָא`, `עָלְמָא`, `דִּינָא`, `שְׁמַיָּא`) are listed explicitly in `forms[]` and never stripped or confused with Hebrew feminine `-ה`. Naturalized Aramaic nouns used in Hebrew prose (e.g. `לַגְּמָרָא`) may still accept Hebrew clitics (`ו/ב/כ/ל/מ/ה/ש`).

**Validity guards:**
- Remaining stem must have **at least 2 letters** AND exist in the target lexicon tier (replaces the old `length >= 4` cap that blocked `בְּיָד`, `וְעַל`, `הַלֵּב`).
- Any vowel present on a peeled clitic must be in that clitic's plausible-vowel whitelist (if unpointed, allowed).
- Remaining stem must pass the **Vowel Compatibility Rule** against the candidate form.
- **No suffix peeling:** Suffixed forms resolve only when explicitly listed in `forms[]` or the imported layer.

### 5.4 Structured Result Object
```js
{
  observedForm: 'וּמִתַּלְמִידַי',
  surfaceMatch: 'exact-vocalized' | 'consonantal' | 'no-match',
  analysis: 'context-rule' | 'verified-form' | 'abbreviation' | 'clitic-split' | 'imported' | 'none',
  confidence: 'verified' | 'estimated' | 'imported' | 'multiple' | 'unresolved',
  senseResolution: 'passage-annotated' | 'single-sense' | 'multi-sense' | 'imported-gloss' | 'unresolved',
  candidates: [
    {
      targetId: 'lex.he.talmid',     // lex.* | abbr.* | imp.*
      senseId: null,                 // populated when passage-annotated or single-sense
      clitics: [{ form: 'וּ', label: 'and' }, { form: 'מִ', label: 'from' }],
      grammar: 'm. pl. + my'
    }
  ]
}
```

---

## 6. Reader Interface Behavior

- **Hover (desktop) / Tap (touch):** Shows vocalized headword, 2–3 concise senses separated by `;`, and verified root chip (only if `rootId !== null`).
- **Passage Sense:** Listed first with a highlight pill when Tier 1 matches.
- **Inside a Phrase:** Shows **Phrase meaning** above **Word meaning**, with two explicit buttons in the click popover: **`＋ הוֹסֵף מִלָּה` (Add Word)** and **`＋ הוֹסֵף בִּטּוּי` (Add Phrase)**.
- **Multiple Candidates (including Hebrew vs. Aramaic):** Shown numbered (`1.`, `2.`), with an explicit `[Hebrew]` / `[Aramaic]` language badge whenever candidates include Aramaic or span both languages; clicking lets the reader choose which candidate to save to flashcards.
- **Estimated Results:** Display a subtle `≈ estimated` pill + clitic breakdown (`וּ + מִ + ...`).
- **Unresolved Words:** Clearly state *"Unresolved term"* (no invented root) and still allow saving a `card:raw.*` card with a personal note.

---

## 7. Flashcards & Multi-Device Sync

### 7.1 Card IDs
- `card:<lexemeId>` — reviewed lexical entry (`card:lex.he.binyan`)
- `card:<phraseId>` — reviewed phrase (`card:phrase.al-gabei`)
- `card:<rootId>` — optional supplemental root-family card (`card:root.l-m-d`)
- `card:<abbrId>` — reviewed abbreviation (`card:abbr.rambam`)
- `card:imp.<n>` — imported legacy word (`card:imp.000412`)
- `card:raw.<vocalizedKey>` — unresolved word saved with personal note (the single exception to Invariant 1; can be linked to a lexeme later)

> **User Choice Rule:** An estimated or ambiguous result only becomes a `card:<lexemeId>` after the reader selects/confirms it.

### 7.2 Lightweight Synced Payload
```json
{
  "cardId": "card:lex.he.binyan",
  "type": "lexeme",
  "targetId": "lex.he.binyan",
  "senseIds": ["sense.binyan.structure"],
  "encounters": [
    { "form": "בִּנְיָן", "bookId": "talmud-torah", "chapter": 2, "halachahIdx": 5, "contextRuleId": "ctx.tt2.6.binyan" }
  ],
  "fallbackWord": "בִּנְיָן",
  "fallbackMeaning": "building / physical structure; construction / rebuilding",
  "addedAt": 1735430000000,
  "updatedAt": 1735430000000,
  "deletedAt": null,
  "srs": {
    "algorithm": "sm2",
    "repetitions": 2,
    "easeFactor": 2.5,
    "intervalDays": 3,
    "dueAt": 1735689200000,
    "lastReviewedAt": 1735430000000
  }
}
```
- **Firestore Document Size Guard:** `encounters[]` is deduplicated and capped at the **10 most recent encounters per card** so a single synced profile document stays tiny and can never approach Firestore's 1 MiB limit.

### 7.3 Safe Multi-Device Merge & Sync (Firestore REST + Family Code)
- **Merge by `cardId`:** Keep the SRS state with the newer `srs.lastReviewedAt`; union `senseIds[]` and deduplicate/cap `encounters[]` (max 10).
- **Deletion Tombstones (`deletedAt`):** Deleting a card stamps `deletedAt` instead of erasing the record from the sync map. **Only a newer `addedAt` (a deliberate re-add by the user) can undo `deletedAt`** — an offline review with a newer `lastReviewedAt` can **never** resurrect a deleted card.
- **Optimistic Concurrency:** Cloud saves perform read → merge → write with Firestore's `currentDocument.updateTime` precondition, retrying up to 2 times on conflict so simultaneous device syncs never clobber each other.
- **Personal Notes:** Stored independently in `adult.notes["fc:<cardId>"]` with per-key timestamps (never overwritten by dictionary upgrades).
- **Legacy Migration (`LEGACY_MIGRATIONS`):** Idempotent (safe to run repeatedly; an older device cannot revert it). Takes a local backup before migrating; ambiguous old cards stay readable and prompt the user to pick the right lexeme.
- **Family Code Privacy:** Existing Family Codes remain supported, plus a *"Generate Strong Family Code"* button (long random code) and Firestore security rules that block `list` on the sync collection (only direct doc read/write by hashed code). Keep children's personal details out of synced notes.

### 7.4 Card Front & Back
- **Front:** Vocalized headword, category badge (`מִלָּה` / `בִּטּוּי` / `שׁוֹרֶשׁ` / `רָאשֵׁי תֵּבוֹת`), and verified root badge (only if `rootId !== null`).
- **Back:** Core meaning + highlighted passage sense(s), forms encountered in text (`encounters[]`), Biblical & Rabbinic context, Daily & Modern usage, Related words (generated from `ROOTS[rootId]` + optional `extraRelated`), Live clickable library sources, and Personal Note (LTR/RTL toggle). Imported cards display only verified fields (never fabricated sections).

---

## 8. Cross-Book Concordance

- Scans bundled books (`seforim.js`, `more_seforim.js`) + cached Sefaria chapters (`bm_sefaria_cache_v2`, kept within `localStorage` quota limits).
- Clearly labels matches: **Same Word**, **Related Root Family**, or **Exact Phrase**.
- Displays up to 6 contextual snippets with `<mark>` highlighting; clicking opens that chapter, scrolls to the exact halachah, and pulses a gold highlight.
- Build an in-memory inverted index only if measured search time on a phone ever becomes noticeable.

---

## 9. Quality Checks & Golden Regression Suite

### 9.1 Automated Audit Script & Interactive Word Testers
- **Structural Audit (`scripts/check-lexicon.ps1`):**
  - Zero duplicate IDs; zero dangling `rootId`, `lexemeId`, `senseId`, `phraseId`, `abbrId`, or `alias` references.
  - Consonantal collision report for manual review.
  - Hygiene checks: broken Unicode / stray `U+034F`, stray trailing `"… of"` glosses on non-construct entries, zero Kids entries inside Adult lexicon files.
  - Separate coverage reporting: hover coverage %, reviewed lexeme %, and phrase coverage % per chapter.
  - *(Automated checks verify structure and hygiene; Hebrew & Aramaic linguistic accuracy always requires human review to earn `status: 'reviewed'`.)*
- **GUI Word Inspector (`reader-engine/tests/inspector.html`):** Interactive browser workbench to test any single Hebrew/Aramaic word or full passage (with optional Book/Chapter/Halachah context) and inspect Tier, Confidence, Language tags, Clitic splits, Candidates, Root family, Phrases, and Flashcard preview.
- **CLI Word Tester (`scripts/test-word.ps1`):** PowerShell command-line runner that invokes the real lexical engine on any word or sentence from the terminal (`.\scripts\test-word.ps1 "בַּר"`).

### 9.2 Golden Regression Tests (Built in Phase 1 — Run on Every Change)
1. `שָׂכָר` and `שֵׁכָר` create separate lexemes & flashcards; unpointed `שכר` shows both candidates.
2. A pointed homograph missing from `LEXEMES` does **not** borrow another homograph's meaning (Vowel Compatibility Rule).
3. In *Talmud Torah* 2:6 (`בִּנְיָן בָּרִיא עַל גַּבֵּי הַנָּהָר`), `עַל גַּבֵּי` is a phrase, `בִּנְיָן` = physical structure, and `בָּרִיא` = sturdy/strong (linked to `root.b-r-a.2`, never `root.b-r-a.1` *create*).
4. `לִלְמֹד`, `לְלַמֵּד`, and `תַּלְמִיד` are separate lexemes linked under `root.l-m-d`.
5. `וּמִתַּלְמִידַי` keeps its exact observed form and breaks down `וּ + מִ + תַּלְמִידַי`.
6. `לְבִנְיַן`, `בְּיָד`, and `וְעַל` resolve cleanly to reviewed lexemes.
7. `הָאָרֶץ` (article-shifted vowel) resolves to `אֶרֶץ` via `forms[]` at Tier 2 (`verified`).
8. Unpointed `שבת` (imported) resolves as *"Shabbat"* (Tier 4), never beaten by a Tier 5 clitic split `שֶׁ + בַּת` (*"that daughter"*).
9. `עַל־פִּי` survives normalization (maqaf split before mark stripping).
10. A word with meteg (`U+05BD`) or invisible `U+034F` matches the same word without them.
11. `וְכוּ׳`, `ה׳`, `רַשִׁ״י`, and `לְהָרַמְבַּ״ם` resolve cleanly via `ABBREVIATIONS` without trimming away geresh or running general clitic peeling.
12. `פְּרוֹזְדוֹר`, `לִיטְרָא`, and `הֶדְיוֹט` have `rootId: null` and rich word cards.
13. Clicking a word inside `בְּהֶבֶל פִּיהֶם` allows saving either the individual word or the full phrase.
14. An unknown word returns `unresolved` with no invented root (and can still be saved as `card:raw.*` with a note).
15. A deleted card stays deleted after a second device syncs — even if the second device reviewed it offline after the deletion (only a newer `addedAt` re-adds it).
16. Kids app (`grade3-reading/`) behaves identically to before with zero regressions.
17. **Hebrew vs. Aramaic Disambiguation:** `בַּר` and `מָר` return **both** Hebrew and Aramaic candidates clearly tagged by language (`hebrew` vs. `aramaic`) so the reader can decide; Aramaic words (`מַאי`, `גְּמָרָא`, `דִּשְׁמַיָּא`, `לֵית`) resolve as `aramaic` without Hebrew false-peeling; and Aramaic `דְּ־` never falsely peels onto a Hebrew lexeme.

---

## 10. 3-Phase Rollout Plan (Feature Branches First)

1. **Phase 1 — Foundation + Golden Tests (`feat/lexical-engine-v1`):**
   - Commit this spec to `LEXICAL_ENGINE_SPEC.md`.
   - Split `KidsLexicon` vs. `AdultLexicon`; assign frozen `imp.NNNNNN` IDs to the imported adult fallback layer.
   - Implement HTML/`U+034F`/NFC/geresh-safe/maqaf/meteg normalization (shared by both page text and lexicon loader), Vowel Compatibility Rule, `ABBREVIATIONS`, whole-word-first 7-tier resolution, grammar-ordered clitics with plausible-vowel whitelist, basic candidate picker, Word-vs-Phrase click buttons, `deletedAt` (`addedAt`-only resurrection) + `updateTime` + capped `encounters[]` sync safety, legacy card migration (with backup), and the **16 Golden Tests** from Day 1.
   - Author reviewed Lexemes, Roots, Phrases, and Context Rules for *Talmud Torah* Ch. 1–2, *Birkat HaMazon*, and *Mesillat Yesharim* Ch. 1.
2. **Phase 2 — Polish & Full Audit Tooling (`feat/lexical-engine-v2`):**
   - Polish multi-candidate disambiguation UI and build the full `scripts/check-lexicon.ps1` structural & coverage script.
3. **Phase 3 — Shelf-by-Shelf Reviewed Expansion (One Branch Per Book):**
   - Upgrade *Talmud Torah* Ch. 3–7, *Yesodei HaTorah* Ch. 1–2, *De'ot* Ch. 1–2, and *Teshuvah* Ch. 1–2 from `imported` to `reviewed` lexemes.

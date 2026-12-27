# Shaar HaLashon — Content & Flashcard Workflow Checklist

Follow these steps **every time** we add new texts to the library or add new roots/words to the flashcard engine:

---

## 1. Branch Rule (Always First)
- Create a new feature branch off `main` (e.g. `feat/new-sefer` or `feat/roots-batch-X`) before editing any files.
- Never push directly to `main` until all checks pass and the user approves merging.

---

## 2. Adding New Text / Chapters to the Library (`adult-seforim/`)
1. **Clean Translation (No Commentary Mixed In):**
   - When pulling from Sefaria or other sources, strip footnote/commentary tags (`.footnote-marker`, `.footnote`, `sup`) so only the pure translation appears under "Show Translation".
2. **100% Word-by-Word Dictionary Coverage:**
   - Extract every unique Hebrew word from the new text (bundled or Sefaria-fetched).
   - Verify every word resolves via `ReaderEngine.dict.lookupFull()` (either exact entry or valid prefix-peeling).
   - Add any missing base words to `reader-engine/hebrew-dict-sefaria.js` (avoiding duplicate prefix-only keys unless the prefix changes the meaning).
3. **Contextual Phrases & Idioms:**
   - Compare the Hebrew against the English translation for idioms, *semichut* (construct chains), and `X וְX` repetition patterns.
   - Add key phrases to `reader-engine/hebrew-phrases.js`.
4. **Accurate Section Labels:**
   - Set `book.unit` appropriately (`הֲלָכָה` only for Rambam; `בְּרָכָה` for blessings; `פִּסְקָה` for Mussar/prose, etc.).

---

## 3. Adding Roots / Words to Rich Flashcards (`reader-engine/hebrew-rich-cards.js`)
1. **Never Force a Root:**
   - Not every Hebrew word needs a root card! Standalone nouns, adjectives, loanwords, and derived terms whose meaning differs from the base verb (e.g. `בֹּרִי` *health/strength* vs `בָּרָא` *create*; `מְדִינָה` *province* vs `דִּין` *law*; `מָקוֹם` *place* vs `קָם` *rise*; `תַּלְמִיד` *student* vs `לָמַד` *learn*) must **NOT** be put in `matchTerms` of an unrelated verb root. Leave them as standalone word cards with their exact contextual definition.
2. **Consistent Nikudot & Filler-Only Deconstruction:**
   - Preserve 100% of the *nikudot* on the base word when peeling filler prefixes (`ו, ה, ב, ל, מ, כ, ש`) via `deconstructWord()`. Keep letters that belong to the word or change its part of speech.
3. **Verify Context & Homographs Against the Text:**
   - Check the word **in its exact sentence** (with *nikud*!) so unvocalized homographs (`שבע` *seven* vs *satisfied*; `שנה` *year* vs *review*; `בין` *between* vs *understand*; `בזה` *in this* vs *despise*; `שם` *name/there* vs *put*) never collide.
4. **Run the Automated Cross-Check Before Merging (`0` Mismatches Required):**
   - Run `Invoke-Expression (Get-Content scripts\check-roots.ps1 -Raw -Encoding UTF8)` to verify **0 duplicate `matchTerms`** and **0 semantic mismatches** between our dictionaries and every assigned root's `core` meaning, plus **0 unvocalized headwords**.
4. **Verify Syntax & Merge:**
   - Run delimiter balance checks on all edited `.js` files.
   - Push to the feature branch, review with the user, and merge into `main` only when approved.

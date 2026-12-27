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
1. **Deconstruct Filler Letters Only:**
   - Strip filler prefixes (`ו, ה, ב, ל, מ, כ, ש`), keeping letters that belong to the word or change its part of speech (noun ↔ verb).
2. **Verify Context & Root Against the Text:**
   - Check the word **in its exact sentence** (with *nikud*!) to make sure homographs (like `בֹּרִי` *health* `ב–ר–א` vs `בָּרִי` *clear* `ב–ר–ר`) are not assigned to the wrong root.
   - Verify all Biblical quotes, Rabbinic context, Daily Usage, and Related Words are accurate.
3. **Run the Automated Cross-Check Before Merging:**
   - Run `.\scripts\check-roots.ps1` to compare every word in `matchTerms` against its dictionary translation in `reader-engine/hebrew-dict*.js` and its assigned root's `core` meaning.
   - Fix any flagged mismatch or homograph collision before pushing/merging.
4. **Verify Syntax & Merge:**
   - Run delimiter balance checks on all edited `.js` files.
   - Push to the feature branch, review with the user, and merge into `main` only when approved.

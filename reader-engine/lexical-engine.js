(function () {
  // =========================================================================
  // Shaar HaLashon — Lexical Engine Core (LEXICAL_ENGINE_SPEC.md)
  // Static, offline-first Hebrew lexical, morphological & flashcard engine.
  // =========================================================================

  // Hebrew Unicode ranges:
  // Cantillation: \u0591-\u05AF
  // Vowels: \u05B0-\u05BB, \u05C7 (kamatz katan)
  // Dagesh/Mapiq/Shuruk: \u05BC
  // Meteg: \u05BD  |  Maqaf: \u05BE  |  Rafe: \u05BF  |  Paseq: \u05C0
  // Shin dot: \u05C1  |  Sin dot: \u05C2  |  Sof pasuq: \u05C3
  // Upper/Lower dots: \u05C4-\u05C5

  const RE_HTML = /<[^>]*>/g;
  const RE_CGJ = /\u034F/g;
  const RE_CANT_METEG_RAFE = /[\u0591-\u05AF\u05BD\u05BF]/g;
  const RE_ALL_MARKS_KEEP_MAQAF = /[\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7]/g;
  const RE_VOWEL_CHAR = /[\u05B0-\u05BB\u05C7]/;
  const RE_SHIN_DOT = /[\u05C1\u05C2]/;
  const BEGADKEFAT = new Set(['ב', 'ג', 'ד', 'כ', 'פ', 'ת']);

  // 1. Strip HTML + invisible Combining Grapheme Joiner (U+034F from Sefaria) + Unicode NFC
  function sanitizeRaw(str) {
    if (str == null) return '';
    let s = String(str).replace(RE_HTML, '').replace(RE_CGJ, '');
    if (typeof s.normalize === 'function') s = s.normalize('NFC');
    return s;
  }

  // 2. Geresh-safe edge punctuation trimming (for matching only — never mutates raw token!)
  // Preserves trailing geresh (׳ or ') unless the token starts with a matching opening single quote.
  function trimEdgePunct(str) {
    let s = sanitizeRaw(str).trim();
    if (!s) return '';

    // Check if wrapped in matching single quotes ('word' or ‘word’)
    const startsSingle = /^['‘‚]/.test(s);
    const endsSingle = /['’]$/.test(s);
    if (startsSingle && endsSingle && s.length > 2) {
      s = s.slice(1, -1);
    }

    // Strip leading punctuation (quotes, parens, brackets, dashes, paseq)
    s = s.replace(/^[“”"„«»(\[{\u05C0—–\-.,!?;:]+/, '');

    // Strip trailing punctuation EXCEPT geresh (׳) and apostrophe (') when after a Hebrew letter
    // First strip non-geresh trailing punctuation
    s = s.replace(/[“”"„«»)\]}\u05C0\u05C3—–\-.,!?;:]+$/, '');
    // If trailing single quote isn't immediately after a Hebrew letter/mark (e.g. non-abbreviation), strip
    if (/['’]$/.test(s) && !/[\u05D0-\u05EA][\u0591-\u05C7]*['’]$/.test(s)) {
      s = s.replace(/['’]+$/, '');
    }

    // Normalize ASCII ' / " inside or at end of Hebrew abbreviation tokens to Hebrew ׳ / ״
    // ONLY treat internal quote as gershayim when immediately before the LAST Hebrew letter (e.g. רש״י, רמב״ם)!
    // If a quote sits right after a 1-letter clitic before a 2+ letter word (e.g. וּ״שְׁמַע), it is an opening quote -> strip it!
    if (/[\u05D0-\u05EA]/.test(s)) {
      s = s.replace(/^([\u05D0-\u05EA][\u0591-\u05C7]*)["”\u05F4]([\u05D0-\u05EA][\u0591-\u05C7]*[\u05D0-\u05EA])/, '$1$2');
      // Internal double-quote immediately before final Hebrew letter -> gershayim ״
      s = s.replace(/([\u05D0-\u05EA][\u0591-\u05C7]*)["”]([\u05D0-\u05EA][\u0591-\u05C7]*)$/, '$1\u05F4$2');
      // Trailing single-quote after Hebrew letter -> geresh ׳
      s = s.replace(/([\u05D0-\u05EA][\u0591-\u05C7]*)['’]$/g, '$1\u05F3');
    }

    return s.trim();
  }

  // 3. Split on maqaf (U+05BE) BEFORE any mark stripping!
  function splitMaqaf(str) {
    const t = trimEdgePunct(str);
    if (!t) return [];
    if (t.indexOf('\u05BE') < 0) return [t];
    return t.split('\u05BE').map((p) => trimEdgePunct(p)).filter(Boolean);
  }

  // 4. Vocalized matching key: removes cantillation (U+0591-05AF), meteg (U+05BD), rafe (U+05BF);
  //    preserves vowels, dagesh, shin/sin dots, and geresh/gershayim.
  function normalizeVocalized(str) {
    return trimEdgePunct(str).replace(RE_CANT_METEG_RAFE, '');
  }

  // 5. Consonantal key: strips all Hebrew diacritics while preserving maqaf (if any) & geresh/gershayim.
  function normalizeConsonantal(str) {
    return trimEdgePunct(str).replace(RE_ALL_MARKS_KEEP_MAQAF, '');
  }

  // Visual nikud strip for display-only toggle (never removes maqaf!)
  function stripNiqqudDisplay(str) {
    if (!str) return '';
    return sanitizeRaw(str).replace(RE_ALL_MARKS_KEEP_MAQAF, '');
  }

  // Split vocalized Hebrew word into consonant + marks clusters (preserves ׳/״ on letter cluster)
  function splitClusters(vocalWord) {
    const w = normalizeVocalized(vocalWord);
    const out = [];
    const re = /([\u05D0-\u05EA])([\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7]*)/g;
    let m;
    while ((m = re.exec(w)) !== null) {
      const letter = m[1];
      const marks = m[2] || '';
      const shinMatch = marks.match(RE_SHIN_DOT);
      const hasDagesh = marks.indexOf('\u05BC') >= 0;
      const vowels = [];
      for (let i = 0; i < marks.length; i++) {
        const ch = marks[i];
        if (RE_VOWEL_CHAR.test(ch)) {
          // Normalize Kamatz Katan (\u05C7) to Kamatz (\u05B8)
          vowels.push(ch === '\u05C7' ? '\u05B8' : ch);
        }
      }
      // Special case: vav + dagesh (\u05BC) with no other vowel = shuruk
      const isShuruk = letter === 'ו' && hasDagesh && vowels.length === 0;
      out.push({
        full: m[0],
        letter,
        marks,
        vowels,
        vowelKey: isShuruk ? 'shuruk' : vowels.join(''),
        shinDot: shinMatch ? shinMatch[0] : '',
        hasDagesh
      });
    }
    return out;
  }

  // Vowel Compatibility Rule (Spec Section 4):
  // A consonantal match is allowed ONLY if no mark on the token contradicts the candidate form.
  // Missing marks on either side are fine. Dagesh lene on begadkefat & kamatz/kamatz-katan are harmless.
  function isVowelCompatible(tokenVocal, candVocal) {
    const tc = splitClusters(tokenVocal);
    const cc = splitClusters(candVocal);
    if (tc.length !== cc.length || tc.length === 0) return false;
    for (let i = 0; i < tc.length; i++) {
      const a = tc[i];
      const b = cc[i];
      if (a.letter !== b.letter) return false;
      // Shin vs Sin dot contradiction
      if (a.shinDot && b.shinDot && a.shinDot !== b.shinDot) return false;
      // Vowel contradiction (both have a vowel mark and they differ)
      if (a.vowelKey && b.vowelKey && a.vowelKey !== b.vowelKey) return false;
      // Non-begadkefat shuruk/dagesh check: if vav is shuruk on one and has a vowel on other, already caught above
      // Begadkefat dagesh lene differences are explicitly allowed!
      if (!BEGADKEFAT.has(a.letter) && a.letter === 'ו') {
        // vav cholam (\u05B9) vs shuruk already caught by vowelKey
      }
    }
    return true;
  }

  // Check whether token has any Hebrew vowel or shin/sin marks
  function hasPointing(str) {
    return /[\u05B0-\u05BC\u05C1\u05C2\u05C7]/.test(str || '');
  }

  function hasAbbrevMark(str) {
    const t = trimEdgePunct(str);
    return t.indexOf('\u05F3') >= 0 || t.indexOf('\u05F4') >= 0;
  }

  // =========================================================================
  // Grammar-Ordered Clitic Chain Parser (Spec Section 5.3)
  // Slot 1: ו
  // Slot 2: ש | כש | מש | לכש
  // Slot 3: ב | כ | ל | מ
  // Slot 4: ה
  // =========================================================================
  const CLITIC_VOWEL_OK = {
    'ו': new Set(['', '\u05B0', '\u05B7', '\u05B8', '\u05B4', '\u05B6', 'shuruk']),
    'ש': new Set(['', '\u05B6', '\u05B7', '\u05B8', '\u05B0']),
    'ב': new Set(['', '\u05B0', '\u05B7', '\u05B8', '\u05B4', '\u05B6']),
    'כ': new Set(['', '\u05B0', '\u05B7', '\u05B8', '\u05B4', '\u05B6']),
    'ל': new Set(['', '\u05B0', '\u05B7', '\u05B8', '\u05B4', '\u05B6']),
    'מ': new Set(['', '\u05B4', '\u05B5', '\u05B6']),
    'ה': new Set(['', '\u05B7', '\u05B8', '\u05B6']),
    'ד': new Set(['', '\u05B0', '\u05B4', '\u05B7'])
  };

  function isPlausibleCliticCluster(cl, letter) {
    const ok = CLITIC_VOWEL_OK[letter];
    if (!ok) return false;
    if (!cl.vowelKey) return true;
    return ok.has(cl.vowelKey);
  }

  function cliticLabelFor(letter, cl) {
    if (letter === 'ו') return { label: 'and', en: 'and ' };
    if (letter === 'ש') return { label: 'that / who', en: 'that ' };
    if (letter === 'ה') return { label: 'the', en: 'the ' };
    if (letter === 'ד') return { label: 'of / that (Aram.)', en: 'that ' };
    const hasArt = cl && (cl.vowelKey === '\u05B7' || cl.vowelKey === '\u05B8');
    if (letter === 'ב') return { label: hasArt ? 'in the' : 'in / with', en: hasArt ? 'in the ' : 'in/with ' };
    if (letter === 'כ') return { label: hasArt ? 'like the' : 'like / as', en: hasArt ? 'like the ' : 'like ' };
    if (letter === 'ל') return { label: hasArt ? 'to the' : 'to / for', en: hasArt ? 'to the ' : 'to/for ' };
    if (letter === 'מ') return { label: 'from', en: 'from ' };
    return { label: '', en: '' };
  }

  function parseCliticChains(vocalWord, opts) {
    const allowAramaic = Boolean(opts && opts.allowAramaic);
    const minStem = (opts && opts.minStem) || 2;
    const clusters = splitClusters(vocalWord);
    if (clusters.length <= minStem) return [];

    const results = [];
    const seen = new Set();

    function addChain(clitics, nextIdx) {
      if (!clitics.length) return;
      const rest = clusters.slice(nextIdx);
      if (rest.length < minStem) return;
      const stemVocal = rest.map((c) => c.full).join('');
      const stemPlain = rest.map((c) => c.letter).join('');
      const sig = clitics.map((x) => x.letter).join('') + '|' + stemPlain;
      if (seen.has(sig)) return;
      seen.add(sig);
      results.push({
        clitics,
        stemVocal,
        stemPlain,
        prefixEn: clitics.map((x) => x.en).join(''),
        prefixSummary: clitics.map((x) => `${x.form} (${x.label})`).join(' + ')
      });
    }

    // Recursive slot walker: slot 1 (ו) -> slot 2 (ש/כש/מש/לכש/ד) -> slot 3 (ב/כ/ל/מ) -> slot 4 (ה)
    function walk(idx, slot, acc, hadAssimilatedArt) {
      if (acc.length > 0) addChain(acc, idx);
      if (idx >= clusters.length - minStem) return;
      const c = clusters[idx];

      // Slot 1: ו
      if (slot <= 1 && c.letter === 'ו' && isPlausibleCliticCluster(c, 'ו')) {
        const info = cliticLabelFor('ו', c);
        walk(idx + 1, 2, acc.concat([{ form: c.full, letter: 'ו', label: info.label, en: info.en }]), false);
      }

      // Slot 2: לכש, כש, מש, ש (and Aramaic ד)
      if (slot <= 2) {
        // 3-letter subordinator: לכש
        if (idx + 3 <= clusters.length - minStem &&
            clusters[idx].letter === 'ל' && clusters[idx + 1].letter === 'כ' && clusters[idx + 2].letter === 'ש' &&
            isPlausibleCliticCluster(clusters[idx], 'ל') &&
            isPlausibleCliticCluster(clusters[idx + 1], 'כ') &&
            isPlausibleCliticCluster(clusters[idx + 2], 'ש')) {
          const form = clusters[idx].full + clusters[idx + 1].full + clusters[idx + 2].full;
          walk(idx + 3, 3, acc.concat([{ form, letter: 'לכש', label: 'when', en: 'when ' }]), false);
        }
        // 2-letter subordinators: כש, מש
        if (idx + 2 <= clusters.length - minStem &&
            (clusters[idx].letter === 'כ' || clusters[idx].letter === 'מ') && clusters[idx + 1].letter === 'ש' &&
            isPlausibleCliticCluster(clusters[idx], clusters[idx].letter) &&
            isPlausibleCliticCluster(clusters[idx + 1], 'ש')) {
          const two = clusters[idx].letter + 'ש';
          const form = clusters[idx].full + clusters[idx + 1].full;
          const lbl = two === 'כש' ? { label: 'when', en: 'when ' } : { label: 'from when / once', en: 'once ' };
          walk(idx + 2, 3, acc.concat([{ form, letter: two, label: lbl.label, en: lbl.en }]), false);
        }
        // 1-letter subordinator: ש (or Aramaic ד)
        if (c.letter === 'ש' && isPlausibleCliticCluster(c, 'ש')) {
          const info = cliticLabelFor('ש', c);
          walk(idx + 1, 3, acc.concat([{ form: c.full, letter: 'ש', label: info.label, en: info.en }]), false);
        }
        if (allowAramaic && c.letter === 'ד' && isPlausibleCliticCluster(c, 'ד')) {
          const info = cliticLabelFor('ד', c);
          walk(idx + 1, 3, acc.concat([{ form: c.full, letter: 'ד', label: info.label, en: info.en }]), false);
        }
      }

      // Slot 3: ב, כ, ל, מ
      if (slot <= 3 && (c.letter === 'ב' || c.letter === 'כ' || c.letter === 'ל' || c.letter === 'מ') && isPlausibleCliticCluster(c, c.letter)) {
        const info = cliticLabelFor(c.letter, c);
        const assim = (c.letter !== 'מ') && (c.vowelKey === '\u05B7' || c.vowelKey === '\u05B8');
        walk(idx + 1, 4, acc.concat([{ form: c.full, letter: c.letter, label: info.label, en: info.en }]), assim);
      }

      // Slot 4: ה (allow after מ, ו, ש, or after לְ/בְּ/כְּ with shva/unpointed — not after assimilated patach/kamatz)
      if (slot <= 4 && !hadAssimilatedArt && c.letter === 'ה' && isPlausibleCliticCluster(c, 'ה')) {
        const info = cliticLabelFor('ה', c);
        walk(idx + 1, 5, acc.concat([{ form: c.full, letter: 'ה', label: info.label, en: info.en }]), false);
      }
    }

    walk(0, 1, [], false);
    // Prefer shorter clitic chains first
    results.sort((a, b) => a.clitics.length - b.clitics.length);
    return results;
  }

  // =========================================================================
  // Engine Factory: ReaderEngine.create({ profile, ... })
  // =========================================================================
  function create(config) {
    const cfg = config || {};
    const profile = cfg.profile || 'adult';

    // Isolated registries (Kids and Adult never read from each other!)
    const lexemesById = Object.create(null);
    const rootsById = Object.create(null);
    const rootMembers = Object.create(null); // rootId -> [lexemeId, ...] auto-built from lexeme.rootId!
    const phrasesById = Object.create(null);
    const abbrevById = Object.create(null);
    const importedById = Object.create(null);
    const contextRules = [];
    const migrations = Object.assign(Object.create(null), cfg.migrations || {});

    // Normalized indexes (built through the EXACT same normalization as page text!)
    const lexByVocal = Object.create(null);      // vocalKey -> [{ lexeme, form, grammar }]
    const lexByCons = Object.create(null);       // consKey  -> [{ lexeme, form, grammar, vocalized }]
    const abbrevByVocal = Object.create(null);   // vocalKey -> [abbr]
    const abbrevByCons = Object.create(null);    // consKey  -> [abbr]
    const impByVocal = Object.create(null);      // vocalKey -> [imp]
    const impByCons = Object.create(null);       // consKey  -> [imp]
    const phrasesByLen = { 2: [], 3: [], 4: [], 5: [] };

    function pushIdx(map, key, val) {
      if (!key) return;
      if (!map[key]) map[key] = [];
      map[key].push(val);
    }

    // 1. Register Roots
    Object.keys(cfg.roots || {}).forEach((k) => {
      const r = cfg.roots[k];
      if (!r || r.status === 'draft') return;
      const copy = Object.assign({}, r);
      rootsById[copy.id] = copy;
      rootMembers[copy.id] = [];
    });

    // 2. Register Lexemes (only 'reviewed' ship as verified; 'draft' never ships!)
    Object.keys(cfg.lexemes || {}).forEach((k) => {
      const raw = cfg.lexemes[k];
      if (!raw || raw.status === 'draft' || (raw.provenance && raw.provenance.status === 'draft')) return;
      const status = (raw.provenance && raw.provenance.status) || raw.status || 'reviewed';
      if (status !== 'reviewed') return;

      const headVocal = normalizeVocalized(raw.headword && raw.headword.vocalized ? raw.headword.vocalized : raw.headword);
      const headCons = normalizeConsonantal(headVocal);
      const lex = Object.assign({}, raw, {
        headword: { vocalized: headVocal, unvocalized: headCons },
        senses: Array.isArray(raw.senses) ? raw.senses.slice() : [],
        forms: Array.isArray(raw.forms) ? raw.forms.slice() : [],
        spellings: Array.isArray(raw.spellings) ? raw.spellings.slice() : []
      });
      lexemesById[lex.id] = lex;

      // Auto-populate root family member list from rootId (zero drift!)
      if (lex.rootId && rootMembers[lex.rootId]) {
        rootMembers[lex.rootId].push(lex.id);
      }

      // Index headword
      const seenVocal = new Set();
      const seenCons = new Set();

      function indexForm(vocal, grammar) {
        const vk = normalizeVocalized(vocal);
        const ck = normalizeConsonantal(vocal);
        if (vk && !seenVocal.has(vk)) {
          seenVocal.add(vk);
          pushIdx(lexByVocal, vk, { lexeme: lex, vocalized: vk, grammar: grammar || '' });
        }
        if (ck) {
          // Keep each distinct vocalized form under consKey so compatibility check can test all forms!
          const ckSig = ck + '|' + vk;
          if (!seenCons.has(ckSig)) {
            seenCons.add(ckSig);
            pushIdx(lexByCons, ck, { lexeme: lex, vocalized: vk, grammar: grammar || '' });
          }
        }
      }

      indexForm(headVocal, lex.partOfSpeech || '');
      lex.forms.forEach((f) => {
        if (!f) return;
        const fv = typeof f === 'string' ? f : f.vocalized;
        const fg = typeof f === 'string' ? '' : (f.grammar || '');
        if (fv) indexForm(fv, fg);
      });
      lex.spellings.forEach((sp) => {
        if (!sp) return;
        const ck = normalizeConsonantal(sp);
        if (ck) {
          const sig = ck + '|';
          if (!seenCons.has(sig)) {
            seenCons.add(sig);
            pushIdx(lexByCons, ck, { lexeme: lex, vocalized: '', grammar: 'alt. spelling' });
          }
        }
      });
    });

    // 3. Register Abbreviations
    Object.keys(cfg.abbreviations || {}).forEach((k) => {
      const a = cfg.abbreviations[k];
      if (!a || a.status === 'draft') return;
      const vk = normalizeVocalized(a.headword);
      const ck = normalizeConsonantal(a.headword);
      const copy = Object.assign({}, a, { headword: vk, unvocalized: ck });
      abbrevById[copy.id] = copy;
      pushIdx(abbrevByVocal, vk, copy);
      pushIdx(abbrevByCons, ck, copy);
      (a.variants || []).forEach((v) => {
        pushIdx(abbrevByVocal, normalizeVocalized(v), copy);
        pushIdx(abbrevByCons, normalizeConsonantal(v), copy);
      });
    });

    // 4. Register Phrases (2–5 words)
    Object.keys(cfg.phrases || {}).forEach((k) => {
      const p = cfg.phrases[k];
      if (!p || p.status === 'draft') return;
      const copy = Object.assign({}, p);
      phrasesById[copy.id] = copy;

      const allForms = [p.headword].concat(Array.isArray(p.variants) ? p.variants : []);
      allForms.forEach((formStr) => {
        if (!formStr) return;
        const rawWords = sanitizeRaw(formStr).split(/\s+/).filter(Boolean);
        // Also support maqaf phrases (e.g. עַל־פִּי -> 2 tokens)
        const flatWords = [];
        rawWords.forEach((rw) => {
          splitMaqaf(rw).forEach((part) => flatWords.push(part));
        });
        const len = flatWords.length;
        if (len >= 2 && len <= 5) {
          phrasesByLen[len].push({
            phrase: copy,
            vocalWords: flatWords.map(normalizeVocalized),
            consWords: flatWords.map(normalizeConsonantal),
            allowedClitics: Array.isArray(p.allowedLeadingClitics) ? p.allowedLeadingClitics : []
          });
        }
      });
    });

    // 5. Register Context Rules
    (cfg.contextRules || []).forEach((cr) => {
      if (!cr || cr.status === 'draft') return;
      contextRules.push(Object.assign({}, cr, {
        targetVocal: normalizeVocalized(cr.targetToken),
        targetCons: normalizeConsonantal(cr.targetToken)
      }));
    });

    // 6. Register Imported Fallback Entries (frozen imp.NNNNNN IDs)
    // Entries marked superseded: true remain resolvable by ID for legacy cards, but do not intercept new lookups.
    Object.keys(cfg.imported || {}).forEach((id) => {
      const item = cfg.imported[id];
      if (!item || !item.word || !item.gloss) return;
      const vk = normalizeVocalized(item.word);
      const ck = normalizeConsonantal(item.word);
      const rec = {
        id,
        word: vk,
        unvocalized: ck,
        gloss: item.gloss,
        hasVowels: hasPointing(vk),
        superseded: Boolean(item.superseded),
        status: 'imported'
      };
      importedById[id] = rec;
      if (!rec.superseded) {
        if (rec.hasVowels) pushIdx(impByVocal, vk, rec);
        pushIdx(impByCons, ck, rec);
      }
    });

    // =========================================================================
    // Helper: Resolve any targetId -> unified display metadata
    // =========================================================================
    function resolveTarget(targetId, preferredSenseId) {
      if (!targetId) return null;
      if (lexemesById[targetId]) {
        const lex = lexemesById[targetId];
        const sense = preferredSenseId ? lex.senses.find((s) => s.id === preferredSenseId) : null;
        const root = lex.rootId ? rootsById[lex.rootId] : null;
        const glosses = lex.senses.map((s) => s.gloss);
        return {
          kind: 'lexeme',
          id: lex.id,
          language: lex.language || 'hebrew',
          headword: lex.headword.vocalized,
          partOfSpeech: lex.partOfSpeech,
          binyan: lex.binyan || null,
          root: root ? { id: root.id, display: root.display, explanation: root.explanation } : null,
          preferredSense: sense || null,
          senses: lex.senses,
          tooltipGloss: sense
            ? sense.gloss
            : glosses.slice(0, 3).join('; '),
          rich: lex.rich || null,
          lexeme: lex,
          status: 'reviewed'
        };
      }
      if (abbrevById[targetId]) {
        const ab = abbrevById[targetId];
        return {
          kind: 'abbreviation',
          id: ab.id,
          language: ab.language || 'hebrew',
          headword: ab.headword,
          expansion: ab.expansion || '',
          root: null,
          senses: [{ id: ab.id + '.s1', gloss: ab.gloss, explanation: ab.expansion || '' }],
          tooltipGloss: ab.gloss,
          rich: ab.expansion ? { core: ab.gloss, biblical: 'Abbreviation for: ' + ab.expansion, daily: [] } : null,
          status: 'reviewed'
        };
      }
      if (importedById[targetId]) {
        const imp = importedById[targetId];
        return {
          kind: 'imported',
          id: imp.id,
          language: imp.language || 'hebrew',
          headword: imp.word,
          root: null,
          senses: [{ id: imp.id + '.s1', gloss: imp.gloss }],
          tooltipGloss: imp.gloss,
          rich: null,
          status: 'imported'
        };
      }
      if (phrasesById[targetId]) {
        const ph = phrasesById[targetId];
        return {
          kind: 'phrase',
          id: ph.id,
          headword: ph.headword,
          root: null,
          senses: [{ id: ph.id + '.s1', gloss: ph.gloss, explanation: ph.notes || '' }],
          tooltipGloss: ph.gloss,
          literal: ph.literal || '',
          notes: ph.notes || '',
          status: 'reviewed'
        };
      }
      if (rootsById[targetId]) {
        const rt = rootsById[targetId];
        return {
          kind: 'root',
          id: rt.id,
          headword: rt.display,
          root: { id: rt.id, display: rt.display, explanation: rt.explanation },
          tooltipGloss: rt.explanation,
          status: 'reviewed'
        };
      }
      return null;
    }

    function getRootMembers(rootId) {
      return (rootMembers[rootId] || []).map((id) => lexemesById[id]).filter(Boolean);
    }

    // =========================================================================
    // Abbreviation Matcher (exact or valid clitic chain + exact abbreviation)
    // =========================================================================
    function matchAbbreviation(vocalToken) {
      if (!hasAbbrevMark(vocalToken)) return null;
      const vk = normalizeVocalized(vocalToken);
      const ck = normalizeConsonantal(vocalToken);

      // 1. Exact vocalized or compatible consonantal abbreviation
      if (abbrevByVocal[vk]) {
        return {
          surfaceMatch: 'exact-vocalized',
          analysis: 'abbreviation',
          confidence: abbrevByVocal[vk].length > 1 ? 'multiple' : 'verified',
          candidates: abbrevByVocal[vk].map((ab) => ({
            targetId: ab.id,
            senseId: null,
            clitics: [],
            grammar: 'abbreviation'
          }))
        };
      }
      if (abbrevByCons[ck]) {
        const compat = abbrevByCons[ck].filter((ab) => isVowelCompatible(vk, ab.headword));
        if (compat.length) {
          return {
            surfaceMatch: hasPointing(vk) ? 'exact-vocalized' : 'consonantal',
            analysis: 'abbreviation',
            confidence: compat.length > 1 ? 'multiple' : 'verified',
            candidates: compat.map((ab) => ({
              targetId: ab.id,
              senseId: null,
              clitics: [],
              grammar: 'abbreviation'
            }))
          };
        }
      }

      // 2. Grammar-ordered clitic chain (e.g. לְהָרַמְבַּ״ם, הָרַמְבַּ״ם, לַקב״ה) + exact abbreviation
      // Split clusters ignoring geresh/gershayim on the tail by peeling leading clitic letters manually
      const mLead = vk.match(/^((?:[\u05D0-\u05EA][\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7]*){1,3})(.*)$/);
      if (mLead) {
        // Test peeling 1..3 leading clusters via parseCliticChains on a proxy without ׳/״
        const bareProxy = vk.replace(/[\u05F3\u05F4]/g, '');
        const chains = parseCliticChains(bareProxy, { minStem: 1 });
        for (let i = 0; i < chains.length; i++) {
          const ch = chains[i];
          const prefixLen = ch.clitics.reduce((sum, x) => sum + x.form.length, 0);
          const tail = vk.slice(prefixLen);
          if (!hasAbbrevMark(tail)) continue;
          const tailCk = normalizeConsonantal(tail);
          const hits = abbrevByCons[tailCk];
          if (hits && hits.length) {
            const compat = hits.filter((ab) => isVowelCompatible(tail, ab.headword));
            if (compat.length) {
              return {
                surfaceMatch: 'exact-vocalized',
                analysis: 'abbreviation',
                confidence: compat.length > 1 ? 'multiple' : 'verified',
                candidates: compat.map((ab) => ({
                  targetId: ab.id,
                  senseId: null,
                  clitics: ch.clitics,
                  grammar: 'clitic + abbreviation'
                }))
              };
            }
          }
        }
      }

      // Abbreviation token not in table — return unresolved (NEVER run general word clitic peeler!)
      return {
        surfaceMatch: 'no-match',
        analysis: 'none',
        confidence: 'unresolved',
        candidates: []
      };
    }

    // =========================================================================
    // Helper: Find Reviewed Clitic Splits (Tier 5)
    // =========================================================================
    function findReviewedCliticSplits(vk) {
      const chains = parseCliticChains(vk, { allowAramaic: true, minStem: 2 });
      const exactHits = [];
      const compatHits = [];
      const seen = new Set();

      for (let i = 0; i < chains.length; i++) {
        const ch = chains[i];
        const usesAramaicClitic = ch.clitics.some((c) => c.letter === 'ד');
        // Exact vocalized stem
        const vHits = lexByVocal[ch.stemVocal];
        if (vHits && vHits.length) {
          vHits.forEach((h) => {
            // Strict Aramaic guard: Aramaic דְּ־ clitic may ONLY split onto Aramaic lexemes!
            if (usesAramaicClitic && h.lexeme.language !== 'aramaic') return;
            const key = h.lexeme.id + '|' + ch.prefixSummary;
            if (!seen.has(key)) {
              seen.add(key);
              exactHits.push({
                targetId: h.lexeme.id,
                language: h.lexeme.language || 'hebrew',
                senseId: h.lexeme.senses.length === 1 ? h.lexeme.senses[0].id : null,
                clitics: ch.clitics,
                grammar: h.grammar || h.lexeme.partOfSpeech || ''
              });
            }
          });
          continue;
        }
        // Compatible consonantal stem
        const cHits = lexByCons[ch.stemPlain];
        if (cHits && cHits.length) {
          cHits.forEach((h) => {
            // Strict Aramaic guard: Aramaic דְּ־ clitic may ONLY split onto Aramaic lexemes!
            if (usesAramaicClitic && h.lexeme.language !== 'aramaic') return;
            if (h.vocalized && !isVowelCompatible(ch.stemVocal, h.vocalized)) return;
            const key = h.lexeme.id + '|' + ch.prefixSummary;
            if (!seen.has(key)) {
              seen.add(key);
              compatHits.push({
                targetId: h.lexeme.id,
                language: h.lexeme.language || 'hebrew',
                senseId: h.lexeme.senses.length === 1 ? h.lexeme.senses[0].id : null,
                clitics: ch.clitics,
                grammar: h.grammar || h.lexeme.partOfSpeech || ''
              });
            }
          });
        }
      }

      return exactHits.length ? { hits: exactHits, exact: true } : { hits: compatHits, exact: false };
    }

    // =========================================================================
    // Single-Part 7-Tier Lookup (after maqaf check)
    // =========================================================================
    function analyzeSinglePart(rawPart, context) {
      const observedForm = sanitizeRaw(rawPart);
      const vk = normalizeVocalized(observedForm);
      const ck = normalizeConsonantal(observedForm);

      if (!ck) {
        return {
          observedForm,
          surfaceMatch: 'no-match',
          analysis: 'none',
          confidence: 'unresolved',
          senseResolution: 'unresolved',
          candidates: []
        };
      }

      // --- TIER 1: Scoped Context Rule (bookId, chapter, halachahIdx, occurrence) ---
      if (context && context.bookId != null) {
        const occ = context.occurrence || 1;
        const matchedRules = contextRules.filter((r) => {
          if (!r.scope) return false;
          if (r.scope.bookId !== context.bookId) return false;
          if (r.scope.chapter != null && Number(r.scope.chapter) !== Number(context.chapter)) return false;
          if (r.scope.halachahIdx != null && Number(r.scope.halachahIdx) !== Number(context.halachahIdx)) return false;
          if (r.occurrence !== 'all' && Number(r.occurrence) !== Number(occ)) return false;
          return r.targetVocal === vk || (r.targetCons === ck && isVowelCompatible(vk, r.targetVocal));
        });
        if (matchedRules.length) {
          return {
            tier: 1,
            observedForm,
            surfaceMatch: hasPointing(vk) ? 'exact-vocalized' : 'consonantal',
            analysis: 'context-rule',
            confidence: 'verified',
            senseResolution: 'passage-annotated',
            candidates: matchedRules.map((r) => ({
              targetId: r.lexemeId,
              language: (lexemesById[r.lexemeId] && lexemesById[r.lexemeId].language) || 'hebrew',
              senseId: r.preferredSenseId || null,
              contextRuleId: r.id,
              contextNote: r.note || '',
              clitics: [],
              grammar: ''
            }))
          };
        }
      }

      // --- TIER 2 (Fast-path): Abbreviations (geresh / gershayim) ---
      if (hasAbbrevMark(observedForm)) {
        const abRes = matchAbbreviation(observedForm);
        return {
          tier: abRes.candidates.length ? 2 : 7,
          observedForm,
          surfaceMatch: abRes.surfaceMatch,
          analysis: abRes.analysis,
          confidence: abRes.confidence,
          senseResolution: abRes.candidates.length ? 'single-sense' : 'unresolved',
          candidates: abRes.candidates
        };
      }

      // --- TIER 2: Reviewed LEXEMES Exact Vocalized Whole Word ---
      const t2Raw = lexByVocal[vk];
      if (t2Raw && t2Raw.length) {
        const seenIds = new Set();
        const cands = [];
        t2Raw.forEach((h) => {
          if (seenIds.has(h.lexeme.id)) return;
          seenIds.add(h.lexeme.id);
          cands.push({
            targetId: h.lexeme.id,
            language: h.lexeme.language || 'hebrew',
            senseId: h.lexeme.senses.length === 1 ? h.lexeme.senses[0].id : null,
            clitics: [],
            grammar: h.grammar || h.lexeme.partOfSpeech || ''
          });
        });

        // Explicit spec exception: keep a valid Tier 5 reviewed clitic split as secondary candidate
        const secSplit = findReviewedCliticSplits(vk);
        secSplit.hits.forEach((sh) => {
          if (!seenIds.has(sh.targetId)) {
            seenIds.add(sh.targetId);
            cands.push(Object.assign({}, sh, { isSecondarySplit: true }));
          }
        });

        const primaryCount = cands.filter((c) => !c.isSecondarySplit).length;
        const firstLex = lexemesById[cands[0].targetId];
        return {
          tier: 2,
          observedForm,
          surfaceMatch: 'exact-vocalized',
          analysis: 'verified-form',
          confidence: primaryCount > 1 ? 'multiple' : 'verified',
          senseResolution: primaryCount > 1
            ? 'multi-sense'
            : (firstLex && firstLex.senses.length === 1 ? 'single-sense' : 'multi-sense'),
          candidates: cands
        };
      }

      // --- TIER 3: Reviewed LEXEMES Consonantal Whole Word (Passing Compatibility Rule!) ---
      const t3Raw = lexByCons[ck];
      if (t3Raw && t3Raw.length) {
        const seenIds = new Set();
        const cands = [];
        t3Raw.forEach((h) => {
          if (seenIds.has(h.lexeme.id)) return;
          // Vowel Compatibility Rule: reject if any mark on vk contradicts h.vocalized!
          if (h.vocalized && !isVowelCompatible(vk, h.vocalized)) return;
          seenIds.add(h.lexeme.id);
          cands.push({
            targetId: h.lexeme.id,
            language: h.lexeme.language || 'hebrew',
            senseId: h.lexeme.senses.length === 1 ? h.lexeme.senses[0].id : null,
            clitics: [],
            grammar: h.grammar || h.lexeme.partOfSpeech || ''
          });
        });
        if (cands.length) {
          // Explicit spec exception: also include valid Tier 5 reviewed clitic split as secondary candidate
          const secSplit = findReviewedCliticSplits(vk);
          secSplit.hits.forEach((sh) => {
            if (!seenIds.has(sh.targetId)) {
              seenIds.add(sh.targetId);
              cands.push(Object.assign({}, sh, { isSecondarySplit: true }));
            }
          });
          const primaryCount = cands.filter((c) => !c.isSecondarySplit).length;
          return {
            tier: 3,
            observedForm,
            surfaceMatch: 'consonantal',
            analysis: 'verified-form',
            confidence: primaryCount > 1 ? 'multiple' : 'estimated',
            senseResolution: primaryCount > 1 ? 'multi-sense' : 'multi-sense',
            candidates: cands
          };
        }
      }

      // --- TIER 4: Imported Whole Word (BEFORE any clitic splitting — prevents שבת -> ש+בת!) ---
      const t4Vocal = impByVocal[vk];
      if (t4Vocal && t4Vocal.length) {
        return {
          tier: 4,
          observedForm,
          surfaceMatch: 'exact-vocalized',
          analysis: 'imported',
          confidence: 'imported',
          senseResolution: 'imported-gloss',
          candidates: t4Vocal.map((imp) => ({
            targetId: imp.id,
            language: imp.language || 'hebrew',
            senseId: null,
            clitics: [],
            grammar: ''
          }))
        };
      }
      // If a pointed token explicitly contradicted a reviewed lexeme with the same consonants,
      // do NOT fall back to an unpointed legacy imported gloss of those same consonants!
      const blockedByReviewedMismatch = hasPointing(vk) && Boolean(t3Raw && t3Raw.length);
      const t4Cons = !blockedByReviewedMismatch ? impByCons[ck] : null;
      if (t4Cons && t4Cons.length) {
        const compat = t4Cons.filter((imp) => !imp.hasVowels || isVowelCompatible(vk, imp.word));
        if (compat.length) {
          return {
            tier: 4,
            observedForm,
            surfaceMatch: 'consonantal',
            analysis: 'imported',
            confidence: compat.length > 1 ? 'multiple' : 'imported',
            senseResolution: 'imported-gloss',
            candidates: compat.map((imp) => ({
              targetId: imp.id,
              language: imp.language || 'hebrew',
              senseId: null,
              clitics: [],
              grammar: ''
            }))
          };
        }
      }

      // --- TIER 5: Reviewed LEXEMES After Valid Clitic Chain ---
      const t5 = findReviewedCliticSplits(vk);
      if (t5.hits.length) {
        return {
          tier: 5,
          observedForm,
          surfaceMatch: t5.exact ? 'exact-vocalized' : 'consonantal',
          analysis: 'clitic-split',
          confidence: t5.hits.length > 1 ? 'multiple' : 'estimated',
          senseResolution: t5.hits.length > 1 ? 'multi-sense' : 'multi-sense',
          candidates: t5.hits
        };
      }

      // --- TIER 6: Imported Entry After Valid Clitic Chain ---
      const chains = parseCliticChains(vk, { allowAramaic: false, minStem: 2 });
      const t6Hits = [];
      const seenImp = new Set();
      for (let i = 0; i < chains.length; i++) {
        const ch = chains[i];
        const impHits = impByCons[ch.stemPlain];
        if (!impHits || !impHits.length) continue;
        impHits.forEach((imp) => {
          if (imp.hasVowels && !isVowelCompatible(ch.stemVocal, imp.word)) return;
          const k = imp.id + '|' + ch.prefixSummary;
          if (seenImp.has(k)) return;
          seenImp.add(k);
          t6Hits.push({
            targetId: imp.id,
            language: imp.language || 'hebrew',
            senseId: null,
            clitics: ch.clitics,
            grammar: ''
          });
        });
        if (t6Hits.length) break; // Stop at shortest valid clitic split
      }
      if (t6Hits.length) {
        return {
          tier: 6,
          observedForm,
          surfaceMatch: 'consonantal',
          analysis: 'clitic-split',
          confidence: 'estimated',
          senseResolution: 'imported-gloss',
          candidates: t6Hits
        };
      }

      // --- TIER 7: Unresolved ---
      return {
        tier: 7,
        observedForm,
        surfaceMatch: 'no-match',
        analysis: 'none',
        confidence: 'unresolved',
        senseResolution: 'unresolved',
        candidates: []
      };
    }

    // =========================================================================
    // Public: analyzeWord(rawToken, context) — handles Maqaf compounds cleanly!
    // =========================================================================
    function analyzeWord(rawToken, context) {
      const observedForm = sanitizeRaw(rawToken);
      const parts = splitMaqaf(observedForm);
      if (parts.length <= 1) {
        return analyzeSinglePart(observedForm, context);
      }

      // Maqaf compound: first check if the combined maqaf parts match a curated phrase (e.g. עַל־פִּי)
      const phSpans = analyzePhrases(parts, context);
      if (phSpans.length === 1 && phSpans[0].start === 0 && phSpans[0].end === parts.length - 1) {
        const ph = phSpans[0].phrase;
        return {
          observedForm,
          surfaceMatch: 'exact-vocalized',
          analysis: 'verified-form',
          confidence: 'verified',
          senseResolution: 'single-sense',
          isMaqafCompound: true,
          parts: parts.map((p) => analyzeSinglePart(p, context)),
          candidates: [{
            targetId: ph.id,
            senseId: null,
            clitics: phSpans[0].leadingClitics || [],
            grammar: 'maqaf phrase'
          }]
        };
      }

      // Otherwise analyze each hyphenated part independently so one unknown part never hides the other!
      const partResults = parts.map((p) => analyzeSinglePart(p, context));
      const anyResolved = partResults.some((r) => r.confidence !== 'unresolved');
      return {
        observedForm,
        surfaceMatch: anyResolved ? 'exact-vocalized' : 'no-match',
        analysis: anyResolved ? 'verified-form' : 'none',
        confidence: anyResolved ? 'verified' : 'unresolved',
        senseResolution: anyResolved ? 'multi-sense' : 'unresolved',
        isMaqafCompound: true,
        parts: partResults,
        candidates: partResults.reduce((acc, r) => acc.concat(r.candidates), [])
      };
    }

    // =========================================================================
    // Public: analyzePhrases(vocalTokens, context)
    // Longest-first (5 -> 2), left-to-right, non-overlapping, vowel-compatible!
    // =========================================================================
    function matchPhraseAt(vocalTokens, startIdx, entry) {
      const len = entry.consWords.length;
      if (startIdx + len > vocalTokens.length) return null;

      let leadingClitics = [];
      for (let k = 0; k < len; k++) {
        const tokV = normalizeVocalized(vocalTokens[startIdx + k]);
        const tokC = normalizeConsonantal(vocalTokens[startIdx + k]);
        const phV = entry.vocalWords[k];
        const phC = entry.consWords[k];

        if (tokC === phC && isVowelCompatible(tokV, phV)) continue;

        // First token may have an explicitly allowed leading clitic
        if (k === 0 && entry.allowedClitics.length) {
          const chains = parseCliticChains(tokV, { minStem: 2 });
          let matchedClitic = null;
          for (let ci = 0; ci < chains.length; ci++) {
            const ch = chains[ci];
            const letters = ch.clitics.map((x) => x.letter).join('');
            const allowed = entry.allowedClitics.includes(letters) ||
              (ch.clitics.length === 1 && entry.allowedClitics.includes(ch.clitics[0].letter));
            if (allowed && ch.stemPlain === phC && isVowelCompatible(ch.stemVocal, phV)) {
              matchedClitic = ch.clitics;
              break;
            }
          }
          if (matchedClitic) {
            leadingClitics = matchedClitic;
            continue;
          }
        }
        return null;
      }
      return { leadingClitics };
    }

    function analyzePhrases(vocalTokens) {
      if (!Array.isArray(vocalTokens) || vocalTokens.length < 2) return [];
      const spans = [];
      const used = new Array(vocalTokens.length).fill(false);

      // Curated phrases longest first (5 -> 2)
      for (let len = 5; len >= 2; len--) {
        const list = phrasesByLen[len];
        if (!list || !list.length) continue;
        for (let i = 0; i <= vocalTokens.length - len; i++) {
          let overlap = false;
          for (let k = 0; k < len; k++) { if (used[i + k]) { overlap = true; break; } }
          if (overlap) continue;

          for (let p = 0; p < list.length; p++) {
            const m = matchPhraseAt(vocalTokens, i, list[p]);
            if (m) {
              for (let k = 0; k < len; k++) used[i + k] = true;
              const prefixEn = m.leadingClitics.map((x) => x.en).join('');
              spans.push({
                start: i,
                end: i + len - 1,
                phrase: list[p].phrase,
                phraseId: list[p].phrase.id,
                text: vocalTokens.slice(i, i + len).join(' '),
                meaning: prefixEn ? (prefixEn + list[p].phrase.gloss) : list[p].phrase.gloss,
                leadingClitics: m.leadingClitics
              });
              break;
            }
          }
        }
      }

      // Curated distributive repetition construction ONLY: בְּכָל X וְX (e.g. בְּכָל מְדִינָה וּמְדִינָה)
      for (let i = 0; i <= vocalTokens.length - 3; i++) {
        if (used[i] || used[i + 1] || used[i + 2]) continue;
        const c0 = normalizeConsonantal(vocalTokens[i]);
        const isBekhol = c0 === 'בכל' || c0 === 'ובכל' || c0 === 'כל' || c0 === 'וכל';
        if (!isBekhol) continue;
        const c1 = normalizeConsonantal(vocalTokens[i + 1]);
        const c2 = normalizeConsonantal(vocalTokens[i + 2]);
        if (c1.length >= 2 && c2 === 'ו' + c1) {
          const baseRes = analyzeSinglePart(vocalTokens[i + 1], null);
          const firstCand = baseRes.candidates[0];
          const resolved = firstCand ? resolveTarget(firstCand.targetId) : null;
          if (resolved && resolved.tooltipGloss) {
            const leadEn = (c0 === 'ובכל' ? 'and in ' : (c0 === 'בכל' ? 'in ' : (c0 === 'וכל' ? 'and ' : '')));
            const firstGloss = resolved.tooltipGloss.split(';')[0].split('/')[0].trim();
            used[i] = used[i + 1] = used[i + 2] = true;
            spans.push({
              start: i,
              end: i + 2,
              phrase: {
                id: 'phrase.dist.' + c1,
                headword: vocalTokens.slice(i, i + 3).join(' '),
                gloss: `${leadEn}each and every ${firstGloss}`,
                literal: `in every ${firstGloss} and ${firstGloss}`,
                status: 'reviewed'
              },
              phraseId: 'phrase.dist.' + c1,
              text: vocalTokens.slice(i, i + 3).join(' '),
              meaning: `${leadEn}each and every ${firstGloss}`,
              leadingClitics: []
            });
          }
        }
      }

      spans.sort((a, b) => a.start - b.start);
      return spans;
    }

    // =========================================================================
    // Flashcard Sync Merge & Tombstone Rules (Spec Section 7.2 & 7.3)
    // =========================================================================
    function isCardDeleted(card) {
      if (!card || !card.deletedAt) return false;
      const delTs = Number(card.deletedAt) || Date.parse(card.deletedAt) || 0;
      const addTs = Number(card.addedAt) || Date.parse(card.addedAt) || 0;
      // ONLY a newer addedAt (deliberate re-add) can undo a deletion!
      return delTs > addTs;
    }

    function dedupeCapEncounters(listA, listB) {
      const merged = (Array.isArray(listA) ? listA : []).concat(Array.isArray(listB) ? listB : []);
      const seen = Object.create(null);
      const out = [];
      for (let i = merged.length - 1; i >= 0; i--) {
        const e = merged[i];
        if (!e || !e.form) continue;
        const k = `${e.form}|${e.bookId || ''}|${e.chapter || ''}|${e.halachahIdx != null ? e.halachahIdx : ''}`;
        if (seen[k]) continue;
        seen[k] = true;
        out.unshift(e);
        if (out.length >= 10) break; // Cap at 10 most recent encounters (Firestore 1 MiB guard)
      }
      return out;
    }

    function mergeCardRecords(localCard, incCard) {
      if (!localCard) return Object.assign({}, incCard);
      if (!incCard) return Object.assign({}, localCard);

      const locAdd = Number(localCard.addedAt) || Date.parse(localCard.addedAt) || 0;
      const incAdd = Number(incCard.addedAt) || Date.parse(incCard.addedAt) || 0;
      const maxAdd = Math.max(locAdd, incAdd);

      const locDel = Number(localCard.deletedAt) || Date.parse(localCard.deletedAt) || 0;
      const incDel = Number(incCard.deletedAt) || Date.parse(incCard.deletedAt) || 0;
      const maxDel = Math.max(locDel, incDel);

      const locRev = (localCard.srs && Number(localCard.srs.lastReviewedAt)) || Date.parse(localCard.updatedAt || '') || 0;
      const incRev = (incCard.srs && Number(incCard.srs.lastReviewedAt)) || Date.parse(incCard.updatedAt || '') || 0;
      const newerSrsCard = incRev > locRev ? incCard : localCard;

      const senseSet = Array.from(new Set(
        (Array.isArray(localCard.senseIds) ? localCard.senseIds : [])
          .concat(Array.isArray(incCard.senseIds) ? incCard.senseIds : [])
      ));

      const merged = Object.assign({}, localCard, newerSrsCard, {
        cardId: localCard.cardId || localCard.id || incCard.cardId || incCard.id,
        id: localCard.cardId || localCard.id || incCard.cardId || incCard.id,
        addedAt: maxAdd || Date.now(),
        updatedAt: Math.max(Number(localCard.updatedAt) || Date.parse(localCard.updatedAt) || 0, Number(incCard.updatedAt) || Date.parse(incCard.updatedAt) || 0) || Date.now(),
        deletedAt: maxDel > maxAdd ? maxDel : null,
        senseIds: senseSet,
        encounters: dedupeCapEncounters(localCard.encounters, incCard.encounters)
      });
      return merged;
    }

    // Idempotent Legacy Card Migration (safe to run multiple times!)
    function migrateLegacyCard(c) {
      if (!c) return null;
      const rawId = c.cardId || c.id;
      if (!rawId) return null;

      // Already new format
      if (/^card:(lex|phrase|root|abbr|imp|raw)\./.test(rawId)) {
        return Object.assign({}, c, {
          cardId: rawId,
          id: rawId,
          addedAt: Number(c.addedAt) || Date.parse(c.addedAt) || Date.now(),
          updatedAt: Number(c.updatedAt) || Date.parse(c.updatedAt) || Date.now(),
          deletedAt: c.deletedAt || null,
          senseIds: Array.isArray(c.senseIds) ? c.senseIds : [],
          encounters: dedupeCapEncounters(c.encounters, [])
        });
      }

      const migrated = {
        addedAt: Number(c.addedAt) || Date.parse(c.addedAt) || Date.now(),
        updatedAt: Number(c.updatedAt) || Date.parse(c.updatedAt) || Date.now(),
        deletedAt: c.deletedAt || null,
        senseIds: [],
        encounters: c.sourceWord ? [{ form: sanitizeRaw(c.sourceWord) }] : (c.word ? [{ form: sanitizeRaw(c.word) }] : []),
        fallbackWord: sanitizeRaw(c.word || ''),
        fallbackMeaning: c.meaning || '',
        srs: {
          algorithm: 'sm2',
          repetitions: Number(c.reps) || 0,
          easeFactor: 2.5,
          intervalDays: Number(c.intervalDays) || 0,
          dueAt: Number(c.dueAt) || Date.now(),
          lastReviewedAt: Date.parse(c.updatedAt || '') || 0
        }
      };

      // Explicit migration map
      const rule = migrations[rawId];
      if (rule) {
        if (rule.migrationType === 'requires-disambiguation') {
          return Object.assign(migrated, {
            cardId: 'card:raw.' + normalizeVocalized(c.word || rawId),
            id: 'card:raw.' + normalizeVocalized(c.word || rawId),
            type: 'raw',
            targetId: null,
            legacyId: rawId,
            needsDisambiguation: rule.to
          });
        }
        const targetId = rule.to;
        const kind = targetId.startsWith('lex.') ? 'lexeme'
          : targetId.startsWith('phrase.') ? 'phrase'
          : targetId.startsWith('root.') ? 'root'
          : targetId.startsWith('abbr.') ? 'abbreviation' : 'imported';
        return Object.assign(migrated, {
          cardId: 'card:' + targetId,
          id: 'card:' + targetId,
          type: kind,
          targetId,
          legacyId: rawId
        });
      }

      // Auto-resolve legacy phrase:<plain>
      if (rawId.indexOf('phrase:') === 0) {
        const plainPh = normalizeConsonantal(rawId.slice(7));
        const matchPh = Object.keys(phrasesById).map((k) => phrasesById[k])
          .find((p) => normalizeConsonantal(p.headword) === plainPh);
        if (matchPh) {
          return Object.assign(migrated, {
            cardId: 'card:' + matchPh.id,
            id: 'card:' + matchPh.id,
            type: 'phrase',
            targetId: matchPh.id,
            legacyId: rawId
          });
        }
      }

      // Try resolving c.word cleanly through analyzeWord
      if (c.word && !c.word.includes(' / ')) {
        const res = analyzeWord(c.word, null);
        if (res.candidates.length === 1 && (res.confidence === 'verified' || res.confidence === 'imported')) {
          const tid = res.candidates[0].targetId;
          const kind = tid.startsWith('lex.') ? 'lexeme'
            : tid.startsWith('abbr.') ? 'abbreviation'
            : tid.startsWith('phrase.') ? 'phrase' : 'imported';
          return Object.assign(migrated, {
            cardId: 'card:' + tid,
            id: 'card:' + tid,
            type: kind,
            targetId: tid,
            legacyId: rawId
          });
        }
      }

      // Safe fallback: preserve readable card without guessing!
      const rawKey = normalizeVocalized(c.word || rawId) || rawId;
      return Object.assign(migrated, {
        cardId: 'card:raw.' + rawKey,
        id: 'card:raw.' + rawKey,
        type: 'raw',
        targetId: null,
        legacyId: rawId
      });
    }

    return {
      profile,
      LEXEMES: lexemesById,
      ROOTS: rootsById,
      PHRASES: phrasesById,
      ABBREVIATIONS: abbrevById,
      IMPORTED: importedById,
      CONTEXT_RULES: contextRules,
      LEGACY_MIGRATIONS: migrations,
      analyzeWord,
      analyzePhrases,
      resolveTarget,
      getLexeme: (id) => lexemesById[id] || null,
      getRoot: (id) => rootsById[id] || null,
      getRootMembers,
      getPhrase: (id) => phrasesById[id] || null,
      getAbbreviation: (id) => abbrevById[id] || null,
      getImported: (id) => importedById[id] || null,
      isCardDeleted,
      mergeCardRecords,
      dedupeCapEncounters,
      migrateLegacyCard
    };
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.lexical = {
    create,
    sanitizeRaw,
    trimEdgePunct,
    splitMaqaf,
    normalizeVocalized,
    normalizeConsonantal,
    stripNiqqudDisplay,
    splitClusters,
    isVowelCompatible,
    parseCliticChains,
    hasAbbrevMark
  };
})();

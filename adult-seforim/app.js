(function () {
  const { core, lexical, adultCore, adultImported } = window.ReaderEngine;
  const { LIBRARY, SEALS } = window.BM.data;
  const $ = (id) => document.getElementById(id);

  // Isolated Adult Lexical Engine (NEVER reads Kids hebrew-dict.js!)
  const lexEngine = lexical.create({
    profile: 'adult',
    roots: (adultCore && adultCore.roots) || {},
    lexemes: (adultCore && adultCore.lexemes) || {},
    abbreviations: (adultCore && adultCore.abbreviations) || {},
    phrases: (adultCore && adultCore.phrases) || {},
    contextRules: (adultCore && adultCore.contextRules) || [],
    migrations: (adultCore && adultCore.migrations) || {},
    imported: adultImported || {}
  });
  window.BM.lexicalEngine = lexEngine;

  // ==========================================================
  // State (Synced with shared ReaderEngine.core profiles!)
  // ==========================================================
  const PREFS_KEY = 'bm_adult_prefs_v1';
  const SEFARIA_CACHE_KEY = 'bm_sefaria_cache_v2';
  try { localStorage.removeItem('bm_sefaria_cache_v1'); } catch (e) {}

  let prefs = { nikud: true, hoverDepth: 'root', hoverDelayMs: 2000, rate: 0.85, noteDir: 'ltr' };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
    if (saved) prefs = Object.assign(prefs, saved);
    if (![500, 1000, 2000].includes(Number(prefs.hoverDelayMs))) prefs.hoverDelayMs = 2000;
  } catch (e) {}

  let sefariaCache = {};
  try { sefariaCache = JSON.parse(localStorage.getItem(SEFARIA_CACHE_KEY) || '{}') || {}; } catch (e) {}

  let profiles = core.loadProfiles();
  let activeProfileId = core.getActiveProfileId(profiles);

  let activeShelf = 'all';
  let activeSefer = null;
  let activeBook = null;
  let activeChapter = null;
  let activeHalachot = [];
  let hoveredWordsSet = new Set();

  // Quiz state
  let quizIdx = 0;
  let quizFirstTry = 0;
  let quizAttemptsThisQ = 0;
  let quizQDone = false;
  let quizProofUnlocked = false;

  // Flashcards state
  let fcFilter = 'due';
  let fcIdx = 0;
  let fcOrderIds = [];

  // Pinned word card state
  let pinnedWordObj = null;

  function getProfile() {
    let p = profiles.find((x) => x.id === activeProfileId);
    if (!p) { p = profiles[0]; activeProfileId = p.id; }
    return p;
  }
  function saveProfiles() { core.saveProfiles(profiles); }
  function savePrefs() { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {} }
  function chapterKey(bookId, chapNum) { return `${bookId}:${chapNum}`; }

  function unit() {
    const u = (activeBook && activeBook.unit) || {};
    return {
      label: u.label || 'הֲלָכָה',
      acc: u.acc || 'הַהֲלָכָה',
      plural: u.plural || 'הַהֲלָכוֹת',
      hint: u.hint || 'הֲלָכָה לְמַעֲשֶׂה'
    };
  }
  function stamp(adult, key) {
    adult.metaTimestamps = adult.metaTimestamps || {};
    adult.metaTimestamps[key] = new Date().toISOString();
  }

  function fmtHe(text) {
    return prefs.nikud ? lexical.sanitizeRaw(text) : lexical.stripNiqqudDisplay(text);
  }

  function syncAllNoteDirs() {
    const isRtl = prefs.noteDir === 'rtl';
    document.querySelectorAll('.bm-note-box textarea, #bmFcNoteInput').forEach((ta) => {
      ta.dir = isRtl ? 'rtl' : 'ltr';
      ta.classList.toggle('is-rtl', isRtl);
      ta.classList.toggle('is-ltr', !isRtl);
      ta.placeholder = isRtl ? 'כְּתֹב הֶעָרָה אִישִׁית…' : 'Write a personal note…';
    });
    document.querySelectorAll('.bm-note-dir-btn').forEach((b) => {
      b.textContent = isRtl ? 'עִב RTL ⇄' : 'EN LTR ⇄';
    });
  }

  // ==========================================================
  // Universal Hover Engine (default 2 seconds, configurable in seconds!)
  // ==========================================================
  function updateHoverCountUI() {
    const numEl = $('bmHoverCountNum');
    if (numEl) numEl.textContent = String(hoveredWordsSet.size);
  }

  const hoverCtrl = core.createHoverTooltipController({
    delayMs: 2000,
    lexicalEngine: lexEngine,
    getDelayMs: () => prefs.hoverDelayMs,
    getDepth: () => prefs.hoverDepth,
    onHoverWord: (word) => {
      const clean = lexical.normalizeConsonantal(word);
      if (clean && !hoveredWordsSet.has(clean)) {
        hoveredWordsSet.add(clean);
        updateHoverCountUI();
      }
    }
  });

  function wrapAllHebrew(el) {
    hoverCtrl.wrap(el || document.body);
  }

  // Active (non-deleted) flashcards helper (tombstones stay in adult.flashcards for safe multi-device sync!)
  function getActiveDeck(adult) {
    return ((adult && adult.flashcards) || []).filter((c) => c && !lexEngine.isCardDeleted(c));
  }

  // ==========================================================
  // Header, Profiles & Global Toggles
  // ==========================================================
  function updateHeaderCounts() {
    const p = getProfile().adult;
    const active = getActiveDeck(p);
    const dueCount = active.filter(core.isCardDue).length;
    $('bmFcCount').textContent = `${dueCount}/${active.length}`;
    $('bmSealsCount').textContent = `${p.seals.length}/${SEALS.length}`;
  }

  function syncGlobalToggles() {
    $('bmNikudBtn').textContent = prefs.nikud ? 'עִם נִקּוּד' : 'בְּלִי נִקּוּד';
    $('bmDepthBtn').textContent = prefs.hoverDepth === 'root' ? 'רֶמֶז: מִלָּה וְשׁוֹרֶשׁ' : 'רֶמֶז: מִלָּה בִּלְבַד';
    wrapAllHebrew($('bmNikudBtn'));
    wrapAllHebrew($('bmDepthBtn'));
  }

  function renderProfileBar() {
    const wrap = $('bmProfileChips');
    wrap.innerHTML = '';
    profiles.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bm-prof-chip ${p.id === activeProfileId ? 'active' : ''}`;
      const init = (p.name || 'ל').trim().charAt(0).toUpperCase();
      btn.innerHTML = `<span class="bm-prof-dot" style="background:${p.color}">${init}</span><span>${p.name}</span>`;
      btn.addEventListener('click', () => {
        if (p.id === activeProfileId) return;
        core.playClick();
        activeProfileId = p.id;
        core.setActiveProfileId(p.id);
        renderProfileBar();
        updateHeaderCounts();
        renderLibrary();
        if ($('bmStudyView').classList.contains('active')) renderHalachot();
        if ($('bmFlashcardsView').classList.contains('active')) renderFlashcards();
      });
      wrap.appendChild(btn);
    });
  }

  function showView(viewId) {
    core.stopAudio();
    hideWordCard();
    ['bmLibraryView', 'bmStudyView', 'bmFlashcardsView'].forEach((id) => {
      $(id).classList.toggle('active', id === viewId);
    });
  }

  // ==========================================================
  // VIEW 1: Scalable Library (Sefer -> Hilchot -> Chapters)
  // ==========================================================
  function renderLibrary() {
    const tree = $('bmLibraryTree');
    tree.innerHTML = '';
    const doneMap = getProfile().adult.completedChapters;

    document.querySelectorAll('#bmShelvesBar .bm-shelf-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.shelf === activeShelf);
    });

    const visibleSefarim = LIBRARY.filter((s) => activeShelf === 'all' || (s.shelf || 'rambam') === activeShelf);
    visibleSefarim.forEach((sefer) => {
      const card = document.createElement('section');
      card.className = 'bm-sefer-card';
      card.innerHTML = `
        <div class="bm-sefer-hdr">
          <span style="font-size:34px">${sefer.icon}</span>
          <div>
            <h2>${fmtHe(sefer.title)}</h2>
            <small>${fmtHe(sefer.subtitle)}</small>
          </div>
        </div>
        <div class="bm-hilchot-grid"></div>
      `;

      const grid = card.querySelector('.bm-hilchot-grid');
      sefer.books.forEach((book) => {
        const box = document.createElement('div');
        box.className = 'bm-hilchot-box';
        box.innerHTML = `
          <h3>${fmtHe(book.title)}</h3>
          <p>${fmtHe(book.desc)}</p>
          <div class="bm-chap-row"></div>
        `;
        const row = box.querySelector('.bm-chap-row');
        book.chapters.forEach((chap) => {
          const cKey = chapterKey(book.id, chap.num);
          const isDone = Boolean(doneMap[cKey]);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `bm-chap-btn ${chap.quiz ? 'has-quiz' : ''} ${isDone ? 'done' : ''}`;
          btn.textContent = `${fmtHe('פֶּרֶק')} ${chap.heNum}${isDone ? ' ✓' : ''}`;
          btn.title = chap.title;
          btn.addEventListener('click', () => openChapter(sefer, book, chap));
          row.appendChild(btn);
        });
        grid.appendChild(box);
      });

      tree.appendChild(card);
    });

    wrapAllHebrew(tree);
  }

  // ==========================================================
  // VIEW 2: Chapter Study Desk (Offline + Sefaria Live Fetch)
  // ==========================================================
  async function loadChapterText(book, chap) {
    if (chap.halachot && chap.halachot.length) return chap.halachot;
    const cacheKey = `${book.sefariaRef}.${chap.num}`;
    if (sefariaCache[cacheKey]) return sefariaCache[cacheKey];

    $('bmLoadingBanner').classList.remove('hidden');
    try {
      const url = `https://www.sefaria.org/api/texts/${encodeURIComponent(book.sefariaRef + '.' + chap.num)}?context=0&pad=0`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('Network error');
      const json = await resp.json();
      const heArr = Array.isArray(json.he) ? json.he : [];
      const enArr = Array.isArray(json.text) ? json.text : [];
      const heNums = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'יא', 'יב', 'יג', 'יד', 'טו', 'טז', 'יז', 'יח', 'יט', 'כ'];
      const stripHtml = (s) => {
        const tmp = document.createElement('div');
        tmp.innerHTML = String(s || '').replace(/<br\s*\/?>/gi, ' ');
        tmp.querySelectorAll('.footnote-marker, .footnote, sup').forEach((el) => el.remove());
        return lexical.sanitizeRaw(tmp.textContent || tmp.innerText || '')
          .replace(/\s+([.,!?;:])/g, '$1').replace(/\s+/g, ' ').trim();
      };

      const items = heArr.map((h, i) => ({
        num: heNums[i] || String(i + 1),
        he: stripHtml(h),
        en: stripHtml(enArr[i] || '')
      })).filter((x) => x.he);

      if (items.length > 0) {
        sefariaCache[cacheKey] = items;
        try { localStorage.setItem(SEFARIA_CACHE_KEY, JSON.stringify(sefariaCache)); } catch (e) {}
      }
      $('bmLoadingBanner').classList.add('hidden');
      return items;
    } catch (err) {
      $('bmLoadingBanner').classList.add('hidden');
      return [{
        num: 'א',
        he: 'לֹא נִתָּן לִטְעֹן פֶּרֶק זֶה כָּעֵת מִסְּפַרְיָה. פֶּרֶק א׳ זָמִין תָּמִיד גַּם לְלֹא אִינְטֶרְנֶט.',
        en: 'Could not load this chapter from Sefaria right now (offline or blocked). Chapter 1 of Hilchot Talmud Torah is always bundled offline.'
      }];
    }
  }

  async function openChapter(sefer, book, chap) {
    core.playClick();
    activeSefer = sefer;
    activeBook = book;
    activeChapter = chap;
    hoveredWordsSet = new Set();

    $('bmBreadcrumb').textContent = `${fmtHe(sefer.title)} ← ${fmtHe(book.title)}`;
    $('bmChapterTitle').textContent = fmtHe(chap.title);
    updateHoverCountUI();
    wrapAllHebrew($('bmBreadcrumb'));
    wrapAllHebrew($('bmChapterTitle'));

    showView('bmStudyView');
    setStudyTab('read');

    activeHalachot = await loadChapterText(book, chap);
    renderHalachot();
  }

  function setStudyTab(tab) {
    core.stopAudio();
    hideWordCard();
    $('bmTabRead').classList.toggle('active', tab === 'read');
    $('bmTabQuiz').classList.toggle('active', tab === 'quiz');
    $('bmReadPanel').classList.toggle('active', tab === 'read');
    $('bmQuizPanel').classList.toggle('active', tab === 'quiz');
    if (tab === 'quiz') startChapterQuiz();
  }

  function renderHalachot() {
    const list = $('bmHalachotList');
    list.innerHTML = '';
    const adult = getProfile().adult;

    activeHalachot.forEach((hal, idx) => {
      const hKey = `${chapterKey(activeBook.id, activeChapter.num)}:${idx}`;
      const hlColor = adult.highlights[hKey] || '';
      const savedNote = adult.notes[hKey] || '';

      const card = document.createElement('article');
      card.className = `bm-halachah ${hlColor ? 'hl-' + hlColor : ''}`;
      card.dataset.hIdx = String(idx);

      card.innerHTML = `
        <div class="bm-hal-top">
          <span class="bm-hal-num">${fmtHe(unit().label)} ${hal.num}</span>
          <div class="bm-hal-actions">
            <button type="button" class="hl-dot gold" data-hl="gold" title="${unit().hint}"></button>
            <button type="button" class="hl-dot teal" data-hl="teal" title="מִלָּה חֲדָשָׁה"></button>
            <button type="button" class="hl-dot rose" data-hl="rose" title="שְׁאֵלָה לְעִיּוּן"></button>
            <button type="button" class="hl-dot clear" data-hl="" title="נַקֵּה הַדְגָּשָׁה">✕</button>
            <button type="button" class="bm-pill bm-subtle bm-note-toggle">✒️ הֶעָרָה</button>
            ${hal.en ? `<button type="button" class="bm-pill bm-subtle bm-en-toggle">הַצֵּג תַּרְגּוּם</button>` : ''}
          </div>
        </div>
        <div class="bm-hal-text"></div>
        ${hal.en ? `<div class="bm-hal-en hidden no-hover-wrap">${hal.en}</div>` : ''}
        <div class="bm-note-box ${savedNote ? '' : 'hidden'}">
          <div class="bm-note-dir-row no-hover-wrap" dir="ltr">
            <span class="bm-note-lbl">✒️ Note</span>
            <button type="button" class="bm-note-dir-btn" title="Switch note direction (English LTR / Hebrew RTL)">${prefs.noteDir === 'rtl' ? 'עִב RTL ⇄' : 'EN LTR ⇄'}</button>
          </div>
          <textarea rows="2" dir="${prefs.noteDir === 'rtl' ? 'rtl' : 'ltr'}" class="${prefs.noteDir === 'rtl' ? 'is-rtl' : 'is-ltr'}" placeholder="${prefs.noteDir === 'rtl' ? 'כְּתֹב הֶעָרָה אִישִׁית…' : 'Write a personal note…'}">${savedNote}</textarea>
        </div>
      `;

      // Render clickable + hoverable Hebrew words (preserving immutable vocalized token & occurrence!)
      const textEl = card.querySelector('.bm-hal-text');
      const cleanHe = lexical.sanitizeRaw(hal.he);
      const vocalParts = cleanHe.split(/(\s+)/);
      const displayParts = fmtHe(cleanHe).split(/(\s+)/);
      const createdToks = [];
      const vocalWords = [];
      const occCounts = Object.create(null);
      displayParts.forEach((tok, pIdx) => {
        const vTok = vocalParts[pIdx] || tok;
        if (/[\u0590-\u05FF]/.test(tok)) {
          const sp = document.createElement('span');
          sp.className = 'hw-tok';
          sp.textContent = tok;
          sp.dataset.vocal = vTok;
          if (activeBook && activeChapter) {
            const ck = lexical.normalizeConsonantal(vTok);
            occCounts[ck] = (occCounts[ck] || 0) + 1;
            sp.dataset.bookId = activeBook.id;
            sp.dataset.chapter = String(activeChapter.num);
            sp.dataset.halIdx = String(idx);
            sp.dataset.occ = String(occCounts[ck]);
          }
          sp.addEventListener('click', (ev) => {
            ev.stopPropagation();
            openWordCard(sp.dataset.vocal || tok, sp);
          });
          textEl.appendChild(sp);
          createdToks.push(sp);
          vocalWords.push(vTok);
        } else {
          textEl.appendChild(document.createTextNode(tok));
        }
      });
      if (createdToks.length >= 2) {
        const spans = lexEngine.analyzePhrases(vocalWords);
        spans.forEach((sp, sIdx) => {
          const pid = `bm-${idx}-${sIdx}`;
          const dispPhrase = createdToks.slice(sp.start, sp.end + 1).map((el) => el.textContent).join(' ');
          for (let k = sp.start; k <= sp.end; k++) {
            createdToks[k].classList.add('hw-phrase');
            createdToks[k].dataset.phraseId = pid;
            createdToks[k].dataset.phraseKey = sp.phraseId;
            createdToks[k].dataset.phraseText = dispPhrase;
            createdToks[k].dataset.phraseVocal = sp.text;
            createdToks[k].dataset.phraseEn = sp.meaning;
          }
        });
      }

      // Highlighting buttons
      card.querySelectorAll('.hl-dot').forEach((btn) => {
        btn.addEventListener('click', () => {
          core.playClick();
          const c = btn.dataset.hl;
          if (c) adult.highlights[hKey] = c;
          else delete adult.highlights[hKey];
          stamp(adult, 'hl:' + hKey);
          card.classList.remove('hl-gold', 'hl-teal', 'hl-rose');
          if (c) card.classList.add('hl-' + c);
          if (Object.keys(adult.highlights).length >= 3) unlockSeal('seal-highlighter');
          saveProfiles();
        });
      });

      // Hidden English translation veil toggle
      const enToggle = card.querySelector('.bm-en-toggle');
      const enBox = card.querySelector('.bm-hal-en');
      if (enToggle && enBox) {
        enToggle.addEventListener('click', () => {
          core.playClick();
          const hidden = enBox.classList.toggle('hidden');
          enToggle.textContent = hidden ? 'הַצֵּג תַּרְגּוּם' : 'הַסְתֵּר תַּרְגּוּם';
          wrapAllHebrew(enToggle);
        });
      }

      // Personal Margin Note
      const noteToggle = card.querySelector('.bm-note-toggle');
      const noteBox = card.querySelector('.bm-note-box');
      const textarea = noteBox.querySelector('textarea');
      const noteDirBtn = noteBox.querySelector('.bm-note-dir-btn');
      if (noteDirBtn) {
        noteDirBtn.addEventListener('click', () => {
          core.playClick();
          prefs.noteDir = prefs.noteDir === 'rtl' ? 'ltr' : 'rtl';
          savePrefs();
          syncAllNoteDirs();
        });
      }
      noteToggle.addEventListener('click', () => {
        core.playClick();
        noteBox.classList.toggle('hidden');
        if (!noteBox.classList.contains('hidden')) textarea.focus();
      });
      textarea.addEventListener('input', () => {
        const val = textarea.value.trim();
        stamp(adult, 'note:' + hKey);
        if (val) {
          adult.notes[hKey] = val;
          unlockSeal('seal-annotator');
        } else {
          delete adult.notes[hKey];
        }
        saveProfiles();
      });

      list.appendChild(card);
    });

    wrapAllHebrew(list);
  }

  // ==========================================================
  // Lexical Flashcard Migration, Tombstones & Word Study Card
  // (Spec Sections 6 & 7: permanent IDs, Word-vs-Phrase, candidate picker)
  // ==========================================================
  function backupLegacyOnce(profilesArr) {
    try {
      if (!localStorage.getItem('bm_legacy_fc_backup_v1')) {
        const snap = profilesArr.map((p) => ({
          id: p.id,
          name: p.name,
          flashcards: (p.adult && p.adult.flashcards) || []
        }));
        localStorage.setItem('bm_legacy_fc_backup_v1', JSON.stringify({ backedUpAt: Date.now(), profiles: snap }));
      }
    } catch (e) {}
  }

  function migrateAdultFlashcards(adult) {
    if (!adult || !Array.isArray(adult.flashcards)) return false;
    const byId = Object.create(null);
    let changed = false;

    adult.flashcards.forEach((raw) => {
      if (!raw) return;
      const oldId = raw.cardId || raw.id;
      const m = lexEngine.migrateLegacyCard(raw);
      if (!m) return;
      if (m.cardId !== oldId || !raw.cardId) changed = true;

      // Preserve personal flashcard note under new cardId
      if (oldId && oldId !== m.cardId && adult.notes && adult.notes['fc:' + oldId]) {
        const oldNote = adult.notes['fc:' + oldId];
        const curNote = adult.notes['fc:' + m.cardId];
        adult.notes['fc:' + m.cardId] = curNote && curNote !== oldNote ? `${curNote}\n${oldNote}` : oldNote;
        delete adult.notes['fc:' + oldId];
        stamp(adult, 'note:fc:' + m.cardId);
        changed = true;
      }

      if (byId[m.cardId]) {
        byId[m.cardId] = lexEngine.mergeCardRecords(byId[m.cardId], m);
        changed = true;
      } else {
        byId[m.cardId] = m;
      }
    });

    const out = Object.keys(byId).map((k) => byId[k]);
    if (changed || out.length !== adult.flashcards.length) {
      adult.flashcards = out;
      saveProfiles();
      return true;
    }
    return false;
  }

  function findCardById(adult, cardId) {
    return (adult.flashcards || []).find((c) => (c.cardId || c.id) === cardId) || null;
  }

  function upsertCard(adult, spec) {
    const now = Date.now();
    const existing = findCardById(adult, spec.cardId);
    if (existing && !lexEngine.isCardDeleted(existing)) {
      // Toggle off -> stamp deletedAt tombstone (never splice out, so deletion syncs across devices!)
      existing.deletedAt = now;
      existing.updatedAt = now;
      saveProfiles();
      return false;
    }
    const enc = spec.encounter ? [spec.encounter] : [];
    const senseIds = spec.senseId ? [spec.senseId] : [];
    if (existing) {
      // Deliberate re-add -> newer addedAt cleanly undoes deletedAt!
      existing.deletedAt = null;
      existing.addedAt = now;
      existing.updatedAt = now;
      existing.senseIds = Array.from(new Set((existing.senseIds || []).concat(senseIds)));
      existing.encounters = lexEngine.dedupeCapEncounters(existing.encounters, enc);
      if (spec.fallbackWord) existing.fallbackWord = spec.fallbackWord;
      if (spec.fallbackMeaning) existing.fallbackMeaning = spec.fallbackMeaning;
    } else {
      adult.flashcards.unshift({
        id: spec.cardId,
        cardId: spec.cardId,
        type: spec.type,
        targetId: spec.targetId || null,
        senseIds,
        encounters: enc,
        fallbackWord: spec.fallbackWord || '',
        fallbackMeaning: spec.fallbackMeaning || '',
        addedAt: now,
        updatedAt: now,
        deletedAt: null,
        dueAt: now,
        intervalDays: 0,
        reps: 0,
        srs: {
          algorithm: 'sm2',
          repetitions: 0,
          easeFactor: 2.5,
          intervalDays: 0,
          dueAt: now,
          lastReviewedAt: 0
        }
      });
    }
    const activeCount = getActiveDeck(adult).length;
    if (activeCount >= 5) unlockSeal('seal-lexicon');
    if (activeCount >= 15) unlockSeal('seal-lexicon-pro');
    saveProfiles();
    return true;
  }

  function deleteCard(adult, cardId) {
    const c = findCardById(adult, cardId);
    if (!c) return;
    const now = Date.now();
    c.deletedAt = now;
    c.updatedAt = now;
    saveProfiles();
  }

  function buildWordSpecFromCandidate(analysis, cand, ctx) {
    const encounter = {
      form: analysis.observedForm,
      bookId: (ctx && ctx.bookId) || null,
      chapter: (ctx && ctx.chapter) || null,
      halachahIdx: (ctx && ctx.halachahIdx != null) ? ctx.halachahIdx : null,
      contextRuleId: (cand && cand.contextRuleId) || null
    };
    if (!cand || !cand.targetId) {
      const vk = lexical.normalizeVocalized(analysis.observedForm);
      return {
        cardId: 'card:raw.' + vk,
        type: 'raw',
        targetId: null,
        senseId: null,
        encounter,
        fallbackWord: vk,
        fallbackMeaning: 'Unresolved Hebrew term (add personal note)'
      };
    }
    const tid = cand.targetId;
    const resolved = lexEngine.resolveTarget(tid, cand.senseId);
    const kind = tid.startsWith('lex.') ? 'lexeme'
      : tid.startsWith('abbr.') ? 'abbreviation'
      : tid.startsWith('phrase.') ? 'phrase'
      : tid.startsWith('root.') ? 'root' : 'imported';
    return {
      cardId: 'card:' + tid,
      type: kind,
      targetId: tid,
      senseId: cand.senseId || null,
      encounter,
      fallbackWord: (resolved && resolved.headword) || analysis.observedForm,
      fallbackMeaning: (resolved && resolved.tooltipGloss) || ''
    };
  }

  function syncWcFlashBtns() {
    if (!pinnedWordObj) return;
    const adult = getProfile().adult;
    const wSpec = pinnedWordObj.wordSpec;
    const wCard = wSpec ? findCardById(adult, wSpec.cardId) : null;
    const wExists = Boolean(wCard && !lexEngine.isCardDeleted(wCard));
    $('bmWcFlashWord').textContent = wExists ? '✓ הַמִּלָּה בַּחֲפִיסָה (הָסֵר)' : '＋ הוֹסֵף מִלָּה';
    wrapAllHebrew($('bmWcFlashWord'));

    const pBtn = $('bmWcFlashPhrase');
    if (pinnedWordObj.phraseSpec) {
      const pCard = findCardById(adult, pinnedWordObj.phraseSpec.cardId);
      const pExists = Boolean(pCard && !lexEngine.isCardDeleted(pCard));
      pBtn.textContent = pExists ? '✓ הַבִּטּוּי בַּחֲפִיסָה (הָסֵר)' : '＋ הוֹסֵף בִּטּוּי';
      pBtn.classList.remove('hidden');
      wrapAllHebrew(pBtn);
    } else {
      pBtn.classList.add('hidden');
    }
  }

  function renderSelectedWordCandidate() {
    if (!pinnedWordObj) return;
    const { analysis, selectedIdx, ctx, phraseInfo } = pinnedWordObj;
    const cand = analysis.candidates[selectedIdx] || null;
    const resolved = cand ? lexEngine.resolveTarget(cand.targetId, cand.senseId) : null;
    pinnedWordObj.wordSpec = buildWordSpecFromCandidate(analysis, cand, ctx);

    const headDisplay = resolved ? resolved.headword : lexical.trimEdgePunct(analysis.observedForm);
    $('bmWcWord').textContent = fmtHe(headDisplay);

    const stEl = $('bmWcStatus');
    stEl.className = 'bm-wc-status no-hover-wrap';
    if (analysis.confidence === 'verified' && !(cand && cand.isSecondarySplit)) {
      stEl.textContent = analysis.senseResolution === 'passage-annotated' ? '★ passage' : '✓ verified';
      stEl.classList.add('verified');
    } else if (analysis.confidence === 'imported') {
      stEl.textContent = 'imported';
      stEl.classList.add('imported');
    } else if (analysis.confidence === 'unresolved') {
      stEl.textContent = 'unresolved';
      stEl.classList.add('unresolved');
    } else {
      stEl.textContent = '≈ estimated';
    }
    stEl.classList.remove('hidden');

    const preEn = (cand && cand.clitics && cand.clitics.length) ? cand.clitics.map((x) => x.en).join('') : '';
    if (resolved) {
      $('bmWcMeaning').textContent = preEn + resolved.tooltipGloss;
    } else {
      $('bmWcMeaning').textContent = 'Unresolved Hebrew term — you can still save it with a personal note.';
    }

    // Detail box: language tag, phrase context, passage note, clitic breakdown, verified root, or expansion
    const infoLines = [];
    if (resolved && resolved.language === 'aramaic') {
      infoLines.push(`<div><strong>Language:</strong> <span class="bm-lang-tag">Aramaic (אֲרָמִית)</span></div>`);
    }
    if (phraseInfo) {
      infoLines.push(`<div><strong>Phrase:</strong> <span dir="rtl" style="font-family:var(--font-he);font-size:17px">${fmtHe(phraseInfo.vocal)}</span> — ${phraseInfo.en}</div>`);
    }
    if (cand && cand.contextNote) {
      infoLines.push(`<div><strong>In this passage:</strong> ${cand.contextNote}</div>`);
    }
    if (cand && cand.clitics && cand.clitics.length) {
      const bd = cand.clitics.map((x) => `<span dir="rtl">${fmtHe(x.form)}</span> (${x.label})`).join(' + ');
      infoLines.push(`<div><strong>Breakdown:</strong> ${bd} + <span dir="rtl">${fmtHe(headDisplay)}</span>${cand.grammar ? ' (' + cand.grammar + ')' : ''}</div>`);
    } else if (cand && cand.grammar && cand.grammar !== 'abbreviation') {
      infoLines.push(`<div><strong>Form:</strong> <span dir="rtl">${fmtHe(analysis.observedForm)}</span> (${cand.grammar})</div>`);
    }
    if (resolved && resolved.expansion) {
      infoLines.push(`<div><strong>Stands for:</strong> <span dir="rtl">${fmtHe(resolved.expansion)}</span></div>`);
    }
    if (resolved && resolved.root) {
      infoLines.push(`<div><strong>Root (שׁוֹרֶשׁ):</strong> ${resolved.root.display} — ${resolved.root.explanation}</div>`);
    }

    if (infoLines.length) {
      $('bmWcRoot').innerHTML = infoLines.join('');
      $('bmWcRoot').classList.remove('hidden');
    } else {
      $('bmWcRoot').classList.add('hidden');
    }

    // Candidate picker when 2+ candidates exist
    const candsWrap = $('bmWcCandidates');
    if (analysis.candidates.length > 1) {
      candsWrap.innerHTML = '';
      const hasAramaic = analysis.candidates.some((c) => {
        const t = lexEngine.resolveTarget(c.targetId, c.senseId);
        return (t && t.language === 'aramaic') || c.language === 'aramaic';
      });
      analysis.candidates.forEach((c, idx) => {
        const t = lexEngine.resolveTarget(c.targetId, c.senseId);
        if (!t) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-wc-cand' + (idx === selectedIdx ? ' active' : '');
        const clPrefix = (c.clitics && c.clitics.length) ? c.clitics.map((x) => x.form).join('+') + ' + ' : '';
        const lang = t.language || c.language || 'hebrew';
        const langTag = hasAramaic ? (lang === 'aramaic' ? ' [Aramaic]' : ' [Hebrew]') : '';
        const secTag = c.isSecondarySplit ? ' [alt. split]' : '';
        btn.innerHTML = `<strong>${idx + 1}.</strong> <span dir="rtl" style="font-family:var(--font-he);font-size:16px">${clPrefix}${fmtHe(t.headword)}</span> — ${t.tooltipGloss}${langTag}${secTag}`;
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          core.playClick();
          pinnedWordObj.selectedIdx = idx;
          renderSelectedWordCandidate();
        });
        candsWrap.appendChild(btn);
      });
      candsWrap.classList.remove('hidden');
    } else {
      candsWrap.classList.add('hidden');
    }

    syncWcFlashBtns();
  }

  function openWordCard(rawWord, el) {
    hoverCtrl.hide();
    const cleaned = lexical.trimEdgePunct(rawWord);
    if (!cleaned) return;

    const ctx = (el.dataset && el.dataset.bookId) ? {
      bookId: el.dataset.bookId,
      chapter: Number(el.dataset.chapter),
      halachahIdx: Number(el.dataset.halIdx),
      occurrence: Number(el.dataset.occ) || 1
    } : null;

    const analysis = lexEngine.analyzeWord(rawWord, ctx);
    const phraseEn = el.dataset && el.dataset.phraseEn;
    const phraseKey = el.dataset && el.dataset.phraseKey;
    const phraseVocal = (el.dataset && el.dataset.phraseVocal) || (el.dataset && el.dataset.phraseText) || '';

    const phraseInfo = phraseEn ? { key: phraseKey, vocal: phraseVocal, en: phraseEn } : null;
    const phraseSpec = phraseInfo ? {
      cardId: 'card:' + (phraseKey || ('phrase.' + lexical.normalizeConsonantal(phraseVocal).replace(/\s+/g, '-'))),
      type: 'phrase',
      targetId: phraseKey || null,
      senseId: null,
      encounter: {
        form: phraseVocal,
        bookId: (ctx && ctx.bookId) || null,
        chapter: (ctx && ctx.chapter) || null,
        halachahIdx: (ctx && ctx.halachahIdx != null) ? ctx.halachahIdx : null,
        contextRuleId: null
      },
      fallbackWord: phraseVocal,
      fallbackMeaning: phraseEn
    } : null;

    pinnedWordObj = {
      analysis,
      selectedIdx: 0,
      ctx,
      phraseInfo,
      phraseSpec,
      wordSpec: null
    };

    renderSelectedWordCandidate();

    const rect = el.getBoundingClientRect();
    const w = 325;
    let left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(12, Math.min(window.innerWidth - w - 12, left));
    let top = rect.bottom + 8;
    if (top + 250 > window.innerHeight) top = Math.max(12, rect.top - 240);

    const card = $('bmWordCard');
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.classList.remove('hidden');
  }

  function hideWordCard() {
    $('bmWordCard').classList.add('hidden');
    pinnedWordObj = null;
  }

  // ==========================================================
  // 10-Question Chapter Quiz (with True/False + Prove It!)
  // ==========================================================
  function startChapterQuiz() {
    const quiz = activeChapter && activeChapter.quiz;
    if (!quiz || !quiz.length) {
      $('bmQuizUnavailable').classList.remove('hidden');
      $('bmQuizActiveWrap').classList.add('hidden');
      $('bmQuizSummary').classList.add('hidden');
      return;
    }

    $('bmQuizUnavailable').classList.add('hidden');
    $('bmQuizSummary').classList.add('hidden');
    $('bmQuizActiveWrap').classList.remove('hidden');

    quizIdx = 0;
    quizFirstTry = 0;
    renderQuizQuestion();
  }

  function renderRefPane(pickable, q) {
    const ref = $('bmRefHalachot');
    ref.innerHTML = '';
    activeHalachot.forEach((h, idx) => {
      const div = document.createElement('div');
      div.className = `bm-ref-item ${pickable ? 'pickable' : ''}`;
      div.innerHTML = `<strong>${fmtHe(unit().label)} ${h.num}:</strong> ${fmtHe(h.he)}`;
      if (pickable && q) {
        div.addEventListener('click', () => handleQuizProofClick(idx, div, q));
      }
      ref.appendChild(div);
    });
    wrapAllHebrew(ref);
  }

  function renderQuizQuestion() {
    const quiz = activeChapter.quiz;
    if (quizIdx >= quiz.length) {
      finishChapterQuiz();
      return;
    }

    const q = quiz[quizIdx];
    quizAttemptsThisQ = 0;
    quizQDone = false;
    quizProofUnlocked = false;

    $('bmQuizBar').style.width = `${(quizIdx / quiz.length) * 100}%`;
    $('bmQuizNum').textContent = `שְׁאֵלָה ${quizIdx + 1} מִתּוֹךְ ${quiz.length}`;
    $('bmQuizSkill').textContent = fmtHe(q.skill);
    $('bmQuizPrompt').textContent = fmtHe(q.prompt);
    $('bmQuizFeedback').classList.add('hidden');
    $('bmQuizNextBtn').classList.add('hidden');
    $('bmQuizProofHint').classList.add('hidden');

    const choicesWrap = $('bmQuizChoices');
    choicesWrap.innerHTML = '';

    if (q.type === 'tf') {
      const trueBtn = document.createElement('button');
      trueBtn.type = 'button';
      trueBtn.className = 'bm-choice-btn';
      trueBtn.textContent = fmtHe('✓ נָכוֹן');

      const falseBtn = document.createElement('button');
      falseBtn.type = 'button';
      falseBtn.className = 'bm-choice-btn';
      falseBtn.textContent = fmtHe('✗ לֹא נָכוֹן');

      const onTF = (picked, btnEl) => {
        if (quizQDone || quizProofUnlocked) return;
        quizAttemptsThisQ += 1;
        if (picked === q.answer) {
          btnEl.classList.add('ok');
          trueBtn.disabled = true;
          falseBtn.disabled = true;
          core.playSuccess();
          if (picked === false) {
            quizProofUnlocked = true;
            $('bmQuizProofHint').textContent = fmtHe('לְחַץ עַל ' + unit().acc + ' הַמַּתְאִימָה בַּפֶּרֶק כְּדֵי לְהוֹכִיחַ!');
            $('bmQuizProofHint').classList.remove('hidden');
            $('bmQuizFeedback').className = 'bm-quiz-fb ok';
            $('bmQuizFeedback').textContent = fmtHe('מְדֻיָּק! כָּעֵת לְחַץ עַל ' + unit().acc + ' שֶׁמּוֹכִיחָה זֹאת.');
            $('bmQuizFeedback').classList.remove('hidden');
            renderRefPane(true, q);
          } else {
            completeQuizQ();
          }
        } else {
          btnEl.classList.add('bad');
          btnEl.disabled = true;
          core.playHint();
          $('bmQuizFeedback').className = 'bm-quiz-fb warn';
          $('bmQuizFeedback').textContent = fmtHe('נַסֵּה שֵׁנִית — עַיֵּן בַּטֶּקְסְט מִשְּׂמֹאל.');
          $('bmQuizFeedback').classList.remove('hidden');
        }
        wrapAllHebrew($('bmQuizFeedback'));
      };

      trueBtn.addEventListener('click', () => onTF(true, trueBtn));
      falseBtn.addEventListener('click', () => onTF(false, falseBtn));
      choicesWrap.appendChild(trueBtn);
      choicesWrap.appendChild(falseBtn);
      renderRefPane(false, null);
    } else {
      q.choices.forEach((cText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bm-choice-btn';
        btn.textContent = fmtHe(cText);
        btn.addEventListener('click', () => {
          if (quizQDone) return;
          quizAttemptsThisQ += 1;
          if (idx === q.correct) {
            btn.classList.add('ok');
            choicesWrap.querySelectorAll('button').forEach((b) => { b.disabled = true; });
            core.playSuccess();
            completeQuizQ();
          } else {
            btn.classList.add('bad');
            btn.disabled = true;
            core.playHint();
            $('bmQuizFeedback').className = 'bm-quiz-fb warn';
            $('bmQuizFeedback').textContent = fmtHe('לֹא מְדֻיָּק — נַסֵּה שֵׁנִית!');
            $('bmQuizFeedback').classList.remove('hidden');
            wrapAllHebrew($('bmQuizFeedback'));
          }
        });
        choicesWrap.appendChild(btn);
      });
      renderRefPane(false, null);
    }

    wrapAllHebrew($('bmQuizActiveWrap'));
  }

  function handleQuizProofClick(hIdx, el, q) {
    if (quizQDone) return;
    if (hIdx === q.refHalachah) {
      el.classList.add('proof-ok');
      core.playSuccess();
      completeQuizQ();
    } else {
      quizAttemptsThisQ += 1;
      el.classList.add('proof-bad');
      core.playHint();
      $('bmQuizFeedback').className = 'bm-quiz-fb warn';
      $('bmQuizFeedback').textContent = fmtHe('לֹא ' + unit().label + ' זוֹ — חַפֵּשׂ קֶטַע אַחֵר בַּפֶּרֶק.');
      $('bmQuizFeedback').classList.remove('hidden');
      wrapAllHebrew($('bmQuizFeedback'));
    }
  }

  function completeQuizQ() {
    quizQDone = true;
    if (quizAttemptsThisQ === 1) quizFirstTry += 1;
    $('bmQuizFeedback').className = 'bm-quiz-fb ok';
    $('bmQuizFeedback').textContent = fmtHe('✓ תְּשׁוּבָה נְכוֹנָה וּמְדֻיֶּקֶת!');
    $('bmQuizFeedback').classList.remove('hidden');
    $('bmQuizNextBtn').textContent = quizIdx + 1 < activeChapter.quiz.length ? 'הַשְּׁאֵלָה הַבָּאָה ←' : 'סִיּוּם הַבֹּחַן ⚜️';
    $('bmQuizNextBtn').classList.remove('hidden');
    wrapAllHebrew($('bmQuizFeedback'));
    wrapAllHebrew($('bmQuizNextBtn'));
  }

  function finishChapterQuiz() {
    const total = activeChapter.quiz.length;
    const pct = Math.round((quizFirstTry / total) * 100);
    const adult = getProfile().adult;
    const cKey = chapterKey(activeBook.id, activeChapter.num);
    const prev = adult.completedChapters[cKey];
    adult.completedChapters[cKey] = {
      bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
      attempts: (prev ? prev.attempts : 0) + 1,
      minHovers: prev ? Math.min(prev.minHovers, hoveredWordsSet.size) : hoveredWordsSet.size,
      lastAt: new Date().toISOString()
    };

    const newlyUnlocked = [];
    const tryUnlock = (id) => {
      if (unlockSeal(id)) {
        const obj = SEALS.find((s) => s.id === id);
        if (obj) newlyUnlocked.push(obj);
      }
    };
    tryUnlock('seal-gate');
    if (pct >= 90) tryUnlock('seal-mastery');
    if (!prefs.nikud) tryUnlock('seal-no-nikud');
    if (Object.keys(adult.completedChapters).length >= 3) tryUnlock('seal-matmid');
    saveProfiles();
    core.playFanfare();

    $('bmQuizActiveWrap').classList.add('hidden');
    $('bmQuizSummary').classList.remove('hidden');
    $('bmSummaryTitle').textContent = pct >= 90 ? 'יִשַּׁר כֹּחַ! בְּקִיאוּת מְצֻיֶּנֶת!' : 'יִשַּׁר כֹּחַ עַל הַלִּמּוּד!';
    $('bmSummaryStats').innerHTML = `
      <div class="bm-stat-tile"><strong>${quizFirstTry}/${total}</strong><span>בַּנִּסָּיוֹן הָרִאשׁוֹן</span></div>
      <div class="bm-stat-tile"><strong>${pct}%</strong><span>צִיּוּן</span></div>
      <div class="bm-stat-tile"><strong>${hoveredWordsSet.size}</strong><span>רִחוּפֵי מִלִּים</span></div>
    `;

    if (newlyUnlocked.length) {
      $('bmNewSealsBox').innerHTML = `⚜️ חוֹתָם חָדָשׁ: ` + newlyUnlocked.map((s) => `${s.icon} ${s.heTitle}`).join(' • ');
      $('bmNewSealsBox').classList.remove('hidden');
    } else {
      $('bmNewSealsBox').classList.add('hidden');
    }

    updateHeaderCounts();
    wrapAllHebrew($('bmQuizSummary'));
  }

  // ==========================================================
  // Spaced-Repetition Flashcards View (Dynamic Lexicon Resolution)
  // ==========================================================
  function getFcList() {
    const deck = getActiveDeck(getProfile().adult);
    let list = fcFilter === 'due' ? deck.filter(core.isCardDue) : deck.slice();
    if (fcOrderIds.length) {
      const map = Object.create(null);
      list.forEach((c) => { map[c.cardId || c.id] = c; });
      const ordered = fcOrderIds.map((id) => map[id]).filter(Boolean);
      const rest = list.filter((c) => !fcOrderIds.includes(c.cardId || c.id));
      list = [...ordered, ...rest];
    }
    return list;
  }

  function renderFlashcards() {
    if (migrateAdultFlashcards(getProfile().adult)) updateHeaderCounts();
    document.querySelectorAll('#bmFcFilterSeg button').forEach((b) => {
      b.classList.toggle('active', b.dataset.fcf === fcFilter);
    });
    const list = getFcList();
    if (!list.length) {
      $('bmFcEmpty').classList.remove('hidden');
      $('bmFcActive').classList.add('hidden');
      wrapAllHebrew($('bmFcEmpty'));
      return;
    }

    $('bmFcEmpty').classList.add('hidden');
    $('bmFcActive').classList.remove('hidden');
    if (fcIdx >= list.length) fcIdx = 0;

    const card = list[fcIdx];
    const cid = card.cardId || card.id;
    const srcApi = window.ReaderEngine && window.ReaderEngine.sourceIndex;
    const primarySenseId = (card.senseIds && card.senseIds[0]) || null;
    const resolved = card.targetId ? lexEngine.resolveTarget(card.targetId, primarySenseId) : null;

    const frontWord = (resolved && resolved.headword) || card.fallbackWord || card.word || '';
    const rootInfo = resolved && resolved.root;
    const typeLabel = card.type === 'phrase' ? 'בִּטּוּי'
      : card.type === 'abbreviation' ? 'רָאשֵׁי תֵּבוֹת'
      : card.type === 'root' ? 'שׁוֹרֶשׁ'
      : (rootInfo ? `שׁוֹרֶשׁ: ${rootInfo.display}` : 'מִלָּה');

    $('bmFlashcard').classList.remove('flipped');
    $('bmFcRootChip').textContent = typeLabel;
    $('bmFcWord').textContent = fmtHe(frontWord);
    $('bmFcMeaning').textContent = (resolved && resolved.tooltipGloss) || card.fallbackMeaning || card.meaning || 'Unresolved term';

    const encForms = (card.encounters || []).map((e) => e.form).filter(Boolean);
    if (encForms.length) {
      const uniq = Array.from(new Set(encForms)).slice(0, 3).map(fmtHe).join(' • ');
      $('bmFcTenses').textContent = `בַּטֶּקְסְט: ${uniq}`;
      $('bmFcTenses').classList.remove('hidden');
    } else {
      $('bmFcTenses').classList.add('hidden');
    }

    // Build Rich Card & Categorized Library Sources panel
    const richPanel = $('bmFcRichPanel');
    if (richPanel) {
      const parts = [];

      // Ambiguous legacy migration prompt (never silently guess!)
      if (Array.isArray(card.needsDisambiguation) && card.needsDisambiguation.length) {
        const btns = card.needsDisambiguation.map((tid) => {
          const t = lexEngine.resolveTarget(tid);
          return t ? `<button type="button" class="bm-wc-cand bm-disambig-btn" data-tid="${tid}"><span dir="rtl" style="font-family:var(--font-he);font-size:17px">${fmtHe(t.headword)}</span> — ${t.tooltipGloss}</button>` : '';
        }).join('');
        parts.push(`<div class="bm-rich-sec"><h4>⚠️ Choose Exact Meaning for Migrated Card</h4><div class="bm-wc-cands">${btns}</div></div>`);
      }

      if (resolved && resolved.kind === 'lexeme') {
        const lex = resolved.lexeme;
        const headerMeta = [lex.partOfSpeech, lex.binyan ? `binyan: ${lex.binyan}` : '', rootInfo ? `root: ${rootInfo.display}` : ''].filter(Boolean).join(' • ');
        const coreText = (lex.rich && lex.rich.core) || resolved.tooltipGloss;
        parts.push(`<div class="bm-rich-sec"><h4>✨ Core Meaning${headerMeta ? ` (${headerMeta})` : ''}</h4><p>${coreText}</p></div>`);

        if (resolved.preferredSense) {
          parts.push(`<div class="bm-rich-sec"><h4>★ Passage Sense</h4><p><strong>${resolved.preferredSense.gloss}</strong>${resolved.preferredSense.explanation ? ' — ' + resolved.preferredSense.explanation : ''}</p></div>`);
        } else if (lex.senses && lex.senses.length > 1) {
          parts.push(`<div class="bm-rich-sec"><h4>📖 Senses</h4><ul>${lex.senses.map((s) => `<li><strong>${s.gloss}</strong>${s.explanation ? ' — ' + s.explanation : ''}</li>`).join('')}</ul></div>`);
        }

        if (encForms.length) {
          parts.push(`<div class="bm-rich-sec"><h4>🔍 Forms Encountered</h4><p dir="rtl" style="text-align:right;font-family:var(--font-he);font-size:19px">${Array.from(new Set(encForms)).map(fmtHe).join(' • ')}</p></div>`);
        }
        if (lex.rich && lex.rich.biblical) {
          parts.push(`<div class="bm-rich-sec"><h4>📜 Biblical &amp; Rabbinic Context</h4><p>${lex.rich.biblical}</p></div>`);
        }
        if (lex.rich && Array.isArray(lex.rich.daily) && lex.rich.daily.length) {
          parts.push(`<div class="bm-rich-sec"><h4>💬 Daily &amp; Modern Usage</h4><ul>${lex.rich.daily.map((d) => `<li>${d}</li>`).join('')}</ul></div>`);
        }
        if (rootInfo) {
          const members = lexEngine.getRootMembers(rootInfo.id).filter((m) => m.id !== lex.id);
          if (members.length) {
            const relStr = members.map((m) => `<span dir="rtl" style="font-family:var(--font-he);font-size:17px">${fmtHe(m.headword.vocalized)}</span> (${m.senses[0] ? m.senses[0].gloss : ''})`).join(' • ');
            parts.push(`<div class="bm-rich-sec"><h4>🌱 Related Words (Root ${rootInfo.display})</h4><p>${relStr}${lex.rich && lex.rich.extraRelated ? ' • ' + lex.rich.extraRelated : ''}</p></div>`);
          }
        }
      } else if (resolved && resolved.kind === 'phrase') {
        parts.push(`<div class="bm-rich-sec"><h4>✨ Idiomatic Meaning</h4><p>${resolved.tooltipGloss}</p></div>`);
        if (resolved.literal) parts.push(`<div class="bm-rich-sec"><h4>🔤 Literal Breakdown</h4><p>${resolved.literal}</p></div>`);
        if (resolved.notes) parts.push(`<div class="bm-rich-sec"><h4>📜 Context</h4><p>${resolved.notes}</p></div>`);
      } else if (resolved && resolved.kind === 'abbreviation') {
        parts.push(`<div class="bm-rich-sec"><h4>✨ Meaning</h4><p>${resolved.tooltipGloss}</p></div>`);
        if (resolved.expansion) parts.push(`<div class="bm-rich-sec"><h4>📜 Stands For</h4><p dir="rtl" style="text-align:right;font-family:var(--font-he);font-size:19px">${fmtHe(resolved.expansion)}</p></div>`);
      } else {
        const label = card.type === 'imported' ? 'Imported Definition' : 'Unresolved Term';
        parts.push(`<div class="bm-rich-sec"><h4>${label}</h4><p>${(resolved && resolved.tooltipGloss) || card.fallbackMeaning || 'Add your own definition in Personal Note below.'}</p></div>`);
      }

      // Categorized Library Sources
      const sources = srcApi && srcApi.findSourcesForLexical
        ? srcApi.findSourcesForLexical(lexEngine, card, 6)
        : [];
      if (sources.length) {
        parts.push(`<div class="bm-rich-sec"><h4>📚 Sources in Your Library (${sources.length}) — tap to jump</h4><div class="bm-src-list">${sources.map((s, si) => {
          const bCls = s.matchType === 'same-word' ? 'same' : (s.matchType === 'exact-phrase' ? 'phrase' : '');
          return `<button type="button" class="bm-src-item" data-src-idx="${si}"><div class="bm-src-ref">← ${fmtHe(s.ref)} <span class="bm-src-badge ${bCls}">${s.matchLabel}</span></div><div class="bm-src-snip">${fmtHe(s.snippetHtml)}</div></button>`;
        }).join('')}</div></div>`);
      } else {
        parts.push(`<div class="bm-rich-sec"><h4>📚 Sources in Your Library</h4><p style="color:#64748b;font-size:13.5px">Open more chapters on the shelves to automatically discover where this word appears.</p></div>`);
      }

      // Personal Flashcard Note (stored in adult.notes['fc:<cardId>'] so dictionary upgrades never overwrite it!)
      const noteKey = 'fc:' + cid;
      const savedFcNote = (getProfile().adult.notes || {})[noteKey] || '';
      const isRtlNote = prefs.noteDir === 'rtl';
      parts.push(`<div class="bm-rich-sec"><div class="bm-note-dir-row" dir="ltr"><h4 style="margin:0;border:none;padding:0">✒️ Personal Note</h4><button type="button" id="bmFcNoteDirBtn" class="bm-note-dir-btn">${isRtlNote ? 'עִב RTL ⇄' : 'EN LTR ⇄'}</button></div><textarea id="bmFcNoteInput" class="bm-fc-note-area ${isRtlNote ? 'is-rtl' : 'is-ltr'}" dir="${isRtlNote ? 'rtl' : 'ltr'}" rows="2" placeholder="${isRtlNote ? 'כְּתֹב הֶעָרָה אִישִׁית…' : 'Write your own note, mnemonic, or question for this card…'}">${savedFcNote.replace(/</g, '&lt;')}</textarea></div>`);

      richPanel.innerHTML = parts.join('');
      richPanel.querySelectorAll('.bm-disambig-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.tid;
          const adult = getProfile().adult;
          const oldNote = adult.notes && adult.notes['fc:' + cid];
          card.cardId = 'card:' + tid;
          card.id = 'card:' + tid;
          card.type = 'lexeme';
          card.targetId = tid;
          delete card.needsDisambiguation;
          card.updatedAt = Date.now();
          if (oldNote) {
            adult.notes['fc:' + card.cardId] = oldNote;
            delete adult.notes['fc:' + cid];
            stamp(adult, 'note:fc:' + card.cardId);
          }
          saveProfiles();
          renderFlashcards();
        });
      });
      const fcNoteDirBtn = $('bmFcNoteDirBtn');
      if (fcNoteDirBtn) {
        fcNoteDirBtn.addEventListener('click', () => {
          core.playClick();
          prefs.noteDir = prefs.noteDir === 'rtl' ? 'ltr' : 'rtl';
          savePrefs();
          syncAllNoteDirs();
        });
      }
      const fcNoteEl = $('bmFcNoteInput');
      if (fcNoteEl) {
        fcNoteEl.addEventListener('input', () => {
          const adult = getProfile().adult;
          const val = fcNoteEl.value.trim();
          stamp(adult, 'note:' + noteKey);
          if (val) adult.notes[noteKey] = val;
          else delete adult.notes[noteKey];
          saveProfiles();
        });
      }
      richPanel.querySelectorAll('.bm-src-item').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const s = sources[Number(btn.dataset.srcIdx)];
          if (!s) return;
          const sefer = LIBRARY.find((x) => x.id === s.seferId);
          const book = sefer && (sefer.books || []).find((b) => b.id === s.bookId);
          const chap = book && (book.chapters || []).find((c) => c.num === s.chapNum);
          if (!sefer || !book || !chap) return;
          await openChapter(sefer, book, chap);
          setTimeout(() => {
            const target = document.querySelector(`.bm-halachah[data-h-idx="${s.halIdx}"]`);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              target.classList.remove('jump-highlight');
              void target.offsetWidth;
              target.classList.add('jump-highlight');
            }
          }, 80);
        });
      });
      richPanel.classList.add('hidden');
    }

    $('bmFcCounter').textContent = `${fcIdx + 1} / ${list.length}`;
    $('bmFcRemoveBtn').onclick = () => {
      core.playClick();
      deleteCard(getProfile().adult, cid);
      updateHeaderCounts();
      renderFlashcards();
    };

    const rate = (r) => {
      core.playClick();
      core.rateFlashcard(card, r);
      saveProfiles();
      fcIdx = (fcIdx + 1) % Math.max(1, getFcList().length);
      updateHeaderCounts();
      renderFlashcards();
    };
    $('bmRateHard').onclick = () => rate('hard');
    $('bmRateGood').onclick = () => rate('good');
    $('bmRateEasy').onclick = () => rate('easy');

    // Deck list (collapsed by default, clickable to open any card directly)
    const allDeck = getActiveDeck(getProfile().adult);
    const deckTotalEl = $('bmFcDeckTotal');
    if (deckTotalEl) deckTotalEl.textContent = String(allDeck.length);

    const deckList = $('bmFcDeckList');
    deckList.innerHTML = '';
    allDeck.forEach((c) => {
      const cId = c.cardId || c.id;
      const cRes = c.targetId ? lexEngine.resolveTarget(c.targetId, (c.senseIds && c.senseIds[0]) || null) : null;
      const row = document.createElement('div');
      row.className = 'bm-fc-row' + (cId === cid ? ' current' : '');
      const hasNote = Boolean((getProfile().adult.notes || {})['fc:' + cId]);
      const dispWord = fmtHe((cRes && cRes.headword) || c.fallbackWord || c.word || '');
      const dispMean = (cRes && cRes.tooltipGloss) || c.fallbackMeaning || c.meaning || '';
      row.innerHTML = `<div><strong>${dispWord}</strong>${hasNote ? ' <span title="Has note">✒️</span>' : ''} <small class="no-hover-wrap" style="color:#64748b">(${dispMean})</small></div>`;
      row.addEventListener('click', () => {
        core.playClick();
        fcFilter = 'all';
        fcOrderIds = [];
        const activeNow = getActiveDeck(getProfile().adult);
        const targetIdx = activeNow.findIndex((x) => (x.cardId || x.id) === cId);
        fcIdx = targetIdx >= 0 ? targetIdx : 0;
        renderFlashcards();
        $('bmFlashcard').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'bm-pill bm-danger';
      rm.style.padding = '3px 9px';
      rm.textContent = '✕';
      rm.addEventListener('click', (ev) => {
        ev.stopPropagation();
        deleteCard(getProfile().adult, cId);
        updateHeaderCounts();
        renderFlashcards();
      });
      row.appendChild(rm);
      deckList.appendChild(row);
    });
  }

  // ==========================================================
  // Illuminated Seals (Adult Rewards)
  // ==========================================================
  function unlockSeal(id) {
    const adult = getProfile().adult;
    if (adult.seals.includes(id)) return false;
    adult.seals.push(id);
    saveProfiles();
    updateHeaderCounts();
    return true;
  }

  function openSealsModal() {
    core.playClick();
    const p = getProfile();
    $('bmSealsSub').textContent = `${p.name}: ${p.adult.seals.length} מִתּוֹךְ ${SEALS.length} חוֹתָמוֹת`;
    const grid = $('bmSealsGrid');
    grid.innerHTML = '';
    SEALS.forEach((s) => {
      const ok = p.adult.seals.includes(s.id);
      const tile = document.createElement('div');
      tile.className = `bm-seal-tile ${ok ? 'unlocked' : 'locked'}`;
      tile.innerHTML = `
        <div class="bm-seal-medallion">${s.icon}</div>
        <strong>${fmtHe(s.heTitle)}</strong>
        <span>${fmtHe(s.desc)}</span>
      `;
      grid.appendChild(tile);
    });
    $('bmSealsModal').classList.remove('hidden');
    wrapAllHebrew($('bmSealsModal'));
  }

  // ==========================================================
  // Events & Init
  // ==========================================================
  function bindEvents() {
    $('bmHomeBtn').addEventListener('click', () => { core.playClick(); renderLibrary(); showView('bmLibraryView'); });
    $('bmBackLibBtn').addEventListener('click', () => { core.playClick(); renderLibrary(); showView('bmLibraryView'); });
    $('bmFcBackBtn').addEventListener('click', () => { core.playClick(); renderLibrary(); showView('bmLibraryView'); });
    $('bmFcGoReadBtn').addEventListener('click', () => { core.playClick(); renderLibrary(); showView('bmLibraryView'); });
    $('bmSummaryBackBtn').addEventListener('click', () => { core.playClick(); renderLibrary(); showView('bmLibraryView'); });
    $('bmSummaryRetryBtn').addEventListener('click', () => { core.playClick(); startChapterQuiz(); });

    // Topic shelves filter
    document.querySelectorAll('#bmShelvesBar .bm-shelf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        core.playClick();
        activeShelf = btn.dataset.shelf || 'all';
        renderLibrary();
      });
    });

    $('bmTabRead').addEventListener('click', () => { core.playClick(); setStudyTab('read'); });
    $('bmTabQuiz').addEventListener('click', () => { core.playClick(); setStudyTab('quiz'); });
    $('bmGoQuizBtn').addEventListener('click', () => { core.playClick(); setStudyTab('quiz'); });
    $('bmQuizNextBtn').addEventListener('click', () => { core.playClick(); quizIdx += 1; renderQuizQuestion(); });

    // Nikudot & Hover Depth
    $('bmNikudBtn').addEventListener('click', () => {
      core.playClick();
      prefs.nikud = !prefs.nikud;
      savePrefs();
      syncGlobalToggles();
      renderLibrary();
      if ($('bmStudyView').classList.contains('active')) {
        renderHalachot();
        if ($('bmQuizPanel').classList.contains('active')) renderQuizQuestion();
      }
      if ($('bmFlashcardsView').classList.contains('active')) renderFlashcards();
    });
    $('bmDepthBtn').addEventListener('click', () => {
      core.playClick();
      prefs.hoverDepth = prefs.hoverDepth === 'root' ? 'word' : 'root';
      savePrefs();
      syncGlobalToggles();
    });

    // Hover delay selector (in seconds: 0.5s / 1s / 2s)
    document.querySelectorAll('#bmHoverDelaySeg button').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.ms) === Number(prefs.hoverDelayMs));
      btn.addEventListener('click', () => {
        core.playClick();
        prefs.hoverDelayMs = Number(btn.dataset.ms) || 2000;
        savePrefs();
        document.querySelectorAll('#bmHoverDelaySeg button').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Pinned word card (separate Word & Phrase save buttons!)
    $('bmWcClose').addEventListener('click', hideWordCard);
    $('bmWcFlashWord').addEventListener('click', () => {
      if (!pinnedWordObj || !pinnedWordObj.wordSpec) return;
      core.playClick();
      upsertCard(getProfile().adult, pinnedWordObj.wordSpec);
      updateHeaderCounts();
      syncWcFlashBtns();
    });
    $('bmWcFlashPhrase').addEventListener('click', () => {
      if (!pinnedWordObj || !pinnedWordObj.phraseSpec) return;
      core.playClick();
      upsertCard(getProfile().adult, pinnedWordObj.phraseSpec);
      updateHeaderCounts();
      syncWcFlashBtns();
    });

    document.addEventListener('click', (e) => {
      if (!$('bmWordCard').contains(e.target) && !e.target.classList.contains('hw-tok')) {
        hideWordCard();
      }
    });

    // Flashcards nav
    $('bmFlashcardsBtn').addEventListener('click', () => {
      core.playClick();
      fcIdx = 0;
      renderFlashcards();
      showView('bmFlashcardsView');
    });
    $('bmFlashcard').addEventListener('click', () => {
      core.playClick();
      const flipped = $('bmFlashcard').classList.toggle('flipped');
      const rp = $('bmFcRichPanel');
      if (rp) rp.classList.toggle('hidden', !flipped);
    });
    document.querySelectorAll('#bmFcFilterSeg button').forEach((b) => {
      b.addEventListener('click', () => {
        core.playClick();
        fcFilter = b.dataset.fcf;
        fcIdx = 0;
        renderFlashcards();
      });
    });
    const deckToggle = $('bmFcDeckToggle');
    if (deckToggle) {
      deckToggle.addEventListener('click', () => {
        core.playClick();
        const hidden = $('bmFcDeckList').classList.toggle('hidden');
        deckToggle.setAttribute('aria-expanded', String(!hidden));
        $('bmFcDeckArrow').textContent = hidden ? '▾' : '▴';
      });
    }
    $('bmFcShuffleBtn').addEventListener('click', () => {
      core.playClick();
      const ids = getFcList().map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      fcOrderIds = ids;
      fcIdx = 0;
      renderFlashcards();
    });

    // Seals & Profiles modals
    $('bmSealsBtn').addEventListener('click', openSealsModal);
    $('bmCloseSeals').addEventListener('click', () => $('bmSealsModal').classList.add('hidden'));

    $('bmAddProfileBtn').addEventListener('click', () => {
      core.playClick();
      $('bmNewProfName').value = '';
      $('bmAddProfModal').classList.remove('hidden');
      setTimeout(() => $('bmNewProfName').focus(), 50);
    });
    $('bmCloseAddProf').addEventListener('click', () => $('bmAddProfModal').classList.add('hidden'));
    $('bmAddProfForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = $('bmNewProfName').value.trim();
      if (!name) return;
      const np = core.makeProfile(name, profiles.length);
      profiles.push(np);
      activeProfileId = np.id;
      saveProfiles();
      core.setActiveProfileId(np.id);
      $('bmAddProfModal').classList.add('hidden');
      core.playSuccess();
      renderProfileBar();
      updateHeaderCounts();
      renderLibrary();
    });
  }

  // ---------- Profile manage + Settings & Backup ----------
  function refreshAll() {
    renderProfileBar();
    updateHeaderCounts();
    renderLibrary();
    if ($('bmStudyView').classList.contains('active')) renderHalachot();
    if ($('bmFlashcardsView').classList.contains('active')) renderFlashcards();
  }

  function openSettings() {
    core.playClick();
    $('bmFamilyCodeInput').value = core.getFamilyCode();
    $('bmBackupMsg').classList.add('hidden');
    renderManageList();
    $('bmSettingsModal').classList.remove('hidden');
    wrapAllHebrew($('bmSettingsModal'));
  }

  function renderManageList() {
    const box = $('bmManageList');
    box.innerHTML = '';
    profiles.forEach((p) => {
      const row = document.createElement('div');
      row.className = 'bm-manage-row';
      const nm = document.createElement('strong');
      nm.className = 'no-hover-wrap';
      nm.textContent = p.name;
      const ren = document.createElement('button');
      ren.type = 'button';
      ren.className = 'bm-pill bm-subtle';
      ren.textContent = '✏️ עֲרֹךְ שֵׁם';
      ren.addEventListener('click', () => {
        const nn = window.prompt('שֵׁם חָדָשׁ:', p.name);
        if (nn && core.renameProfile(profiles, p.id, nn)) { refreshAll(); renderManageList(); wrapAllHebrew(box); }
      });
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'bm-pill bm-danger';
      del.textContent = '🗑️ מְחַק';
      del.addEventListener('click', () => {
        if (profiles.length <= 1) { window.alert('אִי אֶפְשָׁר לִמְחֹק אֶת הַפְּרוֹפִיל הָאַחֲרוֹן.'); return; }
        if (!window.confirm('לִמְחֹק אֶת "' + p.name + '" וְאֶת כָּל הַהִתְקַדְּמוּת שֶׁלּוֹ?')) return;
        const next = core.deleteProfile(profiles, p.id);
        if (next) { activeProfileId = next; refreshAll(); renderManageList(); wrapAllHebrew(box); }
      });
      row.appendChild(nm); row.appendChild(ren); row.appendChild(del);
      box.appendChild(row);
    });
    wrapAllHebrew(box);
  }

  function showBackupMsg(text, ok) {
    const m = $('bmBackupMsg');
    m.textContent = text;
    m.className = 'bm-quiz-fb ' + (ok ? 'ok' : 'warn');
  }

  $('bmSettingsBtn').addEventListener('click', openSettings);
  $('bmCloseSettings').addEventListener('click', () => $('bmSettingsModal').classList.add('hidden'));
  $('bmSaveFamilyCode').addEventListener('click', () => {
    core.setFamilyCode($('bmFamilyCodeInput').value);
    showBackupMsg('✓ קוֹד הַמִּשְׁפָּחָה נִשְׁמַר', true);
  });
  $('bmExportBtn').addEventListener('click', () => {
    core.setFamilyCode($('bmFamilyCodeInput').value);
    core.downloadFamilyBackup();
    showBackupMsg('✓ הַגִּבּוּי יָרַד לַמַּחְשֵׁב', true);
  });
  $('bmImportFile').addEventListener('change', (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = core.importAndMergeFamilyBackup(String(reader.result));
      if (!res.ok) { showBackupMsg(res.error, false); return; }
      profiles = core.loadProfiles();
      activeProfileId = core.getActiveProfileId(profiles);
      refreshAll();
      renderManageList();
      showBackupMsg('✓ מוּזָג: ' + res.mergedProfiles + ' מְעֻדְכָּנִים, ' + res.addedProfiles + ' חֲדָשִׁים', true);
    };
    reader.readAsText(f);
    ev.target.value = '';
  });

  window.addEventListener('lwg:synced', () => {
    profiles = core.loadProfiles();
    activeProfileId = core.getActiveProfileId(profiles);
    profiles.forEach((p) => migrateAdultFlashcards(p.adult));
    renderProfileBar();
    updateHeaderCounts();
    renderLibrary();
    // Do NOT re-render the study view or flashcard view while the user is reading/typing
    // (re-rendering flips an open flashcard back to the front and hides its panel!)
    const fcActive = $('bmFlashcardsView').classList.contains('active');
    const isFlipped = $('bmFlashcard').classList.contains('flipped');
    const typingNote = document.activeElement && (document.activeElement.id === 'bmFcNoteInput' || document.activeElement.tagName === 'TEXTAREA');
    if (fcActive && !isFlipped && !typingNote) {
      renderFlashcards();
    }
  });

  // Init (backup legacy flashcards once before idempotent migration!)
  backupLegacyOnce(profiles);
  profiles.forEach((p) => migrateAdultFlashcards(p.adult));
  renderProfileBar();
  updateHeaderCounts();
  syncGlobalToggles();
  renderLibrary();
  bindEvents();
  wrapAllHebrew(document.body);
})();

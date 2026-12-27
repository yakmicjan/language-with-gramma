(function () {
  const { dict, roots, core } = window.ReaderEngine;
  const { LIBRARY, SEALS } = window.BM.data;
  const $ = (id) => document.getElementById(id);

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
    return prefs.nikud ? text : roots.stripNiqqud(text);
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
    getDelayMs: () => prefs.hoverDelayMs,
    getDepth: () => prefs.hoverDepth,
    onHoverWord: (word) => {
      const clean = roots.stripNiqqud(word);
      if (clean && !hoveredWordsSet.has(clean)) {
        hoveredWordsSet.add(clean);
        updateHoverCountUI();
      }
    }
  });

  function wrapAllHebrew(el) {
    hoverCtrl.wrap(el || document.body);
  }

  // ==========================================================
  // Header, Profiles & Global Toggles
  // ==========================================================
  function updateHeaderCounts() {
    const p = getProfile().adult;
    const dueCount = p.flashcards.filter(core.isCardDue).length;
    $('bmFcCount').textContent = `${dueCount}/${p.flashcards.length}`;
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
        return (tmp.textContent || tmp.innerText || '').replace(/\s+([.,!?;:])/g, '$1').replace(/\s+/g, ' ').trim();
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
    activeHalachot.forEach((h) => { if (h && h.he) indexVocalText(h.he); });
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

      // Render clickable + hoverable Hebrew words (preserving vocalized form even when nikud toggle is OFF!)
      const textEl = card.querySelector('.bm-hal-text');
      const vocalParts = hal.he.split(/(\s+)/);
      const displayParts = fmtHe(hal.he).split(/(\s+)/);
      const createdToks = [];
      const vocalWords = [];
      displayParts.forEach((tok, pIdx) => {
        const vTok = vocalParts[pIdx] || tok;
        if (/[\u0590-\u05FF]/.test(tok)) {
          const sp = document.createElement('span');
          sp.className = 'hw-tok';
          sp.textContent = tok;
          sp.dataset.vocal = vTok;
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
      const phrasesApi = window.ReaderEngine && window.ReaderEngine.phrases;
      if (phrasesApi && createdToks.length >= 2) {
        const spans = phrasesApi.findPhraseSpans(vocalWords, dict);
        spans.forEach((sp, sIdx) => {
          const pid = `bm-${idx}-${sIdx}`;
          const dispPhrase = createdToks.slice(sp.start, sp.end + 1).map((el) => el.textContent).join(' ');
          for (let k = sp.start; k <= sp.end; k++) {
            createdToks[k].classList.add('hw-phrase');
            createdToks[k].dataset.phraseId = pid;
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
  // Vocalization Map & Context-True Flashcard Resolution
  // (Consistent nikudot + never force an unrelated root!)
  // ==========================================================
  const vocalMap = Object.create(null);

  function cleanEdgePunct(s) {
    return (s || '').replace(/^[“”"'„(\[—–\u05BE]+|[“”"'.,!?;:)\[\]\u05C3—–\u05BE]+$/g, '').trim();
  }

  function indexVocalToken(tok) {
    const c = cleanEdgePunct(tok);
    if (!c || !/[\u0591-\u05C7]/.test(c)) return;
    const plain = roots.stripNiqqud(c);
    if (plain && !vocalMap[plain]) vocalMap[plain] = c;
    const richApi = window.ReaderEngine && window.ReaderEngine.richCards;
    if (richApi) {
      const dec = richApi.deconstructWord(c);
      if (dec.plainBase && /[\u0591-\u05C7]/.test(dec.base) && !vocalMap[dec.plainBase]) {
        vocalMap[dec.plainBase] = dec.base;
      }
    }
  }

  function indexVocalText(str) {
    if (!str) return;
    String(str).split(/[\s־—–/•]+/).forEach(indexVocalToken);
  }

  function initVocalIndex() {
    LIBRARY.forEach((s) => {
      indexVocalText(s.title);
      indexVocalText(s.subtitle);
      (s.books || []).forEach((b) => {
        indexVocalText(b.title);
        indexVocalText(b.desc);
        (b.chapters || []).forEach((ch) => {
          indexVocalText(ch.title);
          (ch.halachot || []).forEach((h) => indexVocalText(h.he));
          (ch.quiz || []).forEach((q) => {
            indexVocalText(q.prompt);
            (q.choices || []).forEach(indexVocalText);
          });
        });
      });
    });
    Object.keys(sefariaCache || {}).forEach((k) => {
      (sefariaCache[k] || []).forEach((h) => indexVocalText(h && h.he));
    });
    const vfMap = roots.VERB_FAMILIES || {};
    Object.keys(vfMap).forEach((k) => {
      const f = vfMap[k];
      [f.presentM, f.presentF, f.pastM, f.pastF, f.futureM, f.futureF, f.inf].forEach(indexVocalToken);
    });
    const richApi = window.ReaderEngine && window.ReaderEngine.richCards;
    if (richApi && richApi.RICH_CARDS) {
      Object.keys(richApi.RICH_CARDS).forEach((k) => indexVocalText(richApi.RICH_CARDS[k].headword));
    }
  }

  function ensureVocalized(text) {
    if (!text) return '';
    // Keep "X / Y" root headwords intact
    if (text.includes(' / ')) return text;
    return String(text).split(/(\s+)/).map((part) => {
      if (!/[\u0590-\u05FF]/.test(part)) return part;
      if (/[\u0591-\u05C7]/.test(part)) return part;
      const c = cleanEdgePunct(part);
      const plain = roots.stripNiqqud(c);
      return (plain && vocalMap[plain]) ? vocalMap[plain] : part;
    }).join('');
  }

  function recoverWordByMeaning(meaning) {
    if (!meaning || !dict.HE_DICT) return null;
    const target = String(meaning).trim().toLowerCase();
    const keys = Object.keys(dict.HE_DICT);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (String(dict.HE_DICT[k]).trim().toLowerCase() === target) {
        return ensureVocalized(k);
      }
    }
    return null;
  }

  function vfMatchesMeaning(wordMeaning, vf) {
    if (!vf) return false;
    if (!wordMeaning || wordMeaning === 'Hebrew term') return true;
    const mLow = String(wordMeaning).toLowerCase();
    const vTokens = (String(vf.meaning).toLowerCase().match(/[a-z]{3,}/g) || []);
    for (let i = 0; i < vTokens.length; i++) {
      const st = vTokens[i].length >= 5 ? vTokens[i].slice(0, 4) : vTokens[i];
      if (mLow.indexOf(st) >= 0) return true;
    }
    return false;
  }

  // Resolves a clicked word or phrase into a clean, non-forced flashcard specification
  function resolveFlashcardSpec(rawWord, rawMeaning, isPhrase) {
    const richApi = window.ReaderEngine && window.ReaderEngine.richCards;
    const cleaned = cleanEdgePunct(rawWord);
    const vocalFull = ensureVocalized(cleaned);

    if (isPhrase || (cleaned.includes(' ') && !cleaned.includes(' / '))) {
      const plainPhrase = roots.stripNiqqud(cleaned).replace(/\s+/g, ' ').trim();
      return {
        id: `phrase:${plainPhrase}`,
        word: vocalFull,
        meaning: rawMeaning || 'Hebrew phrase',
        vf: null,
        rc: null,
        isPhrase: true,
        sourceWord: vocalFull
      };
    }

    const decon = richApi ? richApi.deconstructWord(vocalFull) : { base: vocalFull, plainBase: roots.stripNiqqud(vocalFull), prefix: '' };
    const baseVocal = ensureVocalized(decon.base || vocalFull);
    const basePlain = decon.plainBase || roots.stripNiqqud(baseVocal);

    let baseMeaning = rawMeaning;
    if (decon.prefix || !baseMeaning || baseMeaning === 'Hebrew term') {
      const baseInfo = dict.lookupFull(baseVocal);
      if (baseInfo && baseInfo.meaning) baseMeaning = baseInfo.meaning;
    }
    if (!baseMeaning) baseMeaning = 'Hebrew term';

    const vfCand = roots.lookupVerbFamily(baseVocal);
    const rc = richApi ? richApi.findRichCard(baseVocal, vfMatchesMeaning(baseMeaning, vfCand) ? vfCand : null, baseMeaning) : null;
    const vf = (rc || vfMatchesMeaning(baseMeaning, vfCand)) ? vfCand : null;

    if (rc) {
      return {
        id: `root:${rc.root}`,
        word: rc.headword,
        meaning: baseMeaning,
        vf: vf || null,
        rc,
        isPhrase: false,
        sourceWord: vocalFull
      };
    }
    if (vf) {
      return {
        id: `root:${vf.root}`,
        word: vf.presentM,
        meaning: baseMeaning,
        vf,
        rc: null,
        isPhrase: false,
        sourceWord: vocalFull
      };
    }

    // Standalone word (noun, adjective, particle, loanword, or term whose context differs from any verb root):
    // Do NOT force a root — keep the exact vocalized word and its exact definition!
    return {
      id: basePlain || roots.stripNiqqud(vocalFull),
      word: baseVocal,
      meaning: baseMeaning,
      vf: null,
      rc: null,
      isPhrase: false,
      sourceWord: vocalFull
    };
  }

  function normalizeAdultFlashcards(adult) {
    if (!adult || !Array.isArray(adult.flashcards)) return false;
    const richApi = window.ReaderEngine && window.ReaderEngine.richCards;
    const seen = Object.create(null);
    const out = [];
    let changed = false;

    adult.flashcards.forEach((c) => {
      if (!c || !c.word) return;
      let curId = c.id;
      let curWord = c.word;
      let curMeaning = c.meaning || '';
      let curVf = c.vf || null;

      // 1. Auto-heal any card previously forced onto a mismatched root (e.g. בֹּרִי -> ב–ר–א "To create")
      if (curId && curId.indexOf('root:') === 0 && richApi) {
        const rootName = curId.slice(5);
        const forcedRc = richApi.RICH_CARDS && richApi.RICH_CARDS[rootName];
        if (forcedRc && curMeaning && !richApi.meaningMatchesRichCard(curMeaning, forcedRc)) {
          const recovered = recoverWordByMeaning(curMeaning);
          if (recovered) {
            curWord = recovered;
            curId = roots.stripNiqqud(recovered);
            curVf = null;
            changed = true;
          } else {
            // Unlink the wrong root id so it falls back to its own meaning cleanly
            curId = roots.stripNiqqud(c.sourceWord || curWord);
            if (c.sourceWord) curWord = ensureVocalized(c.sourceWord);
            curVf = null;
            changed = true;
          }
        }
      }

      // 2. Resolve canonical spec (preserving nikudot & checking semantic match!)
      let canonId = curId;
      let canonWord = ensureVocalized(curWord);
      let canonMeaning = curMeaning;
      let canonVf = curVf;

      if (curId && curId.indexOf('phrase:') === 0) {
        canonWord = ensureVocalized(curWord);
      } else if (!curWord.includes(' / ')) {
        const isPh = curWord.includes(' ') && (!curId || curId.indexOf('root:') !== 0);
        // Strip old "(word: gloss)" suffix from phrase meanings if needed
        const cleanMean = isPh ? curMeaning.replace(/\s*\([^()]*:\s*[^()]*\)\s*$/, '').trim() : curMeaning;
        const spec = resolveFlashcardSpec(curWord, cleanMean, isPh);
        canonId = spec.id;
        canonWord = spec.word;
        canonMeaning = spec.meaning || cleanMean;
        canonVf = spec.vf;
      }

      if (canonId !== c.id || canonWord !== c.word || canonMeaning !== c.meaning) changed = true;

      if (seen[canonId]) {
        changed = true;
        const oldNote = adult.notes && adult.notes['fc:' + c.id];
        if (oldNote && c.id !== canonId) {
          const curNote = adult.notes['fc:' + canonId];
          adult.notes['fc:' + canonId] = curNote ? `${curNote}\n${oldNote}` : oldNote;
          delete adult.notes['fc:' + c.id];
          stamp(adult, 'note:fc:' + canonId);
        }
        return;
      }

      if (c.id !== canonId && adult.notes && adult.notes['fc:' + c.id]) {
        if (!adult.notes['fc:' + canonId]) {
          adult.notes['fc:' + canonId] = adult.notes['fc:' + c.id];
        }
        delete adult.notes['fc:' + c.id];
        stamp(adult, 'note:fc:' + canonId);
      }

      const copy = Object.assign({}, c, {
        id: canonId,
        word: canonWord,
        meaning: canonMeaning,
        vf: canonVf
      });
      seen[canonId] = copy;
      out.push(copy);
    });

    if (changed) {
      adult.flashcards = out;
      saveProfiles();
    }
    return changed;
  }

  function syncWcFlashBtn() {
    if (!pinnedWordObj || !pinnedWordObj.spec) return;
    const deck = getProfile().adult.flashcards;
    const exists = deck.some((c) => c.id === pinnedWordObj.spec.id);
    $('bmWcFlash').textContent = exists ? '✓ בַּכַּרְטִיסִיּוֹת (הָסֵר)' : '＋ הוֹסֵף לַכַּרְטִיסִיּוֹת';
    wrapAllHebrew($('bmWcFlash'));
  }

  function openWordCard(rawWord, el) {
    hoverCtrl.hide();
    const clean = cleanEdgePunct(rawWord);
    if (!clean) return;
    const vocalClean = ensureVocalized(clean);
    const info = dict.lookupFull(vocalClean);
    const phraseEn = el.dataset && el.dataset.phraseEn;
    const phraseVocal = (el.dataset && el.dataset.phraseVocal) || (el.dataset && el.dataset.phraseText) || '';
    const phraseDisp = (el.dataset && el.dataset.phraseText) || phraseVocal;

    const wordMeaning = info ? info.meaning : 'Hebrew term';
    const spec = phraseEn
      ? resolveFlashcardSpec(phraseVocal, phraseEn, true)
      : resolveFlashcardSpec(vocalClean, wordMeaning, false);

    pinnedWordObj = {
      word: phraseEn ? phraseVocal : vocalClean,
      meaning: phraseEn ? phraseEn : wordMeaning,
      spec
    };

    $('bmWcWord').textContent = fmtHe(phraseEn ? phraseDisp : vocalClean);
    $('bmWcMeaning').textContent = pinnedWordObj.meaning;

    if (phraseEn) {
      $('bmWcRoot').innerHTML = `<strong>מִלָּה בַּבִּטּוּי:</strong> ${fmtHe(vocalClean)} — <span dir="ltr">${info ? info.meaning : ''}</span>`;
      $('bmWcRoot').classList.remove('hidden');
    } else if (spec.rc) {
      $('bmWcRoot').innerHTML = `<strong>שׁוֹרֶשׁ:</strong> ${spec.rc.root} — <span dir="ltr">${spec.rc.core.split('.')[0]}</span>`;
      $('bmWcRoot').classList.remove('hidden');
    } else if (spec.vf) {
      $('bmWcRoot').innerHTML = `<strong>שׁוֹרֶשׁ:</strong> ${spec.vf.root} (${spec.vf.meaning}) • ${fmtHe(spec.vf.pastM)} / ${fmtHe(spec.vf.presentM)} / ${fmtHe(spec.vf.futureM)}`;
      $('bmWcRoot').classList.remove('hidden');
    } else if (info && info.prefixHint) {
      $('bmWcRoot').textContent = info.prefixHint;
      $('bmWcRoot').classList.remove('hidden');
    } else {
      $('bmWcRoot').classList.add('hidden');
    }

    syncWcFlashBtn();

    const rect = el.getBoundingClientRect();
    const w = 290;
    let left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(12, Math.min(window.innerWidth - w - 12, left));
    let top = rect.bottom + 8;
    if (top + 190 > window.innerHeight) top = Math.max(12, rect.top - 180);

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
  // Spaced-Repetition Flashcards View
  // ==========================================================
  function getFcList() {
    const deck = getProfile().adult.flashcards;
    let list = fcFilter === 'due' ? deck.filter(core.isCardDue) : deck.slice();
    if (fcOrderIds.length) {
      const map = Object.create(null);
      list.forEach((c) => { map[c.id] = c; });
      const ordered = fcOrderIds.map((id) => map[id]).filter(Boolean);
      const rest = list.filter((c) => !fcOrderIds.includes(c.id));
      list = [...ordered, ...rest];
    }
    return list;
  }

  function renderFlashcards() {
    if (normalizeAdultFlashcards(getProfile().adult)) updateHeaderCounts();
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
    const richApi = window.ReaderEngine && window.ReaderEngine.richCards;
    const srcApi = window.ReaderEngine && window.ReaderEngine.sourceIndex;
    const isPhraseCard = (card.id && card.id.indexOf('phrase:') === 0) || (card.word && card.word.includes(' ') && !card.word.includes(' / '));

    let rc = null;
    if (!isPhraseCard && richApi) {
      if (card.id && card.id.indexOf('root:') === 0 && richApi.RICH_CARDS[card.id.slice(5)]) {
        const cand = richApi.RICH_CARDS[card.id.slice(5)];
        if (richApi.meaningMatchesRichCard(card.meaning, cand)) rc = cand;
      } else {
        rc = richApi.findRichCard(card.word, card.vf, card.meaning);
      }
    }
    const vf = (!isPhraseCard && card.vf && (rc || vfMatchesMeaning(card.meaning, card.vf))) ? card.vf : null;

    const frontWord = rc ? rc.headword : (vf ? vf.presentM : ensureVocalized(card.word));
    const rootLabel = rc ? rc.root : (vf ? vf.root : null);

    $('bmFlashcard').classList.remove('flipped');
    $('bmFcRootChip').textContent = rootLabel ? `שׁוֹרֶשׁ: ${rootLabel}` : (isPhraseCard ? 'בִּטּוּי' : 'מִלָּה');
    $('bmFcWord').textContent = fmtHe(frontWord);
    $('bmFcMeaning').textContent = rc ? rc.core.split('.')[0] : (vf ? `to ${vf.meaning} (${card.meaning})` : card.meaning);

    if (vf) {
      $('bmFcTenses').textContent = `${fmtHe(vf.pastM)} • ${fmtHe(vf.presentM)} • ${fmtHe(vf.futureM)}`;
      $('bmFcTenses').classList.remove('hidden');
    } else if (rc && card.sourceWord && roots.stripNiqqud(card.sourceWord) !== roots.stripNiqqud(rc.headword)) {
      $('bmFcTenses').textContent = `${fmtHe(card.sourceWord)} — ${card.meaning}`;
      $('bmFcTenses').classList.remove('hidden');
    } else {
      $('bmFcTenses').classList.add('hidden');
    }

    // Build Rich Card & Live Library Sources panel
    const richPanel = $('bmFcRichPanel');
    if (richPanel) {
      const parts = [];
      if (rc) {
        parts.push(`<div class="bm-rich-sec"><h4>✨ Core Meaning (Root: ${rc.root})</h4><p>${rc.core}</p></div>`);
        if (card.sourceWord && card.meaning) {
          parts.push(`<div class="bm-rich-sec"><h4>📖 Word Added From Text</h4><p><strong dir="rtl" style="font-family:var(--font-he);font-size:18px">${fmtHe(ensureVocalized(card.sourceWord))}</strong> — ${card.meaning}</p></div>`);
        }
        if (rc.biblical) {
          parts.push(`<div class="bm-rich-sec"><h4>📜 Biblical &amp; Rabbinic Context</h4><p>${rc.biblical}</p></div>`);
        }
        if (Array.isArray(rc.daily) && rc.daily.length) {
          parts.push(`<div class="bm-rich-sec"><h4>💬 Daily &amp; Modern Usage</h4><ul>${rc.daily.map((d) => `<li>${d}</li>`).join('')}</ul></div>`);
        }
        if (rc.related) {
          parts.push(`<div class="bm-rich-sec"><h4>🌱 Related Nouns &amp; Verbs</h4><p>${rc.related}</p></div>`);
        }
      } else {
        parts.push(`<div class="bm-rich-sec"><h4>Core Meaning</h4><p>${card.meaning}</p></div>`);
      }

      const sourceQuery = isPhraseCard ? card.word : (rc ? rc.key : card.word);
      const sources = srcApi ? srcApi.findSources(sourceQuery, vf, rc, 6) : [];
      if (sources.length) {
        parts.push(`<div class="bm-rich-sec"><h4>📚 Sources in Your Library (${sources.length}) — tap to jump</h4><div class="bm-src-list">${sources.map((s, si) => `<button type="button" class="bm-src-item" data-src-idx="${si}"><div class="bm-src-ref">← ${fmtHe(s.ref)}</div><div class="bm-src-snip">${fmtHe(s.snippetHtml)}</div></button>`).join('')}</div></div>`);
      } else {
        parts.push(`<div class="bm-rich-sec"><h4>📚 Sources in Your Library</h4><p style="color:#64748b;font-size:13.5px">Open more chapters on the shelves to automatically discover where this word appears.</p></div>`);
      }

      // Personal Flashcard Note (stored in adult.notes['fc:<id>'] so it syncs with Firebase automatically!)
      const noteKey = 'fc:' + card.id;
      const savedFcNote = (getProfile().adult.notes || {})[noteKey] || '';
      const isRtlNote = prefs.noteDir === 'rtl';
      parts.push(`<div class="bm-rich-sec"><div class="bm-note-dir-row" dir="ltr"><h4 style="margin:0;border:none;padding:0">✒️ Personal Note</h4><button type="button" id="bmFcNoteDirBtn" class="bm-note-dir-btn">${isRtlNote ? 'עִב RTL ⇄' : 'EN LTR ⇄'}</button></div><textarea id="bmFcNoteInput" class="bm-fc-note-area ${isRtlNote ? 'is-rtl' : 'is-ltr'}" dir="${isRtlNote ? 'rtl' : 'ltr'}" rows="2" placeholder="${isRtlNote ? 'כְּתֹב הֶעָרָה אִישִׁית…' : 'Write your own note, mnemonic, or question for this card…'}">${savedFcNote.replace(/</g, '&lt;')}</textarea></div>`);

      richPanel.innerHTML = parts.join('');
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
      const adult = getProfile().adult;
      adult.flashcards = adult.flashcards.filter((c) => c.id !== card.id);
      saveProfiles();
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
    const allDeck = getProfile().adult.flashcards;
    const deckTotalEl = $('bmFcDeckTotal');
    if (deckTotalEl) deckTotalEl.textContent = String(allDeck.length);

    const deckList = $('bmFcDeckList');
    deckList.innerHTML = '';
    allDeck.forEach((c) => {
      const row = document.createElement('div');
      row.className = 'bm-fc-row' + (c.id === card.id ? ' current' : '');
      const hasNote = Boolean((getProfile().adult.notes || {})['fc:' + c.id]);
      const dispWord = fmtHe(ensureVocalized(c.word));
      row.innerHTML = `<div><strong>${dispWord}</strong>${hasNote ? ' <span title="Has note">✒️</span>' : ''} <small class="no-hover-wrap" style="color:#64748b">(${c.meaning})</small></div>`;
      row.addEventListener('click', () => {
        core.playClick();
        fcFilter = 'all';
        fcOrderIds = [];
        const targetIdx = getProfile().adult.flashcards.findIndex((x) => x.id === c.id);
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
        const adult = getProfile().adult;
        adult.flashcards = adult.flashcards.filter((x) => x.id !== c.id);
        saveProfiles();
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

    // Pinned word card
    $('bmWcClose').addEventListener('click', hideWordCard);
    $('bmWcFlash').addEventListener('click', () => {
      if (!pinnedWordObj || !pinnedWordObj.spec) return;
      const adult = getProfile().adult;
      const spec = pinnedWordObj.spec;
      const idx = adult.flashcards.findIndex((c) => c.id === spec.id);
      if (idx >= 0) {
        adult.flashcards.splice(idx, 1);
      } else {
        adult.flashcards.unshift({
          id: spec.id,
          word: spec.word,
          meaning: spec.meaning,
          vf: spec.vf || null,
          sourceWord: spec.sourceWord || pinnedWordObj.word,
          dueAt: Date.now(),
          intervalDays: 0
        });
        if (adult.flashcards.length >= 5) unlockSeal('seal-lexicon');
        if (adult.flashcards.length >= 15) unlockSeal('seal-lexicon-pro');
      }
      core.playClick();
      saveProfiles();
      updateHeaderCounts();
      syncWcFlashBtn();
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
    profiles.forEach((p) => normalizeAdultFlashcards(p.adult));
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

  // Init
  initVocalIndex();
  profiles.forEach((p) => normalizeAdultFlashcards(p.adult));
  renderProfileBar();
  updateHeaderCounts();
  syncGlobalToggles();
  renderLibrary();
  bindEvents();
  wrapAllHebrew(document.body);
})();

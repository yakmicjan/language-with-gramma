(function () {
  // ==========================================================
  // Shared Lightweight Reader Engine Core
  // - Natural/Neural Hebrew & English TTS with speed control
  // - Universal 150ms Hover-to-Translate Tooltip Engine
  // - Spaced-Repetition (SM-2 Light) Flashcard Scheduling
  // - Shared No-Password Profiles (synced across Kids & Adult apps!)
  // ==========================================================

  const PROFILES_KEY = 'g3r_profiles_v1';
  const ACTIVE_PROFILE_KEY = 'g3r_active_profile_v1';
  const FAMILY_CODE_KEY = 'lwg_family_code_v1';
  const CUSTOM_STORIES_KEY = 'g3r_custom_stories_v1';
  const LWG_PROGRESS_KEY = 'lwg_bubblepop_progress_v1';
  const SLAB_SCORE_KEY = 'slab_score_v1';
  const PROFILE_COLORS = ['#1b365d', '#0f766e', '#92400e', '#4f46e5', '#9f1239', '#0369a1', '#065f46'];

  // iOS / mobile speechSynthesis gesture unlock
  let speechUnlocked = false;
  function unlockSpeechOnce() {
    if (speechUnlocked || !('speechSynthesis' in window)) return;
    speechUnlocked = true;
    try {
      const u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  document.addEventListener('pointerdown', unlockSpeechOnce, { once: true, passive: true });
  document.addEventListener('touchstart', unlockSpeechOnce, { once: true, passive: true });

  // --- Audio / TTS ---
  let audioCtx = null;
  let voices = [];
  let prefEn = '';
  let prefHe = '';
  let readingQueue = [];
  let isReading = false;
  let onDoneCb = null;

  function ensureCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function tone(freq, dur, type, vol, delay) {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol || 0.12, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playClick() { tone(520, 0.045, 'sine', 0.06, 0); }
  function playSuccess() {
    tone(440, 0.14, 'triangle', 0.13, 0);
    tone(554.37, 0.16, 'triangle', 0.13, 0.09);
    tone(659.25, 0.24, 'triangle', 0.14, 0.18);
  }
  function playHint() {
    tone(300, 0.13, 'sine', 0.1, 0);
    tone(250, 0.15, 'sine', 0.08, 0.1);
  }
  function playFanfare() {
    [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, i === 3 ? 0.42 : 0.15, 'triangle', 0.14, i * 0.1));
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    voices = window.speechSynthesis.getVoices() || [];
    return voices;
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function isNaturalVoice(v) {
    if (!v || !v.name) return false;
    const n = v.name.toLowerCase();
    return n.includes('natural') || n.includes('neural') || n.includes('online') || n.includes('google') || n.includes('enhanced') || n.includes('premium');
  }

  function scoreVoice(v, targetLang) {
    if (!v || !v.lang) return -1;
    const vl = v.lang.toLowerCase();
    const tl = targetLang.toLowerCase();
    const prefix = tl.split('-')[0];
    if (!(vl.startsWith(prefix) || (prefix === 'he' && vl.startsWith('iw')))) return -1;
    let s = 10;
    if (vl === tl) s += 10;
    const n = (v.name || '').toLowerCase();
    if (n.includes('natural') || n.includes('neural')) s += 60;
    if (n.includes('online')) s += 25;
    if (n.includes('google')) s += 45;
    if (prefix === 'he') {
      if (n.includes('hila')) s += 22;
      if (n.includes('avri')) s += 18;
    }
    if (prefix === 'en') {
      if (n.includes('aria')) s += 20;
      if (n.includes('emma')) s += 18;
      if (n.includes('jenny')) s += 16;
    }
    return s;
  }

  function pickVoice(lang) {
    if (!voices.length) refreshVoices();
    const code = lang === 'he' ? 'he-IL' : 'en-US';
    const pref = lang === 'he' ? prefHe : prefEn;
    if (pref) {
      const m = voices.find((v) => v.name === pref);
      if (m) return m;
    }
    const list = voices
      .map((v) => ({ v, s: scoreVoice(v, code) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s);
    return list.length ? list[0].v : null;
  }

  function stopAudio() {
    isReading = false;
    readingQueue = [];
    onDoneCb = null;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function speakOnce(text, lang, rate) {
    if (!('speechSynthesis' in window) || !text) return;
    stopAudio();
    const targetLang = lang === 'en' ? 'en-US' : 'he-IL';
    const speakNow = (useSpecificVoice) => {
      const u = new SpeechSynthesisUtterance(text);
      if (useSpecificVoice) {
        const v = pickVoice(lang || 'he');
        if (v) { u.voice = v; u.lang = v.lang; }
        else u.lang = targetLang;
      } else {
        u.lang = targetLang;
      }
      u.rate = rate || 0.85;
      u.pitch = 1.0;
      u.onerror = () => {
        // Automatic fallback if a specific Online voice fails or is unavailable
        if (useSpecificVoice) {
          setTimeout(() => speakNow(false), 60);
        }
      };
      try { window.speechSynthesis.speak(u); } catch (e) {}
    };
    // Small delay after cancel() avoids the classic Chrome/Edge silent-cancel bug
    setTimeout(() => speakNow(true), 45);
  }

  function readSequence(items, lang, rate, onHighlight, onDone) {
    if (!('speechSynthesis' in window) || !items.length) {
      if (onDone) onDone();
      return;
    }
    stopAudio();
    isReading = true;
    readingQueue = items.slice();
    onDoneCb = onDone || null;
    const targetLang = lang === 'en' ? 'en-US' : 'he-IL';

    const next = () => {
      if (!isReading || !readingQueue.length) {
        const cb = onDoneCb;
        stopAudio();
        if (cb) cb();
        return;
      }
      const item = readingQueue.shift();
      if (onHighlight) onHighlight(item);
      const trySpeak = (useVoice) => {
        const utt = new SpeechSynthesisUtterance(item.text);
        if (useVoice) {
          const v = pickVoice(lang || 'he');
          if (v) { utt.voice = v; utt.lang = v.lang; }
          else utt.lang = targetLang;
        } else {
          utt.lang = targetLang;
        }
        utt.rate = rate || 0.85;
        utt.pitch = 1.0;
        utt.onend = () => { if (isReading) setTimeout(next, 240); };
        utt.onerror = () => {
          if (!isReading) return;
          if (useVoice) setTimeout(() => trySpeak(false), 60);
          else setTimeout(next, 140);
        };
        try { window.speechSynthesis.speak(utt); } catch (e) { stopAudio(); if (onDone) onDone(); }
      };
      trySpeak(true);
    };
    setTimeout(next, 45);
  }

  // --- Universal 150ms Hover-to-Translate Engine ---
  function wrapHebrewTokensInElement(rootEl) {
    if (!rootEl) return;
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[\u0590-\u05FF]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        const tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'OPTION') return NodeFilter.FILTER_REJECT;
        if (p.classList.contains('hw-tok') || p.closest('.no-hover-wrap')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) textNodes.push(cur);

    let phraseSeq = 0;
    const phrasesApi = window.ReaderEngine && window.ReaderEngine.phrases;
    const dictApi = window.ReaderEngine && window.ReaderEngine.dict;

    function tagPhraseTokens(tokenEls) {
      if (!phrasesApi || tokenEls.length < 2) return;
      const spans = phrasesApi.findPhraseSpans(tokenEls.map((el) => el.textContent), dictApi);
      spans.forEach((sp) => {
        phraseSeq += 1;
        const pid = `ph-${phraseSeq}`;
        for (let k = sp.start; k <= sp.end; k++) {
          const el = tokenEls[k];
          el.classList.add('hw-phrase');
          el.dataset.phraseId = pid;
          el.dataset.phraseText = sp.text;
          el.dataset.phraseEn = sp.meaning;
        }
      });
    }

    textNodes.forEach((tn) => {
      const parts = tn.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      const created = [];
      parts.forEach((part) => {
        if (/[\u0590-\u05FF]/.test(part)) {
          const span = document.createElement('span');
          span.className = 'hw-tok';
          span.textContent = part;
          frag.appendChild(span);
          created.push(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      tagPhraseTokens(created);
      if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
    });
  }

  function createHoverTooltipController(options) {
    const opts = options || {};
    const defaultDelay = typeof opts.delayMs === 'number' ? opts.delayMs : 2000;
    const tip = document.createElement('div');
    tip.className = 're-hover-tip hidden';
    tip.setAttribute('dir', 'ltr');
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);

    let timer = null;
    let activeTarget = null;

    function clearPhraseActive() {
      document.querySelectorAll('.hw-phrase-active').forEach((el) => el.classList.remove('hw-phrase-active'));
    }

    function hide() {
      clearTimeout(timer);
      timer = null;
      activeTarget = null;
      clearPhraseActive();
      tip.classList.add('hidden');
    }

    function showFor(el) {
      const raw = el.dataset.word || el.textContent || '';
      const dict = window.ReaderEngine && window.ReaderEngine.dict;
      const roots = window.ReaderEngine && window.ReaderEngine.roots;
      if (!dict) return;

      const info = dict.lookupFull(raw, opts.extraVocab ? opts.extraVocab() : null);
      const showRoot = opts.getDepth ? opts.getDepth() === 'root' : true;
      const vf = showRoot && roots ? roots.lookupVerbFamily(raw) : null;
      const phraseEn = el.dataset && el.dataset.phraseEn;
      const phraseText = el.dataset && el.dataset.phraseText;

      if (!info && !vf && !phraseEn) return;

      clearPhraseActive();
      if (el.dataset && el.dataset.phraseId) {
        document.querySelectorAll(`.hw-tok[data-phrase-id="${el.dataset.phraseId}"]`).forEach((p) => p.classList.add('hw-phrase-active'));
      }

      let html = '';
      if (phraseEn) {
        html += `<div class="re-tip-phrase"><span class="re-tip-ph-he" dir="rtl">${phraseText}</span> — ${phraseEn}</div>`;
      }
      if (info && info.meaning) {
        html += `<div class="${phraseEn ? 're-tip-sub' : 're-tip-en'}">${phraseEn ? raw + ': ' : ''}${info.meaning}</div>`;
      }
      if (vf) {
        html += `<div class="re-tip-root">שׁוֹרֶשׁ: <strong>${vf.root}</strong> (${vf.meaning})</div>`;
      } else if (info && info.prefixHint) {
        html += `<div class="re-tip-root">${info.prefixHint}</div>`;
      }
      if (!html) return;

      tip.innerHTML = html;
      tip.classList.remove('hidden');

      const rect = el.getBoundingClientRect();
      const tw = tip.offsetWidth || 160;
      const th = tip.offsetHeight || 42;
      let left = rect.left + rect.width / 2 - tw / 2;
      left = Math.max(10, Math.min(window.innerWidth - tw - 10, left));
      let top = rect.top - th - 8;
      if (top < 8) top = rect.bottom + 8;

      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;

      if (opts.onHoverWord && el.closest && el.closest('[data-track-hover="1"]')) {
        opts.onHoverWord(raw);
      }
    }

    document.addEventListener('mouseover', (ev) => {
      const tok = ev.target && ev.target.closest ? ev.target.closest('.hw-tok') : null;
      if (!tok) return;
      if (tok === activeTarget) return;
      clearTimeout(timer);
      activeTarget = tok;
      const waitMs = typeof opts.getDelayMs === 'function' ? opts.getDelayMs() : defaultDelay;
      timer = setTimeout(() => {
        if (activeTarget === tok) showFor(tok);
      }, waitMs);
    });

    document.addEventListener('mouseout', (ev) => {
      const tok = ev.target && ev.target.closest ? ev.target.closest('.hw-tok') : null;
      if (!tok) return;
      if (tok === activeTarget) hide();
    });

    // Touch long-press (~550ms) so mobile/tablet users can translate ANY Hebrew word (even inside buttons!)
    let touchTimer = null;
    let longPressed = false;
    document.addEventListener('touchstart', (ev) => {
      const tok = ev.target && ev.target.closest ? ev.target.closest('.hw-tok') : null;
      if (!tok) { hide(); return; }
      longPressed = false;
      clearTimeout(touchTimer);
      activeTarget = tok;
      touchTimer = setTimeout(() => {
        longPressed = true;
        showFor(tok);
      }, 550);
    }, { passive: true });

    document.addEventListener('touchmove', () => {
      clearTimeout(touchTimer);
    }, { passive: true });

    document.addEventListener('touchend', (ev) => {
      clearTimeout(touchTimer);
      if (longPressed) {
        // Prevent accidental button activation right after long-pressing to read a tooltip
        if (ev.cancelable) ev.preventDefault();
        longPressed = false;
      }
    }, { passive: false });

    document.addEventListener('scroll', hide, true);
    document.addEventListener('mousedown', hide, true);

    return { hide, wrap: wrapHebrewTokensInElement };
  }

  // --- Spaced-Repetition Flashcards (SM-2 Light) ---
  function rateFlashcard(card, rating) {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const prevInterval = Number(card.intervalDays) || 0;
    let nextDays = 1;
    if (rating === 'hard') {
      nextDays = 0; // review again right away / today
      card.reps = 0;
    } else if (rating === 'good') {
      card.reps = (card.reps || 0) + 1;
      nextDays = prevInterval <= 0 ? 1 : Math.round(prevInterval * 2);
    } else if (rating === 'easy') {
      card.reps = (card.reps || 0) + 1;
      nextDays = prevInterval <= 0 ? 4 : Math.round(prevInterval * 2.8);
    }
    card.intervalDays = nextDays;
    card.dueAt = rating === 'hard' ? now + 5 * 60 * 1000 : now + nextDays * dayMs;
    card.lastRating = rating;
    card.updatedAt = new Date(now).toISOString();
    return card;
  }

  function isCardDue(card) {
    if (!card || !card.dueAt) return true;
    return Date.now() >= card.dueAt;
  }

  // --- Shared Simple No-Password Profiles (Add, Rename, Delete) ---
  function makeProfile(name, idx) {
    const nowIso = new Date().toISOString();
    return {
      id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: (name || 'Reader').trim() || 'Reader',
      color: PROFILE_COLORS[(idx || 0) % PROFILE_COLORS.length],
      updatedAt: nowIso,
      results: [],
      badges: [],
      stickers: [],
      flashcards: [],
      adult: {
        completedChapters: {}, // chapterKey -> { bestPct, attempts, minHovers, lastAt }
        highlights: {},        // itemKey -> color ('gold'|'teal'|'rose')
        notes: {},             // itemKey -> string
        metaTimestamps: {},    // itemKey -> ISO string (for newest-wins smart merge!)
        flashcards: [],        // spaced-repetition deck
        seals: []              // unlocked illuminated manuscript seals
      },
      letters: {
        totalPops: 0,
        roundsCompleted: 0,
        prizes: { bubble: [], frog: [], memory: [], flashlight: [] },
        meters: { bubble: 0, frog: 0, memory: 0, flashlight: 0 },
        stats: { bubble: 0, frog: 0, memory: 0, flashlight: 0 }
      }
    };
  }

  function ensureAdultShape(p) {
    if (!p.adult || typeof p.adult !== 'object') {
      p.adult = { completedChapters: {}, highlights: {}, notes: {}, metaTimestamps: {}, flashcards: [], seals: [] };
    }
    p.adult.completedChapters = p.adult.completedChapters || {};
    p.adult.highlights = p.adult.highlights || {};
    p.adult.notes = p.adult.notes || {};
    p.adult.metaTimestamps = p.adult.metaTimestamps || {};
    p.adult.flashcards = Array.isArray(p.adult.flashcards) ? p.adult.flashcards : [];
    p.adult.seals = Array.isArray(p.adult.seals) ? p.adult.seals : [];
    if (!p.letters || typeof p.letters !== 'object') {
      p.letters = { totalPops: 0, roundsCompleted: 0, prizes: { bubble: [], frog: [], memory: [], flashlight: [] }, meters: { bubble: 0, frog: 0, memory: 0, flashlight: 0 }, stats: { bubble: 0, frog: 0, memory: 0, flashlight: 0 } };
    }
    p.letters.totalPops = Number(p.letters.totalPops) || 0;
    p.letters.roundsCompleted = Number(p.letters.roundsCompleted) || 0;
    p.letters.prizes = p.letters.prizes || {};
    p.letters.meters = p.letters.meters || {};
    p.letters.stats = p.letters.stats || {};
    ['bubble', 'frog', 'memory', 'flashlight'].forEach((g) => {
      p.letters.prizes[g] = Array.isArray(p.letters.prizes[g]) ? p.letters.prizes[g] : [];
      p.letters.meters[g] = Number(p.letters.meters[g]) || 0;
      p.letters.stats[g] = Number(p.letters.stats[g]) || 0;
    });
    return p;
  }

  function renameProfile(profiles, id, newName) {
    const trimmed = (newName || '').trim();
    if (!trimmed) return false;
    const p = profiles.find((x) => x.id === id);
    if (!p) return false;
    p.name = trimmed;
    p.updatedAt = new Date().toISOString();
    saveProfiles(profiles);
    return true;
  }

  function deleteProfile(profiles, id) {
    if (!Array.isArray(profiles) || profiles.length <= 1) return null;
    const idx = profiles.findIndex((x) => x.id === id);
    if (idx < 0) return null;
    profiles.splice(idx, 1);
    saveProfiles(profiles);
    const nextActive = profiles[Math.max(0, idx - 1)].id;
    setActiveProfileId(nextActive);
    return nextActive;
  }

  function loadProfiles() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p, idx) => ensureAdultShape({
            id: p.id || `p-${idx}`,
            name: p.name || `Reader ${idx + 1}`,
            color: p.color || PROFILE_COLORS[idx % PROFILE_COLORS.length],
            updatedAt: p.updatedAt || null,
            results: Array.isArray(p.results) ? p.results : [],
            badges: Array.isArray(p.badges) ? p.badges : [],
            stickers: Array.isArray(p.stickers) ? p.stickers : [],
            flashcards: Array.isArray(p.flashcards) ? p.flashcards : [],
            adult: p.adult,
            letters: p.letters
          }));
        }
      }
    } catch (e) {}
    const first = makeProfile('Reader', 0);
    saveProfiles([first]);
    setActiveProfileId(first.id);
    return [first];
  }

  function saveProfiles(profiles) {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles)); } catch (e) {}
  }

  function getActiveProfileId(profiles) {
    try {
      const id = localStorage.getItem(ACTIVE_PROFILE_KEY);
      if (id && profiles.some((p) => p.id === id)) return id;
    } catch (e) {}
    return profiles[0] ? profiles[0].id : null;
  }

  function setActiveProfileId(id) {
    try { localStorage.setItem(ACTIVE_PROFILE_KEY, id); } catch (e) {}
  }

  // --- Family Code + Smart-Merge Export / Import Backup ---
  function getFamilyCode() {
    try { return (localStorage.getItem(FAMILY_CODE_KEY) || '').trim(); } catch (e) { return ''; }
  }

  function setFamilyCode(code) {
    const clean = (code || '').trim();
    try { localStorage.setItem(FAMILY_CODE_KEY, clean); } catch (e) {}
    return clean;
  }

  function tsVal(iso) {
    if (!iso) return 0;
    const t = Date.parse(iso);
    return Number.isNaN(t) ? 0 : t;
  }

  function unionStrings(a, b) {
    return Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
  }

  function mergeFlashcardDecks(localDeck, incomingDeck) {
    const map = Object.create(null);
    (Array.isArray(localDeck) ? localDeck : []).forEach((c) => {
      if (c && c.id) map[c.id] = Object.assign({}, c);
    });
    (Array.isArray(incomingDeck) ? incomingDeck : []).forEach((inc) => {
      if (!inc || !inc.id) return;
      const cur = map[inc.id];
      if (!cur) {
        map[inc.id] = Object.assign({}, inc);
        return;
      }
      const curT = tsVal(cur.updatedAt || cur.addedAt) || Number(cur.dueAt) || 0;
      const incT = tsVal(inc.updatedAt || inc.addedAt) || Number(inc.dueAt) || 0;
      if (incT > curT || ((inc.reps || 0) > (cur.reps || 0) && incT === curT)) {
        map[inc.id] = Object.assign({}, cur, inc);
      }
    });
    return Object.keys(map).map((k) => map[k]);
  }

  function mergeResultsLogs(localRes, incRes) {
    const map = Object.create(null);
    const keyOf = (r) => r.id || `${r.storyId}:${r.completedAt}`;
    (Array.isArray(localRes) ? localRes : []).forEach((r) => { if (r) map[keyOf(r)] = r; });
    (Array.isArray(incRes) ? incRes : []).forEach((r) => { if (r && !map[keyOf(r)]) map[keyOf(r)] = r; });
    return Object.keys(map)
      .map((k) => map[k])
      .sort((a, b) => tsVal(b.completedAt) - tsVal(a.completedAt))
      .slice(0, 150);
  }

  function mergeTwoProfiles(loc, inc) {
    ensureAdultShape(loc);
    ensureAdultShape(inc);
    const incNewer = tsVal(inc.updatedAt) > tsVal(loc.updatedAt);

    const merged = ensureAdultShape({
      id: loc.id,
      name: incNewer && inc.name ? inc.name : loc.name,
      color: incNewer && inc.color ? inc.color : loc.color,
      updatedAt: incNewer ? inc.updatedAt : (loc.updatedAt || inc.updatedAt || new Date().toISOString()),
      badges: unionStrings(loc.badges, inc.badges),
      stickers: unionStrings(loc.stickers, inc.stickers),
      results: mergeResultsLogs(loc.results, inc.results),
      flashcards: mergeFlashcardDecks(loc.flashcards, inc.flashcards),
      adult: {
        seals: unionStrings(loc.adult.seals, inc.adult.seals),
        flashcards: mergeFlashcardDecks(loc.adult.flashcards, inc.adult.flashcards),
        completedChapters: {},
        highlights: Object.assign({}, loc.adult.highlights),
        notes: Object.assign({}, loc.adult.notes),
        metaTimestamps: Object.assign({}, loc.adult.metaTimestamps)
      },
      letters: {
        totalPops: Math.max(loc.letters.totalPops, inc.letters.totalPops),
        roundsCompleted: Math.max(loc.letters.roundsCompleted, inc.letters.roundsCompleted),
        prizes: {},
        meters: {},
        stats: {}
      }
    });

    ['bubble', 'frog', 'memory', 'flashlight'].forEach((g) => {
      merged.letters.prizes[g] = unionStrings(loc.letters.prizes[g], inc.letters.prizes[g]);
      merged.letters.meters[g] = Math.max(loc.letters.meters[g], inc.letters.meters[g]);
      merged.letters.stats[g] = Math.max(loc.letters.stats[g], inc.letters.stats[g]);
    });

    // Completed chapters: best score, total/max attempts, fewest hovers, latest timestamp
    const chapKeys = unionStrings(Object.keys(loc.adult.completedChapters), Object.keys(inc.adult.completedChapters));
    chapKeys.forEach((ck) => {
      const a = loc.adult.completedChapters[ck];
      const b = inc.adult.completedChapters[ck];
      if (a && b) {
        merged.adult.completedChapters[ck] = {
          bestPct: Math.max(Number(a.bestPct) || 0, Number(b.bestPct) || 0),
          attempts: Math.max(Number(a.attempts) || 0, Number(b.attempts) || 0),
          minHovers: Math.min(
            typeof a.minHovers === 'number' ? a.minHovers : 9999,
            typeof b.minHovers === 'number' ? b.minHovers : 9999
          ),
          lastAt: tsVal(b.lastAt) > tsVal(a.lastAt) ? b.lastAt : a.lastAt
        };
      } else {
        merged.adult.completedChapters[ck] = Object.assign({}, a || b);
      }
    });

    // Highlights & Notes: additive + newest timestamp wins when both devices edited the same section
    const allHlKeys = unionStrings(Object.keys(loc.adult.highlights), Object.keys(inc.adult.highlights));
    allHlKeys.forEach((hk) => {
      const locTs = tsVal(loc.adult.metaTimestamps[`hl:${hk}`]);
      const incTs = tsVal(inc.adult.metaTimestamps[`hl:${hk}`]);
      if (!(hk in loc.adult.highlights) || incTs > locTs) {
        if (inc.adult.highlights[hk]) merged.adult.highlights[hk] = inc.adult.highlights[hk];
        if (inc.adult.metaTimestamps[`hl:${hk}`]) merged.adult.metaTimestamps[`hl:${hk}`] = inc.adult.metaTimestamps[`hl:${hk}`];
      }
    });

    const allNoteKeys = unionStrings(Object.keys(loc.adult.notes), Object.keys(inc.adult.notes));
    allNoteKeys.forEach((nk) => {
      const locTs = tsVal(loc.adult.metaTimestamps[`note:${nk}`]);
      const incTs = tsVal(inc.adult.metaTimestamps[`note:${nk}`]);
      if (!(nk in loc.adult.notes) || incTs > locTs) {
        if (inc.adult.notes[nk]) merged.adult.notes[nk] = inc.adult.notes[nk];
        if (inc.adult.metaTimestamps[`note:${nk}`]) merged.adult.metaTimestamps[`note:${nk}`] = inc.adult.metaTimestamps[`note:${nk}`];
      }
    });

    // Find & Seek discovered nouns per scene: additive union merge across devices
    const locFS = (loc.findSeek && typeof loc.findSeek === 'object') ? loc.findSeek : {};
    const incFS = (inc.findSeek && typeof inc.findSeek === 'object') ? inc.findSeek : {};
    const fsSceneIds = unionStrings(Object.keys(locFS), Object.keys(incFS));
    if (fsSceneIds.length) {
      merged.findSeek = {};
      fsSceneIds.forEach((sid) => {
        merged.findSeek[sid] = unionStrings(locFS[sid], incFS[sid]);
      });
    }

    // Find & Seek mastery levels per scene: keep highest level (0..3) per word
    const locFSM = (loc.findSeekMastery && typeof loc.findSeekMastery === 'object') ? loc.findSeekMastery : {};
    const incFSM = (inc.findSeekMastery && typeof inc.findSeekMastery === 'object') ? inc.findSeekMastery : {};
    const fsmSceneIds = unionStrings(Object.keys(locFSM), Object.keys(incFSM));
    if (fsmSceneIds.length) {
      merged.findSeekMastery = {};
      fsmSceneIds.forEach((sid) => {
        const a = (locFSM[sid] && typeof locFSM[sid] === 'object') ? locFSM[sid] : {};
        const b = (incFSM[sid] && typeof incFSM[sid] === 'object') ? incFSM[sid] : {};
        const out = {};
        unionStrings(Object.keys(a), Object.keys(b)).forEach((itemId) => {
          out[itemId] = Math.max(Number(a[itemId]) || 0, Number(b[itemId]) || 0);
        });
        merged.findSeekMastery[sid] = out;
      });
    }

    return merged;
  }

  function buildFamilyBackupObject() {
    const familyCode = getFamilyCode();
    let customStories = [];
    let lwgProgress = null;
    let slabScore = null;
    try { customStories = JSON.parse(localStorage.getItem(CUSTOM_STORIES_KEY) || '[]') || []; } catch (e) {}
    try { lwgProgress = JSON.parse(localStorage.getItem(LWG_PROGRESS_KEY) || 'null'); } catch (e) {}
    try { slabScore = JSON.parse(localStorage.getItem(SLAB_SCORE_KEY) || 'null'); } catch (e) {}

    return {
      format: 'lwg-family-backup-v1',
      familyCode,
      exportedAt: new Date().toISOString(),
      profiles: loadProfiles(),
      customStories,
      letterPlaygroundProgress: lwgProgress,
      shoreshLabScore: slabScore
    };
  }

  function downloadFamilyBackup() {
    const data = buildFamilyBackupObject();
    const safeCode = (data.familyCode || 'family').replace(/[^a-zA-Z0-9_-]+/g, '-');
    const datePart = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shaar-halashon-${safeCode}-${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 400);
    return data;
  }

  function importAndMergeFamilyBackup(rawText) {
    let incoming;
    try {
      incoming = typeof rawText === 'string' ? JSON.parse(rawText) : rawText;
    } catch (e) {
      return { ok: false, error: 'Invalid backup file (could not read JSON).' };
    }
    if (!incoming || incoming.format !== 'lwg-family-backup-v1' || !Array.isArray(incoming.profiles)) {
      return { ok: false, error: 'This file is not a Shaar HaLashon backup.' };
    }

    const localCode = getFamilyCode();
    const incCode = (incoming.familyCode || '').trim();
    if (localCode && incCode && localCode.toLowerCase() !== incCode.toLowerCase()) {
      return {
        ok: false,
        reason: 'mismatch',
        error: `Family Code mismatch: backup belongs to "${incCode}", while this device is set to "${localCode}".`
      };
    }
    if (!localCode && incCode) {
      setFamilyCode(incCode);
    }

    // 1. Smart-merge profiles (match by ID first, then by case-insensitive name)
    const localProfiles = loadProfiles();
    let mergedCount = 0;
    let addedCount = 0;

    incoming.profiles.forEach((incProf) => {
      if (!incProf || !incProf.name) return;
      let matchIdx = localProfiles.findIndex((lp) => lp.id === incProf.id);
      if (matchIdx < 0) {
        matchIdx = localProfiles.findIndex((lp) => (lp.name || '').trim().toLowerCase() === (incProf.name || '').trim().toLowerCase());
      }
      if (matchIdx >= 0) {
        localProfiles[matchIdx] = mergeTwoProfiles(localProfiles[matchIdx], incProf);
        mergedCount += 1;
      } else {
        localProfiles.push(ensureAdultShape(Object.assign({}, incProf)));
        addedCount += 1;
      }
    });
    saveProfiles(localProfiles);

    // 2. Smart-merge Custom Stories
    if (Array.isArray(incoming.customStories) && incoming.customStories.length) {
      let curCS = [];
      try { curCS = JSON.parse(localStorage.getItem(CUSTOM_STORIES_KEY) || '[]') || []; } catch (e) {}
      const seen = new Set(curCS.map((s) => s.id || `${s.lang}:${s.title}`));
      incoming.customStories.forEach((s) => {
        const k = s && (s.id || `${s.lang}:${s.title}`);
        if (s && !seen.has(k)) {
          curCS.push(s);
          seen.add(k);
        }
      });
      try { localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(curCS)); } catch (e) {}
    }

    // 3. Smart-merge Letter Playground prizes & totals
    if (incoming.letterPlaygroundProgress && typeof incoming.letterPlaygroundProgress === 'object') {
      let curLP = {};
      try { curLP = JSON.parse(localStorage.getItem(LWG_PROGRESS_KEY) || '{}') || {}; } catch (e) {}
      const incLP = incoming.letterPlaygroundProgress;
      const outLP = Object.assign({}, curLP, incLP);
      outLP.totalPops = Math.max(Number(curLP.totalPops) || 0, Number(incLP.totalPops) || 0);
      outLP.roundsCompleted = Math.max(Number(curLP.roundsCompleted) || 0, Number(incLP.roundsCompleted) || 0);
      ['unlockedStickers', 'unlockedBugs', 'unlockedCards', 'unlockedFireflies'].forEach((arrKey) => {
        if (Array.isArray(curLP[arrKey]) || Array.isArray(incLP[arrKey])) {
          outLP[arrKey] = unionStrings(curLP[arrKey], incLP[arrKey]);
        }
      });
      try { localStorage.setItem(LWG_PROGRESS_KEY, JSON.stringify(outLP)); } catch (e) {}
    }

    // 4. Smart-merge Shoresh Lab score
    if (incoming.shoreshLabScore && typeof incoming.shoreshLabScore === 'object') {
      let curSL = { score: 0, streak: 0 };
      try { curSL = JSON.parse(localStorage.getItem(SLAB_SCORE_KEY) || '{}') || {}; } catch (e) {}
      const outSL = {
        score: Math.max(Number(curSL.score) || 0, Number(incoming.shoreshLabScore.score) || 0),
        streak: Math.max(Number(curSL.streak) || 0, Number(incoming.shoreshLabScore.streak) || 0)
      };
      try { localStorage.setItem(SLAB_SCORE_KEY, JSON.stringify(outSL)); } catch (e) {}
    }

    return {
      ok: true,
      familyCode: getFamilyCode(),
      mergedProfiles: mergedCount,
      addedProfiles: addedCount,
      totalProfiles: localProfiles.length
    };
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.core = {
    playClick,
    playSuccess,
    playHint,
    playFanfare,
    speakOnce,
    readSequence,
    stopAudio,
    isReading: () => isReading,
    isNaturalVoice,
    wrapHebrewTokensInElement,
    createHoverTooltipController,
    rateFlashcard,
    isCardDue,
    makeProfile,
    renameProfile,
    deleteProfile,
    loadProfiles,
    saveProfiles,
    getActiveProfileId,
    setActiveProfileId,
    getFamilyCode,
    setFamilyCode,
    buildFamilyBackupObject,
    downloadFamilyBackup,
    importAndMergeFamilyBackup
  };
})();

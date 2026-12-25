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
  const PROFILE_COLORS = ['#1b365d', '#0f766e', '#92400e', '#4f46e5', '#9f1239', '#0369a1', '#065f46'];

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

    textNodes.forEach((tn) => {
      const parts = tn.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (/[\u0590-\u05FF]/.test(part)) {
          const span = document.createElement('span');
          span.className = 'hw-tok';
          span.textContent = part;
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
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

    function hide() {
      clearTimeout(timer);
      timer = null;
      activeTarget = null;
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

      if (!info && !vf) return;

      let html = '';
      if (info && info.meaning) {
        html += `<div class="re-tip-en">${info.meaning}</div>`;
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
    return card;
  }

  function isCardDue(card) {
    if (!card || !card.dueAt) return true;
    return Date.now() >= card.dueAt;
  }

  // --- Shared Simple No-Password Profiles ---
  function makeProfile(name, idx) {
    return {
      id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: (name || 'לוֹמֵד').trim() || 'לוֹמֵד',
      color: PROFILE_COLORS[(idx || 0) % PROFILE_COLORS.length],
      results: [],
      badges: [],
      stickers: [],
      flashcards: [],
      adult: {
        completedChapters: {}, // chapterKey -> { bestPct, attempts, minHovers, lastAt }
        highlights: {},        // halachahKey -> color ('gold'|'teal'|'rose')
        notes: {},             // halachahKey -> string
        flashcards: [],        // spaced-repetition deck
        seals: []              // unlocked illuminated manuscript seals
      }
    };
  }

  function ensureAdultShape(p) {
    if (!p.adult || typeof p.adult !== 'object') {
      p.adult = { completedChapters: {}, highlights: {}, notes: {}, flashcards: [], seals: [] };
    }
    p.adult.completedChapters = p.adult.completedChapters || {};
    p.adult.highlights = p.adult.highlights || {};
    p.adult.notes = p.adult.notes || {};
    p.adult.flashcards = Array.isArray(p.adult.flashcards) ? p.adult.flashcards : [];
    p.adult.seals = Array.isArray(p.adult.seals) ? p.adult.seals : [];
    return p;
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
            results: Array.isArray(p.results) ? p.results : [],
            badges: Array.isArray(p.badges) ? p.badges : [],
            stickers: Array.isArray(p.stickers) ? p.stickers : [],
            flashcards: Array.isArray(p.flashcards) ? p.flashcards : [],
            adult: p.adult
          }));
        }
      }
    } catch (e) {}
    const first = makeProfile('לוֹמֵד', 0);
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
    loadProfiles,
    saveProfiles,
    getActiveProfileId,
    setActiveProfileId
  };
})();

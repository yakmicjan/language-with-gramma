(function () {
  'use strict';

  const scenes = window.FIND_SEEK_SCENES || [];
  let scene = scenes[0];
  if (!scene) return;

  const ROUND_LEN = 10;
  const DIFFS = [
    { id: 'easy', label: 'Easy' },
    { id: 'medium', label: 'Medium' },
    { id: 'hard', label: 'Hard (Audio)' }
  ];

  // ---------- Elements ----------
  const $ = (id) => document.getElementById(id);
  const modeSeekBtn = $('modeSeekBtn');
  const modeExploreBtn = $('modeExploreBtn');
  const modeSpeakBtn = $('modeSpeakBtn');
  const toggleEnBtn = $('toggleEnBtn');
  const diffBtn = $('diffBtn');
  const bookBtn = $('bookBtn');
  const bookCount = $('bookCount');
  const badgesBtn = $('badgesBtn');
  const badgeCount = $('badgeCount');
  const badgesTray = $('badgesTray');
  const waveChips = $('waveChips');
  const unlockToast = $('unlockToast');
  const sceneSubtitle = $('sceneSubtitle');
  const promptBar = $('promptBar');
  const promptHe = $('promptHe');
  const promptSub = $('promptSub');
  const promptRight = $('promptRight');
  const speakControls = $('speakControls');
  const speakHeardChip = $('speakHeardChip');
  const micBtn = $('micBtn');
  const speakRevealBtn = $('speakRevealBtn');
  const speakSkipBtn = $('speakSkipBtn');
  const speakTargetBtn = $('speakTargetBtn');
  const roundChip = $('roundChip');
  const scoreChip = $('scoreChip');
  const hintBtn = $('hintBtn');
  const newRoundBtn = $('newRoundBtn');
  const catChips = $('catChips');
  const zoomFitBtn = $('zoomFitBtn');
  const zoomOutBtn = $('zoomOutBtn');
  const zoomInBtn = $('zoomInBtn');
  const zoomVal = $('zoomVal');
  const stageScroll = $('stageScroll');
  const sceneCanvas = $('sceneCanvas');
  const sceneImg = $('sceneImg');
  const scenePicker = $('scenePicker');
  const fxLayer = $('fxLayer');
  const winModal = $('winModal');
  const winClose = $('winClose');
  const winStars = $('winStars');
  const winStats = $('winStats');
  const winAgainBtn = $('winAgainBtn');
  const winExploreBtn = $('winExploreBtn');
  const bookModal = $('bookModal');
  const bookClose = $('bookClose');
  const bookProgressText = $('bookProgressText');
  const bookBody = $('bookBody');
  const menuModal = $('menuModal');
  const openMenuBtn = $('openMenuBtn');
  const bottomMenuBtn = $('bottomMenuBtn');
  const menuClose = $('menuClose');
  const menuDoneBtn = $('menuDoneBtn');
  const hubView = $('hubView');
  const gameView = $('gameView');
  const hubSceneGrid = $('hubSceneGrid');
  const hubPlayerChip = $('hubPlayerChip');
  const hubBookBtn = $('hubBookBtn');
  const hubMenuBtn = $('hubMenuBtn');
  const hubTotalStars = $('hubTotalStars');
  const sceneStarPill = $('sceneStarPill');
  const backToMapBtn = $('backToMapBtn');
  const sceneTitleBar = $('sceneTitleBar');
  const winMapBtn = $('winMapBtn');
  const mModeSeekBtn = $('mModeSeekBtn');
  const mModeExploreBtn = $('mModeExploreBtn');
  const mModeSpeakBtn = $('mModeSpeakBtn');
  const mOpenBookBtn = $('mOpenBookBtn');
  const mNewRoundBtn = $('mNewRoundBtn');
  const mBackMapBtn = $('mBackMapBtn');

  // ---------- State ----------
  let mode = 'seek'; // 'seek' | 'explore' | 'speak'
  let showEn = true;
  let diffIdx = 1; // 0=easy, 1=medium, 2=hard
  let activeCats = new Set(); // empty = All categories
  let activeWave = 0; // 0 = All Unlocked, 1..4 = specific wave
  let zoom = 1;
  let roundItems = [];
  let currentIdx = 0;
  let score = 0;
  let wrongClicksOnCurrent = 0;
  let totalWrongClicks = 0;
  let lockedTransition = false;
  let activeBubbleEl = null;
  let activeRingEl = null;
  let activeHintEl = null;
  let activeSpeakEl = null;
  let bubbleTimer = null;
  let toastTimer = null;
  let recognition = null;
  let isListening = false;
  let lastUnlockedWave = 1;
  let lastBadgeIds = new Set();

  // ---------- Phase 4: Clean v2 Star Storage & Family Cloud Sync ----------
  const SPACE_TURNS = 6;

  function getActiveProfileId() {
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        return core.getActiveProfileId(profiles) || 'default';
      }
    } catch (e) {}
    return 'default';
  }

  function getV2LocalKey() {
    return `lwg_findseek_v2_${getActiveProfileId()}`;
  }

  function mergeV2Objects(a, b) {
    const out = {
      scenes: {},
      parentUnlockAll: Boolean((a && a.parentUnlockAll) || (b && b.parentUnlockAll))
    };
    const aSc = (a && a.scenes) || {};
    const bSc = (b && b.scenes) || {};
    new Set([...Object.keys(aSc), ...Object.keys(bSc)]).forEach((sid) => {
      const sa = aSc[sid] || {};
      const sb = bSc[sid] || {};
      const wa = sa.words || {};
      const wb = sb.words || {};
      const words = {};
      new Set([...Object.keys(wa), ...Object.keys(wb)]).forEach((wid) => {
        const x = wa[wid] || {};
        const y = wb[wid] || {};
        const sA = Number(x.stars) || 0;
        const sB = Number(y.stars) || 0;
        const bestStars = Math.min(3, Math.max(sA, sB));
        words[wid] = {
          discovered: Math.max(Number(x.discovered) || 0, Number(y.discovered) || 0, bestStars > 0 ? 1 : 0),
          stars: bestStars,
          lastTurn: Math.max(Number(x.lastTurn) || 0, Number(y.lastTurn) || 0),
          needsReview: sA !== sB ? false : Boolean(x.needsReview || y.needsReview)
        };
      });
      out.scenes[sid] = {
        turnSeq: Math.max(Number(sa.turnSeq) || 0, Number(sb.turnSeq) || 0),
        words
      };
    });
    return out;
  }

  function loadV2State() {
    let loc = null;
    let prof = null;
    try { loc = JSON.parse(localStorage.getItem(getV2LocalKey()) || 'null'); } catch (e) {}
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const pid = core.getActiveProfileId(profiles);
        const p = profiles.find((x) => x.id === pid);
        if (p && p.findSeekV2) prof = p.findSeekV2;
      }
    } catch (e) {}
    return mergeV2Objects(loc, prof);
  }

  function saveV2State() {
    try { localStorage.setItem(getV2LocalKey(), JSON.stringify(v2State)); } catch (e) {}
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const pid = core.getActiveProfileId(profiles);
        const idx = profiles.findIndex((x) => x.id === pid);
        if (idx >= 0) {
          profiles[idx].findSeekV2 = v2State;
          core.saveProfiles(profiles);
        }
      }
    } catch (e) {}
  }

  let v2State = loadV2State();

  function ensureSceneV2(sceneId) {
    if (!v2State.scenes[sceneId]) v2State.scenes[sceneId] = { turnSeq: 0, words: {} };
    return v2State.scenes[sceneId];
  }

  function ensureWordV2(sceneId, wordId) {
    const sc = ensureSceneV2(sceneId);
    if (!sc.words[wordId]) sc.words[wordId] = { discovered: 0, stars: 0, lastTurn: 0, needsReview: false };
    return sc.words[wordId];
  }

  function getSceneStarsTotal(sc) {
    const st = ensureSceneV2(sc.id);
    let sum = 0;
    sc.items.forEach((it) => {
      if (it.exploreOnly) return;
      const rec = st.words[it.id];
      if (rec) sum += Math.min(3, Number(rec.stars) || 0);
    });
    return sum;
  }

  function getSceneMaxStars(sc) {
    return sc.items.filter((it) => !it.exploreOnly).length * 3;
  }

  function getTotalWorldStars() {
    return scenes.reduce((acc, sc) => acc + getSceneStarsTotal(sc), 0);
  }

  function updateStarPills() {
    if (hubTotalStars) hubTotalStars.textContent = `⭐ ${getTotalWorldStars()}`;
    if (sceneStarPill) sceneStarPill.textContent = `⭐ ${getSceneStarsTotal(scene)}`;
  }

  function loadDiscovered() {
    const sc = ensureSceneV2(scene.id);
    const set = new Set();
    Object.keys(sc.words).forEach((wid) => {
      const r = sc.words[wid];
      if (r && (r.discovered > 0 || r.stars > 0)) set.add(wid);
    });
    return set;
  }

  function loadMastery() {
    const sc = ensureSceneV2(scene.id);
    const out = {};
    Object.keys(sc.words).forEach((wid) => {
      out[wid] = Math.min(3, Number(sc.words[wid].stars) || 0);
    });
    return out;
  }

  let discovered = loadDiscovered();
  let mastery = loadMastery();

  // ---------- Toast, Waves & Category Badges ----------
  function showToast(msg) {
    if (!unlockToast) return;
    unlockToast.textContent = msg;
    unlockToast.classList.add('on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => unlockToast.classList.remove('on'), 3400);
  }

  const WAVE_COUNT = 4;
  function getWaves() {
    const eligible = scene.items.filter((it) => !it.exploreOnly);
    const size = Math.ceil(eligible.length / WAVE_COUNT);
    const waves = [];
    for (let i = 0; i < WAVE_COUNT; i++) {
      const slice = eligible.slice(i * size, (i + 1) * size);
      if (slice.length) waves.push({ num: i + 1, items: slice });
    }
    return waves;
  }

  function getUnlockedWaveMax() {
    const waves = getWaves();
    let maxUnlocked = 1;
    for (let i = 0; i < waves.length - 1; i++) {
      const w = waves[i];
      const seen = w.items.filter((it) => discovered.has(it.id) || (mastery[it.id] || 0) >= 1).length;
      if (w.items.length > 0 && seen / w.items.length >= 0.7) {
        maxUnlocked = i + 2;
      } else {
        break;
      }
    }
    return maxUnlocked;
  }

  function getWaveItemIdSet(waveNum) {
    const waves = getWaves();
    const set = new Set();
    if (waveNum === 0) {
      const maxU = getUnlockedWaveMax();
      waves.slice(0, maxU).forEach((w) => w.items.forEach((it) => set.add(it.id)));
    } else {
      const w = waves.find((x) => x.num === waveNum);
      if (w) w.items.forEach((it) => set.add(it.id));
    }
    return set;
  }

  function getCategoryBadges() {
    return scene.categories
      .filter((c) => c.id !== 'all')
      .map((cat) => {
        const items = scene.items.filter((it) => it.cat === cat.id);
        const found = items.filter((it) => discovered.has(it.id)).length;
        const mastered = items.filter((it) => (mastery[it.id] || 0) >= 3).length;
        return {
          cat,
          total: items.length,
          found,
          mastered,
          earned: items.length > 0 && found >= items.length
        };
      });
  }

  function updateBadgeCount() {
    if (!badgeCount) return;
    const list = getCategoryBadges();
    const earned = list.filter((b) => b.earned).length;
    badgeCount.textContent = `${earned}/${list.length}`;
  }

  function renderWaves() {
    if (!waveChips) return;
    const waves = getWaves();
    const maxUnlocked = getUnlockedWaveMax();
    if (activeWave > maxUnlocked) activeWave = 0;

    waveChips.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'wave-chip' + (activeWave === 0 ? ' active' : '');
    allBtn.textContent = `🌟 Unlocked (1–${maxUnlocked})`;
    allBtn.onclick = () => {
      activeWave = 0;
      renderWaves();
      if (mode === 'seek') startNewRound();
      else if (mode === 'speak') startSpeakRound();
    };
    waveChips.appendChild(allBtn);

    waves.forEach((w) => {
      const unlocked = w.num <= maxUnlocked;
      const seen = w.items.filter((it) => discovered.has(it.id)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wave-chip' + (activeWave === w.num ? ' active' : '') + (unlocked ? '' : ' locked');
      btn.disabled = !unlocked;
      btn.textContent = unlocked
        ? `Wave ${w.num} (${seen}/${w.items.length})`
        : `🔒 Wave ${w.num}`;
      btn.title = unlocked
        ? `${seen} of ${w.items.length} words discovered in Wave ${w.num}`
        : `Discover 70% of Wave ${w.num - 1} to unlock!`;
      btn.onclick = () => {
        if (!unlocked) return;
        activeWave = w.num;
        renderWaves();
        if (mode === 'seek') startNewRound();
        else if (mode === 'speak') startSpeakRound();
      };
      waveChips.appendChild(btn);
    });
    updateBadgeCount();
  }

  function checkUnlocks(silent) {
    const maxW = getUnlockedWaveMax();
    const earnedIds = new Set(getCategoryBadges().filter((b) => b.earned).map((b) => b.cat.id));
    if (!silent) {
      if (maxW > lastUnlockedWave) {
        showToast(`🎉 Wave ${maxW} Unlocked! New words are ready to play!`);
        playCorrectSfx();
      } else {
        for (const id of earnedIds) {
          if (!lastBadgeIds.has(id)) {
            const cat = scene.categories.find((c) => c.id === id);
            if (cat) showToast(`🏆 Badge Earned: ${cat.icon} ${cat.labelEn}!`);
            playCorrectSfx();
            break;
          }
        }
      }
    }
    lastUnlockedWave = maxW;
    lastBadgeIds = earnedIds;
    renderWaves();
  }

  // ---------- Audio: SFX + Hebrew TTS ----------
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, dur, type, gainPeak) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
    g.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
    g.gain.exponentialRampToValueAtTime(gainPeak || 0.14, ctx.currentTime + startOffset + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(ctx.currentTime + startOffset);
    o.stop(ctx.currentTime + startOffset + dur + 0.03);
  }

  function playCorrectSfx() {
    playTone(523.25, 0.00, 0.14, 'triangle', 0.16); // C5
    playTone(659.25, 0.10, 0.14, 'triangle', 0.16); // E5
    playTone(783.99, 0.20, 0.24, 'triangle', 0.18); // G5
  }

  function playWrongSfx() {
    playTone(260, 0.00, 0.13, 'sawtooth', 0.08);
    playTone(210, 0.11, 0.18, 'sawtooth', 0.08);
  }

  function playExploreSfx() {
    playTone(587.33, 0.0, 0.09, 'sine', 0.09);
  }

  let voices = [];
  function refreshVoices() {
    if ('speechSynthesis' in window) {
      voices = window.speechSynthesis.getVoices() || [];
    }
  }
  refreshVoices();
  if ('speechSynthesis' in window && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function stripNikud(str) {
    return String(str || '').replace(/[\u0591-\u05C7]/g, '');
  }

  function speakHebrew(text, delayMs, onDone) {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (typeof onDone === 'function') onDone();
    };
    if (!('speechSynthesis' in window) || !text) {
      if (onDone) setTimeout(finish, 900);
      return;
    }
    const run = () => {
      try { window.speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(stripNikud(text));
      u.lang = 'he-IL';
      const heVoice = voices.find((v) => /^he|^iw/i.test(v.lang));
      if (heVoice) u.voice = heVoice;
      u.rate = 0.92;
      // Fallback timer in case a browser never fires onend
      const fallback = setTimeout(finish, 4200);
      u.onend = () => { clearTimeout(fallback); finish(); };
      u.onerror = () => { clearTimeout(fallback); finish(); };
      try { window.speechSynthesis.speak(u); } catch (e) { clearTimeout(fallback); finish(); }
    };
    if (delayMs) setTimeout(run, delayMs);
    else run();
  }

  function speakEnglish(text, delayMs, onDone) {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (typeof onDone === 'function') onDone();
    };
    if (!('speechSynthesis' in window) || !text) {
      if (onDone) setTimeout(finish, 400);
      return;
    }
    const run = () => {
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US';
      const enVoice = voices.find((v) => /^en-US/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
      if (enVoice) u.voice = enVoice;
      u.rate = 0.95;
      const fallback = setTimeout(finish, 3200);
      u.onend = () => { clearTimeout(fallback); finish(); };
      u.onerror = () => { clearTimeout(fallback); finish(); };
      try { window.speechSynthesis.speak(u); } catch (e) { clearTimeout(fallback); finish(); }
    };
    if (delayMs) setTimeout(run, delayMs);
    else run();
  }

  // ---------- Helpers ----------
  function getItemBoxes(item) {
    return Array.isArray(item.boxes) ? item.boxes : [item.box];
  }

  function getPrimaryBox(item) {
    return getItemBoxes(item)[0];
  }

  function boxArea(b) {
    return b[2] * b[3];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function findItemAt(px, py) {
    let best = null;
    let bestArea = Infinity;
    for (const item of scene.items) {
      const boxes = getItemBoxes(item);
      for (const b of boxes) {
        const [x, y, w, h] = b;
        if (px >= x && px <= x + w && py >= y && py <= y + h) {
          const area = boxArea(b);
          if (area < bestArea) {
            bestArea = area;
            best = { item, box: b };
          }
        }
      }
    }
    return best;
  }

  // Ratchet Rule: stars NEVER go backward! newStars = 0 (discovered ☆), 1 (⭐), 2 (⭐⭐), 3 (⭐⭐⭐)
  function recordWordProgress(item, newStars, advanceTurn, flaggedReview) {
    const sc = ensureSceneV2(scene.id);
    if (advanceTurn) sc.turnSeq += 1;
    const rec = ensureWordV2(scene.id, item.id);
    let changed = false;

    if (!rec.discovered) {
      rec.discovered = 1;
      discovered.add(item.id);
      changed = true;
    }
    if (!item.exploreOnly && typeof newStars === 'number' && newStars > rec.stars) {
      rec.stars = Math.min(3, newStars);
      mastery[item.id] = rec.stars;
      rec.needsReview = false;
      changed = true;
    } else if (flaggedReview) {
      rec.needsReview = true;
      changed = true;
    }
    if (advanceTurn) {
      rec.lastTurn = sc.turnSeq;
      changed = true;
    }

    if (changed) {
      saveV2State();
      updateBookBadge();
      updateStarPills();
      checkUnlocks(false);
    }
  }

  function markDiscovered(item, targetStars) {
    // Explore / wrong-tap discovery passes undefined/0 -> 0 stars (☆ Discovered)
    recordWordProgress(item, typeof targetStars === 'number' ? targetStars : 0, false, false);
  }

  function discoveredCount() {
    return scene.items.filter((it) => discovered.has(it.id)).length;
  }

  function updateBookBadge() {
    bookCount.textContent = `${discoveredCount()}/${scene.items.length}`;
  }

  function clearFeedback() {
    if (bubbleTimer) { clearTimeout(bubbleTimer); bubbleTimer = null; }
    if (activeBubbleEl) { activeBubbleEl.remove(); activeBubbleEl = null; }
    if (activeRingEl) { activeRingEl.remove(); activeRingEl = null; }
  }

  function clearHint() {
    if (activeHintEl) { activeHintEl.remove(); activeHintEl = null; }
  }

  function clearSpeakSpotlight() {
    if (activeSpeakEl) { activeSpeakEl.remove(); activeSpeakEl = null; }
  }

  function stopListening(skipAbort) {
    isListening = false;
    if (micBtn) {
      micBtn.classList.remove('listening');
      micBtn.textContent = '🎤 Tap to Speak';
    }
    const r = recognition;
    recognition = null;
    if (r && !skipAbort) {
      try { r.abort(); } catch (e) {}
    }
  }

  // ---------- Speech Normalization (Speak Mode) ----------
  function normHebrewSpeech(str) {
    return stripNikud(str)
      .replace(/[^\u05D0-\u05EA\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/יי/g, 'י')
      .replace(/וו/g, 'ו');
  }

  function getAcceptedHebrewForms(item) {
    const forms = new Set();
    const add = (raw) => {
      if (!raw) return;
      const n = normHebrewSpeech(raw);
      if (!n) return;
      forms.add(n);
      if (n.startsWith('ה') && n.length > 2) forms.add(n.slice(1));
    };
    add(item.he);
    add(item.def);
    add(item.speak);
    add(item.speakDef);
    if (Array.isArray(item.aliases)) item.aliases.forEach(add);
    return forms;
  }

  function doesTranscriptMatch(transcript, item) {
    const raw = normHebrewSpeech(transcript);
    if (!raw) return false;
    const accepted = getAcceptedHebrewForms(item);
    if (accepted.has(raw)) return true;
    if (raw.startsWith('ה') && raw.length > 2 && accepted.has(raw.slice(1))) return true;
    // Also accept if the spoken phrase contains the target word (e.g., "זה תפוח")
    const words = raw.split(' ');
    for (const w of words) {
      if (accepted.has(w)) return true;
      if (w.startsWith('ה') && w.length > 2 && accepted.has(w.slice(1))) return true;
    }
    for (const acc of accepted) {
      if (acc.length >= 3 && raw.includes(acc)) return true;
    }
    return false;
  }

  function showTapDot(px, py) {
    const dot = document.createElement('div');
    dot.className = 'tap-dot';
    dot.style.left = `${px}%`;
    dot.style.top = `${py}%`;
    fxLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 480);
  }

  function showItemBubble(hit, kind, statusText, durationMs) {
    clearFeedback();
    const { item, box } = hit;
    const [x, y, w, h] = box;

    // Ring around the matched box
    const ring = document.createElement('div');
    ring.className = kind === 'correct' ? 'found-ring' : (kind === 'wrong' ? 'wrong-ring' : '');
    if (ring.className) {
      ring.style.left = `${x}%`;
      ring.style.top = `${y}%`;
      ring.style.width = `${w}%`;
      ring.style.height = `${h}%`;
      fxLayer.appendChild(ring);
      activeRingEl = ring;
    }

    // Speech bubble positioned near the object, with its pointer ALWAYS aimed at the object's center
    const bubble = document.createElement('div');
    bubble.className = `bubble ${kind}`;
    const rawCx = x + w / 2;
    let cy = y - 1.2;
    if (y < 22) {
      bubble.classList.add('below');
      cy = y + h;
    }

    const status = statusText ? `<div class="bubble-status">${statusText}</div>` : '';
    const enHtml = `<div class="bubble-en">${item.en}</div>`;
    bubble.innerHTML = `${status}<div class="bubble-he he">${item.he}</div>${enHtml}`;

    // Counter-scale bubble slightly when zoomed in so it never looks oversized or clips
    const bscale = zoom > 1.05 ? (1 / Math.pow(zoom, 0.72)) : 1;
    bubble.style.setProperty('--bscale', bscale.toFixed(3));

    // Anchor left/right near edges so the bubble never leaves the image,
    // and place the pointer triangle directly over the object's center.
    let anchorLeft = rawCx;
    if (rawCx < 14) {
      bubble.classList.add('left-edge');
      anchorLeft = Math.max(1.5, rawCx - 2);
      bubble.style.left = `${anchorLeft}%`;
    } else if (rawCx > 86) {
      bubble.classList.add('right-edge');
      anchorLeft = Math.min(98.5, rawCx + 2);
      bubble.style.left = `${anchorLeft}%`;
    } else {
      bubble.style.left = `${anchorLeft}%`;
      bubble.style.setProperty('--arrow-x', '50%');
    }
    bubble.style.top = `${cy}%`;
    fxLayer.appendChild(bubble);

    // Scale-invariant percentage offset so the arrow tip points straight at the object at ANY zoom
    if (rawCx < 14 || rawCx > 86) {
      const stageRect = sceneCanvas.getBoundingClientRect();
      const bRect = bubble.getBoundingClientRect();
      if (bRect.width > 0 && stageRect.width > 0) {
        const targetPx = stageRect.left + (rawCx / 100) * stageRect.width;
        const pct = ((targetPx - bRect.left) / bRect.width) * 100;
        const clampedPct = Math.max(14, Math.min(86, pct));
        bubble.style.setProperty('--arrow-x', `${clampedPct.toFixed(1)}%`);
      }
    }

    activeBubbleEl = bubble;

    if (durationMs > 0) {
      bubbleTimer = setTimeout(() => {
        if (activeBubbleEl === bubble) { bubble.remove(); activeBubbleEl = null; }
        if (activeRingEl === ring) { ring.remove(); activeRingEl = null; }
      }, durationMs);
    }
  }

  function renderExploreDots() {
    fxLayer.querySelectorAll('.discovered-badge').forEach((el) => el.remove());
    if (mode !== 'explore') return;
    for (const item of scene.items) {
      if (!discovered.has(item.id)) continue;
      if (activeCats.size > 0 && !activeCats.has(item.cat)) continue;
      const [x, y, w, h] = getPrimaryBox(item);
      const dot = document.createElement('div');
      dot.className = 'discovered-badge';
      dot.style.left = `${x + w * 0.85}%`;
      dot.style.top = `${y + h * 0.15}%`;
      dot.title = item.en;
      fxLayer.appendChild(dot);
    }
  }

  // ---------- Game Flow ----------
  function getPool() {
    let base = activeCats.size === 0
      ? scene.items
      : scene.items.filter((it) => activeCats.has(it.cat));
    // In Seek & Find quiz mode, focus on indoor & yard items and unlocked wave
    if (mode === 'seek') {
      const quizEligible = base.filter((it) => !it.exploreOnly);
      if (quizEligible.length) base = quizEligible;
      // When no specific category is overriding, respect the selected wave
      if (activeCats.size === 0) {
        const waveSet = getWaveItemIdSet(activeWave);
        const waveFiltered = base.filter((it) => waveSet.has(it.id));
        if (waveFiltered.length) return waveFiltered;
      }
    }
    return base;
  }

  function getSpeakPool() {
    let base = activeCats.size === 0
      ? scene.items
      : scene.items.filter((it) => activeCats.has(it.cat));
    // Prefer words the player already discovered so Speak Mode reinforces learned words!
    const learned = base.filter((it) => discovered.has(it.id) && !it.exploreOnly);
    if (learned.length >= 3) return learned;
    const waveSet = getWaveItemIdSet(activeWave);
    const waveItems = base.filter((it) => waveSet.has(it.id) && !it.exploreOnly);
    return waveItems.length ? waveItems : base;
  }

  function startSpeakRound() {
    stopListening();
    clearFeedback();
    clearHint();
    clearSpeakSpotlight();
    lockedTransition = false;
    roundItems = shuffle(getSpeakPool()).slice(0, ROUND_LEN);
    currentIdx = 0;
    score = 0;
    if (speakHeardChip) speakHeardChip.style.display = 'none';
    renderPrompt();
    showSpeakSpotlight();
  }

  function showSpeakSpotlight() {
    clearSpeakSpotlight();
    if (mode !== 'speak') return;
    const t = currentTarget();
    if (!t) return;
    const [x, y, w, h] = getPrimaryBox(t);
    const pad = 0.8;
    const ring = document.createElement('div');
    ring.className = 'speak-spotlight';
    ring.style.left = `${Math.max(0, x - pad)}%`;
    ring.style.top = `${Math.max(0, y - pad)}%`;
    ring.style.width = `${w + pad * 2}%`;
    ring.style.height = `${h + pad * 2}%`;
    fxLayer.appendChild(ring);
    activeSpeakEl = ring;
    if (isCameraPannable()) panCameraToPercent(x + w / 2, y + h / 2, true);
  }

  async function probeMicForAudioCapture() {
    if (!speakHeardChip) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      speakHeardChip.textContent = 'Browser blocked mic API (no mediaDevices)';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const track = stream.getAudioTracks()[0];
      const label = track && track.label ? track.label : 'default mic';
      stream.getTracks().forEach((t) => t.stop());
      speakHeardChip.textContent = `Mic OK (${label}) — SpeechRecognition failed (audio-capture)`;
    } catch (e) {
      const name = (e && e.name) ? e.name : 'unknown';
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        speakHeardChip.textContent = 'No mic visible to browser (NotFoundError)';
      } else if (name === 'NotReadableError' || name === 'TrackStartError') {
        speakHeardChip.textContent = 'Mic busy or blocked by OS/driver (NotReadableError)';
      } else if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        speakHeardChip.textContent = 'Browser denied mic permission (NotAllowedError)';
      } else {
        speakHeardChip.textContent = `Mic check failed: ${name}`;
      }
    }
  }

  function startMicListening() {
    if (mode !== 'speak' || lockedTransition) return;
    ensureAudio();
    if (location.protocol === 'file:') {
      showToast('Mic needs the live GitHub Pages site (https://) or localhost — browsers block saving mic permission on file://');
      if (speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = 'Open the https:// site to use the mic!';
      }
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast('Voice recognition needs Chrome, Edge, or Safari with microphone access.');
      if (speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = 'No mic support — tap Hear It!';
      }
      return;
    }
    if (isListening) {
      // Finalize and process what was spoken (do NOT abort!)
      const r = recognition;
      if (micBtn) micBtn.textContent = '⏳ Checking…';
      if (speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = 'Checking what you said…';
      }
      if (r) {
        try { r.stop(); } catch (e) { stopListening(true); }
      } else {
        stopListening(true);
      }
      return;
    }
    const target = currentTarget();
    if (!target) return;

    // Cancel any active TTS so it does not compete with the microphone
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}

    recognition = new SR();
    recognition.lang = 'he-IL';
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;

    isListening = true;
    micBtn.classList.add('listening');
    micBtn.textContent = '⏹ Stop';
    if (speakHeardChip) {
      speakHeardChip.style.display = 'inline-flex';
      speakHeardChip.textContent = 'Say the word, then tap Stop';
    }

    let gotResult = false;
    let lastAlts = [];
    const evaluateAlts = (alts) => {
      if (gotResult) return;
      gotResult = true;
      stopListening(true);
      const bestHeard = alts[0] || '';
      const matched = alts.some((alt) => doesTranscriptMatch(alt, target));

      if (matched) {
        lockedTransition = true;
        score += 1;
        recordWordProgress(target, 3, true, false); // ⭐⭐⭐ Mastered via Speak!
        playCorrectSfx();
        if (speakHeardChip) {
          speakHeardChip.style.display = 'inline-flex';
          speakHeardChip.textContent = `✓ "${bestHeard}"`;
        }
        showItemBubble({ item: target, box: getPrimaryBox(target) }, 'correct', '✓ מְצוּיָן!', 0);
        let done = false;
        const next = () => {
          if (done) return;
          done = true;
          setTimeout(() => {
            clearFeedback();
            lockedTransition = false;
            currentIdx += 1;
            if (currentIdx >= roundItems.length) showWinModal();
            else {
              if (speakHeardChip) speakHeardChip.style.display = 'none';
              renderPrompt();
              showSpeakSpotlight();
            }
          }, 550);
        };
        speakHebrew(spokenWord(target), 200, next);
      } else {
        playWrongSfx();
        if (speakHeardChip) {
          speakHeardChip.style.display = 'inline-flex';
          speakHeardChip.textContent = bestHeard ? `Heard: "${bestHeard}" — try again!` : 'Try again!';
        }
      }
    };

    recognition.onresult = (event) => {
      const res = event.results && event.results[event.results.length - 1];
      const alts = [];
      if (res) {
        for (let i = 0; i < res.length; i++) {
          if (res[i] && res[i].transcript) alts.push(res[i].transcript.trim());
        }
      }
      if (alts.length) lastAlts = alts;

      if (res && res.isFinal) {
        evaluateAlts(alts);
      } else if (alts[0] && speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = `Hearing: "${alts[0]}" — tap Stop`;
      }
    };

    recognition.onnomatch = () => {
      if (gotResult) return;
      stopListening(true);
      if (speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = 'Heard something — try saying the word clearly!';
      }
    };

    recognition.onerror = (ev) => {
      const err = ev && ev.error ? String(ev.error) : 'unknown';
      if (lastAlts.length && (err === 'no-speech' || err === 'aborted')) {
        evaluateAlts(lastAlts);
        return;
      }
      stopListening(true);
      if (!speakHeardChip) return;
      if (err === 'aborted' && gotResult) return;
      speakHeardChip.style.display = 'inline-flex';
      if (err === 'not-allowed' || err === 'permission-denied') {
        speakHeardChip.textContent = 'Allow microphone permission in browser settings';
      } else if (err === 'service-not-allowed') {
        speakHeardChip.textContent = 'Speech service blocked by browser — try Chrome';
      } else if (err === 'language-not-supported') {
        speakHeardChip.textContent = 'Hebrew speech not supported here — try Chrome';
      } else if (err === 'audio-capture') {
        speakHeardChip.textContent = 'Checking microphone…';
        probeMicForAudioCapture();
      } else if (err === 'network') {
        speakHeardChip.textContent = 'Speech service unreachable (check internet / try Chrome)';
      } else if (err === 'no-speech') {
        speakHeardChip.textContent = 'No speech heard — tap & say the word clearly!';
      } else if (err === 'aborted') {
        speakHeardChip.textContent = 'Mic stopped — tap to try again';
      } else {
        speakHeardChip.textContent = `Mic error (${err}) — try again`;
      }
    };

    recognition.onend = () => {
      if (!gotResult && lastAlts.length) {
        evaluateAlts(lastAlts);
        return;
      }
      if (isListening) stopListening(true);
    };

    try {
      recognition.start();
    } catch (e) {
      stopListening(true);
      if (speakHeardChip) {
        speakHeardChip.style.display = 'inline-flex';
        speakHeardChip.textContent = 'Mic could not start — try again!';
      }
    }
  }

  function startNewRound() {
    clearFeedback();
    clearHint();
    lockedTransition = false;
    const pool = shuffle(getPool());
    const len = Math.min(ROUND_LEN, pool.length);
    roundItems = pool.slice(0, len);
    currentIdx = 0;
    score = 0;
    wrongClicksOnCurrent = 0;
    totalWrongClicks = 0;
    renderPrompt();
    if (mode === 'seek' && roundItems[0]) {
      speakCurrentTarget(180);
    }
  }

  function currentTarget() {
    return roundItems[currentIdx] || null;
  }

  function spokenWord(item) {
    return item.speak || stripNikud(item.he);
  }

  function spokenPrompt(item) {
    if (item.speakDef) return `מצא את ${item.speakDef}`;
    if (item.id === 'oil') return 'מצא את שמן הזית';
    // Avoid prepending "ה" to the first word of a 2-word construct phrase (e.g. תפוח אדמה)
    const isMulti = String(item.he || '').trim().includes(' ');
    if (isMulti) return `מצא את ${stripNikud(item.def || item.he)}`;
    const base = item.speak ? `ה${item.speak}` : stripNikud(item.def || item.he);
    return `מצא את ${base}`;
  }

  function speakCurrentTarget(delayMs) {
    const t = currentTarget();
    if (!t) return;
    const isEasy = DIFFS[diffIdx].id === 'easy';
    if (isEasy) {
      speakHebrew(spokenPrompt(t), delayMs, () => {
        speakEnglish(t.en, 220);
      });
    } else {
      speakHebrew(spokenPrompt(t), delayMs);
    }
  }

  function renderPrompt() {
    const diff = DIFFS[diffIdx];
    if (diffBtn) diffBtn.textContent = `🎚️ ${diff.label}`;
    if (toggleEnBtn) {
      toggleEnBtn.textContent = showEn ? '🌐 EN: On' : '🌐 EN: Off';
      toggleEnBtn.classList.toggle('active', showEn);
    }

    if (mode === 'explore') {
      promptBar.classList.add('explore');
      promptBar.classList.remove('speak');
      promptRight.style.display = 'none';
      if (speakControls) speakControls.style.display = 'none';
      promptHe.innerHTML = `לְחַץ עַל כָּל דָּבָר <span class="target-word">${scene.titleHe}</span>`;
      promptSub.textContent = `${discoveredCount()}/${scene.items.length}`;
      renderExploreDots();
      return;
    }

    if (mode === 'speak') {
      promptBar.classList.remove('explore');
      promptBar.classList.add('speak');
      promptRight.style.display = 'none';
      if (speakControls) speakControls.style.display = 'flex';
      const t = currentTarget();
      if (!t) return;
      promptHe.innerHTML = `מַה זֶּה? <span class="target-word">${currentIdx + 1}/${roundItems.length}</span>`;
      promptSub.textContent = showEn ? t.en : '';
      renderExploreDots();
      return;
    }

    promptBar.classList.remove('explore');
    promptBar.classList.remove('speak');
    if (speakControls) speakControls.style.display = 'none';
    promptRight.style.display = 'flex';
    const t = currentTarget();
    if (!t) return;

    roundChip.textContent = `${currentIdx + 1}/${roundItems.length}`;
    scoreChip.textContent = `⭐ ${score}`;

    if (diff.id === 'hard') {
      promptHe.innerHTML = '🎧 <span class="target-word">הַקְשֵׁב וּמְצָא!</span>';
      promptSub.textContent = '';
    } else if (diff.id === 'easy') {
      promptHe.innerHTML = `מְצָא אֶת <span class="target-word">${t.def || t.he}</span>`;
      promptSub.textContent = t.en;
    } else {
      promptHe.innerHTML = `מְצָא אֶת <span class="target-word">${t.def || t.he}</span>`;
      promptSub.textContent = showEn ? t.en : '';
    }
    renderExploreDots();
  }

  function showHint() {
    if (mode !== 'seek') return;
    const t = currentTarget();
    if (!t) return;
    clearHint();
    const [x, y, w, h] = getPrimaryBox(t);
    const pad = 0.8;
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    ring.style.left = `${Math.max(0, x - pad)}%`;
    ring.style.top = `${Math.max(0, y - pad)}%`;
    ring.style.width = `${w + pad * 2}%`;
    ring.style.height = `${h + pad * 2}%`;
    fxLayer.appendChild(ring);
    activeHintEl = ring;

    // Smoothly pan the hinted item into view when zoomed / pannable
    if (isCameraPannable()) {
      panCameraToPercent(x + w / 2, y + h / 2, true);
    }
    speakCurrentTarget(0);
    setTimeout(() => { if (activeHintEl === ring) { ring.remove(); activeHintEl = null; } }, 2800);
  }

  function showWinModal() {
    const maxScore = roundItems.length;
    const pct = maxScore > 0 ? score / maxScore : 0;
    winStars.textContent = pct >= 0.9 ? '⭐⭐⭐' : (pct >= 0.6 ? '⭐⭐' : '⭐');
    winStats.innerHTML = `
      <span class="stat-chip score">Score: ${score} / ${maxScore}</span>
      <span class="stat-chip round">Word Book: ${discoveredCount()} / ${scene.items.length}</span>
      <span class="stat-chip">Extra taps: ${totalWrongClicks}</span>
    `;
    winModal.classList.add('on');
    playCorrectSfx();
    speakHebrew('כל הכבוד!', 250);
  }

  // ---------- Scene Click Handler ----------
  let suppressClickUntil = 0;
  sceneCanvas.addEventListener('click', (ev) => {
    if (Date.now() < suppressClickUntil) {
      ev.stopPropagation();
      return;
    }
    if (lockedTransition) return;
    ensureAudio();

    const rect = sceneCanvas.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * 100;
    const py = ((ev.clientY - rect.top) / rect.height) * 100;
    const hit = findItemAt(px, py);

    if (!hit) {
      showTapDot(px, py);
      return;
    }

    if (mode === 'explore') {
      markDiscovered(hit.item, 0);
      playExploreSfx();
      showItemBubble(hit, 'explore', '', 2600);
      speakHebrew(spokenWord(hit.item), 60);
      renderExploreDots();
      promptSub.textContent = `${discoveredCount()}/${scene.items.length}`;
      return;
    }

    if (mode === 'speak') {
      playExploreSfx();
      showItemBubble(hit, 'explore', '', 2000);
      speakHebrew(spokenWord(hit.item), 60);
      return;
    }

    // Seek & Find Mode
    const target = currentTarget();
    if (!target) return;

    const isCorrect = hit.item.id === target.id ||
      stripNikud(hit.item.he).trim() === stripNikud(target.he).trim();

    if (isCorrect) {
      lockedTransition = true;
      clearHint();
      const sc = ensureSceneV2(scene.id);
      const rec = ensureWordV2(scene.id, target.id);
      let nextStars = rec.stars;
      if (wrongClicksOnCurrent === 0) {
        if (rec.stars === 0) nextStars = 1;
        else if (rec.stars === 1 && (sc.turnSeq - (rec.lastTurn || 0)) >= SPACE_TURNS) nextStars = 2;
      }
      recordWordProgress(target, nextStars, true, wrongClicksOnCurrent > 0);
      if (hit.item.id !== target.id) recordWordProgress(hit.item, nextStars, false, wrongClicksOnCurrent > 0);
      if (wrongClicksOnCurrent === 0) score += 1;
      playCorrectSfx();
      // Keep the bubble up until the spoken word finishes completely
      showItemBubble(hit, 'correct', '✓ נָכוֹן!', 0);

      let advanced = false;
      const advance = () => {
        if (advanced) return;
        advanced = true;
        setTimeout(() => {
          clearFeedback();
          lockedTransition = false;
          currentIdx += 1;
          wrongClicksOnCurrent = 0;
          if (currentIdx >= roundItems.length) {
            showWinModal();
          } else {
            renderPrompt();
            speakCurrentTarget(120);
          }
        }, 550);
      };

      speakHebrew(spokenWord(hit.item), 260, advance);
    } else {
      wrongClicksOnCurrent += 1;
      totalWrongClicks += 1;
      markDiscovered(hit.item); // Incidental learning counts too!
      playWrongSfx();
      showItemBubble(hit, 'wrong', 'לֹא, זֶה...', 1900);
      speakHebrew(spokenWord(hit.item), 220);
    }
  });

  // ---------- Categories ----------
  function renderCategories() {
    catChips.innerHTML = '';
    scene.categories.forEach((cat) => {
      const isAll = cat.id === 'all';
      const isActive = isAll ? activeCats.size === 0 : activeCats.has(cat.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-chip' + (isActive ? ' active' : '');
      btn.setAttribute('aria-pressed', String(isActive));
      const count = isAll ? scene.items.length : scene.items.filter((i) => i.cat === cat.id).length;
      btn.textContent = `${cat.icon} ${cat.labelEn} (${count})`;
      btn.onclick = () => {
        if (isAll) {
          activeCats.clear();
        } else {
          if (activeCats.has(cat.id)) activeCats.delete(cat.id);
          else activeCats.add(cat.id);
          // If every individual category is selected, collapse cleanly back to "All"
          const nonAll = scene.categories.filter((c) => c.id !== 'all');
          if (activeCats.size >= nonAll.length) activeCats.clear();
        }
        renderCategories();
        if (mode === 'seek') startNewRound();
        else renderExploreDots();
      };
      catChips.appendChild(btn);
    });
  }

  // ---------- Word Book & Badges Modal ----------
  function openBookModal() {
    const badges = getCategoryBadges();
    const earnedCount = badges.filter((b) => b.earned).length;
    bookProgressText.textContent = `Discovered ${discoveredCount()}/${scene.items.length} nouns • ${earnedCount}/${badges.length} category badges earned! Tap any discovered word to hear it.`;
    if (badgesTray) {
      badgesTray.innerHTML = '';
      badges.forEach((b) => {
        const pct = b.total ? Math.round((b.found / b.total) * 100) : 0;
        const card = document.createElement('div');
        card.className = 'badge-card' + (b.earned ? ' earned' : '');
        card.innerHTML = `
          <div class="badge-ico">${b.earned ? '🏆' : b.cat.icon}</div>
          <div class="badge-title">${b.cat.labelEn}</div>
          <div class="badge-prog">${b.found}/${b.total} found • ${b.mastered}⭐</div>
          <div class="badge-bar"><span style="width:${pct}%"></span></div>`;
        badgesTray.appendChild(card);
      });
    }
    bookBody.innerHTML = '';
    scene.categories.filter((c) => c.id !== 'all').forEach((cat) => {
      const items = scene.items.filter((i) => i.cat === cat.id);
      const sec = document.createElement('div');
      sec.className = 'book-cat';
      const foundCount = items.filter((i) => discovered.has(i.id)).length;
      sec.innerHTML = `<h3>${cat.icon} ${cat.labelEn} — <span class="he">${cat.labelHe}</span> (${foundCount}/${items.length})</h3>`;
      const grid = document.createElement('div');
      grid.className = 'book-grid';
      items.forEach((it) => {
        const isFound = discovered.has(it.id);
        const lvl = mastery[it.id] || 0;
        const stars = lvl >= 3 ? '⭐⭐⭐' : (lvl === 2 ? '⭐⭐' : (lvl === 1 ? '⭐' : (isFound ? '☆' : '')));
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'book-tile ' + (lvl >= 3 ? 'mastered' : (isFound ? 'found' : 'locked'));
        tile.innerHTML = isFound
          ? `<div class="book-he he">${it.he}</div><div class="book-en">${it.en}</div><div class="book-stars">${stars}</div>`
          : `<div class="book-he">?</div><div class="book-en">Not found yet</div>`;
        tile.onclick = () => {
          ensureAudio();
          speakHebrew(spokenWord(it), 0);
        };
        grid.appendChild(tile);
      });
      sec.appendChild(grid);
      bookBody.appendChild(sec);
    });
    bookModal.classList.add('on');
  }

  // ---------- Phase 2 Camera: Desktop-Safe Fit + Pan-Only-When-Overflowing ----------
  const cam = { baseW: 0, baseH: 0, tx: 0, ty: 0 };

  function isCameraPannable() {
    const sw = stageScroll.clientWidth;
    const sh = stageScroll.clientHeight;
    return (cam.baseW * zoom > sw + 2) || (cam.baseH * zoom > sh + 2);
  }

  function updatePannableClass() {
    stageScroll.classList.toggle('pannable', isCameraPannable());
  }

  function clampCamera() {
    const sw = stageScroll.clientWidth;
    const sh = stageScroll.clientHeight;
    const cw = cam.baseW * zoom;
    const ch = cam.baseH * zoom;
    if (cw <= sw + 1) cam.tx = (sw - cw) / 2;
    else cam.tx = Math.min(0, Math.max(sw - cw, cam.tx));
    if (ch <= sh + 1) cam.ty = (sh - ch) / 2;
    else cam.ty = Math.min(0, Math.max(sh - ch, cam.ty));
  }

  function applyCamera(smooth) {
    sceneCanvas.style.transition = smooth ? 'transform 0.28s cubic-bezier(.22,1,.36,1)' : 'none';
    sceneCanvas.style.transform = `translate3d(${cam.tx}px, ${cam.ty}px, 0) scale(${zoom})`;
    zoomVal.textContent = `${Math.round(zoom * 100)}%`;
    updatePannableClass();
  }

  function panCameraToPercent(px, py, smooth) {
    const sw = stageScroll.clientWidth;
    const sh = stageScroll.clientHeight;
    cam.tx = sw / 2 - (px / 100) * cam.baseW * zoom;
    cam.ty = sh / 2 - (py / 100) * cam.baseH * zoom;
    clampCamera();
    applyCamera(smooth);
  }

  function measureAndFitCamera(resetZoom) {
    const sw = stageScroll.clientWidth;
    const sh = stageScroll.clientHeight;
    if (!sw || !sh) return;
    const natW = sceneImg.naturalWidth || scene.width || 2000;
    const natH = sceneImg.naturalHeight || scene.height || 1125;
    const aspect = natW / natH;
    const stageAspect = sw / sh;

    // Always preserve exact 16:9 aspect ratio (zero stretching!) and NEVER upscale past original natW x natH at 100%
    let bw;
    let bh;
    if (stageAspect < 1.35) {
      // Narrow / portrait mobile screen: fill stage height (up to natH) at true aspect ratio & pan horizontally
      bh = Math.min(sh, natH);
      bw = bh * aspect;
    } else {
      // Desktop / landscape: contain inside stage without ever exceeding natW x natH
      const maxW = Math.min(sw, natW);
      const maxH = Math.min(sh, natH);
      bw = maxW;
      bh = bw / aspect;
      if (bh > maxH) {
        bh = maxH;
        bw = bh * aspect;
      }
    }

    cam.baseW = bw;
    cam.baseH = bh;
    sceneCanvas.style.width = `${bw}px`;
    sceneCanvas.style.height = `${bh}px`;

    if (resetZoom) {
      zoom = 1;
      if (bw > sw + 2) {
        panCameraToPercent(38, 50, false);
        return;
      }
    }
    clampCamera();
    applyCamera(false);
  }

  function runWhenImageReady(resetZoom) {
    if (sceneImg.complete && sceneImg.naturalWidth > 0) {
      measureAndFitCamera(resetZoom);
    } else {
      sceneImg.onload = () => measureAndFitCamera(resetZoom);
    }
  }

  function setZoomAt(next, focalX, focalY, smooth) {
    const clamped = Math.max(1, Math.min(2.75, Math.round(next * 20) / 20));
    const sw = stageScroll.clientWidth;
    const sh = stageScroll.clientHeight;
    const fx = typeof focalX === 'number' ? focalX : sw / 2;
    const fy = typeof focalY === 'number' ? focalY : sh / 2;
    const ratio = clamped / zoom;
    cam.tx = fx - (fx - cam.tx) * ratio;
    cam.ty = fy - (fy - cam.ty) * ratio;
    zoom = clamped;
    clampCamera();
    applyCamera(smooth !== false);
  }

  function setZoom(next) {
    setZoomAt(next, undefined, undefined, true);
  }

  if (zoomFitBtn) zoomFitBtn.onclick = () => setZoomAt(1, undefined, undefined, true);
  zoomInBtn.onclick = () => setZoom(Math.round((zoom + 0.25) * 4) / 4);
  zoomOutBtn.onclick = () => setZoom(Math.round((zoom - 0.25) * 4) / 4);

  // Pointer drag-to-pan (ONLY when overflowing!) + two-finger touch pinch-to-zoom
  const activePointers = new Map();
  let panOrigin = null;
  let didPanDrag = false;
  let pinchInitDist = 0;
  let pinchInitZoom = 1;

  stageScroll.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.zoom-bar')) return;
    // Desktop mouse at 100% fit: do NOTHING — keep native click 100% untouched!
    if (e.pointerType === 'mouse' && !isCameraPannable()) return;

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      pinchInitDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchInitZoom = zoom;
      didPanDrag = true;
      panOrigin = null;
      try { stageScroll.setPointerCapture(e.pointerId); } catch (err) {}
    } else if (activePointers.size === 1 && isCameraPannable()) {
      panOrigin = { x: e.clientX, y: e.clientY, tx: cam.tx, ty: cam.ty };
      didPanDrag = false;
    }
  });

  stageScroll.addEventListener('pointermove', (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const r = stageScroll.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2 - r.left;
      const midY = (pts[0].y + pts[1].y) / 2 - r.top;
      setZoomAt(pinchInitZoom * (dist / pinchInitDist), midX, midY, false);
      return;
    }

    if (activePointers.size === 1 && panOrigin && isCameraPannable()) {
      const dx = e.clientX - panOrigin.x;
      const dy = e.clientY - panOrigin.y;
      if (!didPanDrag && Math.hypot(dx, dy) > 8) {
        didPanDrag = true;
        stageScroll.classList.add('dragging');
        try { stageScroll.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (didPanDrag) {
        cam.tx = panOrigin.tx + dx;
        cam.ty = panOrigin.ty + dy;
        clampCamera();
        applyCamera(false);
      }
    }
  });

  function finishPointer(e) {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) {
      if (didPanDrag) {
        suppressClickUntil = Date.now() + 120;
      }
      stageScroll.classList.remove('dragging');
      panOrigin = null;
      didPanDrag = false;
    }
  }
  window.addEventListener('pointerup', finishPointer);
  window.addEventListener('pointercancel', finishPointer);

  // Trackpad pinch (ctrlKey wheel) only — plain scroll wheel is never hijacked on desktop
  stageScroll.addEventListener('wheel', (e) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const r = stageScroll.getBoundingClientRect();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoomAt(zoom * factor, e.clientX - r.left, e.clientY - r.top, false);
  }, { passive: false });

  window.addEventListener('resize', () => {
    if (!gameView || gameView.classList.contains('active')) {
      measureAndFitCamera(false);
    }
  });

  function syncMobileModePills() {
    if (mModeSeekBtn) mModeSeekBtn.classList.toggle('active', mode === 'seek');
    if (mModeExploreBtn) mModeExploreBtn.classList.toggle('active', mode === 'explore');
    if (mModeSpeakBtn) mModeSpeakBtn.classList.toggle('active', mode === 'speak');
  }

  // ---------- Buttons ----------
  modeSeekBtn.onclick = () => {
    stopListening();
    clearSpeakSpotlight();
    mode = 'seek';
    modeSeekBtn.classList.add('active');
    modeExploreBtn.classList.remove('active');
    if (modeSpeakBtn) modeSpeakBtn.classList.remove('active');
    syncMobileModePills();
    startNewRound();
  };
  modeExploreBtn.onclick = () => {
    stopListening();
    clearSpeakSpotlight();
    mode = 'explore';
    modeExploreBtn.classList.add('active');
    modeSeekBtn.classList.remove('active');
    if (modeSpeakBtn) modeSpeakBtn.classList.remove('active');
    syncMobileModePills();
    clearHint();
    clearFeedback();
    renderPrompt();
  };
  if (modeSpeakBtn) {
    modeSpeakBtn.onclick = () => {
      mode = 'speak';
      modeSpeakBtn.classList.add('active');
      modeSeekBtn.classList.remove('active');
      modeExploreBtn.classList.remove('active');
      syncMobileModePills();
      startSpeakRound();
    };
  }
  if (micBtn) micBtn.onclick = startMicListening;
  if (speakRevealBtn) {
    speakRevealBtn.onclick = () => {
      const t = currentTarget();
      if (!t) return;
      ensureAudio();
      showItemBubble({ item: t, box: getPrimaryBox(t) }, 'explore', '', 2200);
      speakHebrew(spokenWord(t), 40);
    };
  }
  if (speakSkipBtn) {
    speakSkipBtn.onclick = () => {
      stopListening();
      clearFeedback();
      currentIdx += 1;
      if (currentIdx >= roundItems.length) showWinModal();
      else {
        if (speakHeardChip) speakHeardChip.style.display = 'none';
        renderPrompt();
        showSpeakSpotlight();
      }
    };
  }
  if (badgesBtn) badgesBtn.onclick = openBookModal;
  const openMenu = () => {
    syncMobileModePills();
    if (menuModal) menuModal.classList.add('on');
  };
  if (openMenuBtn) openMenuBtn.onclick = openMenu;
  if (bottomMenuBtn) bottomMenuBtn.onclick = openMenu;
  if (hubMenuBtn) hubMenuBtn.onclick = openMenu;
  if (hubBookBtn) hubBookBtn.onclick = openBookModal;
  if (menuClose && menuModal) menuClose.onclick = () => menuModal.classList.remove('on');
  if (menuDoneBtn && menuModal) menuDoneBtn.onclick = () => menuModal.classList.remove('on');
  if (menuModal) menuModal.onclick = (e) => { if (e.target === menuModal) menuModal.classList.remove('on'); };

  if (mModeSeekBtn) {
    mModeSeekBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (hubView && hubView.classList.contains('active')) enterSceneFromHub(scene, 'seek');
      else modeSeekBtn.click();
    };
  }
  if (mModeExploreBtn) {
    mModeExploreBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (hubView && hubView.classList.contains('active')) enterSceneFromHub(scene, 'explore');
      else modeExploreBtn.click();
    };
  }
  if (mModeSpeakBtn) {
    mModeSpeakBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (hubView && hubView.classList.contains('active')) enterSceneFromHub(scene, 'speak');
      else if (modeSpeakBtn) modeSpeakBtn.click();
    };
  }
  if (mOpenBookBtn) {
    mOpenBookBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      openBookModal();
    };
  }
  if (mNewRoundBtn) {
    mNewRoundBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (mode === 'speak') startSpeakRound();
      else startNewRound();
    };
  }
  if (mBackMapBtn) {
    mBackMapBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      exitToHub();
    };
  }
  if (toggleEnBtn) {
    toggleEnBtn.onclick = () => {
      showEn = !showEn;
      renderPrompt();
    };
  }
  if (diffBtn) {
    diffBtn.onclick = () => {
      diffIdx = (diffIdx + 1) % DIFFS.length;
      renderPrompt();
      if (mode === 'seek') speakCurrentTarget(80);
    };
  }
  speakTargetBtn.onclick = () => {
    ensureAudio();
    if (mode === 'seek') speakCurrentTarget(0);
    else if (mode === 'speak') speakHebrew('מה זה', 0);
    else speakHebrew('לחץ על כל דבר במכולת', 0);
  };
  hintBtn.onclick = showHint;
  newRoundBtn.onclick = startNewRound;
  bookBtn.onclick = openBookModal;
  bookClose.onclick = () => bookModal.classList.remove('on');
  bookModal.onclick = (e) => { if (e.target === bookModal) bookModal.classList.remove('on'); };

  winClose.onclick = () => winModal.classList.remove('on');
  winModal.onclick = (e) => { if (e.target === winModal) winModal.classList.remove('on'); };
  winAgainBtn.onclick = () => { winModal.classList.remove('on'); startNewRound(); };
  winExploreBtn.onclick = () => { winModal.classList.remove('on'); modeExploreBtn.click(); };
  if (winMapBtn) winMapBtn.onclick = () => { winModal.classList.remove('on'); exitToHub(); };

  // ---------- Profile Bar ----------
  function switchToActiveProfile() {
    v2State = loadV2State();
    discovered = loadDiscovered();
    mastery = loadMastery();
    activeWave = 0;
    checkUnlocks(true);
    updateBookBadge();
    updateStarPills();
    renderProfileBar();
    renderHub();
    renderExploreDots();
    renderPrompt();
  }

  function renderProfileBar() {
    const bar = $('fsProfileBar');
    if (!bar) return;
    const core = window.ReaderEngine && window.ReaderEngine.core;
    if (!core) return;
    const profiles = core.loadProfiles();
    const active = core.getActiveProfileId(profiles);
    bar.innerHTML = '';

    const lbl = document.createElement('span');
    lbl.className = 'fs-plbl';
    lbl.textContent = 'Player:';
    bar.appendChild(lbl);

    profiles.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fs-pchip' + (p.id === active ? ' active' : '');
      const d = document.createElement('span');
      d.className = 'fs-pdot';
      d.style.background = p.color;
      d.textContent = (p.name || '?').charAt(0).toUpperCase();
      const n = document.createElement('span');
      n.textContent = p.name;
      b.appendChild(d);
      b.appendChild(n);
      b.onclick = () => {
        if (p.id === active) return;
        core.setActiveProfileId(p.id);
        switchToActiveProfile();
      };
      bar.appendChild(b);
    });

    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'fs-padd';
    add.textContent = '＋ Add Player';
    add.onclick = () => {
      const name = window.prompt('Player name (no password):');
      if (!name || !name.trim()) return;
      const ps = core.loadProfiles();
      const np = core.makeProfile(name.trim(), ps.length);
      ps.push(np);
      core.saveProfiles(ps);
      core.setActiveProfileId(np.id);
      switchToActiveProfile();
    };
    bar.appendChild(add);

    if (window.LWGSync && typeof window.LWGSync.mountProfileTools === 'function') {
      window.LWGSync.mountProfileTools(bar);
    }
  }

  // ---------- Scene Picker & Phase 3 World 1 Map Hub ----------
  function countDiscoveredForScene(sc) {
    const prev = scene;
    scene = sc;
    const set = loadDiscovered();
    scene = prev;
    return sc.items.filter((it) => set.has(it.id)).length;
  }

  function renderHub() {
    if (!hubSceneGrid) return;
    if (hubPlayerChip) {
      try {
        const core = window.ReaderEngine && window.ReaderEngine.core;
        if (core) {
          const profiles = core.loadProfiles();
          const active = core.getActiveProfileId(profiles);
          const prof = profiles.find((p) => p.id === active) || profiles[0];
          if (prof) {
            hubPlayerChip.innerHTML = `<span class="fs-pdot" style="background:${prof.color}">${(prof.name || '?').charAt(0).toUpperCase()}</span><span>${prof.name}</span>`;
            hubPlayerChip.onclick = openMenu;
          }
        }
      } catch (e) {}
    }

    hubSceneGrid.innerHTML = '';
    updateStarPills();
    scenes.forEach((sc) => {
      const found = countDiscoveredForScene(sc);
      const scStars = getSceneStarsTotal(sc);
      const scMaxStars = getSceneMaxStars(sc);
      const card = document.createElement('div');
      card.className = 'hub-card';
      card.innerHTML = `
        <div class="hub-card-thumb">
          <img src="${sc.image}" alt="${sc.titleEn}" />
        </div>
        <div class="hub-card-body">
          <div class="hub-card-head">
            <h3>${sc.icon} ${sc.titleEn}</h3>
            <span class="hub-card-he he">${sc.titleHe}</span>
          </div>
          <div class="hub-card-meta">⭐ ${scStars} / ${scMaxStars} stars · 📒 ${found} / ${sc.items.length} words</div>
          <button class="hub-play-btn" type="button">▶ Play Scene</button>
        </div>`;
      // Trigger directly inside click event so mobile browsers allow first spoken prompt
      card.onclick = () => enterSceneFromHub(sc, 'seek');
      hubSceneGrid.appendChild(card);
    });

    [
      { icon: '🌳', title: 'The Park', he: 'הַפַּארְק', meta: 'Scene 3 · Coming Next' },
      { icon: '🏫', title: 'School', he: 'בֵּית הַסֵּפֶר', meta: 'Scene 4 · Coming Soon' }
    ].forEach((cs) => {
      const card = document.createElement('div');
      card.className = 'hub-card soon';
      card.innerHTML = `
        <div class="hub-card-thumb"><div class="hub-soon-art">${cs.icon}</div></div>
        <div class="hub-card-body">
          <div class="hub-card-head">
            <h3>${cs.title}</h3>
            <span class="hub-card-he he">${cs.he}</span>
          </div>
          <div class="hub-card-meta">${cs.meta}</div>
          <button class="hub-play-btn" type="button" disabled>Coming Soon</button>
        </div>`;
      hubSceneGrid.appendChild(card);
    });
  }

  function enterSceneFromHub(nextScene, startMode) {
    ensureAudio();
    if (hubView) hubView.classList.remove('active');
    if (gameView) gameView.classList.add('active');

    scene = nextScene || scenes[0];
    activeCats.clear();
    activeWave = 0;
    sceneImg.src = scene.image;
    sceneImg.alt = scene.titleEn;
    if (sceneTitleBar) sceneTitleBar.textContent = `${scene.icon} ${scene.titleEn}`;
    sceneSubtitle.textContent = `${scene.titleEn} • ${scene.items.length} Hebrew Nouns`;
    discovered = loadDiscovered();
    mastery = loadMastery();
    checkUnlocks(true);
    renderScenePicker();
    updateBookBadge();
    updateStarPills();
    renderCategories();
    runWhenImageReady(true);

    const targetMode = startMode || 'seek';
    mode = targetMode;
    modeSeekBtn.classList.toggle('active', mode === 'seek');
    modeExploreBtn.classList.toggle('active', mode === 'explore');
    if (modeSpeakBtn) modeSpeakBtn.classList.toggle('active', mode === 'speak');
    syncMobileModePills();

    // Start round synchronously inside user's tap gesture!
    if (mode === 'seek') startNewRound();
    else if (mode === 'speak') startSpeakRound();
    else {
      clearFeedback();
      clearHint();
      renderPrompt();
    }
  }

  function exitToHub() {
    stopListening();
    clearFeedback();
    clearHint();
    clearSpeakSpotlight();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (gameView) gameView.classList.remove('active');
    if (hubView) hubView.classList.add('active');
    renderHub();
  }

  if (backToMapBtn) backToMapBtn.onclick = exitToHub;

  function selectScene(nextScene) {
    if (!nextScene) return;
    if (hubView && hubView.classList.contains('active')) {
      if (menuModal) menuModal.classList.remove('on');
      enterSceneFromHub(nextScene, mode);
      return;
    }
    if (nextScene.id === scene.id) return;
    stopListening();
    clearSpeakSpotlight();
    scene = nextScene;
    activeCats.clear();
    activeWave = 0;
    sceneImg.src = scene.image;
    sceneImg.alt = scene.titleEn;
    if (sceneTitleBar) sceneTitleBar.textContent = `${scene.icon} ${scene.titleEn}`;
    sceneSubtitle.textContent = `${scene.titleEn} • ${scene.items.length} Hebrew Nouns`;
    discovered = loadDiscovered();
    mastery = loadMastery();
    checkUnlocks(true);
    renderScenePicker();
    updateBookBadge();
    updateStarPills();
    renderCategories();
    runWhenImageReady(true);
    if (mode === 'seek') startNewRound();
    else if (mode === 'speak') startSpeakRound();
    else {
      clearFeedback();
      clearHint();
      renderPrompt();
    }
  }

  function renderScenePicker() {
    if (!scenePicker) return;
    scenePicker.innerHTML = '';
    if (scenes.length < 2) return;
    const lbl = document.createElement('span');
    lbl.className = 'fs-plbl';
    lbl.textContent = 'Scene:';
    scenePicker.appendChild(lbl);
    scenes.forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-tab' + (sc.id === scene.id ? ' active' : '');
      btn.innerHTML = `<span>${sc.icon}</span><span>${sc.titleEn}</span><span class="he">${sc.titleHe}</span><span style="opacity:.8;font-size:12px;">(${sc.items.length})</span>`;
      btn.onclick = () => selectScene(sc);
      scenePicker.appendChild(btn);
    });
  }

  // Refresh progress live whenever automatic cloud sync finishes merging new data
  window.addEventListener('lwg:synced', () => {
    v2State = loadV2State();
    discovered = loadDiscovered();
    mastery = loadMastery();
    checkUnlocks(true);
    renderProfileBar();
    renderHub();
    updateBookBadge();
    updateStarPills();
    renderExploreDots();
    renderPrompt();
  });

  // ---------- Init (Opens on World 1 Map Hub — no auto-audio until Play tap!) ----------
  sceneImg.src = scene.image;
  if (sceneTitleBar) sceneTitleBar.textContent = `${scene.icon} ${scene.titleEn}`;
  sceneSubtitle.textContent = `${scene.titleEn} • ${scene.items.length} Hebrew Nouns`;
  renderProfileBar();
  renderScenePicker();
  checkUnlocks(true);
  updateBookBadge();
  updateStarPills();
  renderCategories();
  renderHub();
})();

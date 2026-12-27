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
  const toggleEnBtn = $('toggleEnBtn');
  const diffBtn = $('diffBtn');
  const bookBtn = $('bookBtn');
  const bookCount = $('bookCount');
  const sceneSubtitle = $('sceneSubtitle');
  const promptBar = $('promptBar');
  const promptHe = $('promptHe');
  const promptSub = $('promptSub');
  const promptRight = $('promptRight');
  const speakTargetBtn = $('speakTargetBtn');
  const roundChip = $('roundChip');
  const scoreChip = $('scoreChip');
  const hintBtn = $('hintBtn');
  const newRoundBtn = $('newRoundBtn');
  const catChips = $('catChips');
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

  // ---------- State ----------
  let mode = 'seek'; // 'seek' | 'explore'
  let showEn = true;
  let diffIdx = 1; // 0=easy, 1=medium, 2=hard
  let activeCats = new Set(); // empty = All categories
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
  let bubbleTimer = null;

  // ---------- Profile-scoped storage ----------
  function getProfileKey() {
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const pid = core.getActiveProfileId(profiles) || 'default';
        return `lwg_findseek_${scene.id}_${pid}`;
      }
    } catch (e) {}
    return `lwg_findseek_${scene.id}_default`;
  }

  function loadDiscovered() {
    const merged = new Set();
    // 1) Legacy local-only key (backwards compatible)
    try {
      const raw = JSON.parse(localStorage.getItem(getProfileKey()) || '[]');
      if (Array.isArray(raw)) raw.forEach((id) => merged.add(id));
    } catch (e) {}
    // 2) Profile-attached synced progress (cross-device via Family Code)
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const pid = core.getActiveProfileId(profiles);
        const prof = profiles.find((p) => p.id === pid);
        const arr = prof && prof.findSeek && prof.findSeek[scene.id];
        if (Array.isArray(arr)) arr.forEach((id) => merged.add(id));
      }
    } catch (e) {}
    return merged;
  }

  function saveDiscovered(set) {
    const arr = Array.from(set);
    // 1) Keep localStorage key updated
    try {
      localStorage.setItem(getProfileKey(), JSON.stringify(arr));
    } catch (e) {}
    // 2) Save inside active profile so Family Cloud Sync merges across devices
    try {
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const pid = core.getActiveProfileId(profiles);
        const idx = profiles.findIndex((p) => p.id === pid);
        if (idx >= 0) {
          if (!profiles[idx].findSeek || typeof profiles[idx].findSeek !== 'object') {
            profiles[idx].findSeek = {};
          }
          profiles[idx].findSeek[scene.id] = arr;
          core.saveProfiles(profiles);
        }
      }
    } catch (e) {}
  }

  let discovered = loadDiscovered();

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

  function markDiscovered(item) {
    if (!discovered.has(item.id)) {
      discovered.add(item.id);
      saveDiscovered(discovered);
      updateBookBadge();
    }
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

    // Measure actual pixel offset so the arrow tip points straight at the real object center
    if (rawCx < 14 || rawCx > 86) {
      const stageRect = sceneCanvas.getBoundingClientRect();
      const bRect = bubble.getBoundingClientRect();
      if (bRect.width > 0 && stageRect.width > 0) {
        const targetPx = stageRect.left + (rawCx / 100) * stageRect.width;
        const rel = targetPx - bRect.left;
        const clamped = Math.max(18, Math.min(bRect.width - 18, rel));
        bubble.style.setProperty('--arrow-x', `${clamped}px`);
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
    const base = activeCats.size === 0
      ? scene.items
      : scene.items.filter((it) => activeCats.has(it.cat));
    // In Seek & Find quiz mode, focus on indoor & yard items (skip exploreOnly background items)
    if (mode === 'seek') {
      const quizEligible = base.filter((it) => !it.exploreOnly);
      return quizEligible.length ? quizEligible : base;
    }
    return base;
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
    diffBtn.textContent = `🎚️ ${diff.label}`;
    toggleEnBtn.textContent = showEn ? '🌐 EN: On' : '🌐 EN: Off';
    toggleEnBtn.classList.toggle('active', showEn);

    if (mode === 'explore') {
      promptBar.classList.add('explore');
      promptRight.style.display = 'none';
      promptHe.innerHTML = 'לְחַץ עַל כָּל דָּבָר <span class="target-word">בַּמַּכּוֹלֶת</span>!';
      promptSub.textContent = `Explore Mode — tap any of the ${scene.items.length} items to hear and see its Hebrew name! (${discoveredCount()} discovered)`;
      renderExploreDots();
      return;
    }

    promptBar.classList.remove('explore');
    promptRight.style.display = 'flex';
    const t = currentTarget();
    if (!t) return;

    roundChip.textContent = `${currentIdx + 1} / ${roundItems.length}`;
    scoreChip.textContent = `⭐ ${score}`;

    if (diff.id === 'hard') {
      promptHe.innerHTML = '🎧 <span class="target-word">הַקְשֵׁב וּמְצָא!</span>';
      promptSub.textContent = 'Audio-only mode — tap the speaker button to hear the Hebrew word again.';
    } else if (diff.id === 'easy') {
      promptHe.innerHTML = `מְצָא אֶת <span class="target-word">${t.def || t.he}</span>`;
      promptSub.textContent = `Hint: ${t.en} • Tap it in the scene!`;
    } else {
      promptHe.innerHTML = `מְצָא אֶת <span class="target-word">${t.def || t.he}</span>`;
      promptSub.textContent = showEn
        ? `Find: ${t.en} • Wrong taps still teach you their Hebrew name.`
        : 'Tap the object in the store! Wrong clicks still teach you their Hebrew name.';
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

    // Smoothly scroll the hinted item into view when zoomed in
    if (zoom > 1) {
      const targetX = (x + w / 2) / 100 * sceneCanvas.offsetWidth;
      const targetY = (y + h / 2) / 100 * sceneCanvas.offsetHeight;
      stageScroll.scrollTo({
        left: Math.max(0, targetX - stageScroll.clientWidth / 2),
        top: Math.max(0, targetY - stageScroll.clientHeight / 2),
        behavior: 'smooth'
      });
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
  sceneCanvas.addEventListener('click', (ev) => {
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
      markDiscovered(hit.item);
      playExploreSfx();
      showItemBubble(hit, 'explore', '', 2600);
      speakHebrew(spokenWord(hit.item), 60);
      renderExploreDots();
      promptSub.textContent = `Explore Mode — discovered ${discoveredCount()} of ${scene.items.length} items!`;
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
      markDiscovered(target);
      markDiscovered(hit.item);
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

  // ---------- Word Book Modal ----------
  function openBookModal() {
    bookProgressText.textContent = `You have discovered ${discoveredCount()} out of ${scene.items.length} Hebrew nouns in the ${scene.titleEn}. Tap any discovered word to hear it!`;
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
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'book-tile ' + (isFound ? 'found' : 'locked');
        tile.innerHTML = isFound
          ? `<div class="book-he he">${it.he}</div><div class="book-en">${it.en}</div>`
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

  // ---------- Zoom ----------
  function setZoom(next) {
    zoom = Math.max(1, Math.min(2.5, Math.round(next * 4) / 4));
    sceneCanvas.style.width = `${zoom * 100}%`;
    zoomVal.textContent = `${Math.round(zoom * 100)}%`;
  }

  zoomInBtn.onclick = () => setZoom(zoom + 0.25);
  zoomOutBtn.onclick = () => setZoom(zoom - 0.25);

  // ---------- Buttons ----------
  modeSeekBtn.onclick = () => {
    mode = 'seek';
    modeSeekBtn.classList.add('active');
    modeExploreBtn.classList.remove('active');
    startNewRound();
  };
  modeExploreBtn.onclick = () => {
    mode = 'explore';
    modeExploreBtn.classList.add('active');
    modeSeekBtn.classList.remove('active');
    clearHint();
    clearFeedback();
    renderPrompt();
  };
  toggleEnBtn.onclick = () => {
    showEn = !showEn;
    renderPrompt();
  };
  diffBtn.onclick = () => {
    diffIdx = (diffIdx + 1) % DIFFS.length;
    renderPrompt();
    if (mode === 'seek') speakCurrentTarget(80);
  };
  speakTargetBtn.onclick = () => {
    ensureAudio();
    if (mode === 'seek') speakCurrentTarget(0);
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

  // ---------- Profile Bar ----------
  function switchToActiveProfile() {
    discovered = loadDiscovered();
    updateBookBadge();
    renderProfileBar();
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

  // ---------- Scene Picker ----------
  function selectScene(nextScene) {
    if (!nextScene || nextScene.id === scene.id) return;
    scene = nextScene;
    activeCats.clear();
    setZoom(1);
    sceneImg.src = scene.image;
    sceneImg.alt = scene.titleEn;
    sceneSubtitle.textContent = `${scene.titleEn} • ${scene.items.length} Hebrew Nouns`;
    discovered = loadDiscovered();
    renderScenePicker();
    updateBookBadge();
    renderCategories();
    if (mode === 'seek') startNewRound();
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
    discovered = loadDiscovered();
    renderProfileBar();
    updateBookBadge();
    renderExploreDots();
    renderPrompt();
  });

  // ---------- Init ----------
  sceneImg.src = scene.image;
  sceneSubtitle.textContent = `${scene.titleEn} • ${scene.items.length} Hebrew Nouns`;
  renderProfileBar();
  renderScenePicker();
  updateBookBadge();
  renderCategories();
  startNewRound();
})();

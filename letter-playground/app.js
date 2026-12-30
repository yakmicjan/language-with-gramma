(function () {
  const { data, storage, audio, createGamesEngine } = window.LWG;

  // ==========================================================
  // App State
  // ==========================================================
  let settings = storage.loadSettings();
  let progress = storage.loadProgress();
  audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
  audio.setMusicVolume(settings.musicVolume);
  audio.setMusicEnabled(settings.musicEnabled);
  audio.setMuted(settings.muted);

  let currentScreen = 'title'; // 'title' | 'game'
  let activeGameId = 'bubble'; // 'bubble' | 'frog' | 'memory' | 'flashlight'
  let activePrizeTab = 'bubble';

  let currentTarget = null;
  let lastTargetId = null;
  let targetBag = []; // shuffle bag so every letter plays once before repeating
  let targetBagSig = '';
  let lastChoiceIds = new Set(); // cooldown so same distractors don't clump
  let currentChoices = [];
  let roundLocked = false;
  let wrongAttemptsThisRound = 0;
  let isPeeking = false;
  let activeBubbles = [];
  let bobRaf = null;
  let praiseTimer = null;
  let nextRoundTimer = null;
  let gateAnswer = 0;
  let activeRecordingKey = null;
  let recordedKeysCache = new Set();

  // Particle FX state
  const particles = [];
  let fxRaf = null;

  // ==========================================================
  // DOM References
  // ==========================================================
  const $ = (id) => document.getElementById(id);

  const dom = {
    fxCanvas: $('fxCanvas'),
    flowersLayer: $('flowersLayer'),
    titleScreen: $('titleScreen'),
    gameScreen: $('gameScreen'),
    titleBubblesLayer: $('titleBubblesLayer'),
    homeGamesGrid: $('homeGamesGrid'),
    titleStickerCount: $('titleStickerCount'),
    gamePrizeEmoji: $('gamePrizeEmoji'),
    gameStickerCount: $('gameStickerCount'),
    activeConfigPill: $('activeConfigPill'),
    titleMuteBtn: $('titleMuteBtn'),
    gameMuteBtn: $('gameMuteBtn'),
    titleMusicBtn: $('titleMusicBtn'),
    gameMusicBtn: $('gameMusicBtn'),
    titleStickersBtn: $('titleStickersBtn'),
    gameStickersBtn: $('gameStickersBtn'),
    titleSettingsBtn: $('titleSettingsBtn'),
    homeBtn: $('homeBtn'),

    starMeter: $('starMeter'),
    mascot: $('mascot'),
    replayPromptBtn: $('replayPromptBtn'),
    promptHeadline: $('promptHeadline'),
    promptSubline: $('promptSubline'),
    targetBadge: $('targetBadge'),
    targetGlyph: $('targetGlyph'),
    targetCue: $('targetCue'),
    peekBtn: $('peekBtn'),
    seekCounterChip: $('seekCounterChip'),
    memoryResetBtn: $('memoryResetBtn'),
    praiseToast: $('praiseToast'),

    bubbleStage: $('bubbleStage'),
    frogStage: $('frogStage'),
    memoryStage: $('memoryStage'),
    flashlightStage: $('flashlightStage'),
    gameFooterTip: $('gameFooterTip'),

    // Modals
    stickerRewardModal: $('stickerRewardModal'),
    rewardTitle: $('rewardTitle'),
    rewardSubtitle: $('rewardSubtitle'),
    rewardStickerIcon: $('rewardStickerIcon'),
    rewardStickerName: $('rewardStickerName'),
    rewardStickerDisplay: $('rewardStickerDisplay'),
    rewardContinueBtn: $('rewardContinueBtn'),

    stickerBookModal: $('stickerBookModal'),
    stickerBookSummary: $('stickerBookSummary'),
    prizeTabs: $('prizeTabs'),
    stickerGrid: $('stickerGrid'),
    closeStickerBookBtn: $('closeStickerBookBtn'),

    parentGateModal: $('parentGateModal'),
    gateQuestion: $('gateQuestion'),
    gateChoices: $('gateChoices'),
    gateFeedback: $('gateFeedback'),
    closeGateBtn: $('closeGateBtn'),

    settingsModal: $('settingsModal'),
    closeSettingsBtn: $('closeSettingsBtn'),
    settingsPoolSummary: $('settingsPoolSummary'),
    poolWarning: $('poolWarning'),
    presetButtons: $('presetButtons'),

    // Manage Games checkboxes
    enableGameBubble: $('enableGameBubble'),
    enableGameFrog: $('enableGameFrog'),
    enableGameMemory: $('enableGameMemory'),
    enableGameFlashlight: $('enableGameFlashlight'),

    englishPickerSection: $('englishPickerSection'),
    hebrewPickerSection: $('hebrewPickerSection'),
    toggleEnUpper: $('toggleEnUpper'),
    toggleEnLower: $('toggleEnLower'),
    toggleHeFinals: $('toggleHeFinals'),
    enSelectAllBtn: $('enSelectAllBtn'),
    enClearBtn: $('enClearBtn'),
    heSelectAllBtn: $('heSelectAllBtn'),
    heClearBtn: $('heClearBtn'),
    englishLetterGrid: $('englishLetterGrid'),
    hebrewLetterGrid: $('hebrewLetterGrid'),
    hebrewFinalsWrap: $('hebrewFinalsWrap'),
    hebrewFinalsGrid: $('hebrewFinalsGrid'),
    toggleVisualPrompt: $('toggleVisualPrompt'),
    togglePictureCue: $('togglePictureCue'),
    toggleColorCode: $('toggleColorCode'),
    toggleMusicEnabled: $('toggleMusicEnabled'),
    musicVolumeSlider: $('musicVolumeSlider'),
    toggleTtsCompliments: $('toggleTtsCompliments'),
    progressSummaryText: $('progressSummaryText'),
    resetProgressBtn: $('resetProgressBtn'),
    voiceStatusText: $('voiceStatusText'),
    hebrewVoiceNote: $('hebrewVoiceNote'),
    enVoiceSelect: $('enVoiceSelect'),
    heVoiceSelect: $('heVoiceSelect'),
    testEnVoiceBtn: $('testEnVoiceBtn'),
    testPraiseVoiceBtn: $('testPraiseVoiceBtn'),
    testHeVoiceBtn: $('testHeVoiceBtn'),
    clearAllRecordingsBtn: $('clearAllRecordingsBtn'),
    recordingStatusBanner: $('recordingStatusBanner'),
    recordingStatusText: $('recordingStatusText'),
    stopRecordingBtn: $('stopRecordingBtn'),
    recordingErrorBanner: $('recordingErrorBanner'),
    recordingList: $('recordingList'),
    applyAndPlayBtn: $('applyAndPlayBtn')
  };

  // ==========================================================
  // Helpers & Shared Pool / Shuffle-Bag Picker
  // ==========================================================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getActivePool() {
    const pool = [];
    const includeEn = settings.mode === 'en' || settings.mode === 'both';
    const includeHe = settings.mode === 'he' || settings.mode === 'both';

    if (includeEn) {
      const enSet = new Set(settings.enSelected);
      data.ENGLISH_LETTERS.forEach((l) => {
        const rawKey = l.baseId.replace('en-', '');
        if (!enSet.has(rawKey)) return;
        if (l.caseType === 'upper' && settings.enUpper) pool.push(l);
        if (l.caseType === 'lower' && settings.enLower) pool.push(l);
      });
    }

    if (includeHe) {
      const heSet = new Set(settings.heSelected);
      data.HEBREW_LETTERS.forEach((l) => {
        const rawKey = l.id.replace('he-', '');
        if (!heSet.has(rawKey)) return;
        if (l.caseType === 'regular') pool.push(l);
        if (l.caseType === 'final' && settings.heFinals) pool.push(l);
      });
    }

    return pool;
  }

  function getFallbackPool() {
    return data.ENGLISH_LETTERS.slice(0, 4);
  }

  function getModeLabel() {
    if (settings.mode === 'en') return 'English Only';
    if (settings.mode === 'he') return 'Hebrew Only';
    return 'English + Hebrew';
  }

  function getGoalForGame(gameId) {
    if (gameId === 'frog') return settings.snacksPerTreat;
    if (gameId === 'memory') return settings.boardsPerToy;
    if (gameId === 'flashlight') return settings.seeksPerGem;
    return settings.popsPerSticker;
  }

  function getTotalPrizesCounts() {
    let earned = 0;
    let total = 0;
    Object.keys(data.PRIZE_COLLECTIONS).forEach((gid) => {
      const col = data.PRIZE_COLLECTIONS[gid];
      const list = (progress.prizes && progress.prizes[gid]) || [];
      earned += list.length;
      total += col.items.length;
    });
    return { earned, total };
  }

  function getEnabledGameList() {
    return data.GAMES_CATALOG.filter((g) => settings.enabledGames[g.id] !== false);
  }

  function drawNextTarget(pool) {
    const sig = pool.map((l) => l.id).sort().join('|');
    if (sig !== targetBagSig) {
      targetBagSig = sig;
      targetBag = [];
    }
    if (targetBag.length === 0) {
      targetBag = shuffle(pool.slice());
      if (targetBag.length > 1 && targetBag[0].id === lastTargetId) {
        const swapIdx = 1 + Math.floor(Math.random() * (targetBag.length - 1));
        const tmp = targetBag[0];
        targetBag[0] = targetBag[swapIdx];
        targetBag[swapIdx] = tmp;
      }
    }
    const target = targetBag.shift();
    lastTargetId = target.id;
    return target;
  }

  function pickChoicesForCount(desiredCount) {
    let pool = getActivePool();
    if (pool.length === 0) pool = getFallbackPool();

    const targetCount = Math.min(desiredCount, pool.length);
    const target = drawNextTarget(pool);

    const avoidSameBase = !settings.showVisualPrompt && settings.promptType === 'sound';
    let rest = pool.filter((l) => l.id !== target.id);
    if (avoidSameBase) {
      rest = rest.filter((l) => l.baseId !== target.baseId);
    }

    const freshRest = rest.filter((l) => !lastChoiceIds.has(l.id));
    const staleRest = rest.filter((l) => lastChoiceIds.has(l.id));
    const candidatePool = freshRest.length >= targetCount - 1
      ? freshRest
      : [...shuffle(freshRest), ...shuffle(staleRest)];

    const useLookalike = Math.random() < 0.35;
    let orderedDistractors;
    if (useLookalike && target.lookalike) {
      const lookalikes = shuffle(candidatePool.filter((l) => l.lookalike === target.lookalike));
      const others = shuffle(candidatePool.filter((l) => l.lookalike !== target.lookalike));
      orderedDistractors = [...lookalikes.slice(0, 1), ...others, ...lookalikes.slice(1)];
    } else {
      orderedDistractors = shuffle(candidatePool);
    }

    const chosen = [target, ...orderedDistractors.slice(0, targetCount - 1)];
    lastChoiceIds = new Set(chosen.map((l) => l.id));
    return { target, choices: shuffle(chosen) };
  }

  function roundHasCaseTwin(target, choices) {
    return (choices || []).some((c) => c.id !== target.id && c.baseId === target.baseId);
  }

  // ==========================================================
  // Home Screen Game Cards & Summary Badges
  // ==========================================================
  function renderHomeGamesGrid() {
    const enabled = getEnabledGameList();
    dom.homeGamesGrid.innerHTML = '';

    enabled.forEach((g) => {
      const col = data.PRIZE_COLLECTIONS[g.id];
      const earnedCount = ((progress.prizes && progress.prizes[g.id]) || []).length;
      const totalCount = col.items.length;

      const card = document.createElement('div');
      card.className = `home-game-card ${g.themeClass}`;
      card.setAttribute('role', 'listitem');
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="gcard-icon">${g.icon}</div>
        <h2 class="gcard-title">${g.title}</h2>
        <p class="gcard-tagline">${g.tagline}</p>
        <div class="gcard-footer">
          <button type="button" class="gcard-prize-pill" title="See ${col.prizePlural}">
            <span>${g.prizeIcon}</span>
            <span>${earnedCount}/${totalCount} ${g.prizeLabel}</span>
          </button>
          <span class="gcard-play-chip">Play ▶</span>
        </div>
      `;

      const prizePill = card.querySelector('.gcard-prize-pill');
      prizePill.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openPrizeBox(g.id);
      });

      card.addEventListener('click', () => launchGame(g.id));
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          launchGame(g.id);
        }
      });

      dom.homeGamesGrid.appendChild(card);
    });
  }

  function updateSummaryBadges() {
    const pool = getActivePool();
    const count = pool.length;
    const enabledCount = getEnabledGameList().length;
    const totals = getTotalPrizesCounts();

    dom.activeConfigPill.textContent =
      `${getModeLabel()} • ${count} ${count === 1 ? 'Letter' : 'Letters'} • ${enabledCount} ${enabledCount === 1 ? 'Game' : 'Games'} Ready`;
    dom.titleStickerCount.textContent = `${totals.earned}/${totals.total}`;

    const activeCol = data.PRIZE_COLLECTIONS[activeGameId] || data.PRIZE_COLLECTIONS.bubble;
    const gameEarned = ((progress.prizes && progress.prizes[activeGameId]) || []).length;
    dom.gamePrizeEmoji.textContent = activeCol.badgeIcon;
    dom.gameStickerCount.textContent = `${gameEarned}/${activeCol.items.length}`;

    dom.settingsPoolSummary.textContent =
      `Active pool: ${count} ${count === 1 ? 'letter' : 'letters'} (${getModeLabel()}) • ${enabledCount} of 4 games on Home Screen`;
    dom.progressSummaryText.textContent =
      `${totals.earned} of ${totals.total} prizes collected across all 4 games`;

    if (count < 2) {
      dom.poolWarning.classList.remove('hidden');
    } else {
      dom.poolWarning.classList.add('hidden');
    }

    renderHomeGamesGrid();
  }

  function updateMuteButtons() {
    const icon = settings.muted ? '🔇' : '🔊';
    dom.titleMuteBtn.textContent = icon;
    dom.gameMuteBtn.textContent = icon;
    dom.titleMuteBtn.title = settings.muted ? 'Unmute Sound' : 'Mute Sound';
    dom.gameMuteBtn.title = settings.muted ? 'Unmute Sound' : 'Mute Sound';

    const musicOff = !settings.musicEnabled || settings.muted;
    [dom.titleMusicBtn, dom.gameMusicBtn].forEach((btn) => {
      btn.textContent = musicOff ? '🔇' : '🎵';
      btn.classList.toggle('music-off', musicOff);
      btn.title = musicOff ? 'Turn Music On' : 'Turn Music Off';
    });
    if (dom.toggleMusicEnabled) dom.toggleMusicEnabled.checked = settings.musicEnabled;
  }

  function toggleMute() {
    settings.muted = !settings.muted;
    audio.setMuted(settings.muted);
    storage.saveSettings(settings);
    updateMuteButtons();
    if (!settings.muted) audio.playClick();
  }

  function toggleMusic() {
    settings.musicEnabled = !settings.musicEnabled;
    if (settings.musicEnabled && settings.muted) {
      settings.muted = false;
      audio.setMuted(false);
    }
    audio.setMusicEnabled(settings.musicEnabled);
    storage.saveSettings(settings);
    updateMuteButtons();
    if (!settings.muted) audio.playClick();
  }

  // ==========================================================
  // Background Flowers & Title Screen Decorative Bubbles
  // ==========================================================
  function initBackdrop() {
    const flowerEmojis = ['🌼', '🌷', '🌸', '🌺', '🌻'];
    const positions = [
      { left: '4%', bottom: '28px' },
      { left: '12%', bottom: '46px' },
      { left: '22%', bottom: '18px' },
      { left: '34%', bottom: '36px' },
      { left: '63%', bottom: '34px' },
      { left: '74%', bottom: '16px' },
      { left: '84%', bottom: '48px' },
      { left: '93%', bottom: '26px' }
    ];
    dom.flowersLayer.innerHTML = '';
    positions.forEach((pos, idx) => {
      const span = document.createElement('span');
      span.className = 'garden-flower';
      span.textContent = flowerEmojis[idx % flowerEmojis.length];
      span.style.left = pos.left;
      span.style.bottom = pos.bottom;
      span.style.animationDelay = `${(idx * 0.45).toFixed(2)}s`;
      dom.flowersLayer.appendChild(span);
    });

    dom.titleBubblesLayer.innerHTML = '';
    for (let i = 0; i < 14; i++) {
      const b = document.createElement('div');
      b.className = 'deco-bubble';
      const size = 28 + Math.random() * 54;
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      b.style.left = `${(i / 14) * 96 + Math.random() * 4}%`;
      b.style.animationDuration = `${11 + Math.random() * 12}s`;
      b.style.animationDelay = `${-Math.random() * 18}s`;
      dom.titleBubblesLayer.appendChild(b);
    }
  }

  // ==========================================================
  // Particle & Confetti Canvas Engine
  // ==========================================================
  function resizeFxCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dom.fxCanvas.width = window.innerWidth * dpr;
    dom.fxCanvas.height = window.innerHeight * dpr;
    const ctx = dom.fxCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureFxLoop() {
    if (fxRaf) return;
    const ctx = dom.fxCanvas.getContext('2d');
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 1;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.shape === 'ring') {
          const r = p.size + (p.maxLife - p.life) * 3.8;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, 5 * alpha);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.shape === 'bubble') {
          ctx.fillStyle = p.color;
          ctx.strokeStyle = 'rgba(255,255,255,0.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (p.shape === 'star') {
          ctx.fillStyle = p.color;
          drawStar(ctx, 0, 0, 5, p.size, p.size * 0.45);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        fxRaf = requestAnimationFrame(tick);
      } else {
        fxRaf = null;
      }
    };
    fxRaf = requestAnimationFrame(tick);
  }

  function drawStar(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }

  function spawnBubbleBurst(x, y, lang) {
    const palette = lang === 'he'
      ? ['#5eead4', '#2dd4bf', '#fde047', '#38bdf8', '#ffffff']
      : ['#fda4af', '#fb7185', '#fde047', '#a78bfa', '#ffffff'];

    particles.push({
      x, y, vx: 0, vy: 0, drag: 1, gravity: 0, rot: 0, vrot: 0,
      size: 36, color: 'rgba(255,255,255,0.9)', shape: 'ring', life: 18, maxLife: 18
    });

    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
      const speed = 3 + Math.random() * 5.5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        drag: 0.96,
        gravity: 0.12,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 0.15,
        size: 6 + Math.random() * 7,
        color: palette[i % palette.length],
        shape: 'bubble',
        life: 30 + Math.random() * 14,
        maxLife: 44
      });
    }

    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 7;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        drag: 0.97,
        gravity: 0.16,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 0.22,
        size: 8 + Math.random() * 6,
        color: ['#fde047', '#fb7185', '#38bdf8', '#4ade80', '#c084fc'][i % 5],
        shape: 'star',
        life: 38 + Math.random() * 18,
        maxLife: 56
      });
    }

    ensureFxLoop();
  }

  function spawnConfettiShower() {
    const colors = ['#fb7185', '#facc15', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
    const w = window.innerWidth;
    for (let i = 0; i < 95; i++) {
      particles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 5,
        drag: 0.992,
        gravity: 0.08,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.22,
        size: 9 + Math.random() * 8,
        color: colors[i % colors.length],
        shape: i % 4 === 0 ? 'star' : 'confetti',
        life: 95 + Math.random() * 55,
        maxLife: 150
      });
    }
    ensureFxLoop();
  }

  // ==========================================================
  // HUD Prize Meter, Mascot, Praise Toast & Banner Helpers
  // ==========================================================
  function renderStarMeter(animateIndex) {
    dom.starMeter.innerHTML = '';
    const goal = getGoalForGame(activeGameId);
    const cur = Math.min((progress.meters && progress.meters[activeGameId]) || 0, goal);
    const pipIcon = (data.PRIZE_COLLECTIONS[activeGameId] || data.PRIZE_COLLECTIONS.bubble).badgeIcon;

    for (let i = 0; i < goal; i++) {
      const pip = document.createElement('span');
      pip.className = 'star-pip';
      if (i < cur) pip.classList.add('filled');
      if (i === animateIndex) pip.classList.add('just-filled');
      pip.textContent = pipIcon;
      dom.starMeter.appendChild(pip);
    }
  }

  function setMascotState(state) {
    dom.mascot.classList.remove('state-idle', 'state-happy', 'state-oops');
    void dom.mascot.offsetWidth;
    dom.mascot.classList.add(`state-${state}`);
    if (state !== 'idle') {
      setTimeout(() => {
        if (dom.mascot.classList.contains(`state-${state}`)) {
          dom.mascot.classList.remove(`state-${state}`);
          dom.mascot.classList.add('state-idle');
        }
      }, 1150);
    }
  }

  function showPraiseToast(text) {
    clearTimeout(praiseTimer);
    dom.praiseToast.textContent = text;
    dom.praiseToast.classList.remove('hidden');
    praiseTimer = setTimeout(() => {
      dom.praiseToast.classList.add('hidden');
    }, 1250);
  }

  function renderStandardPrompt(target, choices, verbPrefix, defaultSubline, showSeekChip) {
    currentTarget = target;
    currentChoices = choices || [target];

    dom.replayPromptBtn.classList.remove('hidden');
    dom.memoryResetBtn.classList.add('hidden');
    dom.seekCounterChip.classList.toggle('hidden', !showSeekChip);

    const showLetter = settings.showVisualPrompt || isPeeking;
    const hasTwin = roundHasCaseTwin(target, currentChoices);
    const actionWord = verbPrefix || 'Find';

    if (target.lang === 'he') {
      dom.targetBadge.classList.remove('lang-en');
      dom.targetBadge.classList.add('lang-he');
      dom.targetGlyph.setAttribute('dir', 'rtl');
    } else {
      dom.targetBadge.classList.remove('lang-he');
      dom.targetBadge.classList.add('lang-en');
      dom.targetGlyph.setAttribute('dir', 'ltr');
    }

    if (settings.promptType === 'sound') {
      dom.promptHeadline.textContent = showLetter ? `${actionWord} "${target.shortName}"!` : 'Listen & Find!';
      dom.promptSubline.textContent = `Starts "${target.cue}"`;
    } else {
      if (target.lang === 'he') {
        dom.promptHeadline.textContent = showLetter ? `${actionWord} ${target.name}!` : 'Listen & Find!';
        dom.promptSubline.textContent = defaultSubline || (target.caseType === 'final'
          ? `Final letter (Sofit) • ${target.cue}`
          : `Alephbet • ${target.cue}`);
      } else {
        const displayName = (hasTwin || (settings.enUpper && settings.enLower))
          ? target.name
          : target.shortName;
        dom.promptHeadline.textContent = showLetter ? `${actionWord} ${displayName}!` : 'Listen & Find!';
        dom.promptSubline.textContent = defaultSubline || `Alphabet • ${target.cue}`;
      }
    }

    if (showLetter) {
      dom.targetGlyph.textContent = target.char;
      dom.targetBadge.classList.remove('hidden');
      dom.targetCue.textContent = settings.showPictureCue ? target.icon : '';
      dom.targetCue.classList.toggle('hidden', !settings.showPictureCue);
      dom.peekBtn.classList.add('hidden');
    } else {
      dom.targetGlyph.textContent = '?';
      dom.targetBadge.classList.remove('hidden');
      dom.targetCue.classList.add('hidden');
      dom.peekBtn.classList.remove('hidden');
    }
  }

  function renderCustomBanner(opts) {
    dom.promptHeadline.textContent = opts.headline || '';
    dom.promptSubline.textContent = opts.subline || '';
    dom.replayPromptBtn.classList.toggle('hidden', !opts.showHear);
    dom.targetBadge.classList.toggle('hidden', !opts.showBadge);
    dom.peekBtn.classList.add('hidden');
    dom.seekCounterChip.classList.add('hidden');
    dom.memoryResetBtn.classList.toggle('hidden', !opts.showMemoryReset);
  }

  function speakTarget(target, choices) {
    if (!target) return;
    const includeCaseLabel =
      target.lang === 'en' &&
      (roundHasCaseTwin(target, choices) || (settings.enUpper && settings.enLower));
    audio.speakLetterPrompt(target, {
      prefix: true,
      promptType: settings.promptType,
      voiceLangPref: settings.voiceLangPref,
      includeCaseLabel
    });
  }

  // ==========================================================
  // Per-Game Prize Recording & Celebration Modal
  // ==========================================================
  function recordGameWin(gameId) {
    progress.totalPops += 1;
    progress.stats[gameId] = (progress.stats[gameId] || 0) + 1;
    const justFilledIdx = progress.meters[gameId] || 0;
    progress.meters[gameId] = justFilledIdx + 1;

    const goal = getGoalForGame(gameId);
    const earnedPrize = progress.meters[gameId] >= goal;
    storage.saveProgress(progress);
    renderStarMeter(justFilledIdx);
    updateSummaryBadges();

    if (earnedPrize) {
      setTimeout(() => awardGamePrizeAndCelebrate(gameId), 550);
      return true;
    }
    return false;
  }

  function awardGamePrizeAndCelebrate(gameId) {
    progress.meters[gameId] = 0;
    progress.roundsCompleted += 1;

    const col = data.PRIZE_COLLECTIONS[gameId] || data.PRIZE_COLLECTIONS.bubble;
    const unlockedList = progress.prizes[gameId] || [];
    const locked = col.items.filter((item) => !unlockedList.includes(item.id));
    const chosen = locked.length > 0
      ? locked[Math.floor(Math.random() * locked.length)]
      : col.items[Math.floor(Math.random() * col.items.length)];

    if (!unlockedList.includes(chosen.id)) {
      unlockedList.push(chosen.id);
      progress.prizes[gameId] = unlockedList;
    }

    storage.saveProgress(progress);
    updateSummaryBadges();

    dom.rewardTitle.textContent = `You Earned a ${col.prizeSingular}!`;
    dom.rewardSubtitle.textContent = `Saved to your ${col.prizePlural} collection!`;
    dom.rewardStickerIcon.textContent = chosen.icon;
    dom.rewardStickerName.textContent = chosen.name;
    dom.rewardStickerDisplay.style.background = chosen.bg;
    dom.stickerRewardModal.classList.remove('hidden');

    audio.playStickerFanfare();
    spawnConfettiShower();
  }

  function closeRewardModal() {
    audio.playClick();
    dom.stickerRewardModal.classList.add('hidden');
    renderStarMeter(-1);
    if (currentScreen === 'game') {
      advanceActiveGameRound();
    }
  }

  // ==========================================================
  // Instantiate Additional Mini-Games Engine (Frog, Memory, Flashlight)
  // ==========================================================
  const miniGames = createGamesEngine({
    getSettings: () => settings,
    getActivePool,
    getFallbackPool,
    drawNextTarget,
    pickChoicesForCount,
    speakTarget,
    renderStandardPrompt,
    renderCustomBanner,
    setMascotState,
    showPraiseToast,
    spawnBurst: spawnBubbleBurst,
    spawnConfetti: spawnConfettiShower,
    recordGameWin,
    shuffle
  });

  // ==========================================================
  // Screen & Multi-Game Switcher
  // ==========================================================
  function stopAllGames() {
    stopBobbing();
    clearTimeout(nextRoundTimer);
    miniGames.frog.stop();
    miniGames.memory.stop();
    miniGames.flashlight.stop();
    audio.stopSpeaking();
  }

  function showScreen(name) {
    currentScreen = name;
    dom.titleScreen.classList.toggle('active', name === 'title');
    dom.gameScreen.classList.toggle('active', name === 'game');
    if (name !== 'game') {
      stopAllGames();
      audio.setMusicTrack('home');
    }
  }

  function launchGame(gameId) {
    stopAllGames();
    activeGameId = gameId;
    isPeeking = false;

    audio.setMusicTrack(gameId);
    if (settings.musicEnabled && !settings.muted) audio.startMusic();
    audio.playClick();

    // Toggle active stage container
    dom.bubbleStage.classList.toggle('hidden', gameId !== 'bubble');
    dom.frogStage.classList.toggle('hidden', gameId !== 'frog');
    dom.memoryStage.classList.toggle('hidden', gameId !== 'memory');
    dom.flashlightStage.classList.toggle('hidden', gameId !== 'flashlight');

    // Update footer tip for the active game
    if (gameId === 'memory') {
      dom.gameFooterTip.innerHTML = '<span>Tip: Click any two cards to flip them and listen closely!</span>';
    } else if (gameId === 'flashlight') {
      dom.gameFooterTip.innerHTML = '<span>Tip: Move your mouse to aim the flashlight • Press <kbd>Space</kbd> to hear again!</span>';
    } else {
      dom.gameFooterTip.innerHTML = '<span>Tip: Press <kbd>Space</kbd> to hear the letter again!</span>';
    }

    updateSummaryBadges();
    renderStarMeter(-1);
    showScreen('game');

    if (gameId === 'bubble') startNextBubbleRound();
    else if (gameId === 'frog') miniGames.frog.start();
    else if (gameId === 'memory') miniGames.memory.start();
    else if (gameId === 'flashlight') miniGames.flashlight.start();
  }

  function advanceActiveGameRound() {
    isPeeking = false;
    if (activeGameId === 'bubble') startNextBubbleRound();
    else if (activeGameId === 'frog') miniGames.frog.nextRound();
    else if (activeGameId === 'memory') miniGames.memory.nextRound();
    else if (activeGameId === 'flashlight') miniGames.flashlight.nextRound();
  }

  function replayActiveGamePrompt() {
    if (activeGameId === 'bubble') speakTarget(currentTarget, currentChoices);
    else if (activeGameId === 'frog') miniGames.frog.replay();
    else if (activeGameId === 'flashlight') miniGames.flashlight.replay();
  }

  // ==========================================================
  // GAME 1: Bubble Pop Core Loop
  // ==========================================================
  function computeBubbleSlots(count) {
    const layouts = {
      1: [{ x: 50, y: 48 }],
      2: [{ x: 33, y: 46 }, { x: 67, y: 50 }],
      3: [{ x: 24, y: 50 }, { x: 50, y: 40 }, { x: 76, y: 52 }],
      4: [{ x: 20, y: 40 }, { x: 40, y: 57 }, { x: 60, y: 39 }, { x: 80, y: 56 }],
      5: [{ x: 18, y: 42 }, { x: 36, y: 61 }, { x: 50, y: 33 }, { x: 64, y: 61 }, { x: 82, y: 42 }],
      6: [{ x: 19, y: 33 }, { x: 50, y: 30 }, { x: 81, y: 34 }, { x: 25, y: 67 }, { x: 50, y: 68 }, { x: 75, y: 66 }]
    };
    return shuffle(layouts[count] || layouts[4]);
  }

  function getBubblePixelSize(count) {
    const stageW = dom.bubbleStage.clientWidth || window.innerWidth - 64;
    const stageH = dom.bubbleStage.clientHeight || window.innerHeight - 240;
    const base = Math.min(stageW / (count <= 3 ? 4.2 : 5.4), stageH / (count <= 3 ? 2.0 : 2.35));
    const maxMap = { 1: 210, 2: 205, 3: 190, 4: 176, 5: 162, 6: 152 };
    return Math.round(Math.max(106, Math.min(maxMap[count] || 170, base)));
  }

  function startNextBubbleRound() {
    clearTimeout(nextRoundTimer);
    stopBobbing();
    roundLocked = false;
    wrongAttemptsThisRound = 0;
    isPeeking = false;

    const { target, choices } = pickChoicesForCount(settings.bubbleCount);
    currentTarget = target;
    currentChoices = choices;

    renderStandardPrompt(target, choices, 'Pop', 'Click the matching bubble!');

    dom.bubbleStage.innerHTML = '';
    activeBubbles = [];

    const slots = computeBubbleSlots(choices.length);
    const sizePx = getBubblePixelSize(choices.length);
    const showLangTag = settings.mode === 'both' && settings.colorCodeLang;

    choices.forEach((letter, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'letter-bubble-wrap';
      wrap.style.left = `${slots[idx].x}%`;
      wrap.style.top = `${slots[idx].y}%`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `letter-bubble lang-${letter.lang}`;
      btn.style.setProperty('--size', `${sizePx}px`);
      btn.style.animationDelay = `${idx * 0.06}s`;
      btn.dataset.letterId = letter.id;
      btn.setAttribute('aria-label', `${letter.name} bubble`);

      if (settings.colorCodeLang && settings.mode === 'both') {
        btn.classList.add(letter.lang === 'he' ? 'coded-he' : 'coded-en');
      } else {
        btn.classList.add(`candy-${idx % 6}`);
      }

      const core = document.createElement('div');
      core.className = 'bubble-core';

      const charSpan = document.createElement('span');
      charSpan.className = 'bubble-char';
      charSpan.textContent = letter.char;
      if (letter.lang === 'he') charSpan.setAttribute('dir', 'rtl');
      core.appendChild(charSpan);

      btn.appendChild(core);

      if (showLangTag) {
        const tag = document.createElement('span');
        tag.className = `bubble-lang-tag ${letter.lang}`;
        tag.textContent = letter.lang === 'he' ? 'אבג' : 'ABC';
        btn.appendChild(tag);
      }

      btn.addEventListener('click', () => handleBubbleClick(letter, btn));

      wrap.appendChild(btn);
      dom.bubbleStage.appendChild(wrap);

      activeBubbles.push({
        wrap,
        el: btn,
        letter,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 0.55,
        ampX: 5 + Math.random() * 5,
        ampY: 9 + Math.random() * 7
      });
    });

    startBobbing();

    setTimeout(() => {
      if (currentScreen === 'game' && activeGameId === 'bubble' && currentTarget && currentTarget.id === target.id && !roundLocked) {
        speakTarget(currentTarget, currentChoices);
      }
    }, 240);
  }

  function startBobbing() {
    stopBobbing();
    const startTime = performance.now();
    const step = (now) => {
      const t = (now - startTime) / 1000;
      activeBubbles.forEach((b) => {
        const dx = Math.sin(t * b.speed * 0.8 + b.phase) * b.ampX;
        const dy = Math.sin(t * b.speed + b.phase * 1.3) * b.ampY;
        b.wrap.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px))`;
      });
      bobRaf = requestAnimationFrame(step);
    };
    bobRaf = requestAnimationFrame(step);
  }

  function stopBobbing() {
    if (bobRaf) {
      cancelAnimationFrame(bobRaf);
      bobRaf = null;
    }
  }

  function handleBubbleClick(letter, btnEl) {
    if (roundLocked || !currentTarget) return;

    if (letter.id === currentTarget.id) {
      roundLocked = true;
      const rect = btnEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      btnEl.classList.remove('hint-glow');
      btnEl.classList.add('popping');
      audio.playCorrect();
      spawnBubbleBurst(cx, cy, letter.lang);
      setMascotState('happy');

      const praise = data.PRAISE_PHRASES[Math.floor(Math.random() * data.PRAISE_PHRASES.length)];
      showPraiseToast(praise);

      const wonPrize = recordGameWin('bubble');
      if (!wonPrize) {
        setTimeout(() => audio.speakPraise(praise, settings.ttsCompliments), 240);
        nextRoundTimer = setTimeout(() => {
          if (currentScreen === 'game' && activeGameId === 'bubble') startNextBubbleRound();
        }, 1250);
      }
    } else {
      wrongAttemptsThisRound += 1;
      audio.playWrong();
      setMascotState('oops');
      btnEl.classList.remove('wrong-wobble');
      void btnEl.offsetWidth;
      btnEl.classList.add('wrong-wobble');
      setTimeout(() => btnEl.classList.add('dimmed'), 260);
      showPraiseToast('Try again! You got this!');

      if (wrongAttemptsThisRound >= 2) {
        const targetBubble = activeBubbles.find((b) => b.letter.id === currentTarget.id);
        if (targetBubble) targetBubble.el.classList.add('hint-glow');
      }
    }
  }

  // ==========================================================
  // Unified Prize Box Modal (4 Collections!)
  // ==========================================================
  function openPrizeBox(initialCol) {
    audio.playClick();
    if (initialCol && data.PRIZE_COLLECTIONS[initialCol]) {
      activePrizeTab = initialCol;
    }
    renderPrizeBox();
    dom.stickerBookModal.classList.remove('hidden');
  }

  function renderPrizeBox() {
    Object.keys(data.PRIZE_COLLECTIONS).forEach((gid) => {
      const col = data.PRIZE_COLLECTIONS[gid];
      const list = (progress.prizes && progress.prizes[gid]) || [];
      const chip = $(`ptabCount-${gid}`);
      if (chip) chip.textContent = `${list.length}/${col.items.length}`;
    });

    document.querySelectorAll('.prize-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pcol === activePrizeTab);
    });

    const col = data.PRIZE_COLLECTIONS[activePrizeTab] || data.PRIZE_COLLECTIONS.bubble;
    const unlockedSet = new Set((progress.prizes && progress.prizes[activePrizeTab]) || []);
    const gameWins = (progress.stats && progress.stats[activePrizeTab]) || 0;

    dom.stickerBookSummary.textContent =
      `${col.gameTitle}: ${unlockedSet.size} of ${col.items.length} ${col.prizePlural} collected • ${gameWins} wins!`;

    dom.stickerGrid.innerHTML = '';
    col.items.forEach((st) => {
      const isUnlocked = unlockedSet.has(st.id);
      const tile = document.createElement('div');
      tile.className = `sticker-tile ${isUnlocked ? 'unlocked' : 'locked'}`;
      if (isUnlocked) tile.style.background = st.bg;
      tile.innerHTML = `
        <span class="st-icon">${st.icon}</span>
        <span class="st-name">${isUnlocked ? st.name : '???'}</span>
      `;
      dom.stickerGrid.appendChild(tile);
    });
  }

  // ==========================================================
  // Friendly Parent Gate & Home-Screen Game Manager
  // ==========================================================
  function openParentGate() {
    audio.playClick();
    const a = 2 + Math.floor(Math.random() * 5);
    const b = 2 + Math.floor(Math.random() * 5);
    gateAnswer = a + b;
    dom.gateQuestion.textContent = `${a} + ${b} = ?`;
    dom.gateFeedback.textContent = '';

    const options = new Set([gateAnswer]);
    while (options.size < 4) {
      const delta = (Math.floor(Math.random() * 5) - 2) || 3;
      const cand = Math.max(1, gateAnswer + delta);
      options.add(cand);
    }

    dom.gateChoices.innerHTML = '';
    shuffle([...options]).forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gate-choice-btn';
      btn.textContent = String(val);
      btn.addEventListener('click', () => {
        if (val === gateAnswer) {
          audio.playClick();
          dom.parentGateModal.classList.add('hidden');
          openSettingsModal();
        } else {
          audio.playWrong();
          dom.gateFeedback.textContent = 'Oops, try another number!';
        }
      });
      dom.gateChoices.appendChild(btn);
    });

    dom.parentGateModal.classList.remove('hidden');
  }

  function openSettingsModal() {
    syncSettingsUI();
    refreshVoiceStatus();
    refreshRecordingList();
    dom.settingsModal.classList.remove('hidden');
  }

  function closeSettingsModal() {
    if (audio.isRecording()) {
      audio.cancelRecording();
      activeRecordingKey = null;
      dom.recordingStatusBanner.classList.add('hidden');
    }
    dom.settingsModal.classList.add('hidden');
    updateSummaryBadges();
  }

  function persistSettings() {
    settings = storage.sanitizeSettings(settings);
    settings.updatedAt = new Date().toISOString();
    storage.saveSettings(settings);
    updateSummaryBadges();
  }

  function syncSettingsUI() {
    // Manage Games switches & per-game cards
    const mapEnable = {
      bubble: dom.enableGameBubble,
      frog: dom.enableGameFrog,
      memory: dom.enableGameMemory,
      flashlight: dom.enableGameFlashlight
    };
    Object.keys(mapEnable).forEach((gid) => {
      const on = settings.enabledGames[gid] !== false;
      mapEnable[gid].checked = on;
      const cardEl = $(`mcard-${gid}`);
      if (cardEl) cardEl.classList.toggle('is-disabled', !on);
    });

    // Per-game segmented controls
    document.querySelectorAll('#bubbleCountSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === settings.bubbleCount);
    });
    document.querySelectorAll('#popsPerStickerSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.pops) === settings.popsPerSticker);
    });

    document.querySelectorAll('#frogBugCountSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.fcount) === settings.frogBugCount);
    });
    document.querySelectorAll('#snacksPerTreatSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.snacks) === settings.snacksPerTreat);
    });

    document.querySelectorAll('#memoryPairsSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.mpairs) === settings.memoryPairs);
    });
    document.querySelectorAll('#memoryModeSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mmode === settings.memoryMatchMode);
    });
    document.querySelectorAll('#boardsPerToySegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.boards) === settings.boardsPerToy);
    });

    document.querySelectorAll('#flashlightTargetsSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.ftargets) === settings.flashlightTargets);
    });
    document.querySelectorAll('#flashlightRadiusSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.frad === settings.flashlightRadius);
    });
    document.querySelectorAll('#seeksPerGemSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.seeks) === settings.seeksPerGem);
    });

    // Letters & Languages
    document.querySelectorAll('#modeSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === settings.mode);
    });
    dom.englishPickerSection.classList.toggle('disabled-section', settings.mode === 'he');
    dom.hebrewPickerSection.classList.toggle('disabled-section', settings.mode === 'en');

    dom.toggleEnUpper.checked = settings.enUpper;
    dom.toggleEnLower.checked = settings.enLower;
    dom.toggleHeFinals.checked = settings.heFinals;
    dom.hebrewFinalsWrap.classList.toggle('hidden', !settings.heFinals);

    // General & Voice options
    document.querySelectorAll('#promptTypeSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ptype === settings.promptType);
    });
    document.querySelectorAll('#voicePrefSegment .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.vpref === settings.voiceLangPref);
    });

    dom.toggleVisualPrompt.checked = settings.showVisualPrompt;
    dom.togglePictureCue.checked = settings.showPictureCue;
    dom.toggleColorCode.checked = settings.colorCodeLang;
    dom.toggleMusicEnabled.checked = settings.musicEnabled;
    dom.musicVolumeSlider.value = String(Math.round(settings.musicVolume * 100));
    dom.toggleTtsCompliments.checked = settings.ttsCompliments;

    renderLetterPickers();
    updateSummaryBadges();
  }

  function renderPresets() {
    dom.presetButtons.innerHTML = '';
    data.PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.innerHTML = `<strong>${p.label}</strong><span>${p.desc}</span>`;
      btn.addEventListener('click', () => {
        audio.playClick();
        settings.mode = p.mode;
        settings.enUpper = p.enUpper;
        settings.enLower = p.enLower;
        settings.heFinals = p.heFinals;
        settings.enSelected = [...p.enSelected];
        settings.heSelected = [...p.heSelected];
        persistSettings();
        syncSettingsUI();
        refreshRecordingList();
      });
      dom.presetButtons.appendChild(btn);
    });
  }

  function renderLetterPickers() {
    const enSet = new Set(settings.enSelected);
    dom.englishLetterGrid.innerHTML = '';
    data.ENGLISH_UPPER.forEach((item) => {
      const selected = enSet.has(item.key);
      const displayChar = settings.enUpper && settings.enLower
        ? `${item.key}${item.pair}`
        : (settings.enLower ? item.pair : item.key);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `letter-tile-btn ${selected ? 'selected' : ''}`;
      btn.innerHTML = `<span class="lt-char">${displayChar}</span><span class="lt-sub">${item.cue.split(' ')[0]}</span>`;
      btn.addEventListener('click', () => {
        audio.playClick();
        if (enSet.has(item.key)) {
          settings.enSelected = settings.enSelected.filter((k) => k !== item.key);
        } else {
          settings.enSelected.push(item.key);
        }
        persistSettings();
        renderLetterPickers();
      });
      dom.englishLetterGrid.appendChild(btn);
    });

    const heSet = new Set(settings.heSelected);
    dom.hebrewLetterGrid.innerHTML = '';
    data.HEBREW_LETTERS.filter((l) => l.caseType === 'regular').forEach((l) => {
      const rawKey = l.id.replace('he-', '');
      const selected = heSet.has(rawKey);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `letter-tile-btn ${selected ? 'selected' : ''}`;
      btn.innerHTML = `<span class="lt-char">${l.char}</span><span class="lt-sub">${l.shortName}</span>`;
      btn.addEventListener('click', () => {
        audio.playClick();
        if (heSet.has(rawKey)) {
          settings.heSelected = settings.heSelected.filter((k) => k !== rawKey);
        } else {
          settings.heSelected.push(rawKey);
        }
        persistSettings();
        renderLetterPickers();
      });
      dom.hebrewLetterGrid.appendChild(btn);
    });

    dom.hebrewFinalsGrid.innerHTML = '';
    data.HEBREW_LETTERS.filter((l) => l.caseType === 'final').forEach((l) => {
      const rawKey = l.id.replace('he-', '');
      const selected = heSet.has(rawKey);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `letter-tile-btn ${selected ? 'selected' : ''}`;
      btn.innerHTML = `<span class="lt-char">${l.char}</span><span class="lt-sub">${l.shortName}</span>`;
      btn.addEventListener('click', () => {
        audio.playClick();
        if (heSet.has(rawKey)) {
          settings.heSelected = settings.heSelected.filter((k) => k !== rawKey);
        } else {
          settings.heSelected.push(rawKey);
        }
        persistSettings();
        renderLetterPickers();
      });
      dom.hebrewFinalsGrid.appendChild(btn);
    });
  }

  // ==========================================================
  // Voice Status & Custom Recording Studio
  // ==========================================================
  function refreshVoiceStatus() {
    const status = audio.getVoiceStatus();
    if (!status.supported) {
      dom.voiceStatusText.textContent = 'Speech synthesis is not available in this browser — use custom voice recordings or MP3 uploads below!';
      dom.hebrewVoiceNote.classList.remove('hidden');
      return;
    }
    const enTag = status.enNatural ? '✨ Natural' : 'classic offline';
    const heTag = status.heNatural ? '✨ Natural' : 'classic offline';
    const enPart = status.hasEnglish ? `English: ${status.enVoiceName} (${enTag})` : 'English: none found';
    const hePart = status.hasHebrew ? `Hebrew: ${status.heVoiceName} (${heTag})` : 'Hebrew: not found';
    dom.voiceStatusText.textContent = `${enPart} • ${hePart}`;
    dom.hebrewVoiceNote.classList.toggle('hidden', status.hasHebrew && status.enNatural);

    dom.enVoiceSelect.innerHTML = '<option value="">Auto (best Natural voice)</option>';
    status.enVoices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${audio.isNaturalVoice(v) ? '✨ ' : ''}${v.name} (${v.lang})`;
      if (v.name === settings.enVoiceName) opt.selected = true;
      dom.enVoiceSelect.appendChild(opt);
    });

    dom.heVoiceSelect.innerHTML = '<option value="">Auto (best Natural voice)</option>';
    if (status.heVoices.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'No Hebrew voice in this browser';
      dom.heVoiceSelect.appendChild(opt);
    } else {
      status.heVoices.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.name;
        opt.textContent = `${audio.isNaturalVoice(v) ? '✨ ' : ''}${v.name} (${v.lang})`;
        if (v.name === settings.heVoiceName) opt.selected = true;
        dom.heVoiceSelect.appendChild(opt);
      });
    }
  }

  async function refreshRecordingList() {
    const keys = await storage.listVoiceClipKeys();
    recordedKeysCache = new Set(keys);

    const pool = getActivePool();
    const items = [
      { key: '__praise__0', badge: '🎉', lang: '', title: 'Praise: "Yay! You did it!"', sub: 'Plays randomly on correct win' },
      { key: '__praise__1', badge: '🌟', lang: '', title: 'Praise: "Kol HaKavod!"', sub: 'Plays randomly on correct win' },
      { key: '__praise__2', badge: '💖', lang: '', title: 'Praise: "Awesome job!"', sub: 'Plays randomly on correct win' },
      { key: '__praise__3', badge: '🥳', lang: '', title: 'Praise: "Way to go!"', sub: 'Plays randomly on correct win' },
      { key: '__praise__4', badge: '✨', lang: '', title: 'Praise: "Super!"', sub: 'Plays randomly on correct win' }
    ];

    pool.forEach((l) => {
      items.push({
        key: l.id,
        badge: l.char,
        lang: l.lang,
        title: l.name,
        sub: l.lang === 'he' ? 'Hebrew prompt' : 'English prompt'
      });
    });

    dom.recordingList.innerHTML = '';
    items.forEach((item) => {
      const hasClip = recordedKeysCache.has(item.key);
      const isRecThis = activeRecordingKey === item.key;

      const row = document.createElement('div');
      row.className = `rec-item ${hasClip ? 'has-clip' : ''}`;
      row.innerHTML = `
        <div class="rec-item-info">
          <div class="rec-item-badge ${item.lang}">${item.badge}</div>
          <div style="min-width:0">
            <div class="rec-item-title">${item.title}</div>
            <div class="rec-item-sub">${hasClip ? '✓ Saved custom audio' : item.sub}</div>
          </div>
        </div>
        <div class="rec-item-actions"></div>
      `;

      const actions = row.querySelector('.rec-item-actions');

      if (hasClip) {
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'mini-btn';
        playBtn.textContent = '▶';
        playBtn.title = 'Play clip';
        playBtn.addEventListener('click', async () => {
          const blob = await storage.getVoiceClip(item.key);
          if (blob) await audio.playBlob(blob);
        });
        actions.appendChild(playBtn);
      }

      const uploadBtn = document.createElement('button');
      uploadBtn.type = 'button';
      uploadBtn.className = 'mini-btn upload-btn';
      uploadBtn.textContent = '↑ MP3';
      uploadBtn.title = 'Upload MP3, WAV, or M4A audio clip';
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'audio/*';
      fileInput.className = 'hidden';
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        try {
          await storage.saveVoiceClip(item.key, file);
          audio.playClick();
          refreshRecordingList();
        } catch (e) {
          dom.recordingErrorBanner.textContent = 'Could not save that audio file. Please try an MP3 or WAV file.';
          dom.recordingErrorBanner.classList.remove('hidden');
        }
      });
      uploadBtn.addEventListener('click', () => fileInput.click());
      actions.appendChild(uploadBtn);
      actions.appendChild(fileInput);

      const recBtn = document.createElement('button');
      recBtn.type = 'button';
      recBtn.className = `mini-btn rec-btn ${isRecThis ? 'is-recording' : ''}`;
      recBtn.textContent = isRecThis ? 'Stop' : '● Rec';
      recBtn.title = 'Record using microphone';
      recBtn.addEventListener('click', () => handleRecordButton(item));
      actions.appendChild(recBtn);

      if (hasClip) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'mini-btn danger-btn';
        delBtn.textContent = '✕';
        delBtn.title = 'Delete clip';
        delBtn.addEventListener('click', async () => {
          await storage.deleteVoiceClip(item.key);
          refreshRecordingList();
        });
        actions.appendChild(delBtn);
      }

      dom.recordingList.appendChild(row);
    });
  }

  async function handleRecordButton(item) {
    dom.recordingErrorBanner.classList.add('hidden');
    if (audio.isRecording()) {
      const targetKey = activeRecordingKey;
      try {
        const blob = await audio.stopRecording();
        if (targetKey) {
          await storage.saveVoiceClip(targetKey, blob);
        }
      } catch (e) {
        dom.recordingErrorBanner.textContent = 'Could not save that recording. Please try again.';
        dom.recordingErrorBanner.classList.remove('hidden');
      }
      activeRecordingKey = null;
      dom.recordingStatusBanner.classList.add('hidden');
      refreshRecordingList();
      return;
    }

    try {
      activeRecordingKey = item.key;
      await audio.startRecording();
      dom.recordingStatusText.textContent = `Recording "${item.title}"… click Stop when done.`;
      dom.recordingStatusBanner.classList.remove('hidden');
      refreshRecordingList();
    } catch (err) {
      activeRecordingKey = null;
      dom.recordingStatusBanner.classList.add('hidden');
      dom.recordingErrorBanner.textContent =
        'Microphone access was blocked or unavailable. Allow microphone permission in your browser to record custom voices!';
      dom.recordingErrorBanner.classList.remove('hidden');
    }
  }

  // ==========================================================
  // Event Wiring
  // ==========================================================
  function bindSegGroup(selector, dataAttr, onPick) {
    document.querySelectorAll(`${selector} .seg-btn`).forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        onPick(btn.dataset[dataAttr]);
        persistSettings();
        syncSettingsUI();
      });
    });
  }

  function bindEvents() {
    window.addEventListener('resize', () => {
      resizeFxCanvas();
      if (currentScreen === 'game' && activeGameId === 'bubble' && activeBubbles.length) {
        const sizePx = getBubblePixelSize(activeBubbles.length);
        activeBubbles.forEach((b) => b.el.style.setProperty('--size', `${sizePx}px`));
      }
    });

    dom.homeBtn.addEventListener('click', () => {
      audio.playClick();
      updateSummaryBadges();
      showScreen('title');
    });

    dom.titleMuteBtn.addEventListener('click', toggleMute);
    dom.gameMuteBtn.addEventListener('click', toggleMute);
    dom.titleMusicBtn.addEventListener('click', toggleMusic);
    dom.gameMusicBtn.addEventListener('click', toggleMusic);

    document.addEventListener('pointerdown', () => {
      if (settings.musicEnabled && !settings.muted) audio.startMusic();
    }, { once: true });

    // Prize Box triggers
    dom.titleStickersBtn.addEventListener('click', () => openPrizeBox());
    dom.gameStickersBtn.addEventListener('click', () => openPrizeBox(activeGameId));
    dom.closeStickerBookBtn.addEventListener('click', () => {
      audio.playClick();
      dom.stickerBookModal.classList.add('hidden');
    });

    document.querySelectorAll('.prize-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        activePrizeTab = btn.dataset.pcol;
        renderPrizeBox();
      });
    });

    dom.rewardContinueBtn.addEventListener('click', closeRewardModal);

    // Home-Screen Manage Games / Parent Settings trigger
    dom.titleSettingsBtn.addEventListener('click', openParentGate);
    dom.closeGateBtn.addEventListener('click', () => {
      audio.playClick();
      dom.parentGateModal.classList.add('hidden');
    });

    dom.closeSettingsBtn.addEventListener('click', () => {
      audio.playClick();
      closeSettingsModal();
    });
    dom.applyAndPlayBtn.addEventListener('click', () => {
      audio.playClick();
      closeSettingsModal();
    });

    // Replay prompt & Peek
    dom.replayPromptBtn.addEventListener('click', () => {
      audio.playClick();
      replayActiveGamePrompt();
    });
    dom.peekBtn.addEventListener('click', () => {
      audio.playClick();
      isPeeking = true;
      if (activeGameId === 'bubble') renderStandardPrompt(currentTarget, currentChoices, 'Pop', 'Click the matching bubble!');
      else if (activeGameId === 'frog') miniGames.frog.refreshBanner();
      else if (activeGameId === 'flashlight') miniGames.flashlight.refreshBanner();
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.code === 'Space' && currentScreen === 'game' &&
          dom.settingsModal.classList.contains('hidden') &&
          dom.parentGateModal.classList.contains('hidden') &&
          dom.stickerBookModal.classList.contains('hidden') &&
          dom.stickerRewardModal.classList.contains('hidden')) {
        ev.preventDefault();
        replayActiveGamePrompt();
      }
    });

    [dom.stickerBookModal, dom.parentGateModal].forEach((backdrop) => {
      backdrop.addEventListener('click', (ev) => {
        if (ev.target === backdrop) backdrop.classList.add('hidden');
      });
    });

    // Settings Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        document.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === `tab-${tab}`);
        });
        if (tab === 'voice') {
          refreshVoiceStatus();
          refreshRecordingList();
        }
      });
    });

    // Manage Games enable switches (ensure at least 1 game stays enabled)
    const enableInputs = [
      { id: 'bubble', el: dom.enableGameBubble },
      { id: 'frog', el: dom.enableGameFrog },
      { id: 'memory', el: dom.enableGameMemory },
      { id: 'flashlight', el: dom.enableGameFlashlight }
    ];
    enableInputs.forEach(({ id, el }) => {
      el.addEventListener('change', () => {
        settings.enabledGames[id] = el.checked;
        const anyOn = Object.values(settings.enabledGames).some(Boolean);
        if (!anyOn) {
          settings.enabledGames[id] = true;
          el.checked = true;
        }
        audio.playClick();
        persistSettings();
        syncSettingsUI();
      });
    });

    // Per-Game Segmented Controls
    bindSegGroup('#bubbleCountSegment', 'count', (v) => { settings.bubbleCount = Number(v); });
    bindSegGroup('#popsPerStickerSegment', 'pops', (v) => {
      settings.popsPerSticker = Number(v);
      progress.meters.bubble = Math.min(progress.meters.bubble || 0, settings.popsPerSticker - 1);
      storage.saveProgress(progress);
    });

    bindSegGroup('#frogBugCountSegment', 'fcount', (v) => { settings.frogBugCount = Number(v); });
    bindSegGroup('#snacksPerTreatSegment', 'snacks', (v) => {
      settings.snacksPerTreat = Number(v);
      progress.meters.frog = Math.min(progress.meters.frog || 0, settings.snacksPerTreat - 1);
      storage.saveProgress(progress);
    });

    bindSegGroup('#memoryPairsSegment', 'mpairs', (v) => { settings.memoryPairs = Number(v); });
    bindSegGroup('#memoryModeSegment', 'mmode', (v) => { settings.memoryMatchMode = v; });
    bindSegGroup('#boardsPerToySegment', 'boards', (v) => {
      settings.boardsPerToy = Number(v);
      progress.meters.memory = Math.min(progress.meters.memory || 0, settings.boardsPerToy - 1);
      storage.saveProgress(progress);
    });

    bindSegGroup('#flashlightTargetsSegment', 'ftargets', (v) => { settings.flashlightTargets = Number(v); });
    bindSegGroup('#flashlightRadiusSegment', 'frad', (v) => { settings.flashlightRadius = v; });
    bindSegGroup('#seeksPerGemSegment', 'seeks', (v) => {
      settings.seeksPerGem = Number(v);
      progress.meters.flashlight = Math.min(progress.meters.flashlight || 0, settings.seeksPerGem - 1);
      storage.saveProgress(progress);
    });

    // Letters & Language controls
    bindSegGroup('#modeSegment', 'mode', (v) => { settings.mode = v; });
    bindSegGroup('#promptTypeSegment', 'ptype', (v) => { settings.promptType = v; });
    bindSegGroup('#voicePrefSegment', 'vpref', (v) => { settings.voiceLangPref = v; });

    dom.toggleEnUpper.addEventListener('change', () => {
      if (!dom.toggleEnUpper.checked && !dom.toggleEnLower.checked) {
        dom.toggleEnLower.checked = true;
        settings.enLower = true;
      }
      settings.enUpper = dom.toggleEnUpper.checked;
      persistSettings();
      renderLetterPickers();
    });
    dom.toggleEnLower.addEventListener('change', () => {
      if (!dom.toggleEnLower.checked && !dom.toggleEnUpper.checked) {
        dom.toggleEnUpper.checked = true;
        settings.enUpper = true;
      }
      settings.enLower = dom.toggleEnLower.checked;
      persistSettings();
      renderLetterPickers();
    });

    dom.toggleHeFinals.addEventListener('change', () => {
      settings.heFinals = dom.toggleHeFinals.checked;
      persistSettings();
      syncSettingsUI();
    });

    dom.enSelectAllBtn.addEventListener('click', () => {
      audio.playClick();
      settings.enSelected = data.ENGLISH_UPPER.map((x) => x.key);
      persistSettings();
      renderLetterPickers();
    });
    dom.enClearBtn.addEventListener('click', () => {
      audio.playClick();
      settings.enSelected = [];
      persistSettings();
      renderLetterPickers();
    });
    dom.heSelectAllBtn.addEventListener('click', () => {
      audio.playClick();
      const regs = data.HEBREW_LETTERS.filter((l) => l.caseType === 'regular').map((l) => l.id.replace('he-', ''));
      const fins = data.HEBREW_LETTERS.filter((l) => l.caseType === 'final').map((l) => l.id.replace('he-', ''));
      settings.heSelected = settings.heFinals ? [...regs, ...fins] : regs;
      persistSettings();
      renderLetterPickers();
    });
    dom.heClearBtn.addEventListener('click', () => {
      audio.playClick();
      settings.heSelected = [];
      persistSettings();
      renderLetterPickers();
    });

    dom.toggleVisualPrompt.addEventListener('change', () => {
      settings.showVisualPrompt = dom.toggleVisualPrompt.checked;
      persistSettings();
    });
    dom.togglePictureCue.addEventListener('change', () => {
      settings.showPictureCue = dom.togglePictureCue.checked;
      persistSettings();
    });
    dom.toggleColorCode.addEventListener('change', () => {
      settings.colorCodeLang = dom.toggleColorCode.checked;
      persistSettings();
    });
    dom.toggleMusicEnabled.addEventListener('change', () => {
      settings.musicEnabled = dom.toggleMusicEnabled.checked;
      audio.setMusicEnabled(settings.musicEnabled);
      updateMuteButtons();
      persistSettings();
    });
    dom.musicVolumeSlider.addEventListener('input', () => {
      settings.musicVolume = Number(dom.musicVolumeSlider.value) / 100;
      audio.setMusicVolume(settings.musicVolume);
      persistSettings();
    });
    dom.toggleTtsCompliments.addEventListener('change', () => {
      settings.ttsCompliments = dom.toggleTtsCompliments.checked;
      persistSettings();
    });

    dom.resetProgressBtn.addEventListener('click', () => {
      if (window.confirm('Reset all collected prizes across all 4 games?')) {
        progress = storage.resetProgress();
        updateSummaryBadges();
        renderStarMeter(-1);
        audio.playClick();
      }
    });

    // Voice selector dropdowns & test buttons
    dom.enVoiceSelect.addEventListener('change', () => {
      settings.enVoiceName = dom.enVoiceSelect.value;
      audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
      persistSettings();
      refreshVoiceStatus();
    });
    dom.heVoiceSelect.addEventListener('change', () => {
      settings.heVoiceName = dom.heVoiceSelect.value;
      audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
      persistSettings();
      refreshVoiceStatus();
    });
    dom.testEnVoiceBtn.addEventListener('click', () => {
      audio.speakLetterPrompt(data.BY_ID['en-upper-A'], { prefix: true, promptType: settings.promptType, voiceLangPref: settings.voiceLangPref });
    });
    dom.testPraiseVoiceBtn.addEventListener('click', () => {
      audio.speakPraise('Yay! You did it! Awesome job!', true);
    });
    dom.testHeVoiceBtn.addEventListener('click', () => {
      audio.speakLetterPrompt(data.BY_ID['he-aleph'], { prefix: true, promptType: settings.promptType, voiceLangPref: settings.voiceLangPref });
    });

    dom.stopRecordingBtn.addEventListener('click', async () => {
      if (!audio.isRecording()) return;
      const key = activeRecordingKey;
      try {
        const blob = await audio.stopRecording();
        if (key) await storage.saveVoiceClip(key, blob);
      } catch (e) {}
      activeRecordingKey = null;
      dom.recordingStatusBanner.classList.add('hidden');
      refreshRecordingList();
    });

    dom.clearAllRecordingsBtn.addEventListener('click', async () => {
      if (!window.confirm('Delete all custom voice recordings on this computer?')) return;
      const keys = await storage.listVoiceClipKeys();
      for (const k of keys) {
        await storage.deleteVoiceClip(k);
      }
      refreshRecordingList();
    });
  }

  // ==========================================================
  // Initialize & Live Sync Refresh Hook
  // ==========================================================
  function refreshFromSync() {
    progress = storage.loadProgress();
    const settingsModalOpen = !dom.settingsModal.classList.contains('hidden');
    if (!settingsModalOpen) {
      settings = storage.loadSettings();
      audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
      audio.setMusicVolume(settings.musicVolume);
      audio.setMusicEnabled(settings.musicEnabled);
      audio.setMuted(settings.muted);
      updateMuteButtons();
    }
    updateSummaryBadges();
    renderStarMeter(-1);
    if (!dom.stickerBookModal.classList.contains('hidden')) {
      renderPrizeBox();
    }
  }

  function init() {
    resizeFxCanvas();
    initBackdrop();
    renderPresets();
    updateMuteButtons();
    updateSummaryBadges();
    renderStarMeter(-1);
    bindEvents();
  }

  window.LWG = window.LWG || {};
  window.LWG.refreshFromSync = refreshFromSync;

  init();
})();

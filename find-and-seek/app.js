(function () {
  'use strict';

  const scenes = window.FIND_SEEK_SCENES || [];
  let scene = scenes[0];
  if (!scene) return;

  const ROUND_LEN = 10;
  const DETECTIVE_LEN = 8;
  const BLITZ_SECONDS = 45;

  // ---------- Phase 5.4: Language Config Hook (Scalable for Future Language Packs) ----------
  const LANG_CONFIG = {
    he: {
      id: 'he',
      ttsLang: 'he-IL',
      srLang: 'he-IL',
      voiceRe: /^he|^iw/i,
      dir: 'rtl',
      audioDir: 'audio/he',
      findPrefix: 'מְצָא אֶת',
      listenPrompt: 'הַקְשֵׁב וּמְצָא!',
      whatIsThis: 'מַה זֶּה?',
      explorePrompt: 'לְחַץ עַל כָּל דָּבָר בַּתְּמוּנָה',
      greatJob: 'כָּל הַכָּבוֹד!',
      correctLabel: '✓ נָכוֹן!',
      excellentLabel: '✓ מְצוּיָן!',
      wrongLabel: 'לֹא, זֶה...',
      newLabel: '✨ חָדָשׁ!'
    }
  };
  const activeLang = LANG_CONFIG.he;

  // ---------- Phase 7: Global Milestone Stickers (10 / 25 / 50 / 100 ⭐⭐⭐) ----------
  const MILESTONE_STICKERS = [
    { id: 'ms_10', need: 10, icon: '🌱', title: 'First Steps', titleHe: 'צְעָדִים רִאשׁוֹנִים' },
    { id: 'ms_25', need: 25, icon: '🧭', title: 'Word Explorer', titleHe: 'חוֹקֵר מִלִּים' },
    { id: 'ms_50', need: 50, icon: '🎒', title: 'Hebrew Adventurer', titleHe: 'הַרְפַּתְקָן עִבְרִי' },
    { id: 'ms_100', need: 100, icon: '👑', title: 'Hebrew Champion', titleHe: 'אַלּוּף הָעִבְרִית' }
  ];

  // ---------- Elements ----------
  const $ = (id) => document.getElementById(id);
  const modeSeekBtn = $('modeSeekBtn');
  const modeExploreBtn = $('modeExploreBtn');
  const modeSpeakBtn = $('modeSpeakBtn');
  const modeDetectiveBtn = $('modeDetectiveBtn');
  const modeBlitzBtn = $('modeBlitzBtn');
  const bookBtn = $('bookBtn');
  const bookCount = $('bookCount');
  const badgesBtn = $('badgesBtn');
  const badgeCount = $('badgeCount');
  const badgesTray = $('badgesTray');
  const sectionHudBtn = $('sectionHudBtn');
  const sectionHudText = $('sectionHudText');
  const sectionChipsBar = $('sectionChipsBar');
  const sectionsList = $('sectionsList');
  const sectionsGroup = $('sectionsGroup');
  const parentUnlockToggle = $('parentUnlockToggle');
  const panelMsg = $('panelMsg');
  const exploreControls = $('exploreControls');
  const toggleFoundDotsBtn = $('toggleFoundDotsBtn');
  const exploreBookBtn = $('exploreBookBtn');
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
  const detectiveControls = $('detectiveControls');
  const detectiveRoundChip = $('detectiveRoundChip');
  const detectiveScoreChip = $('detectiveScoreChip');
  const detectiveEnBtn = $('detectiveEnBtn');
  const detectiveHintBtn = $('detectiveHintBtn');
  const detectiveNewBtn = $('detectiveNewBtn');
  const blitzControls = $('blitzControls');
  const blitzTimerChip = $('blitzTimerChip');
  const blitzScoreChip = $('blitzScoreChip');
  const blitzStreakChip = $('blitzStreakChip');
  const blitzRestartBtn = $('blitzRestartBtn');
  const blitzStopBtn = $('blitzStopBtn');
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
  const winTitle = $('winTitle');
  const winClose = $('winClose');
  const winStars = $('winStars');
  const winStats = $('winStats');
  const winAgainBtn = $('winAgainBtn');
  const winExploreBtn = $('winExploreBtn');
  const bookModal = $('bookModal');
  const bookClose = $('bookClose');
  const bookProgressText = $('bookProgressText');
  const milestonesTray = $('milestonesTray');
  const bookToolbar = $('bookToolbar');
  const hubMilestonesBar = $('hubMilestonesBar');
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
  const hubHelpBtn = $('hubHelpBtn');
  const hubMenuBtn = $('hubMenuBtn');
  const gameHelpBtn = $('gameHelpBtn');
  const mHelpBtn = $('mHelpBtn');
  const guideModal = $('guideModal');
  const guideClose = $('guideClose');
  const guideStepBadge = $('guideStepBadge');
  const guideDots = $('guideDots');
  const guidePrevBtn = $('guidePrevBtn');
  const guideNextBtn = $('guideNextBtn');
  const coachTip = $('coachTip');
  const coachTipBody = $('coachTipBody');
  const coachCtaBtn = $('coachCtaBtn');
  const coachOkBtn = $('coachOkBtn');
  const hubTotalStars = $('hubTotalStars');
  const sceneStarPill = $('sceneStarPill');
  const backToMapBtn = $('backToMapBtn');
  const sceneTitleBar = $('sceneTitleBar');
  const winMapBtn = $('winMapBtn');
  const mModeSeekBtn = $('mModeSeekBtn');
  const mModeExploreBtn = $('mModeExploreBtn');
  const mModeSpeakBtn = $('mModeSpeakBtn');
  const mModeDetectiveBtn = $('mModeDetectiveBtn');
  const mModeBlitzBtn = $('mModeBlitzBtn');
  const mOpenBookBtn = $('mOpenBookBtn');
  const mNewRoundBtn = $('mNewRoundBtn');
  const mBackMapBtn = $('mBackMapBtn');

  // ---------- State ----------
  let mode = 'seek'; // 'seek' | 'explore' | 'speak' | 'detective' | 'blitz'
  let activeCats = new Set(); // empty = All unlocked categories
  let zoom = 1;
  let roundItems = [];
  let detectiveClues = [];
  let usedEnOnCurrent = false;
  let blitzTimer = null;
  let blitzSecondsLeft = BLITZ_SECONDS;
  let blitzStreak = 0;
  let blitzBestStreakRun = 0;
  let blitzTarget = null;
  let blitzDeck = [];
  let currentIdx = 0;
  let score = 0;
  let wrongClicksOnCurrent = 0;
  let hintStepOnCurrent = 0; // 0=none, 1=Hebrew shown, 2=English shown, 3=spotlight ring
  let currentPromptStage = 'full'; // 'full' (☆->⭐) | 'hebrew' (⭐ warmup) | 'audio' (⭐->⭐⭐ / review)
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
  let showExploreFound = false;
  let lastExploredItem = null;
  let activeExploreSecId = null;
  let lastUnlockedSectionCount = 1;
  let lastUnlockedSceneIds = new Set();
  let lastBadgeIds = new Set();
  let lastMilestoneIds = new Set();
  let bookSceneId = null;
  let bookFilter = 'all'; // 'all' | 'found' | 'star1' | 'star3'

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
    const aCues = (a && a.cues && typeof a.cues === 'object') ? a.cues : {};
    const bCues = (b && b.cues && typeof b.cues === 'object') ? b.cues : {};
    const out = {
      scenes: {},
      parentUnlockAll: Boolean((a && a.parentUnlockAll) || (b && b.parentUnlockAll)),
      guideSeen: Boolean((a && a.guideSeen) || (b && b.guideSeen)),
      cues: {
        hintCount: Math.max(Number(aCues.hintCount) || 0, Number(bCues.hintCount) || 0),
        book5: Boolean(aCues.book5 || bCues.book5),
        section2: Boolean(aCues.section2 || bCues.section2)
      }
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
        bestBlitz: Math.max(Number(sa.bestBlitz) || 0, Number(sb.bestBlitz) || 0),
        bestStreak: Math.max(Number(sa.bestStreak) || 0, Number(sb.bestStreak) || 0),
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
    if (!v2State.scenes[sceneId]) v2State.scenes[sceneId] = { turnSeq: 0, bestBlitz: 0, bestStreak: 0, words: {} };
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

  function getTotalMasteredWords() {
    let count = 0;
    scenes.forEach((sc) => {
      const st = ensureSceneV2(sc.id);
      sc.items.forEach((it) => {
        if (it.exploreOnly) return;
        const rec = st.words[it.id];
        if (rec && (Number(rec.stars) || 0) >= 3) count += 1;
      });
    });
    return count;
  }

  function getTotalDiscoveredWords() {
    let count = 0;
    scenes.forEach((sc) => {
      const st = ensureSceneV2(sc.id);
      sc.items.forEach((it) => {
        const rec = st.words[it.id];
        if (rec && (rec.discovered > 0 || (Number(rec.stars) || 0) > 0)) count += 1;
      });
    });
    return count;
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

  // ---------- First-Time Onboarding: 3-Slide Visual Guide & Live Contextual Coach Cues ----------
  let guideSlideIdx = 0;
  let coachTargetEl = null;
  let coachTimer = null;

  function ensureCuesState() {
    if (!v2State.cues || typeof v2State.cues !== 'object') {
      v2State.cues = { hintCount: 0, book5: false, section2: false };
    }
    return v2State.cues;
  }

  function hideCoachTip() {
    if (coachTimer) {
      clearTimeout(coachTimer);
      coachTimer = null;
    }
    if (coachTargetEl) {
      coachTargetEl.classList.remove('coach-pulse');
      coachTargetEl = null;
    }
    if (coachTip) coachTip.style.display = 'none';
  }

  function isElemVisible(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden';
  }

  function showCoachTip(targetEl, htmlText, ctaLabel, onCta) {
    if (!coachTip || !coachTipBody || !isElemVisible(targetEl)) return false;
    if (
      (guideModal && guideModal.classList.contains('on')) ||
      (bookModal && bookModal.classList.contains('on')) ||
      (menuModal && menuModal.classList.contains('on')) ||
      (winModal && winModal.classList.contains('on'))
    ) {
      return false;
    }
    hideCoachTip();
    coachTargetEl = targetEl;
    targetEl.classList.add('coach-pulse');
    coachTipBody.innerHTML = htmlText;

    if (coachCtaBtn) {
      if (ctaLabel && typeof onCta === 'function') {
        coachCtaBtn.textContent = ctaLabel;
        coachCtaBtn.style.display = 'inline-block';
        coachCtaBtn.onclick = () => {
          hideCoachTip();
          onCta();
        };
      } else {
        coachCtaBtn.style.display = 'none';
        coachCtaBtn.onclick = null;
      }
    }

    coachTip.classList.remove('above', 'below');
    coachTip.style.left = '12px';
    coachTip.style.top = '12px';
    coachTip.style.display = 'block';

    const tr = targetEl.getBoundingClientRect();
    const cr = coachTip.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const targetCx = tr.left + tr.width / 2;

    const placeAbove = tr.top > vh * 0.52;
    coachTip.classList.add(placeAbove ? 'above' : 'below');

    let left = targetCx - cr.width / 2;
    left = Math.max(12, Math.min(vw - cr.width - 12, left));
    let top = placeAbove ? (tr.top - cr.height - 14) : (tr.bottom + 14);
    top = Math.max(10, Math.min(vh - cr.height - 10, top));

    const arrowPct = Math.max(14, Math.min(86, ((targetCx - left) / Math.max(1, cr.width)) * 100));
    coachTip.style.left = `${Math.round(left)}px`;
    coachTip.style.top = `${Math.round(top)}px`;
    coachTip.style.setProperty('--coach-arrow-x', `${arrowPct.toFixed(1)}%`);

    coachTimer = setTimeout(hideCoachTip, 10000);
    return true;
  }

  function maybeShowBook5Cue() {
    const cues = ensureCuesState();
    if (cues.book5 || getTotalDiscoveredWords() < 5) return;
    const target = isElemVisible(bookBtn)
      ? bookBtn
      : (mode === 'explore' && isElemVisible(exploreBookBtn) ? exploreBookBtn : openMenuBtn);
    if (showCoachTip(
      target,
      '📒 You collected <strong>5 words</strong>! Check the words you learned in your <strong>Visual Dictionary</strong>.',
      '📒 Open Words',
      () => openBookModal()
    )) {
      cues.book5 = true;
      saveV2State();
    }
  }

  function maybeShowStuckHintCue() {
    const cues = ensureCuesState();
    if ((Number(cues.hintCount) || 0) >= 2) return;
    const target = mode === 'detective' ? detectiveHintBtn : hintBtn;
    if (showCoachTip(
      target,
      '💡 Stuck on this word? Tap <strong>Hint</strong> for step-by-step help — hints never take away stars!'
    )) {
      cues.hintCount = (Number(cues.hintCount) || 0) + 1;
      saveV2State();
    }
  }

  function maybeShowSection2Cue(newest) {
    const cues = ensureCuesState();
    if (cues.section2 || !newest) return;
    const target = isElemVisible(sectionChipsBar)
      ? sectionChipsBar
      : (isElemVisible(sectionHudBtn) ? sectionHudBtn : openMenuBtn);
    if (showCoachTip(
      target,
      `🎉 You unlocked <strong>${newest.icon} ${newest.labelEn}</strong>! Tap a section above to focus on it, or tap <strong>🌟 All Open</strong> to play with all of them.`
    )) {
      cues.section2 = true;
      saveV2State();
    }
  }

  function renderGuideSlide() {
    if (!guideModal) return;
    const slides = guideModal.querySelectorAll('.guide-slide');
    const total = slides.length || 3;
    guideSlideIdx = Math.max(0, Math.min(total - 1, guideSlideIdx));
    slides.forEach((el, i) => el.classList.toggle('active', i === guideSlideIdx));
    if (guideStepBadge) guideStepBadge.textContent = `${guideSlideIdx + 1} of ${total}`;
    if (guideDots) {
      guideDots.querySelectorAll('.guide-dot').forEach((d, i) => d.classList.toggle('active', i === guideSlideIdx));
    }
    if (guidePrevBtn) guidePrevBtn.style.display = guideSlideIdx > 0 ? 'inline-block' : 'none';
    if (guideNextBtn) guideNextBtn.textContent = guideSlideIdx >= total - 1 ? "Let's Play! ▶" : 'Next →';
  }

  function openGuideModal(startIdx) {
    if (!guideModal) return;
    hideCoachTip();
    guideSlideIdx = typeof startIdx === 'number' ? startIdx : 0;
    renderGuideSlide();
    guideModal.classList.add('on');
  }

  function closeGuideModal() {
    if (!guideModal) return;
    guideModal.classList.remove('on');
    if (!v2State.guideSeen) {
      v2State.guideSeen = true;
      saveV2State();
    }
  }

  // ---------- Phase 5: Toast, Section-by-Section Unlocking, Scene Gate & Category Badges ----------
  function showToast(msg) {
    if (!unlockToast) return;
    unlockToast.textContent = msg;
    unlockToast.classList.add('on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => unlockToast.classList.remove('on'), 3600);
  }

  function isSceneUnlocked(sc) {
    if (v2State.parentUnlockAll) return true;
    const req = Number(sc.worldUnlockStars) || 0;
    return getTotalWorldStars() >= req;
  }

  function getUnlockedSections(sc) {
    const secs = sc.sections || [];
    if (!secs.length) return [];
    if (v2State.parentUnlockAll) return secs.slice();
    const scStars = getSceneStarsTotal(sc);
    const unlocked = secs.filter((s) => scStars >= (Number(s.unlockStars) || 0));
    return unlocked.length ? unlocked : [secs[0]];
  }

  function getUnlockedCatSet(sc) {
    const set = new Set();
    const secs = getUnlockedSections(sc);
    if (!secs.length) {
      sc.items.forEach((it) => set.add(it.cat));
      return set;
    }
    secs.forEach((s) => (s.cats || [s.id]).forEach((c) => set.add(c)));
    return set;
  }

  function getCategoryBadgesForScene(sc) {
    const st = ensureSceneV2(sc.id);
    return sc.categories
      .filter((c) => c.id !== 'all')
      .map((cat) => {
        const items = sc.items.filter((it) => it.cat === cat.id);
        const found = items.filter((it) => {
          const r = st.words[it.id];
          return Boolean(r && (r.discovered > 0 || (Number(r.stars) || 0) > 0));
        }).length;
        const starsSum = items.reduce((acc, it) => {
          const r = st.words[it.id];
          return acc + (it.exploreOnly ? 0 : Math.min(3, Number(r && r.stars) || 0));
        }, 0);
        const mastered = items.filter((it) => {
          const r = st.words[it.id];
          return Boolean(r && (Number(r.stars) || 0) >= 3);
        }).length;
        return {
          cat,
          total: items.length,
          found,
          starsSum,
          mastered,
          earned: items.length > 0 && found >= items.length
        };
      });
  }

  function getCategoryBadges() {
    return getCategoryBadgesForScene(scene);
  }

  function setPanelMsg(text, tone) {
    if (!panelMsg) return;
    panelMsg.textContent = text || '';
    panelMsg.className = 'panel-msg' + (tone ? ' ' + tone : '');
  }

  function renderSectionChipsBar() {
    if (!sectionChipsBar) return;
    const allSecs = scene.sections || [];
    const scStars = getSceneStarsTotal(scene);
    sectionChipsBar.innerHTML = '';

    if (mode === 'explore') {
      allSecs.forEach((sec) => {
        const catSet = new Set(sec.cats || [sec.id]);
        const items = scene.items.filter((it) => !it.exploreOnly && catSet.has(it.cat));
        const found = items.filter((it) => discovered.has(it.id)).length;
        const done = items.length > 0 && found >= items.length;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sec-jump-chip' + (done ? ' done' : '') + (activeExploreSecId === sec.id ? ' active' : '');
        btn.innerHTML = `<span>${sec.icon} ${sec.labelEn}</span><span class="sec-jump-cnt">${found}/${items.length}${done ? ' ✓' : ''}</span>`;
        btn.onclick = () => {
          activeExploreSecId = sec.id;
          renderSectionChipsBar();
          if (sec.focus && isCameraPannable()) {
            panCameraToPercent(sec.focus[0], sec.focus[1], true);
          }
        };
        sectionChipsBar.appendChild(btn);
      });

      const bonusItems = scene.items.filter((it) => it.exploreOnly);
      if (bonusItems.length) {
        const foundB = bonusItems.filter((it) => discovered.has(it.id)).length;
        const doneB = foundB >= bonusItems.length;
        const bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = 'sec-jump-chip' + (doneB ? ' done' : '') + (activeExploreSecId === '__bonus' ? ' active' : '');
        bBtn.innerHTML = `<span>🌷 Outside</span><span class="sec-jump-cnt">${foundB}/${bonusItems.length}${doneB ? ' ✓' : ''}</span>`;
        bBtn.onclick = () => {
          activeExploreSecId = '__bonus';
          renderSectionChipsBar();
          if (isCameraPannable()) panCameraToPercent(50, 14, true);
        };
        sectionChipsBar.appendChild(bBtn);
      }
      return;
    }

    // Find / Speak Mode: "All Open" + unlocked section jump/filter chips + locked section previews
    const unlockedSecs = getUnlockedSections(scene);
    if (unlockedSecs.length > 1) {
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'sec-jump-chip' + (activeCats.size === 0 ? ' active' : '');
      allBtn.textContent = '🌟 All Open';
      allBtn.onclick = () => {
        activeCats.clear();
        renderCategories();
        renderSectionChipsBar();
        restartCurrentModeRound();
      };
      sectionChipsBar.appendChild(allBtn);
    }

    allSecs.forEach((sec) => {
      const unlocked = v2State.parentUnlockAll || scStars >= (Number(sec.unlockStars) || 0);
      const secCats = sec.cats || [sec.id];
      const isFocused = unlocked && (
        (unlockedSecs.length === 1 && activeCats.size === 0) ||
        (activeCats.size === secCats.length && secCats.every((c) => activeCats.has(c)))
      );
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sec-jump-chip' + (isFocused ? ' active' : '') + (unlocked ? '' : ' locked');
      btn.disabled = !unlocked;
      btn.textContent = unlocked ? `${sec.icon} ${sec.labelEn}` : `🔒 ${sec.labelEn} (${sec.unlockStars}⭐)`;
      btn.onclick = () => {
        if (!unlocked) return;
        if (sec.focus && isCameraPannable()) {
          panCameraToPercent(sec.focus[0], sec.focus[1], true);
        }
        const alreadyOnlyThis = activeCats.size === secCats.length && secCats.every((c) => activeCats.has(c));
        activeCats.clear();
        if (!alreadyOnlyThis && unlockedSecs.length > 1) {
          secCats.forEach((c) => activeCats.add(c));
        }
        renderCategories();
        renderSectionChipsBar();
        restartCurrentModeRound();
      };
      sectionChipsBar.appendChild(btn);
    });
  }

  function renderSectionsUI() {
    const allSecs = scene.sections || [];
    const unlockedSecs = getUnlockedSections(scene);
    const scStars = getSceneStarsTotal(scene);

    if (sectionHudText && allSecs.length) {
      const latest = unlockedSecs[unlockedSecs.length - 1] || allSecs[0];
      sectionHudText.textContent = `${latest.icon} ${unlockedSecs.length}/${allSecs.length}`;
    }

    if (parentUnlockToggle) {
      parentUnlockToggle.checked = Boolean(v2State.parentUnlockAll);
    }

    if (sectionsList) {
      sectionsList.innerHTML = '';
      allSecs.forEach((sec, idx) => {
        const unlocked = v2State.parentUnlockAll || scStars >= (Number(sec.unlockStars) || 0);
        const catSet = new Set(sec.cats || [sec.id]);
        const secItems = scene.items.filter((it) => !it.exploreOnly && catSet.has(it.cat));
        const earnedStars = secItems.reduce((acc, it) => acc + (mastery[it.id] || 0), 0);
        const maxStars = secItems.length * 3;
        const rem = Math.max(0, (Number(sec.unlockStars) || 0) - scStars);

        const row = document.createElement('div');
        row.className = 'sec-row ' + (unlocked ? 'unlocked' : 'locked');
        row.innerHTML = `
          <div class="sec-left">
            <span class="sec-ico">${unlocked ? sec.icon : '🔒'}</span>
            <div>
              <div class="sec-title">${idx + 1}. ${sec.labelEn} <span class="he" style="color:#d97706;">${sec.labelHe}</span></div>
              <div class="sec-sub">${unlocked ? `${secItems.length} words · ⭐ ${earnedStars}/${maxStars}` : `Unlocks at ⭐ ${sec.unlockStars} in ${scene.titleEn}`}</div>
            </div>
          </div>
          <span class="sec-badge" style="color:${unlocked ? '#059669' : '#64748b'};">
            ${unlocked ? '✓ Open' : `${rem} ⭐ left`}
          </span>`;
        sectionsList.appendChild(row);
      });
    }
    if (badgeCount) {
      const list = getCategoryBadges();
      const earned = list.filter((b) => b.earned).length;
      badgeCount.textContent = `${earned}/${list.length}`;
    }
    renderSectionChipsBar();
  }

  function checkUnlocks(silent) {
    const unlockedSecs = getUnlockedSections(scene);
    const openSceneIds = new Set(scenes.filter(isSceneUnlocked).map((s) => s.id));
    const earnedBadges = new Set(getCategoryBadges().filter((b) => b.earned).map((b) => b.cat.id));
    const totalMastered = getTotalMasteredWords();
    const earnedMilestones = new Set(MILESTONE_STICKERS.filter((m) => totalMastered >= m.need).map((m) => m.id));

    if (!silent) {
      let announced = false;
      for (const ms of MILESTONE_STICKERS) {
        if (earnedMilestones.has(ms.id) && !lastMilestoneIds.has(ms.id)) {
          showToast(`🎖️ Milestone Sticker: ${ms.icon} ${ms.title}!`);
          playCorrectSfx();
          announced = true;
          break;
        }
      }
      if (!announced) {
        for (const sc of scenes) {
          if (openSceneIds.has(sc.id) && !lastUnlockedSceneIds.has(sc.id)) {
            showToast(`🌟 New Scene Unlocked: ${sc.icon} ${sc.titleEn}!`);
            playCorrectSfx();
            announced = true;
            break;
          }
        }
      }
      if (!announced && unlockedSecs.length > lastUnlockedSectionCount) {
        const newest = unlockedSecs[unlockedSecs.length - 1];
        if (newest) {
          showToast(`🎉 Section Unlocked: ${newest.icon} ${newest.labelEn}!`);
          playCorrectSfx();
          announced = true;
          if (unlockedSecs.length >= 2) {
            setTimeout(() => maybeShowSection2Cue(newest), 900);
          }
        }
      }
      if (!announced) {
        for (const id of earnedBadges) {
          if (!lastBadgeIds.has(id)) {
            const cat = scene.categories.find((c) => c.id === id);
            if (cat) showToast(`🏆 Badge Earned: ${cat.icon} ${cat.labelEn}!`);
            playCorrectSfx();
            break;
          }
        }
      }
    }

    lastUnlockedSectionCount = unlockedSecs.length;
    lastUnlockedSceneIds = openSceneIds;
    lastBadgeIds = earnedBadges;
    lastMilestoneIds = earnedMilestones;
    renderSectionsUI();
    renderCategories();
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

  let activeClipAudio = null;
  let speechSeq = 0;
  const pendingSpeechTimers = new Set();

  function scheduleSpeechTimer(fn, ms) {
    const id = setTimeout(() => {
      pendingSpeechTimers.delete(id);
      fn();
    }, ms);
    pendingSpeechTimers.add(id);
    return id;
  }

  function cancelSpeechTimer(id) {
    if (id != null) {
      clearTimeout(id);
      pendingSpeechTimers.delete(id);
    }
  }

  function stopActiveAudio() {
    speechSeq += 1;
    pendingSpeechTimers.forEach((id) => clearTimeout(id));
    pendingSpeechTimers.clear();
    if (activeClipAudio) {
      try {
        activeClipAudio.onended = null;
        activeClipAudio.onerror = null;
        activeClipAudio.pause();
        activeClipAudio.currentTime = 0;
      } catch (e) {}
      activeClipAudio = null;
    }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function pickEnglishVoice() {
    return (
      voices.find((v) => /^en[-_]US/i.test(v.lang) && /Natural|Online|Google|Samantha/i.test(v.name)) ||
      voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null
    );
  }

  // Phase 5.4: Static .mp3 first (when FIND_SEEK_AUDIO_MANIFEST is populated),
  // falling back to FULL vocalized (nikud + ktiv male) TTS so vowels are read accurately!
  function speakHebrew(text, delayMs, onDone, clipKey) {
    stopActiveAudio();
    const mySeq = speechSeq;
    let finished = false;
    const finish = () => {
      if (finished || mySeq !== speechSeq) return;
      finished = true;
      if (typeof onDone === 'function') onDone();
    };

    const manifest = window.FIND_SEEK_AUDIO_MANIFEST && window.FIND_SEEK_AUDIO_MANIFEST[activeLang.id];
    const mp3File = (clipKey && manifest && manifest[clipKey])
      ? (typeof manifest[clipKey] === 'string' ? manifest[clipKey] : `${activeLang.audioDir}/${clipKey}.mp3`)
      : null;

    const runTts = () => {
      if (mySeq !== speechSeq) return;
      if (!('speechSynthesis' in window) || !text) {
        if (onDone) scheduleSpeechTimer(finish, 900);
        return;
      }
      // IMPORTANT: Do NOT strip nikud! Passing full vocalized ktiv-male Hebrew
      // gives he-IL neural TTS the exact holam, shuruk, segol, kamatz & patach vowels.
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = activeLang.ttsLang;
      const langVoice = voices.find((v) => activeLang.voiceRe.test(v.lang));
      if (langVoice) u.voice = langVoice;
      u.rate = 0.92;
      const fallback = scheduleSpeechTimer(finish, 4200);
      u.onend = () => { cancelSpeechTimer(fallback); finish(); };
      u.onerror = () => { cancelSpeechTimer(fallback); finish(); };
      try { window.speechSynthesis.speak(u); } catch (e) { cancelSpeechTimer(fallback); finish(); }
    };

    const run = () => {
      if (mySeq !== speechSeq) return;
      if (mp3File) {
        try {
          const audio = new Audio(mp3File);
          activeClipAudio = audio;
          const sp = window.LWGSpeech && typeof window.LWGSpeech.getSpeed === 'function' ? window.LWGSpeech.getSpeed() : 1;
          audio.playbackRate = sp || 1;
          const fallback = scheduleSpeechTimer(() => {
            if (activeClipAudio === audio) activeClipAudio = null;
            finish();
          }, 4500);
          audio.onended = () => {
            cancelSpeechTimer(fallback);
            if (activeClipAudio === audio) activeClipAudio = null;
            finish();
          };
          audio.onerror = () => {
            cancelSpeechTimer(fallback);
            if (activeClipAudio === audio) activeClipAudio = null;
            runTts();
          };
          const p = audio.play();
          if (p && typeof p.catch === 'function') p.catch(() => runTts());
          return;
        } catch (e) {}
      }
      runTts();
    };

    if (delayMs) scheduleSpeechTimer(run, delayMs);
    else run();
  }

  function speakEnglish(text, delayMs, onDone, cancelFirst) {
    if (cancelFirst) stopActiveAudio();
    const mySeq = speechSeq;
    let finished = false;
    const finish = () => {
      if (finished || mySeq !== speechSeq) return;
      finished = true;
      if (typeof onDone === 'function') onDone();
    };
    if (!('speechSynthesis' in window) || !text) {
      if (onDone) scheduleSpeechTimer(finish, 400);
      return;
    }
    const run = () => {
      if (mySeq !== speechSeq) return;
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US';
      const enVoice = pickEnglishVoice();
      if (enVoice) u.voice = enVoice;
      u.rate = 0.95;
      const fallback = scheduleSpeechTimer(finish, 3200);
      u.onend = () => { cancelSpeechTimer(fallback); finish(); };
      u.onerror = () => { cancelSpeechTimer(fallback); finish(); };
      try { window.speechSynthesis.speak(u); } catch (e) { cancelSpeechTimer(fallback); finish(); }
    };
    if (delayMs) scheduleSpeechTimer(run, delayMs);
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
    let changed = Boolean(advanceTurn);

    if (!rec.discovered) {
      rec.discovered = 1;
      discovered.add(item.id);
      changed = true;
    }
    const promoted = !item.exploreOnly && typeof newStars === 'number' && newStars > rec.stars;
    if (promoted) {
      rec.stars = Math.min(3, newStars);
      mastery[item.id] = rec.stars;
      rec.needsReview = false;
      rec.lastTurn = sc.turnSeq;
      changed = true;
    } else if (flaggedReview) {
      rec.needsReview = true;
      changed = true;
    }
    if (advanceTurn && !rec.lastTurn) {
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
    if (mode === 'explore') {
      setTimeout(maybeShowBook5Cue, 450);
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
    if (mode !== 'explore' || !showExploreFound) return;
    for (const item of scene.items) {
      if (!discovered.has(item.id)) continue;
      const [x, y, w, h] = getPrimaryBox(item);
      const dot = document.createElement('div');
      dot.className = 'discovered-badge';
      dot.style.left = `${x + w * 0.85}%`;
      dot.style.top = `${y + h * 0.15}%`;
      dot.title = item.en;
      fxLayer.appendChild(dot);
    }
  }

  // ---------- Game Flow (Section-by-Section Curriculum + ~20% Low-Frequency Mastered Retention) ----------
  function getUnlockedPool() {
    const unlockedCats = getUnlockedCatSet(scene);
    let base = scene.items.filter((it) => !it.exploreOnly && unlockedCats.has(it.cat));
    if (activeCats.size > 0) {
      const filtered = base.filter((it) => activeCats.has(it.cat));
      if (filtered.length) base = filtered;
    }
    return base.length ? base : scene.items.filter((it) => !it.exploreOnly);
  }

  function dealSectionRound() {
    const pool = getUnlockedPool();
    const scState = ensureSceneV2(scene.id);
    const unlockedSecs = getUnlockedSections(scene);
    const newestSec = unlockedSecs[unlockedSecs.length - 1];
    const newestCats = new Set(newestSec ? (newestSec.cats || [newestSec.id]) : []);

    const activeLearning = [];
    const mastered = [];
    pool.forEach((it) => {
      const rec = ensureWordV2(scene.id, it.id);
      if (rec.stars >= 2) mastered.push(it);
      else activeLearning.push(it);
    });

    // Prioritize: (1) needsReview, (2) spaced ⭐ ready for ⭐⭐, (3) newest unlocked section
    const prioritized = activeLearning.slice().sort((a, b) => {
      const ra = ensureWordV2(scene.id, a.id);
      const rb = ensureWordV2(scene.id, b.id);
      const pa = (ra.needsReview ? 4 : 0) + (ra.stars === 1 && (scState.turnSeq - (ra.lastTurn || 0)) >= SPACE_TURNS ? 2 : 0) + (newestCats.has(a.cat) ? 1 : 0);
      const pb = (rb.needsReview ? 4 : 0) + (rb.stars === 1 && (scState.turnSeq - (rb.lastTurn || 0)) >= SPACE_TURNS ? 2 : 0) + (newestCats.has(b.cat) ? 1 : 0);
      if (pb !== pa) return pb - pa;
      return Math.random() - 0.5;
    });

    const targetLen = Math.min(ROUND_LEN, pool.length);
    // ~20% low-frequency review of already-mastered words from earlier sections
    const reviewSlots = mastered.length
      ? Math.min(2, mastered.length, Math.max(0, targetLen - Math.min(8, prioritized.length)))
      : 0;
    const activeSlots = Math.min(prioritized.length, targetLen - reviewSlots);
    const chosen = [
      ...prioritized.slice(0, activeSlots),
      ...shuffle(mastered).slice(0, targetLen - activeSlots)
    ];
    return shuffle(chosen);
  }

  function getSpeakPool() {
    const base = getUnlockedPool();
    // Prefer words already at ⭐ or ⭐⭐ in unlocked sections so kids speak words they've practiced
    const practiced = base.filter((it) => (mastery[it.id] || 0) >= 1 && (mastery[it.id] || 0) < 3);
    if (practiced.length >= 3) return practiced;
    const seen = base.filter((it) => discovered.has(it.id));
    return seen.length >= 3 ? seen : base;
  }

  function stopBlitzTimer() {
    if (blitzTimer) {
      clearInterval(blitzTimer);
      blitzTimer = null;
    }
  }

  function startSpeakRound() {
    stopBlitzTimer();
    stopListening();
    stopActiveAudio();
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

    // Cancel any active TTS/audio so it does not compete with the microphone
    stopActiveAudio();

    recognition = new SR();
    recognition.lang = activeLang.srLang;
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
        showItemBubble({ item: target, box: getPrimaryBox(target) }, 'correct', activeLang.excellentLabel, 0);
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
        speakHebrew(spokenWord(target), 200, next, target.id);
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

  // ---------- Phase 6: Per-Word Adaptive Disappearing Hints (☆ -> ⭐ -> ⭐⭐) ----------
  function computePromptStage(item) {
    if (!item) return 'full';
    const sc = ensureSceneV2(scene.id);
    const rec = ensureWordV2(scene.id, item.id);
    if (rec.stars === 0) return 'full';
    if (rec.stars === 1) {
      const spaced = (sc.turnSeq - (rec.lastTurn || 0)) >= SPACE_TURNS;
      return spaced ? 'audio' : 'hebrew';
    }
    return 'audio'; // ⭐⭐ / ⭐⭐⭐ retention review -> Pure Audio
  }

  function prepareCurrentTurn() {
    wrongClicksOnCurrent = 0;
    hintStepOnCurrent = 0;
    currentPromptStage = computePromptStage(currentTarget());
  }

  // ---------- Phase 8: Word Detective (🕵️ Hebrew Clues) & Speed Blitz (⚡ 45s) ----------
  function getLearnedIdsInUnlockedPool() {
    const pool = getUnlockedPool();
    const set = new Set();
    pool.forEach((it) => {
      if (v2State.parentUnlockAll || (mastery[it.id] || 0) >= 1) set.add(it.id);
    });
    return set;
  }

  function getEligibleDetectiveClues() {
    const allClues = scene.clues || [];
    const learnedIds = getLearnedIdsInUnlockedPool();
    return allClues.filter((c) => Array.isArray(c.validIds) && c.validIds.some((id) => learnedIds.has(id)));
  }

  function dealDetectiveRound() {
    const eligible = getEligibleDetectiveClues();
    const learnedIds = getLearnedIdsInUnlockedPool();
    // Prioritize clues that match ⭐⭐ words (so non-mic players can earn ⭐⭐⭐!), then ⭐ words
    const scored = eligible.map((c) => {
      let bestPrio = 0;
      c.validIds.forEach((id) => {
        if (!learnedIds.has(id)) return;
        const st = mastery[id] || 0;
        if (st === 2) bestPrio = Math.max(bestPrio, 3);
        else if (st === 1) bestPrio = Math.max(bestPrio, 2);
        else bestPrio = Math.max(bestPrio, 1);
      });
      return { clue: c, prio: bestPrio + Math.random() * 0.85 };
    });
    scored.sort((a, b) => b.prio - a.prio);
    const picked = scored.slice(0, Math.min(DETECTIVE_LEN, scored.length)).map((x) => x.clue);
    return shuffle(picked);
  }

  function currentClue() {
    return detectiveClues[currentIdx] || null;
  }

  function getDetectiveHintItem(clue) {
    if (!clue || !Array.isArray(clue.validIds)) return null;
    const learnedIds = getLearnedIdsInUnlockedPool();
    const candidates = clue.validIds
      .map((id) => scene.items.find((it) => it.id === id))
      .filter(Boolean);
    if (!candidates.length) return null;
    const learnedTwoStar = candidates.find((it) => learnedIds.has(it.id) && (mastery[it.id] || 0) === 2);
    if (learnedTwoStar) return learnedTwoStar;
    const learnedAny = candidates.find((it) => learnedIds.has(it.id));
    return learnedAny || candidates[0];
  }

  function speakCurrentClue(delayMs) {
    const c = currentClue();
    if (!c) return;
    speakHebrew(c.speakHe || c.he, delayMs, undefined, `clue_${c.id}`);
  }

  function canEnterDetective(showNotice) {
    const learnedIds = getLearnedIdsInUnlockedPool();
    const eligible = getEligibleDetectiveClues();
    if ((!v2State.parentUnlockAll && learnedIds.size < 3) || eligible.length === 0) {
      if (showNotice) {
        showToast('🕵️ Earn ⭐ on at least 3 words in 🎯 Find first to unlock Word Detective!');
        playExploreSfx();
      }
      return false;
    }
    return true;
  }

  function startDetectiveRound() {
    stopBlitzTimer();
    stopListening();
    stopActiveAudio();
    clearFeedback();
    clearHint();
    clearSpeakSpotlight();
    lockedTransition = false;
    detectiveClues = dealDetectiveRound();
    if (!detectiveClues.length) {
      mode = 'seek';
      syncModeButtons();
      startNewRound();
      return;
    }
    currentIdx = 0;
    score = 0;
    totalWrongClicks = 0;
    wrongClicksOnCurrent = 0;
    hintStepOnCurrent = 0;
    usedEnOnCurrent = false;
    renderPrompt();
    speakCurrentClue(180);
  }

  function showDetectiveSpotlightHint() {
    if (mode !== 'detective' || lockedTransition) return;
    hideCoachTip();
    const c = currentClue();
    const targetItem = getDetectiveHintItem(c);
    if (!targetItem) return;
    ensureAudio();
    hintStepOnCurrent = 3;
    clearHint();
    const [x, y, w, h] = getPrimaryBox(targetItem);
    const pad = 0.8;
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    ring.style.left = `${Math.max(0, x - pad)}%`;
    ring.style.top = `${Math.max(0, y - pad)}%`;
    ring.style.width = `${w + pad * 2}%`;
    ring.style.height = `${h + pad * 2}%`;
    fxLayer.appendChild(ring);
    activeHintEl = ring;
    if (isCameraPannable()) panCameraToPercent(x + w / 2, y + h / 2, true);
    speakCurrentClue(0);
    setTimeout(() => { if (activeHintEl === ring) { ring.remove(); activeHintEl = null; } }, 2800);
  }

  function getBlitzPool() {
    const base = getUnlockedPool();
    const learned = base.filter((it) => (mastery[it.id] || 0) >= 1);
    return learned.length >= 5 ? learned : base;
  }

  function nextBlitzTarget() {
    const pool = getBlitzPool();
    if (!pool.length) return null;
    if (!blitzDeck.length) {
      blitzDeck = shuffle(pool);
      if (blitzTarget && blitzDeck.length > 1 && blitzDeck[0].id === blitzTarget.id) {
        const swapIdx = 1 + Math.floor(Math.random() * (blitzDeck.length - 1));
        [blitzDeck[0], blitzDeck[swapIdx]] = [blitzDeck[swapIdx], blitzDeck[0]];
      }
    }
    return blitzDeck.shift() || pool[0];
  }

  function updateBlitzHud() {
    if (blitzTimerChip) {
      const secs = Math.max(0, blitzSecondsLeft);
      blitzTimerChip.textContent = `⏱ 0:${String(secs).padStart(2, '0')}`;
      blitzTimerChip.classList.toggle('urgent', secs <= 10);
    }
    if (blitzScoreChip) blitzScoreChip.textContent = `⚡ ${score}`;
    if (blitzStreakChip) blitzStreakChip.textContent = `🔥 ${blitzStreak}`;
  }

  function finishBlitzRound() {
    stopBlitzTimer();
    stopActiveAudio();
    clearFeedback();
    clearHint();
    lockedTransition = false;

    const sc = ensureSceneV2(scene.id);
    const prevBest = Number(sc.bestBlitz) || 0;
    const isNewRecord = score > prevBest && score > 0;
    sc.bestBlitz = Math.max(prevBest, score);
    sc.bestStreak = Math.max(Number(sc.bestStreak) || 0, blitzBestStreakRun);
    saveV2State();

    if (winTitle) {
      winTitle.textContent = isNewRecord ? '⚡ שִׂיא חָדָשׁ! New Blitz Record!' : '⚡ הַזְּמַן נִגְמַר! Blitz Complete!';
    }
    winStars.textContent = score >= 12 ? '⚡⚡⚡' : (score >= 6 ? '⚡⚡' : '⚡');
    const ach = [];
    if (blitzBestStreakRun >= 5) ach.push('<span class="stat-chip round">🔥 5+ Streak!</span>');
    if (score >= 10) ach.push('<span class="stat-chip score">⚡ 10+ Speedster!</span>');
    if (score >= 8 && totalWrongClicks === 0) ach.push('<span class="stat-chip score">🎯 Flawless!</span>');

    winStats.innerHTML = `
      <span class="stat-chip score">Found: ⚡ ${score}</span>
      <span class="stat-chip round">Best Streak: 🔥 ${blitzBestStreakRun}</span>
      <span class="stat-chip">High Score: 🏆 ${sc.bestBlitz}</span>
      ${ach.join('')}
    `;
    winModal.classList.add('on');
    playCorrectSfx();
    speakHebrew(activeLang.greatJob, 220, undefined, 'great_job');
  }

  function startBlitzRound() {
    stopBlitzTimer();
    stopListening();
    stopActiveAudio();
    clearFeedback();
    clearHint();
    clearSpeakSpotlight();
    lockedTransition = false;
    blitzDeck = [];
    blitzTarget = null;
    blitzSecondsLeft = BLITZ_SECONDS;
    score = 0;
    totalWrongClicks = 0;
    blitzStreak = 0;
    blitzBestStreakRun = 0;
    blitzTarget = nextBlitzTarget();
    renderPrompt();
    if (blitzTarget) {
      speakHebrew(spokenPrompt(blitzTarget), 120, undefined, `prompt_${blitzTarget.id}`);
    }
    blitzTimer = setInterval(() => {
      blitzSecondsLeft -= 1;
      updateBlitzHud();
      if (blitzSecondsLeft <= 0) {
        finishBlitzRound();
      }
    }, 1000);
  }

  function restartCurrentModeRound() {
    if (mode === 'seek') startNewRound();
    else if (mode === 'speak') startSpeakRound();
    else if (mode === 'detective') {
      if (canEnterDetective(false)) startDetectiveRound();
      else {
        mode = 'seek';
        syncModeButtons();
        startNewRound();
      }
    } else if (mode === 'blitz') startBlitzRound();
    else renderExploreDots();
  }

  function startNewRound() {
    stopBlitzTimer();
    stopActiveAudio();
    clearFeedback();
    clearHint();
    lockedTransition = false;
    roundItems = dealSectionRound();
    currentIdx = 0;
    score = 0;
    totalWrongClicks = 0;
    prepareCurrentTurn();
    renderPrompt();
    if (mode === 'seek' && roundItems[0]) {
      speakCurrentTarget(180);
    }
  }

  function currentTarget() {
    return roundItems[currentIdx] || null;
  }

  function spokenWord(item) {
    return item.speak || item.he;
  }

  function spokenPrompt(item) {
    const defForm = item.speakDef || item.def || item.speak || item.he;
    return `${activeLang.findPrefix} ${defForm}`;
  }

  function speakCurrentTarget(delayMs) {
    const t = currentTarget();
    if (!t) return;
    if (currentPromptStage === 'full') {
      speakHebrew(spokenPrompt(t), delayMs, () => {
        speakEnglish(t.en, 220);
      }, `prompt_${t.id}`);
    } else {
      speakHebrew(spokenPrompt(t), delayMs, undefined, `prompt_${t.id}`);
    }
  }

  function renderPrompt() {
    if (exploreControls) exploreControls.style.display = 'none';
    if (speakControls) speakControls.style.display = 'none';
    if (detectiveControls) detectiveControls.style.display = 'none';
    if (blitzControls) blitzControls.style.display = 'none';
    promptRight.style.display = 'none';
    promptBar.classList.remove('explore', 'speak');

    if (mode === 'explore') {
      promptBar.classList.add('explore');
      if (exploreControls) exploreControls.style.display = 'flex';
      if (toggleFoundDotsBtn) {
        toggleFoundDotsBtn.classList.toggle('active', showExploreFound);
        toggleFoundDotsBtn.setAttribute('aria-pressed', String(showExploreFound));
        toggleFoundDotsBtn.textContent = showExploreFound ? '👁️ Hide Found' : '👁️ Show Found';
      }
      if (lastExploredItem) {
        promptHe.textContent = lastExploredItem.he;
        promptSub.textContent = lastExploredItem.en;
      } else {
        promptHe.innerHTML = `<span class="target-word">${scene.titleHe}</span>`;
        promptSub.textContent = 'Tap anything to hear it in Hebrew';
      }
      setPanelMsg(`Explored ${discoveredCount()} of ${scene.items.length} words`, '');
      renderSectionChipsBar();
      renderExploreDots();
      return;
    }

    if (mode === 'speak') {
      promptBar.classList.add('speak');
      if (speakControls) speakControls.style.display = 'flex';
      const t = currentTarget();
      if (!t) return;
      promptHe.innerHTML = `${activeLang.whatIsThis} <span class="target-word">${currentIdx + 1}/${roundItems.length}</span>`;
      promptSub.textContent = t.en;
      setPanelMsg('Look at the ring and say the Hebrew word', '');
      renderSectionChipsBar();
      renderExploreDots();
      return;
    }

    if (mode === 'detective') {
      if (detectiveControls) detectiveControls.style.display = 'flex';
      const c = currentClue();
      if (!c) return;
      if (detectiveRoundChip) detectiveRoundChip.textContent = `${currentIdx + 1}/${detectiveClues.length}`;
      if (detectiveScoreChip) detectiveScoreChip.textContent = `🕵️ ${score}`;
      if (detectiveEnBtn) detectiveEnBtn.classList.toggle('active', usedEnOnCurrent);
      promptHe.innerHTML = `<span class="detective-clue">${c.he}</span>`;
      promptSub.textContent = usedEnOnCurrent
        ? c.en
        : '🕵️ Solve in Hebrew to earn ⭐ up to ⭐⭐⭐!';
      setPanelMsg('', '');
      renderSectionChipsBar();
      renderExploreDots();
      return;
    }

    if (mode === 'blitz') {
      if (blitzControls) blitzControls.style.display = 'flex';
      updateBlitzHud();
      if (blitzTarget) {
        promptHe.innerHTML = `${activeLang.findPrefix} <span class="target-word">${blitzTarget.def || blitzTarget.he}</span>`;
        const best = Number(ensureSceneV2(scene.id).bestBlitz) || 0;
        promptSub.textContent = best > 0 ? `⚡ 45s Speed Challenge · Best: ${best}` : '⚡ 45s Speed Challenge — tap fast!';
      }
      setPanelMsg('', '');
      renderSectionChipsBar();
      renderExploreDots();
      return;
    }

    promptRight.style.display = 'flex';
    const t = currentTarget();
    if (!t) return;

    const curStars = mastery[t.id] || 0;
    const showHeText = currentPromptStage !== 'audio' || hintStepOnCurrent >= 1;
    const showEnText = currentPromptStage === 'full' || hintStepOnCurrent >= 2;

    const stageTag = currentPromptStage === 'full'
      ? '☆→⭐'
      : (currentPromptStage === 'hebrew' ? '⭐' : (curStars === 1 ? '🎧→⭐⭐' : '🎧⭐⭐'));
    roundChip.textContent = `${currentIdx + 1}/${roundItems.length} · ${stageTag}`;
    scoreChip.textContent = `⭐ ${score}`;

    if (!showHeText) {
      promptHe.innerHTML = `🎧 <span class="target-word">${activeLang.listenPrompt}</span>`;
    } else {
      promptHe.innerHTML = `${activeLang.findPrefix} <span class="target-word">${t.def || t.he}</span>`;
    }

    if (showEnText) {
      promptSub.textContent = t.en;
    } else if (!showHeText) {
      promptSub.textContent = 'Listen & find it (tap 💡 for hint)';
    } else {
      promptSub.textContent = 'No English hint — find it!';
    }

    if (hintBtn) {
      if (!showHeText) hintBtn.textContent = '💡 Hebrew';
      else if (!showEnText) hintBtn.textContent = '💡 English';
      else hintBtn.textContent = '💡 Hint';
    }

    setPanelMsg('', '');
    renderSectionChipsBar();
    renderExploreDots();
  }

  function showHint() {
    if (mode !== 'seek' || lockedTransition) return;
    hideCoachTip();
    const t = currentTarget();
    if (!t) return;
    ensureAudio();

    const showHeText = currentPromptStage !== 'audio' || hintStepOnCurrent >= 1;
    const showEnText = currentPromptStage === 'full' || hintStepOnCurrent >= 2;

    // Step 1: On Pure Audio prompts, reveal the Hebrew text first without spoiling location
    if (!showHeText) {
      hintStepOnCurrent = 1;
      renderPrompt();
      setPanelMsg('💡 Hebrew revealed — tap 💡 again for English', '');
      speakHebrew(spokenPrompt(t), 0, undefined, `prompt_${t.id}`);
      return;
    }

    // Step 2: When Hebrew is visible without English, reveal + speak English meaning
    if (!showEnText) {
      hintStepOnCurrent = 2;
      renderPrompt();
      setPanelMsg(`💡 Meaning: ${t.en} — tap 💡 again to spotlight`, '');
      speakEnglish(t.en, 0, undefined, true);
      return;
    }

    // Step 3: Spotlight ring on the picture + camera pan + audio replay
    hintStepOnCurrent = 3;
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

    if (isCameraPannable()) {
      panCameraToPercent(x + w / 2, y + h / 2, true);
    }
    speakCurrentTarget(0);
    setTimeout(() => { if (activeHintEl === ring) { ring.remove(); activeHintEl = null; } }, 2800);
  }

  function showWinModal() {
    const maxScore = mode === 'detective' ? detectiveClues.length : roundItems.length;
    const pct = maxScore > 0 ? score / maxScore : 0;
    if (winTitle) {
      winTitle.textContent = mode === 'detective'
        ? '🕵️ כָּל הַכָּבוֹד! Case Solved!'
        : 'כָּל הַכָּבוֹד! Great Job!';
    }
    winStars.textContent = pct >= 0.9 ? '⭐⭐⭐' : (pct >= 0.6 ? '⭐⭐' : '⭐');
    winStats.innerHTML = `
      <span class="stat-chip score">${mode === 'detective' ? 'Hebrew Clues' : 'Clean 1st-try'}: ${score} / ${maxScore}</span>
      <span class="stat-chip round">Scene Stars: ⭐ ${getSceneStarsTotal(scene)}</span>
      <span class="stat-chip">Extra taps: ${totalWrongClicks}</span>
    `;
    winModal.classList.add('on');
    playCorrectSfx();
    speakHebrew(activeLang.greatJob, 250, undefined, 'great_job');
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
      const wasNew = !discovered.has(hit.item.id);
      lastExploredItem = hit.item;
      markDiscovered(hit.item, 0);
      playExploreSfx();
      showItemBubble(hit, 'explore', wasNew ? activeLang.newLabel : '', 2600);
      speakHebrew(spokenWord(hit.item), 60, undefined, hit.item.id);
      promptHe.textContent = hit.item.he;
      promptSub.textContent = hit.item.en;
      setPanelMsg(`${wasNew ? '✨ New word!' : '✓ Found'} · ${discoveredCount()}/${scene.items.length} explored`, wasNew ? 'good' : '');
      renderSectionChipsBar();
      renderExploreDots();
      return;
    }

    if (mode === 'speak') {
      playExploreSfx();
      showItemBubble(hit, 'explore', '', 2000);
      speakHebrew(spokenWord(hit.item), 60, undefined, hit.item.id);
      return;
    }

    // ---------- Phase 8: Word Detective Tap Handler ----------
    if (mode === 'detective') {
      const clue = currentClue();
      if (!clue) return;
      const hitHeBare = stripNikud(hit.item.he).trim();
      const matchedClue = clue.validIds.includes(hit.item.id) ||
        clue.validIds.some((vid) => {
          const vIt = scene.items.find((x) => x.id === vid);
          return Boolean(vIt && stripNikud(vIt.he).trim() === hitHeBare);
        });

      if (matchedClue) {
        lockedTransition = true;
        clearHint();
        const cleanHebrewSolve = wrongClicksOnCurrent === 0 && hintStepOnCurrent === 0 && !usedEnOnCurrent;
        const rec = ensureWordV2(scene.id, hit.item.id);
        const prevStars = rec.stars;
        let nextStars = prevStars;
        if (cleanHebrewSolve && !hit.item.exploreOnly) {
          if (prevStars >= 2) nextStars = 3; // ⭐⭐ -> ⭐⭐⭐ Mastered via Word Detective!
          else if (prevStars === 1) nextStars = 2;
          else nextStars = 1;
        }
        const earnedStar = !hit.item.exploreOnly && nextStars > prevStars;
        recordWordProgress(hit.item, nextStars, true, !cleanHebrewSolve);
        if (cleanHebrewSolve) score += 1;
        playCorrectSfx();

        const badge = earnedStar
          ? (nextStars === 3 ? '⭐⭐⭐ מְצוּיָן!' : (nextStars === 2 ? '⭐⭐ נָכוֹן!' : '⭐ נָכוֹן!'))
          : activeLang.correctLabel;
        showItemBubble(hit, 'correct', badge, 0);
        setPanelMsg(
          earnedStar && nextStars === 3
            ? `⭐⭐⭐ Mastered! ${hit.item.he} (${hit.item.en})`
            : `🕵️ ${hit.item.he} (${hit.item.en})`,
          'good'
        );

        let advanced = false;
        const advance = () => {
          if (advanced) return;
          advanced = true;
          setTimeout(() => {
            clearFeedback();
            lockedTransition = false;
            currentIdx += 1;
            wrongClicksOnCurrent = 0;
            hintStepOnCurrent = 0;
            usedEnOnCurrent = false;
            if (currentIdx >= detectiveClues.length) showWinModal();
            else {
              renderPrompt();
              speakCurrentClue(120);
            }
          }, 550);
        };
        speakHebrew(spokenWord(hit.item), 240, advance, hit.item.id);
      } else {
        wrongClicksOnCurrent += 1;
        totalWrongClicks += 1;
        markDiscovered(hit.item);
        playWrongSfx();
        showItemBubble(hit, 'wrong', activeLang.wrongLabel, 1900);
        setPanelMsg(`That is ${hit.item.he} (${hit.item.en}) — tap 🌐 English if you want a clue hint!`, 'bad');
        renderSectionChipsBar();
        if (wrongClicksOnCurrent === 2 && hintStepOnCurrent === 0) {
          maybeShowStuckHintCue();
        }
        speakHebrew(spokenWord(hit.item), 220, undefined, hit.item.id);
      }
      return;
    }

    // ---------- Phase 8: 45s Speed Blitz Tap Handler ----------
    if (mode === 'blitz') {
      if (!blitzTimer || blitzSecondsLeft <= 0 || !blitzTarget) return;
      const isBlitzMatch = hit.item.id === blitzTarget.id ||
        stripNikud(hit.item.he).trim() === stripNikud(blitzTarget.he).trim();
      if (isBlitzMatch) {
        score += 1;
        blitzStreak += 1;
        if (blitzStreak > blitzBestStreakRun) blitzBestStreakRun = blitzStreak;
        markDiscovered(hit.item, 0);
        playCorrectSfx();
        showItemBubble(hit, 'correct', blitzStreak >= 3 ? `🔥 ${blitzStreak}!` : '⚡ +1!', 520);
        blitzTarget = nextBlitzTarget();
        if (blitzControls) updateBlitzHud();
        if (blitzTarget) {
          promptHe.innerHTML = `${activeLang.findPrefix} <span class="target-word">${blitzTarget.def || blitzTarget.he}</span>`;
          speakHebrew(spokenPrompt(blitzTarget), 70, undefined, `prompt_${blitzTarget.id}`);
        }
        setPanelMsg(`⚡ +1 ${hit.item.he} (${hit.item.en})`, 'good');
      } else {
        totalWrongClicks += 1;
        blitzStreak = 0;
        markDiscovered(hit.item, 0);
        playWrongSfx();
        showItemBubble(hit, 'wrong', activeLang.wrongLabel, 850);
        updateBlitzHud();
        setPanelMsg(`That's ${hit.item.he} (${hit.item.en}) — keep going!`, 'bad');
      }
      return;
    }

    // Seek & Find Mode
    const target = currentTarget();
    if (!target) return;

    const isCorrect = hit.item.id === target.id ||
      stripNikud(hit.item.he).trim() === stripNikud(target.he).trim();

    if (isCorrect) {
      hideCoachTip();
      lockedTransition = true;
      clearHint();
      const rec = ensureWordV2(scene.id, target.id);
      const prevStars = rec.stars;
      const cleanFirstTry = wrongClicksOnCurrent === 0 && hintStepOnCurrent === 0;
      let nextStars = prevStars;
      if (cleanFirstTry) {
        if (prevStars === 0) nextStars = 1;
        else if (prevStars === 1 && currentPromptStage === 'audio') nextStars = 2;
      }
      const earnedStar = !target.exploreOnly && nextStars > prevStars;
      recordWordProgress(target, nextStars, true, !cleanFirstTry);
      if (hit.item.id !== target.id) recordWordProgress(hit.item, nextStars, false, !cleanFirstTry);
      if (cleanFirstTry) score += 1;
      playCorrectSfx();

      const bubbleBadge = earnedStar
        ? (nextStars === 2 ? '⭐⭐ נָכוֹן!' : '⭐ נָכוֹן!')
        : activeLang.correctLabel;
      // Keep the bubble up until the spoken word finishes completely
      showItemBubble(hit, 'correct', bubbleBadge, 0);
      setPanelMsg(
        earnedStar
          ? `${nextStars === 2 ? '⭐⭐ Understood!' : '⭐ Recognized!'} ${hit.item.he} (${hit.item.en})`
          : `✓ ${hit.item.he} (${hit.item.en})`,
        'good'
      );

      let advanced = false;
      const advance = () => {
        if (advanced) return;
        advanced = true;
        setTimeout(() => {
          clearFeedback();
          lockedTransition = false;
          currentIdx += 1;
          if (currentIdx >= roundItems.length) {
            showWinModal();
          } else {
            prepareCurrentTurn();
            renderPrompt();
            maybeShowBook5Cue();
            speakCurrentTarget(120);
          }
        }, 550);
      };

      speakHebrew(spokenWord(hit.item), 260, advance, hit.item.id);
    } else {
      wrongClicksOnCurrent += 1;
      totalWrongClicks += 1;
      markDiscovered(hit.item); // Incidental learning counts too!
      playWrongSfx();
      showItemBubble(hit, 'wrong', activeLang.wrongLabel, 1900);

      // Progressive scaffolding on miss (never subtracts existing stars!)
      if (currentPromptStage === 'audio' && hintStepOnCurrent < 1) {
        hintStepOnCurrent = 1;
        renderPrompt();
      } else if (wrongClicksOnCurrent >= 2 && currentPromptStage !== 'full' && hintStepOnCurrent < 2) {
        hintStepOnCurrent = 2;
        renderPrompt();
      }

      setPanelMsg(`That is ${hit.item.he} (${hit.item.en}) — try again!`, 'bad');
      renderSectionChipsBar();
      if (wrongClicksOnCurrent === 2) {
        maybeShowStuckHintCue();
      }
      speakHebrew(spokenWord(hit.item), 220, undefined, hit.item.id);
    }
  });

  // ---------- Categories (Only unlocked categories are selectable for Find/Speak) ----------
  function renderCategories() {
    if (!catChips) return;
    const unlockedCats = getUnlockedCatSet(scene);
    // Drop any selected category that isn't unlocked in this scene
    Array.from(activeCats).forEach((cid) => {
      if (!unlockedCats.has(cid)) activeCats.delete(cid);
    });

    catChips.innerHTML = '';
    scene.categories.forEach((cat) => {
      const isAll = cat.id === 'all';
      const isUnlocked = isAll || unlockedCats.has(cat.id);
      const isActive = isAll ? activeCats.size === 0 : activeCats.has(cat.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-chip' + (isActive ? ' active' : '') + (isUnlocked ? '' : ' locked');
      btn.disabled = !isUnlocked;
      btn.setAttribute('aria-pressed', String(isActive));
      const count = isAll
        ? scene.items.filter((i) => !i.exploreOnly && unlockedCats.has(i.cat)).length
        : scene.items.filter((i) => i.cat === cat.id).length;
      btn.textContent = isUnlocked
        ? `${cat.icon} ${cat.labelEn} (${count})`
        : `🔒 ${cat.labelEn}`;
      btn.onclick = () => {
        if (!isUnlocked) return;
        if (isAll) {
          activeCats.clear();
        } else {
          if (activeCats.has(cat.id)) activeCats.delete(cat.id);
          else activeCats.add(cat.id);
          const unlockedNonAll = scene.categories.filter((c) => c.id !== 'all' && unlockedCats.has(c.id));
          if (activeCats.size >= unlockedNonAll.length) activeCats.clear();
        }
        renderCategories();
        restartCurrentModeRound();
      };
      catChips.appendChild(btn);
    });
  }

  // ---------- Phase 7: Auto-Cropped Visual Dictionary & Global Milestone Stickers ----------
  function getThumbBox(item) {
    const boxes = getItemBoxes(item);
    if (boxes.length <= 1) return boxes[0];
    const [x0, y0, w0, h0] = boxes[0];
    let minX = x0;
    let minY = y0;
    let maxX = x0 + w0;
    let maxY = y0 + h0;
    // Union touching parts of one object (e.g. broom handle + bristles),
    // while keeping separate repeated instances (e.g. two chairs / plates) focused on one crisp item!
    for (let i = 1; i < boxes.length; i++) {
      const [bx, by, bw, bh] = boxes[i];
      const touchesX = bx <= maxX + 1.5 && (bx + bw) >= minX - 1.5;
      const touchesY = by <= maxY + 1.5 && (by + bh) >= minY - 1.5;
      if (touchesX && touchesY) {
        minX = Math.min(minX, bx);
        minY = Math.min(minY, by);
        maxX = Math.max(maxX, bx + bw);
        maxY = Math.max(maxY, by + bh);
      }
    }
    return [minX, minY, maxX - minX, maxY - minY];
  }

  function buildThumbImgHtml(sc, item) {
    const [x, y, w, h] = getThumbBox(item);
    const aspect = (sc.width || 2000) / (sc.height || 1125);
    const wPhys = w * aspect;
    const hPhys = h;
    const sidePhys = Math.min(100, Math.max(7.5, Math.max(wPhys, hPhys) * 1.32));
    const cxPhys = (x + w / 2) * aspect;
    const cyPhys = y + h / 2;
    const leftPhys = Math.max(0, Math.min(100 * aspect - sidePhys, cxPhys - sidePhys / 2));
    const topPhys = Math.max(0, Math.min(100 - sidePhys, cyPhys - sidePhys / 2));
    const imgW = (((100 * aspect) / sidePhys) * 100).toFixed(2);
    const imgH = ((100 / sidePhys) * 100).toFixed(2);
    const imgL = (-(leftPhys / sidePhys) * 100).toFixed(2);
    const imgT = (-(topPhys / sidePhys) * 100).toFixed(2);
    return `<img class="book-thumb-img" src="${sc.image}" alt="${item.en}" loading="lazy" draggable="false" style="width:${imgW}%;height:${imgH}%;left:${imgL}%;top:${imgT}%;" /><span class="book-thumb-audio" aria-hidden="true">🔊</span>`;
  }

  function renderHubMilestones() {
    if (!hubMilestonesBar) return;
    const totalMastered = getTotalMasteredWords();
    hubMilestonesBar.innerHTML = '';
    MILESTONE_STICKERS.forEach((ms) => {
      const earned = totalMastered >= ms.need;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hub-ms-pill' + (earned ? ' earned' : '');
      btn.title = 'Open Visual Dictionary & Stickers';
      btn.innerHTML = `
        <span class="hub-ms-ico">${ms.icon}</span>
        <span class="hub-ms-meta">
          <div class="hub-ms-title">${ms.title} <span class="he" style="color:var(--green);">${ms.titleHe}</span></div>
          <div class="hub-ms-sub">${earned ? `✓ Sticker Earned! (${ms.need} ⭐⭐⭐)` : `${Math.min(totalMastered, ms.need)} / ${ms.need} ⭐⭐⭐ mastered`}</div>
        </span>`;
      btn.onclick = () => openBookModal();
      hubMilestonesBar.appendChild(btn);
    });
  }

  function renderBookModalContents() {
    const bookSc = scenes.find((s) => s.id === bookSceneId) || scene;
    const scState = ensureSceneV2(bookSc.id);
    const isItemFound = (it) => {
      const r = scState.words[it.id];
      return Boolean(r && (r.discovered > 0 || (Number(r.stars) || 0) > 0));
    };
    const getItemStars = (it) => {
      const r = scState.words[it.id];
      return Math.min(3, Number(r && r.stars) || 0);
    };

    const totalMastered = getTotalMasteredWords();
    const totalDiscoveredAll = getTotalDiscoveredWords();
    const totalWordsAll = scenes.reduce((acc, s) => acc + s.items.length, 0);
    const scFoundCount = bookSc.items.filter(isItemFound).length;
    const badges = getCategoryBadgesForScene(bookSc);
    const earnedBadgesCount = badges.filter((b) => b.earned).length;

    bookProgressText.textContent =
      `All Scenes: ${totalDiscoveredAll}/${totalWordsAll} discovered · ⭐ ${getTotalWorldStars()} stars · ⭐⭐⭐ ${totalMastered} mastered! ` +
      `Tap any discovered picture card below to hear its Hebrew pronunciation.`;

    if (milestonesTray) {
      milestonesTray.innerHTML = '';
      MILESTONE_STICKERS.forEach((ms) => {
        const earned = totalMastered >= ms.need;
        const pct = Math.min(100, Math.round((totalMastered / ms.need) * 100));
        const card = document.createElement('div');
        card.className = 'milestone-card' + (earned ? ' earned' : '');
        card.innerHTML = `
          <div class="ms-top">
            <div class="ms-sticker">${ms.icon}</div>
            <div>
              <div class="ms-name">${ms.title}</div>
              <div class="ms-he he">${ms.titleHe}</div>
            </div>
          </div>
          <div class="ms-prog">${earned ? `✓ Unlocked (${ms.need} ⭐⭐⭐)` : `${totalMastered} / ${ms.need} ⭐⭐⭐ mastered`}</div>
          <div class="badge-bar"><span style="width:${pct}%"></span></div>`;
        milestonesTray.appendChild(card);
      });
    }

    if (bookToolbar) {
      bookToolbar.innerHTML = '';
      const sceneTabs = document.createElement('div');
      sceneTabs.className = 'book-tab-group';
      scenes.forEach((sc) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'book-pill' + (sc.id === bookSc.id ? ' active' : '');
        const foundInSc = countDiscoveredForScene(sc);
        b.textContent = `${sc.icon} ${sc.titleEn} (${foundInSc}/${sc.items.length})`;
        b.onclick = () => {
          bookSceneId = sc.id;
          renderBookModalContents();
        };
        sceneTabs.appendChild(b);
      });

      const filterTabs = document.createElement('div');
      filterTabs.className = 'book-tab-group';
      [
        { id: 'all', label: `All (${bookSc.items.length})` },
        { id: 'found', label: `Found (${scFoundCount})` },
        { id: 'star1', label: '⭐+ Learning' },
        { id: 'star3', label: '⭐⭐⭐ Mastered' }
      ].forEach((f) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'book-pill' + (bookFilter === f.id ? ' active' : '');
        b.textContent = f.label;
        b.onclick = () => {
          bookFilter = f.id;
          renderBookModalContents();
        };
        filterTabs.appendChild(b);
      });

      bookToolbar.appendChild(sceneTabs);
      bookToolbar.appendChild(filterTabs);
    }

    if (badgesTray) {
      badgesTray.innerHTML = '';
      badges.forEach((b) => {
        const pct = b.total ? Math.round((b.found / b.total) * 100) : 0;
        const card = document.createElement('div');
        card.className = 'badge-card' + (b.earned ? ' earned' : '');
        card.innerHTML = `
          <div class="badge-ico">${b.earned ? '🏆' : b.cat.icon}</div>
          <div class="badge-title">${b.cat.labelEn}</div>
          <div class="badge-prog">${b.found}/${b.total} found · ⭐ ${b.starsSum} · ${earnedBadgesCount ? `${b.mastered}👑` : `${b.mastered}👑`}</div>
          <div class="badge-bar"><span style="width:${pct}%"></span></div>`;
        badgesTray.appendChild(card);
      });
    }

    bookBody.innerHTML = '';
    let totalShown = 0;
    bookSc.categories.filter((c) => c.id !== 'all').forEach((cat) => {
      const allCatItems = bookSc.items.filter((i) => i.cat === cat.id);
      const foundCount = allCatItems.filter(isItemFound).length;
      const items = allCatItems.filter((it) => {
        const f = isItemFound(it);
        const s = getItemStars(it);
        if (bookFilter === 'found') return f;
        if (bookFilter === 'star1') return s >= 1;
        if (bookFilter === 'star3') return s >= 3;
        return true;
      });
      if (!items.length) return;
      totalShown += items.length;

      const sec = document.createElement('div');
      sec.className = 'book-cat';
      sec.innerHTML = `<h3>${cat.icon} ${cat.labelEn} — <span class="he">${cat.labelHe}</span> (${foundCount}/${allCatItems.length})</h3>`;
      const grid = document.createElement('div');
      grid.className = 'book-grid';

      items.forEach((it) => {
        const isFound = isItemFound(it);
        const lvl = getItemStars(it);
        const starsLabel = !isFound
          ? ''
          : (it.exploreOnly
              ? '☆ Bonus'
              : (lvl >= 3 ? '⭐⭐⭐' : (lvl === 2 ? '⭐⭐' : (lvl === 1 ? '⭐' : '☆ Discovered'))));
        const tierClass = !isFound
          ? 'locked'
          : (lvl >= 3 ? 'mastered' : (lvl === 2 ? 'star2' : (lvl === 1 ? 'star1' : 'found')));

        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = `book-tile ${tierClass}`;
        tile.disabled = !isFound;
        tile.innerHTML = isFound
          ? `<div class="book-thumb">${buildThumbImgHtml(bookSc, it)}</div>` +
            `<div class="book-he he">${it.he}</div>` +
            `<div class="book-en">${it.en}</div>` +
            `<div class="book-stars">${starsLabel}</div>`
          : `<div class="book-thumb locked-thumb" aria-hidden="true"><span>?</span></div>` +
            `<div class="book-he">?</div>` +
            `<div class="book-en">Not found yet</div>`;
        tile.onclick = () => {
          if (!isFound) return;
          ensureAudio();
          speakHebrew(spokenWord(it), 0, undefined, it.id);
        };
        grid.appendChild(tile);
      });
      sec.appendChild(grid);
      bookBody.appendChild(sec);
    });

    if (totalShown === 0) {
      bookBody.innerHTML = `<p style="text-align:center;color:#64748b;font-weight:700;padding:24px 0;">No words in this filter yet — keep exploring and playing!</p>`;
    }
  }

  function openBookModal() {
    hideCoachTip();
    bookSceneId = scene.id;
    renderBookModalContents();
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
    const isPhoneLayout = window.innerWidth <= 760;

    // Always preserve exact 16:9 aspect ratio (zero stretching!) and NEVER upscale past original natW x natH at 100%
    let bw;
    let bh;
    if (isPhoneLayout && (sw / sh) < aspect) {
      // Phone layout: fill stage height (up to natH) at true aspect ratio & pan sideways
      bh = Math.min(sh, natH);
      bw = bh * aspect;
    } else {
      // Desktop (>760px) or wide landscape: contain full scene inside left stage without exceeding natW x natH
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
    hideCoachTip();
    if (!gameView || gameView.classList.contains('active')) {
      measureAndFitCamera(false);
    }
  });

  function syncModeButtons() {
    hideCoachTip();
    if (modeSeekBtn) modeSeekBtn.classList.toggle('active', mode === 'seek');
    if (modeExploreBtn) modeExploreBtn.classList.toggle('active', mode === 'explore');
    if (modeSpeakBtn) modeSpeakBtn.classList.toggle('active', mode === 'speak');
    if (modeDetectiveBtn) modeDetectiveBtn.classList.toggle('active', mode === 'detective');
    if (modeBlitzBtn) modeBlitzBtn.classList.toggle('active', mode === 'blitz');
    if (mModeSeekBtn) mModeSeekBtn.classList.toggle('active', mode === 'seek');
    if (mModeExploreBtn) mModeExploreBtn.classList.toggle('active', mode === 'explore');
    if (mModeSpeakBtn) mModeSpeakBtn.classList.toggle('active', mode === 'speak');
    if (mModeDetectiveBtn) mModeDetectiveBtn.classList.toggle('active', mode === 'detective');
    if (mModeBlitzBtn) mModeBlitzBtn.classList.toggle('active', mode === 'blitz');
  }

  function syncMobileModePills() {
    syncModeButtons();
  }

  // ---------- Buttons ----------
  modeSeekBtn.onclick = () => {
    stopBlitzTimer();
    stopListening();
    clearSpeakSpotlight();
    mode = 'seek';
    syncModeButtons();
    startNewRound();
  };
  modeExploreBtn.onclick = () => {
    stopBlitzTimer();
    stopListening();
    stopActiveAudio();
    clearSpeakSpotlight();
    mode = 'explore';
    syncModeButtons();
    clearHint();
    clearFeedback();
    renderPrompt();
  };
  if (modeSpeakBtn) {
    modeSpeakBtn.onclick = () => {
      stopBlitzTimer();
      mode = 'speak';
      syncModeButtons();
      startSpeakRound();
    };
  }
  if (modeDetectiveBtn) {
    modeDetectiveBtn.onclick = () => {
      ensureAudio();
      if (!canEnterDetective(true)) return;
      stopBlitzTimer();
      stopListening();
      clearSpeakSpotlight();
      mode = 'detective';
      syncModeButtons();
      startDetectiveRound();
    };
  }
  if (modeBlitzBtn) {
    modeBlitzBtn.onclick = () => {
      ensureAudio();
      stopBlitzTimer();
      stopListening();
      clearSpeakSpotlight();
      mode = 'blitz';
      syncModeButtons();
      startBlitzRound();
    };
  }
  if (detectiveEnBtn) {
    detectiveEnBtn.onclick = () => {
      if (mode !== 'detective' || lockedTransition) return;
      const c = currentClue();
      if (!c) return;
      ensureAudio();
      usedEnOnCurrent = true;
      renderPrompt();
      speakEnglish(c.en, 0, undefined, true);
    };
  }
  if (detectiveHintBtn) detectiveHintBtn.onclick = showDetectiveSpotlightHint;
  if (detectiveNewBtn) detectiveNewBtn.onclick = startDetectiveRound;
  if (blitzRestartBtn) blitzRestartBtn.onclick = startBlitzRound;
  if (blitzStopBtn) {
    blitzStopBtn.onclick = () => {
      if (mode === 'blitz') finishBlitzRound();
    };
  }
  if (micBtn) micBtn.onclick = startMicListening;
  if (speakRevealBtn) {
    speakRevealBtn.onclick = () => {
      const t = currentTarget();
      if (!t) return;
      ensureAudio();
      showItemBubble({ item: t, box: getPrimaryBox(t) }, 'explore', '', 2200);
      speakHebrew(spokenWord(t), 40, undefined, t.id);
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
    hideCoachTip();
    syncMobileModePills();
    if (menuModal) menuModal.classList.add('on');
  };
  if (openMenuBtn) openMenuBtn.onclick = openMenu;
  if (bottomMenuBtn) bottomMenuBtn.onclick = openMenu;
  if (hubMenuBtn) hubMenuBtn.onclick = openMenu;
  if (hubHelpBtn) hubHelpBtn.onclick = () => openGuideModal(0);
  if (gameHelpBtn) gameHelpBtn.onclick = () => openGuideModal(0);
  if (mHelpBtn) {
    mHelpBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      openGuideModal(0);
    };
  }
  if (guideClose) guideClose.onclick = closeGuideModal;
  if (guideModal) guideModal.onclick = (e) => { if (e.target === guideModal) closeGuideModal(); };
  if (guidePrevBtn) {
    guidePrevBtn.onclick = () => {
      guideSlideIdx = Math.max(0, guideSlideIdx - 1);
      renderGuideSlide();
    };
  }
  if (guideNextBtn) {
    guideNextBtn.onclick = () => {
      const slides = guideModal ? guideModal.querySelectorAll('.guide-slide') : [];
      if (guideSlideIdx < (slides.length || 3) - 1) {
        guideSlideIdx += 1;
        renderGuideSlide();
      } else {
        closeGuideModal();
      }
    };
  }
  if (guideDots) {
    guideDots.querySelectorAll('.guide-dot').forEach((dot) => {
      dot.onclick = () => {
        guideSlideIdx = Number(dot.dataset.dot) || 0;
        renderGuideSlide();
      };
    });
  }
  if (coachOkBtn) coachOkBtn.onclick = hideCoachTip;
  if (sectionHudBtn) {
    sectionHudBtn.onclick = () => {
      openMenu();
      if (sectionsGroup) sectionsGroup.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }
  if (parentUnlockToggle) {
    parentUnlockToggle.onchange = () => {
      v2State.parentUnlockAll = parentUnlockToggle.checked;
      saveV2State();
      checkUnlocks(true);
      renderHub();
      if (gameView && gameView.classList.contains('active')) {
        restartCurrentModeRound();
      }
    };
  }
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
  if (mModeDetectiveBtn) {
    mModeDetectiveBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (hubView && hubView.classList.contains('active')) enterSceneFromHub(scene, 'detective');
      else if (modeDetectiveBtn) modeDetectiveBtn.click();
    };
  }
  if (mModeBlitzBtn) {
    mModeBlitzBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      if (hubView && hubView.classList.contains('active')) enterSceneFromHub(scene, 'blitz');
      else if (modeBlitzBtn) modeBlitzBtn.click();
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
      restartCurrentModeRound();
    };
  }
  if (mBackMapBtn) {
    mBackMapBtn.onclick = () => {
      if (menuModal) menuModal.classList.remove('on');
      exitToHub();
    };
  }
  if (toggleFoundDotsBtn) {
    toggleFoundDotsBtn.onclick = () => {
      showExploreFound = !showExploreFound;
      renderPrompt();
    };
  }
  if (exploreBookBtn) exploreBookBtn.onclick = openBookModal;

  speakTargetBtn.onclick = () => {
    if (lockedTransition) return;
    ensureAudio();
    if (mode === 'seek') speakCurrentTarget(0);
    else if (mode === 'detective') speakCurrentClue(0);
    else if (mode === 'blitz' && blitzTarget) speakHebrew(spokenPrompt(blitzTarget), 0, undefined, `prompt_${blitzTarget.id}`);
    else if (mode === 'speak') speakHebrew(activeLang.whatIsThis, 0, undefined, 'what_is_this');
    else if (lastExploredItem) speakHebrew(spokenWord(lastExploredItem), 0, undefined, lastExploredItem.id);
    else speakHebrew(activeLang.explorePrompt, 0, undefined, 'explore_prompt');
  };
  hintBtn.onclick = showHint;
  newRoundBtn.onclick = startNewRound;
  bookBtn.onclick = openBookModal;
  bookClose.onclick = () => bookModal.classList.remove('on');
  bookModal.onclick = (e) => { if (e.target === bookModal) bookModal.classList.remove('on'); };

  winClose.onclick = () => winModal.classList.remove('on');
  winModal.onclick = (e) => { if (e.target === winModal) winModal.classList.remove('on'); };
  winAgainBtn.onclick = () => {
    winModal.classList.remove('on');
    if (mode === 'speak') startSpeakRound();
    else if (mode === 'detective') startDetectiveRound();
    else if (mode === 'blitz') startBlitzRound();
    else startNewRound();
  };
  winExploreBtn.onclick = () => { winModal.classList.remove('on'); modeExploreBtn.click(); };
  if (winMapBtn) winMapBtn.onclick = () => { winModal.classList.remove('on'); exitToHub(); };

  // ---------- Profile Bar ----------
  function switchToActiveProfile() {
    hideCoachTip();
    v2State = loadV2State();
    discovered = loadDiscovered();
    mastery = loadMastery();
    checkUnlocks(true);
    updateBookBadge();
    updateStarPills();
    renderProfileBar();
    renderHub();
    if (gameView && gameView.classList.contains('active')) {
      stopBlitzTimer();
      if (mode !== 'explore') {
        restartCurrentModeRound();
        return;
      }
    }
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
    renderHubMilestones();
    const worldStars = getTotalWorldStars();
    scenes.forEach((sc) => {
      const unlocked = isSceneUnlocked(sc);
      const req = Number(sc.worldUnlockStars) || 0;
      const found = countDiscoveredForScene(sc);
      const scStars = getSceneStarsTotal(sc);
      const scMaxStars = getSceneMaxStars(sc);
      const unlockedSecCount = getUnlockedSections(sc).length;
      const totalSecCount = (sc.sections || []).length;
      const progPct = unlocked
        ? (scMaxStars ? Math.round((scStars / scMaxStars) * 100) : 0)
        : Math.min(100, Math.round((worldStars / Math.max(1, req)) * 100));

      const card = document.createElement('div');
      card.className = 'hub-card' + (unlocked ? '' : ' locked');
      card.innerHTML = `
        <div class="hub-card-thumb">
          <img src="${sc.image}" alt="${sc.titleEn}" />
          ${unlocked ? '' : `
            <div class="hub-lock-overlay">
              <div class="hub-lock-ico">🔒</div>
              <div class="hub-lock-txt">Earn ${Math.max(0, req - worldStars)} more ⭐ to unlock!</div>
            </div>`}
        </div>
        <div class="hub-card-body">
          <div class="hub-card-head">
            <h3>${sc.icon} ${sc.titleEn}</h3>
            <span class="hub-card-he he">${sc.titleHe}</span>
          </div>
          <div class="hub-card-meta">
            ${unlocked
              ? `⭐ ${scStars}/${scMaxStars} · 🗺️ ${unlockedSecCount}/${totalSecCount} sections · 📒 ${found}/${sc.items.length}`
              : `Requires ⭐ ${req} in World 1 (you have ⭐ ${worldStars})`}
          </div>
          <div class="hub-prog-bar"><span style="width:${progPct}%"></span></div>
          <button class="hub-play-btn" type="button" ${unlocked ? '' : 'disabled'}>
            ${unlocked ? '▶ Play Scene' : `🔒 ${worldStars} / ${req} ⭐`}
          </button>
        </div>`;
      if (unlocked) {
        card.onclick = () => enterSceneFromHub(sc, 'seek');
      }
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
    lastExploredItem = null;
    activeExploreSecId = null;
    activeCats.clear();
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

    let targetMode = startMode || 'seek';
    if (targetMode === 'detective' && !canEnterDetective(true)) {
      targetMode = 'seek';
    }
    mode = targetMode;
    syncModeButtons();

    // Start round synchronously inside user's tap gesture!
    if (mode === 'seek') startNewRound();
    else if (mode === 'speak') startSpeakRound();
    else if (mode === 'detective') startDetectiveRound();
    else if (mode === 'blitz') startBlitzRound();
    else {
      stopBlitzTimer();
      clearFeedback();
      clearHint();
      renderPrompt();
    }
  }

  function exitToHub() {
    hideCoachTip();
    stopBlitzTimer();
    stopListening();
    clearFeedback();
    clearHint();
    clearSpeakSpotlight();
    stopActiveAudio();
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
    stopBlitzTimer();
    stopListening();
    clearSpeakSpotlight();
    scene = nextScene;
    activeCats.clear();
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
    if (mode !== 'explore') restartCurrentModeRound();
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
    if (mode === 'seek' && !lockedTransition && hintStepOnCurrent === 0 && wrongClicksOnCurrent === 0) {
      currentPromptStage = computePromptStage(currentTarget());
    }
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
  if (!v2State.guideSeen) {
    openGuideModal(0);
  }
})();

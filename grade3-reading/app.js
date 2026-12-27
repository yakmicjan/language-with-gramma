(function () {
  const { data, storage, audio, heDict, heRoots } = window.G3R;
  const $ = (id) => document.getElementById(id);

  // ==========================================================
  // State (with per-profile results, badges, and flashcards!)
  // ==========================================================
  let settings = storage.loadSettings();
  let customStories = storage.loadCustomStories();
  let profiles = storage.loadProfiles();
  let activeProfileId = storage.getActiveProfileId(profiles);
  audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);

  function getActiveProfile() {
    let p = profiles.find((x) => x.id === activeProfileId);
    if (!p) {
      p = profiles[0];
      activeProfileId = p.id;
    }
    return p;
  }

  function saveAllProfiles() {
    storage.saveProfiles(profiles);
  }

  let activeThemeTag = 'All';
  let activeStory = null;
  let storyNikudotOn = true; // per-story toggle, initialized from settings.showNikudot
  let currentStep = 'read';
  let popoverWordObj = null; // { word, lang, def }

  // Flashcards view state
  let fcLangFilter = 'all';
  let fcIndex = 0;
  let fcOrderIds = [];

  // Active session tracking (so Parents can inspect EVERY detail!)
  let session = null;
  let gateAnswer = 0;
  let dragSrcIdx = null;

  // ==========================================================
  // DOM
  // ==========================================================
  const dom = {
    homeLogoBtn: $('homeLogoBtn'),
    flashcardsNavBtn: $('flashcardsNavBtn'),
    flashcardCountChip: $('flashcardCountChip'),
    badgesBtn: $('badgesBtn'),
    badgeCountChip: $('badgeCountChip'),
    parentsBtn: $('parentsBtn'),
    profileChipsRow: $('profileChipsRow'),
    addProfileBtn: $('addProfileBtn'),
    addProfileModal: $('addProfileModal'),
    closeAddProfileBtn: $('closeAddProfileBtn'),
    addProfileForm: $('addProfileForm'),
    newProfileNameInput: $('newProfileNameInput'),

    libraryView: $('libraryView'),
    workspaceView: $('workspaceView'),
    flashcardsView: $('flashcardsView'),
    themeFilterRow: $('themeFilterRow'),
    storyGrid: $('storyGrid'),

    fcBackBtn: $('fcBackBtn'),
    fcShuffleBtn: $('fcShuffleBtn'),
    fcTitle: $('fcTitle'),
    fcSub: $('fcSub'),
    fcEmptyState: $('fcEmptyState'),
    fcGoReadBtn: $('fcGoReadBtn'),
    fcActiveWrap: $('fcActiveWrap'),
    flashcardEl: $('flashcardEl'),
    fcLangTag: $('fcLangTag'),
    fcFrontWord: $('fcFrontWord'),
    fcBackDef: $('fcBackDef'),
    fcBackRoot: $('fcBackRoot'),
    fcBackStory: $('fcBackStory'),
    fcPrevBtn: $('fcPrevBtn'),
    fcNextBtn: $('fcNextBtn'),
    fcCounter: $('fcCounter'),
    fcHearBtn: $('fcHearBtn'),
    fcHearDefBtn: $('fcHearDefBtn'),
    fcRemoveBtn: $('fcRemoveBtn'),
    fcDeckList: $('fcDeckList'),

    backToLibraryBtn: $('backToLibraryBtn'),
    nikudotToggleBtn: $('nikudotToggleBtn'),
    readAloudBtn: $('readAloudBtn'),

    storyBanner: $('storyBanner'),
    wsIcon: $('wsIcon'),
    wsTitle: $('wsTitle'),
    wsSubtitle: $('wsSubtitle'),
    wsTags: $('wsTags'),

    storyPaper: $('storyPaper'),
    tappedWordsCounter: $('tappedWordsCounter'),
    toQuizBtn: $('toQuizBtn'),

    quizProgressFill: $('quizProgressFill'),
    quizCard: $('quizCard'),
    quizQNum: $('quizQNum'),
    quizSkillChip: $('quizSkillChip'),
    quizHearQBtn: $('quizHearQBtn'),
    quizPrompt: $('quizPrompt'),
    quizChoices: $('quizChoices'),
    evidencePromptBox: $('evidencePromptBox'),
    evidenceHintBtn: $('evidenceHintBtn'),
    evidenceHintText: $('evidenceHintText'),
    quizFeedback: $('quizFeedback'),
    nextQuestionBtn: $('nextQuestionBtn'),
    referenceStoryBody: $('referenceStoryBody'),

    scrambleList: $('scrambleList'),
    scrambleFeedback: $('scrambleFeedback'),
    scrambleAttemptsText: $('scrambleAttemptsText'),
    checkScrambleBtn: $('checkScrambleBtn'),
    toSummaryBtn: $('toSummaryBtn'),

    summaryHeadline: $('summaryHeadline'),
    summarySub: $('summarySub'),
    summaryStatsGrid: $('summaryStatsGrid'),
    newBadgesBox: $('newBadgesBox'),
    summaryBackBtn: $('summaryBackBtn'),
    summaryRereadBtn: $('summaryRereadBtn'),

    wordPopover: $('wordPopover'),
    wpWord: $('wpWord'),
    wpDef: $('wpDef'),
    wpRootInfo: $('wpRootInfo'),
    wpHearBtn: $('wpHearBtn'),
    wpHearDefBtn: $('wpHearDefBtn'),
    wpFlashBtn: $('wpFlashBtn'),
    wpCloseBtn: $('wpCloseBtn'),

    badgesModal: $('badgesModal'),
    badgesSub: $('badgesSub'),
    badgesGrid: $('badgesGrid'),
    stickersGrid: $('stickersGrid'),
    rewardTabBadges: $('rewardTabBadges'),
    rewardTabStickers: $('rewardTabStickers'),
    closeBadgesBtn: $('closeBadgesBtn'),

    parentGateModal: $('parentGateModal'),
    gateQuestion: $('gateQuestion'),
    gateChoices: $('gateChoices'),
    gateFeedback: $('gateFeedback'),
    closeGateBtn: $('closeGateBtn'),

    parentModal: $('parentModal'),
    closeParentBtn: $('closeParentBtn'),
    reportKpis: $('reportKpis'),
    skillBreakdownBox: $('skillBreakdownBox'),
    resultsLog: $('resultsLog'),
    printReportBtn: $('printReportBtn'),
    clearResultsBtn: $('clearResultsBtn'),

    toggleDefaultNikudot: $('toggleDefaultNikudot'),
    toggleVocabHints: $('toggleVocabHints'),
    toggleAutoReadDefs: $('toggleAutoReadDefs'),
    voiceStatusLine: $('voiceStatusLine'),
    enVoiceSelect: $('enVoiceSelect'),
    heVoiceSelect: $('heVoiceSelect'),
    testEnBtn: $('testEnBtn'),
    testHeBtn: $('testHeBtn'),
    heVoiceTip: $('heVoiceTip'),

    customStoryForm: $('customStoryForm'),
    csTitle: $('csTitle'),
    csLang: $('csLang'),
    csGrade: $('csGrade'),
    csBody: $('csBody'),
    csQuestion: $('csQuestion'),
    csAnswer: $('csAnswer'),
    csDistractors: $('csDistractors'),
    csFeedback: $('csFeedback'),
    customStoriesList: $('customStoriesList')
  };

  // ==========================================================
  // Helpers
  // ==========================================================
  function getAllStories() {
    return [...data.STORIES, ...customStories];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stripPunct(w) {
    return (w || '').replace(/^[“”"'„(\[—–]+|[“”"'.,!?;:)\[\]—–]+$/g, '').trim();
  }

  function stripNiqqud(text) {
    return (text || '').replace(/[\u0591-\u05C7]/g, '');
  }

  function flashcardKey(word, lang, verbFam) {
    if (lang === 'he' && verbFam) return `root:${verbFam.root}`;
    return lang === 'he' ? stripNiqqud(word) : word.toLowerCase();
  }

  function lookupWordDef(word, lang, vocab) {
    if (!word) return null;
    if (lang === 'he' && heDict) {
      return heDict.lookupHebrew(word, vocab);
    }
    if (!vocab) return null;
    return vocab[word] || vocab[word.toLowerCase()] || null;
  }

  function renderProfileBar() {
    dom.profileChipsRow.innerHTML = '';
    profiles.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `profile-chip ${p.id === activeProfileId ? 'active' : ''}`;
      const initial = (p.name || 'R').trim().charAt(0).toUpperCase();
      btn.innerHTML = `<span class="profile-avatar" style="background:${p.color}">${initial}</span><span>${p.name}</span>`;
      btn.addEventListener('click', () => switchProfile(p.id));
      dom.profileChipsRow.appendChild(btn);
    });
  }

  function switchProfile(id) {
    if (id === activeProfileId) return;
    audio.playClick();
    activeProfileId = id;
    storage.setActiveProfileId(id);
    fcIndex = 0;
    fcOrderIds = [];
    renderProfileBar();
    updateBadgeCount();
    renderLibrary();
    if (dom.flashcardsView.classList.contains('active')) {
      renderFlashcardsView();
    }
    if (!dom.parentModal.classList.contains('hidden')) {
      renderParentDashboard();
    }
    if (!dom.badgesModal.classList.contains('hidden')) {
      openBadgesModal();
    }
  }

  function getStoryParagraphs(story) {
    if (story.lang === 'he' && !storyNikudotOn) {
      return story.paragraphsPlain || story.paragraphs.map(stripNiqqud);
    }
    return story.paragraphs;
  }

  function getStoryTitle(story) {
    if (story.lang === 'he' && !storyNikudotOn) {
      return story.titlePlain || stripNiqqud(story.title);
    }
    return story.title;
  }

  function getStorySubtitle(story) {
    if (story.lang === 'he' && !storyNikudotOn) {
      return story.subtitlePlain || stripNiqqud(story.subtitle || '');
    }
    return story.subtitle || '';
  }

  function getScrambleItems(story) {
    if (story.lang === 'he' && !storyNikudotOn) {
      return story.scramblePlain || (story.scramble || []).map(stripNiqqud);
    }
    return story.scramble || [];
  }

  function tagClass(tag) {
    const t = tag.toLowerCase();
    if (t.includes('chumash')) return 'chumash';
    if (t.includes('navi')) return 'navi';
    if (t.includes('jewish')) return 'jewish';
    if (t.includes('animal')) return 'animals';
    if (t.includes('funny')) return 'funny';
    if (t.includes('mystery')) return 'mystery';
    if (t.includes('adventure')) return 'adventure';
    return '';
  }

  function updateBadgeCount() {
    const p = getActiveProfile();
    const sLen = (p.stickers || []).length;
    dom.badgeCountChip.textContent = `${p.badges.length}🏅 ${sLen}✨`;
    dom.flashcardCountChip.textContent = `${p.flashcards.length}`;
  }

  function hidePopover() {
    dom.wordPopover.classList.add('hidden');
  }

  // ==========================================================
  // Library View
  // ==========================================================
  function renderThemeFilters() {
    const tags = ['All', 'Chumash', 'Navi', 'Jewish', 'Animals', 'Funny', 'Mystery', 'Adventure', 'Custom'];
    dom.themeFilterRow.innerHTML = '';
    tags.forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tag-chip-btn ${activeThemeTag === tag ? 'active' : ''}`;
      btn.textContent = tag === 'All' ? 'All Themes' : tag;
      btn.addEventListener('click', () => {
        audio.playClick();
        activeThemeTag = tag;
        renderThemeFilters();
        renderLibrary();
      });
      dom.themeFilterRow.appendChild(btn);
    });
  }

  function syncLangFilterButtons() {
    document.querySelectorAll('#libraryLangFilter .seg-btn, #parentLangFilter .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === settings.langFilter);
    });
    document.querySelectorAll('#libraryGradeFilter .seg-btn, #parentGradeFilter .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.grade === String(settings.gradeFilter || 'all'));
    });
  }

  function renderLibrary() {
    syncLangFilterButtons();
    const completedIds = new Set(getActiveProfile().results.map((r) => r.storyId));
    const gFilter = String(settings.gradeFilter || 'all');
    const filtered = getAllStories().filter((s) => {
      const sg = String(s.grade !== undefined ? s.grade : 3);
      if (gFilter !== 'all' && sg !== gFilter) return false;
      if (settings.langFilter !== 'both' && s.lang !== settings.langFilter) return false;
      if (activeThemeTag !== 'All' && !(s.tags || []).includes(activeThemeTag)) return false;
      return true;
    });

    dom.storyGrid.innerHTML = '';
    if (filtered.length === 0) {
      dom.storyGrid.innerHTML = `<p class="soft-status" style="grid-column:1/-1;text-align:center;padding:30px">No stories match this filter yet — try "All Levels" or "All Themes"!</p>`;
      return;
    }

    filtered.forEach((story) => {
      const isDone = completedIds.has(story.id);
      const gradeNum = story.grade !== undefined ? story.grade : 3;
      const gradeLabel = story.lang === 'he'
        ? (gradeNum === 0 ? 'א׳ מוּקְדָּם' : gradeNum === 1 ? 'כְּתָה א׳' : gradeNum === 2 ? 'כְּתָה ב׳' : 'כְּתָה ג׳')
        : (gradeNum === 0 ? 'Starter' : `Grade ${gradeNum}`);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `story-card ${story.lang === 'he' ? 'sc-card-he' : ''}`;
      const tagsHtml = (story.tags || []).map((t) => `<span class="sc-tag ${tagClass(t)}">${t}</span>`).join('');
      card.innerHTML = `
        <div class="sc-cover" style="background:${story.coverBg || 'linear-gradient(135deg,#c7d2fe,#fde68a)'}">
          <span class="sc-lang-badge">${story.lang === 'he' ? 'עברית' : 'English'}</span>
          <span class="sc-grade-badge g${gradeNum}">${gradeLabel}</span>
          ${isDone ? '<span class="sc-done-badge">✓ Done</span>' : ''}
          <span>${story.icon || '📘'}</span>
        </div>
        <div class="sc-body">
          <h3 class="sc-title">${story.title}</h3>
          <p class="sc-sub">${story.subtitle || story.level || ''}</p>
          <div class="sc-tags">${tagsHtml}</div>
        </div>
      `;
      card.addEventListener('click', () => openStory(story));
      dom.storyGrid.appendChild(card);
    });
  }

  // ==========================================================
  // Workspace & Stepper
  // ==========================================================
  function openStory(story) {
    audio.stop();
    hidePopover();
    audio.playClick();

    activeStory = story;
    storyNikudotOn = settings.showNikudot;

    const scrambleSrc = getScrambleItems(story);
    session = {
      storyId: story.id,
      title: story.title,
      grade: story.grade !== undefined ? story.grade : 3,
      lang: story.lang,
      usedNikudot: story.lang === 'he' ? storyNikudotOn : null,
      startedAt: new Date().toISOString(),
      tappedWords: [],
      quizIdx: 0,
      quizAnswers: [], // { qId, skill, prompt, firstTryCorrect, attempts, missedText }
      quizCurrentAttempts: 0,
      quizQuestionDone: false,
      scrambleOrder: shuffle(scrambleSrc.map((_, i) => i)),
      scrambleAttempts: 0,
      scrambleSolved: scrambleSrc.length < 2,
      saved: false
    };

    dom.libraryView.classList.remove('active');
    dom.flashcardsView.classList.remove('active');
    dom.workspaceView.classList.add('active');
    document.querySelectorAll('.step-pill').forEach((btn) => btn.classList.remove('done'));
    dom.scrambleAttemptsText.textContent = 'Put them in order, then check!';
    dom.scrambleFeedback.classList.add('hidden');

    renderStoryHeader();
    renderReadStep();
    renderReferenceStory(false);
    setStep('read');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderStoryHeader() {
    const s = activeStory;
    dom.storyBanner.style.background = s.coverBg || 'linear-gradient(135deg,#c7d2fe,#fde68a)';
    dom.storyBanner.classList.toggle('is-he', s.lang === 'he');
    dom.wsIcon.textContent = s.icon || '📘';
    dom.wsTitle.textContent = getStoryTitle(s);
    dom.wsSubtitle.textContent = `${getStorySubtitle(s)}${s.level ? ' • ' + s.level : ''}`;
    dom.wsTags.innerHTML = (s.tags || [])
      .map((t) => `<span class="sc-tag ${tagClass(t)}">${t}</span>`)
      .join('');

    // Hebrew nikudot toggle visibility
    if (s.lang === 'he') {
      dom.nikudotToggleBtn.classList.remove('hidden');
      dom.nikudotToggleBtn.classList.toggle('off', !storyNikudotOn);
      dom.nikudotToggleBtn.textContent = storyNikudotOn ? 'עִם נִקּוּד (Vowels ON)' : 'בלי ניקוד (Vowels OFF)';
    } else {
      dom.nikudotToggleBtn.classList.add('hidden');
    }
  }

  function setStep(stepName) {
    audio.stop();
    hidePopover();
    dom.readAloudBtn.textContent = '🔊 Read Aloud';
    dom.readAloudBtn.classList.remove('playing');

    currentStep = stepName;
    const stepMap = {
      read: 'stepRead',
      quiz: 'stepQuiz',
      scramble: 'stepScramble',
      summary: 'stepSummary'
    };

    document.querySelectorAll('.step-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.step === stepName);
    });
    Object.keys(stepMap).forEach((k) => {
      $(stepMap[k]).classList.toggle('active', k === stepName);
    });

    if (stepName === 'quiz') renderQuizStep();
    if (stepName === 'scramble') renderScrambleStep();
    if (stepName === 'summary') renderSummaryStep();
  }

  // ==========================================================
  // Step 1: Interactive Read-Along Story
  // ==========================================================
  function renderReadStep() {
    const s = activeStory;
    const paragraphs = getStoryParagraphs(s);
    const vocab = s.vocab || {};

    dom.storyPaper.className = `story-paper font-${settings.fontScale} ${s.lang === 'he' ? 'is-he' : ''}`;
    dom.storyPaper.innerHTML = '';

    paragraphs.forEach((pText, pIdx) => {
      const pEl = document.createElement('p');
      pEl.className = 'story-p';
      pEl.dataset.pIdx = String(pIdx);

      const words = pText.split(/\s+/);
      words.forEach((w, wIdx) => {
        const clean = stripPunct(w);
        const def = lookupWordDef(clean, s.lang, vocab);

        const span = document.createElement('span');
        span.className = 'w-token';
        // Underline English vocab words; keep Hebrew clean so nikudot stay super readable
        if (def && s.lang === 'en' && settings.showVocabHints) span.classList.add('has-vocab');
        span.textContent = w;
        span.addEventListener('click', (ev) => {
          ev.stopPropagation();
          handleWordTap(clean, def, span);
        });
        pEl.appendChild(span);
        if (wIdx < words.length - 1) pEl.appendChild(document.createTextNode(' '));
      });

      dom.storyPaper.appendChild(pEl);
    });

    dom.tappedWordsCounter.textContent = `${session.tappedWords.length} ${session.tappedWords.length === 1 ? 'word' : 'words'} explored`;
  }

  function syncPopoverFlashBtn() {
    if (!popoverWordObj) return;
    const p = getActiveProfile();
    const key = flashcardKey(popoverWordObj.word, popoverWordObj.lang, popoverWordObj.verbFam);
    const exists = p.flashcards.some((c) => c.id === key);
    dom.wpFlashBtn.classList.toggle('in-deck', exists);
    dom.wpFlashBtn.textContent = exists
      ? '✓ In Deck (Remove)'
      : (popoverWordObj.verbFam ? '＋ Add Root Card' : '＋ Add to Cards');
  }

  function handleWordTap(word, def, spanEl) {
    if (!word) return;
    document.querySelectorAll('.w-token.word-active').forEach((el) => el.classList.remove('word-active'));
    spanEl.classList.add('word-active');

    const hasRealDef = Boolean(def);
    if (hasRealDef && settings.autoReadDefinitions !== false) {
      audio.speakWordAndDefinition(word, activeStory.lang, def);
    } else {
      audio.speakOnce(word, activeStory.lang, activeStory.lang === 'he' ? 0.8 : 0.88);
    }

    if (!session.tappedWords.includes(word)) {
      session.tappedWords.push(word);
      dom.tappedWordsCounter.textContent = `${session.tappedWords.length} ${session.tappedWords.length === 1 ? 'word' : 'words'} explored`;
    }

    const displayDef = def || (activeStory.lang === 'he' ? 'Click "Hear" to listen again!' : 'Tap "Hear" to practice saying it!');
    const verbFam = (activeStory.lang === 'he' && heRoots) ? heRoots.lookupVerbFamily(word) : null;
    const prefixHint = (!verbFam && activeStory.lang === 'he' && heRoots && heDict)
      ? heRoots.lookupPrefixHint(word, heDict.HE_DICT)
      : null;

    popoverWordObj = {
      word,
      lang: activeStory.lang,
      def: displayDef,
      storyTitle: activeStory.title,
      verbFam
    };

    // Show clean popover anchored near clicked word
    dom.wpWord.textContent = word;
    dom.wpWord.setAttribute('dir', activeStory.lang === 'he' ? 'rtl' : 'ltr');
    dom.wpDef.textContent = displayDef;

    if (verbFam) {
      dom.wpRootInfo.innerHTML =
        `<div><strong>שׁוֹרֶשׁ:</strong> <span class="he-inline">${verbFam.root}</span> • <em>to ${verbFam.meaning}</em></div>` +
        `<div>Base: <span class="he-inline">${verbFam.presentM}</span> / <span class="he-inline">${verbFam.inf}</span></div>`;
      dom.wpRootInfo.classList.remove('hidden');
    } else if (prefixHint) {
      dom.wpRootInfo.innerHTML =
        `<div><strong>Prefix:</strong> ${prefixHint.prefixLabel} + <span class="he-inline">${prefixHint.stem}</span> (<em>${prefixHint.stemMeaning}</em>)</div>`;
      dom.wpRootInfo.classList.remove('hidden');
    } else {
      dom.wpRootInfo.classList.add('hidden');
    }

    dom.wpHearBtn.onclick = () => audio.speakOnce(word, activeStory.lang, activeStory.lang === 'he' ? 0.78 : 0.86);
    dom.wpHearDefBtn.classList.toggle('hidden', !hasRealDef);
    dom.wpHearDefBtn.onclick = () => {
      if (hasRealDef) audio.speakOnce(def.replace(/\(|\)/g, ', '), 'en', 0.92);
    };
    syncPopoverFlashBtn();

    const rect = spanEl.getBoundingClientRect();
    const popW = 286;
    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
    let top = rect.bottom + 8;
    if (top + 200 > window.innerHeight) top = Math.max(12, rect.top - 185);

    dom.wordPopover.style.left = `${left}px`;
    dom.wordPopover.style.top = `${top}px`;
    dom.wordPopover.classList.remove('hidden');
  }

  function toggleReadAloud() {
    if (audio.isActive()) {
      audio.stop();
      document.querySelectorAll('.story-p.reading-now').forEach((el) => el.classList.remove('reading-now'));
      dom.readAloudBtn.textContent = '🔊 Read Aloud';
      dom.readAloudBtn.classList.remove('playing');
      return;
    }

    hidePopover();
    const paragraphs = getStoryParagraphs(activeStory);
    const items = paragraphs.map((text, pIdx) => ({ text, pIdx }));

    dom.readAloudBtn.textContent = '⏹ Stop Reading';
    dom.readAloudBtn.classList.add('playing');

    audio.readSequence(
      items,
      activeStory.lang,
      (item) => {
        document.querySelectorAll('.story-p.reading-now').forEach((el) => el.classList.remove('reading-now'));
        const pEl = dom.storyPaper.querySelector(`.story-p[data-p-idx="${item.pIdx}"]`);
        if (pEl) {
          pEl.classList.add('reading-now');
          pEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      },
      () => {
        document.querySelectorAll('.story-p.reading-now').forEach((el) => el.classList.remove('reading-now'));
        dom.readAloudBtn.textContent = '🔊 Read Aloud';
        dom.readAloudBtn.classList.remove('playing');
      }
    );
  }

  function renderReferenceStory(selectableForEvidence, activeQuestion) {
    const paragraphs = getStoryParagraphs(activeStory);
    dom.referenceStoryBody.className = `ref-body ${activeStory.lang === 'he' ? 'is-he' : ''}`;
    dom.referenceStoryBody.innerHTML = '';

    paragraphs.forEach((txt, pIdx) => {
      const p = document.createElement('p');
      p.className = `ref-p ${selectableForEvidence ? 'selectable' : ''}`;
      p.textContent = txt;

      if (selectableForEvidence && activeQuestion) {
        p.addEventListener('click', () => handleEvidenceClick(pIdx, txt, p, activeQuestion));
      }
      dom.referenceStoryBody.appendChild(p);
    });
  }

  // ==========================================================
  // Step 2: Comprehension Quiz (with Find the Proof!)
  // ==========================================================
  function renderQuizStep() {
    const quiz = activeStory.quiz || [];
    if (quiz.length === 0) {
      setStep('scramble');
      return;
    }

    if (session.quizIdx >= quiz.length) {
      setStep('scramble');
      return;
    }

    const q = quiz[session.quizIdx];
    const isHe = activeStory.lang === 'he';
    dom.quizCard.classList.toggle('is-he', isHe);
    dom.quizProgressFill.style.width = `${(session.quizIdx / quiz.length) * 100}%`;
    dom.quizQNum.textContent = `Question ${session.quizIdx + 1} of ${quiz.length}`;
    dom.quizSkillChip.textContent = data.SKILL_LABELS[q.skill] || 'Reading Check';

    const promptTxt = (isHe && !storyNikudotOn && q.promptPlain) ? q.promptPlain : q.prompt;
    dom.quizPrompt.textContent = promptTxt;
    dom.quizHearQBtn.onclick = () => audio.speakOnce(promptTxt, activeStory.lang, isHe ? 0.82 : 0.92);
    dom.quizFeedback.classList.add('hidden');
    dom.nextQuestionBtn.classList.add('hidden');

    session.quizCurrentAttempts = 0;
    session.quizQuestionDone = false;

    if (q.skill === 'evidence') {
      dom.quizChoices.innerHTML = '';
      dom.evidencePromptBox.classList.remove('hidden');
      dom.evidenceHintText.classList.add('hidden');
      let proofUnlocked = !q.isTrueFalse; // if True/False question, unlock proof step after picking False!

      const boxMsg = dom.evidencePromptBox.querySelector('p');
      if (q.isTrueFalse) {
        boxMsg.textContent = isHe
          ? 'Step 1: Is this TRUE or FALSE? (נָכוֹן אוֹ לֹא נָכוֹן?)'
          : 'Step 1: Is this statement True or False?';

        const tfRow = document.createElement('div');
        tfRow.className = 'tf-row';

        const trueBtn = document.createElement('button');
        trueBtn.type = 'button';
        trueBtn.className = 'tf-btn tf-true';
        trueBtn.textContent = isHe ? '✓ נָכוֹן (True)' : '✓ True';

        const falseBtn = document.createElement('button');
        falseBtn.type = 'button';
        falseBtn.className = 'tf-btn tf-false';
        falseBtn.textContent = isHe ? '✗ לֹא נָכוֹן (False)' : '✗ False';

        const expectedBool = Boolean(q.answer);

        const onPickTF = (picked, btnEl) => {
          if (session.quizQuestionDone || proofUnlocked) return;
          session.quizCurrentAttempts += 1;
          if (picked === expectedBool) {
            btnEl.classList.add('correct');
            trueBtn.disabled = true;
            falseBtn.disabled = true;
            audio.playSuccess();

            if (picked === true) {
              // Claim is True — complete immediately!
              session.quizQuestionDone = true;
              dom.quizFeedback.className = 'quiz-feedback ok';
              dom.quizFeedback.textContent = '✓ That’s right! That statement is TRUE!';
              dom.quizFeedback.classList.remove('hidden');
              session.quizAnswers.push({
                qId: q.id, skill: q.skill, prompt: promptTxt,
                firstTryCorrect: session.quizCurrentAttempts === 1,
                attempts: session.quizCurrentAttempts
              });
              dom.nextQuestionBtn.textContent =
                session.quizIdx + 1 < activeStory.quiz.length ? 'Next Question →' : 'Go to Story Scramble →';
              dom.nextQuestionBtn.classList.remove('hidden');
            } else {
              // Claim is False — unlock Step 2: Prove It in the story!
              proofUnlocked = true;
              boxMsg.textContent = '🔎 Good catch! Now click the paragraph in the story that PROVES it is false!';
              dom.quizFeedback.className = 'quiz-feedback ok';
              dom.quizFeedback.textContent = '✓ Right, it’s FALSE! Click the proof paragraph on the right.';
              dom.quizFeedback.classList.remove('hidden');
              renderReferenceStory(true, q);
            }
          } else {
            btnEl.classList.add('wrong');
            btnEl.disabled = true;
            audio.playHint();
            dom.quizFeedback.className = 'quiz-feedback warn';
            dom.quizFeedback.textContent = `Check the story closely! Hint: ${q.hint || 'Read the story again to see if that really happened.'}`;
            dom.quizFeedback.classList.remove('hidden');
          }
        };

        trueBtn.addEventListener('click', () => onPickTF(true, trueBtn));
        falseBtn.addEventListener('click', () => onPickTF(false, falseBtn));
        tfRow.appendChild(trueBtn);
        tfRow.appendChild(falseBtn);
        dom.quizChoices.appendChild(tfRow);
        renderReferenceStory(false, null);
      } else {
        boxMsg.textContent = '🔎 Click the matching sentence directly in the story!';
        renderReferenceStory(true, q);
      }

      if (isHe && (q.promptEn || q.evidenceEn)) {
        dom.evidenceHintBtn.classList.remove('hidden');
        dom.evidenceHintBtn.textContent = '💡 Show English Hint';
        dom.evidenceHintBtn.onclick = () => {
          const showing = !dom.evidenceHintText.classList.contains('hidden');
          if (showing) {
            dom.evidenceHintText.classList.add('hidden');
            dom.evidenceHintBtn.textContent = '💡 Show English Hint';
          } else {
            const parts = [];
            if (q.promptEn) parts.push(`<div><strong>Statement:</strong> ${q.promptEn}</div>`);
            if (q.evidenceEn) parts.push(`<div style="margin-top:6px"><strong>Look for the part that means:</strong> ${q.evidenceEn}</div>`);
            dom.evidenceHintText.innerHTML = parts.join('');
            dom.evidenceHintText.classList.remove('hidden');
            dom.evidenceHintBtn.textContent = '🙈 Hide English Hint';
          }
        };
      } else {
        dom.evidenceHintBtn.classList.add('hidden');
      }
    } else {
      dom.evidencePromptBox.classList.add('hidden');
      dom.evidenceHintBtn.classList.add('hidden');
      dom.evidenceHintText.classList.add('hidden');
      renderReferenceStory(false, null);

      const choices = (isHe && !storyNikudotOn && q.choicesPlain) ? q.choicesPlain : q.choices;
      dom.quizChoices.innerHTML = '';
      choices.forEach((choiceText, idx) => {
        const row = document.createElement('div');
        row.className = 'quiz-choice-row';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-choice-btn';
        btn.textContent = choiceText;
        btn.addEventListener('click', () => handleQuizChoice(idx, btn, q, promptTxt));

        const hearBtn = document.createElement('button');
        hearBtn.type = 'button';
        hearBtn.className = 'choice-hear-btn';
        hearBtn.title = 'Hear this answer choice';
        hearBtn.setAttribute('aria-label', 'Hear answer choice');
        hearBtn.textContent = '🔊';
        hearBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          audio.speakOnce(choiceText, activeStory.lang, isHe ? 0.82 : 0.92);
        });

        row.appendChild(btn);
        row.appendChild(hearBtn);
        dom.quizChoices.appendChild(row);
      });
    }
  }

  function handleQuizChoice(idx, btnEl, q, promptTxt) {
    if (session.quizQuestionDone) return;
    session.quizCurrentAttempts += 1;

    if (idx === q.correct) {
      session.quizQuestionDone = true;
      btnEl.classList.add('correct');
      audio.playSuccess();
      dom.quizChoices.querySelectorAll('.quiz-choice-btn').forEach((b) => { b.disabled = true; });
      dom.quizFeedback.className = 'quiz-feedback ok';
      dom.quizFeedback.textContent = session.quizCurrentAttempts === 1
        ? '✓ Spot on! First try!'
        : '✓ You got it! Great sticking with it!';
      dom.quizFeedback.classList.remove('hidden');

      session.quizAnswers.push({
        qId: q.id,
        skill: q.skill,
        prompt: promptTxt,
        firstTryCorrect: session.quizCurrentAttempts === 1,
        attempts: session.quizCurrentAttempts
      });

      dom.nextQuestionBtn.textContent =
        session.quizIdx + 1 < activeStory.quiz.length ? 'Next Question →' : 'Go to Story Scramble →';
      dom.nextQuestionBtn.classList.remove('hidden');
    } else {
      btnEl.classList.add('wrong');
      btnEl.disabled = true;
      audio.playHint();
      dom.quizFeedback.className = 'quiz-feedback warn';
      dom.quizFeedback.textContent = `Almost! Hint: ${q.hint || 'Check the story reference on the side and try again.'}`;
      dom.quizFeedback.classList.remove('hidden');
    }
  }

  function handleEvidenceClick(pIdx, txt, pEl, q) {
    if (session.quizQuestionDone) return;
    session.quizCurrentAttempts += 1;

    const targetMatch = (activeStory.lang === 'he' && !storyNikudotOn && q.evidenceMatchPlain)
      ? q.evidenceMatchPlain
      : q.evidenceMatch;

    const isRight = pIdx === q.evidenceParagraph || (targetMatch && txt.includes(targetMatch));
    if (isRight) {
      session.quizQuestionDone = true;
      pEl.classList.remove('proof-miss');
      pEl.classList.add('proof-right');
      audio.playSuccess();
      dom.quizFeedback.className = 'quiz-feedback ok';
      dom.quizFeedback.textContent = session.quizCurrentAttempts === 1
        ? '🔎 Awesome detective work! You found the exact proof on the first try!'
        : '🔎 You found the proof! Great checking!';
      dom.quizFeedback.classList.remove('hidden');

      const promptTxt = (activeStory.lang === 'he' && !storyNikudotOn && q.promptPlain) ? q.promptPlain : q.prompt;
      session.quizAnswers.push({
        qId: q.id,
        skill: q.skill,
        prompt: promptTxt,
        firstTryCorrect: session.quizCurrentAttempts === 1,
        attempts: session.quizCurrentAttempts
      });

      dom.nextQuestionBtn.textContent =
        session.quizIdx + 1 < activeStory.quiz.length ? 'Next Question →' : 'Go to Story Scramble →';
      dom.nextQuestionBtn.classList.remove('hidden');
    } else {
      pEl.classList.add('proof-miss');
      audio.playHint();
      dom.quizFeedback.className = 'quiz-feedback warn';
      dom.quizFeedback.textContent = `Not that paragraph — Hint: ${q.hint || 'Read the other paragraphs carefully!'}`;
      dom.quizFeedback.classList.remove('hidden');
    }
  }

  // ==========================================================
  // Step 3: Story Scramble (Drag-and-Drop OR ↑ / ↓ Buttons)
  // ==========================================================
  function renderScrambleStep(highlightResults) {
    const items = getScrambleItems(activeStory);
    if (items.length < 2) {
      session.scrambleSolved = true;
      setStep('summary');
      return;
    }

    dom.scrambleList.innerHTML = '';
    const hearAllRow = document.createElement('div');
    hearAllRow.className = 'scramble-hear-all';
    hearAllRow.innerHTML = '<button type="button" class="hear-all-btn">🔊 Hear all the events in this order</button><span class="opt-desc">Tap 🔊 on any card to hear just that one.</span>';
    hearAllRow.querySelector('button').addEventListener('click', () => {
      audio.playClick();
      const cards = Array.from(dom.scrambleList.querySelectorAll('.scramble-card'));
      const seq = session.scrambleOrder.map((origIdx, i) => ({ text: items[origIdx], i }));
      audio.readSequence(seq, activeStory.lang, (it) => {
        cards.forEach((c) => c.classList.remove('speaking'));
        if (cards[it.i]) cards[it.i].classList.add('speaking');
      }, () => cards.forEach((c) => c.classList.remove('speaking')));
    });
    dom.scrambleList.appendChild(hearAllRow);
    session.scrambleOrder.forEach((origIdx, pos) => {
      const card = document.createElement('div');
      card.className = `scramble-card ${activeStory.lang === 'he' ? 'is-he' : ''}`;
      card.draggable = !session.scrambleSolved;

      if (highlightResults) {
        card.classList.add(origIdx === pos ? 'order-ok' : 'order-bad');
      }

      card.innerHTML = `
        <div class="scramble-num">${pos + 1}</div>
        <div class="scramble-text">${items[origIdx]}</div>
        <div class="scramble-arrows">
          <button type="button" class="hear-mini" title="Hear this event" aria-label="Hear this event">🔊</button>
          <button type="button" class="arr-btn" data-dir="up" ${pos === 0 || session.scrambleSolved ? 'disabled' : ''}>↑</button>
          <button type="button" class="arr-btn" data-dir="down" ${pos === session.scrambleOrder.length - 1 || session.scrambleSolved ? 'disabled' : ''}>↓</button>
        </div>
      `;

      card.querySelector('.hear-mini').addEventListener('click', (ev) => {
        ev.stopPropagation();
        audio.speakOnce(items[origIdx], activeStory.lang);
      });

      card.querySelectorAll('.arr-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          audio.playClick();
          const swapWith = btn.dataset.dir === 'up' ? pos - 1 : pos + 1;
          if (swapWith < 0 || swapWith >= session.scrambleOrder.length) return;
          const tmp = session.scrambleOrder[pos];
          session.scrambleOrder[pos] = session.scrambleOrder[swapWith];
          session.scrambleOrder[swapWith] = tmp;
          dom.scrambleFeedback.classList.add('hidden');
          renderScrambleStep(false);
        });
      });

      // Desktop Drag & Drop
      card.addEventListener('dragstart', () => {
        dragSrcIdx = pos;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
      });
      card.addEventListener('dragover', (e) => e.preventDefault());
      card.addEventListener('drop', (e) => {
        e.preventDefault();
        if (dragSrcIdx === null || dragSrcIdx === pos || session.scrambleSolved) return;
        const moved = session.scrambleOrder.splice(dragSrcIdx, 1)[0];
        session.scrambleOrder.splice(pos, 0, moved);
        dragSrcIdx = null;
        audio.playClick();
        dom.scrambleFeedback.classList.add('hidden');
        renderScrambleStep(false);
      });

      dom.scrambleList.appendChild(card);
    });

    dom.checkScrambleBtn.classList.toggle('hidden', session.scrambleSolved);
    dom.toSummaryBtn.classList.toggle('hidden', !session.scrambleSolved);
  }

  function checkScrambleOrder() {
    session.scrambleAttempts += 1;
    let rightCount = 0;
    session.scrambleOrder.forEach((origIdx, pos) => {
      if (origIdx === pos) rightCount += 1;
    });
    const total = session.scrambleOrder.length;

    if (rightCount === total) {
      session.scrambleSolved = true;
      audio.playSuccess();
      dom.scrambleFeedback.className = 'quiz-feedback ok';
      dom.scrambleFeedback.textContent = session.scrambleAttempts === 1
        ? '🎉 Perfect order on the VERY first try!'
        : `🎉 All ${total} events are in perfect order!`;
      dom.scrambleFeedback.classList.remove('hidden');
      dom.scrambleAttemptsText.textContent = `Solved in ${session.scrambleAttempts} ${session.scrambleAttempts === 1 ? 'try' : 'tries'}!`;
      renderScrambleStep(true);
    } else {
      audio.playHint();
      dom.scrambleFeedback.className = 'quiz-feedback warn';
      dom.scrambleFeedback.textContent = `${rightCount} of ${total} events are in the green right spot! Move the yellow ones and check again.`;
      dom.scrambleFeedback.classList.remove('hidden');
      dom.scrambleAttemptsText.textContent = `Attempt ${session.scrambleAttempts}`;
      renderScrambleStep(true);
    }
  }

  // ==========================================================
  // Step 4: Save Session Results, Check Badges & Summary
  // ==========================================================
  function renderSummaryStep() {
    const totalQ = session.quizAnswers.length;
    const firstTryQ = session.quizAnswers.filter((a) => a.firstTryCorrect).length;
    const pct = totalQ > 0 ? Math.round((firstTryQ / totalQ) * 100) : 100;

    let newlyEarned = [];
    let newSticker = null;
    if (!session.saved) {
      session.saved = true;
      const p = getActiveProfile();
      if (!Array.isArray(p.stickers)) p.stickers = [];
      const entry = {
        id: `res-${Date.now()}`,
        storyId: session.storyId,
        title: session.title,
        grade: session.grade !== undefined ? session.grade : 3,
        lang: session.lang,
        usedNikudot: session.lang === 'he' ? storyNikudotOn : null,
        completedAt: new Date().toISOString(),
        quizTotal: totalQ,
        quizFirstTry: firstTryQ,
        quizPct: pct,
        quizDetails: session.quizAnswers,
        scrambleAttempts: session.scrambleAttempts || 0,
        tappedWords: session.tappedWords.slice()
      };
      p.results.unshift(entry);
      if (p.results.length > 120) p.results = p.results.slice(0, 120);
      newlyEarned = checkAndUnlockBadges(entry, p);

      // Award a fun collectible sticker every completed story!
      const lockedStickers = data.STICKERS.filter((st) => !p.stickers.includes(st.id));
      if (lockedStickers.length > 0) {
        newSticker = lockedStickers[Math.floor(Math.random() * lockedStickers.length)];
        p.stickers.push(newSticker.id);
      }

      saveAllProfiles();
      audio.playFanfare();
    }

    dom.summaryHeadline.textContent = pct === 100 ? 'Superstar Reader!' : 'Great Reading Work!';
    dom.summarySub.textContent = `"${activeStory.title}" is saved in Parents & Results so you can celebrate your progress!`;

    dom.summaryStatsGrid.innerHTML = `
      <div class="stat-tile"><strong>${firstTryQ}/${totalQ}</strong><span>Quiz First-Try</span></div>
      <div class="stat-tile"><strong>${pct}%</strong><span>Comprehension</span></div>
      <div class="stat-tile"><strong>${session.scrambleAttempts || '—'}</strong><span>Scramble Tries</span></div>
      <div class="stat-tile"><strong>${session.tappedWords.length}</strong><span>Words Explored</span></div>
    `;

    const rewardsHtml = [];
    if (newSticker) {
      rewardsHtml.push(
        `<div>🎉 <strong>New Sticker Earned!</strong></div>` +
        `<div class="new-sticker-pill" style="background:${newSticker.bg}"><span class="stk-ico">${newSticker.icon}</span><span>${newSticker.name}</span></div>`
      );
    }
    if (newlyEarned.length > 0) {
      rewardsHtml.push(
        `<div style="margin-top:${newSticker ? '12px' : '0'}">🏅 New Badge${newlyEarned.length > 1 ? 's' : ''} Unlocked: ` +
        newlyEarned.map((b) => `<strong>${b.icon} ${b.title}</strong>`).join(' • ') + `</div>`
      );
    }
    if (rewardsHtml.length > 0) {
      dom.newBadgesBox.innerHTML = rewardsHtml.join('');
      dom.newBadgesBox.classList.remove('hidden');
    } else {
      dom.newBadgesBox.classList.add('hidden');
    }

    document.querySelector('.step-pill[data-step="read"]').classList.add('done');
    document.querySelector('.step-pill[data-step="quiz"]').classList.add('done');
    document.querySelector('.step-pill[data-step="scramble"]').classList.add('done');
    updateBadgeCount();
  }

  function checkAndUnlockBadges(entry, profile) {
    const p = profile || getActiveProfile();
    const earned = [];
    const unlock = (id) => {
      if (!p.badges.includes(id)) {
        p.badges.push(id);
        const obj = data.BADGES.find((b) => b.id === id);
        if (obj) earned.push(obj);
      }
    };

    const allStories = getAllStories();
    const byId = Object.create(null);
    allStories.forEach((s) => { byId[s.id] = s; });

    const countTag = (tag) => p.results.filter((r) => (byId[r.storyId]?.tags || []).includes(tag)).length;
    const countGrade = (g) => p.results.filter((r) => (r.grade || byId[r.storyId]?.grade || 3) === g).length;

    // Reading milestones
    const total = p.results.length;
    if (total >= 1) unlock('first-story');
    if (total >= 3) unlock('three-stories');
    if (total >= 5) unlock('super-reader');
    if (total >= 10) unlock('ten-stories');
    if (total >= 15) unlock('fifteen-stories');
    if (total >= 20) unlock('twenty-stories');

    // Language & Grade milestones
    const enCount = p.results.filter((r) => r.lang === 'en').length;
    const heCount = p.results.filter((r) => r.lang === 'he').length;
    if (enCount >= 2) unlock('english-start');
    if (heCount >= 2) unlock('hebrew-start');
    if (enCount >= 1 && heCount >= 1) unlock('bilingual-star');
    if (countGrade(1) >= 2) unlock('grade1-grad');
    if (countGrade(2) >= 2) unlock('grade2-grad');
    if (countGrade(3) >= 3) unlock('grade3-champ');

    // Theme milestones
    if (countTag('Chumash') >= 2) unlock('chumash-scholar');
    if (countTag('Navi') >= 2) unlock('navi-hero');
    if (countTag('Mystery') >= 2) unlock('mystery-solver');
    if (countTag('Animals') >= 2) unlock('animal-friend');

    // Skills & flashcards
    if (entry && entry.quizDetails?.some((q) => q.skill === 'evidence' && q.firstTryCorrect)) unlock('story-detective');
    if (entry && entry.quizTotal > 0 && entry.quizFirstTry === entry.quizTotal) unlock('quiz-ace');
    if (entry && entry.scrambleAttempts === 1) unlock('scramble-pro');
    if ((p.flashcards || []).length >= 5) unlock('word-collector');

    if (earned.length > 0) saveAllProfiles();
    return earned;
  }

  // ==========================================================
  // Simple Flashcards View
  // ==========================================================
  function getFilteredFlashcards() {
    const p = getActiveProfile();
    let list = p.flashcards.filter((c) => fcLangFilter === 'all' || c.lang === fcLangFilter);
    if (fcOrderIds.length > 0) {
      const byId = Object.create(null);
      list.forEach((c) => { byId[c.id] = c; });
      const ordered = fcOrderIds.map((id) => byId[id]).filter(Boolean);
      const extras = list.filter((c) => !fcOrderIds.includes(c.id));
      list = [...ordered, ...extras];
    }
    return list;
  }

  function removeFlashcardById(id) {
    const p = getActiveProfile();
    p.flashcards = p.flashcards.filter((c) => c.id !== id);
    fcOrderIds = fcOrderIds.filter((x) => x !== id);
    saveAllProfiles();
    updateBadgeCount();
    syncPopoverFlashBtn();
    if (dom.flashcardsView.classList.contains('active')) {
      renderFlashcardsView();
    }
  }

  function openFlashcardsView() {
    audio.stop();
    hidePopover();
    audio.playClick();
    dom.libraryView.classList.remove('active');
    dom.workspaceView.classList.remove('active');
    dom.flashcardsView.classList.add('active');
    fcIndex = 0;
    renderFlashcardsView();
  }

  function renderFlashcardsView() {
    const p = getActiveProfile();
    dom.fcTitle.textContent = `${p.name}’s Flashcards`;
    document.querySelectorAll('#fcLangFilter .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.fclang === fcLangFilter);
    });

    const cards = getFilteredFlashcards();
    if (cards.length === 0) {
      dom.fcEmptyState.classList.remove('hidden');
      dom.fcActiveWrap.classList.add('hidden');
      dom.fcSub.textContent = 'Add words while reading any story!';
      return;
    }

    dom.fcEmptyState.classList.add('hidden');
    dom.fcActiveWrap.classList.remove('hidden');
    if (fcIndex >= cards.length) fcIndex = cards.length - 1;
    if (fcIndex < 0) fcIndex = 0;

    const card = cards[fcIndex];
    const vf = card.verbFam || (card.lang === 'he' && heRoots ? heRoots.lookupVerbFamily(card.word) : null);
    const useBaseFront = (settings.flashcardMode || 'base') === 'base' && vf;
    const frontText = useBaseFront ? vf.presentM : card.word;

    dom.fcSub.textContent = `${cards.length} ${cards.length === 1 ? 'card' : 'cards'} • Click the card to flip!`;
    dom.flashcardEl.classList.remove('flipped');
    dom.fcLangTag.textContent = card.lang === 'he'
      ? (vf ? `שׁוֹרֶשׁ: ${vf.root}` : 'עברית')
      : 'English';
    dom.fcFrontWord.textContent = frontText;
    dom.fcFrontWord.classList.toggle('is-he', card.lang === 'he');
    dom.fcFrontWord.setAttribute('dir', card.lang === 'he' ? 'rtl' : 'ltr');

    dom.fcBackDef.textContent = vf ? `to ${vf.meaning} (in story: ${card.def})` : card.def;

    if (vf) {
      dom.fcBackRoot.innerHTML =
        `<div>Root (שׁוֹרֶשׁ): <strong>${vf.root}</strong> • Infinitive: <strong>${vf.inf}</strong></div>` +
        `<div class="fc-tense-strip">` +
        `<div class="fc-tense-cell"><small>Past</small><strong>${vf.pastM}</strong></div>` +
        `<div class="fc-tense-cell"><small>Present</small><strong>${vf.presentM}</strong></div>` +
        `<div class="fc-tense-cell"><small>Future</small><strong>${vf.futureM}</strong></div>` +
        `</div>`;
      dom.fcBackRoot.classList.remove('hidden');
    } else {
      dom.fcBackRoot.classList.add('hidden');
    }

    dom.fcBackStory.textContent = card.storyTitle ? `From: ${card.storyTitle}` : '';
    dom.fcCounter.textContent = `${fcIndex + 1} / ${cards.length}`;
    dom.fcPrevBtn.disabled = cards.length <= 1;
    dom.fcNextBtn.disabled = cards.length <= 1;

    dom.fcHearBtn.onclick = () => audio.speakOnce(frontText, card.lang, card.lang === 'he' ? 0.78 : 0.86);
    const spokenMeaning = vf ? `to ${vf.meaning}. In the story: ${card.def}` : card.def;
    dom.fcHearDefBtn.onclick = () => audio.speakOnce(String(spokenMeaning).replace(/\(|\)/g, ', '), 'en', 0.92);
    dom.fcRemoveBtn.onclick = () => {
      audio.playClick();
      removeFlashcardById(card.id);
    };

    // Simple compact deck list below
    dom.fcDeckList.innerHTML = '';
    cards.forEach((c, idx) => {
      const row = document.createElement('div');
      row.className = `fc-list-item ${idx === fcIndex ? 'active-card' : ''}`;
      const textWrap = document.createElement('div');
      textWrap.className = 'fc-list-text';
      textWrap.innerHTML = `<strong dir="${c.lang === 'he' ? 'rtl' : 'ltr'}">${c.word}</strong><span>${c.def}</span>`;
      textWrap.addEventListener('click', () => {
        audio.playClick();
        fcIndex = idx;
        renderFlashcardsView();
      });
      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'mini-pill danger-pill';
      rmBtn.textContent = '✕';
      rmBtn.title = 'Remove card';
      rmBtn.addEventListener('click', () => {
        audio.playClick();
        removeFlashcardById(c.id);
      });
      row.appendChild(textWrap);
      row.appendChild(rmBtn);
      dom.fcDeckList.appendChild(row);
    });
  }

  // ==========================================================
  // Badges & Stickers Modal
  // ==========================================================
  function openBadgesModal() {
    audio.playClick();
    const p = getActiveProfile();
    if (!Array.isArray(p.stickers)) p.stickers = [];
    dom.badgesSub.textContent =
      `${p.name}: ${p.badges.length} of ${data.BADGES.length} badges • ${p.stickers.length} of ${data.STICKERS.length} stickers`;

    dom.badgesGrid.innerHTML = '';
    data.BADGES.forEach((b) => {
      const ok = p.badges.includes(b.id);
      const tile = document.createElement('div');
      tile.className = `badge-tile ${ok ? 'unlocked' : 'locked'}`;
      tile.innerHTML = `<span class="b-ico">${b.icon}</span><strong>${b.title}</strong><span>${b.desc}</span>`;
      dom.badgesGrid.appendChild(tile);
    });

    dom.stickersGrid.innerHTML = '';
    data.STICKERS.forEach((st) => {
      const ok = p.stickers.includes(st.id);
      const tile = document.createElement('div');
      tile.className = `badge-tile ${ok ? 'unlocked' : 'locked'}`;
      if (ok) tile.style.background = st.bg;
      tile.innerHTML = `<span class="b-ico" style="font-size:44px">${st.icon}</span><strong>${ok ? st.name : '???'}</strong><span>${ok ? 'Collected!' : 'Read to unlock'}</span>`;
      dom.stickersGrid.appendChild(tile);
    });

    dom.badgesModal.classList.remove('hidden');
  }

  // ==========================================================
  // Parent Gate & Parent Progress/Settings Modal
  // ==========================================================
  function openParentGate() {
    audio.playClick();
    const a = 3 + Math.floor(Math.random() * 6);
    const b = 3 + Math.floor(Math.random() * 6);
    gateAnswer = a + b;
    dom.gateQuestion.textContent = `${a} + ${b} = ?`;
    dom.gateFeedback.textContent = '';

    const opts = new Set([gateAnswer]);
    while (opts.size < 4) {
      opts.add(Math.max(2, gateAnswer + ((Math.floor(Math.random() * 7) - 3) || 2)));
    }
    dom.gateChoices.innerHTML = '';
    shuffle([...opts]).forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gate-btn';
      btn.textContent = String(val);
      btn.addEventListener('click', () => {
        if (val === gateAnswer) {
          audio.playClick();
          dom.parentGateModal.classList.add('hidden');
          openParentModal();
        } else {
          audio.playHint();
          dom.gateFeedback.textContent = 'Oops, try another number!';
        }
      });
      dom.gateChoices.appendChild(btn);
    });
    dom.parentGateModal.classList.remove('hidden');
  }

  function openParentModal() {
    renderParentDashboard();
    syncParentSettingsUI();
    renderCustomStoriesList();
    dom.parentModal.classList.remove('hidden');
  }

  function renderParentDashboard() {
    const p = getActiveProfile();
    const resList = p.results;
    const totalStories = resList.length;
    const totalQ = resList.reduce((sum, r) => sum + (r.quizTotal || 0), 0);
    const firstTryQ = resList.reduce((sum, r) => sum + (r.quizFirstTry || 0), 0);
    const avgPct = totalQ > 0 ? Math.round((firstTryQ / totalQ) * 100) : 0;
    const enCount = resList.filter((r) => r.lang === 'en').length;
    const heCount = resList.filter((r) => r.lang === 'he').length;

    dom.reportKpis.innerHTML = `
      <div class="kpi-box"><strong>${totalStories}</strong><span>${p.name}: Stories</span></div>
      <div class="kpi-box"><strong>${totalQ ? avgPct + '%' : '—'}</strong><span>1st-Try Quiz Avg</span></div>
      <div class="kpi-box"><strong>${enCount}</strong><span>English Read</span></div>
      <div class="kpi-box"><strong>${heCount}</strong><span>Hebrew Read</span></div>
    `;

    // Skill accuracy breakdown
    const skills = { detail: [0, 0], vocab: [0, 0], inference: [0, 0], evidence: [0, 0] };
    resList.forEach((r) => {
      (r.quizDetails || []).forEach((q) => {
        if (!skills[q.skill]) return;
        skills[q.skill][1] += 1;
        if (q.firstTryCorrect) skills[q.skill][0] += 1;
      });
    });

    if (totalQ === 0) {
      dom.skillBreakdownBox.innerHTML = `<strong>Comprehension Skills — ${p.name}</strong><p class="opt-desc">Finish a story quiz to see strengths in Detail Recall, Vocabulary, Inference, and Finding Evidence!</p>`;
    } else {
      let html = `<strong>Comprehension Skill Accuracy (First Try) — ${p.name}</strong>`;
      Object.keys(skills).forEach((k) => {
        const [right, tot] = skills[k];
        if (!tot) return;
        const pct = Math.round((right / tot) * 100);
        html += `
          <div class="skill-bar-row">
            <span>${data.SKILL_LABELS[k]}</span>
            <div class="skill-track"><div class="skill-fill" style="width:${pct}%"></div></div>
            <span>${pct}% (${right}/${tot})</span>
          </div>`;
      });
      dom.skillBreakdownBox.innerHTML = html;
    }

    // Detailed work log
    dom.resultsLog.innerHTML = '';
    if (resList.length === 0) {
      dom.resultsLog.innerHTML = `<p class="opt-desc">No completed stories yet for ${p.name} — once she finishes a story, her quiz answers, missed questions, scramble tries, and tapped words will appear right here!</p>`;
      return;
    }

    resList.forEach((r) => {
      const dateStr = new Date(r.completedAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
      const missed = (r.quizDetails || []).filter((q) => !q.firstTryCorrect);
      const card = document.createElement('div');
      card.className = 'log-card';
      card.innerHTML = `
        <div class="log-top">
          <strong>${r.lang === 'he' ? '🇮🇱 ' : '🇺🇸 '}${r.title}</strong>
          <span class="log-meta">${dateStr}</span>
        </div>
        <div class="log-scores">
          <span class="log-badge">${(r.grade === 0) ? 'Starter (Early G1)' : `Grade ${r.grade !== undefined ? r.grade : 3}`}</span>
          <span class="log-badge ${r.quizPct >= 75 ? 'good' : 'note'}">Quiz: ${r.quizFirstTry}/${r.quizTotal} first try (${r.quizPct}%)</span>
          <span class="log-badge">Scramble: ${r.scrambleAttempts || 0} tries</span>
          ${r.lang === 'he' ? `<span class="log-badge">${r.usedNikudot ? 'With Nikudot' : 'No Nikudot'}</span>` : ''}
        </div>
        <div class="log-details">
          ${missed.length
            ? `<div><strong>To review together:</strong> ${missed.map((m) => `${data.SKILL_LABELS[m.skill] || m.skill} ("${m.prompt}")`).join('; ')}</div>`
            : '<div><strong>✓ All quiz questions answered right on the first try!</strong></div>'}
          ${r.tappedWords && r.tappedWords.length
            ? `<div><strong>Words she tapped for help:</strong> ${r.tappedWords.join(', ')}</div>`
            : '<div><strong>Words tapped:</strong> None</div>'}
        </div>
      `;
      dom.resultsLog.appendChild(card);
    });
  }

  function syncParentSettingsUI() {
    syncLangFilterButtons();
    dom.toggleDefaultNikudot.checked = settings.showNikudot;
    dom.toggleVocabHints.checked = settings.showVocabHints;
    dom.toggleAutoReadDefs.checked = settings.autoReadDefinitions !== false;
    document.querySelectorAll('#fontSizeSeg .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fsize === settings.fontScale);
    });
    document.querySelectorAll('#fcModeSeg .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fcmode === (settings.flashcardMode || 'base'));
    });

    const vs = audio.getVoiceStatus();
    if (!vs.supported) {
      dom.voiceStatusLine.textContent = 'Speech synthesis unavailable in this browser.';
      dom.heVoiceTip.classList.remove('hidden');
      return;
    }
    dom.voiceStatusLine.textContent =
      `English: ${vs.enName || 'none'}${vs.enNatural ? ' (✨ Natural)' : ''} • Hebrew: ${vs.heName || 'none'}${vs.heNatural ? ' (✨ Natural)' : ''}`;
    dom.heVoiceTip.classList.toggle('hidden', Boolean(vs.heName && vs.heNatural));

    dom.enVoiceSelect.innerHTML = '<option value="">Auto (best Natural voice)</option>';
    vs.enVoices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${audio.isNatural(v) ? '✨ ' : ''}${v.name}`;
      if (v.name === settings.enVoiceName) opt.selected = true;
      dom.enVoiceSelect.appendChild(opt);
    });

    dom.heVoiceSelect.innerHTML = '<option value="">Auto (best Natural voice)</option>';
    vs.heVoices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${audio.isNatural(v) ? '✨ ' : ''}${v.name}`;
      if (v.name === settings.heVoiceName) opt.selected = true;
      dom.heVoiceSelect.appendChild(opt);
    });
  }

  function renderCustomStoriesList() {
    dom.customStoriesList.innerHTML = '';
    if (customStories.length === 0) return;
    const hdr = document.createElement('h3');
    hdr.className = 'section-h3';
    hdr.textContent = 'Your Saved Custom Stories';
    dom.customStoriesList.appendChild(hdr);

    customStories.forEach((s) => {
      const row = document.createElement('div');
      row.className = 'custom-item-row';
      row.innerHTML = `<span><strong>${s.title}</strong> (${s.lang === 'he' ? 'Hebrew' : 'English'})</span>`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'mini-pill danger-pill';
      del.textContent = 'Delete';
      del.addEventListener('click', () => {
        if (window.confirm(`Delete "${s.title}"?`)) {
          customStories = storage.deleteCustomStory(s.id);
          renderCustomStoriesList();
          renderLibrary();
        }
      });
      row.appendChild(del);
      dom.customStoriesList.appendChild(row);
    });
  }

  // ==========================================================
  // Events
  // ==========================================================
  function goHome() {
    audio.stop();
    hidePopover();
    audio.playClick();
    dom.workspaceView.classList.remove('active');
    dom.flashcardsView.classList.remove('active');
    dom.libraryView.classList.add('active');
    renderLibrary();
  }

  function bindEvents() {
    dom.homeLogoBtn.addEventListener('click', goHome);
    dom.backToLibraryBtn.addEventListener('click', goHome);
    dom.summaryBackBtn.addEventListener('click', goHome);
    dom.summaryRereadBtn.addEventListener('click', () => openStory(activeStory));

    // Simple Profile creation
    dom.addProfileBtn.addEventListener('click', () => {
      audio.playClick();
      dom.newProfileNameInput.value = '';
      dom.addProfileModal.classList.remove('hidden');
      setTimeout(() => dom.newProfileNameInput.focus(), 60);
    });
    dom.closeAddProfileBtn.addEventListener('click', () => dom.addProfileModal.classList.add('hidden'));
    dom.addProfileForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = dom.newProfileNameInput.value.trim();
      if (!name) return;
      const newProf = storage.makeProfile(name, profiles.length);
      profiles.push(newProf);
      activeProfileId = newProf.id;
      saveAllProfiles();
      storage.setActiveProfileId(newProf.id);
      dom.addProfileModal.classList.add('hidden');
      audio.playSuccess();
      renderProfileBar();
      updateBadgeCount();
      renderLibrary();
    });

    // Flashcards View Events
    dom.flashcardsNavBtn.addEventListener('click', openFlashcardsView);
    dom.fcBackBtn.addEventListener('click', goHome);
    dom.fcGoReadBtn.addEventListener('click', goHome);
    dom.flashcardEl.addEventListener('click', () => {
      audio.playClick();
      dom.flashcardEl.classList.toggle('flipped');
    });
    dom.fcPrevBtn.addEventListener('click', () => {
      audio.playClick();
      const len = getFilteredFlashcards().length;
      if (len <= 1) return;
      fcIndex = (fcIndex - 1 + len) % len;
      renderFlashcardsView();
    });
    dom.fcNextBtn.addEventListener('click', () => {
      audio.playClick();
      const len = getFilteredFlashcards().length;
      if (len <= 1) return;
      fcIndex = (fcIndex + 1) % len;
      renderFlashcardsView();
    });
    dom.fcShuffleBtn.addEventListener('click', () => {
      audio.playClick();
      const cards = getFilteredFlashcards();
      fcOrderIds = shuffle(cards.map((c) => c.id));
      fcIndex = 0;
      renderFlashcardsView();
    });
    document.querySelectorAll('#fcLangFilter .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        fcLangFilter = btn.dataset.fclang;
        fcIndex = 0;
        renderFlashcardsView();
      });
    });

    // Word popover Add/Remove Flashcard button (groups Hebrew verbs by Shoresh!)
    dom.wpFlashBtn.addEventListener('click', () => {
      if (!popoverWordObj) return;
      const p = getActiveProfile();
      const key = flashcardKey(popoverWordObj.word, popoverWordObj.lang, popoverWordObj.verbFam);
      const existsIdx = p.flashcards.findIndex((c) => c.id === key);
      if (existsIdx >= 0) {
        p.flashcards.splice(existsIdx, 1);
      } else {
        p.flashcards.unshift({
          id: key,
          word: popoverWordObj.word,
          lang: popoverWordObj.lang,
          def: popoverWordObj.def,
          storyTitle: popoverWordObj.storyTitle,
          verbFam: popoverWordObj.verbFam || null,
          addedAt: new Date().toISOString()
        });
      }
      audio.playClick();
      checkAndUnlockBadges(null, p);
      saveAllProfiles();
      updateBadgeCount();
      syncPopoverFlashBtn();
    });

    document.querySelectorAll('#libraryLangFilter .seg-btn, #parentLangFilter .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        settings.langFilter = btn.dataset.lang;
        storage.saveSettings(settings);
        syncLangFilterButtons();
        renderLibrary();
      });
    });

    document.querySelectorAll('#libraryGradeFilter .seg-btn, #parentGradeFilter .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        settings.gradeFilter = btn.dataset.grade;
        storage.saveSettings(settings);
        syncLangFilterButtons();
        renderLibrary();
      });
    });

    document.querySelectorAll('.step-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        setStep(btn.dataset.step);
      });
    });

    dom.nikudotToggleBtn.addEventListener('click', () => {
      audio.playClick();
      storyNikudotOn = !storyNikudotOn;
      if (session) session.usedNikudot = storyNikudotOn;
      renderStoryHeader();
      renderReadStep();
      if (currentStep === 'quiz') renderQuizStep();
      if (currentStep === 'scramble') renderScrambleStep(false);
    });

    dom.readAloudBtn.addEventListener('click', toggleReadAloud);
    dom.toQuizBtn.addEventListener('click', () => { audio.playClick(); setStep('quiz'); });
    dom.nextQuestionBtn.addEventListener('click', () => {
      audio.playClick();
      session.quizIdx += 1;
      renderQuizStep();
    });

    dom.checkScrambleBtn.addEventListener('click', checkScrambleOrder);
    dom.toSummaryBtn.addEventListener('click', () => { audio.playClick(); setStep('summary'); });

    dom.wpCloseBtn.addEventListener('click', hidePopover);
    document.addEventListener('click', (e) => {
      if (!dom.wordPopover.contains(e.target) && !e.target.classList.contains('w-token')) {
        hidePopover();
      }
    });

    dom.badgesBtn.addEventListener('click', openBadgesModal);
    dom.closeBadgesBtn.addEventListener('click', () => dom.badgesModal.classList.add('hidden'));
    dom.rewardTabBadges.addEventListener('click', () => {
      audio.playClick();
      dom.rewardTabBadges.classList.add('active');
      dom.rewardTabStickers.classList.remove('active');
      dom.badgesGrid.classList.remove('hidden');
      dom.stickersGrid.classList.add('hidden');
    });
    dom.rewardTabStickers.addEventListener('click', () => {
      audio.playClick();
      dom.rewardTabStickers.classList.add('active');
      dom.rewardTabBadges.classList.remove('active');
      dom.stickersGrid.classList.remove('hidden');
      dom.badgesGrid.classList.add('hidden');
    });

    dom.parentsBtn.addEventListener('click', openParentGate);
    dom.closeGateBtn.addEventListener('click', () => dom.parentGateModal.classList.add('hidden'));
    dom.closeParentBtn.addEventListener('click', () => {
      dom.parentModal.classList.add('hidden');
      if (activeStory && currentStep === 'read') renderReadStep();
      renderLibrary();
    });

    document.querySelectorAll('.mtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        const tab = btn.dataset.mtab;
        document.querySelectorAll('.mtab').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.mtab-panel').forEach((p) => p.classList.toggle('active', p.id === `mtab-${tab}`));
        if (tab === 'progress') renderParentDashboard();
        if (tab === 'settings') syncParentSettingsUI();
      });
    });

    dom.printReportBtn.addEventListener('click', () => window.print());
    dom.clearResultsBtn.addEventListener('click', () => {
      const p = getActiveProfile();
      if (window.confirm(`Clear all saved story results, badges, and stickers for ${p.name}?`)) {
        p.results = [];
        p.badges = [];
        p.stickers = [];
        saveAllProfiles();
        updateBadgeCount();
        renderParentDashboard();
        renderLibrary();
      }
    });

    dom.toggleDefaultNikudot.addEventListener('change', () => {
      settings.showNikudot = dom.toggleDefaultNikudot.checked;
      storage.saveSettings(settings);
    });
    dom.toggleVocabHints.addEventListener('change', () => {
      settings.showVocabHints = dom.toggleVocabHints.checked;
      storage.saveSettings(settings);
    });
    dom.toggleAutoReadDefs.addEventListener('change', () => {
      settings.autoReadDefinitions = dom.toggleAutoReadDefs.checked;
      storage.saveSettings(settings);
    });
    document.querySelectorAll('#fontSizeSeg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        settings.fontScale = btn.dataset.fsize;
        storage.saveSettings(settings);
        syncParentSettingsUI();
      });
    });
    document.querySelectorAll('#fcModeSeg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        settings.flashcardMode = btn.dataset.fcmode;
        storage.saveSettings(settings);
        syncParentSettingsUI();
        if (dom.flashcardsView.classList.contains('active')) renderFlashcardsView();
      });
    });

    dom.enVoiceSelect.addEventListener('change', () => {
      settings.enVoiceName = dom.enVoiceSelect.value;
      audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
      storage.saveSettings(settings);
      syncParentSettingsUI();
    });
    dom.heVoiceSelect.addEventListener('change', () => {
      settings.heVoiceName = dom.heVoiceSelect.value;
      audio.setPreferredVoices(settings.enVoiceName, settings.heVoiceName);
      storage.saveSettings(settings);
      syncParentSettingsUI();
    });
    dom.testEnBtn.addEventListener('click', () => audio.speakOnce('Great reading today! Let’s explore a brand new story.', 'en'));
    dom.testHeBtn.addEventListener('click', () => audio.speakOnce('שָׁלוֹם! בּוֹאִי נִקְרָא סִפּוּר כֵּיפִי יַחַד!', 'he'));

    // Custom story builder
    dom.customStoryForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const title = dom.csTitle.value.trim();
      const lang = dom.csLang.value;
      const grade = dom.csGrade.value !== '' ? Number(dom.csGrade.value) : 3;
      const bodyRaw = dom.csBody.value.trim();
      if (!title || !bodyRaw) return;

      const paragraphs = bodyRaw.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
      const qText = dom.csQuestion.value.trim();
      const ansText = dom.csAnswer.value.trim();
      const distractors = dom.csDistractors.value.split(',').map((s) => s.trim()).filter(Boolean);

      const quiz = [];
      if (qText && ansText && distractors.length >= 1) {
        const allChoices = shuffle([ansText, ...distractors.slice(0, 3)]);
        quiz.push({
          id: 'cq1',
          skill: 'detail',
          prompt: qText,
          choices: allChoices,
          correct: allChoices.indexOf(ansText),
          hint: 'Re-read the story carefully to check!'
        });
      }

      // Build simple scramble from up to 4 paragraphs if available
      const scramble = paragraphs.length >= 2
        ? paragraphs.slice(0, 4).map((p) => p.split(/[.!?]/)[0].trim() + '.')
        : [];

      const story = {
        id: `custom-${Date.now()}`,
        grade,
        lang,
        title,
        subtitle: 'Custom family story',
        icon: '💌',
        coverBg: 'linear-gradient(135deg, #fbcfe8 0%, #c7d2fe 100%)',
        tags: ['Custom'],
        level: `${grade === 0 ? 'Starter (Early G1)' : `Grade ${grade}`} • Custom Story`,
        paragraphs,
        vocab: {},
        quiz,
        scramble
      };

      customStories = storage.saveCustomStory(story);
      dom.customStoryForm.reset();
      dom.csFeedback.textContent = `✓ Added "${title}" to the bookshelf!`;
      setTimeout(() => { dom.csFeedback.textContent = ''; }, 3000);
      renderCustomStoriesList();
      renderLibrary();
    });
  }

  // Init
  renderProfileBar();
  updateBadgeCount();
  renderThemeFilters();
  renderLibrary();
  bindEvents();
})();

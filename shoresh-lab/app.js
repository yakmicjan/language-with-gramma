(function () {
  const { VERBS_50, PREFIX_CHALLENGES, PREFIX_INFO } = window.SLAB.data;
  const $ = (id) => document.getElementById(id);

  // ==========================================================
  // Simple Audio Engine (Natural Hebrew voice + cozy chimes)
  // ==========================================================
  let audioCtx = null;
  let voices = [];

  // iOS / Mobile speechSynthesis gesture unlock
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
    g.gain.linearRampToValueAtTime(vol || 0.14, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playOk() {
    tone(523.25, 0.14, 'triangle', 0.14, 0);
    tone(659.25, 0.16, 'triangle', 0.14, 0.09);
    tone(783.99, 0.24, 'triangle', 0.15, 0.18);
  }
  function playHint() {
    tone(320, 0.13, 'sine', 0.11, 0);
    tone(255, 0.16, 'sine', 0.09, 0.1);
  }
  function playClick() { tone(560, 0.05, 'sine', 0.07, 0); }

  function refreshVoices() {
    if ('speechSynthesis' in window) voices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function speakHe(text) {
    if (!('speechSynthesis' in window) || !text) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    if (!voices.length) refreshVoices();
    const heVoices = voices
      .filter((v) => v.lang && (v.lang.toLowerCase().startsWith('he') || v.lang.toLowerCase().startsWith('iw')))
      .sort((a, b) => {
        const score = (v) => {
          const n = (v.name || '').toLowerCase();
          return (n.includes('natural') || n.includes('neural') ? 50 : 0) + (n.includes('hila') ? 20 : 0) + (n.includes('avri') ? 15 : 0);
        };
        return score(b) - score(a);
      });

    const trySpeak = (useVoice) => {
      const u = new SpeechSynthesisUtterance(text);
      if (useVoice && heVoices[0]) {
        u.voice = heVoices[0];
        u.lang = heVoices[0].lang;
      } else {
        u.lang = 'he-IL';
      }
      u.rate = 0.82;
      u.pitch = 1.03;
      u.onerror = () => {
        if (useVoice && heVoices[0]) setTimeout(() => trySpeak(false), 60);
      };
      try { window.speechSynthesis.speak(u); } catch (e) {}
    };
    setTimeout(() => trySpeak(true), 45);
  }

  // ==========================================================
  // Helpers & State
  // ==========================================================
  function stripNiqqud(s) {
    return (s || '').replace(/[\u0591-\u05C7]/g, '');
  }
  function fmtHe(s) {
    return showNikudot ? s : stripNiqqud(s);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const SCORE_KEY = 'slab_score_v1';
  let savedScore = { score: 0, streak: 0 };
  try {
    const r = JSON.parse(localStorage.getItem(SCORE_KEY) || 'null');
    if (r) savedScore = { score: Number(r.score) || 0, streak: Number(r.streak) || 0 };
  } catch (e) {}

  let showNikudot = true;
  let maxLevel = 2; // 1 = Starter 20, 2 = All 50
  let activeMode = 'time';
  let activeBinyan = 'all';

  let tmState = null;
  let sdState = null;
  let ppState = null;
  let lastVerbId = null;
  let lastPrefixWord = null;

  function addPoint(correct) {
    if (correct) {
      savedScore.score += 1;
      savedScore.streak += 1;
    } else {
      savedScore.streak = 0;
    }
    try { localStorage.setItem(SCORE_KEY, JSON.stringify(savedScore)); } catch (e) {}
    $('scoreVal').textContent = String(savedScore.score);
    $('streakVal').textContent = String(savedScore.streak);
  }

  function getPool() {
    return VERBS_50.filter((v) => v.level <= maxLevel);
  }

  function pickVerb() {
    const pool = getPool();
    let cand = pool.filter((v) => v.id !== lastVerbId);
    if (!cand.length) cand = pool;
    const v = cand[Math.floor(Math.random() * cand.length)];
    lastVerbId = v.id;
    return v;
  }

  function renderFamilyStrip(v) {
    return `
      <div class="family-strip">
        <div class="fam-cell"><small>Infinitive</small><strong>${fmtHe(v.inf)}</strong></div>
        <div class="fam-cell"><small>Past • עבר</small><strong>${fmtHe(v.pastM)} / ${fmtHe(v.pastF)}</strong></div>
        <div class="fam-cell"><small>Present • הווה</small><strong>${fmtHe(v.presentM)} / ${fmtHe(v.presentF)}</strong></div>
        <div class="fam-cell"><small>Future • עתיד</small><strong>${fmtHe(v.futureM)} / ${fmtHe(v.futureF)}</strong></div>
      </div>
    `;
  }

  // ==========================================================
  // MODE 1: Verb Time Machine (Past / Present / Future)
  // ==========================================================
  function nextTimeRound() {
    const v = pickVerb();
    const combos = [
      { tense: 'past', form: v.pastM, who: 'He / הוּא' },
      { tense: 'past', form: v.pastF, who: 'She / הִיא' },
      { tense: 'present', form: v.presentM, who: 'He / הוּא' },
      { tense: 'present', form: v.presentF, who: 'She / הִיא' },
      { tense: 'future', form: v.futureM, who: 'He / הוּא' },
      { tense: 'future', form: v.futureF, who: 'She / הִיא' }
    ];
    const pick = combos[Math.floor(Math.random() * combos.length)];
    tmState = { verb: v, pick, done: false, missed: false };
    renderTimeRound();
  }

  function renderTimeRound() {
    if (!tmState) return;
    const { verb, pick } = tmState;
    $('tmWord').textContent = fmtHe(pick.form);
    $('tmWhoChip').textContent = fmtHe(pick.who);
    $('tmMeaning').textContent = verb.meaning;
    $('tmMeaning').classList.add('hidden');
    $('tmHintBtn').textContent = '💡 Show Meaning';
    $('tmFeedback').classList.add('hidden');
    $('tmNextBtn').classList.add('hidden');

    document.querySelectorAll('.portal-btn').forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove('picked-right', 'picked-wrong');
    });
  }

  function handlePortalPick(tense, btnEl) {
    if (!tmState || tmState.done) return;
    const { verb, pick } = tmState;
    const tenseLabels = { past: 'Past (עָבָר)', present: 'Present (הוֹוֶה)', future: 'Future (עָתִיד)' };

    if (tense === pick.tense) {
      tmState.done = true;
      btnEl.classList.add('picked-right');
      document.querySelectorAll('.portal-btn').forEach((b) => { b.disabled = true; });
      playOk();
      addPoint(!tmState.missed);
      $('tmFeedback').className = 'feedback-card ok';
      $('tmFeedback').innerHTML =
        `✓ Yes! <strong>${fmtHe(pick.form)}</strong> is <strong>${fmtHe(tenseLabels[pick.tense])}</strong> • ` +
        `שׁוֹרֶשׁ: <strong>${verb.root}</strong> (<em>${verb.meaning}</em>)` +
        renderFamilyStrip(verb);
      $('tmFeedback').classList.remove('hidden');
      $('tmNextBtn').classList.remove('hidden');
    } else {
      tmState.missed = true;
      btnEl.classList.add('picked-wrong');
      btnEl.disabled = true;
      playHint();
      $('tmFeedback').className = 'feedback-card warn';
      const tip = pick.tense === 'future'
        ? 'Hint: Future verbs often start with <strong>י</strong> or <strong>ת</strong>!'
        : pick.tense === 'present'
          ? 'Hint: Present verbs describe what is happening <strong>today</strong>!'
          : 'Hint: Past verbs describe what already happened <strong>yesterday</strong>!';
      $('tmFeedback').innerHTML = `Not quite — try another portal! ${tip}`;
      $('tmFeedback').classList.remove('hidden');
    }
  }

  // ==========================================================
  // MODE 2: Shoresh Detective
  // ==========================================================
  function buildRootDistractors(targetVerb) {
    const pool = VERBS_50.filter((v) => v.root !== targetVerb.root);
    const tLetters = targetVerb.root.split('–');
    // Prefer trickier distractors that share 1 letter with the true root!
    const scored = pool.map((v) => {
      const rLetters = v.root.split('–');
      const overlap = rLetters.filter((l) => tLetters.includes(l)).length;
      return { root: v.root, score: overlap + Math.random() * 0.8 };
    }).sort((a, b) => b.score - a.score);

    const unique = [targetVerb.root];
    for (const item of scored) {
      if (!unique.includes(item.root)) unique.push(item.root);
      if (unique.length === 4) break;
    }
    return shuffle(unique);
  }

  function nextShoreshRound() {
    const v = pickVerb();
    const forms = [
      { form: v.pastM, label: 'Past • He' },
      { form: v.pastF, label: 'Past • She' },
      { form: v.presentM, label: 'Present • He' },
      { form: v.presentF, label: 'Present • She' },
      { form: v.futureM, label: 'Future • He' },
      { form: v.futureF, label: 'Future • She' },
      { form: v.inf, label: 'Infinitive' }
    ];
    const pick = forms[Math.floor(Math.random() * forms.length)];
    sdState = {
      verb: v,
      pick,
      choices: buildRootDistractors(v),
      done: false,
      missed: false
    };
    renderShoreshRound();
  }

  function renderShoreshRound() {
    if (!sdState) return;
    const { verb, pick, choices } = sdState;
    $('sdWord').textContent = fmtHe(pick.form);
    $('sdTenseChip').textContent = pick.label;
    $('sdBinyanChip').textContent = verb.binyan;
    $('sdMeaning').textContent = verb.meaning;
    $('sdMeaning').classList.add('hidden');
    $('sdHintBtn').textContent = '💡 Show Meaning';
    $('sdFeedback').classList.add('hidden');
    $('sdNextBtn').classList.add('hidden');

    const grid = $('sdChoices');
    grid.innerHTML = '';
    choices.forEach((rootStr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'root-choice-btn';
      btn.setAttribute('dir', 'rtl');
      btn.textContent = rootStr;
      btn.addEventListener('click', () => {
        if (sdState.done) return;
        if (rootStr === verb.root) {
          sdState.done = true;
          btn.classList.add('picked-right');
          grid.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          playOk();
          addPoint(!sdState.missed);
          $('sdFeedback').className = 'feedback-card ok';
          $('sdFeedback').innerHTML =
            `🔎 Awesome detective work! The root is <strong>${verb.root}</strong> (<em>${verb.meaning}</em>).` +
            renderFamilyStrip(verb);
          $('sdFeedback').classList.remove('hidden');
          $('sdNextBtn').classList.remove('hidden');
        } else {
          sdState.missed = true;
          btn.classList.add('picked-wrong');
          btn.disabled = true;
          playHint();
          $('sdFeedback').className = 'feedback-card warn';
          $('sdFeedback').innerHTML = 'Not that root — look closely at the core consonant letters!';
          $('sdFeedback').classList.remove('hidden');
        }
      });
      grid.appendChild(btn);
    });
  }

  // ==========================================================
  // MODE 3: Prefix Peeler
  // ==========================================================
  function nextPrefixRound() {
    let cand = PREFIX_CHALLENGES.filter((p) => p.plain !== lastPrefixWord);
    if (!cand.length) cand = PREFIX_CHALLENGES;
    const item = cand[Math.floor(Math.random() * cand.length)];
    lastPrefixWord = item.plain;
    ppState = { item, peeled: [], done: false, missed: false };
    renderPrefixRound();
  }

  function renderPrefixRound() {
    if (!ppState) return;
    const { item, peeled, done } = ppState;
    $('ppWord').textContent = done ? fmtHe(item.stem) : fmtHe(item.word);
    $('ppMeaningChip').textContent = `Meaning: ${item.meaning}`;
    const remaining = item.prefixes.length - peeled.length;
    $('ppProgressChip').textContent = done
      ? `✓ Core word revealed: ${fmtHe(item.stem)}!`
      : `Peel ${remaining} prefix ${remaining === 1 ? 'letter' : 'letters'} from the front!`;

    const grid = $('ppStickers');
    grid.innerHTML = '';
    PREFIX_INFO.forEach((pi) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prefix-sticker-btn';
      btn.style.background = pi.color;
      if (peeled.includes(pi.ch)) {
        btn.classList.add('peeled');
        btn.disabled = true;
      }
      if (done) btn.disabled = true;
      btn.innerHTML = `<strong>${pi.ch}</strong><span>${pi.label}</span>`;
      btn.addEventListener('click', () => {
        if (ppState.done) return;
        if (item.prefixes.includes(pi.ch) && !ppState.peeled.includes(pi.ch)) {
          ppState.peeled.push(pi.ch);
          playClick();
          if (ppState.peeled.length === item.prefixes.length) {
            ppState.done = true;
            playOk();
            addPoint(!ppState.missed);
            $('ppFeedback').className = 'feedback-card ok';
            $('ppFeedback').innerHTML =
              `🎉 You peeled off <strong>${item.prefixes.join(' + ')}</strong> from <strong>${fmtHe(item.word)}</strong> ` +
              `and revealed the core word: <strong style="font-family:var(--font-he);font-size:24px">${fmtHe(item.stem)}</strong>!`;
            $('ppFeedback').classList.remove('hidden');
            $('ppNextBtn').classList.remove('hidden');
          } else {
            $('ppFeedback').className = 'feedback-card ok';
            $('ppFeedback').innerHTML = `✓ Nice peel! <strong>${pi.ch}</strong> (${pi.label}) came right off — now find the next prefix!`;
            $('ppFeedback').classList.remove('hidden');
          }
          renderPrefixRound();
        } else {
          ppState.missed = true;
          playHint();
          btn.classList.add('wrong-try');
          setTimeout(() => btn.classList.remove('wrong-try'), 360);
          $('ppFeedback').className = 'feedback-card warn';
          $('ppFeedback').innerHTML = `Not <strong>${pi.ch}</strong> — look at the very front of the word (on the right side in Hebrew)!`;
          $('ppFeedback').classList.remove('hidden');
        }
      });
      grid.appendChild(btn);
    });

    if (!done && !peeled.length) {
      $('ppFeedback').classList.add('hidden');
      $('ppNextBtn').classList.add('hidden');
    }
  }

  // ==========================================================
  // MODE 4: 50-Verb Explorer
  // ==========================================================
  function renderExplorer() {
    const q = ($('exSearch').value || '').trim().toLowerCase();
    const list = getPool().filter((v) => {
      if (activeBinyan !== 'all' && v.binyan !== activeBinyan) return false;
      if (!q) return true;
      return v.meaning.toLowerCase().includes(q) ||
        v.root.includes(q) ||
        stripNiqqud(v.inf).includes(q) ||
        stripNiqqud(v.presentM).includes(q) ||
        stripNiqqud(v.pastM).includes(q);
    });

    $('exCount').textContent = `Showing ${list.length} of ${getPool().length} verbs — click any tense to hear it!`;
    const grid = $('exGrid');
    grid.innerHTML = '';

    list.forEach((v) => {
      const card = document.createElement('div');
      card.className = 'verb-card';
      card.innerHTML = `
        <div class="vc-top">
          <span class="vc-root" dir="rtl">${v.root}</span>
          <span class="vc-binyan">${v.binyan}</span>
        </div>
        <div class="vc-meaning">${v.meaning}</div>
        <div class="vc-forms">
          <button type="button" class="vc-form-btn" data-say="${v.inf}"><small>Infinitive</small><strong>${fmtHe(v.inf)}</strong></button>
          <button type="button" class="vc-form-btn" data-say="${v.pastM}"><small>Past • He / She</small><strong>${fmtHe(v.pastM)} / ${fmtHe(v.pastF)}</strong></button>
          <button type="button" class="vc-form-btn" data-say="${v.presentM}"><small>Present • M / F</small><strong>${fmtHe(v.presentM)} / ${fmtHe(v.presentF)}</strong></button>
          <button type="button" class="vc-form-btn" data-say="${v.futureM}"><small>Future • He / She</small><strong>${fmtHe(v.futureM)} / ${fmtHe(v.futureF)}</strong></button>
        </div>
      `;
      card.querySelectorAll('.vc-form-btn').forEach((b) => {
        b.addEventListener('click', () => speakHe(b.dataset.say));
      });
      grid.appendChild(card);
    });
  }

  // ==========================================================
  // Events & Init
  // ==========================================================
  function switchMode(mode) {
    activeMode = mode;
    playClick();
    document.querySelectorAll('.mode-tab').forEach((t) => t.classList.toggle('active', t.dataset.mode === mode));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${mode}`));
    if (mode === 'time' && !tmState) nextTimeRound();
    if (mode === 'shoresh' && !sdState) nextShoreshRound();
    if (mode === 'prefix' && !ppState) nextPrefixRound();
    if (mode === 'explorer') renderExplorer();
  }

  function bindEvents() {
    document.querySelectorAll('.mode-tab').forEach((t) => {
      t.addEventListener('click', () => switchMode(t.dataset.mode));
    });

    $('nikudotBtn').addEventListener('click', () => {
      playClick();
      showNikudot = !showNikudot;
      $('nikudotBtn').classList.toggle('off', !showNikudot);
      $('nikudotBtn').textContent = showNikudot ? 'עִם נִקּוּד (ON)' : 'בלי ניקוד (OFF)';
      if (tmState) renderTimeRound();
      if (sdState) renderShoreshRound();
      if (ppState) renderPrefixRound();
      renderExplorer();
    });

    document.querySelectorAll('#levelSeg button').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick();
        maxLevel = Number(btn.dataset.lvl);
        document.querySelectorAll('#levelSeg button').forEach((b) => b.classList.toggle('active', b === btn));
        nextTimeRound();
        nextShoreshRound();
        renderExplorer();
      });
    });

    $('resetScoreBtn').addEventListener('click', () => {
      savedScore = { score: 0, streak: 0 };
      try { localStorage.setItem(SCORE_KEY, JSON.stringify(savedScore)); } catch (e) {}
      $('scoreVal').textContent = '0';
      $('streakVal').textContent = '0';
    });

    // Time Machine
    $('tmHearBtn').addEventListener('click', () => { if (tmState) speakHe(tmState.pick.form); });
    $('tmHintBtn').addEventListener('click', () => {
      const hidden = $('tmMeaning').classList.toggle('hidden');
      $('tmHintBtn').textContent = hidden ? '💡 Show Meaning' : '🙈 Hide Meaning';
    });
    document.querySelectorAll('.portal-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePortalPick(btn.dataset.tense, btn));
    });
    $('tmNextBtn').addEventListener('click', () => { playClick(); nextTimeRound(); });

    // Shoresh Detective
    $('sdHearBtn').addEventListener('click', () => { if (sdState) speakHe(sdState.pick.form); });
    $('sdHintBtn').addEventListener('click', () => {
      const hidden = $('sdMeaning').classList.toggle('hidden');
      $('sdHintBtn').textContent = hidden ? '💡 Show Meaning' : '🙈 Hide Meaning';
    });
    $('sdNextBtn').addEventListener('click', () => { playClick(); nextShoreshRound(); });

    // Prefix Peeler
    $('ppHearBtn').addEventListener('click', () => { if (ppState) speakHe(ppState.item.word); });
    $('ppNextBtn').addEventListener('click', () => { playClick(); nextPrefixRound(); });

    // Explorer
    $('exSearch').addEventListener('input', renderExplorer);
    document.querySelectorAll('#binyanFilter button').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick();
        activeBinyan = btn.dataset.bin;
        document.querySelectorAll('#binyanFilter button').forEach((b) => b.classList.toggle('active', b === btn));
        renderExplorer();
      });
    });
  }

  $('scoreVal').textContent = String(savedScore.score);
  $('streakVal').textContent = String(savedScore.streak);
  bindEvents();
  nextTimeRound();
  nextShoreshRound();
  nextPrefixRound();
})();

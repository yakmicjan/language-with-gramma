(function () {
  // ==========================================================
  // Letter Playground — Additional Interactive Mini-Games
  // 1. Hungry Frog (stretchy SVG tongue + chomp animation)
  // 2. Flip & Match (3D memory cards: Same / Big↔Little / Letter↔Picture)
  // 3. Flashlight Seek (mouse spotlight beam in starry night garden)
  // ==========================================================

  const $ = (id) => document.getElementById(id);

  function createGamesEngine(ctx) {
    const { data, audio } = window.LWG;

    // ========================================================
    // GAME 2: HUNGRY FROG
    // ========================================================
    const frog = (function () {
      const stage = $('frogStage');
      const bugsLayer = $('frogBugsLayer');
      const tongueSvg = $('frogTongueSvg');
      const tongueLine = $('frogTongueLine');
      const tongueTip = $('frogTongueTip');
      const freddie = $('freddieFrog');

      let active = false;
      let target = null;
      let choices = [];
      let locked = false;
      let misses = 0;
      let bugs = [];
      let bobRaf = null;
      let roundTimer = null;

      freddie.addEventListener('click', () => {
        if (!active || !target) return;
        audio.playFrogRibbit();
        setFrogState('munch');
        ctx.speakTarget(target, choices);
      });

      function setFrogState(st) {
        freddie.classList.remove('state-idle', 'state-open', 'state-munch', 'state-ribbit');
        void freddie.offsetWidth;
        freddie.classList.add(`state-${st}`);
        if (st === 'munch' || st === 'ribbit') {
          setTimeout(() => {
            if (freddie.classList.contains(`state-${st}`)) {
              freddie.classList.remove(`state-${st}`);
              freddie.classList.add('state-idle');
            }
          }, 950);
        }
      }

      function computeBugSlots(count) {
        // Upper & mid pond coordinates so Freddie at center-bottom is never covered!
        const layouts = {
          1: [{ x: 50, y: 32 }],
          2: [{ x: 30, y: 34 }, { x: 70, y: 34 }],
          3: [{ x: 22, y: 38 }, { x: 50, y: 25 }, { x: 78, y: 38 }],
          4: [{ x: 18, y: 30 }, { x: 39, y: 46 }, { x: 61, y: 28 }, { x: 82, y: 44 }],
          5: [{ x: 16, y: 34 }, { x: 34, y: 49 }, { x: 50, y: 24 }, { x: 66, y: 49 }, { x: 84, y: 34 }],
          6: [{ x: 16, y: 26 }, { x: 50, y: 22 }, { x: 84, y: 26 }, { x: 22, y: 52 }, { x: 50, y: 45 }, { x: 78, y: 52 }]
        };
        return ctx.shuffle(layouts[count] || layouts[4]);
      }

      function startBobbing() {
        stopBobbing();
        const t0 = performance.now();
        const tick = (now) => {
          const t = (now - t0) / 1000;
          bugs.forEach((b) => {
            if (b.caught) return;
            const dx = Math.sin(t * b.speed + b.phase) * 8;
            const dy = Math.cos(t * b.speed * 1.2 + b.phase) * 9;
            b.wrap.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px))`;
          });
          bobRaf = requestAnimationFrame(tick);
        };
        bobRaf = requestAnimationFrame(tick);
      }

      function stopBobbing() {
        if (bobRaf) {
          cancelAnimationFrame(bobRaf);
          bobRaf = null;
        }
      }

      function nextRound() {
        if (!active) return;
        clearTimeout(roundTimer);
        stopBobbing();
        locked = false;
        misses = 0;
        tongueLine.classList.add('hidden');
        tongueTip.classList.add('hidden');
        setFrogState('idle');

        const s = ctx.getSettings();
        const round = ctx.pickChoicesForCount(s.frogBugCount);
        target = round.target;
        choices = round.choices;

        ctx.renderStandardPrompt(target, choices, 'Feed Freddie', 'Click the matching letter snack!');

        bugsLayer.innerHTML = '';
        bugs = [];
        const slots = computeBugSlots(choices.length);
        const stageW = stage.clientWidth || window.innerWidth - 60;
        const sizePx = Math.round(Math.max(98, Math.min(138, stageW / 6.2)));
        const colorCode = s.colorCodeLang && s.mode === 'both';

        choices.forEach((letter, idx) => {
          const wrap = document.createElement('div');
          wrap.className = 'frog-bug-wrap';
          wrap.style.left = `${slots[idx].x}%`;
          wrap.style.top = `${slots[idx].y}%`;

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `frog-bug lang-${letter.lang}`;
          btn.style.setProperty('--bsize', `${sizePx}px`);
          btn.style.animationDelay = `${idx * 0.05}s`;
          if (colorCode) btn.classList.add(letter.lang === 'he' ? 'coded-he' : 'coded-en');

          const span = document.createElement('span');
          span.className = 'frog-bug-char';
          span.textContent = letter.char;
          if (letter.lang === 'he') span.setAttribute('dir', 'rtl');
          btn.appendChild(span);

          const bugObj = {
            wrap,
            el: btn,
            letter,
            caught: false,
            phase: Math.random() * Math.PI * 2,
            speed: 1.3 + Math.random() * 0.6
          };

          btn.addEventListener('click', () => handleBugClick(bugObj));
          wrap.appendChild(btn);
          bugsLayer.appendChild(wrap);
          bugs.push(bugObj);
        });

        startBobbing();

        roundTimer = setTimeout(() => {
          if (active && target && !locked) ctx.speakTarget(target, choices);
        }, 230);
      }

      function handleBugClick(bugObj) {
        if (locked || !active || !target) return;

        if (bugObj.letter.id === target.id) {
          locked = true;
          bugObj.caught = true;
          bugObj.el.classList.remove('hint-glow');

          // Compute coordinates relative to #frogTongueSvg
          const svgRect = tongueSvg.getBoundingClientRect();
          const frogRect = freddie.getBoundingClientRect();
          const bugRect = bugObj.el.getBoundingClientRect();

          const mouthX = frogRect.left + frogRect.width * 0.5 - svgRect.left;
          const mouthY = frogRect.top + frogRect.height * 0.56 - svgRect.top;
          const bugX = bugRect.left + bugRect.width * 0.5 - svgRect.left;
          const bugY = bugRect.top + bugRect.height * 0.5 - svgRect.top;

          // 1. Open mouth & shoot tongue out!
          setFrogState('open');
          audio.playFrogTongue();
          tongueLine.setAttribute('x1', String(mouthX));
          tongueLine.setAttribute('y1', String(mouthY));
          tongueLine.setAttribute('x2', String(mouthX));
          tongueLine.setAttribute('y2', String(mouthY));
          tongueTip.setAttribute('cx', String(mouthX));
          tongueTip.setAttribute('cy', String(mouthY));
          tongueLine.classList.remove('hidden');
          tongueTip.classList.remove('hidden');

          const extendStart = performance.now();
          const extendDur = 135;

          const animateExtend = (now) => {
            const p = Math.min(1, (now - extendStart) / extendDur);
            const curX = mouthX + (bugX - mouthX) * p;
            const curY = mouthY + (bugY - mouthY) * p;
            tongueLine.setAttribute('x2', String(curX));
            tongueLine.setAttribute('y2', String(curY));
            tongueTip.setAttribute('cx', String(curX));
            tongueTip.setAttribute('cy', String(curY));

            if (p < 1) {
              requestAnimationFrame(animateExtend);
            } else {
              // 2. Reel tongue AND bug straight into Freddie's mouth!
              bugObj.wrap.classList.add('reeling-in');
              const retractStart = performance.now();
              const retractDur = 165;
              const animateRetract = (now2) => {
                const r = Math.min(1, (now2 - retractStart) / retractDur);
                const rx = bugX + (mouthX - bugX) * r;
                const ry = bugY + (mouthY - bugY) * r;
                tongueLine.setAttribute('x2', String(rx));
                tongueLine.setAttribute('y2', String(ry));
                tongueTip.setAttribute('cx', String(rx));
                tongueTip.setAttribute('cy', String(ry));
                bugObj.wrap.style.left = `${rx}px`;
                bugObj.wrap.style.top = `${ry}px`;
                bugObj.wrap.style.transform = `translate(-50%, -50%) scale(${(1 - r * 0.65).toFixed(2)})`;

                if (r < 1) {
                  requestAnimationFrame(animateRetract);
                } else {
                  // 3. Chomp & celebrate!
                  tongueLine.classList.add('hidden');
                  tongueTip.classList.add('hidden');
                  bugObj.wrap.style.opacity = '0';
                  setFrogState('munch');
                  audio.playFrogChomp();
                  ctx.setMascotState('happy');
                  ctx.spawnBurst(frogRect.left + frogRect.width * 0.5, frogRect.top + frogRect.height * 0.45, bugObj.letter.lang);

                  const praise = 'Yum! ' + data.PRAISE_PHRASES[Math.floor(Math.random() * data.PRAISE_PHRASES.length)];
                  ctx.showPraiseToast(praise);

                  const wonPrize = ctx.recordGameWin('frog');
                  if (!wonPrize) {
                    setTimeout(() => audio.speakPraise(praise, ctx.getSettings().ttsCompliments), 240);
                    roundTimer = setTimeout(() => {
                      if (active) nextRound();
                    }, 1250);
                  }
                }
              };
              requestAnimationFrame(animateRetract);
            }
          };
          requestAnimationFrame(animateExtend);
        } else {
          // Gentle ribbit miss
          misses += 1;
          audio.playFrogRibbit();
          setFrogState('ribbit');
          ctx.setMascotState('oops');
          bugObj.el.classList.remove('wrong-wobble');
          void bugObj.el.offsetWidth;
          bugObj.el.classList.add('wrong-wobble');
          setTimeout(() => bugObj.el.classList.add('dimmed'), 260);
          ctx.showPraiseToast('Ribbit! Try another snack!');

          if (misses >= 2) {
            const rightBug = bugs.find((b) => b.letter.id === target.id);
            if (rightBug) rightBug.el.classList.add('hint-glow');
          }
        }
      }

      return {
        start() {
          active = true;
          nextRound();
        },
        nextRound,
        stop() {
          active = false;
          stopBobbing();
          clearTimeout(roundTimer);
          tongueLine.classList.add('hidden');
          tongueTip.classList.add('hidden');
        },
        replay() {
          if (active && target) ctx.speakTarget(target, choices);
        },
        refreshBanner() {
          if (active && target) {
            ctx.renderStandardPrompt(target, choices, 'Feed Freddie', 'Click the matching letter snack!');
          }
        }
      };
    })();

    // ========================================================
    // GAME 3: FLIP & MATCH (Memory Cards)
    // ========================================================
    const memory = (function () {
      const grid = $('memoryGrid');
      const resetBtn = $('memoryResetBtn');

      let active = false;
      let cards = [];
      let flipped = [];
      let lockBoard = false;
      let matchedPairs = 0;
      let totalPairs = 4;
      let flipTimer = null;

      const HE_FINAL_PAIRS = {
        kaf: 'kaf-sofit',
        mem: 'mem-sofit',
        nun: 'nun-sofit',
        pe: 'pe-sofit',
        tsadi: 'tsadi-sofit'
      };

      resetBtn.addEventListener('click', () => {
        if (!active) return;
        audio.playClick();
        nextRound();
      });

      function buildDeck(pairCount, matchMode, settings) {
        let pool = ctx.getActivePool();
        if (pool.length === 0) pool = ctx.getFallbackPool();

        const pairs = [];

        if (matchMode === 'case') {
          // Build Upper<->Lower pairs for selected English & Regular<->Final for Hebrew
          const candidates = [];
          if (settings.mode === 'en' || settings.mode === 'both') {
            settings.enSelected.forEach((k) => {
              const up = data.BY_ID[`en-upper-${k}`];
              const lo = data.BY_ID[`en-lower-${k.toLowerCase()}`];
              if (up && lo) candidates.push({ a: up, b: lo, key: `en-${k}` });
            });
          }
          if (settings.mode === 'he' || settings.mode === 'both') {
            const heBaseKeys = new Set();
            settings.heSelected.forEach((raw) => {
              const clean = raw.replace('-sofit', '');
              heBaseKeys.add(clean);
            });
            heBaseKeys.forEach((bk) => {
              const reg = data.BY_ID[`he-${bk}`];
              const finKey = HE_FINAL_PAIRS[bk];
              const fin = finKey ? data.BY_ID[`he-${finKey}`] : null;
              if (reg && fin) {
                candidates.push({ a: reg, b: fin, key: `he-${bk}` });
              } else if (reg) {
                candidates.push({ a: reg, b: reg, key: `he-${bk}` });
              }
            });
          }
          const picked = ctx.shuffle(candidates).slice(0, pairCount);
          picked.forEach((p) => {
            pairs.push(
              { pairKey: p.key, type: 'letter', letter: p.a },
              { pairKey: p.key, type: 'letter', letter: p.b }
            );
          });
        } else if (matchMode === 'picture') {
          // Ensure distinct baseIds so two letters don't share the exact same icon on one board!
          const seenBase = new Set();
          const uniqueBasePool = [];
          ctx.shuffle(pool).forEach((l) => {
            if (!seenBase.has(l.baseId)) {
              seenBase.add(l.baseId);
              uniqueBasePool.push(l);
            }
          });
          const picked = uniqueBasePool.slice(0, pairCount);
          picked.forEach((l) => {
            pairs.push(
              { pairKey: l.baseId, type: 'letter', letter: l },
              { pairKey: l.baseId, type: 'picture', letter: l }
            );
          });
        }

        // Default 'same' mode (or fallback if pool had fewer items than pairCount)
        if (pairs.length === 0) {
          const uniquePool = ctx.shuffle(pool);
          const count = Math.min(pairCount, uniquePool.length);
          for (let i = 0; i < count; i++) {
            const l = uniquePool[i];
            pairs.push(
              { pairKey: l.id, type: 'letter', letter: l },
              { pairKey: l.id, type: 'letter', letter: l }
            );
          }
        }

        return ctx.shuffle(pairs);
      }

      function updateBannerStatus() {
        ctx.renderCustomBanner({
          headline: 'Flip & Match!',
          subline: `Pairs found: ${matchedPairs} of ${totalPairs}`,
          showHear: false,
          showBadge: false,
          showMemoryReset: true
        });
      }

      function nextRound() {
        if (!active) return;
        clearTimeout(flipTimer);
        flipped = [];
        lockBoard = false;
        matchedPairs = 0;

        const s = ctx.getSettings();
        const deck = buildDeck(s.memoryPairs, s.memoryMatchMode, s);
        totalPairs = Math.floor(deck.length / 2);

        grid.className = `memory-grid ${deck.length <= 6 ? 'cols-3' : 'cols-4'}`;
        grid.innerHTML = '';
        cards = [];
        const colorCode = s.colorCodeLang && s.mode === 'both';

        deck.forEach((item, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'mem-card';
          btn.setAttribute('aria-label', `Memory card ${idx + 1}`);

          const codedClass = colorCode ? (item.letter.lang === 'he' ? 'coded-he' : 'coded-en') : '';
          const frontContent = item.type === 'picture'
            ? `<span class="mem-pic-icon">${item.letter.icon}</span><span class="mem-pic-label">${item.letter.cue.split('(')[0].trim()}</span>`
            : `<span class="mem-char" ${item.letter.lang === 'he' ? 'dir="rtl"' : ''}>${item.letter.char}</span>`;

          btn.innerHTML = `
            <div class="mem-card-inner">
              <div class="mem-face mem-back">✨</div>
              <div class="mem-face mem-front lang-${item.letter.lang} ${codedClass}">
                ${frontContent}
              </div>
            </div>
          `;

          const cardObj = { el: btn, item, isFlipped: false, isMatched: false };
          btn.addEventListener('click', () => handleCardClick(cardObj));
          grid.appendChild(btn);
          cards.push(cardObj);
        });

        updateBannerStatus();
      }

      function handleCardClick(cardObj) {
        if (!active || lockBoard || cardObj.isFlipped || cardObj.isMatched) return;

        cardObj.isFlipped = true;
        cardObj.el.classList.add('flipped');
        audio.playCardFlip();

        // Speak the letter softly on flip to reinforce letter-sound memory!
        const s = ctx.getSettings();
        audio.speakLetterPrompt(cardObj.item.letter, {
          prefix: false,
          promptType: s.promptType,
          voiceLangPref: s.voiceLangPref,
          includeCaseLabel: s.memoryMatchMode === 'case' && cardObj.item.letter.lang === 'en'
        });

        flipped.push(cardObj);
        if (flipped.length < 2) return;

        lockBoard = true;
        const [c1, c2] = flipped;

        if (c1.item.pairKey === c2.item.pairKey) {
          // MATCH!
          flipTimer = setTimeout(() => {
            c1.isMatched = true;
            c2.isMatched = true;
            c1.el.classList.add('matched');
            c2.el.classList.add('matched');
            flipped = [];
            lockBoard = false;
            matchedPairs += 1;
            updateBannerStatus();

            const r1 = c1.el.getBoundingClientRect();
            const r2 = c2.el.getBoundingClientRect();
            ctx.spawnBurst(r1.left + r1.width / 2, r1.top + r1.height / 2, c1.item.letter.lang);
            ctx.spawnBurst(r2.left + r2.width / 2, r2.top + r2.height / 2, c2.item.letter.lang);
            audio.playCorrect();
            ctx.setMascotState('happy');

            if (matchedPairs >= totalPairs) {
              ctx.showPraiseToast('Board Cleared! Amazing memory!');
              flipTimer = setTimeout(() => {
                if (!active) return;
                const wonPrize = ctx.recordGameWin('memory');
                if (!wonPrize) {
                  audio.speakPraise('Awesome matching!', ctx.getSettings().ttsCompliments);
                  flipTimer = setTimeout(() => {
                    if (active) nextRound();
                  }, 1100);
                }
              }, 550);
            } else {
              ctx.showPraiseToast('Match!');
            }
          }, 320);
        } else {
          // Give kindergarteners a calm full second to observe both cards
          flipTimer = setTimeout(() => {
            audio.playWrong();
            c1.isFlipped = false;
            c2.isFlipped = false;
            c1.el.classList.remove('flipped');
            c2.el.classList.remove('flipped');
            flipped = [];
            lockBoard = false;
          }, 1050);
        }
      }

      return {
        start() {
          active = true;
          nextRound();
        },
        nextRound,
        stop() {
          active = false;
          clearTimeout(flipTimer);
        },
        replay() {},
        refreshBanner() {
          if (active) updateBannerStatus();
        }
      };
    })();

    // ========================================================
    // GAME 4: FLASHLIGHT SEEK (Starry Night Garden)
    // ========================================================
    const flashlight = (function () {
      const stage = $('flashlightStage');
      const starsLayer = $('nightStarsLayer');
      const targetsLayer = $('flashlightTargetsLayer');
      const darkMask = $('flashlightDarkMask');
      const cursorRing = $('flashlightCursorRing');
      const counterChip = $('seekCounterChip');

      let active = false;
      let starsBuilt = false;
      let target = null;
      let allRoundLetters = [];
      let spots = [];
      let foundCount = 0;
      let targetGoal = 3;
      let misses = 0;
      let locked = false;
      let roundTimer = null;

      // Well-spaced hiding coordinates across the night garden
      const GARDEN_SLOTS = [
        { x: 16, y: 26 }, { x: 38, y: 22 }, { x: 63, y: 25 }, { x: 84, y: 28 },
        { x: 24, y: 52 }, { x: 50, y: 48 }, { x: 76, y: 53 },
        { x: 17, y: 77 }, { x: 42, y: 76 }, { x: 67, y: 78 }, { x: 85, y: 75 }
      ];

      function ensureStars() {
        if (starsBuilt) return;
        starsBuilt = true;
        starsLayer.innerHTML = '';
        for (let i = 0; i < 36; i++) {
          const d = document.createElement('div');
          d.className = 'night-star-dot';
          d.style.left = `${4 + Math.random() * 92}%`;
          d.style.top = `${4 + Math.random() * 78}%`;
          d.style.animationDelay = `${(Math.random() * 2.5).toFixed(2)}s`;
          starsLayer.appendChild(d);
        }
      }

      function getBeamPx() {
        const rad = ctx.getSettings().flashlightRadius;
        if (rad === 'sm') return 105;
        if (rad === 'lg') return 195;
        return 145;
      }

      function updateBeamPosition(clientX, clientY) {
        const rect = stage.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
        const beamR = getBeamPx();

        darkMask.style.setProperty('--fx', `${x}px`);
        darkMask.style.setProperty('--fy', `${y}px`);
        cursorRing.style.setProperty('--fx', `${x}px`);
        cursorRing.style.setProperty('--fy', `${y}px`);

        // Gently highlight spots inside the flashlight circle!
        spots.forEach((sp) => {
          if (sp.found) return;
          const spX = (sp.slot.x / 100) * rect.width;
          const spY = (sp.slot.y / 100) * rect.height;
          const dist = Math.hypot(spX - x, spY - y);
          sp.el.classList.toggle('illuminated', dist < beamR * 0.92);
        });
      }

      stage.addEventListener('pointermove', (ev) => {
        if (!active) return;
        updateBeamPosition(ev.clientX, ev.clientY);
      });

      stage.addEventListener('pointerdown', (ev) => {
        if (!active) return;
        updateBeamPosition(ev.clientX, ev.clientY);
      });

      function renderSeekBanner() {
        if (!target) return;
        counterChip.textContent = `🔦 ${foundCount} / ${targetGoal}`;
        ctx.renderStandardPrompt(
          target,
          allRoundLetters,
          'Shine & Find',
          `Spot all ${targetGoal} matching letters hiding in the dark!`,
          true // show seekCounterChip
        );
      }

      function nextRound() {
        if (!active) return;
        ensureStars();
        clearTimeout(roundTimer);
        locked = false;
        foundCount = 0;
        misses = 0;
        stage.classList.remove('garden-lit');

        const s = ctx.getSettings();
        const beamR = getBeamPx();
        darkMask.style.setProperty('--fr', `${beamR}px`);
        cursorRing.style.setProperty('--fr', `${beamR}px`);

        let pool = ctx.getActivePool();
        if (pool.length === 0) pool = ctx.getFallbackPool();

        target = ctx.drawNextTarget(pool);
        targetGoal = s.flashlightTargets;

        const avoidSameBase = !s.showVisualPrompt && s.promptType === 'sound';
        let distractPool = pool.filter((l) => l.id !== target.id);
        if (avoidSameBase) {
          distractPool = distractPool.filter((l) => l.baseId !== target.baseId);
        }
        if (distractPool.length === 0) distractPool = [target];

        const items = [];
        for (let i = 0; i < targetGoal; i++) {
          items.push({ letter: target, isTarget: true });
        }
        const distractorCount = Math.min(5, GARDEN_SLOTS.length - targetGoal);
        const shuffledDist = ctx.shuffle(distractPool);
        for (let i = 0; i < distractorCount; i++) {
          items.push({ letter: shuffledDist[i % shuffledDist.length], isTarget: false });
        }

        allRoundLetters = items.map((x) => x.letter);
        const chosenSlots = ctx.shuffle(GARDEN_SLOTS).slice(0, items.length);
        const colorCode = s.colorCodeLang && s.mode === 'both';

        targetsLayer.innerHTML = '';
        spots = [];

        ctx.shuffle(items).forEach((entry, idx) => {
          const slot = chosenSlots[idx];
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `fl-spot lang-${entry.letter.lang}`;
          if (colorCode) btn.classList.add(entry.letter.lang === 'he' ? 'coded-he' : 'coded-en');
          btn.style.left = `${slot.x}%`;
          btn.style.top = `${slot.y}%`;
          btn.setAttribute('aria-label', `Hidden letter ${entry.letter.name}`);

          const span = document.createElement('span');
          span.className = 'fl-char';
          span.textContent = entry.letter.char;
          if (entry.letter.lang === 'he') span.setAttribute('dir', 'rtl');
          btn.appendChild(span);

          const spotObj = { el: btn, slot, letter: entry.letter, isTarget: entry.isTarget, found: false };
          btn.addEventListener('click', () => handleSpotClick(spotObj));
          targetsLayer.appendChild(btn);
          spots.push(spotObj);
        });

        renderSeekBanner();

        roundTimer = setTimeout(() => {
          if (active && target && !locked) ctx.speakTarget(target, allRoundLetters);
        }, 250);
      }

      function handleSpotClick(spotObj) {
        if (!active || locked || spotObj.found) return;

        if (spotObj.isTarget) {
          spotObj.found = true;
          spotObj.el.classList.remove('firefly-hint');
          spotObj.el.classList.add('found');
          foundCount += 1;
          audio.playSparkleFind();
          ctx.setMascotState('happy');

          const rect = spotObj.el.getBoundingClientRect();
          ctx.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, spotObj.letter.lang);
          renderSeekBanner();

          if (foundCount >= targetGoal) {
            locked = true;
            stage.classList.add('garden-lit');
            const praise = data.PRAISE_PHRASES[Math.floor(Math.random() * data.PRAISE_PHRASES.length)];
            ctx.showPraiseToast(`All ${targetGoal} found! ${praise}`);

            roundTimer = setTimeout(() => {
              if (!active) return;
              const wonPrize = ctx.recordGameWin('flashlight');
              if (!wonPrize) {
                audio.speakPraise(praise, ctx.getSettings().ttsCompliments);
                roundTimer = setTimeout(() => {
                  if (active) nextRound();
                }, 1250);
              }
            }, 650);
          } else {
            ctx.showPraiseToast(`${foundCount} of ${targetGoal} found!`);
          }
        } else {
          misses += 1;
          audio.playWrong();
          ctx.setMascotState('oops');
          spotObj.el.classList.remove('wrong-wobble');
          void spotObj.el.offsetWidth;
          spotObj.el.classList.add('wrong-wobble');
          setTimeout(() => spotObj.el.classList.add('dimmed'), 240);
          ctx.showPraiseToast('Keep shining your light!');

          if (misses >= 2) {
            spots.forEach((sp) => {
              if (sp.isTarget && !sp.found) sp.el.classList.add('firefly-hint');
            });
          }
        }
      }

      return {
        start() {
          active = true;
          nextRound();
        },
        nextRound,
        stop() {
          active = false;
          clearTimeout(roundTimer);
          stage.classList.remove('garden-lit');
        },
        replay() {
          if (active && target) ctx.speakTarget(target, allRoundLetters);
        },
        refreshBanner() {
          if (active) renderSeekBanner();
        }
      };
    })();

    return {
      frog,
      memory,
      flashlight
    };
  }

  window.LWG = window.LWG || {};
  window.LWG.createGamesEngine = createGamesEngine;
})();

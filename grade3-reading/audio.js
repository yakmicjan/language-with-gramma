(function () {
  let audioCtx = null;
  let voices = [];
  let prefEn = '';
  let prefHe = '';
  let readingQueue = [];
  let isReading = false;
  let onDoneCb = null;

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
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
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

  function playClick() { tone(560, 0.05, 'sine', 0.07, 0); }
  function playSuccess() {
    tone(523.25, 0.15, 'triangle', 0.15, 0);
    tone(659.25, 0.18, 'triangle', 0.15, 0.09);
    tone(783.99, 0.25, 'triangle', 0.16, 0.18);
  }
  function playHint() {
    tone(320, 0.14, 'sine', 0.11, 0);
    tone(265, 0.16, 'sine', 0.09, 0.1);
  }
  function playFanfare() {
    const seq = [523.25, 659.25, 783.99, 1046.5];
    seq.forEach((f, i) => tone(f, i === 3 ? 0.45 : 0.16, 'triangle', 0.17, i * 0.11));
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

  function isNatural(v) {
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

    let score = 10;
    if (vl === tl) score += 10;
    const n = (v.name || '').toLowerCase();
    if (n.includes('natural') || n.includes('neural')) score += 60;
    if (n.includes('online')) score += 25;
    if (n.includes('google')) score += 45;
    if (prefix === 'en') {
      if (n.includes('aria')) score += 22;
      if (n.includes('emma')) score += 20;
      if (n.includes('ana')) score += 18;
      if (n.includes('jenny')) score += 16;
      if (n.includes('david') || n.includes('mark')) score -= 10;
    }
    if (prefix === 'he') {
      if (n.includes('hila')) score += 22;
      if (n.includes('avri')) score += 18;
    }
    return score;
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

  function listVoices(lang) {
    if (!voices.length) refreshVoices();
    const code = lang === 'he' ? 'he-IL' : 'en-US';
    return voices
      .filter((v) => scoreVoice(v, code) >= 0)
      .sort((a, b) => scoreVoice(b, code) - scoreVoice(a, code));
  }

  function setPreferredVoices(enName, heName) {
    prefEn = enName || '';
    prefHe = heName || '';
  }

  function getVoiceStatus() {
    refreshVoices();
    const enV = pickVoice('en');
    const heV = pickVoice('he');
    return {
      supported: 'speechSynthesis' in window,
      enName: enV ? enV.name : null,
      heName: heV ? heV.name : null,
      enNatural: isNatural(enV),
      heNatural: isNatural(heV),
      enVoices: listVoices('en'),
      heVoices: listVoices('he')
    };
  }

  function stop() {
    isReading = false;
    readingQueue = [];
    onDoneCb = null;
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speakOnce(text, lang, rate) {
    if (!('speechSynthesis' in window) || !text) return;
    stop();
    const targetLang = lang === 'he' ? 'he-IL' : 'en-US';
    const trySpeak = (useVoice) => {
      const u = new SpeechSynthesisUtterance(text);
      if (useVoice) {
        const v = pickVoice(lang);
        if (v) { u.voice = v; u.lang = v.lang; }
        else u.lang = targetLang;
      } else {
        u.lang = targetLang;
      }
      u.rate = rate || (lang === 'he' ? 0.85 : 0.92);
      u.pitch = 1.04;
      u.onerror = () => {
        if (useVoice) setTimeout(() => trySpeak(false), 60);
      };
      try { window.speechSynthesis.speak(u); } catch (e) {}
    };
    setTimeout(() => trySpeak(true), 45);
  }

  function speakWordAndDefinition(word, wordLang, defText) {
    if (!('speechSynthesis' in window) || !word) return;
    stop();
    const targetLang = wordLang === 'he' ? 'he-IL' : 'en-US';
    const startSpeech = (useVoice) => {
      const u1 = new SpeechSynthesisUtterance(word);
      if (useVoice) {
        const v1 = pickVoice(wordLang);
        if (v1) { u1.voice = v1; u1.lang = v1.lang; }
        else u1.lang = targetLang;
      } else {
        u1.lang = targetLang;
      }
      u1.rate = wordLang === 'he' ? 0.8 : 0.88;
      u1.pitch = 1.04;

      if (defText) {
        const cleanDef = String(defText).replace(/\(|\)/g, ', ').replace(/\s+/g, ' ').trim();
        const u2 = new SpeechSynthesisUtterance(cleanDef);
        const v2 = pickVoice('en');
        if (v2) { u2.voice = v2; u2.lang = v2.lang; }
        else u2.lang = 'en-US';
        u2.rate = 0.92;
        u2.pitch = 1.04;
        u1.onend = () => {
          setTimeout(() => {
            try { window.speechSynthesis.speak(u2); } catch (e) {}
          }, 180);
        };
      }
      u1.onerror = () => {
        if (useVoice) setTimeout(() => startSpeech(false), 60);
      };
      try { window.speechSynthesis.speak(u1); } catch (e) {}
    };

    setTimeout(() => startSpeech(true), 45);
  }

  function readSequence(items, lang, onHighlight, onDone) {
    // items: [{ text, pIdx, sIdx }]
    if (!('speechSynthesis' in window) || !items.length) {
      if (onDone) onDone();
      return;
    }
    stop();
    isReading = true;
    readingQueue = items.slice();
    onDoneCb = onDone || null;

    const next = () => {
      if (!isReading || readingQueue.length === 0) {
        const done = onDoneCb;
        stop();
        if (done) done();
        return;
      }
      const item = readingQueue.shift();
      if (onHighlight) onHighlight(item);
      const targetLang = lang === 'he' ? 'he-IL' : 'en-US';
      const trySpeak = (useVoice) => {
        const u = new SpeechSynthesisUtterance(item.text);
        if (useVoice) {
          const v = pickVoice(lang);
          if (v) { u.voice = v; u.lang = v.lang; }
          else u.lang = targetLang;
        } else {
          u.lang = targetLang;
        }
        u.rate = lang === 'he' ? 0.86 : 0.92;
        u.pitch = 1.03;
        u.onend = () => {
          if (!isReading) return;
          setTimeout(next, 240);
        };
        u.onerror = () => {
          if (!isReading) return;
          if (useVoice) setTimeout(() => trySpeak(false), 60);
          else setTimeout(next, 150);
        };
        try {
          window.speechSynthesis.speak(u);
        } catch (e) {
          stop();
          if (onDone) onDone();
        }
      };
      trySpeak(true);
    };
    setTimeout(next, 45);
  }

  function isActive() { return isReading; }

  window.G3R = window.G3R || {};
  window.G3R.audio = {
    playClick,
    playSuccess,
    playHint,
    playFanfare,
    setPreferredVoices,
    getVoiceStatus,
    isNatural,
    speakOnce,
    speakWordAndDefinition,
    readSequence,
    stop,
    isActive
  };
})();

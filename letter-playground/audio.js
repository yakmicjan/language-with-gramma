(function () {
  let audioCtx = null;
  let muted = false;
  let musicEnabled = true;
  let musicVolume = 0.35;
  let musicGain = null;
  let musicTimer = null;
  let musicStep = 0;
  let musicPlaying = false;
  let duckDepth = 0;
  let voices = [];
  let activeAudioEl = null;
  let mediaRecorder = null;
  let recordingChunks = [];
  let recordingStream = null;

  function ensureContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (audioCtx && !musicGain) {
      musicGain = audioCtx.createGain();
      musicGain.gain.value = (muted || !musicEnabled) ? 0.0001 : musicVolume * 0.24;
      musicGain.connect(audioCtx.destination);
    }
    return audioCtx;
  }

  function applyMusicGain(fadeSeconds) {
    if (!musicGain || !audioCtx) return;
    const target = (muted || !musicEnabled)
      ? 0.0001
      : Math.max(0.0001, musicVolume * 0.24 * (duckDepth > 0 ? 0.32 : 1));
    const now = audioCtx.currentTime;
    try {
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setTargetAtTime(target, now, fadeSeconds || 0.08);
    } catch (e) {
      musicGain.gain.value = target;
    }
  }

  function duckMusic(durationMs) {
    duckDepth += 1;
    applyMusicGain(0.06);
    setTimeout(() => {
      duckDepth = Math.max(0, duckDepth - 1);
      applyMusicGain(0.22);
    }, durationMs || 900);
  }

  // ==========================================================
  // 5 Original Synthesized Musical Themes (100% offline!)
  // ==========================================================
  const MUSIC_TRACKS = {
    // 1. Home Hub — Sunny C major marimba bounce
    home: {
      stepMs: 250,
      melodyWave: 'triangle',
      melodyDur: 0.34,
      melodyVol: 0.52,
      shakerMod: 4,
      shakerRem: 2,
      sparkle: true,
      melody: [
        523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 0,
        523.25, 0, 659.25, 783.99, 880.00, 783.99, 659.25, 0,
        698.46, 0, 880.00, 783.99, 659.25, 0, 587.33, 0,
        659.25, 587.33, 523.25, 0, 587.33, 0, 523.25, 0
      ],
      harmony: [
        392.00, 0, 0, 0, 392.00, 0, 0, 0,
        392.00, 0, 0, 0, 440.00, 0, 0, 0,
        440.00, 0, 0, 0, 392.00, 0, 0, 0,
        392.00, 0, 0, 0, 329.63, 0, 0, 0
      ],
      bass: [
        130.81, 0, 0, 0, 196.00, 0, 0, 0,
        130.81, 0, 0, 0, 164.81, 0, 0, 0,
        174.61, 0, 0, 0, 196.00, 0, 0, 0,
        196.00, 0, 146.83, 0, 130.81, 0, 0, 0
      ]
    },

    // 2. Bubble Pop — Breezy floating F major harp / sparkle waltz
    bubble: {
      stepMs: 265,
      melodyWave: 'sine',
      melodyDur: 0.44,
      melodyVol: 0.56,
      shakerMod: 0,
      shakerRem: 0,
      sparkle: true,
      melody: [
        698.46, 0, 880.00, 0, 1046.50, 0,
        932.33, 0, 880.00, 0, 698.46, 0,
        783.99, 0, 932.33, 0, 1174.66, 0,
        1046.50, 0, 880.00, 0, 698.46, 0
      ],
      harmony: [
        349.23, 440.00, 523.25, 0, 440.00, 0,
        392.00, 466.16, 587.33, 0, 466.16, 0,
        349.23, 440.00, 523.25, 0, 440.00, 0,
        392.00, 466.16, 523.25, 0, 349.23, 0
      ],
      bass: [
        174.61, 0, 0, 0, 0, 0,
        196.00, 0, 0, 0, 0, 0,
        174.61, 0, 0, 0, 0, 0,
        130.81, 0, 0, 0, 174.61, 0
      ]
    },

    // 3. Hungry Frog — Bouncy, playful G major pond hop!
    frog: {
      stepMs: 230,
      melodyWave: 'triangle',
      melodyDur: 0.22,
      melodyVol: 0.58,
      shakerMod: 2,
      shakerRem: 1,
      sparkle: false,
      melody: [
        392.00, 0, 493.88, 0, 587.33, 493.88, 392.00, 0,
        659.25, 0, 587.33, 0, 493.88, 0, 0, 0,
        523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
        493.88, 0, 440.00, 0, 392.00, 0, 0, 0
      ],
      harmony: [
        0, 293.66, 0, 293.66, 0, 329.63, 0, 293.66,
        0, 329.63, 0, 329.63, 0, 293.66, 0, 0,
        0, 261.63, 0, 261.63, 0, 293.66, 0, 293.66,
        0, 293.66, 0, 261.63, 0, 246.94, 0, 0
      ],
      bass: [
        196.00, 0, 0, 146.83, 196.00, 0, 0, 146.83,
        130.81, 0, 0, 196.00, 146.83, 0, 196.00, 0,
        130.81, 0, 0, 164.81, 146.83, 0, 0, 196.00,
        146.83, 0, 164.81, 0, 196.00, 0, 146.83, 0
      ]
    },

    // 4. Flip & Match — Calm, cozy kalimba thinking groove
    memory: {
      stepMs: 360,
      melodyWave: 'sine',
      melodyDur: 0.65,
      melodyVol: 0.48,
      shakerMod: 0,
      shakerRem: 0,
      sparkle: false,
      melody: [
        523.25, 0, 659.25, 0, 587.33, 0, 523.25, 0,
        440.00, 0, 523.25, 0, 493.88, 0, 0, 0,
        523.25, 0, 659.25, 0, 783.99, 0, 659.25, 0,
        587.33, 0, 523.25, 0, 440.00, 0, 0, 0
      ],
      harmony: [
        261.63, 0, 0, 0, 329.63, 0, 0, 0,
        220.00, 0, 0, 0, 293.66, 0, 0, 0,
        261.63, 0, 0, 0, 329.63, 0, 0, 0,
        246.94, 0, 0, 0, 220.00, 0, 0, 0
      ],
      bass: [
        130.81, 0, 0, 0, 0, 0, 0, 0,
        110.00, 0, 0, 0, 0, 0, 0, 0,
        130.81, 0, 0, 0, 0, 0, 0, 0,
        146.83, 0, 0, 0, 110.00, 0, 0, 0
      ]
    },

    // 5. Flashlight Seek — Magical twinkling twilight celesta mystery
    flashlight: {
      stepMs: 320,
      melodyWave: 'sine',
      melodyDur: 0.72,
      melodyVol: 0.44,
      shakerMod: 0,
      shakerRem: 0,
      sparkle: true,
      melody: [
        587.33, 0, 698.46, 0, 880.00, 0, 783.99, 0,
        659.25, 0, 587.33, 0, 523.25, 0, 0, 0,
        587.33, 0, 783.99, 0, 880.00, 0, 1046.50, 0,
        932.33, 0, 880.00, 0, 698.46, 0, 0, 0
      ],
      harmony: [
        293.66, 0, 440.00, 0, 349.23, 0, 440.00, 0,
        261.63, 0, 392.00, 0, 329.63, 0, 392.00, 0,
        293.66, 0, 440.00, 0, 349.23, 0, 440.00, 0,
        233.08, 0, 349.23, 0, 293.66, 0, 0, 0
      ],
      bass: [
        146.83, 0, 0, 0, 0, 0, 0, 0,
        130.81, 0, 0, 0, 0, 0, 0, 0,
        146.83, 0, 0, 0, 0, 0, 0, 0,
        116.54, 0, 0, 0, 146.83, 0, 0, 0
      ]
    }
  };

  let currentTrackId = 'home';

  function playMusicNote(freq, dur, wave, vol) {
    if (!audioCtx || !musicGain || !freq || muted || !musicEnabled) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(vol, now + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(noteGain);
    noteGain.connect(musicGain);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playLightShaker() {
    if (!audioCtx || !musicGain || muted || !musicEnabled) return;
    const now = audioCtx.currentTime;
    const len = Math.floor(audioCtx.sampleRate * 0.035);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(4800, now);

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    src.connect(hp);
    hp.connect(g);
    g.connect(musicGain);
    src.start(now);
  }

  function startMusic() {
    ensureContext();
    if (!audioCtx || musicPlaying || !musicEnabled || muted) return;
    const track = MUSIC_TRACKS[currentTrackId] || MUSIC_TRACKS.home;
    musicPlaying = true;
    applyMusicGain(0.15);
    musicTimer = setInterval(() => {
      if (muted || !musicEnabled) return;
      const t = MUSIC_TRACKS[currentTrackId] || MUSIC_TRACKS.home;
      const i = musicStep % t.melody.length;
      if (t.melody[i]) playMusicNote(t.melody[i], t.melodyDur, t.melodyWave, t.melodyVol);
      if (t.sparkle && t.melody[i]) playMusicNote(t.melody[i] * 2, t.melodyDur * 0.5, 'sine', 0.12);
      if (t.harmony[i]) playMusicNote(t.harmony[i], t.melodyDur * 1.4, 'sine', 0.22);
      if (t.bass[i]) playMusicNote(t.bass[i], t.melodyDur * 1.3, 'sine', 0.40);
      if (t.shakerMod && i % t.shakerMod === t.shakerRem) playLightShaker();
      musicStep += 1;
    }, track.stepMs);
  }

  function setMusicTrack(trackId) {
    const next = MUSIC_TRACKS[trackId] ? trackId : 'home';
    if (next === currentTrackId) return;
    currentTrackId = next;
    musicStep = 0;
    if (musicPlaying) {
      stopMusic();
      if (musicEnabled && !muted) startMusic();
    }
  }

  function stopMusic() {
    musicPlaying = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function setMusicEnabled(flag) {
    musicEnabled = Boolean(flag);
    applyMusicGain(0.1);
    if (musicEnabled && !muted) {
      startMusic();
    } else {
      stopMusic();
    }
  }

  function setMusicVolume(val) {
    musicVolume = Math.min(1, Math.max(0, Number(val)));
    applyMusicGain(0.08);
  }

  function setMuted(flag) {
    muted = Boolean(flag);
    applyMusicGain(0.06);
    if (muted) {
      stopSpeaking();
      stopMusic();
    } else if (musicEnabled) {
      startMusic();
    }
  }

  let preferredEnVoice = '';
  let preferredHeVoice = '';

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
    return n.includes('natural') || n.includes('neural') || n.includes('online') || n.includes('google') || n.includes('siri') || n.includes('enhanced') || n.includes('premium');
  }

  function scoreVoice(v, targetLang) {
    if (!v || !v.lang) return -1;
    const vLang = v.lang.toLowerCase();
    const tLang = targetLang.toLowerCase();
    const prefix = tLang.split('-')[0];
    if (!vLang.startsWith(prefix)) return -1;

    let score = 10;
    if (vLang === tLang) score += 10;

    const n = (v.name || '').toLowerCase();
    // Strongly prefer warm, expressive Natural/Neural online voices over stale local robot voices!
    if (n.includes('natural') || n.includes('neural')) score += 60;
    if (n.includes('online')) score += 25;
    if (n.includes('google')) score += 45;
    if (n.includes('enhanced') || n.includes('premium')) score += 40;

    // Favorite warm kid-friendly English voices (Edge & Chrome)
    if (prefix === 'en') {
      if (n.includes('ana')) score += 22;   // warm playful young voice in Edge
      if (n.includes('aria')) score += 20;  // expressive cheerful voice in Edge
      if (n.includes('emma')) score += 18;
      if (n.includes('ava')) score += 18;
      if (n.includes('jenny')) score += 16;
      if (n.includes('samantha')) score += 14;
      // Slightly demote classic stale robotic desktop voices
      if (n.includes('david') || n.includes('mark') || n.includes('george')) score -= 12;
      if (n.includes('zira') && !n.includes('natural')) score -= 6;
    }

    // Favorite natural Hebrew voices
    if (prefix === 'he' || prefix === 'iw') {
      if (n.includes('hila')) score += 22;
      if (n.includes('avri')) score += 18;
    }

    return score;
  }

  function listVoicesForLang(prefix) {
    if (!voices.length) refreshVoices();
    const p = prefix.toLowerCase();
    return voices
      .filter((v) => v.lang && (v.lang.toLowerCase().startsWith(p) || (p === 'he' && v.lang.toLowerCase().startsWith('iw'))))
      .sort((a, b) => scoreVoice(b, p === 'he' ? 'he-IL' : 'en-US') - scoreVoice(a, p === 'he' ? 'he-IL' : 'en-US'));
  }

  function setPreferredVoices(enName, heName) {
    preferredEnVoice = enName || '';
    preferredHeVoice = heName || '';
  }

  function pickVoice(langCode) {
    if (!voices.length) refreshVoices();
    const target = langCode.toLowerCase();
    const prefix = target.split('-')[0];

    // Respect parent's chosen voice first
    const prefName = prefix === 'en' ? preferredEnVoice : (prefix === 'he' || prefix === 'iw' ? preferredHeVoice : '');
    if (prefName) {
      const match = voices.find((v) => v.name === prefName);
      if (match) return match;
    }

    const candidates = voices
      .map((v) => ({ v, s: scoreVoice(v, target) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s);

    return candidates.length ? candidates[0].v : null;
  }

  function getVoiceStatus() {
    refreshVoices();
    const enVoice = pickVoice('en-US') || pickVoice('en');
    const heVoice = pickVoice('he-IL') || pickVoice('he');
    return {
      supported: 'speechSynthesis' in window,
      enVoiceName: enVoice ? enVoice.name : null,
      heVoiceName: heVoice ? heVoice.name : null,
      enNatural: isNaturalVoice(enVoice),
      heNatural: isNaturalVoice(heVoice),
      hasEnglish: Boolean(enVoice),
      hasHebrew: Boolean(heVoice),
      enVoices: listVoicesForLang('en'),
      heVoices: listVoicesForLang('he')
    };
  }

  function stopSpeaking() {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
    }
  }

  function playTone(freq, duration, type, volume, startOffset, freqEnd) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + (startOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.16, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoisePop(startOffset) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + (startOffset || 0);
    const bufferSize = Math.floor(ctx.sampleRate * 0.055);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  function playPop() {
    if (muted) return;
    playTone(280, 0.09, 'sine', 0.22, 0, 920);
    playNoisePop(0.015);
  }

  function playSparkleChime() {
    if (muted) return;
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      playTone(n, 0.22, 'sine', 0.14, i * 0.06);
    });
  }

  function playCorrect() {
    if (muted) return;
    duckMusic(750);
    playPop();
    playTone(523.25, 0.18, 'triangle', 0.18, 0.08); // C5
    playTone(659.25, 0.20, 'triangle', 0.18, 0.18); // E5
    playTone(783.99, 0.28, 'triangle', 0.20, 0.28); // G5
  }

  function playWrong() {
    if (muted) return;
    // Gentle rubbery boop — encouraging, never harsh
    playTone(300, 0.14, 'sine', 0.14, 0, 210);
    playTone(230, 0.16, 'sine', 0.11, 0.12, 185);
  }

  function playStickerFanfare() {
    if (muted) return;
    duckMusic(1800);
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.5, 0.62];
    const durs = [0.16, 0.16, 0.16, 0.26, 0.14, 0.48];
    notes.forEach((n, i) => {
      playTone(n, durs[i], 'triangle', 0.2, times[i]);
    });
  }

  function playClick() {
    if (muted) return;
    playTone(620, 0.055, 'sine', 0.09, 0, 480);
  }

  function playFrogTongue() {
    if (muted) return;
    // Zippy elastic zwoop out!
    playTone(260, 0.13, 'sine', 0.18, 0, 880);
  }

  function playFrogChomp() {
    if (muted) return;
    duckMusic(750);
    playTone(190, 0.09, 'triangle', 0.22, 0, 95);
    playNoisePop(0.02);
    // Happy gulp + cheerful triad
    playTone(523.25, 0.15, 'triangle', 0.17, 0.1);
    playTone(659.25, 0.17, 'triangle', 0.17, 0.19);
    playTone(783.99, 0.25, 'triangle', 0.19, 0.28);
  }

  function playFrogRibbit() {
    if (muted) return;
    // Cute gentle "rib-bit?" croak on miss
    playTone(175, 0.09, 'sawtooth', 0.08, 0, 240);
    playTone(165, 0.12, 'sawtooth', 0.08, 0.12, 210);
  }

  function playCardFlip() {
    if (muted) return;
    playTone(420, 0.065, 'sine', 0.1, 0, 680);
  }

  function playSparkleFind() {
    if (muted) return;
    duckMusic(700);
    const notes = [587.33, 783.99, 987.77, 1174.66];
    notes.forEach((n, i) => playTone(n, 0.2, 'triangle', 0.16, i * 0.065));
  }

  async function playBlob(blob) {
    if (muted || !blob) return false;
    stopSpeaking();
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudioEl = audio;
      const cleanup = () => {
        URL.revokeObjectURL(url);
        if (activeAudioEl === audio) activeAudioEl = null;
      };
      audio.onended = () => { cleanup(); resolve(true); };
      audio.onerror = () => { cleanup(); resolve(false); };
      audio.play().catch(() => { cleanup(); resolve(false); });
    });
  }

  // iOS / Mobile Safari & Chrome speechSynthesis gesture unlock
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

  function speakText(text, langCode, rate) {
    if (muted || !('speechSynthesis' in window) || !text) return;
    const targetLang = langCode || 'en-US';
    const trySpeak = (useVoice) => {
      const utter = new SpeechSynthesisUtterance(text);
      if (useVoice) {
        const voice = pickVoice(targetLang);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang;
        } else {
          utter.lang = targetLang;
        }
      } else {
        utter.lang = targetLang;
      }
      utter.rate = rate || 0.88;
      utter.pitch = 1.08;
      utter.volume = 1;
      utter.onerror = () => {
        if (useVoice) setTimeout(() => trySpeak(false), 60);
      };
      try {
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    };
    setTimeout(() => trySpeak(true), 45);
  }

  async function speakLetterPrompt(letter, options) {
    if (muted || !letter) return;
    const opts = options || {};
    const prefix = opts.prefix !== false; // Say "Find ..." before the letter
    const promptType = opts.promptType || 'name'; // 'name' | 'sound'
    const voiceLangPref = opts.voiceLangPref || 'auto';

    stopSpeaking();

    // 1. Check for custom recorded/uploaded voice clip (always highest priority — Gramma/parent/AI studio voice!)
    duckMusic(1200);
    const customClipKey = letter.id;
    const baseClipKey = letter.baseId;
    let blob = await window.LWG.storage.getVoiceClip(customClipKey);
    if (!blob && baseClipKey && baseClipKey !== customClipKey && letter.caseType !== 'final') {
      blob = await window.LWG.storage.getVoiceClip(baseClipKey);
    }
    if (blob) {
      await playBlob(blob);
      return;
    }

    // 2. Fallback to built-in Web Speech API
    if (!('speechSynthesis' in window)) return;

    const status = getVoiceStatus();
    if (letter.lang === 'en') {
      if (promptType === 'sound') {
        // Speak the real anchor word naturally (e.g. "Grapes") instead of phonetic
        // spellings like "guh" or "buh", which TTS engines spell out letter-by-letter!
        const phrase = prefix
          ? `Find the letter that starts the word ${letter.cue}`
          : `${letter.speakName}, as in ${letter.cue}`;
        speakText(phrase, 'en-US', 0.9);
      } else {
        const label = opts.includeCaseLabel
          ? (letter.caseType === 'upper' ? `big ${letter.speakName}` : `little ${letter.speakName}`)
          : letter.speakName;
        const phrase = prefix ? `Find ${label}` : label;
        speakText(phrase, 'en-US', 0.88);
      }
    } else {
      // Hebrew letter
      if (voiceLangPref === 'auto' && status.hasHebrew) {
        const heWord = letter.speakHe || letter.char;
        if (prefix) {
          speakText('Find', 'en-US', 0.92);
          setTimeout(() => {
            if (!muted) speakText(heWord, 'he-IL', 0.82);
          }, 420);
        } else {
          speakText(heWord, 'he-IL', 0.82);
        }
      } else {
        // Friendly English transliteration fallback when no Hebrew OS voice is installed
        const spokenName = letter.name; // e.g., "Aleph", "Bet", "Final Mem"
        const phrase = promptType === 'sound'
          ? (prefix ? `Find ${spokenName}, as in ${letter.cue.split('(')[0].trim()}` : spokenName)
          : (prefix ? `Find ${spokenName}` : spokenName);
        speakText(phrase, 'en-US', 0.88);
      }
    }
  }

  async function speakPraise(phrase, allowTtsFallback) {
    if (muted) return;
    stopSpeaking();

    // Pick randomly among any uploaded/recorded natural praise clips!
    const allKeys = await window.LWG.storage.listVoiceClipKeys();
    const praiseKeys = allKeys.filter((k) => String(k).startsWith('__praise__'));
    if (praiseKeys.length > 0) {
      const pickKey = praiseKeys[Math.floor(Math.random() * praiseKeys.length)];
      const customPraise = await window.LWG.storage.getVoiceClip(pickKey);
      if (customPraise) {
        duckMusic(1300);
        await playBlob(customPraise);
        return;
      }
    }

    // Use Natural/Neural voice automatically for warm compliments, or any voice if parent opted in
    const status = getVoiceStatus();
    if ((allowTtsFallback || status.enNatural) && 'speechSynthesis' in window && phrase) {
      duckMusic(1200);
      speakText(phrase, 'en-US', 1.0);
    } else {
      playSparkleChime();
    }
  }

  // Recording helpers for Parent/Gramma Voice Studio
  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Microphone recording is not supported in this browser.');
    }
    if (typeof MediaRecorder === 'undefined') {
      throw new Error('MediaRecorder is not supported in this browser.');
    }
    recordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordingChunks = [];
    const options = {};
    if (MediaRecorder.isTypeSupported('audio/webm')) {
      options.mimeType = 'audio/webm';
    } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
      options.mimeType = 'audio/mp4';
    }
    mediaRecorder = new MediaRecorder(recordingStream, options);
    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) recordingChunks.push(ev.data);
    };
    mediaRecorder.start();
  }

  function stopRecording() {
    return new Promise((resolve, reject) => {
      if (!mediaRecorder) {
        reject(new Error('No recording in progress'));
        return;
      }
      const mr = mediaRecorder;
      const stream = recordingStream;
      mr.onstop = () => {
        const mime = mr.mimeType || 'audio/webm';
        const blob = new Blob(recordingChunks, { type: mime });
        if (stream) stream.getTracks().forEach((t) => t.stop());
        mediaRecorder = null;
        recordingStream = null;
        recordingChunks = [];
        resolve(blob);
      };
      mr.onerror = (err) => {
        if (stream) stream.getTracks().forEach((t) => t.stop());
        mediaRecorder = null;
        recordingStream = null;
        recordingChunks = [];
        reject(err);
      };
      mr.stop();
    });
  }

  function cancelRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch (e) {}
    }
    if (recordingStream) {
      recordingStream.getTracks().forEach((t) => t.stop());
    }
    mediaRecorder = null;
    recordingStream = null;
    recordingChunks = [];
  }

  function isRecording() {
    return Boolean(mediaRecorder && mediaRecorder.state === 'recording');
  }

  window.LWG = window.LWG || {};
  window.LWG.audio = {
    setMuted,
    setMusicEnabled,
    setMusicVolume,
    setMusicTrack,
    setPreferredVoices,
    startMusic,
    stopMusic,
    getVoiceStatus,
    listVoicesForLang,
    isNaturalVoice,
    stopSpeaking,
    playPop,
    playCorrect,
    playWrong,
    playSparkleChime,
    playStickerFanfare,
    playClick,
    playFrogTongue,
    playFrogChomp,
    playFrogRibbit,
    playCardFlip,
    playSparkleFind,
    playBlob,
    speakText,
    speakLetterPrompt,
    speakPraise,
    startRecording,
    stopRecording,
    cancelRecording,
    isRecording
  };
})();

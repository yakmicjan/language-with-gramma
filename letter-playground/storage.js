(function () {
  const SETTINGS_KEY = 'lwg_bubblepop_settings_v1';
  const PROGRESS_KEY = 'lwg_bubblepop_progress_v1';
  const DB_NAME = 'lwg_voice_clips_v1';
  const STORE_NAME = 'clips';

  const DEFAULT_SETTINGS = {
    mode: 'both', // 'en' | 'he' | 'both'
    enUpper: true,
    enLower: false,
    heFinals: false,
    enSelected: ['A', 'B', 'C', 'D', 'E', 'F'],
    heSelected: ['aleph', 'bet', 'gimel', 'dalet', 'he', 'vav'],

    // Enabled games managed centrally from the Home Screen
    enabledGames: {
      bubble: true,
      frog: true,
      memory: true,
      flashlight: true
    },

    // Bubble Pop options
    bubbleCount: 4, // 2..6
    popsPerSticker: 5, // 3..10

    // Hungry Frog options
    frogBugCount: 4, // 2..6
    snacksPerTreat: 5, // 3..10

    // Flip & Match options
    memoryPairs: 4, // 3, 4, or 6 pairs (6, 8, or 12 cards)
    memoryMatchMode: 'same', // 'same' | 'case' | 'picture'
    boardsPerToy: 2, // 1..3 boards per toy prize

    // Flashlight Seek options
    flashlightTargets: 3, // 2..4 hidden target copies per round
    flashlightRadius: 'md', // 'sm' | 'md' | 'lg'
    seeksPerGem: 3, // 2..5 rounds per night gem

    // Shared visual & audio options
    colorCodeLang: true,
    showVisualPrompt: true, // false = listening challenge with Peek button
    showPictureCue: true,
    promptType: 'name', // 'name' | 'sound'
    muted: false,
    musicEnabled: true,
    musicVolume: 0.35,
    ttsCompliments: false,
    enVoiceName: '',
    heVoiceName: '',
    voiceLangPref: 'auto' // 'auto' | 'en-only'
  };

  const DEFAULT_PROGRESS = {
    totalPops: 0,
    roundsCompleted: 0,
    unlockedStickers: [],
    currentRoundPops: 0,
    prizes: {
      bubble: [],
      frog: [],
      memory: [],
      flashlight: []
    },
    meters: {
      bubble: 0,
      frog: 0,
      memory: 0,
      flashlight: 0
    },
    stats: {
      bubble: 0,
      frog: 0,
      memory: 0,
      flashlight: 0
    }
  };

  function cloneSettings(s) {
    const eg = s.enabledGames && typeof s.enabledGames === 'object'
      ? {
          bubble: s.enabledGames.bubble !== false,
          frog: s.enabledGames.frog !== false,
          memory: s.enabledGames.memory !== false,
          flashlight: s.enabledGames.flashlight !== false
        }
      : { ...DEFAULT_SETTINGS.enabledGames };
    return {
      ...s,
      enabledGames: eg,
      enSelected: Array.isArray(s.enSelected) ? [...s.enSelected] : [...DEFAULT_SETTINGS.enSelected],
      heSelected: Array.isArray(s.heSelected) ? [...s.heSelected] : [...DEFAULT_SETTINGS.heSelected]
    };
  }

  function sanitizeSettings(s) {
    const out = cloneSettings(s);
    if (!['en', 'he', 'both'].includes(out.mode)) out.mode = 'both';
    if (!out.enUpper && !out.enLower) out.enUpper = true;

    // Guarantee at least one game stays enabled on the Home screen
    if (!out.enabledGames.bubble && !out.enabledGames.frog && !out.enabledGames.memory && !out.enabledGames.flashlight) {
      out.enabledGames.bubble = true;
    }

    out.bubbleCount = Math.min(6, Math.max(2, Number(out.bubbleCount) || 4));
    out.popsPerSticker = Math.min(10, Math.max(3, Number(out.popsPerSticker) || 5));

    out.frogBugCount = Math.min(6, Math.max(2, Number(out.frogBugCount) || 4));
    out.snacksPerTreat = Math.min(10, Math.max(3, Number(out.snacksPerTreat) || 5));

    out.memoryPairs = [3, 4, 6].includes(Number(out.memoryPairs)) ? Number(out.memoryPairs) : 4;
    if (!['same', 'case', 'picture'].includes(out.memoryMatchMode)) out.memoryMatchMode = 'same';
    out.boardsPerToy = Math.min(5, Math.max(1, Number(out.boardsPerToy) || 2));

    out.flashlightTargets = Math.min(4, Math.max(2, Number(out.flashlightTargets) || 3));
    if (!['sm', 'md', 'lg'].includes(out.flashlightRadius)) out.flashlightRadius = 'md';
    out.seeksPerGem = Math.min(6, Math.max(1, Number(out.seeksPerGem) || 3));

    out.musicEnabled = out.musicEnabled !== false;
    out.musicVolume = Math.min(1, Math.max(0, typeof out.musicVolume === 'number' ? out.musicVolume : 0.35));
    out.ttsCompliments = Boolean(out.ttsCompliments);
    if (!['name', 'sound'].includes(out.promptType)) out.promptType = 'name';
    return out;
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return cloneSettings(DEFAULT_SETTINGS);
      const parsed = JSON.parse(raw);
      return sanitizeSettings(Object.assign({}, DEFAULT_SETTINGS, parsed));
    } catch (e) {
      return cloneSettings(DEFAULT_SETTINGS);
    }
  }

  function saveSettings(settings) {
    try {
      const clean = sanitizeSettings(settings);
      clean.updatedAt = new Date().toISOString();
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean));
      return true;
    } catch (e) {
      console.warn('Could not save Letter Playground settings:', e);
      return false;
    }
  }

  function makeFreshProgress() {
    return {
      totalPops: 0,
      roundsCompleted: 0,
      unlockedStickers: [],
      currentRoundPops: 0,
      prizes: { bubble: [], frog: [], memory: [], flashlight: [] },
      meters: { bubble: 0, frog: 0, memory: 0, flashlight: 0 },
      stats: { bubble: 0, frog: 0, memory: 0, flashlight: 0 }
    };
  }

  function normalizeProgress(parsed) {
    if (!parsed || typeof parsed !== 'object') return makeFreshProgress();
    const legacyStickers = Array.isArray(parsed.unlockedStickers) ? parsed.unlockedStickers : [];
    const pr = parsed.prizes && typeof parsed.prizes === 'object' ? parsed.prizes : {};
    const bubblePrizes = Array.isArray(pr.bubble) && pr.bubble.length > 0
      ? pr.bubble
      : [...legacyStickers];
    const mt = parsed.meters && typeof parsed.meters === 'object' ? parsed.meters : {};
    const st = parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {};

    return {
      totalPops: Number(parsed.totalPops) || 0,
      roundsCompleted: Number(parsed.roundsCompleted) || 0,
      currentRoundPops: Number(parsed.currentRoundPops) || 0,
      unlockedStickers: bubblePrizes,
      prizes: {
        bubble: bubblePrizes,
        frog: Array.isArray(pr.frog) ? pr.frog : [],
        memory: Array.isArray(pr.memory) ? pr.memory : [],
        flashlight: Array.isArray(pr.flashlight) ? pr.flashlight : []
      },
      meters: {
        bubble: Number(mt.bubble !== undefined ? mt.bubble : parsed.currentRoundPops) || 0,
        frog: Number(mt.frog) || 0,
        memory: Number(mt.memory) || 0,
        flashlight: Number(mt.flashlight) || 0
      },
      stats: {
        bubble: Number(st.bubble !== undefined ? st.bubble : parsed.totalPops) || 0,
        frog: Number(st.frog) || 0,
        memory: Number(st.memory) || 0,
        flashlight: Number(st.flashlight) || 0
      }
    };
  }

  function hasAnyLettersData(lp) {
    if (!lp) return false;
    if ((lp.totalPops || 0) > 0 || (lp.roundsCompleted || 0) > 0) return true;
    const pr = lp.prizes || {};
    return ['bubble', 'frog', 'memory', 'flashlight'].some((g) => Array.isArray(pr[g]) && pr[g].length > 0);
  }

  function loadProgress() {
    const core = window.ReaderEngine && window.ReaderEngine.core;
    if (core) {
      const profiles = core.loadProfiles();
      const activeId = core.getActiveProfileId(profiles);
      const prof = profiles.find((p) => p.id === activeId) || profiles[0];
      if (prof) {
        if (!hasAnyLettersData(prof.letters) && !localStorage.getItem('lwg_letters_migrated_v1')) {
          try {
            const raw = localStorage.getItem(PROGRESS_KEY);
            if (raw) {
              const legacy = normalizeProgress(JSON.parse(raw));
              if (hasAnyLettersData(legacy)) {
                prof.letters = legacy;
                core.saveProfiles(profiles);
              }
            }
            localStorage.setItem('lwg_letters_migrated_v1', '1');
            localStorage.removeItem(PROGRESS_KEY);
          } catch (e) {}
        }
        return normalizeProgress(prof.letters);
      }
    }
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return makeFreshProgress();
      return normalizeProgress(JSON.parse(raw));
    } catch (e) {
      return makeFreshProgress();
    }
  }

  function saveProgress(progress) {
    try {
      // Keep legacy fields synced for backwards compatibility
      progress.unlockedStickers = progress.prizes.bubble;
      progress.currentRoundPops = progress.meters.bubble;
      const core = window.ReaderEngine && window.ReaderEngine.core;
      if (core) {
        const profiles = core.loadProfiles();
        const activeId = core.getActiveProfileId(profiles);
        const prof = profiles.find((p) => p.id === activeId) || profiles[0];
        if (prof) {
          prof.letters = normalizeProgress(progress);
          prof.updatedAt = new Date().toISOString();
          core.saveProfiles(profiles);
          return;
        }
      }
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {}
  }

  function resetProgress() {
    const fresh = makeFreshProgress();
    saveProgress(fresh);
    return fresh;
  }

  // IndexedDB wrapper for custom recorded voice clips (offline, persistent)
  let dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function saveVoiceClip(clipKey, blob) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, clipKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getVoiceClip(clipKey) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(clipKey);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return null;
    }
  }

  async function deleteVoiceClip(clipKey) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(clipKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function listVoiceClipKeys() {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAllKeys();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return [];
    }
  }

  window.LWG = window.LWG || {};
  window.LWG.storage = {
    DEFAULT_SETTINGS,
    loadSettings,
    saveSettings,
    sanitizeSettings,
    loadProgress,
    saveProgress,
    resetProgress,
    saveVoiceClip,
    getVoiceClip,
    deleteVoiceClip,
    listVoiceClipKeys
  };
})();

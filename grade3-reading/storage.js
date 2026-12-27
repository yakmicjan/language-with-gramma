(function () {
  const SETTINGS_KEY = 'g3r_settings_v1';
  const CUSTOM_STORIES_KEY = 'g3r_custom_stories_v1';
  const PROFILES_KEY = 'g3r_profiles_v1';
  const ACTIVE_PROFILE_KEY = 'g3r_active_profile_v1';

  // Legacy keys (migrated automatically into first profile)
  const LEGACY_RESULTS_KEY = 'g3r_results_v1';
  const LEGACY_BADGES_KEY = 'g3r_badges_v1';

  const PROFILE_COLORS = ['#4f46e5', '#0d9488', '#e11d48', '#d97706', '#7c3aed', '#0284c7', '#059669'];

  const DEFAULT_SETTINGS = {
    langFilter: 'both', // 'en' | 'he' | 'both'
    gradeFilter: 'all', // 'all' | '1' | '2' | '3'
    showNikudot: true,  // default ON per user request
    showVocabHints: true,
    autoReadDefinitions: true, // reads word definition aloud in English after pronouncing the word
    flashcardMode: 'base', // 'base' (shows present/infinitive on front) | 'story' (shows exact story word)
    fontScale: 'md',    // 'sm' | 'md' | 'lg'
    enVoiceName: '',
    heVoiceName: ''
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(raw));
    } catch (e) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function loadCustomStories() {
    try {
      const raw = localStorage.getItem(CUSTOM_STORIES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomStory(story) {
    const all = loadCustomStories();
    all.push(story);
    try { localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(all)); } catch (e) {}
    return all;
  }

  function deleteCustomStory(storyId) {
    const all = loadCustomStories().filter((s) => s.id !== storyId);
    try { localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(all)); } catch (e) {}
    return all;
  }

  // ==========================================================
  // Simple Profiles (no password! each owns results, badges, flashcards)
  // ==========================================================
  function makeProfile(name, existingCount) {
    return {
      id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: (name || 'Reader').trim() || 'Reader',
      color: PROFILE_COLORS[(existingCount || 0) % PROFILE_COLORS.length],
      results: [],
      badges: [],
      stickers: [],
      flashcards: []
    };
  }

  function loadProfiles() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p, idx) => Object.assign({}, p, {
            id: p.id || `p-${idx}`,
            name: p.name || `Reader ${idx + 1}`,
            color: p.color || PROFILE_COLORS[idx % PROFILE_COLORS.length],
            results: Array.isArray(p.results) ? p.results : [],
            badges: Array.isArray(p.badges) ? p.badges : [],
            stickers: Array.isArray(p.stickers) ? p.stickers : [],
            flashcards: Array.isArray(p.flashcards) ? p.flashcards : []
          }));
        }
      }
    } catch (e) {}

    // First-time setup: create default profile and migrate any legacy progress
    const first = makeProfile('Reader', 0);
    try {
      const legRes = JSON.parse(localStorage.getItem(LEGACY_RESULTS_KEY) || '[]');
      const legBad = JSON.parse(localStorage.getItem(LEGACY_BADGES_KEY) || '[]');
      if (Array.isArray(legRes)) first.results = legRes;
      if (Array.isArray(legBad)) first.badges = legBad;
    } catch (e) {}
    const list = [first];
    saveProfiles(list);
    setActiveProfileId(first.id);
    return list;
  }

  function saveProfiles(profiles) {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles)); } catch (e) {}
  }

  function getActiveProfileId(profiles) {
    try {
      const id = localStorage.getItem(ACTIVE_PROFILE_KEY);
      if (id && profiles.some((p) => p.id === id)) return id;
    } catch (e) {}
    return profiles[0] ? profiles[0].id : null;
  }

  function setActiveProfileId(id) {
    try { localStorage.setItem(ACTIVE_PROFILE_KEY, id); } catch (e) {}
  }

  window.G3R = window.G3R || {};
  window.G3R.storage = {
    DEFAULT_SETTINGS,
    loadSettings,
    saveSettings,
    loadCustomStories,
    saveCustomStory,
    deleteCustomStory,
    makeProfile,
    loadProfiles,
    saveProfiles,
    getActiveProfileId,
    setActiveProfileId
  };
})();

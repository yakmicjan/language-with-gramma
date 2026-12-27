/* Global tools for every app page:
   1) Floating Home button (back to the app select screen)
   2) Floating Voice-speed button (Normal / Slow / Slower / Slowest) saved for all apps
   3) Speech fixes applied to every speechSynthesis call in every app:
      - speaks symbols naturally ("has/ to Dan" -> "has, or to Dan" instead of "slash")
      - slows all voices by the chosen speed
      - short lead-in + wake-up so the FIRST word is not cut off or too quiet
      - ignores stale / interrupted utterances (no random old robotic voice replaying)
*/
(function () {
  var SPEED_KEY = 'lwg_speech_speed_v1';
  var STEPS = [
    { v: 1, label: 'Normal' },
    { v: 0.7, label: 'Slow' },
    { v: 0.5, label: 'Slower' },
    { v: 0.35, label: 'Slowest' }
  ];
  var speed = 1;
  try { var s = parseFloat(localStorage.getItem(SPEED_KEY)); if (s > 0.2 && s <= 1.5) speed = s; } catch (e) {}

  // Pronunciation respellings (speech only - the text on screen never changes).
  // Add more any time: 'Written name': 'how it should sound'.
  var PRON = {
    'Noach': 'Noh-ahkh', 'Nineveh': 'Nin-eh-veh', 'Moshe': 'Moh-sheh', 'Yaakov': 'Yah-ah-kov',
    'Avraham': 'Ahv-rah-hahm', 'Yitzchak': 'Yits-hahk', 'Yosef': 'Yoh-sef', 'Rivka': 'Riv-kah',
    'Leah': 'Lay-ah', 'Shlomo': 'Shlo-moh', 'Yonah': 'Yoh-nah', 'Eliyahu': 'Eh-lee-yah-hoo',
    'Devorah': 'Deh-vo-rah', 'Mordechai': 'Mor-deh-high', 'Chanukah': 'Hah-noo-kah',
    'Hanukkah': 'Hah-noo-kah', 'Purim': 'Poor-eem', 'Shabbat': 'Shah-baht', 'Shabbos': 'Shah-bus',
    'Sukkot': 'Soo-koht', 'Pesach': 'Peh-sahkh', 'Yerushalayim': 'Yeh-roo-shah-lah-yeem',
    'Yisrael': 'Yis-rah-el', 'Hashem': 'Hah-shem', 'Tzedakah': 'Tzeh-dah-kah', 'Mitzvah': 'Meetz-vah',
    'Mitzvot': 'Meetz-voht', 'Mitzrayim': 'Meetz-rah-yeem', 'Chumash': 'Hoo-mash', 'Navi': 'Nah-vee',
    'Shoresh': 'Sho-resh', 'Yehuda': 'Yeh-hoo-dah', 'Binyamin': 'Bin-yah-meen', 'Reuven': 'Reh-oo-ven',
    'Shimon': 'Shee-mohn', 'Levi': 'Leh-vee', 'Yissachar': 'Yis-sah-khar', 'Zevulun': 'Zeh-voo-loon',
    'Menashe': 'Meh-nah-sheh', 'Efraim': 'Ef-rah-yeem', 'Shaul': 'Shah-ool', 'Shmuel': 'Shmoo-el',
    'Yehoshua': 'Yeh-ho-shoo-ah', 'Yirmiyahu': 'Yeer-meh-yah-hoo', 'Yeshayahu': 'Yeh-shah-yah-hoo',
    'Daniel': 'Dah-nee-el', 'Rut': 'Root', 'Ruth': 'Root', 'Yitro': 'Yit-ro', 'Aharon': 'Ah-ha-ron'
  };
  try {
    var extra = JSON.parse(localStorage.getItem('lwg_pronounce_v1') || 'null');
    if (extra && typeof extra === 'object') Object.keys(extra).forEach(function (k) { PRON[k] = extra[k]; });
  } catch (e) {}
  var PRON_RE = new RegExp('\\b(' + Object.keys(PRON).sort(function (a, b) { return b.length - a.length; }).join('|') + ')(\\u2019s|\'s)?\\b', 'gi');
  var PRON_LC = {};
  Object.keys(PRON).forEach(function (k) { PRON_LC[k.toLowerCase()] = PRON[k]; });

  function clean(text, lang) {
    var he = /^he|^iw/i.test(lang || '') || /[\u0590-\u05FF]/.test(text);
    var t = String(text);
    t = t.replace(PRON_RE, function (m, name, poss) { return (PRON_LC[name.toLowerCase()] || name) + (poss ? 's' : ''); });
    t = t.replace(/\(\s*f\.?\s*\)/gi, ', feminine')
         .replace(/\(\s*m\.?\s*\)/gi, ', masculine')
         .replace(/\(\s*pl\.?\s*\)/gi, ', plural')
         .replace(/\band\s*\/\s*or\b/gi, 'and or')
         .replace(/\s*\/\s*/g, he ? ', ' : ', or ')
         .replace(/\\/g, ', ')
         .replace(/[\u2192\u21D2\u2194]/g, ', ')
         .replace(/&/g, ' and ')
         .replace(/\+/g, ' plus ')
         .replace(/=/g, ' equals ')
         .replace(/[\u2014\u2013\u2026]/g, ', ')
         .replace(/[*_~|#<>\[\]{}^]/g, ' ')
         .replace(/[()]/g, ', ')
         .replace(/\s+/g, ' ')
         .replace(/(,\s*)+,/g, ',')
         .replace(/^[,\s]+/, '')
         .trim();
    return t;
  }

  // ---- Speech patch ----
  var synthProto = window.SpeechSynthesis && window.SpeechSynthesis.prototype;
  if (synthProto && !synthProto.__lwgPatched) {
    synthProto.__lwgPatched = true;
    var origSpeak = synthProto.speak;
    var origCancel = synthProto.cancel;
    var epoch = 0;
    var wakeCtx = null;

    function wake() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!wakeCtx) wakeCtx = new AC();
        if (wakeCtx.state === 'suspended') wakeCtx.resume();
        var o = wakeCtx.createOscillator();
        var g = wakeCtx.createGain();
        g.gain.value = 0.004;
        o.frequency.value = 220;
        o.connect(g); g.connect(wakeCtx.destination);
        o.start(); o.stop(wakeCtx.currentTime + 0.18);
      } catch (e) {}
    }

    synthProto.cancel = function () {
      epoch++;
      return origCancel.apply(this, arguments);
    };

    synthProto.speak = function (u) {
      var synth = this;
      if (!u || !u.text || !String(u.text).trim() || u.__lwg) return origSpeak.call(synth, u);
      u.__lwg = true;
      u.text = clean(u.text, u.lang);
      if (!u.text) return;
      u.rate = Math.max(0.15, Math.min(1.6, (u.rate || 1) * speed));

      var myEpoch = epoch;
      var oe = u.onend;
      var oer = u.onerror;
      u.onend = function (ev) { if (myEpoch !== epoch) return; if (oe) return oe.call(this, ev); };
      u.onerror = function (ev) {
        var er = ev && ev.error;
        if (er === 'interrupted' || er === 'canceled' || myEpoch !== epoch) return;
        if (oer) return oer.call(this, ev);
      };

      var idle = !synth.speaking && !synth.pending;
      if (idle) {
        u.text = ', ' + u.text;
        wake();
        setTimeout(function () {
          if (myEpoch !== epoch) return;
          origSpeak.call(synth, u);
        }, 140);
        return;
      }
      return origSpeak.call(synth, u);
    };
  }

  window.LWGSpeech = {
    STEPS: STEPS,
    getSpeed: function () { return speed; },
    setSpeed: function (v) { speed = v; try { localStorage.setItem(SPEED_KEY, String(v)); } catch (e) {} },
    clean: clean
  };

  // ---- Floating Home button only (Voice speed lives in Home -> Parents) ----
  function mount() {
    if (document.getElementById('lwgHomeFab')) return;
    var a = document.createElement('a');
    a.id = 'lwgHomeFab';
    a.href = '../index.html';
    a.title = 'Home / App Select';
    a.setAttribute('aria-label', 'Home');
    a.textContent = '\uD83C\uDFE0';
    a.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:60;width:52px;height:52px;border-radius:50%;' +
      'background:#fff;border:3px solid #6366f1;box-shadow:0 6px 16px rgba(0,0,0,.25);display:grid;place-items:center;' +
      'font-size:26px;text-decoration:none;opacity:.92;';
    document.body.appendChild(a);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();

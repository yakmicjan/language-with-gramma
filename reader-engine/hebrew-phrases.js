(function () {
  // Contextual Rabbinic Phrase & Idiom Dictionary + Pattern Detector
  // Recognizes multi-word idioms, construct chains (semichut), and "X וְX" / "X X" repetition idioms.
  const PHRASES = {
    // 4-5 word idioms
    'אף על פי כן': 'nevertheless / even so',
    'תינוקות של בית רבן': 'schoolchildren (young Torah students)',
    'הבל שאין בו חטא': 'breath untainted by sin',
    'לפנים משורת הדין': 'beyond the strict letter of the law',
    'גדולי חכמי ישראל': 'the greatest Sages of Israel',
    'הקדוש ברוך הוא': 'the Holy One, Blessed be He',
    'בעל אשה ובנים': 'one who has a wife and children',
    'יוצא ידי חובתו': 'fulfills his obligation',
    'יוצא ידי חובה': 'fulfills one’s obligation',
    'אחרית דבר מראשיתו': 'the end of a matter from its beginning',
    'אף על פי': 'even though / although',
    'אלא אם כן': 'unless / except if',
    'על כל פנים': 'in any case / at any rate',
    'דבר מתוך דבר': 'one matter from another (deductive reasoning)',
    'תורה שבעל פה': 'the Oral Torah',
    'שלא לשמה': 'not for its own sake (with ulterior motive)',
    'סבר פנים יפות': 'a cheerful, welcoming countenance',
    'מחזר על הפתחים': 'goes begging from door to door',
    'איש מפי איש': 'from person to person (chain of tradition)',
    'הזן את הכל': 'Who nourishes all',
    'על הנסים': 'for the miracles',
    'במהרה בימינו': 'speedily in our days',
    'הטוב והמטיב': 'Who is good and does good',
    'תורה שבכתב': 'the Written Torah',
    'מלמד תינוקות': 'a teacher of young children',
    'מלמדי תינוקות': 'teachers of young children',
    'מכת אויב': 'a cruel blow (like an enemy)',
    'מכת איב': 'a cruel blow (like an enemy)',
    'הבוחר בשירי זמרה': 'Who chooses songs of praise',
    'יושב ושונה': 'sits and teaches/reviews',
    'יצר הרע': 'the evil inclination',
    'יצר הטוב': 'the good inclination',
    'עמוד התורה': 'pillar of Torah',
    'שליח צבור': 'prayer leader (chazan)',
    'שליח ציבור': 'prayer leader (chazan)',
    'נכון או לא נכון': 'True or False',

    // 2-3 word idioms & construct chains (semichut)
    'בהבל פיהם': 'by the breath of their mouths',
    'הבל פיהם': 'the breath of their mouths',
    'מפי השמועה': 'by oral tradition (from Sinai)',
    'על פי': 'according to / by',
    'כל שכן': 'all the more so',
    'קל וחומר': 'all the more so (logical inference)',
    'בשר ודם': 'flesh and blood (a mortal human)',
    'מתנת בשר ודם': 'gifts of mortal humans',
    'בית המדרש': 'the study hall (Beit Midrash)',
    'בית הכנסת': 'the synagogue',
    'בית דין': 'rabbinical court (Beit Din)',
    'בית המקדש': 'the Holy Temple',
    'בנין המקדש': 'building the Holy Temple',
    'בית עבדים': 'the house of bondage (slavery)',
    'תלמיד חכם': 'a Torah scholar',
    'תלמידי חכמים': 'Torah scholars',
    'חכמי ישראל': 'the Sages of Israel',
    'ירא שמים': 'God-fearing',
    'יראי שמים': 'God-fearing people',
    'יראת שמים': 'fear/awe of Heaven',
    'דרך ארץ': 'proper conduct / manners / livelihood',
    'חילול השם': 'desecration of God’s Name',
    'חלול השם': 'desecration of God’s Name',
    'קידוש השם': 'sanctification of God’s Name',
    'קדוש השם': 'sanctification of God’s Name',
    'העולם הבא': 'the World to Come',
    'עולם הבא': 'the World to Come',
    'העולם הזה': 'this world',
    'עולם הזה': 'this world',
    'על מנת': 'in order to / on condition that',
    'על כן': 'therefore',
    'אחר כך': 'afterwards',
    'כיוצא בו': 'and the like / similarly',
    'כיוצא בהן': 'and the like / similarly',
    'כיוצא בזה': 'and the like / similarly',
    'תלמוד תורה': 'Torah study',
    'לידי מעשה': 'to action / practice',
    'לשם שמים': 'for the sake of Heaven',
    'גמילות חסדים': 'acts of loving-kindness',
    'משא ומתן': 'business dealings / give-and-take',
    'זכרונם לברכה': 'of blessed memory',
    'יתברך שמו': 'blessed be His Name',
    'בעל תשובה': 'one who repents (baal teshuvah)',
    'בעלי תשובה': 'penitents (those who repent)',
    'בעל אומנות': 'craftsman / tradesman',
    'בעל אמנות': 'craftsman / tradesman',
    'בעל יסורין': 'one who suffers afflictions',
    'רוח הקדש': 'Divine inspiration',
    'רוח הקודש': 'Divine inspiration',
    'לעולם ועד': 'forever and ever',
    'רצועה קטנה': 'a small strap',
    'מקצת הלילה': 'part of the night',
    'ארץ חמדה': 'a desirable / cherished land',
    'זיו שכינתו': 'the radiance of His Divine Presence',
    'מחוז חפצנו': 'our desired destination',
    'דומה לפרוזדור': 'is like a corridor / vestibule',
    'היום לעשותם': 'today (in this world) to perform them',
    'מחר לקבל שכרם': 'tomorrow (in the World to Come) to receive their reward',
    'אוצר מלים': 'vocabulary',
    'אוצר מילים': 'vocabulary',
    'שוב אינו': 'no longer',
    'אינו צריך': 'does not need',
    'אין לו': 'he does not have',
    'יש לו': 'he has',
    'שורת הדין': 'the strict letter of the law',
    'ידי חובה': 'one’s obligation',
    'ידי חובתו': 'his obligation',
    'אסור לו': 'it is forbidden for him',
    'מותר לו': 'it is permitted for him',
    'חייב אדם': 'a person is obligated',
    'חיב אדם': 'a person is obligated',
    'מצות עשה': 'positive commandment',
    'מצות לא תעשה': 'negative commandment',
    'ימי חייך': 'the days of your life',
    'כל ימי': 'all the days of',
    'יומם ולילה': 'day and night',
    'דבר מדבר': 'one matter from another',
    'מעט מעט': 'little by little',
    'רם ונשא': 'high and exalted',
    'טוב ומיטיב': 'good and does good',
    'חן וחסד': 'grace and kindness',
    'יום הדין': 'the Day of Judgment'
  };

  const EXACT_REPEAT = {
    'מעט': 'little by little',
    'פסוקים': 'verse by verse',
    'איש': 'each person',
    'דבר': 'thing by thing'
  };

  function strip(s) {
    return (s || '').replace(/[\u0591-\u05C7]/g, '').replace(/[“”"'.,!?;:()\[\]\u05C3—–\u05BE]/g, '').trim();
  }

  // Detects "X וְX" (e.g. פֶּלֶךְ וּפֶלֶךְ, מְדִינָה וּמְדִינָה, עִיר וָעִיר, חָכָם וְחָכָם) -> "each and every ..."
  // Also handles exact repeats like מְעַט מְעַט / פְּסוּקִים פְּסוּקִים
  function matchRepeatIdiom(w1, w2, dictApi) {
    if (!w1 || !w2) return null;
    if (w1 === w2 && EXACT_REPEAT[w1]) {
      return EXACT_REPEAT[w1];
    }
    if (w2.length > 2 && w2.startsWith('ו')) {
      const stem2 = w2.slice(1);
      // Match direct (פלך / ופלך) or with 1-letter prefix on w1 (בפלך / ופלך)
      let base = null;
      if (w1 === stem2) base = stem2;
      else if (w1.length === stem2.length + 1 && /^[בלהמכש]/.test(w1) && w1.slice(1) === stem2) base = stem2;
      if (base) {
        const res = dictApi && dictApi.lookupFull ? dictApi.lookupFull(base) : null;
        const noun = res ? res.meaning.split('/')[0].split('(')[0].trim() : base;
        return `each and every ${noun}`;
      }
    }
    return null;
  }

  // Given an array of plain/vocalized word strings, returns an array of matched phrase spans:
  // [{ start, end, text, meaning }]
  function findPhraseSpans(words, dictApi) {
    const clean = words.map(strip);
    const spans = [];
    let i = 0;
    while (i < clean.length) {
      if (!clean[i]) { i += 1; continue; }
      let matched = null;
      for (let len = Math.min(5, clean.length - i); len >= 2; len--) {
        const slice = clean.slice(i, i + len);
        if (slice.some((x) => !x)) continue;
        const key = slice.join(' ');
        if (PHRASES[key]) {
          matched = { start: i, end: i + len - 1, text: words.slice(i, i + len).join(' '), meaning: PHRASES[key] };
          break;
        }
        // Also try stripping a leading conjunction/preposition from the first word (e.g. ובכל פלך -> כל פלך, וכיוצא בו -> כיוצא בו)
        if (/^[ובלמכש]/.test(slice[0]) && slice[0].length > 2) {
          const altKey = [slice[0].slice(1), ...slice.slice(1)].join(' ');
          if (PHRASES[altKey]) {
            matched = { start: i, end: i + len - 1, text: words.slice(i, i + len).join(' '), meaning: PHRASES[altKey] };
            break;
          }
        }
        if (len === 2) {
          const rep = matchRepeatIdiom(clean[i], clean[i + 1], dictApi);
          if (rep) {
            matched = { start: i, end: i + 1, text: words.slice(i, i + 2).join(' '), meaning: rep };
            break;
          }
        }
      }
      if (matched) {
        spans.push(matched);
        i = matched.end + 1;
      } else {
        i += 1;
      }
    }
    return spans;
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.phrases = {
    PHRASES,
    findPhraseSpans
  };
})();

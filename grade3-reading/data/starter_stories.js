(function () {
  // True Starter (Early Grade 1) & Grade 1 stories
  // Strict real-word calibration: no slang/abbreviations, short natural sentences,
  // decodable 2–5 letter words, and age-matched quiz questions.
  const STARTER_STORIES = [
    // ========================================================
    // STARTER / EARLY GRADE 1 (grade: 0) — ENGLISH (2)
    // ========================================================
    {
      id: 'en-s-sam-hat',
      grade: 0,
      lang: 'en',
      title: 'Sam and the Red Hat',
      subtitle: 'A short, fun story with easy words!',
      icon: '🎩',
      coverBg: 'linear-gradient(135deg, #fecdd3 0%, #fef08a 100%)',
      tags: ['Animals', 'Funny'],
      level: 'Starter (Early G1) • ~38 words',
      paragraphs: [
        'Sam has a big red hat. He set it on the bed.',
        'His dog Max ran in. Max got the red hat!',
        'Sam ran to get Max. The dog did a hop and sat.',
        'Sam got his hat back. Both had fun in the sun!'
      ],
      vocab: {
        hat: 'Something you wear on your head.',
        hop: 'A small, quick jump.',
        both: 'The two of them together.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'Who got the red hat?',
          choices: ['A cat', 'Max the dog', 'A bug'],
          correct: 1,
          hint: 'Look at part 2.'
        },
        {
          id: 'q2',
          skill: 'detail',
          prompt: 'Where did Sam set the hat?',
          choices: ['On the bed', 'In the mud', 'On a cup'],
          correct: 0,
          hint: 'Look at part 1.'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Max sat down and went to sleep with the hat.',
          evidenceParagraph: 2,
          evidenceMatch: 'did a hop',
          hint: 'Look at what Max did when Sam ran after him!'
        }
      ],
      scramble: [
        'Sam set his red hat on the bed.',
        'Max the dog got the hat.',
        'Sam ran and got it back.',
        'Both had fun in the sun!'
      ]
    },
    {
      id: 'en-s-noach-ark',
      grade: 0,
      lang: 'en',
      title: 'Noach and the Big Ark',
      subtitle: 'An easy Chumash story.',
      icon: '🌈',
      coverBg: 'linear-gradient(135deg, #bae6fd 0%, #fde68a 100%)',
      tags: ['Chumash', 'Jewish', 'Animals'],
      level: 'Starter (Early G1) • ~43 words',
      paragraphs: [
        'Noach made a big ark of wood.',
        'A ram, a fox, and a hen went in the ark.',
        'It got wet. Rain fell on the ark day and night.',
        'Then the sun came out! A red and blue arc was in the sky.'
      ],
      vocab: {
        ark: 'The big wooden boat Noach built.',
        ram: 'A male sheep with horns.',
        arc: 'A curved bow shape in the sky (a rainbow).'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'What was the ark made of?',
          choices: ['Mud', 'Wood', 'Tin'],
          correct: 1,
          hint: 'Look at line 1.'
        },
        {
          id: 'q2',
          skill: 'detail',
          prompt: 'What came out at the end?',
          choices: ['The sun', 'A dog', 'Snow'],
          correct: 0,
          hint: 'Look at the last part.'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? It was dry and sunny every day on the ark.',
          evidenceParagraph: 2,
          evidenceMatch: 'Rain fell',
          hint: 'Check what the sky did while the ark was on the water!'
        }
      ],
      scramble: [
        'Noach made a big ark.',
        'Pets went in the ark.',
        'Rain fell day and night.',
        'The sun came out!'
      ]
    },

    // ========================================================
    // STARTER / EARLY GRADE 1 (grade: 0) — HEBREW (2)
    // Short 2–4 letter words with full nikudot!
    // ========================================================
    {
      id: 'he-s-dan-fish',
      grade: 0,
      lang: 'he',
      title: 'הַדָּג שֶׁל דָּן',
      titlePlain: 'הדג של דן',
      subtitle: 'סִפּוּר קַל עִם מִלִּים קְצָרוֹת',
      subtitlePlain: 'סיפור קל עם מילים קצרות',
      icon: '🐟',
      coverBg: 'linear-gradient(135deg, #bae6fd 0%, #bbf7d0 100%)',
      tags: ['Animals', 'Funny'],
      level: 'Starter (א׳ מוּקְדָּם) • ~24 מִלִּים',
      paragraphs: [
        'לְדָן יֵשׁ דָּג. דָּג אָדֹם וְקָט.',
        'דָּן בָּא אֶל הַמַּיִם.',
        'הַדָּג שָׂחָה מַהֵר וְקָפַץ!',
        'דָּן שָׂמַח וְאָמַר: שָׁלוֹם, דָּג!'
      ],
      paragraphsPlain: [
        'לדן יש דג. דג אדום וקטן.',
        'דן בא אל המים.',
        'הדג שחה מהר וקפץ!',
        'דן שמח ואמר: שלום, דג!'
      ],
      vocab: {
        'לְדָן': 'Dan has / to Dan',
        'לדן': 'Dan has / to Dan',
        'דָּן': 'Dan (a name)',
        'דן': 'Dan (a name)',
        'אָדֹם': 'Red',
        'אדום': 'Red',
        'וְקָט': 'And tiny (short poetic word)',
        'וקטן': 'And small',
        'בָּא': 'Came / comes',
        'בא': 'Came / comes',
        'שָׂחָה': 'Swam',
        'שחה': 'Swam',
        'וְקָפַץ': 'And jumped',
        'וקפץ': 'And jumped',
        'וְאָמַר': 'And said',
        'ואמר': 'And said',
        'שָׁלוֹם': 'Hello / peace',
        'שלום': 'Hello / peace'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה יֵשׁ לְדָן?',
          promptPlain: 'מה יש לדן?',
          choices: ['דָּג', 'כּוֹס', 'תִּיק'],
          choicesPlain: ['דג', 'כוס', 'תיק'],
          correct: 0,
          hint: 'הַבִּיטִי בַּשּׁוּרָה הָרִאשׁוֹנָה.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'מָה עָשָׂה הַדָּג?',
          promptPlain: 'מה עשה הדג?',
          choices: ['יָשַׁן', 'שָׂחָה וְקָפַץ', 'בָּכָה'],
          choicesPlain: ['ישן', 'שחה וקפץ', 'בכה'],
          correct: 1,
          hint: 'קִרְאִי אֶת שׁוּרָה 3.'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? דָּן הָיָה עָצוּב וּבָכָה בַּסּוֹף.',
          promptPlain: 'נכון או לא נכון? דן היה עצוב ובכה בסוף.',
          promptEn: 'True or False? Dan was sad and cried at the end.',
          evidenceEn: '“Dan was happy and said: Hello, fish!”',
          evidenceParagraph: 3,
          evidenceMatch: 'שָׁלוֹם',
          evidenceMatchPlain: 'שלום',
          hint: 'אֵיךְ הִרְגִּישׁ דָּן בַּשּׁוּרָה הָאַחֲרוֹנָה?'
        }
      ],
      scramble: [
        'לְדָן יֵשׁ דָּג אָדֹם.',
        'דָּן בָּא אֶל הַמַּיִם.',
        'הַדָּג שָׂחָה וְקָפַץ!',
        'דָּן אָמַר שָׁלוֹם.'
      ],
      scramblePlain: [
        'לדן יש דג אדום.',
        'דן בא אל המים.',
        'הדג שחה וקפץ!',
        'דן אמר שלום.'
      ]
    },
    {
      id: 'he-s-noach-easy',
      grade: 0,
      lang: 'he',
      title: 'נֹחַ בָּא אֶל הַגַּן',
      titlePlain: 'נח בא אל הגן',
      subtitle: 'סִפּוּר קַל מֵהַחוּמָּשׁ',
      subtitlePlain: 'סיפור קל מהחומש',
      icon: '🕊️',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #bae6fd 100%)',
      tags: ['Chumash', 'Jewish', 'Animals'],
      level: 'Starter (א׳ מוּקְדָּם) • ~24 מִלִּים',
      paragraphs: [
        'נֹחַ בָּנָה בַּיִת עַל מַיִם.',
        'יוֹנָה קְטַנָּה עָפָה מֵעַל הַיָּם.',
        'הִיא שָׁבָה עִם עָלֶה יָרֹק!',
        'נֹחַ שָׂמַח: הַמַּיִם יָרְדוּ! הַשֶּׁמֶשׁ כָּאן!'
      ],
      paragraphsPlain: [
        'נח בנה בית על מים.',
        'יונה קטנה עפה מעל הים.',
        'היא שבה עם עלה ירוק!',
        'נח שמח: המים ירדו! השמש כאן!'
      ],
      vocab: {
        'עָפָה': 'Flew (f.)',
        'עפה': 'Flew (f.)',
        'מֵעַל': 'Over / above',
        'מעל': 'Over / above',
        'הַיָּם': 'The sea',
        'הים': 'The sea',
        'שָׁבָה': 'Returned / came back (f.)',
        'שבה': 'Returned / came back (f.)',
        'עָלֶה': 'A leaf',
        'עלה': 'A leaf',
        'יָרֹק': 'Green',
        'ירדו': 'Went down',
        'יָרְדוּ': 'Went down',
        'כָּאן': 'Here',
        'כאן': 'Here'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מִי עָפָה מֵעַל הַיָּם?',
          promptPlain: 'מי עפה מעל הים?',
          choices: ['יוֹנָה קְטַנָּה', 'דָּג', 'כֶּלֶב'],
          choicesPlain: ['יונה קטנה', 'דג', 'כלב'],
          correct: 0,
          hint: 'קִרְאִי אֶת שׁוּרָה 2.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'מָה הֵבִיאָה הַיּוֹנָה?',
          promptPlain: 'מה הביאה היונה?',
          choices: ['כַּדּוּר', 'עָלֶה יָרֹק', 'סֵפֶר'],
          choicesPlain: ['כדור', 'עלה ירוק', 'ספר'],
          correct: 1,
          hint: 'הַבִּיטִי בְּשׁוּרָה 3!'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? הַגֶּשֶׁם לֹא נִגְמַר וְנֹחַ הָיָה עָצוּב.',
          promptPlain: 'נכון או לא נכון? הגשם לא נגמר ונח היה עצוב.',
          promptEn: 'True or False? The rain never stopped and Noach was sad.',
          evidenceEn: '“Noach was happy: the water went down! The sun is here!”',
          evidenceParagraph: 3,
          evidenceMatch: 'נֹחַ שָׂמַח',
          evidenceMatchPlain: 'נח שמח',
          hint: 'הַבִּיטִי בַּשּׁוּרָה הָאַחֲרוֹנָה!'
        }
      ],
      scramble: [
        'נֹחַ בָּנָה בַּיִת עַל מַיִם.',
        'יוֹנָה עָפָה מֵעַל הַיָּם.',
        'הִיא שָׁבָה עִם עָלֶה יָרֹק.',
        'נֹחַ שָׂמַח: הַשֶּׁמֶשׁ כָּאן!'
      ],
      scramblePlain: [
        'נח בנה בית על מים.',
        'יונה עפה מעל הים.',
        'היא שבה עם עלה ירוק.',
        'נח שמח: השמש כאן!'
      ]
    },

    // ========================================================
    // TRUE GRADE 1 (grade: 1) — ENGLISH (2)
    // Short real words (mostly 3–5 letters, real names & words!)
    // ========================================================
    {
      id: 'en-g1-moshe-river',
      grade: 1,
      lang: 'en',
      title: 'Baby Moshe on the River',
      subtitle: 'Miriam helps her baby brother.',
      icon: '🧺',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #a7f3d0 100%)',
      tags: ['Chumash', 'Jewish', 'Adventure'],
      level: 'Grade 1 • ~52 words',
      paragraphs: [
        'Mom made a safe box out of reeds for baby Moshe.',
        'She set it on the calm river. It was like a tiny boat!',
        'His big sister Miriam stood by the trees and kept watch.',
        'A kind girl saw Moshe in the box. Miriam ran to bring Mom home to care for him!'
      ],
      vocab: {
        reeds: 'Tall grass that grows by the water.',
        calm: 'Still and quiet.',
        watch: 'To keep your eyes on someone to keep them safe.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'Where did Mom put baby Moshe?',
          choices: ['In a safe box on the river', 'In a red car', 'Under a bed'],
          correct: 0,
          hint: 'Look at part 1 and part 2.'
        },
        {
          id: 'q2',
          skill: 'detail',
          prompt: 'Who kept watch by the trees?',
          choices: ['A cat', 'His big sister Miriam', 'A duck'],
          correct: 1,
          hint: 'Check part 3!'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Nobody ever found baby Moshe in the river.',
          evidenceParagraph: 3,
          evidenceMatch: 'A kind girl saw Moshe',
          hint: 'Check what happened to the box at the end of the story!'
        }
      ],
      scramble: [
        'Mom made a safe box for Moshe.',
        'She set it on the calm river.',
        'Miriam kept watch by the trees.',
        'Miriam ran to bring Mom home!'
      ]
    },
    {
      id: 'en-g1-david-rocks',
      grade: 1,
      lang: 'en',
      title: 'David and the Five Rocks',
      subtitle: 'A brave short story from Navi.',
      icon: '🪨',
      coverBg: 'linear-gradient(135deg, #c7d2fe 0%, #bae6fd 100%)',
      tags: ['Navi', 'Jewish', 'Adventure'],
      level: 'Grade 1 • ~52 words',
      paragraphs: [
        'David was a boy who kept sheep safe on the hill.',
        'One day, a big man came and made all the men glad to hide.',
        'David said, “Hashem is with us! I will go.”',
        'He got five flat rocks from the pond. With help from Hashem, David won!'
      ],
      vocab: {
        sheep: 'Fluffy farm animals that give wool.',
        flat: 'Smooth and not bumpy.',
        pond: 'A small pool of water.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How many rocks did David get?',
          choices: ['Two', 'Five', 'Ten'],
          correct: 1,
          hint: 'Look at the last part.'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'What is a "pond"?',
          choices: ['A big rock', 'A small pool of water', 'A sheep'],
          correct: 1,
          hint: 'David got smooth rocks from the pond.'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? David was too scared to help the men.',
          evidenceParagraph: 2,
          evidenceMatch: 'Hashem is with us',
          hint: 'Look at what David bravely said!'
        }
      ],
      scramble: [
        'David kept sheep on the hill.',
        'A big man made the men hide.',
        'David got five flat rocks.',
        'With help from Hashem, David won!'
      ]
    }
  ];

  // Clean up one tiny Hebrew typo in he-s-dan-fish ('וְקָט' -> 'וְקָטָן' so it's a real word!)
  const dan = STARTER_STORIES.find((s) => s.id === 'he-s-dan-fish');
  if (dan) {
    dan.paragraphs[0] = 'לְדָן יֵשׁ דָּג. דָּג אָדֹם וְקָטָן.';
    delete dan.vocab['וְקָט'];
    dan.vocab['וְקָטָן'] = 'And small';
    dan.vocab['וקטן'] = 'And small';
  }

  // Clean up tiny English phrasing in en-g1-david-rocks ('made all the men glad to hide' -> natural 'made all the men run and hide')
  const dav = STARTER_STORIES.find((s) => s.id === 'en-g1-david-rocks');
  if (dav) {
    dav.paragraphs[1] = 'One day, a big man came and made the men run and hide.';
  }

  window.G3R = window.G3R || {};
  window.G3R.data = window.G3R.data || { STORIES: [] };
  window.G3R.data.STORIES.push(...STARTER_STORIES);
})();

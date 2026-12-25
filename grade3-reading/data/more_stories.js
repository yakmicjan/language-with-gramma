(function () {
  // Additional Grade 1, Grade 2, and Grade 3 Chumash, Navi & fun stories
  // (Appended cleanly to window.G3R.data.STORIES)
  const MORE_STORIES = [
    // ========================================================
    // GRADE 1 — ENGLISH (2)
    // ========================================================
    {
      id: 'en-g1-noach',
      grade: 2,
      lang: 'en',
      title: 'Noach’s Big Wooden Boat',
      subtitle: 'Two by two, here come the animals!',
      icon: '🦒',
      coverBg: 'linear-gradient(135deg, #bae6fd 0%, #bbf7d0 100%)',
      tags: ['Chumash', 'Jewish', 'Animals', 'Adventure'],
      level: 'Grade 2 • ~65 words',
      paragraphs: [
        'Hashem told Noach to build a very big boat. It was called a tevah.',
        'Rain was going to fall for forty days and forty nights. Noach worked hard with his family.',
        'Then animals came two by two! Lions, sheep, ducks, and tall giraffes walked right inside.',
        'When the rain stopped, a bright rainbow shone in the sky. Noach smiled and said thank you to Hashem.'
      ],
      vocab: {
        tevah: 'The Hebrew word for the giant boat (ark) Noach built.',
        forty: 'The number 40.',
        rainbow: 'A colorful arch in the sky after rain and sunshine.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'What was Noach’s big boat called?',
          choices: ['A bus', 'A tevah', 'A tent', 'A ship'],
          correct: 1,
          hint: 'Look at the end of paragraph 1.'
        },
        {
          id: 'q2',
          skill: 'detail',
          prompt: 'What shone in the sky when the rain stopped?',
          choices: ['A big cloud', 'Snow', 'A bright rainbow', 'A kite'],
          correct: 2,
          hint: 'Check the very last paragraph!'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Only fish and birds came into Noach’s ark.',
          evidenceParagraph: 2,
          evidenceMatch: 'Lions, sheep, ducks',
          hint: 'Look at paragraph 3!'
        }
      ],
      scramble: [
        'Hashem told Noach to build a big boat.',
        'Animals walked into the boat two by two.',
        'It rained for forty days and nights.',
        'A bright rainbow shone in the sky!'
      ]
    },
    {
      id: 'en-g1-miriam-moshe',
      grade: 2,
      lang: 'en',
      title: 'Miriam Watches Baby Moshe',
      subtitle: 'A brave big sister by the river.',
      icon: '🧺',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #bae6fd 100%)',
      tags: ['Chumash', 'Jewish', 'Adventure'],
      level: 'Grade 2 • ~72 words',
      paragraphs: [
        'Baby Moshe had a very brave big sister named Miriam. His mommy put him in a safe little basket.',
        'She placed the basket by the tall green reeds in the river. It floated nice and soft.',
        'Miriam hid nearby and watched her baby brother. Soon, the princess saw the basket and smiled.',
        'Miriam ran up with a smart idea. She brought Baby Moshe right back to his mommy to care for him!'
      ],
      vocab: {
        basket: 'A small woven holder, like a cradle.',
        reeds: 'Tall grass plants that grow near water.',
        floated: 'Rested gently on top of the water.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'Who watched Baby Moshe by the river?',
          choices: ['A bird', 'His big sister Miriam', 'A fisherman', 'A sheep'],
          correct: 1,
          hint: 'Look at paragraph 1 and paragraph 3.'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'What are "reeds"?',
          choices: ['Tall grass near water', 'Little boats', 'Shiny stones', 'Soft pillows'],
          correct: 0,
          hint: 'They grew right in the river next to the basket.'
        },
        {
          id: 'q3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Nobody saw the basket floating in the river.',
          evidenceParagraph: 2,
          evidenceMatch: 'the princess saw the basket',
          hint: 'Read paragraph 3 closely!'
        }
      ],
      scramble: [
        'Mommy put Baby Moshe in a soft basket.',
        'Miriam hid nearby and watched the river.',
        'The princess found the basket and smiled.',
        'Miriam brought Baby Moshe back to his mommy!'
      ]
    },

    // ========================================================
    // GRADE 1 — HEBREW (2)
    // ========================================================
    {
      id: 'he-g1-noach',
      grade: 2,
      lang: 'he',
      title: 'תֵּבַת נֹחַ וְהַחַיּוֹת',
      titlePlain: 'תיבת נח והחיות',
      subtitle: 'סִפּוּר קָצָר מֵהַחוּמָּשׁ',
      subtitlePlain: 'סיפור קצר מהחומש',
      icon: '🌈',
      coverBg: 'linear-gradient(135deg, #bae6fd 0%, #fde68a 100%)',
      tags: ['Chumash', 'Jewish', 'Animals'],
      level: 'כְּתָה ב׳ • ~29 מִלִּים',
      paragraphs: [
        'הַשֵּׁם אָמַר לְנֹחַ לִבְנוֹת תֵּבָה גְּדוֹלָה מֵעֵץ.',
        'הַחַיּוֹת בָּאוּ לַתֵּבָה זוּגוֹת־זוּגוֹת: אַרְיֵה, כֶּבֶשׂ, בַּרְוָז וְגִ׳ירָפָה!',
        'יָרַד גֶּשֶׁם רַב, וְהַתֵּבָה צָפָה עַל הַמַּיִם בְּשָׁלוֹם.',
        'כְּשֶׁהַשֶּׁמֶשׁ זָרְחָה, הוֹפִיעָה קֶשֶׁת יָפָה בַּשָּׁמַיִם!'
      ],
      paragraphsPlain: [
        'השם אמר לנח לבנות תיבה גדולה מעץ.',
        'החיות באו לתיבה זוגות-זוגות: אריה, כבש, ברווז וג׳ירפה!',
        'ירד גשם רב, והתיבה צפה על המים בשלום.',
        'כשהשמש זרחה, הופיעה קשת יפה בשמיים!'
      ],
      vocab: {
        'תֵּבָה': 'Ark / big boat',
        'תיבה': 'Ark / big boat',
        'צָפָה': 'Floated',
        'צפה': 'Floated',
        'קֶשֶׁת': 'Rainbow',
        'קשת': 'Rainbow',
        'זָרְחָה': 'Shone (sun)',
        'זרחה': 'Shone (sun)'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מִמָּה בָּנָה נֹחַ אֶת הַתֵּבָה?',
          promptPlain: 'ממה בנה נח את התיבה?',
          choices: ['מֵעֵץ', 'מִזְּכוּכִית', 'מִנְּיָר'],
          choicesPlain: ['מעץ', 'מזכוכית', 'מנייר'],
          correct: 0,
          hint: 'קִרְאִי אֶת הַמִּשְׁפָּט הָרִאשׁוֹן.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'מָה הוֹפִיעַ בַּשָּׁמַיִם כְּשֶׁהַשֶּׁמֶשׁ זָרְחָה?',
          promptPlain: 'מה הופיע בשמיים כשהשמש זרחה?',
          choices: ['עָנָן', 'קֶשֶׁת יָפָה', 'כּוֹכָב'],
          choicesPlain: ['ענן', 'קשת יפה', 'כוכב'],
          correct: 1,
          hint: 'הַבִּיטִי בַּפִּסְקָה הָאַחֲרוֹנָה!'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? רַק דָּגִים בָּאוּ לַתֵּבָה שֶׁל נֹחַ.',
          promptPlain: 'נכון או לא נכון? רק דגים באו לתיבה של נח.',
          promptEn: 'True or False? Only fish came into Noach’s ark.',
          evidenceEn: '“The animals came to the ark two by two: a lion, a sheep, a duck, and a giraffe!”',
          evidenceParagraph: 1,
          evidenceMatch: 'אַרְיֵה',
          evidenceMatchPlain: 'אריה',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁנִיָּה!'
        }
      ],
      scramble: [
        'נֹחַ בָּנָה תֵּבָה גְּדוֹלָה מֵעֵץ.',
        'הַחַיּוֹת בָּאוּ לַתֵּבָה.',
        'יָרַד גֶּשֶׁם רַב.',
        'הוֹפִיעָה קֶשֶׁת בַּשָּׁמַיִם.'
      ],
      scramblePlain: [
        'נח בנה תיבה גדולה מעץ.',
        'החיות באו לתיבה.',
        'ירד גשם רב.',
        'הופיעה קשת בשמיים.'
      ]
    },
    {
      id: 'he-g1-puppy',
      grade: 1,
      lang: 'he',
      title: 'הַגּוּר שֶׁל דָּנָה',
      titlePlain: 'הגור של דנה',
      subtitle: 'כַּדּוּר אָדוֹם וְחָבֵר קָטָן',
      subtitlePlain: 'כדור אדום וחבר קטן',
      icon: '🐕',
      coverBg: 'linear-gradient(135deg, #fecdd3 0%, #fef08a 100%)',
      tags: ['Animals', 'Funny'],
      level: 'כְּתָה א׳ • ~36 מִלִּים',
      paragraphs: [
        'לְדָנָה יֵשׁ גּוּר קָטָן וְשָׂמֵחַ. שְׁמוֹ בּוֹבּוֹ.',
        'דָּנָה זָרְקָה כַּדּוּר אָדוֹם לַגִּנָּה. בּוֹבּוֹ רָץ מַהֵר מַהֵר!',
        'בּוֹבּוֹ חָזַר עִם… נַעַל שֶׁל אַבָּא בַּפֶּה! דָּנָה צָחֲקָה מְאוֹד.',
        'הִיא שָׂמָה אֶת הַנַּעַל בַּמָּקוֹם וְחִבְּקָה אֶת בּוֹבּוֹ הַמָּתוֹק.'
      ],
      paragraphsPlain: [
        'לדנה יש גור קטן ושמח. שמו בובו.',
        'דנה זרקה כדור אדום לגינה. בובו רץ מהר מהר!',
        'בובו חזר עם… נעל של אבא בפה! דנה צחקה מאוד.',
        'היא שמה את הנעל במקום וחיבקה את בובו המתוק.'
      ],
      vocab: {
        'גּוּר': 'Puppy',
        'גור': 'Puppy',
        'זָרְקָה': 'Threw',
        'זרקה': 'Threw',
        'נַעַל': 'Shoe',
        'נעל': 'Shoe',
        'חִבְּקָה': 'Hugged',
        'חיבקה': 'Hugged'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה הַשֵּׁם שֶׁל הַגּוּר?',
          promptPlain: 'מה השם של הגור?',
          choices: ['רֶקְסִי', 'בּוֹבּוֹ', 'לוֹלוֹ'],
          choicesPlain: ['רקסי', 'בובו', 'לולו'],
          correct: 1,
          hint: 'הַבִּיטִי בַּשּׁוּרָה הָרִאשׁוֹנָה.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'עִם מָה חָזַר בּוֹבּוֹ בַּפֶּה?',
          promptPlain: 'עם מה חזר בובו בפה?',
          choices: ['כַּדּוּר', 'פֶּרַח', 'נַעַל שֶׁל אַבָּא'],
          choicesPlain: ['כדור', 'פרח', 'נעל של אבא'],
          correct: 2,
          hint: 'קִרְאִי אֶת הַפִּסְקָה הַשְּׁלִישִׁית!'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? דָּנָה כָּעֲסָה וּבָכְתָה כְּשֶׁבּוֹבּוֹ הֵבִיא נַעַל.',
          promptPlain: 'נכון או לא נכון? דנה כעסה ובכתה כשבובו הביא נעל.',
          promptEn: 'True or False? Dana got angry and cried when Bobo brought the shoe.',
          evidenceEn: '“Bobo came back with… Dad’s shoe in his mouth! Dana laughed a lot.”',
          evidenceParagraph: 2,
          evidenceMatch: 'צָחֲקָה',
          evidenceMatchPlain: 'צחקה',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁלִישִׁית!'
        }
      ],
      scramble: [
        'דָּנָה זָרְקָה כַּדּוּר אָדוֹם.',
        'בּוֹבּוֹ רָץ מַהֵר לַגִּנָּה.',
        'בּוֹבּוֹ חָזַר עִם נַעַל שֶׁל אַבָּא.',
        'דָּנָה צָחֲקָה וְחִבְּקָה אֶת בּוֹבּוֹ.'
      ],
      scramblePlain: [
        'דנה זרקה כדור אדום.',
        'בובו רץ מהר לגינה.',
        'בובו חזר עם נעל של אבא.',
        'דנה צחקה וחיבקה את בובו.'
      ]
    },

    // ========================================================
    // GRADE 2 — ENGLISH (2)
    // ========================================================
    {
      id: 'en-g2-rivkah',
      grade: 2,
      lang: 'en',
      title: 'Rivkah at the Well',
      subtitle: 'A giant act of chesed (kindness)!',
      icon: '🐪',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #fed7aa 100%)',
      tags: ['Chumash', 'Jewish', 'Animals'],
      level: 'Grade 2 • ~102 words',
      paragraphs: [
        'Eliezer traveled far away to find a kind wife for Yitzchak. When he reached a quiet well, he asked Hashem for a sign.',
        '“The kind girl who offers water to me AND to all ten of my thirsty camels will be the one,” he prayed.',
        'Right away, Rivkah walked to the well with a clay jar on her shoulder. She smiled warmly and gave Eliezer a cool drink.',
        'Then Rivkah ran back and forth again and again until every single camel had plenty to drink! Eliezer knew Hashem had answered his prayer, and he gave Rivkah shiny gold gifts.'
      ],
      vocab: {
        traveled: 'Went on a long trip from one place to another.',
        offered: 'Happily asked if someone would like something.',
        clay: 'Soft earth that becomes hard like pottery when baked.',
        plenty: 'More than enough.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How many thirsty camels did Eliezer bring?',
          choices: ['Two', 'Five', 'Ten', 'Twenty'],
          correct: 2,
          hint: 'Look at paragraph 2!'
        },
        {
          id: 'q2',
          skill: 'inference',
          prompt: 'What special quality did Rivkah show?',
          choices: ['She was sleepy', 'She was very kind and worked hard for others', 'She liked shining gold', 'She wanted to ride a camel'],
          correct: 1,
          hint: 'Think about how much water ten camels needed!'
        },
        {
          id: 'q3',
          skill: 'vocab',
          prompt: 'What does "plenty" mean?',
          choices: ['Just one tiny drop', 'More than enough', 'Too hot', 'Far away'],
          correct: 1,
          hint: 'She kept pouring until the camels were completely full.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Eliezer left without giving Rivkah any thank-you gift.',
          evidenceParagraph: 3,
          evidenceMatch: 'shiny gold gifts',
          hint: 'Check the last paragraph.'
        }
      ],
      scramble: [
        'Eliezer stopped by a well and prayed for a sign.',
        'Rivkah offered Eliezer a cool drink of water.',
        'She ran back and forth to give water to ten camels.',
        'Eliezer thanked Hashem and gave Rivkah gold gifts.'
      ]
    },
    {
      id: 'en-g2-david',
      grade: 3,
      lang: 'en',
      title: 'Young David and the Giant',
      subtitle: 'Courage from the Book of Shmuel (Navi).',
      icon: '🪨',
      coverBg: 'linear-gradient(135deg, #c7d2fe 0%, #a7f3d0 100%)',
      tags: ['Navi', 'Jewish', 'Adventure'],
      level: 'Grade 3 • ~99 words',
      paragraphs: [
        'David was the youngest brother and a gentle shepherd who took care of sheep. One day, a huge giant named Goliath scared the whole Jewish army.',
        'Even the biggest soldiers felt afraid to step forward. But young David said, “Do not be afraid! Hashem is always with us!”',
        'David tried on heavy armor, but it was way too big! Instead, he took his wooden shepherd staff, his sling, and five smooth stones from the brook.',
        'With great faith in Hashem, David stood tall and launched one small stone. The giant tumbled down, and everyone cheered for brave young David!'
      ],
      vocab: {
        shepherd: 'A person who takes care of a flock of sheep.',
        armor: 'Heavy metal clothes worn to protect soldiers.',
        brook: 'A small, clear stream of water.',
        faith: 'Strong trust and belief in Hashem.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How many smooth stones did David pick from the brook?',
          choices: ['One', 'Three', 'Five', 'Ten'],
          correct: 2,
          hint: 'Look closely at paragraph 3.'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'What is a "shepherd"?',
          choices: ['A tall giant', 'Someone who cares for sheep', 'A metal helmet', 'A river stone'],
          correct: 1,
          hint: 'Read the very first sentence!'
        },
        {
          id: 'q3',
          skill: 'inference',
          prompt: 'Why did David say he didn’t need heavy armor?',
          choices: ['It was too big, and he trusted Hashem to help him', 'He forgot how to wear boots', 'It was too shiny', 'He wanted to swim'],
          correct: 0,
          hint: 'Check paragraph 2 and paragraph 3.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? David told the soldiers that they had no hope.',
          evidenceParagraph: 1,
          evidenceMatch: 'Hashem is always with us',
          hint: 'Look in paragraph 2!'
        }
      ],
      scramble: [
        'A giant named Goliath scared the army.',
        'Young David trusted Hashem and stepped forward.',
        'He picked five smooth stones from the brook.',
        'David stood brave and everyone cheered!'
      ]
    },

    // ========================================================
    // GRADE 2 — HEBREW (2)
    // ========================================================
    {
      id: 'he-g2-rivkah',
      grade: 2,
      lang: 'he',
      title: 'רִבְקָה לְיַד הַבְּאֵר',
      titlePlain: 'רבקה ליד הבאר',
      subtitle: 'חֶסֶד גָּדוֹל מֵהַחוּמָּשׁ',
      subtitlePlain: 'חסד גדול מהחומש',
      icon: '🏺',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #fecdd3 100%)',
      tags: ['Chumash', 'Jewish', 'Animals'],
      level: 'כְּתָה ב׳ • ~58 מִלִּים',
      paragraphs: [
        'אֱלִיעֶזֶר הָלַךְ לִמְצֹא כַּלָּה טוֹבָה לְיִצְחָק. הוּא עָצַר לְיַד הַבְּאֵר וְהִתְפַּלֵּל לַשֵּׁם.',
        '"הַנַּעֲרָה שֶׁתִּתֵּן מַיִם גַּם לִי וְגַם לַגְּמַלִּים שֶׁלִּי — הִיא הַכַּלָּה הַמַּתְאִימָה!"',
        'מִיָּד הִגִּיעָה רִבְקָה עִם כַּד עַל הַכָּתֵף. הִיא חִיְּכָה וְהִשְׁקְתָה אֶת אֱלִיעֶזֶר.',
        'אַחַר כָּךְ רָצָה רִבְקָה שׁוּב וָשׁוּב עַד שֶׁכָּל עֲשֶׂרֶת הַגְּמַלִּים שָׁתוּ לְשָׂבְעָה! אֱלִיעֶזֶר שָׂמַח וְהוֹדָה לַשֵּׁם.'
      ],
      paragraphsPlain: [
        'אליעזר הלך למצוא כלה טובה ליצחק. הוא עצר ליד הבאר והתפלל לשם.',
        '"הנערה שתיתן מים גם לי וגם לגמלים שלי — היא הכלה המתאימה!"',
        'מיד הגיעה רבקה עם כד על הכתף. היא חייכה והשקתה את אליעזר.',
        'אחר כך רצה רבקה שוב ושוב עד שכל עשרת הגמלים שתו לשובע! אליעזר שמח והודה לשם.'
      ],
      vocab: {
        'הַבְּאֵר': 'The well',
        'הבאר': 'The well',
        'כַּד': 'A water pitcher / jar',
        'כד': 'A water pitcher / jar',
        'גְּמַלִּים': 'Camels',
        'גמלים': 'Camels',
        'הִתְפַּלֵּל': 'Prayed',
        'התפלל': 'Prayed'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה הָיָה לְרִבְקָה עַל הַכָּתֵף?',
          promptPlain: 'מה היה לרבקה על הכתף?',
          choices: ['תִּיק', 'כַּד', 'סֵפֶר'],
          choicesPlain: ['תיק', 'כד', 'ספר'],
          correct: 1,
          hint: 'הַבִּיטִי בַּפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'כַּמָּה גְּמַלִּים שָׁתוּ מַיִם?',
          promptPlain: 'כמה גמלים שתו מים?',
          choices: ['שְׁנַיִם', 'חֲמִשָּׁה', 'עֲשָׂרָה'],
          choicesPlain: ['שניים', 'חמישה', 'עשרה'],
          correct: 2,
          hint: 'חַפְּשִׂי בַּפִּסְקָה הָאַחֲרוֹנָה!'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? אֱלִיעֶזֶר הָיָה עָצוּב בַּסּוֹף וְשָׁכַח לְהוֹדוֹת.',
          promptPlain: 'נכון או לא נכון? אליעזר היה עצוב בסוף ושכח להודות.',
          promptEn: 'True or False? Eliezer was sad at the end and forgot to say thank you.',
          evidenceEn: '“Eliezer was happy and thanked Hashem.”',
          evidenceParagraph: 3,
          evidenceMatch: 'וְהוֹדָה',
          evidenceMatchPlain: 'והודה',
          hint: 'קִרְאִי אֶת הַפִּסְקָה הָאַחֲרוֹנָה!'
        }
      ],
      scramble: [
        'אֱלִיעֶזֶר עָצַר לְיַד הַבְּאֵר וְהִתְפַּלֵּל.',
        'רִבְקָה הִגִּיעָה עִם כַּד וְנָתְנָה לוֹ מַיִם.',
        'הִיא רָצָה וְהִשְׁקְתָה גַּם אֶת הַגְּמַלִּים.',
        'אֱלִיעֶזֶר שָׂמַח וְהוֹדָה לַשֵּׁם.'
      ],
      scramblePlain: [
        'אליעזר עצר ליד הבאר והתפלל.',
        'רבקה הגיעה עם כד ונתנה לו מים.',
        'היא רצה והשקתה גם את הגמלים.',
        'אליעזר שמח והודה לשם.'
      ]
    },
    {
      id: 'he-g2-david',
      grade: 2,
      lang: 'he',
      title: 'דָּוִד הַקָּטָן וְגָלְיָת',
      titlePlain: 'דוד הקטן וגלית',
      subtitle: 'אֹמֶץ וֶאֱמוּנָה מֵהַנָּבִיא (שְׁמוּאֵל א׳)',
      subtitlePlain: 'אומץ ואמונה מהנביא (שמואל א׳)',
      icon: '🛡️',
      coverBg: 'linear-gradient(135deg, #a7f3d0 0%, #c7d2fe 100%)',
      tags: ['Navi', 'Jewish', 'Adventure'],
      level: 'כְּתָה ב׳ • ~58 מִלִּים',
      paragraphs: [
        'דָּוִד הָיָה רוֹעֵה צֹאן צָעִיר וְאַמִּיץ. יוֹם אֶחָד הִפְחִיד עֲנָק בְּשֵׁם גָּלְיָת אֶת כָּל הַחַיָּלִים.',
        'דָּוִד לֹא פָּחַד! הוּא אָמַר: "הַשֵּׁם שׁוֹמֵר עָלֵינוּ תָּמִיד!"',
        'דָּוִד לָקַח חָמֵשׁ אֲבָנִים חֲלָקוֹת מֵהַנַּחַל וְאֶת הַמַּקֵּל שֶׁלּוֹ.',
        'בֶּאֱמוּנָה גְּדוֹלָה זָרַק דָּוִד אֶבֶן אַחַת קְטַנָּה. הָעֲנָק נָפַל, וְכֻלָּם הֵרִיעוּ לְדָוִד הָאַמִּיץ!'
      ],
      paragraphsPlain: [
        'דוד היה רועה צאן צעיר ואמיץ. יום אחד הפחיד ענק בשם גלית את כל החיילים.',
        'דוד לא פחד! הוא אמר: "השם שומר עלינו תמיד!"',
        'דוד לקח חמש אבנים חלקות מהנחל ואת המקל שלו.',
        'באמונה גדולה זרק דוד אבן אחת קטנה. הענק נפל, וכולם הריעו לדוד האמיץ!'
      ],
      vocab: {
        'רוֹעֵה': 'Shepherd',
        'רועה': 'Shepherd',
        'עֲנָק': 'Giant',
        'ענק': 'Giant',
        'חֲלָקוֹת': 'Smooth',
        'חלקות': 'Smooth',
        'הֵרִיעוּ': 'Cheered',
        'הריעו': 'Cheered'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'כַּמָּה אֲבָנִים לָקַח דָּוִד מֵהַנַּחַל?',
          promptPlain: 'כמה אבנים לקח דוד מהנחל?',
          choices: ['שְׁתַּיִם', 'חָמֵשׁ', 'שֶׁבַע'],
          choicesPlain: ['שתיים', 'חמש', 'שבע'],
          correct: 1,
          hint: 'קִרְאִי אֶת הַפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq2',
          skill: 'vocab',
          prompt: 'מָה זֶה "עֲנָק"?',
          promptPlain: 'מה זה "ענק"?',
          choices: ['יֶלֶד קָטָן', 'אִישׁ גָּדוֹל וְגָבוֹהַּ מְאוֹד (giant)', 'עֵץ'],
          choicesPlain: ['ילד קטן', 'איש גדול וגבוה מאוד (giant)', 'עץ'],
          correct: 1,
          hint: 'גָּלְיָת הָיָה עֲנָק שֶׁהִפְחִיד אֶת הַחַיָּלִים.'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? דָּוִד פָּחַד מְאוֹד וּבָרַח מֵהָעֲנָק.',
          promptPlain: 'נכון או לא נכון? דוד פחד מאוד וברח מהענק.',
          promptEn: 'True or False? David was very scared and ran away from the giant.',
          evidenceEn: '“David was not afraid! He said: ‘Hashem always watches over us!’”',
          evidenceParagraph: 1,
          evidenceMatch: 'שׁוֹמֵר עָלֵינוּ',
          evidenceMatchPlain: 'שומר עלינו',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁנִיָּה!'
        }
      ],
      scramble: [
        'גָּלְיָת הָעֲנָק הִפְחִיד אֶת הַחַיָּלִים.',
        'דָּוִד הֶאֱמִין בַּשֵּׁם וְלֹא פָּחַד.',
        'דָּוִד לָקַח חָמֵשׁ אֲבָנִים חֲלָקוֹת.',
        'כֻּלָּם הֵרִיעוּ לְדָוִד הָאַמִּיץ!'
      ],
      scramblePlain: [
        'גלית הענק הפחיד את החיילים.',
        'דוד האמין בשם ולא פחד.',
        'דוד לקח חמש אבנים חלקות.',
        'כולם הריעו לדוד האמיץ!'
      ]
    },

    // ========================================================
    // GRADE 3 — ENGLISH (2 NEW CHUMASH / NAVI)
    // ========================================================
    {
      id: 'en-g3-yonah',
      grade: 3,
      lang: 'en',
      title: 'Yonah and the Giant Fish',
      subtitle: 'A stormy voyage from the Book of Yonah (Navi).',
      icon: '🐋',
      coverBg: 'linear-gradient(135deg, #7dd3fc 0%, #818cf8 100%)',
      tags: ['Navi', 'Jewish', 'Animals', 'Adventure'],
      level: 'Grade 3 • ~150 words',
      paragraphs: [
        'Hashem asked the prophet Yonah to travel to the great city of Nineveh and remind the people to do teshuvah—to make better choices and be kind.',
        'At first, Yonah felt nervous and tried to run away by sailing across the sea on a big wooden ship. Soon, wild winds howled and giant waves splashed over the deck!',
        'Yonah realized he could not hide from Hashem. To calm the storm and keep the sailors safe, he was lowered into the tossing sea. Immediately, the waves grew quiet, and Hashem sent a giant fish to swallow Yonah safely!',
        'Inside the fish for three days and three nights, Yonah prayed with all his heart. The giant fish swam to shore and gently let Yonah out. Yonah walked straight to Nineveh, and the whole city listened and changed their ways!'
      ],
      vocab: {
        prophet: 'A special messenger chosen by Hashem to share important messages.',
        teshuvah: 'Saying sorry, fixing mistakes, and choosing to do good.',
        howled: 'Made a loud, whistling sound like strong storm wind.',
        immediately: 'Right away, without waiting.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How long was Yonah inside the giant fish?',
          choices: ['One hour', 'Two days', 'Three days and three nights', 'Seven weeks'],
          correct: 2,
          hint: 'Look at paragraph 4!'
        },
        {
          id: 'q2',
          skill: 'inference',
          prompt: 'What lesson did Yonah learn on his adventure?',
          choices: [
            'Wooden ships are stronger than fish',
            'You cannot hide from Hashem, and teshuvah gives a second chance',
            'Storms only happen at night',
            'Nineveh is too far to walk'
          ],
          correct: 1,
          hint: 'Think about why Yonah prayed inside the fish and then went to Nineveh.'
        },
        {
          id: 'q3',
          skill: 'vocab',
          prompt: 'What does "teshuvah" mean in the story?',
          choices: ['Swimming fast', 'Sailing away', 'Fixing mistakes and making better choices', 'Building a boat'],
          correct: 2,
          hint: 'Read paragraph 1 closely.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Yonah fell asleep and never prayed inside the fish.',
          evidenceParagraph: 3,
          evidenceMatch: 'prayed with all his heart',
          hint: 'Look at the final paragraph.'
        }
      ],
      scramble: [
        'Hashem asked Yonah to go teach the city of Nineveh.',
        'Yonah sailed on a ship and a giant storm rolled in.',
        'A giant fish swallowed Yonah safely for three days.',
        'Yonah prayed, reached the shore, and helped Nineveh do teshuvah.'
      ]
    },
    {
      id: 'en-g3-yosef-coat',
      grade: 3,
      lang: 'en',
      title: 'Yosef’s Colorful Coat & Forgiveness',
      subtitle: 'Dreams, kindness, and family from Chumash.',
      icon: '🧥',
      coverBg: 'linear-gradient(135deg, #fca5a5 0%, #c4b5fd 100%)',
      tags: ['Chumash', 'Jewish', 'Adventure'],
      level: 'Grade 3 • ~152 words',
      paragraphs: [
        'Yaakov loved all twelve of his sons, and he gave Yosef a special striped coat bursting with bright colors. Yosef also dreamed unusual dreams about wheat bundles and shining stars bowing to him.',
        'His older brothers grew jealous and sent Yosef far away to Egypt. Even though life in Egypt was hard at first, Yosef never stopped trusting Hashem and working honestly.',
        'Years later, Yosef became a wise leader who stored huge baskets of grain before a seven-year famine struck the land. When his hungry brothers traveled to Egypt looking for food, they did not recognize him!',
        'Yosef could have been angry, yet he forgave his brothers with tears of joy. He shared plenty of food and welcomed his entire family together again.'
      ],
      vocab: {
        jealous: 'Feeling upset because someone else has something special.',
        honestly: 'In a truthful, fair, and trustworthy way.',
        famine: 'A long time when crops don’t grow and food is scarce.',
        forgave: 'Stopped feeling angry at someone who made a mistake.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How did Yosef help Egypt before the famine struck?',
          choices: ['He painted colorful coats', 'He stored huge amounts of grain', 'He sailed across the sea', 'He moved to the mountains'],
          correct: 1,
          hint: 'Look at paragraph 3!'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'What is a "famine"?',
          choices: ['A sunny festival', 'A long time with very little food', 'A golden crown', 'A striped robe'],
          correct: 1,
          hint: 'Think about why the brothers traveled to Egypt.'
        },
        {
          id: 'q3',
          skill: 'inference',
          prompt: 'Why is Yosef’s choice at the end so inspiring?',
          choices: [
            'He chose forgiveness and love instead of staying angry',
            'He bought a faster chariot',
            'He made a bigger dream',
            'He kept all the grain for himself'
          ],
          correct: 0,
          hint: 'Check how Yosef treated his brothers in the last paragraph.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Yaakov gave Yosef a plain gray jacket.',
          evidenceParagraph: 0,
          evidenceMatch: 'special striped coat',
          hint: 'Read paragraph 1!'
        }
      ],
      scramble: [
        'Yaakov gave Yosef a special colorful coat.',
        'His jealous brothers sent him far away to Egypt.',
        'Yosef became a wise leader and saved grain.',
        'Yosef forgave his brothers and reunited his family.'
      ]
    },

    // ========================================================
    // GRADE 3 — HEBREW (2 NEW CHUMASH / NAVI)
    // ========================================================
    {
      id: 'he-g3-yonah',
      grade: 3,
      lang: 'he',
      title: 'יוֹנָה וְהַדָּג הַגָּדוֹל',
      titlePlain: 'יונה והדג הגדול',
      subtitle: 'סְעָרָה בַּיָּם וּתְשׁוּבָה מֵהַנָּבִיא',
      subtitlePlain: 'סערה בים ותשובה מהנביא',
      icon: '🐳',
      coverBg: 'linear-gradient(135deg, #7dd3fc 0%, #c4b5fd 100%)',
      tags: ['Navi', 'Jewish', 'Animals', 'Adventure'],
      level: 'כְּתָה ג׳ • ~80 מִלִּים',
      paragraphs: [
        'הַשֵּׁם בִּקֵּשׁ מִיּוֹנָה הַנָּבִיא לָלֶכֶת לְנִינְוֵה וְלִקְרֹא לָאֲנָשִׁים לַעֲשׂוֹת תְּשׁוּבָה.',
        'יוֹנָה פָּחַד וְעָלָה עַל אֳנִיָּה שֶׁהִפְלִיגָה בַּיָּם. פִּתְאוֹם הֵחֵלָּה סְעָרָה גְּדוֹלָה וְגַלִּים עֲצוּמִים!',
        'כְּשֶׁיּוֹנָה הוּרַד לַמַּיִם, שָׁלַח הַשֵּׁם דָּג גָּדוֹל שֶׁבָּלַע אוֹתוֹ בִּבְטָחָה. שְׁלוֹשָׁה יָמִים הִתְפַּלֵּל יוֹנָה בְּלֵב שָׁלֵם.',
        'הַדָּג הוֹצִיא אֶת יוֹנָה אֶל הַחוֹף. יוֹנָה הָלַךְ מִיָּד לְנִינְוֵה, וְכָל הָעִיר הִקְשִׁיבָה וְעָשְׂתָה תְּשׁוּבָה!'
      ],
      paragraphsPlain: [
        'השם ביקש מיונה הנביא ללכת לנינוה ולקרוא לאנשים לעשות תשובה.',
        'יונה פחד ועלה על אונייה שהפליגה בים. פתאום החלה סערה גדולה וגלים עצומים!',
        'כשיונה הורד למים, שלח השם דג גדול שבלע אותו בבטחה. שלושה ימים התפלל יונה בלב שלם.',
        'הדג הוציא את יונה אל החוף. יונה הלך מיד לנינוה, וכל העיר הקשיבה ועשתה תשובה!'
      ],
      vocab: {
        'אֳנִיָּה': 'Ship',
        'אונייה': 'Ship',
        'סְעָרָה': 'Storm',
        'סערה': 'Storm',
        'בָּלַע': 'Swallowed',
        'בלע': 'Swallowed',
        'הַחוֹף': 'The shore / beach',
        'החוף': 'The shore / beach'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'כַּמָּה יָמִים הָיָה יוֹנָה בְּתוֹךְ הַדָּג?',
          promptPlain: 'כמה ימים היה יונה בתוך הדג?',
          choices: ['יוֹם אֶחָד', 'שְׁלוֹשָׁה יָמִים', 'שָׁבוּעַ'],
          choicesPlain: ['יום אחד', 'שלושה ימים', 'שבוע'],
          correct: 1,
          hint: 'הַבִּיטִי בַּפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq2',
          skill: 'vocab',
          prompt: 'מָה זֶה "סְעָרָה"?',
          promptPlain: 'מה זה "סערה"?',
          choices: ['רוּחַ וְגַלִּים חֲזָקִים (storm)', 'שֶׁמֶשׁ חַמָּה', 'עִיר גְּדוֹלָה'],
          choicesPlain: ['רוח וגלים חזקים (storm)', 'שמש חמה', 'עיר גדולה'],
          correct: 0,
          hint: 'זֶה קָרָה לָאֳנִיָּה בַּיָּם.'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? יוֹנָה נִשְׁאַר בְּתוֹךְ הַיָּם וְלֹא הִגִּיעַ לְנִינְוֵה.',
          promptPlain: 'נכון או לא נכון? יונה נשאר בתוך הים ולא הגיע לנינוה.',
          promptEn: 'True or False? Yonah stayed in the sea and never reached Nineveh.',
          evidenceEn: '“The fish let Yonah out onto the shore. Yonah went straight to Nineveh…”',
          evidenceParagraph: 3,
          evidenceMatch: 'הַחוֹף',
          evidenceMatchPlain: 'החוף',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הָאַחֲרוֹנָה!'
        }
      ],
      scramble: [
        'הַשֵּׁם בִּקֵּשׁ מִיּוֹנָה לָלֶכֶת לְנִינְוֵה.',
        'יוֹנָה הִפְלִיג בָּאֳנִיָּה וְהֵחֵלָּה סְעָרָה.',
        'דָּג גָּדוֹל בָּלַע אֶת יוֹנָה שְׁלוֹשָׁה יָמִים.',
        'יוֹנָה הִגִּיעַ לְנִינְוֵה וְהָעִיר עָשְׂתָה תְּשׁוּבָה.'
      ],
      scramblePlain: [
        'השם ביקש מיונה ללכת לנינוה.',
        'יונה הפליג באונייה והחלה סערה.',
        'דג גדול בלע את יונה שלושה ימים.',
        'יונה הגיע לנינוה והעיר עשתה תשובה.'
      ]
    },
    {
      id: 'he-g3-yosef',
      grade: 3,
      lang: 'he',
      title: 'כְּתֹנֶת הַפַּסִּים שֶׁל יוֹסֵף',
      titlePlain: 'כתונת הפסים של יוסף',
      subtitle: 'חֲלוֹמוֹת וּסְלִיחָה מֵהַחוּמָּשׁ',
      subtitlePlain: 'חלומות וסליחה מהחומש',
      icon: '✨',
      coverBg: 'linear-gradient(135deg, #fbcfe8 0%, #c7d2fe 100%)',
      tags: ['Chumash', 'Jewish', 'Adventure'],
      level: 'כְּתָה ג׳ • ~78 מִלִּים',
      paragraphs: [
        'יַעֲקֹב נָתַן לְיוֹסֵף כְּתֹנֶת פַּסִּים צִבְעוֹנִית וּמְיוּחֶדֶת. לְיוֹסֵף גַּם הָיוּ חֲלוֹמוֹת מְיוּחָדִים עַל כּוֹכָבִים שֶׁמִּשְׁתַּחֲוִים לוֹ.',
        'אֶחָיו שֶׁל יוֹסֵף קִנְּאוּ וְשָׁלְחוּ אוֹתוֹ לְמִצְרַיִם. גַּם שָׁם הִמְשִׁיךְ יוֹסֵף לִבְטֹחַ בַּשֵּׁם וְלַעֲבֹד בְּיֹשֶׁר.',
        'לְאַחַר שָׁנִים הָפַךְ יוֹסֵף לְשַׂר חָכָם וְשָׁמַר הֲמוֹן תְּבוּאָה לִפְנֵי הָרָעָב הַגָּדוֹל.',
        'כְּשֶׁאֶחָיו הִגִּיעוּ לְמִצְרַיִם לִקְנוֹת אֹכֶל, יוֹסֵף סָלַח לָהֶם בְּשִׂמְחָה וְחִבֵּק אֶת כָּל הַמִּשְׁפָּחָה!'
      ],
      paragraphsPlain: [
        'יעקב נתן ליוסף כתונת פסים צבעונית ומיוחדת. ליוסף גם היו חלומות מיוחדים על כוכבים שמשתחווים לו.',
        'אחיו של יוסף קינאו ושלחו אותו למצרים. גם שם המשיך יוסף לבטוח בשם ולעבוד ביושר.',
        'לאחר שנים הפך יוסף לשר חכם ושמר המון תבואה לפני הרעב הגדול.',
        'כשאחיו הגיעו למצרים לקנות אוכל, יוסף סלח להם בשמחה וחיבק את כל המשפחה!'
      ],
      vocab: {
        'כְּתֹנֶת': 'Coat / robe',
        'כתונת': 'Coat / robe',
        'קִנְּאוּ': 'Were jealous',
        'קינאו': 'Were jealous',
        'תְּבוּאָה': 'Grain / wheat',
        'תבואה': 'Grain / wheat',
        'סָלַח': 'Forgave',
        'סלח': 'Forgave'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה שָׁמַר יוֹסֵף בְּמִצְרַיִם לִפְנֵי הָרָעָב?',
          promptPlain: 'מה שמר יוסף במצרים לפני הרעב?',
          choices: ['צַעֲצוּעִים', 'הֲמוֹן תְּבוּאָה', 'פְּרָחִים'],
          choicesPlain: ['צעצועים', 'המון תבואה', 'פרחים'],
          correct: 1,
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq2',
          skill: 'inference',
          prompt: 'אֵיךְ הִתְנַהֵג יוֹסֵף לְאֶחָיו בַּסּוֹף?',
          promptPlain: 'איך התנהג יוסף לאחיו בסוף?',
          choices: ['כָּעַס עֲלֵיהֶם', 'סָלַח לָהֶם וְחִבֵּק אוֹתָם', 'בָּרַח'],
          choicesPlain: ['כעס עליהם', 'סלח להם וחיבק אותם', 'ברח'],
          correct: 1,
          hint: 'קִרְאִי אֶת הַפִּסְקָה הָאַחֲרוֹנָה.'
        },
        {
          id: 'hq3',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? יוֹסֵף קִבֵּל כּוֹבַע שָׁחוֹר וְרָגִיל מֵאָבִיו.',
          promptPlain: 'נכון או לא נכון? יוסף קיבל כובע שחור ורגיל מאביו.',
          promptEn: 'True or False? Yosef received a plain black hat from his father.',
          evidenceEn: '“Yaakov gave Yosef a colorful and special striped coat.”',
          evidenceParagraph: 0,
          evidenceMatch: 'כְּתֹנֶת',
          evidenceMatchPlain: 'כתונת',
          hint: 'הַבִּיטִי בַּפִּסְקָה הָרִאשׁוֹנָה!'
        }
      ],
      scramble: [
        'יַעֲקֹב נָתַן לְיוֹסֵף כְּתֹנֶת פַּסִּים.',
        'הָאַחִים שָׁלְחוּ אֶת יוֹסֵף לְמִצְרַיִם.',
        'יוֹסֵף הָפַךְ לְשַׂר וְשָׁמַר תְּבוּאָה.',
        'יוֹסֵף סָלַח לְאֶחָיו בְּשִׂמְחָה.'
      ],
      scramblePlain: [
        'יעקב נתן ליוסף כתונת פסים.',
        'האחים שלחו את יוסף למצרים.',
        'יוסף הפך לשר ושמר תבואה.',
        'יוסף סלח לאחיו בשמחה.'
      ]
    }
  ];

  window.G3R = window.G3R || {};
  window.G3R.data = window.G3R.data || { STORIES: [] };
  // Ensure existing stories default to grade 3
  window.G3R.data.STORIES.forEach((s) => { if (!s.grade) s.grade = 3; });
  window.G3R.data.STORIES.push(...MORE_STORIES);
})();

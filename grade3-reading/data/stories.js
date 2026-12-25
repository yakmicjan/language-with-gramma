(function () {
  // Original, joyful 3rd-grade stories in English & Hebrew
  // Themes: Jewish, Animals, Funny, Mystery, Adventure
  const STORIES = [
    // ========================================================
    // ENGLISH STORIES (4)
    // ========================================================
    {
      id: 'en-missing-challah',
      lang: 'en',
      title: 'The Mystery of the Missing Challah',
      subtitle: 'A silly Shabbat whodunit!',
      icon: '🐕',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #fca5a5 100%)',
      tags: ['Jewish', 'Mystery', 'Funny', 'Animals'],
      level: 'Grade 3 • ~155 words',
      paragraphs: [
        'Every Friday afternoon, Grandma Ruth baked two golden, braided challahs and set them on the kitchen table to cool. Her house smelled sweet and warm, like honey and fresh bread.',
        'This Friday, when Noa skipped into the kitchen to set the candlesticks, she gasped. One whole challah was gone! Only a tiny trail of crumbs stretched across the wooden floor toward the living room.',
        'Noa decided to become a detective. She followed the crunchy clues past the blue rug, under the coffee table, and right up to the sunny window seat.',
        'There sat Latke, Grandma’s fluffy golden dog, wearing a napkin around his neck like a bib. A shiny crumb rested right on the tip of his black nose!',
        '“Latke!” Noa giggled. “You couldn’t wait for Shabbat?” Latke wagged his tail so hard he bumped the pillow. Luckily, Grandma Ruth laughed and pulled a spare little challah roll from the oven.'
      ],
      vocab: {
        braided: 'Twisted together in three or more strands, like hair or challah dough.',
        gasped: 'Breathed in suddenly because of surprise.',
        detective: 'Someone who looks for clues to solve a mystery.',
        stretched: 'Reached out across a space in a line.',
        spare: 'An extra one kept in case it is needed.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'What clue helped Noa solve the mystery?',
          choices: [
            'A loud bark from the backyard',
            'A tiny trail of crumbs on the wooden floor',
            'An open kitchen window',
            'A note left by Grandma Ruth'
          ],
          correct: 1,
          hint: 'Re-read paragraph 2 to see what was left behind on the floor.'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'In the story, what does the word "spare" mean?',
          choices: [
            'Burnt and crunchy',
            'An extra one saved just in case',
            'Very giant and tall',
            'Hidden under a rug'
          ],
          correct: 1,
          hint: 'Grandma Ruth pulled a spare roll from the oven after the first challah vanished.'
        },
        {
          id: 'q3',
          skill: 'inference',
          prompt: 'Why did Latke wear a napkin around his neck?',
          choices: [
            'He was cold near the window',
            'Noa dressed him up for a party',
            'It was a funny clue that he was ready to eat!',
            'He was hiding from Grandma Ruth'
          ],
          correct: 2,
          hint: 'Think about what people wear when they are about to enjoy a big meal.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Grandma Ruth was very angry that Latke ate the challah.',
          evidenceParagraph: 4,
          evidenceMatch: 'Luckily, Grandma Ruth laughed',
          hint: 'Look in the very last paragraph for how Grandma reacted!'
        }
      ],
      scramble: [
        'Grandma Ruth baked two golden challahs and put them on the table.',
        'Noa saw that one challah was missing and spotted crumbs.',
        'She followed the crumb trail to the sunny window seat.',
        'Noa found Latke with a crumb right on his nose.',
        'Grandma Ruth laughed and shared a spare challah roll.'
      ]
    },
    {
      id: 'en-barnaby-shabbat',
      lang: 'en',
      title: 'Barnaby the Parrot’s Big Surprise',
      subtitle: 'One funny bird and one quiet afternoon.',
      icon: '🦜',
      coverBg: 'linear-gradient(135deg, #a7f3d0 0%, #7dd3fc 100%)',
      tags: ['Funny', 'Animals', 'Jewish'],
      level: 'Grade 3 • ~150 words',
      paragraphs: [
        'Tali’s uncle kept a bright green parrot named Barnaby. Barnaby loved copying funny sounds, like the microwave beep and the squeaky porch door.',
        'One sunny Saturday, Tali’s family walked over for lunch. Everyone sat around the long table singing cheerful songs and sharing stories about their week.',
        'Suddenly, from his tall perch in the corner, Barnaby puffed up his feathers and shouted, “Shabbat Shalom! Pass the soup!” Everyone burst out laughing.',
        'Uncle Avi smiled and tossed Barnaby a crisp cucumber slice. Barnaby chewed happily, tilted his head, and copied the sound of Uncle Avi’s laugh: “Ha-ha-ho!”',
        'After lunch, Tali quietly read her favorite adventure book on the sofa. Barnaby hopped softly to the edge of his perch, tucked his beak under one wing, and whispered, “Shhh… Shabbat Shalom,” before taking a cozy nap.'
      ],
      vocab: {
        squeaky: 'Making a short, high-pitched creaking sound.',
        perch: 'A bar or branch where a bird sits and rests.',
        puffed: 'Made bigger and rounder by fluffing out feathers.',
        tilted: 'Leaned gently to one side.',
        whispered: 'Spoke very softly in a quiet voice.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'What did Barnaby shout from his perch during lunch?',
          choices: [
            '“Happy Birthday! Where is the cake?”',
            '“Shabbat Shalom! Pass the soup!”',
            '“Beep! Dinner is ready!”',
            '“Let’s go to the park!”'
          ],
          correct: 1,
          hint: 'Check paragraph 3 for the words inside quotation marks.'
        },
        {
          id: 'q2',
          skill: 'inference',
          prompt: 'Why did Barnaby whisper at the end of the story?',
          choices: [
            'He lost his voice from eating cucumber',
            'He noticed the room was quiet because Tali was reading',
            'He was scared of the adventure book',
            'He wanted Uncle Avi to sing louder'
          ],
          correct: 1,
          hint: 'Remember, Barnaby loves copying the mood and sounds around him.'
        },
        {
          id: 'q3',
          skill: 'vocab',
          prompt: 'What is a "perch"?',
          choices: [
            'A shiny birdcage lock',
            'A favorite cucumber snack',
            'A bar or branch where a bird rests',
            'A song sung at lunch'
          ],
          correct: 2,
          hint: 'Look at how Barnaby sits on his perch in paragraph 3 and paragraph 5.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Uncle Avi gave Barnaby a sweet cookie to eat.',
          evidenceParagraph: 3,
          evidenceMatch: 'tossed Barnaby a crisp cucumber slice',
          hint: 'Look closely at paragraph 4!'
        }
      ],
      scramble: [
        'Barnaby loved copying funny sounds around the house.',
        'Tali’s family came over for a sunny Saturday lunch.',
        'Barnaby shouted, “Shabbat Shalom! Pass the soup!”',
        'Uncle Avi gave the parrot a crunchy cucumber slice.',
        'Barnaby whispered softly and took a cozy nap.'
      ]
    },
    {
      id: 'en-menorah-map',
      lang: 'en',
      title: 'The Secret Menorah Map',
      subtitle: 'A glowing Chanukah adventure!',
      icon: '🗺️',
      coverBg: 'linear-gradient(135deg, #c4b5fd 0%, #93c5fd 100%)',
      tags: ['Adventure', 'Mystery', 'Jewish'],
      level: 'Grade 3 • ~165 words',
      paragraphs: [
        'While helping Grandpa unpack dusty holiday boxes in the attic, Eli and Miriam discovered a folded yellow paper tucked inside an old dreidel pouch.',
        'It was a hand-drawn map! Three tiny glowing candles were sketched on the back, leading from the wooden stairs to the garden shed.',
        'Grabbing a flashlight, the cousins tiptoed down the steps and crunched across the frosty grass. Beside the red watering can, they spotted a loose paving stone with a star carved on top.',
        'Together they lifted the heavy stone and gasped. Underneath sat a small brass tin wrapped in blue velvet. Inside was Grandma’s sparkling childhood menorah, safely stored with a note: “Share the light with someone you love.”',
        'That evening, they polished the brass until it shone like gold. When they lit the first candle, the cousins beamed—finding a treasure was exciting, but lighting the menorah with Grandpa felt even brighter.'
      ],
      vocab: {
        attic: 'A room or space right under the roof of a house.',
        sketched: 'Drawn quickly with simple pencil or pen lines.',
        frosty: 'Covered with a thin layer of icy morning frost; chilly.',
        brass: 'A shiny yellowish metal often used for candlesticks and horns.',
        beamed: 'Smiled with a huge, happy glow.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'Where did Eli and Miriam find the yellow map?',
          choices: [
            'Under a frosty paving stone',
            'Inside an old dreidel pouch in the attic',
            'On top of the red watering can',
            'Behind a bookshelf'
          ],
          correct: 1,
          hint: 'Check paragraph 1 for where they were unpacking boxes.'
        },
        {
          id: 'q2',
          skill: 'vocab',
          prompt: 'In the last sentence, what does "beamed" mean?',
          choices: [
            'Shivered from the cold',
            'Smiled very happily',
            'Whispered a secret',
            'Dropped the flashlight'
          ],
          correct: 1,
          hint: 'Think about how the cousins felt while lighting the menorah with Grandpa.'
        },
        {
          id: 'q3',
          skill: 'inference',
          prompt: 'What lesson does the story share at the end?',
          choices: [
            'Attics are too dusty for kids',
            'Flashlights are better than candles',
            'Sharing special traditions with family is the best treasure',
            'Maps should always be kept in sheds'
          ],
          correct: 2,
          hint: 'Read the final sentence comparing the treasure to lighting the menorah with Grandpa.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? The note inside the brass tin told them to keep the menorah hidden forever.',
          evidenceParagraph: 3,
          evidenceMatch: 'Share the light with someone you love',
          hint: 'Check paragraph 4 for words inside quotation marks!'
        }
      ],
      scramble: [
        'Eli and Miriam found a folded map inside a dreidel pouch.',
        'They followed the map across the frosty grass to the shed.',
        'The cousins lifted a paving stone carved with a star.',
        'They discovered Grandma’s shiny brass menorah inside a tin.',
        'That evening, they polished it and lit the first candle with Grandpa.'
      ]
    },
    {
      id: 'en-hedgehog-garden',
      lang: 'en',
      title: 'The Rooftop Hedgehog Rescue',
      subtitle: 'Kindness high above the city!',
      icon: '🦔',
      coverBg: 'linear-gradient(135deg, #bbf7d0 0%, #fef08a 100%)',
      tags: ['Animals', 'Adventure'],
      level: 'Grade 3 • ~155 words',
      paragraphs: [
        'High on the roof of their apartment building, Maya and her neighbors planted pots of mint, tomatoes, and bright purple lavender. It was Maya’s favorite quiet escape after school.',
        'One breezy Thursday, Maya heard tiny rustling noises behind the strawberry planter. She peeked carefully and froze—a round baby hedgehog had wandered out of the brush pile and looked lost!',
        'Maya remembered her teacher’s rule: never grab a wild animal with bare hands. She gently rolled a folded towel nearby, filled a shallow saucer with cool water, and called her mom for help.',
        'Together they guided the shy hedgehog into a cardboard shoebox lined with soft leaves. They carried him safely to the shady park garden behind their building, where other hedgehogs lived.',
        'Before scuttling into the bushes, the little visitor paused and twitched his tiny nose as if saying thank you.'
      ],
      vocab: {
        rustling: 'Soft crackling sounds, like dry leaves moving.',
        shallow: 'Not very deep.',
        guided: 'Led someone gently in the right direction.',
        scuttling: 'Running quickly with short, busy steps.',
        twitched: 'Made a quick tiny wiggle or movement.'
      },
      quiz: [
        {
          id: 'q1',
          skill: 'detail',
          prompt: 'How did Maya know the baby hedgehog was behind the strawberry planter?',
          choices: [
            'Her mom pointed at it',
            'She heard tiny rustling noises',
            'It drank all her lemonade',
            'It jumped onto her backpack'
          ],
          correct: 1,
          hint: 'Look at paragraph 2 for the sound Maya heard.'
        },
        {
          id: 'q2',
          skill: 'inference',
          prompt: 'Why did Maya use a towel and call her mom instead of grabbing the hedgehog?',
          choices: [
            'She wanted to keep herself and the wild animal safe',
            'She forgot how to hold a box',
            'She was late for dinner',
            'The hedgehog was too heavy to lift'
          ],
          correct: 0,
          hint: 'Remember her teacher’s rule in paragraph 3.'
        },
        {
          id: 'q3',
          skill: 'vocab',
          prompt: 'What does "scuttling" mean in the last sentence?',
          choices: [
            'Sleeping quietly',
            'Running quickly with tiny steps',
            'Digging a deep hole',
            'Climbing a tall tree'
          ],
          correct: 1,
          hint: 'Picture how a small hedgehog moves quickly into the bushes.'
        },
        {
          id: 'q4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'True or False? Maya kept the wild hedgehog inside her bedroom as a pet.',
          evidenceParagraph: 3,
          evidenceMatch: 'carried him safely to the shady park garden',
          hint: 'Look closely at paragraph 4!'
        }
      ],
      scramble: [
        'Maya visited the sunny rooftop garden after school.',
        'She heard rustling behind the strawberry planter and spotted a hedgehog.',
        'Maya set out a shallow saucer of water and called her mom.',
        'They gently carried the hedgehog down in a leafy shoebox.',
        'The hedgehog twitched his nose and hurried into the park bushes.'
      ]
    },

    // ========================================================
    // HEBREW STORIES (4) — Accurate Nikudot + Plain toggle!
    // ========================================================
    {
      id: 'he-dog-challah',
      lang: 'he',
      title: 'הַכֶּלֶב שֶׁאָהַב חַלָּה',
      titlePlain: 'הכלב שאהב חלה',
      subtitle: 'תַּעֲלוּמַת שַׁבָּת מַצְחִיקָה!',
      subtitlePlain: 'תעלומת שבת מצחיקה!',
      icon: '🐶',
      coverBg: 'linear-gradient(135deg, #fde68a 0%, #99f6e4 100%)',
      tags: ['Jewish', 'Funny', 'Animals', 'Mystery'],
      level: 'כְּתָה ג׳ • ~90 מִלִּים',
      paragraphs: [
        'בְּכָל יוֹם שִׁשִּׁי אָפְתָה סָבְתָא רוּת שְׁתֵּי חַלּוֹת זְהוּבוֹת וְרַכּוֹת. הָרֵיחַ הַמָּתוֹק מִלֵּא אֶת כָּל הַבַּיִת.',
        'הַשָּׁבוּעַ נִכְנְסָה נוֹעָה לַמִּטְבָּח וְהִפְתִּיעָה אֶת כֻּלָּם: "אֵיפֹה הַחַלָּה הַשְּׁנִיָּה?!" עַל הָרִצְפָּה הָיָה רַק שְׁבִיל קָטָן שֶׁל פֵּרוּרִים.',
        'נוֹעָה עָקְבָה אַחֲרֵי הַפֵּרוּרִים לַסָּלוֹן. מִתַּחַת לַשּׁוּלְחָן יָשַׁב מִילֹו, הַכֶּלֶב הַשּׁוֹבָב, עִם פֵּרוּר זָהָב עַל הָאַף!',
        'נוֹעָה צָחֲקָה: "מִילֹו, אָסוּר לֶאֱכוֹל לִפְנֵי קִדּוּשׁ!" סָבְתָא חִיְּכָה וְהוֹצִיאָה מֵהַתַּנּוּר לַחְמָנִיַּת חַלָּה קְטַנָּה וַחֲמִימָה לְכֻלָּם.'
      ],
      paragraphsPlain: [
        'בכל יום שישי אפתה סבתא רות שתי חלות זהובות ורכות. הריח המתוק מילא את כל הבית.',
        'השבוע נכנסה נועה למטבח והפתיעה את כולם: "איפה החלה השנייה?!" על הרצפה היה רק שביל קטן של פירורים.',
        'נועה עקבה אחרי הפירורים לסלון. מתחת לשולחן ישב מילו, הכלב השובב, עם פירור זהב על האף!',
        'נועה צחקה: "מילו, אסור לאכול לפני קידוש!" סבתא חייכה והוציאה מהתנור לחמניית חלה קטנה וחמימה לכולם.'
      ],
      vocab: {
        'אָפְתָה': 'Baked (in the oven)',
        'אפתה': 'Baked (in the oven)',
        'חַלּוֹת': 'Challah loaves (for Shabbat)',
        'חלות': 'Challah loaves (for Shabbat)',
        'זְהוּבוֹת': 'Golden',
        'זהובות': 'Golden',
        'פֵּרוּרִים': 'Crumbs',
        'פירורים': 'Crumbs',
        'שְׁבִיל': 'A trail / path',
        'שביל': 'A trail / path',
        'שׁוֹבָב': 'Mischievous / playful',
        'שובב': 'Mischievous / playful',
        'מֵהַתַּנּוּר': 'From the oven',
        'מהתנור': 'From the oven'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה מָצְאָה נוֹעָה עַל הָרִצְפָּה?',
          promptPlain: 'מה מצאה נועה על הרצפה?',
          choices: ['מַפְתֵּחַ גָּדוֹל', 'שְׁבִיל שֶׁל פֵּרוּרִים', 'כַּדּוּר אָדוֹם', 'סֵפֶר חָדָשׁ'],
          choicesPlain: ['מפתח גדול', 'שביל של פירורים', 'כדור אדום', 'ספר חדש'],
          correct: 1,
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁנִיָּה מָה הָיָה עַל הָרִצְפָּה.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'אֵיפֹה הִסְתַּתֵּר מִילֹו הַכֶּלֶב?',
          promptPlain: 'איפה הסתתר מילו הכלב?',
          choices: ['בַּחָצֵר', 'עַל הַמִּטָּה', 'מִתַּחַת לַשּׁוּלְחָן בַּסָּלוֹן', 'בַּאֲרוֹן'],
          choicesPlain: ['בחצר', 'על המיטה', 'מתחת לשולחן בסלון', 'בארון'],
          correct: 2,
          hint: 'קִרְאִי אֶת הַפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq3',
          skill: 'vocab',
          prompt: 'מָה פֵּרוּשׁ הַמִּלָּה "שׁוֹבָב"?',
          promptPlain: 'מה פירוש המילה "שובב"?',
          choices: ['עָצוּב', 'מְפַחֵד', 'מַצְחִיק וְקוּנְדֵּס (playful / mischievous)', 'יָשֵׁן'],
          choicesPlain: ['עצוב', 'מפחד', 'שובבי / מצחיק (playful / mischievous)', 'ישן'],
          correct: 2,
          hint: 'מִילֹו חָטַף חַלָּה לִפְנֵי שַׁבָּת!'
        },
        {
          id: 'hq4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? סָבְתָא כָּעֲסָה מְאוֹד וְלֹא נָתְנָה חַלָּה לְאַף אֶחָד.',
          promptPlain: 'נכון או לא נכון? סבתא כעסה מאוד ולא נתנה חלה לאף אחד.',
          promptEn: 'True or False? Grandma was very angry and did not give challah to anyone.',
          evidenceEn: '“Grandma smiled and pulled a small, warm challah roll out of the oven for everyone.”',
          evidenceParagraph: 3,
          evidenceMatch: 'סָבְתָא',
          evidenceMatchPlain: 'סבתא',
          hint: 'הַבִּיטִי בַּפִּסְקָה הָאַחֲרוֹנָה!'
        }
      ],
      scramble: [
        'סָבְתָא רוּת אָפְתָה שְׁתֵּי חַלּוֹת זְהוּבוֹת.',
        'נוֹעָה רָאֲתָה שֶׁחַלָּה אַחַת נֶעֶלְמָה.',
        'הִיא עָקְבָה אַחֲרֵי שְׁבִיל הַפֵּרוּרִים לַסָּלוֹן.',
        'סָבְתָא חִיְּכָה וְהוֹצִיאָה לַחְמָנִיַּת חַלָּה חֲמִימָה.'
      ],
      scramblePlain: [
        'סבתא רות אפתה שתי חלות זהובות.',
        'נועה ראתה שחלה אחת נעלמה.',
        'היא עקבה אחרי שביל הפירורים לסלון.',
        'סבתא חייכה והוציאה לחמניית חלה חמימה.'
      ]
    },
    {
      id: 'he-afikoman-quest',
      lang: 'he',
      title: 'מַסָּע לְחִפּוּשׂ הָאֲפִיקוֹמָן',
      titlePlain: 'מסע לחיפוש האפיקומן',
      subtitle: 'הַרְפַּתְקַת פֶּסַח עִם רְמָזִים!',
      subtitlePlain: 'הרפתקת פסח עם רמזים!',
      icon: '🕵️‍♀️',
      coverBg: 'linear-gradient(135deg, #c4b5fd 0%, #fbcfe8 100%)',
      tags: ['Jewish', 'Adventure', 'Mystery'],
      level: 'כְּתָה ג׳ • ~90 מִלִּים',
      paragraphs: [
        'בְּלֵיל הַסֵּדֶר הֶחְבִּיא סָבָא יוֹסֵף אֶת הָאֲפִיקוֹמָן. "הַשָּׁנָה הִשְׁאַרְתִּי רְמָזִים!" הוּא קָרַץ בְּחִיּוּךְ.',
        'הַיְּלָדִים מָצְאוּ פֶּתֶק רִאשׁוֹן לְיַד מַדַּף הַסְּפָרִים: "חַפְּשׂוּ בַּמָּקוֹם שֶׁבּוֹ יְשֵׁנִים הַסְּוֶדֶרִים."',
        'הֵם רָצוּ לָאָרוֹן וּמָצְאוּ מַעֲטָפָה כְּחוּלָה! בְּתוֹכָהּ הָיָה צִיּוּר שֶׁל עָצִיץ יָרוֹק עַל הַמִּרְפֶּסֶת.',
        'לְיַד הָעָצִיץ חִכָּה הָאֲפִיקוֹמָן עָטוּף בְּמַפִּית לְבָנָה. סָבָא מָחָא כַּפַּיִם וְכֻלָּם שָׂמְחוּ מְאוֹד!'
      ],
      paragraphsPlain: [
        'בליל הסדר החביא סבא יוסף את האפיקומן. "השנה השארתי רמזים!" הוא קרץ בחיוך.',
        'הילדים מצאו פתק ראשון ליד מדף הספרים: "חפשו במקום שבו ישנים הסוודרים."',
        'הם רצו לארון ומצאו מעטפה כחולה! בתוכה היה ציור של עציץ ירוק על המרפסת.',
        'ליד העציץ חיכה האפיקומן עטוף במפית לבנה. סבא מחא כפיים וכולם שמחו מאוד!'
      ],
      vocab: {
        'הֶחְבִּיא': 'Hid',
        'החביא': 'Hid',
        'רְמָזִים': 'Clues / hints',
        'רמזים': 'Clues / hints',
        'פֶּתֶק': 'A little note',
        'פתק': 'A little note',
        'מַעֲטָפָה': 'An envelope',
        'מעטפה': 'An envelope',
        'עָצִיץ': 'A flowerpot',
        'עציץ': 'A flowerpot',
        'מִרְפֶּסֶת': 'A balcony / porch',
        'מרפסת': 'A balcony / porch',
        'עָטוּף': 'Wrapped',
        'עטוף': 'Wrapped'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'אֵיפֹה מָצְאוּ הַיְּלָדִים אֶת הַפֶּתֶק הָרִאשׁוֹן?',
          promptPlain: 'איפה מצאו הילדים את הפתק הראשון?',
          choices: ['לְיַד הָעָצִיץ', 'לְיַד מַדַּף הַסְּפָרִים', 'בַּמִּטְבָּח', 'בַּמְּכוֹנִית'],
          choicesPlain: ['ליד העציץ', 'ליד מדף הספרים', 'במטבח', 'במכונית'],
          correct: 1,
          hint: 'הַבִּיטִי בַּפִּסְקָה הַשְּׁנִיָּה.'
        },
        {
          id: 'hq2',
          skill: 'inference',
          prompt: 'לָמָּה הָרֶמֶז הָרִאשׁוֹן שָׁלַח אוֹתָם לָאָרוֹן?',
          promptPlain: 'למה הרמז הראשון שלח אותם לארון?',
          choices: ['כִּי שָׁם שָׁמְרוּ אֶת הַסְּוֶדֶרִים', 'כִּי שָׁם הָיָה קָר', 'כִּי הָיוּ צָמְאִים', 'כִּי רָצוּ לִישֹׁן'],
          choicesPlain: ['כי שם שמרו את הסוודרים', 'כי שם היה קר', 'כי היו צמאים', 'כי רצו לישון'],
          correct: 0,
          hint: 'מָה כָּתוּב בַּפֶּתֶק עַל הַסְּוֶדֶרִים?'
        },
        {
          id: 'hq3',
          skill: 'vocab',
          prompt: 'מָה זֶה "מַעֲטָפָה"?',
          promptPlain: 'מה זה "מעטפה"?',
          choices: ['קֻפְסַת עֵץ', 'שַׂקִּית נְיָר לְמִכְתָּב (envelope)', 'כּוֹס זְכוּכִית', 'מַפִּית'],
          choicesPlain: ['קופסת עץ', 'מעטפת נייר למכתב (envelope)', 'כוס זכוכית', 'מפית'],
          correct: 1,
          hint: 'בְּתוֹךְ הַמַּעֲטָפָה הָיָה צִיּוּר.'
        },
        {
          id: 'hq4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? הָאֲפִיקוֹמָן הָיָה בְּתוֹךְ שַׂקִּית פְּלַסְטִיק שְׁחוֹרָה.',
          promptPlain: 'נכון או לא נכון? האפיקומן היה בתוך שקית פלסטיק שחורה.',
          promptEn: 'True or False? The afikoman was inside a black plastic bag.',
          evidenceEn: '“Next to the flowerpot, the afikoman was waiting, wrapped in a white napkin.”',
          evidenceParagraph: 3,
          evidenceMatch: 'עָטוּף בְּמַפִּית',
          evidenceMatchPlain: 'עטוף במפית',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הָאַחֲרוֹנָה!'
        }
      ],
      scramble: [
        'סָבָא יוֹסֵף הֶחְבִּיא אֶת הָאֲפִיקוֹמָן וְהִשְׁאִיר רְמָזִים.',
        'הַיְּלָדִים מָצְאוּ פֶּתֶק לְיַד מַדַּף הַסְּפָרִים.',
        'בָּאָרוֹן הֵם מָצְאוּ מַעֲטָפָה כְּחוּלָה עִם צִיּוּר.',
        'הֵם מָצְאוּ אֶת הָאֲפִיקוֹמָן לְיַד הָעָצִיץ בַּמִּרְפֶּסֶת.'
      ],
      scramblePlain: [
        'סבא יוסף החביא את האפיקומן והשאיר רמזים.',
        'הילדים מצאו פתק ליד מדף הספרים.',
        'בארון הם מצאו מעטפה כחולה עם ציור.',
        'הם מצאו את האפיקומן ליד העציץ במרפסת.'
      ]
    },
    {
      id: 'he-blue-paws',
      lang: 'he',
      title: 'תַּעֲלוּמַת הַכַּפּוֹת הַכְּחֻלּוֹת',
      titlePlain: 'תעלומת הכפות הכחולות',
      subtitle: 'מִי צִיֵּר עַל הַמִּרְפֶּסֶת?',
      subtitlePlain: 'מי צייר על המרפסת?',
      icon: '🐾',
      coverBg: 'linear-gradient(135deg, #bae6fd 0%, #fef08a 100%)',
      tags: ['Mystery', 'Animals', 'Funny'],
      level: 'כְּתָה ג׳ • ~85 מִלִּים',
      paragraphs: [
        'תָּמָר הוֹצִיאָה אֶת צִבְעֵי הַגּוּאַשׁ לַמִּרְפֶּסֶת כְּדֵי לְצַיֵּר יָם כָּחוֹל וְשָׁמַיִם. לְרֶגַע הִיא נִכְנְסָה לִשְׁתּוֹת מַיִם.',
        'כְּשֶׁחָזְרָה, הִיא הִבִּיטָה בְּהַפְתָּעָה: עַל הָרִצְפָּה הוֹפִיעוּ עִקְּבוֹת שֶׁל כַּפּוֹת רַגְלַיִם כְּחֻלּוֹת!',
        'תָּמָר עָקְבָה אַחֲרֵיהֶן בְּשֶׁקֶט עַד לַכִּסֵּא הָאָדוֹם. שָׁם יָשַׁב פִּיץ׳, הֶחָתוּל הַלָּבָן, עִם כַּף רֶגֶל אַחַת כְּחוּלָה לְגַמְרֵי!',
        '"מִזָּל שֶׁזֶּה צֶבַע יוֹרֵד בַּמַּיִם!" צָחֲקָה תָּמָר, וְשָׁטְפָה לְפִיץ׳ אֶת הָרֶגֶל בְּעַדִינוּת.'
      ],
      paragraphsPlain: [
        'תמר הוציאה את צבעי הגואש למרפסת כדי לצייר ים כחול ושמיים. לרגע היא נכנסה לשתות מים.',
        'כשחזרה, היא הביטה בהפתעה: על הרצפה הופיעו עקבות של כפות רגליים כחולות!',
        'תמר עקבה אחריהן בשקט עד לכיסא האדום. שם ישב פיץ׳, החתול הלבן, עם כף רגל אחת כחולה לגמרי!',
        '"מזל שזה צבע יורד במים!" צחקה תמר, ושטפה לפיץ׳ את הרגל בעדינות.'
      ],
      vocab: {
        'לְצַיֵּר': 'To paint / draw',
        'לצייר': 'To paint / draw',
        'הִבִּיטָה': 'Looked / stared',
        'הביטה': 'Looked / stared',
        'עִקְּבוֹת': 'Tracks / footprints',
        'עקבות': 'Tracks / footprints',
        'בְּעַדִינוּת': 'Gently',
        'בעדינות': 'Gently'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'מָה תָּמָר רָצְתָה לְצַיֵּר?',
          promptPlain: 'מה תמר רצתה לצייר?',
          choices: ['יַעַר יָרוֹק', 'יָם כָּחוֹל וְשָׁמַיִם', 'בַּיִת אָדוֹם', 'פְּרָחִים צְהוּבִּים'],
          choicesPlain: ['יער ירוק', 'ים כחול ושמיים', 'בית אדום', 'פרחים צהובים'],
          correct: 1,
          hint: 'קִרְאִי אֶת הַמִּשְׁפָּט הָרִאשׁוֹן.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'מָה הָיָה מְיוּחָד בְּפִיץ׳ הֶחָתוּל?',
          promptPlain: 'מה היה מיוחד בפיץ׳ החתול?',
          choices: ['הָיְתָה לוֹ כַּף רֶגֶל כְּחוּלָה', 'הוּא שָׁתָה אֶת הַמַּיִם', 'הוּא קָפַץ מֵהַגַּג', 'הוּא נָבַח'],
          choicesPlain: ['הייתה לו כף רגל כחולה', 'הוא שתה את המים', 'הוא קפץ מהגג', 'הוא נבח'],
          correct: 0,
          hint: 'הַבִּיטִי בַּפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq3',
          skill: 'vocab',
          prompt: 'מָה פֵּרוּשׁ "בְּעַדִינוּת"?',
          promptPlain: 'מה פירוש "בעדינות"?',
          choices: ['בְּכֹחַ רַב', 'בִּמְהִירוּת', 'בְּרַכּוּת וּבִזְהִירוּת (gently)', 'בְּרַעַשׁ'],
          choicesPlain: ['בכוח רב', 'במהירות', 'ברכות ובזהירות (gently)', 'ברעש'],
          correct: 2,
          hint: 'כָּךְ שׁוֹטְפִים רֶגֶל שֶׁל חָתוּל קָטָן!'
        },
        {
          id: 'hq4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? הַפַּעַם הַחָתוּל הִשְׁאִיר עִקְּבוֹת יְרוּקוֹת עַל הַשֻּׁלְחָן.',
          promptPlain: 'נכון או לא נכון? הפעם החתול השאיר עקבות ירוקות על השולחן.',
          promptEn: 'True or False? The cat left green footprints on the table.',
          evidenceEn: '“When she returned, she looked in surprise: blue paw prints appeared on the floor!”',
          evidenceParagraph: 1,
          evidenceMatch: 'כַּפּוֹת',
          evidenceMatchPlain: 'כפות',
          hint: 'חַפְּשִׂי בַּפִּסְקָה הַשְּׁנִיָּה!'
        }
      ],
      scramble: [
        'תָּמָר הוֹצִיאָה צִבְעֵי גּוּאַשׁ לַמִּרְפֶּסֶת.',
        'הִיא נִכְנְסָה לְרֶגַע לִשְׁתּוֹת מַיִם.',
        'הִיא גִּלְּתָה עִקְּבוֹת שֶׁל כַּפּוֹת כְּחֻלּוֹת.',
        'תָּמָר שָׁטְפָה לְפִיץ׳ אֶת הָרֶגֶל בְּעַדִינוּת.'
      ],
      scramblePlain: [
        'תמר הוציאה צבעי גואש למרפסת.',
        'היא נכנסה לרגע לשתות מים.',
        'היא גילתה עקבות של כפות כחולות.',
        'תמר שטפה לפיץ׳ את הרגל בעדינות.'
      ]
    },
    {
      id: 'he-chanukah-cat',
      lang: 'he',
      title: 'שְׁמוֹנָה נֵרוֹת וְסוּפְגָּנִיָּה אַחַת',
      titlePlain: 'שמונה נרות וסופגנייה אחת',
      subtitle: 'חֲנוּכָּה שָׂמֵחַ וּמָתוֹק!',
      subtitlePlain: 'חנוכה שמח ומתוק!',
      icon: '🕎',
      coverBg: 'linear-gradient(135deg, #fecdd3 0%, #fde68a 100%)',
      tags: ['Jewish', 'Adventure', 'Funny'],
      level: 'כְּתָה ג׳ • ~85 מִלִּים',
      paragraphs: [
        'בָּעֶרֶב הַשְּׁמִינִי שֶׁל חֲנוּכָּה הִתְאַסְּפָה כָּל הַמִּשְׁפָּחָה לְיַד הַחַלּוֹן. כָּל הַשְּׁמוֹנָה נֵרוֹת דָּלְקוּ בְּאוֹר זָהָב וְיָפֶה.',
        'אִמָּא הֵבִיאָה מַגָּשׁ מָלֵא סוּפְגָּנִיּוֹת עִם אֲבָקַת סוּכָּר לְבָנָה. "אֲנִי רוֹצֶה אֶת הֲכִי גְּדוֹלָה!" אָמַר אָחִיו הַקָּטָן שֶׁל אוֹרִי.',
        'אוֹרִי סִבֵּב אֶת הַסְּבִיבוֹן הֲכִי מַהֵר שֶׁיָּכוֹל — הוּא נָפַל עַל "ג" — גָּדוֹל! כֻּלָּם מָחֲאוּ כַּפַּיִם.',
        'לִפְנֵי שֶׁשָּׁרוּ "מָעוֹז צוּר", אוֹרִי נָתַן לַאֲחוֹתוֹ הַקְּטַנָּה חֵצִי מֵהַסּוּפְגָּנִיָּה שֶׁלּוֹ. הָאוֹר בַּלֵּב הָיָה אֲפִילוּ יוֹתֵר חַם מֵהַנֵּרוֹת!'
      ],
      paragraphsPlain: [
        'בערב השמיני של חנוכה התאספה כל המשפחה ליד החלון. כל השמונה נרות דלקו באור זהב ויפה.',
        'אמא הביאה מגש מלא סופגניות עם אבקת סוכר לבנה. "אני רוצה את הכי גדולה!" אמר אחיו הקטן של אורי.',
        'אורי סובב את הסביבון הכי מהר שיכול — הוא נפל על "ג" — גדול! כולם מחאו כפיים.',
        'לפני ששרו "מעוז צור", אורי נתן לאחותו הקטנה חצי מהסופגנייה שלו. האור בלב היה אפילו יותר חם מהנרות!'
      ],
      vocab: {
        'הִתְאַסְּפָה': 'Gathered together',
        'התאספה': 'Gathered together',
        'דָּלְקוּ': 'Were lit / shining',
        'דלקו': 'Were lit / shining',
        'מַגָּשׁ': 'A serving tray',
        'מגש': 'A serving tray',
        'סְבִיבוֹן': 'Dreidel (spinning top)',
        'סביבון': 'Dreidel (spinning top)',
        'חֵצִי': 'Half',
        'חצי': 'Half'
      },
      quiz: [
        {
          id: 'hq1',
          skill: 'detail',
          prompt: 'בְּאֵיזֶה עֶרֶב שֶׁל חֲנוּכָּה הִתְרַחֵשׁ הַסִּפּוּר?',
          promptPlain: 'באיזה ערב של חנוכה התרחש הסיפור?',
          choices: ['בָּעֶרֶב הָרִאשׁוֹן', 'בָּעֶרֶב הַשְּׁלִישִׁי', 'בָּעֶרֶב הַחֲמִישִׁי', 'בָּעֶרֶב הַשְּׁמִינִי'],
          choicesPlain: ['בערב הראשון', 'בערב השלישי', 'בערב החמישי', 'בערב השמיני'],
          correct: 3,
          hint: 'קִרְאִי אֶת הַמִּלִּים הָרִאשׁוֹנוֹת שֶׁל הַסִּפּוּר.'
        },
        {
          id: 'hq2',
          skill: 'detail',
          prompt: 'עַל אֵיזוֹ אוֹת נָפַל הַסְּבִיבוֹן שֶׁל אוֹרִי?',
          promptPlain: 'על איזו אות נפל הסביבון של אורי?',
          choices: ['נ', 'ג', 'ה', 'פ'],
          choicesPlain: ['נ', 'ג', 'ה', 'פ'],
          correct: 1,
          hint: 'הַבִּיטִי בַּפִּסְקָה הַשְּׁלִישִׁית.'
        },
        {
          id: 'hq3',
          skill: 'inference',
          prompt: 'מָה מַרְאֶה שֶׁאוֹרִי הוּא אָח נָדִיב וְאוֹהֵב?',
          promptPlain: 'מה מראה שאורי הוא אח נדיב ואוהב?',
          choices: ['הוּא שָׁתַק כָּל הָעֶרֶב', 'הוּא נָתַן לַאֲחוֹתוֹ חֵצִי מֵהַסּוּפְגָּנִיָּה שֶׁלּוֹ', 'הוּא הָלַךְ לִישֹׁן מֻקְדָּם', 'הוּא סִבֵּב סְבִיבוֹן מַהֵר'],
          choicesPlain: ['הוא שתק כל הערב', 'הוא נתן לאחותו חצי מהסופגנייה שלו', 'הוא הלך לישון מוקדם', 'הוא סובב סביבון מהר'],
          correct: 1,
          hint: 'חַפְּשִׂי בַּפִּסְקָה הָאַחֲרוֹנָה.'
        },
        {
          id: 'hq4',
          skill: 'evidence',
          isTrueFalse: true,
          answer: false,
          prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? רַק נֵר אֶחָד הָיָה דָּלוּק בַּחַלּוֹן.',
          promptPlain: 'נכון או לא נכון? רק נר אחד היה דלוק בחלון.',
          promptEn: 'True or False? Only one candle was lit in the window.',
          evidenceEn: '“All eight candles were lit with a beautiful golden light.”',
          evidenceParagraph: 0,
          evidenceMatch: 'דָּלְקוּ בְּאוֹר',
          evidenceMatchPlain: 'דלקו באור',
          hint: 'הַבִּיטִי בַּפִּסְקָה הָרִאשׁוֹנָה!'
        }
      ],
      scramble: [
        'הַמִּשְׁפָּחָה הִתְאַסְּפָה לְיַד הַחַלּוֹן בָּעֶרֶב הַשְּׁמִינִי.',
        'אִמָּא הֵבִיאָה מַגָּשׁ מָלֵא סוּפְגָּנִיּוֹת.',
        'הַסְּבִיבוֹן שֶׁל אוֹרִי נָפַל עַל הָאוֹת ג׳.',
        'אוֹרִי חִלֵּק אֶת הַסּוּפְגָּנִיָּה שֶׁלּוֹ עִם אֲחוֹתוֹ.'
      ],
      scramblePlain: [
        'המשפחה התאספה ליד החלון בערב השמיני.',
        'אמא הביאה מגש מלא סופגניות.',
        'הסביבון של אורי נפל על האות ג׳.',
        'אורי חילק את הסופגנייה שלו עם אחותו.'
      ]
    }
  ];

  const BADGES = [
    // Reading Milestones
    { id: 'first-story', icon: '📖', title: 'First Chapter', desc: 'Complete 1 story' },
    { id: 'three-stories', icon: '📚', title: 'Bookworm', desc: 'Complete 3 stories' },
    { id: 'super-reader', icon: '🌟', title: 'Super Reader', desc: 'Complete 5 stories' },
    { id: 'ten-stories', icon: '🚀', title: 'Story Rocket', desc: 'Complete 10 stories' },
    { id: 'fifteen-stories', icon: '👑', title: 'Reading Royalty', desc: 'Complete 15 stories' },
    { id: 'twenty-stories', icon: '🏆', title: 'Library Legend', desc: 'Complete 20 stories' },

    // Languages & Grades
    { id: 'english-start', icon: '🇺🇸', title: 'English Explorer', desc: 'Finish 2 English stories' },
    { id: 'hebrew-start', icon: '🇮🇱', title: 'Hebrew Explorer', desc: 'Finish 2 Hebrew stories' },
    { id: 'bilingual-star', icon: '🌍', title: 'Two-Language Star', desc: 'Finish 1 English & 1 Hebrew story' },
    { id: 'grade1-grad', icon: '🌱', title: 'Grade 1 Sprout', desc: 'Finish 2 Grade 1 stories' },
    { id: 'grade2-grad', icon: '🌻', title: 'Grade 2 Bloom', desc: 'Finish 2 Grade 2 stories' },
    { id: 'grade3-champ', icon: '🎓', title: 'Grade 3 Champ', desc: 'Finish 3 Grade 3 stories' },

    // Themes
    { id: 'chumash-scholar', icon: '📜', title: 'Chumash Scholar', desc: 'Finish 2 Chumash stories' },
    { id: 'navi-hero', icon: '🛡️', title: 'Navi Hero', desc: 'Finish 2 Navi stories' },
    { id: 'mystery-solver', icon: '🕵️', title: 'Mystery Solver', desc: 'Finish 2 Mystery stories' },
    { id: 'animal-friend', icon: '🐾', title: 'Animal Friend', desc: 'Finish 2 Animal stories' },

    // Skills & Flashcards
    { id: 'story-detective', icon: '🔎', title: 'Proof Detective', desc: 'Find the proof sentence on 1st try' },
    { id: 'quiz-ace', icon: '💯', title: 'Quiz Ace', desc: 'Get 100% first-try on any quiz' },
    { id: 'scramble-pro', icon: '🧩', title: 'Order Master', desc: 'Solve a Story Scramble on 1st try' },
    { id: 'word-collector', icon: '🃏', title: 'Word Collector', desc: 'Save 5 words to Flashcards' }
  ];

  const STICKERS = [
    { id: 'st-star', icon: '⭐', name: 'Shiny Star', bg: '#fef08a' },
    { id: 'st-rainbow', icon: '🌈', name: 'Noach’s Rainbow', bg: '#dbeafe' },
    { id: 'st-lion', icon: '🦁', name: 'Brave Arieh', bg: '#ffedd5' },
    { id: 'st-whale', icon: '🐋', name: 'Yonah’s Whale', bg: '#cffafe' },
    { id: 'st-menorah', icon: '🕎', name: 'Glowing Menorah', bg: '#ede9fe' },
    { id: 'st-challah', icon: '🍞', name: 'Golden Challah', bg: '#fef3c7' },
    { id: 'st-parrot', icon: '🦜', name: 'Funny Barnaby', bg: '#dcfce7' },
    { id: 'st-puppy', icon: '🐶', name: 'Playful Puppy', bg: '#ffe4e6' },
    { id: 'st-camel', icon: '🐪', name: 'Kindness Camel', bg: '#ffedd5' },
    { id: 'st-hedgehog', icon: '🦔', name: 'Garden Hedgehog', bg: '#d1fae5' },
    { id: 'st-butterfly', icon: '🦋', name: 'Spring Parpar', bg: '#ede9fe' },
    { id: 'st-unicorn', icon: '🦄', name: 'Sparkle Unicorn', bg: '#fce7f3' },
    { id: 'st-crown', icon: '👑', name: 'Story Crown', bg: '#fef08a' },
    { id: 'st-rocket', icon: '🚀', name: 'Reading Rocket', bg: '#e0e7ff' },
    { id: 'st-strawberry', icon: '🍓', name: 'Sweet Tut', bg: '#ffe4e6' },
    { id: 'st-giraffe', icon: '🦒', name: 'Tall Giraffe', bg: '#fef9c3' },
    { id: 'st-dove', icon: '🕊️', name: 'Shalom Dove', bg: '#e0f2fe' },
    { id: 'st-sun', icon: '☀️', name: 'Sunny Shemesh', bg: '#fef3c7' },
    { id: 'st-blossom', icon: '🌸', name: 'Happy Blossom', bg: '#fce7f3' },
    { id: 'st-cat', icon: '🐱', name: 'Curious Chatul', bg: '#f1f5f9' },
    { id: 'st-cupcake', icon: '🧁', name: 'Party Cupcake', bg: '#ffe4e6' },
    { id: 'st-heart', icon: '💖', name: 'Big Lev', bg: '#fce7f3' },
    { id: 'st-sparkle', icon: '✨', name: 'Magic Sparkle', bg: '#fef08a' },
    { id: 'st-trophy', icon: '🏆', name: 'Super Champ', bg: '#fef9c3' }
  ];

  const SKILL_LABELS = {
    detail: 'Detail Recall',
    vocab: 'Vocabulary',
    inference: 'Thinking / Inference',
    evidence: 'True / False + Proof'
  };

  window.G3R = window.G3R || {};
  window.G3R.data = {
    STORIES,
    BADGES,
    STICKERS,
    SKILL_LABELS
  };
})();

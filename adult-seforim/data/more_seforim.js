(function () {
  // Tag existing Rambam shelf cleanly
  const lib = window.BM && window.BM.data && window.BM.data.LIBRARY;
  if (!lib) return;
  lib.forEach((s) => { if (!s.shelf) s.shelf = 'rambam'; });

  // ==========================================================
  // SHELF 2: תְּפִלָּה — בִּרְכַּת הַמָּזוֹן (נוֹסַח סְפָרַד / עֵדוֹת הַמִּזְרָח)
  // First 4 blessings ONLY, plain weekday (no holiday/Shabbat additions!)
  // ==========================================================
  const BIRKAT_4_BLESSINGS = [
    {
      num: 'א — הַזָּן',
      he: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הָאֵל הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ, בְּחֵן בְּחֶסֶד בְּרֶוַח וּבְרַחֲמִים רַבִּים, נוֹתֵן לֶחֶם לְכָל בָּשָׂר כִּי לְעוֹלָם חַסְדּוֹ. וּבְטוּבוֹ הַגָּדוֹל תָּמִיד לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ מָזוֹן תָּמִיד לְעוֹלָם וָעֶד, כִּי הוּא אֵל זָן וּמְפַרְנֵס לַכֹּל וְשֻׁלְחָנוֹ עָרוּךְ לַכֹּל, וְהִתְקִין מִחְיָה וּמָזוֹן לְכָל בְּרִיּוֹתָיו אֲשֶׁר בָּרָא בְּרַחֲמָיו וּבְרֹב חֲסָדָיו, כָּאָמוּר: פּוֹתֵחַ אֶת יָדֶךָ וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן. בָּרוּךְ אַתָּה ה׳, הַזָּן אֶת הַכֹּל.',
      en: 'Blessed are You, Hashem our God, King of the universe, God Who nourishes us and the entire world in His goodness, with grace, kindness, abundance, and great mercy. He gives bread to all flesh, for His kindness is everlasting. In His great goodness we have never lacked, and may we never lack, sustenance forever and ever; for He is God Who nourishes and sustains all, and His table is set for all. He has prepared sustenance and food for all His creatures whom He created in His mercy and abundant kindness, as it is said: “You open Your hand and satisfy every living thing with favor.” Blessed are You, Hashem, Who nourishes all.'
    },
    {
      num: 'ב — הָאָרֶץ (נוֹדֶה לְךָ)',
      he: 'נוֹדֶה לְךָ ה׳ אֱלֹהֵינוּ עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה, בְּרִית וְתוֹרָה, חַיִּים וּמָזוֹן. עַל שֶׁהוֹצֵאתָנוּ מֵאֶרֶץ מִצְרַיִם וּפְדִיתָנוּ מִבֵּית עֲבָדִים, וְעַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ, וְעַל תּוֹרָתְךָ שֶׁלִּמַּדְתָּנוּ, וְעַל חֻקֵּי רְצוֹנְךָ שֶׁהוֹדַעְתָּנוּ, וְעַל חַיִּים וּמָזוֹן שֶׁאַתָּה זָן וּמְפַרְנֵס אוֹתָנוּ. וְעַל הַכֹּל ה׳ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אֶת שְׁמֶךָ, כָּאָמוּר: וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ אֶת ה׳ אֱלֹהֶיךָ עַל הָאָרֶץ הַטּוֹבָה אֲשֶׁר נָתַן לָךְ. בָּרוּךְ אַתָּה ה׳, עַל הָאָרֶץ וְעַל הַמָּזוֹן.',
      en: 'We thank You, Hashem our God, for having bequeathed to our ancestors a desirable, good, and spacious land; covenant and Torah; life and food. For bringing us out of the land of Egypt and redeeming us from the house of bondage; for Your covenant that You sealed in our flesh; for Your Torah that You taught us; for the laws of Your will that You made known to us; and for the life and food with which You nourish and sustain us. For everything, Hashem our God, we thank You and bless Your Name, as it is said: “And you shall eat and be satisfied, and bless Hashem your God for the good land He has given you.” Blessed are You, Hashem, for the land and for the food.'
    },
    {
      num: 'ג — בּוֹנֵה יְרוּשָׁלַיִם',
      he: 'רַחֵם ה׳ אֱלֹהֵינוּ עָלֵינוּ וְעַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ, וְעַל הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ שֶׁנִּקְרָא שִׁמְךָ עָלָיו. אֱלֹהֵינוּ אָבִינוּ, רְעֵנוּ זוּנֵנוּ פַּרְנְסֵנוּ וְכַלְכְּלֵנוּ וְהַרְוַח לָנוּ מְהֵרָה מִכָּל צָרוֹתֵינוּ. וְנָא אַל תַּצְרִיכֵנוּ ה׳ אֱלֹהֵינוּ לֹא לִידֵי מַתְּנַת בָּשָׂר וָדָם וְלֹא לִידֵי הַלְוָאָתָם, כִּי אִם לְיָדְךָ הַמְּלֵאָה וְהַפְּתוּחָה, הַקְּדוֹשָׁה וְהָרְחָבָה, שֶׁלֹּא נֵבוֹשׁ וְלֹא נִכָּלֵם לְעוֹלָם וָעֶד. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה ה׳, בּוֹנֶה בְּרַחֲמָיו יְרוּשָׁלָיִם. אָמֵן.',
      en: 'Have mercy, Hashem our God, upon us and upon Israel Your people, upon Jerusalem Your city, upon Zion the dwelling place of Your glory, upon the kingdom of the House of David Your anointed, and upon the great and holy House upon which Your Name is called. Our God, our Father, tend us, nourish us, sustain us, support us, and grant us speedy relief from all our troubles. Please do not make us dependent on the gifts of mortals or on their loans, only on Your full, open, holy, and generous hand, so that we may never be ashamed or humiliated forever. And rebuild Jerusalem, the holy city, speedily in our days. Blessed are You, Hashem, Who rebuilds Jerusalem in His mercy. Amen.'
    },
    {
      num: 'ד — הַטּוֹב וְהַמֵּטִיב',
      he: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הָאֵל אָבִינוּ מַלְכֵּנוּ אַדִּירֵנוּ בּוֹרְאֵנוּ גּוֹאֲלֵנוּ יוֹצְרֵנוּ קְדוֹשֵׁנוּ קְדוֹשׁ יַעֲקֹב, רוֹעֵנוּ רוֹעֵה יִשְׂרָאֵל, הַמֶּלֶךְ הַטּוֹב וְהַמֵּטִיב לַכֹּל, שֶׁבְּכָל יוֹם וָיוֹם הוּא הֵיטִיב, הוּא מֵטִיב, הוּא יֵיטִיב לָנוּ. הוּא גְמָלָנוּ, הוּא גוֹמְלֵנוּ, הוּא יִגְמְלֵנוּ לָעַד לְחֵן וּלְחֶסֶד וּלְרַחֲמִים וּלְרֶוַח וְהַצָּלָה וְכָל טוֹב.',
      en: 'Blessed are You, Hashem our God, King of the universe, God, our Father, our King, our Mighty One, our Creator, our Redeemer, our Maker, our Holy One, the Holy One of Jacob, our Shepherd, the Shepherd of Israel, the King Who is good and does good to all. Every single day He has done good, does good, and will do good for us. He has bestowed kindness upon us, continues to bestow kindness upon us, and will forever bestow upon us grace, kindness, mercy, relief, salvation, and all good.'
    }
  ];

  const BIRKAT_QUIZ = [
    {
      id: 'bmz-q1', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'בַּבְּרָכָה הָרִאשׁוֹנָה, עַל מָה אֲנַחְנוּ מְבָרְכִים אֶת ה׳?',
      choices: ['שֶׁהוּא הַזָּן אֶת הַכֹּל', 'עַל בִּנְיַן יְרוּשָׁלַיִם', 'עַל הַגְּשָׁמִים בִּלְבַד', 'עַל יְצִיאַת מִצְרַיִם'],
      correct: 0, refHalachah: 0
    },
    {
      id: 'bmz-q2', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ הַמִּלָּה "הַזָּן"?',
      choices: ['הַשּׁוֹמֵר', 'הַמְּפַרְנֵס וְהַנּוֹתֵן מָזוֹן', 'הַבּוֹנֶה', 'הַשּׁוֹמֵעַ'],
      correct: 1, refHalachah: 0
    },
    {
      id: 'bmz-q3', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ "נוֹדֶה לְךָ" בִּפְתִיחַת הַבְּרָכָה הַשְּׁנִיָּה?',
      choices: ['נְבַקֵּשׁ מִמְּךָ', 'אֲנַחְנוּ אוֹמְרִים תּוֹדָה לְךָ', 'נִלְמַד מִמְּךָ', 'נֵלֵךְ אַחֲרֶיךָ'],
      correct: 1, refHalachah: 1
    },
    {
      id: 'bmz-q4', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'אֵיזוֹ מַתָּנָה מוּבֵאת בְּבִרְכַּת הָאָרֶץ מִלְּבַד הָאָרֶץ וְהַמָּזוֹן?',
      choices: ['בְּרִית, תּוֹרָה וְחַיִּים', 'רַק בַּיִת חָדָשׁ', 'רַק גֶּשֶׁם', 'רַק זָהָב'],
      correct: 0, refHalachah: 1
    },
    {
      id: 'bmz-q5', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ "אֶרֶץ חֶמְדָּה"?',
      choices: ['אֶרֶץ רְחוֹקָה', 'אֶרֶץ טוֹבָה וַאֲהוּבָה / נֶחְמֶדֶת', 'אֶרֶץ קְטַנָּה', 'אֶרֶץ שֶׁל חוֹל'],
      correct: 1, refHalachah: 1
    },
    {
      id: 'bmz-q6', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'עַל מָה אֲנַחְנוּ מְבַקְּשִׁים בַּבְּרָכָה הַשְּׁלִישִׁית?',
      choices: ['רַחֲמִים עַל יִשְׂרָאֵל וּבִנְיַן יְרוּשָׁלַיִם', 'עַל שֶׁלֶג בַּחֹרֶף', 'עַל דֶּרֶךְ חֲדָשָׁה', 'עַל שֵׁנָה טוֹבָה'],
      correct: 0, refHalachah: 2
    },
    {
      id: 'bmz-q7', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ "בִּמְהֵרָה בְיָמֵינוּ"?',
      choices: ['בְּשָׁנָה הַקּוֹדֶמֶת', 'בְּקָרוֹב וּבְיָמֵינוּ (speedily in our days)', 'בַּלַּיְלָה', 'לְאַט לְאַט'],
      correct: 1, refHalachah: 2
    },
    {
      id: 'bmz-q8', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'בַּבְּרָכָה הָרְבִיעִית, מָה הַשּׁוֹנִי בֵּין הֵיטִיב, מֵטִיב, יֵיטִיב?',
      choices: ['עָבָר, הוֹוֶה וְעָתִיד', 'שָׁלוֹשׁ עָרִים', 'שְׁלוֹשָׁה מְלָכִים', 'שְׁלוֹשָׁה צְבָעִים'],
      correct: 0, refHalachah: 3
    },
    {
      id: 'bmz-q9', type: 'tf', skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה', answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? בְּבִרְכַּת בּוֹנֵה יְרוּשָׁלַיִם אֲנַחְנוּ מְבַקְּשִׁים לִחְיוֹת מִמַּתְּנַת בָּשָׂר וָדָם.',
      refHalachah: 2
    },
    {
      id: 'bmz-q10', type: 'tf', skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה', answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? בְּבִרְכַּת הַטּוֹב וְהַמֵּטִיב אֲנַחְנוּ אוֹמְרִים שֶׁה׳ מֵטִיב רַק פַּעַם אַחַת בַּשָּׁנָה.',
      refHalachah: 3
    }
  ];

  // ==========================================================
  // SHELF 3: מְסִלַּת יְשָׁרִים — פֶּרֶק א׳ (Ramchal)
  // ==========================================================
  const MY_CH1_SECTIONS = [
    {
      num: 'א',
      he: 'יְסוֹד הַחֲסִידוּת וְשֹׁרֶשׁ הָעֲבוֹדָה הַתְּמִימָה הוּא שֶׁיִּתְבָּרֵר וְיִתְאַמֵּת אֵצֶל הָאָדָם מָה חוֹבָתוֹ בְּעוֹלָמוֹ וּלְמָה צָרִיךְ שֶׁיָּשִׂים מַבָּטוֹ וּמְגַמָּתוֹ בְּכָל אֲשֶׁר הוּא עָמֵל כָּל יְמֵי חַיָּיו.',
      en: 'The foundation of piety and the root of perfect service is for a person to clarify and verify what his duty is in his world, and toward what goal he should direct his gaze and intention in all that he labors throughout the days of his life.'
    },
    {
      num: 'ב',
      he: 'וְהִנֵּה מָה שֶׁהוֹרוּנוּ חֲכָמֵינוּ זִכְרוֹנָם לִבְרָכָה הוּא, שֶׁהָאָדָם לֹא נִבְרָא אֶלָּא לְהִתְעַנֵּג עַל ה׳ וְלֵהָנוֹת מִזִּיו שְׁכִינָתוֹ, שֶׁזֶּהוּ הַתַּעֲנוּג הָאֲמִתִּי וְהָעִדּוּן הַגָּדוֹל מִכָּל הָעִדּוּנִים שֶׁיְּכוֹלִים לְהִמָּצֵא. וּמְקוֹם הָעִדּוּן הַזֶּה בֶּאֱמֶת הוּא הָעוֹלָם הַבָּא, כִּי הוּא הַנִּבְרָא בַּהֲכָנָה הַמִּצְטָרֶכֶת לַדָּבָר הַזֶּה.',
      en: 'What our Sages, of blessed memory, taught us is that a person was created solely to delight in Hashem and to derive pleasure from the radiance of His Divine Presence; for this is the true delight and the greatest pleasure that can possibly exist. The true place for this pleasure is the World to Come, for it was created with the preparation needed for this.'
    },
    {
      num: 'ג',
      he: 'אַךְ הַדֶּרֶךְ כְּדֵי לְהַגִּיעַ אֶל מְחוֹז חֶפְצֵנוּ זֶה, הוּא זֶה הָעוֹלָם. וְהוּא מָה שֶׁאָמְרוּ זִכְרוֹנָם לִבְרָכָה: הָעוֹלָם הַזֶּה דּוֹמֶה לִפְרוֹזְדוֹר בִּפְנֵי הָעוֹלָם הַבָּא.',
      en: 'However, the path to arrive at this desired destination is this very world. That is what our Sages meant when they said: “This world is like a corridor (lobby) before the World to Come.”'
    },
    {
      num: 'ד',
      he: 'וְהָאֶמְצָעִים הַמַּגִּיעִים אֶת הָאָדָם לַתַּכְלִית הַזֶּה, הֵם הַמִּצְווֹת אֲשֶׁר צִוָּנוּ עֲלֵיהֶן הָאֵל יִתְבָּרַךְ שְׁמוֹ. וּמְקוֹם עֲשִׂיַּת הַמִּצְווֹת הוּא רַק הָעוֹלָם הַזֶּה. עַל כֵּן הוּשַׂם הָאָדָם בָּזֶה הָעוֹלָם בַּתְּחִלָּה כְּדֵי שֶׁעַל יְדֵי הָאֶמְצָעִים הָאֵלֶּה יוּכַל לְהַגִּיעַ אֶל הַמָּקוֹם אֲשֶׁר הוּכַן לוֹ, שֶׁהוּא הָעוֹלָם הַבָּא. וְהוּא מָה שֶׁאָמְרוּ: הַיּוֹם לַעֲשׂוֹתָם וּמָחָר לְקַבֵּל שְׂכָרָם.',
      en: 'The means that bring a person to this goal are the mitzvot that God, blessed be His Name, commanded us. The place to perform the mitzvot is only this world. Therefore a person was placed in this world first so that through these means he can reach the place prepared for him, which is the World to Come. As the Sages said: “Today to perform them, and tomorrow to receive their reward.”'
    },
    {
      num: 'ה',
      he: 'וּכְשֶׁתִּסְתַּכֵּל עוֹד בַּדָּבָר תִּרְאֶה כִּי הַשְּׁלֵמוּת הָאֲמִתִּי הוּא רַק הַדְּבֵקוּת בּוֹ יִתְבָּרַךְ, וְכָל מָה שֶׁהוּא מִבַּלְעֲדֵי זֶה אֵינוֹ שְׁלֵמוּת אֲמִתִּי אֶלָּא אִם כֵּן יִהְיֶה אֶמְצָעִי אֶל הַשְּׁלֵמוּת הַזֶּה.',
      en: 'When you look even more deeply into the matter, you will see that true perfection is solely closeness (devekut) to Hashem, blessed be He; and anything outside of this is not true perfection unless it serves as a means toward that perfection.'
    }
  ];

  const MY_CH1_QUIZ = [
    {
      id: 'my1-q1', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'לְפִי פֶּרֶק א׳, מָה הוּא יְסוֹד הַחֲסִידוּת?',
      choices: ['לְהַשִּׂיג הֲמוֹן כֶּסֶף', 'שֶׁיִּתְבָּרֵר לָאָדָם מָה חוֹבָתוֹ בְּעוֹלָמוֹ', 'לִישֹׁן הַרְבֵּה', 'לַעֲזֹב אֶת הַחַיִּים'],
      correct: 1, refHalachah: 0
    },
    {
      id: 'my1-q2', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'לָמָּה נִבְרָא הָאָדָם לְפִי הָרַמְחַ״ל?',
      choices: ['לְהִתְעַנֵּג עַל ה׳ וְלֵהָנוֹת מִזִּיו שְׁכִינָתוֹ', 'רַק לַעֲבֹד כָּל הַיּוֹם', 'לִקְנוֹת בָּתִּים גְּדוֹלִים', 'לִהְיוֹת לְבַד'],
      correct: 0, refHalachah: 1
    },
    {
      id: 'my1-q3', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ הַמִּלָּה "פְּרוֹזְדוֹר"?',
      choices: ['חַלּוֹן', 'כְּנִיסָה / מִסְדְּרוֹן לִפְנֵי חֶדֶר גָּדוֹל (corridor)', 'דֶּלֶת כְּבֵדָה', 'מִטָּה'],
      correct: 1, refHalachah: 2
    },
    {
      id: 'my1-q4', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'לְמָה דּוֹמֶה הָעוֹלָם הַזֶּה?',
      choices: ['לְגַן שֶׁל פְּרָחִים', 'לִפְרוֹזְדוֹר בִּפְנֵי הָעוֹלָם הַבָּא', 'לְאֳנִיָּה בַּיָּם', 'לְהַר גָּבוֹהַּ'],
      correct: 1, refHalachah: 2
    },
    {
      id: 'my1-q5', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'מָה הֵם הָאֶמְצָעִים הַמַּגִּיעִים אֶת הָאָדָם לַתַּכְלִית?',
      choices: ['הַמִּצְווֹת', 'רַק טִיּוּלִים', 'רַק מִשְׂחָקִים', 'כָּבוֹד'],
      correct: 0, refHalachah: 3
    },
    {
      id: 'my1-q6', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ הַמִּלָּה "תַּכְלִית"?',
      choices: ['הַתְחָלָה', 'מַטָּרָה וְסוֹף (goal / purpose)', 'שְׁאֵלָה', 'חֲלוֹם'],
      correct: 1, refHalachah: 3
    },
    {
      id: 'my1-q7', type: 'mc', skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ "הַיּוֹם לַעֲשׂוֹתָם וּמָחָר לְקַבֵּל שְׂכָרָם"?',
      choices: ['עֲשֵׂה מִצְווֹת בָּעוֹלָם הַזֶּה וְקַבֵּל שָׂכָר בָּעוֹלָם הַבָּא', 'נוּחַ הַיּוֹם וַעֲבֹד מָחָר', 'אַל תַּעֲשֶׂה מִצְווֹת הַיּוֹם', 'אֱכֹל הַיּוֹם'],
      correct: 0, refHalachah: 3
    },
    {
      id: 'my1-q8', type: 'mc', skill: 'הֲבָנָה',
      prompt: 'לְפִי חֵלֶק ה׳, מָה הִיא הַשְּׁלֵמוּת הָאֲמִתִּית?',
      choices: ['הַדְּבֵקוּת בַּה׳ יִתְבָּרַךְ', 'לִהְיוֹת עָשִׁיר מְאוֹד', 'לָדַעַת אֶת כָּל הַשִּׂחוֹת', 'לִשְׁקֹט תָּמִיד'],
      correct: 0, refHalachah: 4
    },
    {
      id: 'my1-q9', type: 'tf', skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה', answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? מְקוֹם עֲשִׂיַּת הַמִּצְווֹת הוּא רַק בָּעוֹלָם הַבָּא.',
      refHalachah: 3
    },
    {
      id: 'my1-q10', type: 'tf', skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה', answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? מְקוֹם הַתַּעֲנוּג הָאֲמִתִּי הוּא הָעוֹלָם הַזֶּה בִּלְבַד.',
      refHalachah: 1
    }
  ];

  // Append two brand-new shelves to the scalable library!
  lib.push(
    {
      id: 'shelf-davening',
      shelf: 'davening',
      title: 'מַדָּף תְּפִלָּה',
      subtitle: 'תְּפִלּוֹת וּבְרָכוֹת יוֹמִיּוֹת (נוֹסַח סְפָרַד / עֵדוֹת הַמִּזְרָח)',
      icon: '🕯️',
      books: [
        {
          id: 'birkat-hamazon',
          title: 'בִּרְכַּת הַמָּזוֹן',
          unit: { label: 'בְּרָכָה', acc: 'הַבְּרָכָה', plural: 'הַבְּרָכוֹת', hint: 'נְקֻדָּה עִקָּרִית' },
          sefariaRef: 'Birkat_HaMazon',
          desc: 'אַרְבַּע הַבְּרָכוֹת הָרִאשׁוֹנוֹת (יוֹם חוֹל, לְלֹא תּוֹסָפוֹת).',
          chapters: [
            { num: 1, heNum: 'א׳–ד׳', title: 'בִּרְכַּת הַמָּזוֹן — אַרְבַּע הַבְּרָכוֹת הָרִאשׁוֹנוֹת', halachot: BIRKAT_4_BLESSINGS, quiz: BIRKAT_QUIZ }
          ]
        }
      ]
    },
    {
      id: 'shelf-mussar',
      shelf: 'mussar',
      title: 'מְסִלַּת יְשָׁרִים',
      subtitle: 'רַבֵּנוּ מֹשֶׁה חַיִּים לוּצָּאטוֹ (רַמְחַ״ל) — סֵפֶר מוּסָר',
      icon: '🌿',
      books: [
        {
          id: 'mesillat-yesharim',
          title: 'מְסִלַּת יְשָׁרִים',
          unit: { label: 'פִּסְקָה', acc: 'הַפִּסְקָה', plural: 'הַפְּסָקוֹת', hint: 'נְקֻדָּה עִקָּרִית' },
          sefariaRef: 'Mesillat_Yesharim',
          desc: 'הַדֶּרֶךְ לְתִקּוּן הַמִּדּוֹת וְלַעֲבוֹדַת ה׳.',
          chapters: [
            { num: 1, heNum: 'א׳', title: 'פֶּרֶק א׳ — בְּבֵאוּר כְּלַל חוֹבַת הָאָדָם בְּעוֹלָמוֹ', halachot: MY_CH1_SECTIONS, quiz: MY_CH1_QUIZ }
          ]
        }
      ]
    }
  );
})();

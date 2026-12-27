(function () {
  // Rich Root & Word Flashcard Lexicon (Batch 1: 25 core roots across Talmud Torah, Birkat HaMazon & Mesillat Yesharim)
  // Stored in the shared engine (NOT inside user profiles) so Firebase sync stays tiny!
  const RICH_CARDS = {
    'ל–מ–ד': {
      key: 'ל–מ–ד',
      headword: 'לִלְמֹד / לְלַמֵּד',
      root: 'ל–מ–ד',
      core: 'To learn, study, train, or teach. In Pa’al it means to learn; in Pi’el it means to actively teach or train someone else.',
      biblical: '“וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם לְדַבֵּר בָּם” (Deuteronomy 11:19) — “And you shall teach them to your children to speak of them.” Note the Pi’el form (teaching) vs. “וּלְמַדְתֶּם” (Deut. 5:1, Pa’al = learning).',
      daily: [
        'לִלְמֹד עִבְרִית (lilmod Ivrit) — to learn Hebrew',
        'תַּלְמִיד חָכָם (talmid chacham) — Torah scholar',
        'תַּלְמוּד תּוֹרָה (talmud Torah) — Torah study'
      ],
      related: 'תַּלְמִיד (student) • מְלַמֵּד (teacher) • לִמּוּד (study/lesson) • לְמִידָה (learning) • מְלֻמָּד (learned/experienced)',
      matchTerms: ['למד', 'למדו', 'למדה', 'ללמד', 'ללמוד', 'ללמדו', 'ולמד', 'ולמדתם', 'ולמדתם', 'מלומד', 'מלמד', 'מלמדי', 'תלמוד', 'תלמיד', 'תלמידו', 'תלמידיו', 'תלמידים', 'למידה', 'למידתו', 'לימד', 'לימוד', 'לומד', 'לומדים', 'שלומד', 'שילמד']
    },
    'ח–י–ב': {
      key: 'ח–י–ב',
      headword: 'חַיָּב / לְחַיֵּב',
      root: 'ח–י–ב',
      core: 'To be obligated, bound by duty, liable, or owe (money or a responsibility). The opposite of פָּטוּר (exempt).',
      biblical: 'Mainly Rabbinic/Aramaic in legal usage; Biblical Hebrew uses the root once in Daniel 1:10 (“וְחִיַּבְתֶּם אֶת רֹאשִׁי” — “you would endanger/make liable my head”).',
      daily: [
        'אֲנִי חַיָּב לָלֶכֶת (ani chayav lalechet) — I have to go',
        'חוֹבָה (chovah) — obligation / duty',
        'חַיָּב בְּמִצְווֹת — obligated in mitzvot'
      ],
      related: 'חוֹב (debt) • חוֹבָה (duty) • חִיּוּב (obligation / positive charge) • מְחֻיָּב (committed / obligated) • חַיֶּבֶת (obligated, f.)',
      matchTerms: ['חייב', 'חייבת', 'חייבים', 'חייבין', 'חיב', 'חיבת', 'חיבים', 'חיבין', 'חוב', 'חובה', 'חובתו', 'חיוב', 'מחויב', 'להתחייב', 'נתחייב', 'נתחיב']
    },
    'פ–ט–ר': {
      key: 'פ–ט–ר',
      headword: 'פָּטוּר / לִפְטֹר',
      root: 'פ–ט–ר',
      core: 'To exempt, release, dismiss, or open up. In halachah it means exempt from a legal obligation (not necessarily forbidden).',
      biblical: '“פֶּטֶר רֶחֶם” (Exodus 13:2) — the firstborn that “opens” the womb. In Proverbs 17:14 (“פּוֹטֵר מַיִם”), releasing water.',
      daily: [
        'פָּטוּר מִתַּשְׁלוּם (patur mi-tashlum) — exempt from payment',
        'הַפְטָרָה (Haftarah) — the “dismissal/conclusion” prophetic reading',
        'לְהִפָּטֵר (lehipater) — to take leave / pass away / get rid of'
      ],
      related: 'פְּטוּרָה (exempt, f.) • פְּטוֹר (exemption) • הַפְטָרָה (Haftarah) • פֶּטֶר (first-opening)',
      matchTerms: ['פטור', 'פטורה', 'פטורים', 'פטורין', 'פטורות', 'פטר', 'לפטור', 'פטור', 'הפטרה', 'להפטר']
    },
    'ק–ב–ע': {
      key: 'ק–ב–ע',
      headword: 'קָבוּעַ / לִקְבֹּעַ',
      root: 'ק–ב–ע',
      core: 'To fix, establish firmly, set in place, or make permanent (the opposite of עֲרַאי, temporary/casual).',
      biblical: 'Used in Malachi 3:8 (“הֲיִקְבַּע אָדָם אֱלֹהִים”) in the sense of robbing/seizing; in Rabbinic Hebrew it became the standard word for “setting a fixed time or law.”',
      daily: [
        'לִקְבֹּעַ עִתִּים לַתּוֹרָה — to set fixed times for Torah study',
        'לִקְבֹּעַ פְּגִישָׁה (likboa pegishah) — to schedule a meeting',
        'עֲבוֹדָה קְבוּעָה (avodah kevuah) — permanent job'
      ],
      related: 'קְבִיעוּת (permanence / regularity) • קֶבַע (fixed/regular) • קָבוּעַ (fixed/constant) • תְּקִיעַת/קְבִיעַת הַחֹדֶשׁ (fixing the month)',
      matchTerms: ['קבע', 'קובע', 'לקבוע', 'לקבע', 'קבוע', 'קבועה', 'קבועים', 'יקבע', 'ויקבעו', 'שיקבעו', 'קביעות', 'קבעו']
    },
    'ע–ס–ק': {
      key: 'ע–ס–ק',
      headword: 'עוֹסֵק / לַעֲסֹק',
      root: 'ע–ס–ק',
      core: 'To be busy with, engaged in, occupy oneself with, or deal in business/matters.',
      biblical: 'Genesis 26:20 — “וַיִּקְרָא שֵׁם הַבְּאֵר עֵשֶׂק כִּי הִתְעַשְּׂקוּ עִמּוֹ” (“He named the well Esek, because they contended with him”).',
      daily: [
        'לַעֲסֹק בְּסָפּוֹרְט / בְּתוֹרָה — to engage in sports / Torah',
        'עֵסֶק (esek) — a business',
        'הַתְעַסְּקוּת (hitaskut) — occupation / involvement'
      ],
      related: 'עֵסֶק (business / affair) • עִסְקָה (deal / transaction) • מַעֲסִיק (employer) • עָסוּק (busy)',
      matchTerms: ['עסק', 'עוסק', 'עוסקים', 'עוסקין', 'לעסוק', 'יעסוק', 'עסקו', 'עסוק', 'עסוקין', 'מעסקי']
    },
    'שׂ–כ–ר': {
      key: 'שׂ–כ–ר',
      headword: 'שָׂכָר / לִשְׂכֹּר',
      root: 'שׂ–כ–ר',
      core: 'Wage, reward, payment, or hiring someone for work. (Note the sin שׂ, different from ש-כ-ר with shin = intoxicating drink!)',
      biblical: 'Genesis 15:1 — “שְׂכָרְךָ הַרְבֵּה מְאֹד” (“Your reward shall be very great”).',
      daily: [
        'שְׂכַר לִמּוּד (sechar limud) — tuition',
        'שְׂכַר דִּירָה (sechar dirah) — rent',
        'לִשְׂכֹּר רֶכֶב (liskor rechev) — to rent a car'
      ],
      related: 'שָׂכִיר (hired worker) • שְׂכִירוּת (rent / rental) • מַשְׂכֹּרֶת (salary) • מְשֻׂכָּר (salaried)',
      matchTerms: ['שכר', 'שכרו', 'שכרם', 'בשכר', 'לשכור', 'לשכר', 'שוכר', 'נשכר', 'משכורת', 'שכיר']
    },
    'ש–כ–ח': {
      key: 'ש–כ–ח',
      headword: 'שׁוֹכֵחַ / לִשְׁכֹּחַ',
      root: 'ש–כ–ח',
      core: 'To forget, neglect, or lose from memory. In Rabbinic Hebrew, also used for “being found” (שָׁכִיחַ, Aramaic cognate).',
      biblical: '“פֶּן תִּשְׁכַּח אֶת הַדְּבָרִים” (Deuteronomy 4:9) — “Lest you forget the things your eyes have seen.”',
      daily: [
        'שָׁכַחְתִּי! (shachachti!) — I forgot!',
        'אַל תִּשְׁכַּח (al tishkach) — don’t forget',
        'שִׁכְחָה (shichchah) — forgetfulness / forgotten sheaf'
      ],
      related: 'שִׁכְחָה (forgetfulness) • שָׁכוּחַ (forgotten) • שָׁכְחָן (forgetful person) • לְהִשָּׁכֵחַ (to be forgotten)',
      matchTerms: ['שכח', 'שוכח', 'ישכח', 'לשכוח', 'לשכח', 'משכח', 'שכחה', 'שכחת', 'שכוח']
    },
    'י–ד–ע': {
      key: 'י–ד–ע',
      headword: 'יוֹדֵעַ / לָדַעַת',
      root: 'י–ד–ע',
      core: 'To know, understand, recognize, or be intimately acquainted with. (The initial י drops in the infinitive לָדַעַת and noun דַּעַת!)',
      biblical: '“וְיָדַעְתָּ הַיּוֹם וַהֲשֵׁבֹתָ אֶל לְבָבֶךָ” (Deuteronomy 4:39) — “Know this day and take it to your heart.”',
      daily: [
        'אֲנִי לֹא יוֹדֵעַ (ani lo yodea) — I don’t know',
        'מֵידָע (meida) — information',
        'יְדִיעָה (yediah) — piece of knowledge / news item'
      ],
      related: 'דַּעַת (knowledge/mind) • מַדָּע (science/knowledge — as in Sefer HaMada!) • מוֹדָעָה (notice/announcement) • יָדוּעַ (known)',
      matchTerms: ['ידע', 'יודע', 'יודעים', 'יודעין', 'יודעת', 'לדעת', 'לידע', 'דעת', 'דעתו', 'דעתה', 'מדע', 'המדע', 'ידיעה', 'ידיעת', 'ידוע', 'הודיע', 'והודעתם', 'הודעתנו', 'להודיע', 'מודיע']
    },
    'ב–י–ן': {
      key: 'ב–י–ן',
      headword: 'מֵבִין / לְהָבִין',
      root: 'ב–י–ן',
      core: 'To understand, discern, distinguish between things. Notice how the root ב–י–ן is also tied to בֵּין (“between”) — true understanding means telling things apart!',
      biblical: '“לֵב שֹׁמֵעַ... לְהָבִין בֵּין טוֹב לְרָע” (1 Kings 3:9) — “an understanding heart... to discern between good and evil.”',
      daily: [
        'הֵבַנְתִּי! (hevanti!) — I got it! / I understand!',
        'הֲבָנָה (havanah) — comprehension',
        'מִתְבּוֹנֵן (mitbonen) — contemplates deeply'
      ],
      related: 'בִּינָה (understanding/insight) • תְּבוּנָה (wisdom/discernment) • נָבוֹן (discerning/wise) • הִתְבּוֹנְנוּת (contemplation)',
      matchTerms: ['בין', 'מבין', 'הבין', 'להבין', 'יבין', 'הבנה', 'בינה', 'ובינה', 'תבונה', 'נבון', 'מתבונן', 'להתבונן', 'שיבינו', 'שיתבונן', 'הבנתי']
    },
    'ש–נ–ן': {
      key: 'ש–נ–ן',
      headword: 'וְשִׁנַּנְתָּם / לְשַׁנֵּן',
      root: 'ש–נ–ן',
      core: 'To sharpen, repeat diligently until crystal-clear in memory, or drill thoroughly.',
      biblical: '“וְשִׁנַּנְתָּם לְבָנֶיךָ” (Deuteronomy 6:7) — “And you shall teach them diligently to your children” (lit. make them sharp on your tongue, so you never stumble when asked).',
      daily: [
        'לְשַׁנֵּן מִלִּים (leshanen milim) — to drill/memorize vocabulary',
        'שִׁנּוּן (shinun) — rote practice / repetition',
        'שָׁנוּן (shanun) — sharp / witty (e.g. a sharp remark)'
      ],
      related: 'שֵׁן (tooth — sharp!) • שִׁנּוּן (repetition/drill) • שָׁנוּן (sharp/acute) • מְשֻׁנָּן (toothed/jagged)',
      matchTerms: ['ושננתם', 'ושיננתם', 'לשנן', 'משנן', 'שינון', 'שנון']
    },
    'ק–ד–ם': {
      key: 'ק–ד–ם',
      headword: 'קוֹדֵם / לְהַקְדִּים',
      root: 'ק–ד–ם',
      core: 'To precede, come first in time or importance, or face east/forward. (קֶדֶם = front/east/ancient times.)',
      biblical: '“מִקֶּדֶם” (Genesis 2:8) — “in the east / from ancient times.”',
      daily: [
        'קֹדֶם כֹּל (kodem kol) — first of all',
        'הַקְדָּמָה (hakdamah) — introduction / preface',
        'מֻקְדָּם (mukdam) — early'
      ],
      related: 'הַקְדָּמָה (introduction) • קְדִימָה (priority/precedence) • מִתְקַדֵּם (advanced) • קַדְמוֹן (ancient)',
      matchTerms: ['קודם', 'קדם', 'קודמת', 'להקדים', 'מקדים', 'מקדימין', 'הקדמה', 'מוקדם', 'קדימה']
    },
    'צ–ו–ה': {
      key: 'צ–ו–ה',
      headword: 'מִצְוָה / לְצַוּוֹת',
      root: 'צ–ו–ה',
      core: 'To command, charge, appoint, or connect. (The word מִצְוָה also shares a link with צַוְתָּא, joining/bonding to God.)',
      biblical: '“תּוֹרָה צִוָּה לָנוּ מֹשֶׁה” (Deuteronomy 33:4) — “Moshe commanded us the Torah.”',
      daily: [
        'לְבַצֵּעַ מִצְוָה — to perform a mitzvah',
        'צַו (tzav) — official order / decree',
        'צַוָּאָה (tzava’ah) — a last will and testament'
      ],
      related: 'מִצְוָה / מִצְווֹת (commandment/s) • צִוּוּי (imperative/command) • מְצֻוֶּה (commanded) • צַו (order)',
      matchTerms: ['צוה', 'ציווה', 'צוו', 'צונו', 'צוית', 'מצוה', 'מצווה', 'מצוות', 'מצות', 'נצטוית', 'נצטות', 'לצוות']
    },
    'ש–ל–ש': {
      key: 'ש–ל–ש',
      headword: 'לְשַׁלֵּשׁ / שְׁלִישׁ',
      root: 'ש–ל–ש',
      core: 'Three, third, or dividing/tripling into three parts.',
      biblical: '“וְחֻט הַמְּשֻׁלָּשׁ לֹא בִמְהֵרָה יִנָּתֵק” (Ecclesiastes 4:12) — “A threefold cord is not quickly broken.”',
      daily: [
        'שְׁלִישׁ (shlish) — one third',
        'יוֹם שְׁלִישִׁי (yom shlishi) — Tuesday (the 3rd day)',
        'מְשֻׁלָּשׁ (meshulash) — triangle'
      ],
      related: 'שָׁלוֹשׁ / שְׁלֹשָׁה (three) • שְׁלִישִׁי (third) • שִׁלּוּשׁ (tripling/dividing in thirds) • מְשֻׁלָּשׁ (triangle)',
      matchTerms: ['לשלש', 'שליש', 'שלוש', 'שלש', 'שלשה', 'שלושה', 'שלישי', 'שלישית', 'ושלש', 'וישלש', 'משלש', 'שילוש']
    },
    'ח–כ–ם': {
      key: 'ח–כ–ם',
      headword: 'חָכָם / חָכְמָה',
      root: 'ח–כ–ם',
      core: 'Wisdom, skill, discernment, and practical mastery of truth. In Chazal, חָכָם specifically means a Torah sage.',
      biblical: '“אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם” (Pirkei Avot 4:1) — “Who is wise? One who learns from every person.”',
      daily: [
        'חָכְמַת חַיִּים (chochmat chayim) — life wisdom / street smarts',
        'תַּחְכִּים (tachkim) — you will grow wise',
        'מְחֻכָּם (mechukam) — clever / sophisticated'
      ],
      related: 'חָכְמָה (wisdom) • חֲכָמִים (Sages) • תַּחְכּוֹם (cleverness) • חַכְמָן (smart aleck / know-it-all)',
      matchTerms: ['חכם', 'חכמה', 'חכמת', 'חכמתו', 'חכמים', 'חכמי', 'חכמינו', 'חכמות', 'חכמתי', 'החכם', 'החכמה', 'מחכים']
    },
    'ז–ו–ן': {
      key: 'ז–ו–ן',
      headword: 'הַזָּן / מָזוֹן',
      root: 'ז–ו–ן',
      core: 'To feed, nourish, sustain, and provide food. (Hollow root: the ו drops in present tense זָן, just like קָם from ק–ו–ם!)',
      biblical: '“מְזוֹן לְכֹל” (Daniel 4:9) — “food for all.” In Birkat HaMazon, “הָאֵל הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ.”',
      daily: [
        'בִּרְכַּת הַמָּזוֹן (Birkat HaMazon) — Grace After Meals',
        'תְּזוּנָה (tezunah) — nutrition / diet',
        'מְזוֹנוֹת (mezonot) — alimony / sustenance / grain-food blessing'
      ],
      related: 'מָזוֹן (food/sustenance) • תְּזוּנָה (nutrition) • מְזִין (nutritious) • זוּנֵנוּ (nourish us!)',
      matchTerms: ['זן', 'הזן', 'מזון', 'המזון', 'מזונות', 'זוננו', 'תזונה', 'מזין']
    },
    'ב–ר–ך': {
      key: 'ב–ר–ך',
      headword: 'בָּרוּךְ / בְּרָכָה',
      root: 'ב–ר–ך',
      core: 'To bless, praise, kneel (בֶּרֶךְ = knee), or bestow overflowing goodness.',
      biblical: '“וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ אֶת ה׳ אֱלֹהֶיךָ” (Deuteronomy 8:10) — “And you shall eat and be satisfied, and bless Hashem your God.”',
      daily: [
        'בָּרוּךְ הַשֵּׁם (Baruch Hashem) — thank God / blessed is Hashem',
        'בְּרָכָה (berachah) — blessing / greeting',
        'לְבָרֵךְ (levarech) — to bless / congratulate'
      ],
      related: 'בְּרָכָה / בְּרָכוֹת (blessing/s) • מְבֹרָךְ (blessed) • בֶּרֶךְ (knee) • בְּרֵכָה (pool — source of flowing water)',
      matchTerms: ['ברוך', 'ברכה', 'ברכת', 'ברכות', 'הברכה', 'הברכות', 'וברכת', 'ומברכים', 'מברכים', 'לברך', 'יתברך', 'מבורך', 'לברכה']
    },
    'י–ד–ה': {
      key: 'י–ד–ה',
      headword: 'נוֹדֶה / מוֹדִים',
      root: 'י–ד–ה',
      core: 'To thank, acknowledge, praise, or confess (same root for תּוֹדָה = thanks AND וִדּוּי = confession!).',
      biblical: '“הוֹדוּ לַה׳ כִּי טוֹב כִּי לְעוֹלָם חַסְדּוֹ” (Psalm 118:1) — “Give thanks to Hashem, for He is good.”',
      daily: [
        'תּוֹדָה רַבָּה (todah rabbah) — thank you very much',
        'הוֹדָאָה (hoda’ah) — admission / acknowledgment',
        'וִדּוּי (vidui) — confession'
      ],
      related: 'תּוֹדָה (thanks) • הוֹדָיָה (gratitude/thanksgiving) • וִדּוּי (confession) • מוֹדֶה (thanks / admits)',
      matchTerms: ['נודה', 'מודים', 'מודה', 'תודה', 'הודיה', 'וידוי', 'ודוי', 'להתודות', 'מתודה', 'מתודין', 'ויתודה', 'ויתודו', 'והתודו']
    },
    'שׂ–ב–ע': {
      key: 'שׂ–ב–ע',
      headword: 'שָׂבֵעַ / וְשָׂבָעְתָּ',
      root: 'שׂ–ב–ע',
      core: 'To be satisfied, full (from food or life), or content. (With sin שׂ — distinct from ש–ב–ע with shin = seven/swear!)',
      biblical: '“פּוֹתֵחַ אֶת יָדֶךָ וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן” (Psalm 145:16) — “You open Your hand and satisfy every living thing with favor.”',
      daily: [
        'אֲנִי שָׂבֵעַ (ani savea) — I am full!',
        'שׂוֹבַע (sova) — fullness / satiety',
        'שְׂבַע רָצוֹן (seva ratzon) — satisfied / pleased'
      ],
      related: 'שָׂבֵעַ (full/satisfied) • שׂוֹבַע (fullness) • הַשְׂבָּעָה (satisfying) • מַשְׂבִּיעַ (satisfies/filling)',
      matchTerms: ['שבע', 'שבעה', 'ושבעת', 'ומשביע', 'משביע', 'ישבע', 'תשבע', 'שובע']
    },
    'פ–ד–ה': {
      key: 'פ–ד–ה',
      headword: 'פְּדִיתָנוּ / לִפְדּוֹת',
      root: 'פ–ד–ה',
      core: 'To redeem, ransom, rescue from bondage or obligation.',
      biblical: '“וּפְדִיתָנוּ מִבֵּית עֲבָדִים” (Birkat HaMazon, echoing Deut. 7:8) — “and You redeemed us from the house of bondage.”',
      daily: [
        'פִּדְיוֹן הַבֵּן (pidyon haben) — redemption of the firstborn son',
        'פִּדְיוֹן שְׁבוּיִים — redeeming captives',
        'פִּדְיוֹן (pidyon) — ransom / daily revenue'
      ],
      related: 'פְּדוּת (redemption) • פִּדְיוֹן (ransom/redemption) • פּוֹדֶה (redeemer / redeems)',
      matchTerms: ['פדה', 'ופדיתנו', 'פדיתנו', 'פודה', 'לפדות', 'פדיון', 'פדות']
    },
    'ר–ח–ם': {
      key: 'ר–ח–ם',
      headword: 'רַחֲמִים / לְרַחֵם',
      root: 'ר–ח–ם',
      core: 'Mercy, deep compassion, tenderness. Tied directly to רֶחֶם (womb) — unconditional love like a parent for a child.',
      biblical: '“רַחוּם וְחַנּוּן” (Exodus 34:6) — “compassionate and gracious.”',
      daily: [
        'רַחֲמִים רַבִּים — great mercy',
        'רַחְמָנוּת (rachmanut) — pity / compassion',
        'לְרַחֵם עַל (lerachem al) — to have mercy on'
      ],
      related: 'רֶחֶם (womb) • רַחוּם (compassionate) • רַחֲמָן (merciful one) • רַחֲמָנוּת (compassion)',
      matchTerms: ['רחם', 'רחמים', 'ברחמיו', 'וברחמים', 'ולרחמים', 'רחום', 'ורחמן', 'ירחם', 'לרחם', 'רחמנות']
    },
    'ח–ס–ד': {
      key: 'ח–ס–ד',
      headword: 'חֶסֶד / חֲסִידוּת',
      root: 'ח–ס–ד',
      core: 'Loving-kindness, loyal devotion, generosity beyond what is owed. In Mesillat Yesharim, חֲסִידוּת is true piety.',
      biblical: '“כִּי לְעוֹלָם חַסְדּוֹ” (Psalm 136) — “For His kindness endures forever.”',
      daily: [
        'גְּמִילוּת חֲסָדִים (gemilut chasadim) — acts of kindness',
        'חֲסִידָה (chasidah) — stork (lit. “the loyal/kind bird”)',
        'חֶסֶד שֶׁל אֱמֶת — true kindness (with no expectation of return)'
      ],
      related: 'חָסִיד (pious/devout person) • חֲסִידוּת (piety) • חֲסָדִים (acts of kindness)',
      matchTerms: ['חסד', 'חסדו', 'חסדיו', 'בחסד', 'ולחסד', 'חסיד', 'חסידות', 'החסידות', 'חסידים', 'וחסידי', 'וחסידים']
    },
    'ב–ר–א': {
      key: 'ב–ר–א',
      headword: 'בָּרָא / בְּרִיּוֹת',
      root: 'ב–ר–א',
      core: 'To create (in Tanach, used exclusively for God creating ex nihilo — out of nothing). Also linked to בָּרִיא (healthy/well-formed).',
      biblical: '“בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ” (Genesis 1:1) — “In the beginning God created the heavens and the earth.”',
      daily: [
        'בְּרִיאוּת (beri’ut) — health',
        'תִּהְיֶה בָּרִיא! (tihyeh bari!) — be well / bless you!',
        'בְּרִיָּה (briyah) — creature / human being'
      ],
      related: 'בּוֹרֵא (Creator) • בְּרִיאָה (creation) • בְּרִיּוֹת (creatures/people) • בָּרִיא (healthy) • בְּרִיאוּת (health)',
      matchTerms: ['ברא', 'נברא', 'הנברא', 'בורא', 'הבורא', 'בוראו', 'בוראיך', 'בריותיו', 'הבריות', 'בריה', 'בריא', 'ברואים', 'הברואים', 'וברואיו', 'בריאות', 'בריאה']
    },
    'ע–נ–ג': {
      key: 'ע–נ–ג',
      headword: 'תַּעֲנוּג / לְהִתְעַנֵּג',
      root: 'ע–נ–ג',
      core: 'Deep delight, exquisite pleasure, savoring goodness (both spiritual and physical, as in עֹנֶג שַׁבָּת).',
      biblical: '“וְהִתְעַנַּגְתָּ עַל ה׳” (Isaiah 58:14) — “And you shall delight in Hashem.”',
      daily: [
        'עֹנֶג שַׁבָּת (oneg Shabbat) — Sabbath delight / gathering',
        'תַּעֲנוּג! (ta’anug!) — what a pleasure! / delightful!',
        'מְעֻנָּג (me’unag) — delicate / pampered'
      ],
      related: 'עֹנֶג (delight) • תַּעֲנוּג (pleasure/delight) • מִתְעַנֵּג (delights in) • עֲנֻגָּה (delicate, f.)',
      matchTerms: ['ענג', 'תענוג', 'התענוג', 'ותענוגי', 'להתענג', 'התענג', 'מתענג', 'עונג']
    },
    'ד–ב–ק': {
      key: 'ד–ב–ק',
      headword: 'דְּבֵקוּת / לִדְבֹּק',
      root: 'ד–ב–ק',
      core: 'To cling, stick closely, adhere, or attain spiritual closeness to God.',
      biblical: '“וּבוֹ תִדְבָּק” (Deuteronomy 10:20) — “And to Him you shall cling.”',
      daily: [
        'דֶּבֶק (devek) — glue',
        'מַדְבֵּקָה (madbekah) — sticker!',
        'דְּבֵקוּת (devekut) — devotion / deep closeness to Hashem'
      ],
      related: 'דֶּבֶק (glue) • מַדְבֵּקָה (sticker) • דָּבוּק (stuck/attached) • דְּבֵקוּת (attachment/devotion)',
      matchTerms: ['דבק', 'דבקות', 'הדבקות', 'לדבוק', 'מדבקה', 'דבוק']
    },
    'א–מ–ן': {
      key: 'א–מ–ן',
      headword: 'אָמֵן / אֱמֶת / אֱמוּנָה',
      root: 'א–מ–ן',
      core: 'Firmness, reliability, truth, faith, and skilled craftsmanship (all connected: what is solid and trustworthy!).',
      biblical: '“וְהֶאֱמִן בַּה׳” (Genesis 15:6) — “And he trusted/believed in Hashem.” Notice אֱמֶת drops the נ (from א–מ–ן)!',
      daily: [
        'בֶּאֱמֶת! (be’emet!) — really! / truly!',
        'אָמֵן (Amen) — “it is true / may it be confirmed”',
        'אָמָּן (oman) — artist / craftsman'
      ],
      related: 'אֱמוּנָה (faith/trust) • אֱמֶת (truth) • אֻמָּנוּת (craft/trade) • נֶאֱמָן (loyal/trustworthy) • מַאֲמִין (believer)',
      matchTerms: ['אמן', 'אמת', 'אמתו', 'אמתת', 'אמתתו', 'אמונה', 'אמנות', 'האמת', 'נאמן', 'להאמין', 'מאמין', 'באמת']
    }
  };

  function strip(s) {
    return (s || '').replace(/[\u0591-\u05C7]/g, '').replace(/[“”"'.,!?;:()\[\]\u05C3—–\u05BE]/g, '').trim();
  }

  // Strip filler prefixes (ו, ה, ב, ל, מ, כ, ש) only for display deconstruction
  // Keeps core/noun-forming letters intact!
  const FILLER_PREFIXES = ['וה', 'וב', 'וכ', 'ול', 'ומ', 'וש', 'שה', 'שב', 'של', 'שמ', 'מה', 'לה', 'בה', 'כה', 'כש', 'ו', 'ה', 'ב', 'ל', 'מ', 'כ', 'ש'];

  function deconstructWord(rawWord) {
    const clean = strip(rawWord);
    if (!clean) return { base: '', prefix: '' };
    const dict = window.ReaderEngine && window.ReaderEngine.dict && window.ReaderEngine.dict.HE_DICT;
    if (dict && dict[clean]) return { base: clean, prefix: '' };
    for (let i = 0; i < FILLER_PREFIXES.length; i++) {
      const p = FILLER_PREFIXES[i];
      if (clean.startsWith(p) && clean.length > p.length + 1) {
        const rest = clean.slice(p.length);
        if (dict && dict[rest]) return { base: rest, prefix: p };
      }
    }
    return { base: clean, prefix: '' };
  }

  // Build fast lookup index from matchTerms -> RICH_CARDS entry
  const TERM_INDEX = Object.create(null);
  Object.keys(RICH_CARDS).forEach((k) => {
    const rc = RICH_CARDS[k];
    TERM_INDEX[k] = rc;
    TERM_INDEX[k.replace(/[–\-]/g, '')] = rc;
    (rc.matchTerms || []).forEach((t) => {
      TERM_INDEX[strip(t)] = rc;
    });
  });

  function findRichCard(wordOrRoot, vf) {
    if (vf && vf.root && TERM_INDEX[vf.root]) return TERM_INDEX[vf.root];
    const clean = strip(wordOrRoot);
    if (!clean) return null;
    if (TERM_INDEX[clean]) return TERM_INDEX[clean];
    for (let i = 0; i < FILLER_PREFIXES.length; i++) {
      const p = FILLER_PREFIXES[i];
      if (clean.startsWith(p) && clean.length > p.length + 1) {
        const rest = clean.slice(p.length);
        if (TERM_INDEX[rest]) return TERM_INDEX[rest];
      }
    }
    return null;
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.richCards = {
    RICH_CARDS,
    findRichCard,
    deconstructWord
  };
})();

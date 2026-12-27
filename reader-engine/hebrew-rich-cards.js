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
      matchTerms: ['למד', 'למדו', 'למדה', 'ללמד', 'ללמוד', 'ללמדו', 'ולמד', 'ולמדתם', 'לימד', 'לומד', 'לומדים', 'שלומד', 'שילמד', 'למדים', 'למדת', 'למדתי', 'למדתנו', 'שלומדין', 'שלמד', 'שלמדם']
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
      matchTerms: ['פטור', 'פטורה', 'פטורים', 'פטורין', 'פטורות', 'פטר', 'לפטור']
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
      matchTerms: ['ידע', 'יודע', 'יודעים', 'יודעין', 'יודעת', 'לדעת', 'לידע', 'ידיעה', 'ידיעת', 'ידוע', 'שהודעתנו', 'הודעתנו']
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
      matchTerms: ['מבין', 'הבין', 'להבין', 'יבין', 'הבנה', 'מתבונן', 'להתבונן', 'שיבינו', 'שיתבונן', 'הבנתי']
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
      matchTerms: ['צוה', 'ציווה', 'צוו', 'צונו', 'צוית', 'נצטוית', 'נצטות', 'לצוות']
    },
    'ש–ל–ש': {
      key: 'ש–ל–ש',
      headword: 'לְשַׁלֵּשׁ',
      root: 'ש–ל–ש',
      core: 'To divide or triple into three equal parts.',
      biblical: '“וְחֻט הַמְּשֻׁלָּשׁ לֹא בִמְהֵרָה יִנָּתֵק” (Ecclesiastes 4:12) — “A threefold cord is not quickly broken.”',
      daily: [
        'שְׁלִישׁ (shlish) — one third',
        'יוֹם שְׁלִישִׁי (yom shlishi) — Tuesday (the 3rd day)',
        'מְשֻׁלָּשׁ (meshulash) — triangle'
      ],
      related: 'שָׁלוֹשׁ / שְׁלֹשָׁה (three) • שְׁלִישׁ (one third) • שִׁלּוּשׁ (dividing in thirds) • מְשֻׁלָּשׁ (triangle)',
      matchTerms: ['לשלש', 'ושלש', 'וישלש', 'משלש', 'שילוש']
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
      core: 'To thank, acknowledge, or praise.',
      biblical: '“הוֹדוּ לַה׳ כִּי טוֹב כִּי לְעוֹלָם חַסְדּוֹ” (Psalm 118:1) — “Give thanks to Hashem, for He is good.”',
      daily: [
        'תּוֹדָה רַבָּה (todah rabbah) — thank you very much',
        'הוֹדָאָה (hoda’ah) — admission / acknowledgment',
        'וִדּוּי (vidui) — confession (from the same root in Hitpa’el)'
      ],
      related: 'תּוֹדָה (thanks) • הוֹדָיָה (gratitude/thanksgiving) • וִדּוּי (confession) • מוֹדֶה (thanks / admits)',
      matchTerms: ['נודה', 'מודים', 'מודה', 'תודה', 'הודיה']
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
      matchTerms: ['ושבעת', 'ומשביע', 'משביע', 'שובע']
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
      matchTerms: ['חסד', 'חסדו', 'חסדיו', 'בחסד', 'ולחסד']
    },
    'ב–ר–א': {
      key: 'ב–ר–א',
      headword: 'בָּרָא / בְּרִיּוֹת',
      root: 'ב–ר–א',
      core: 'To create, bring into existence (in Tanach, used for God creating ex nihilo — out of nothing), and created beings (בְּרִיּוֹת).',
      biblical: '“בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ” (Genesis 1:1) — “In the beginning God created the heavens and the earth.”',
      daily: [
        'בְּרִיאַת הָעוֹלָם — creation of the world',
        'בְּרִיָּה (briyah) — creature / human being',
        'בּוֹרֵא עוֹלָם — Creator of the universe'
      ],
      related: 'בּוֹרֵא (Creator) • בְּרִיאָה (creation) • בְּרִיּוֹת (creatures/people) • נִבְרָא (created)',
      matchTerms: ['ברא', 'נברא', 'הנברא', 'בורא', 'הבורא', 'בוראו', 'בוראיך', 'בוראנו', 'בריותיו', 'הבריות', 'בריה', 'ברואים', 'הברואים', 'וברואיו', 'בריאה']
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
      headword: 'אֱמוּנָה / לְהַאֲמִין',
      root: 'א–מ–ן',
      core: 'Faith, trust, belief, and affirming something as true (אָמֵן).',
      biblical: '“וְהֶאֱמִן בַּה׳” (Genesis 15:6) — “And he trusted/believed in Hashem.”',
      daily: [
        'אֱמוּנָה (emunah) — faith / belief',
        'אָמֵן (Amen) — “so may it be / it is true”',
        'לְהַאֲמִין (leha’amin) — to believe'
      ],
      related: 'אֱמוּנָה (faith/trust) • מַאֲמִין (believer) • נֶאֱמָן (loyal/trustworthy) • אֱמֶת (truth)',
      matchTerms: ['אמן', 'אמונה', 'להאמין', 'מאמין']
    },
    'כ–ב–ד': {
      key: 'כ–ב–ד',
      headword: 'כָּבוֹד / לְכַבֵּד',
      root: 'כ–ב–ד',
      core: 'Weight, heaviness, importance, honor, and glory. To honor someone is to give them proper weight.',
      biblical: '“כַּבֵּד אֶת אָבִיךָ וְאֶת אִמֶּךָ” (Exodus 20:12) — “Honor your father and your mother.”',
      daily: ['כָּל הַכָּבוֹד! (kol hakavod!) — well done!', 'כָּבֵד (kaved) — heavy', 'בְּכָבוֹד (bechavod) — with respect'],
      related: 'כָּבוֹד (honor) • כָּבֵד (heavy/liver) • נִכְבָּד (honorable) • מְכֻבָּד (respected) • כִּבּוּד (refreshments / honoring)',
      matchTerms: ['כבוד', 'כבודו', 'כבודן', 'לכבד', 'מכבד', 'נכבד', 'הנכבד', 'בכבודו', 'לכבודו', 'לכבודן']
    },
    'י–ר–א': {
      key: 'י–ר–א',
      headword: 'יִרְאָה / מוֹרָא',
      root: 'י–ר–א',
      core: 'Fear, awe, and deep reverence (such as awe of God, parents, or one’s teacher).',
      biblical: '“אֶת ה׳ אֱלֹהֶיךָ תִּירָא” (Deuteronomy 6:13) — “You shall revere Hashem your God.”',
      daily: ['יִרְאַת שָׁמַיִם (yirat shamayim) — awe of Heaven', 'נוֹרָא (nora) — awesome / terrible', 'יָמִים נוֹרָאִים — High Holidays'],
      related: 'יִרְאָה (awe/fear) • מוֹרָא (reverence) • יָרֵא (afraid/reverent) • נוֹרָא (awesome)',
      matchTerms: ['ירא', 'יראת', 'יראתו', 'ביראה', 'מיראה', 'תירא', 'מורא', 'כמורא', 'ממורא']
    },
    'ב–ז–ה': {
      key: 'ב–ז–ה',
      headword: 'בּוֹזֶה / לְבַזּוֹת',
      root: 'ב–ז–ה',
      core: 'To despise, show contempt for, humiliate, or treat as worthless.',
      biblical: '“כִּי מְכַבְּדַי אֲכַבֵּד וּבֹזַי יֵקָלּוּ” (1 Samuel 2:30) — “For those who honor Me I will honor, and those who despise Me will be disgraced.”',
      daily: ['בִּזָּיוֹן (bizayon) — disgrace / humiliation', 'לְבַזּוֹת (levazot) — to humiliate / degrade', 'בָּזוּי (bazuy) — despised / shameful'],
      related: 'בִּזָּיוֹן (disgrace) • מְבַזֶּה (one who disgraces) • נִבְזֶה (despicable)',
      matchTerms: ['בוזה', 'בוזים', 'בזו', 'לבזות', 'מבזה', 'המבזה', 'בזיון', 'בבזיון', 'שבזהו', 'כשבזהו', 'יתבזו', 'המבזות', 'בזוי']
    },
    'נ–ד–ה': {
      key: 'נ–ד–ה',
      headword: 'נִדּוּי / לְנַדּוֹת',
      root: 'נ–ד–ה',
      core: 'To banish, excommunicate, set apart, or place under a rabbinic ban of ostracism (niduy, usually 30 days).',
      biblical: '“הַמְנַדִּים לְיוֹם רָע” (Amos 6:3) — “those who push away the evil day.”',
      daily: ['לְנַדּוֹת (lenadot) — to ostracize / exclude', 'נִדּוּי חֶבְרָתִי — social ostracism', 'מְנֻדֶּה (menudeh) — banished / ostracized'],
      related: 'נִדּוּי (ostracism / ban) • מְנַדֶּה (one who bans) • מְנֻדֶּה (under a ban)',
      matchTerms: ['נדהו', 'נדו', 'נדוהו', 'נדוי', 'נדויו', 'מנדה', 'המנדה', 'במנדה', 'מנדין', 'לנדות', 'ולנדותו', 'שנדה', 'שנדהו', 'שנדו', 'שנדוהו', 'מנדויו']
    },
    'ח–ר–ם': {
      key: 'ח–ר–ם',
      headword: 'חֵרֶם / לְהַחֲרִים',
      root: 'ח–ר–ם',
      core: 'A severe ban of excommunication (cherem), boycott, or devoting something strictly to sacred/forbidden status.',
      biblical: 'Leviticus 27:28 — “כָּל חֵרֶם אֲשֶׁר יַחֲרִם אִישׁ” (“any dedicated/banned thing”).',
      daily: ['חֵרֶם (cherem) — boycott / ban', 'לְהַחֲרִים (lehacharim) — to boycott / confiscate', 'מֻחְרָם (muchram) — boycotted / banned'],
      related: 'חֵרֶם (ban/boycott) • מֻחְרָם (banned) • הַחְרָמָה (confiscation)',
      matchTerms: ['חרם', 'החרם', 'וחרם', 'מחרם', 'המחרם', 'מחרימין', 'להחרים', 'ולהחרים', 'החרימוהו']
    },
    'י–ש–ב': {
      key: 'י–ש–ב',
      headword: 'יוֹשֵׁב / לְהוֹשִׁיב',
      root: 'י–ש–ב',
      core: 'To sit, dwell, reside, settle — and in Hif’il (הוֹשִׁיב / מוֹשִׁיבִין): to seat, establish, or appoint.',
      biblical: '“אֲשֶׁר לֹא יָשַׁב בְּמוֹשַׁב לֵצִים” (Psalm 1:1) — “who has not sat in the seat of scoffers.”',
      daily: ['שֵׁב בְּבַקָּשָׁה (shev bevakashah) — please sit down', 'יְשִׁיבָה (yeshivah) — sitting / academy / meeting', 'לְהוֹשִׁיב — to seat / appoint'],
      related: 'יְשִׁיבָה (session/yeshivah) • מוֹשָׁב (seat/village) • תּוֹשָׁב (resident) • יִשּׁוּב הַדַּעַת (peace of mind)',
      matchTerms: ['ישב', 'יושב', 'יושבים', 'יושבין', 'לשבת', 'מושיבין', 'שמושיבין', 'ומושיבין', 'להושיב', 'הושיבו', 'שיתישב', 'שתתישב', 'כיושב', 'שיושב']
    },
    'ע–מ–ד': {
      key: 'ע–מ–ד',
      headword: 'עוֹמֵד / לַעֲמֹד',
      root: 'ע–מ–ד',
      core: 'To stand, endure, remain firm, stop, or be about to do something.',
      biblical: '“עַל שְׁלֹשָׁה דְּבָרִים הָעוֹלָם עוֹמֵד” (Pirkei Avot 1:2) — “On three things the world stands.”',
      daily: ['לַעֲמֹד בַּתּוֹר — to stand in line', 'עַמּוּד (amud) — page / column / pillar', 'מַעֲמָד (ma’amad) — status / position'],
      related: 'עַמּוּד (pillar/page) • עֲמִידָה (standing / Amidah prayer) • מַעֲמָד (standing/status)',
      matchTerms: ['עמד', 'עמדה', 'עומד', 'עומדים', 'עומדין', 'עומדת', 'יעמד', 'לעמד', 'עמידה', 'מעמידין', 'מעמידן', 'שיעמד', 'שיעמדו', 'שעומדים']
    },
    'ק–ו–ם': {
      key: 'ק–ו–ם',
      headword: 'לָקוּם / קִימָה',
      root: 'ק–ו–ם',
      core: 'To rise, stand up, or get up (hollow root with ו).',
      biblical: '“מִפְּנֵי שֵׂיבָה תָּקוּם” (Leviticus 19:32) — “Before the elderly you shall rise.”',
      daily: ['קוּם! (kum!) — get up!', 'לָקוּם בַּבֹּקֶר — to get up in the morning', 'תְּקוּמָה (tekumah) — revival'],
      related: 'קִימָה (rising) • קִיּוּם (fulfillment/existence) • מָקוֹם (place) • תְּקוּמָה (revival)',
      matchTerms: ['קום', 'תקום', 'יקם', 'קימה', 'קומי']
    },
    'ה–ל–ך': {
      key: 'ה–ל–ך',
      headword: 'הוֹלֵךְ / לָלֶכֶת',
      root: 'ה–ל–ך',
      core: 'To walk, go, or travel along a path.',
      biblical: '“וְהָלַכְתָּ בִּדְרָכָיו” (Deuteronomy 28:9) — “And you shall walk in His ways.”',
      daily: ['לָלֶכֶת (lalechet) — to go/walk', 'מַה הוֹלֵךְ? (ma holech?) — what’s going on?', 'הֲלִיכָה (halichah) — walking / walk'],
      related: 'הֲלָכָה / הֲלָכוֹת (Jewish law) • הֲלִיכָה (walking) • מַהֲלָךְ (move/course) • הַלִּיךְ (process)',
      matchTerms: ['הלך', 'הולך', 'הולכים', 'הולכין', 'ללכת', 'לילך', 'ילך', 'ילכו', 'והלכו', 'והלכת', 'מהלך', 'המהלך', 'כמהלך', 'במהלכי']
    },
    'ד–ב–ר': {
      key: 'ד–ב–ר',
      headword: 'מְדַבֵּר / לְדַבֵּר',
      root: 'ד–ב–ר',
      core: 'To speak, talk, or converse.',
      biblical: '“וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם לְדַבֵּר בָּם” (Deuteronomy 11:19) — “to speak of them.”',
      daily: ['מַה אַתָּה מְדַבֵּר? — what are you saying?', 'דִּבּוּר (dibur) — speech', 'דּוֹבֵר (dover) — spokesperson'],
      related: 'דָּבָר (thing/word) • דִּבּוּר (speech) • דּוֹבֵר (spokesperson)',
      matchTerms: ['לדבר', 'מדבר', 'ידבר', 'ידברו', 'דבור', 'כדבור', 'ודברה', 'וידבר', 'המדברים', 'דברה']
    },
    'א–מ–ר': {
      key: 'א–מ–ר',
      headword: 'אוֹמֵר / לוֹמַר',
      root: 'א–מ–ר',
      core: 'To say, state, tell, or intend (in contrast to ד–ב–ר, which emphasizes speaking/conversing).',
      biblical: '“וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר” (Genesis 1:3) — “And God said, Let there be light.”',
      daily: ['זֹאת אוֹמֶרֶת (zot omeret) — that means / in other words', 'מַאֲמָר (ma’amar) — article / essay / saying', 'אִמְרָה (imrah) — proverb / saying'],
      related: 'אֲמִירָה (saying) • מַאֲמָר (article/statement) • אִמְרָה (motto) • כְּלוֹמַר (that is to say)',
      matchTerms: ['אמר', 'אמרו', 'אומר', 'אומרים', 'אומרו', 'אומרת', 'אמורים', 'יאמר', 'יאמרו', 'תאמר', 'לומר', 'נאמר', 'ונאמר', 'שנאמר', 'אמרנו', 'שאמרנו', 'ואמרו', 'כשאמר', 'וכשאומר', 'שיאמר']
    },
    'ש–מ–ע': {
      key: 'ש–מ–ע',
      headword: 'שׁוֹמֵעַ / לִשְׁמֹעַ',
      root: 'ש–מ–ע',
      core: 'To hear, listen, obey, understand, or infer from tradition (שְׁמוּעָה).',
      biblical: '“שְׁמַע יִשְׂרָאֵל” (Deuteronomy 6:4) — “Hear / Listen, O Israel.”',
      daily: ['תִּשְׁמַע! (tishma!) — listen!', 'שְׁמוּעָה (shemuah) — rumor / report / tradition', 'מַשְׁמָעוּת (mashma’ut) — meaning / significance'],
      related: 'שְׁמוּעָה (tradition/news) • מַשְׁמָעוּת (meaning) • שְׁמִיעָה (hearing) • מִשְׁמַעַת (discipline)',
      matchTerms: ['שמע', 'שומע', 'השומע', 'שומעים', 'ושומעים', 'לשמעו', 'נשמעים', 'משמיע', 'המשמיע']
    },
    'ר–א–ה': {
      key: 'ר–א–ה',
      headword: 'רוֹאֶה / לִרְאוֹת',
      root: 'ר–א–ה',
      core: 'To see, look, perceive, or show (הֶרְאָה).',
      biblical: '“רְאֵה לִמַּדְתִּי אֶתְכֶם” (Deuteronomy 4:5) — “See, I have taught you.”',
      daily: ['לְהִתְרָאוֹת! (lehitra’ot!) — see you later!', 'רְאָיָה (re’ayah) — proof / evidence', 'רְאִיָּה (re’iyah) — vision / sight'],
      related: 'רָאוּי (fitting/worthy) • רְאָיָה (proof) • מַרְאֶה (appearance) • נִרְאֶה (seems/appears)',
      matchTerms: ['ראה', 'ראו', 'ראהו', 'רואה', 'הרואה', 'רואים', 'ראיתם', 'יראו', 'יראהו', 'ונראים', 'הראני']
    },
    'ש–א–ל': {
      key: 'ש–א–ל',
      headword: 'שׁוֹאֵל / שְׁאֵלָה',
      root: 'ש–א–ל',
      core: 'To ask a question, inquire, request, or borrow.',
      biblical: '“שְׁאַל אָבִיךָ וְיַגֵּדְךָ” (Deuteronomy 32:7) — “Ask your father and he will tell you.”',
      daily: ['יֵשׁ לִי שְׁאֵלָה — I have a question', 'שְׁאֵלוֹן (she’elon) — questionnaire', 'לִשְׁאֹל סֵפֶר — to borrow a book'],
      related: 'שְׁאֵלָה (question) • שׁוֹאֵל (questioner/borrower) • הַשְׁאָלָה (borrowing/lending) • מִשְׁאָלָה (wish)',
      matchTerms: ['שאל', 'שאלו', 'שואל', 'שואלין', 'השואלין', 'לשאל', 'ולשאל', 'ישאל', 'שאלות', 'בשאלותיו', 'ששאלו', 'ששואל']
    },
    'ש–ו–ב': {
      key: 'ש–ו–ב',
      headword: 'שָׁב / תְּשׁוּבָה',
      root: 'ש–ו–ב',
      core: 'To return, turn back, answer (לְהָשִׁיב), or repent (לַחֲזֹר בִּתְשׁוּבָה).',
      biblical: '“שׁוּבָה יִשְׂרָאֵל עַד ה׳ אֱלֹהֶיךָ” (Hosea 14:2) — “Return, O Israel, to Hashem your God.”',
      daily: ['תְּשׁוּבָה (teshuvah) — answer / repentance', 'לָשׁוּב (lashuv) — to return', 'הַשָּׁב (hashav) — one who returns'],
      related: 'תְּשׁוּבָה (answer/repentance) • מֵשִׁיב (answers/returns) • שִׁיבָה (return) • שׁוֹבָב (mischievous/wayward)',
      matchTerms: ['שב', 'ושב', 'שובו', 'שובי', 'ישוב', 'וישוב', 'תשובה', 'תשובתו', 'לשב', 'לשבים', 'השב']
    },
    'נ–ת–ן': {
      key: 'נ–ת–ן',
      headword: 'נוֹתֵן / לָתֵת',
      root: 'נ–ת–ן',
      core: 'To give, grant, place, or allow. (Weak root: initial נ drops in לָתֵת and מַתָּנָה!)',
      biblical: '“נוֹתֵן לֶחֶם לְכָל בָּשָׂר” (Psalm 136:25) — “Who gives bread to all flesh.”',
      daily: ['תֵּן לִי (ten li) — give me', 'מַתָּנָה (matanah) — gift', 'נְתִינָה (netinah) — giving'],
      related: 'מַתָּנָה (gift) • נְתִינָה (giving) • מַתָּן (giving, as in Matan Torah) • נָתִין (subject)',
      matchTerms: ['נתן', 'נותן', 'נותנין', 'ונותנין', 'ונותנן', 'שנותנים', 'לתת', 'לתן', 'יתן', 'יתנו', 'תתן', 'שיתן']
    },
    'ל–ק–ח': {
      key: 'ל–ק–ח',
      headword: 'לוֹקֵחַ / לָקַחַת',
      root: 'ל–ק–ח',
      core: 'To take, fetch, acquire, marry (in halachah), or receive. (Like נ–ת–ן, initial ל drops in לָקַחַת / יִקַּח!)',
      biblical: '“כִּי לֶקַח טוֹב נָתַתִּי לָכֶם” (Proverbs 4:2) — “For I have given you a good teaching.”',
      daily: ['לָקַחַת (lakachat) — to take', 'לָקוֹחַ (lakoach) — customer / client', 'לֶקַח (lekach) — lesson learned / honey cake'],
      related: 'לֶקַח (lesson) • לָקוֹחַ (client) • מִקָּח (purchase) • מֶלְקָחַיִם (tongs)',
      matchTerms: ['לקח', 'לוקח', 'לקחת', 'יקח', 'לקחו', 'ללקוח']
    },
    'מ–צ–א': {
      key: 'מ–צ–א',
      headword: 'מוֹצֵא / לִמְצֹא',
      root: 'מ–צ–א',
      core: 'To find, discover, exist (נִמְצָא), or reach/attain.',
      biblical: '“יְגַעְתָּ וּמָצָאתָ תַּאֲמִין” (Megillah 6b) — “If you labored and found, believe it.”',
      daily: ['מְצִיאָה (metzi’ah) — bargain / find', 'מְצִיאוּת (metzi’ut) — reality / existence', 'נִמְצָא (nimtza) — is located / found'],
      related: 'מְצִיאוּת (reality) • מְצִיאָה (find/bargain) • מַמְצִיא (inventor) • הַמְצָאָה (invention)',
      matchTerms: ['מצא', 'מצאתי', 'מוצא', 'נמצא', 'נמצאו', 'נמצאים', 'נמצאת', 'שנמצא', 'להמצאות', 'הנמצאים', 'תמצא']
    },
    'ע–ש–ה': {
      key: 'ע–ש–ה',
      headword: 'עוֹשֶׂה / מַעֲשֶׂה',
      root: 'ע–שׂ–ה',
      core: 'To do, make, perform, fulfill, or act. One of the most frequent verbs in all of Hebrew.',
      biblical: '“נַעֲשֶׂה וְנִשְׁמָע” (Exodus 24:7) — “We will do and we will listen.”',
      daily: ['מַה אַתָּה עוֹשֶׂה? — what are you doing?', 'מַעֲשֶׂה טוֹב — a good deed', 'עֲשִׂיָּה (asiyah) — action / doing'],
      related: 'מַעֲשֶׂה / מַעֲשִׂים (deed/s) • עֲשִׂיָּה (doing) • מַעֲשִׂי (practical) • נַעֲשֶׂה (done/made)',
      matchTerms: ['עשה', 'עושה', 'עושין', 'עשו', 'עשיתי', 'עשית', 'לעשות', 'לעשותו', 'לעשתם', 'לעשותם', 'יעשה', 'יעשהו', 'יעשו', 'ועושה', 'ועשיתי', 'שעושה', 'שעושים', 'שיעשו', 'מעשה', 'מעשים', 'מעשיו', 'מעשיהם', 'נעשית', 'להעשות', 'תעשם', 'תעשה']
    },
    'ק–ר–א': {
      key: 'ק–ר–א',
      headword: 'קוֹרֵא / לִקְרֹא',
      root: 'ק–ר–א',
      core: 'To read, call out, name, summon, or invite. (Also מִקְרָא = Scripture / Written Torah.)',
      biblical: '“קְרִיאַת שְׁמַע” — reciting Shema; “מִקְרָא קֹדֶשׁ” (Leviticus 23:2) — holy convocation.',
      daily: ['אֵיךְ קוֹרְאִים לְךָ? — what is your name?', 'קְרִיאָה (kri’ah) — reading', 'לִקְרֹא סֵפֶר — to read a book'],
      related: 'קְרִיאָה (reading/call) • מִקְרָא (Scripture) • קוֹרֵא (reader) • נִקְרָא (is called)',
      matchTerms: ['קרא', 'קראו', 'קראנו', 'קורא', 'קורין', 'לקרא', 'לקרות', 'יקרא', 'נקרא', 'נקראו', 'נקראים', 'נקראת', 'הנקרא', 'שנקרא', 'שנקראו', 'שנקראת', 'שקרא', 'קריאה', 'ואקרא']
    },
    'ש–נ–ה': {
      key: 'ש–נ–ה',
      headword: 'שׁוֹנֶה / לִשְׁנוֹת',
      root: 'ש–נ–ה',
      core: 'To repeat, review, or teach the Oral Torah by heart.',
      biblical: 'In Chazal: “שׁוֹנֶה הֲלָכוֹת” — reviewing and teaching the Oral Law.',
      daily: ['מִשְׁנָה (Mishnah) — oral teaching learned by repetition', 'שִׁנּוּי (shinuy) — change (related sense of the root)'],
      related: 'מִשְׁנָה (Mishnah) • שׁוֹנֶה (reviews / different) • שִׁנּוּי (change)',
      matchTerms: ['השונה', 'שונין', 'ושונין', 'ששונין', 'אשנה']
    },
    'כ–ת–ב': {
      key: 'כ–ת–ב',
      headword: 'כָּתוּב / לִכְתֹּב',
      root: 'כ–ת–ב',
      core: 'To write, inscribe, record. In Jewish study: תּוֹרָה שֶׁבִּכְתָב (Written Torah) and כְּתוּבִים (Writings).',
      biblical: '“וְכָתַבְתָּם עַל מְזֻזוֹת בֵּיתֶךָ” (Deuteronomy 6:9) — “And you shall write them on the doorposts of your house.”',
      daily: ['לִכְתֹּב מִכְתָּב — to write a letter', 'כְּתֹבֶת (ktovet) — address', 'מִכְתָּב (michtav) — letter / note'],
      related: 'כְּתָב (writing/script) • כָּתוּב (written / verse) • מִכְתָּב (letter) • כְּתִיבָה (writing)',
      matchTerms: ['כתב', 'כתוב', 'לכתב', 'שבכתב', 'כתיבת', 'לכתוב', 'כותב', 'כתיבה']
    },
    'ז–כ–ר': {
      key: 'ז–כ–ר',
      headword: 'זוֹכֵר / לִזְכֹּר',
      root: 'ז–כ–ר',
      core: 'To remember, recall, mention (הִזְכִּיר), or keep in mind. (Also זָכָר = male.)',
      biblical: '“זָכוֹר אֶת יוֹם הַשַּׁבָּת” (Exodus 20:8) — “Remember the Sabbath day.”',
      daily: ['זִכָּרוֹן (zikaron) — memory', 'לְהַזְכִּיר (lehazkir) — to remind / mention', 'מַזְכִּיר (mazkir) — secretary / reminds'],
      related: 'זִכָּרוֹן (memory) • זֵכֶר (remembrance) • אַזְכָּרָה (memorial) • מַזְכִּיר (reminds/mentions)',
      matchTerms: ['זוכר', 'זוכרים', 'הזכיר', 'המזכיר', 'ומזכיר', 'מזכירין', 'יזכיר', 'שיזכיר', 'שמזכיר', 'תזכרנו', 'לזכור', 'זכרונם']
    },
    'ב–ט–ל': {
      key: 'ב–ט–ל',
      headword: 'בִּטּוּל / לְבַטֵּל',
      root: 'ב–ט–ל',
      core: 'To cancel, nullify, stop, neglect, or be idle. In Torah study, בִּטּוּל תּוֹרָה = wasting time that could be spent learning.',
      biblical: 'Ecclesiastes 12:3 — “וּבָטְלוּ הַטֹּחֲנוֹת” (“and the grinders cease”).',
      daily: ['לְבַטֵּל תּוֹר (levatel tor) — to cancel an appointment', 'בַּטָּלָה (batalah) — idleness / unemployment', 'בָּטֵל (batel) — null / void'],
      related: 'בִּטּוּל (cancellation/neglect) • בַּטָּלָה (idleness) • מְבֻטָּל (canceled)',
      matchTerms: ['בטל', 'לבטל', 'לבטולם', 'מבטלין', 'המבטל', 'יבטל', 'יבטלו', 'ובטל', 'ביטול']
    },
    'י–ר–ה': {
      key: 'י–ר–ה',
      headword: 'מוֹרֶה / הוֹרָאָה',
      root: 'י–ר–ה',
      core: 'To teach, guide, point the way, issue a halachic ruling (הוֹרָאָה), or shoot/aim. (Same root as תּוֹרָה — “instruction/guidance”!)',
      biblical: '“וְלֹא יִכָּנֵף עוֹד מוֹרֶיךָ” (Isaiah 30:20) — “Your teachers shall no longer be hidden.”',
      daily: ['מוֹרֶה / מוֹרָה (moreh/morah) — teacher', 'הוֹרָאוֹת (hora’ot) — instructions', 'תּוֹרָה (Torah) — instruction / law'],
      related: 'תּוֹרָה (Torah) • מוֹרֶה (teacher) • הוֹרָאָה (ruling/instruction) • מוֹרָשָׁה (heritage)',
      matchTerms: ['מורה', 'המורה', 'ומורה', 'ומורי', 'להורות', 'ולהורות', 'להוראה', 'שהורונו', 'הוראה']
    },
    'מ–ח–ל': {
      key: 'מ–ח–ל',
      headword: 'מוֹחֵל / מְחִילָה',
      root: 'מ–ח–ל',
      core: 'To forgive, pardon, or waive a debt/honor/right (מְחִילָה).',
      biblical: 'Purely Rabbinic Hebrew (not in Tanach, which uses ס–ל–ח and כ–פ–ר).',
      daily: ['מְחִילָה / סְלִיחָה — pardon me / excuse me', 'אֲנִי מוֹחֵל לְךָ — I forgive you', 'לִמְחֹל עַל כְּבוֹד — to waive one’s honor'],
      related: 'מְחִילָה (forgiveness/waiver) • מָחוּל (forgiven) • מוֹחֵל (forgives/waives)',
      matchTerms: ['מחל', 'מחלו', 'מוחל', 'מחול', 'מחילה', 'למחל', 'נמחל', 'נמחלין', 'שימחל', 'שמחל', 'שמוחלים', 'שמוחלין']
    },
    'כ–ע–ס': {
      key: 'כ–ע–ס',
      headword: 'כַּעַס / כּוֹעֵס',
      root: 'כ–ע–ס',
      core: 'Anger, vexation, rage, or provoking someone to anger.',
      biblical: '“כַּעַס בְּחֵיק כְּסִילִים יָנוּחַ” (Ecclesiastes 7:9) — “Anger rests in the bosom of fools.”',
      daily: ['לִכְעֹס עַל (lich’os al) — to be angry at', 'כַּעְסָן (ka’asan) — short-tempered person', 'לְהַכְעִיס (lehach’is) — to annoy/provoke'],
      related: 'כַּעַס (anger) • כּוֹעֵס (angry) • מַכְעִיס (provokes) • כַּעְסָן (irritable)',
      matchTerms: ['כעס', 'כעסו', 'כעסוני', 'כועס', 'הכועס', 'יכעס', 'מכעסים', 'המכעיסים']
    },
    'ג–ד–ל': {
      key: 'ג–ד–ל',
      headword: 'גָּדוֹל / לְגַדֵּל',
      root: 'ג–ד–ל',
      core: 'To be large, great, grow up, raise/exalt, or aggrandize oneself (לְהִתְגַּדֵּל).',
      biblical: '“ה׳ גָּדוֹל וּמְהֻלָּל מְאֹד” (Psalm 48:2) — “Hashem is great and greatly praised.”',
      daily: ['גָּדוֹל (gadol) — big / great', 'גְּדֻלָּה (gedulah) — greatness', 'לְגַדֵּל יְלָדִים — to raise children'],
      related: 'גָּדוֹל (big/great) • גֹּדֶל (size) • גְּדֻלָּה (greatness) • מִגְדָּל (tower)',
      matchTerms: ['גדול', 'גדולה', 'גדולי', 'גדולים', 'גדלה', 'גדלתו', 'יגדיל', 'כשיגדל', 'להתגדל']
    },
    'ק–ט–ן': {
      key: 'ק–ט–ן',
      headword: 'קָטָן / קְטַנִּים',
      root: 'ק–ט–ן',
      core: 'Small, young, minor (in halachah, under bar/bat mitzvah age), or humble.',
      biblical: '“קָטֹנְתִּי מִכֹּל הַחֲסָדִים” (Genesis 32:11) — “I am unworthy/too small for all the kindnesses.”',
      daily: ['קָטָן (katan) — small / little', 'קְטַנָּה (ketanah) — small (f.)', 'קַטְנוּת (katnut) — smallness / immaturity'],
      related: 'קָטָן (minor/small) • קַטְנוּת (minority/smallness) • לְהַקְטִין (to make smaller / shrink)',
      matchTerms: ['קטן', 'קטנה', 'קטנים', 'הקטנים', 'קטנות']
    },
    'ז–ק–ן': {
      key: 'ז–ק–ן',
      headword: 'זָקֵן / זְקֵנִים',
      root: 'ז–ק–ן',
      core: 'Old, elderly, elder/sage (in Chazal, זָקֵן often means “one who has acquired wisdom,” זֶה שֶׁקָּנָה חָכְמָה!). Also זָקָן = beard.',
      biblical: '“וְהָדַרְתָּ פְּנֵי זָקֵן” (Leviticus 19:32) — “And you shall honor the face of an elder.”',
      daily: ['זִקְנָה (ziknah) — old age', 'זָקָן (zakan) — beard', 'סַבָּא וְסַבְתָּא זְקֵנִים — elderly grandparents'],
      related: 'זִקְנָה (old age) • זְקֵנוּת (old age) • זָקָן (beard) • לְהִזְדַּקֵּן (to grow old)',
      matchTerms: ['זקן', 'זקנים', 'הזקנים', 'וזקנים', 'לזקנים', 'בזקנה', 'זקנותו']
    },
    'ר–ב–ה': {
      key: 'ר–ב–ה',
      headword: 'הַרְבֵּה / לְהַרְבּוֹת',
      root: 'ר–ב–ה',
      core: 'Many, much, to increase or multiply.',
      biblical: '“פְּרוּ וּרְבוּ” (Genesis 1:28) — “Be fruitful and multiply.”',
      daily: ['הַרְבֵּה (harbeh) — a lot / many', 'לְהַרְבּוֹת (leharbot) — to increase', 'רֹב (rov) — majority'],
      related: 'הַרְבֵּה (much/many) • רֹב (majority) • רַבִּים (many/public) • רִבּוּי (plural/increase)',
      matchTerms: ['רבים', 'הרבה', 'הרבו', 'הרבית', 'מרבה', 'המרבה', 'המרבים', 'ירבה']
    },
    'ח–ב–ר': {
      key: 'ח–ב–ר',
      headword: 'חָבֵר / חַבְרוּתָא',
      root: 'ח–ב–ר',
      core: 'To join, connect, compose (a book — מְחַבֵּר), or be a friend/colleague/study partner.',
      biblical: '“חָבֵר אָנִי לְכָל אֲשֶׁר יְרֵאוּךָ” (Psalm 119:63) — “I am a friend to all who fear You.”',
      daily: ['חָבֵר / חֲבֵרָה (chaver/chaverah) — friend', 'חַבְרוּת (chaverut) — friendship', 'חֶבְרָה (chevrah) — company / society'],
      related: 'חָבֵר (friend/fellow scholar) • חִבּוּר (composition/essay) • מְחַבֵּר (author) • תַּחְבּוּרָה (transportation — connecting!)',
      matchTerms: ['חבר', 'חברו', 'וחבריו']
    },
    'ז–כ–ה': {
      key: 'ז–כ–ה',
      headword: 'זוֹכֶה / לִזְכּוֹת',
      root: 'ז–כ–ה',
      core: 'To merit, be worthy, win, acquit, or be pure/clear.',
      biblical: '“בַּמֶּה יְזַכֶּה נַעַר אֶת אָרְחוֹ” (Psalm 119:9) — “How shall a youth keep his path pure?”',
      daily: ['זְכוּת (zechut) — right / merit / privilege', 'לִזְכּוֹת בִּפְרָס — to win a prize', 'זַכַּאי (zakai) — innocent / entitled'],
      related: 'זְכוּת (merit/right) • זַכַּאי (innocent/worthy) • זַךְ (pure/clear)',
      matchTerms: ['זכה', 'זוכה', 'לזכות', 'זכות', 'זכאי']
    },
    'ח–ט–א': {
      key: 'ח–ט–א',
      headword: 'חֵטְא / לַחֲטֹא',
      root: 'ח–ט–א',
      core: 'To sin, err, or literally “miss the mark” (like an archer missing the target!).',
      biblical: '“אִם לֹא תֵיטִיב לַפֶּתַח חַטָּאת רֹבֵץ” (Genesis 4:7) — “If you do not do good, sin crouches at the door.”',
      daily: ['חֵטְא (chet) — sin / mistake', 'חוֹטֵא (chote) — sinner', 'חַטָּאת (chatat) — sin-offering'],
      related: 'חֵטְא (sin) • חוֹטֵא (sinner) • חַטָּאוֹת (sins) • לְהִתְחַטֵּא (to purify oneself)',
      matchTerms: ['חטא', 'חטאה', 'חטאו', 'חטאות', 'חטאיו', 'חטאנו', 'חטאת', 'חטאתי', 'חטאתם', 'וחטא', 'וחטאתי', 'החוטא', 'החוטאים', 'שחטא', 'כשחטא', 'מחטאו']
    },
    'א–ה–ב': {
      key: 'א–ה–ב',
      headword: 'אַהֲבָה / לֶאֱהֹב',
      root: 'א–ה–ב',
      core: 'To love, cherish, care deeply for, or be devoted to.',
      biblical: '“וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ” (Leviticus 19:18) — “And you shall love your neighbor as yourself.”',
      daily: ['אֲנִי אוֹהֵב / אוֹהֶבֶת — I love / like', 'אַהֲבָה (ahavah) — love', 'אָהוּב (ahuv) — beloved'],
      related: 'אַהֲבָה (love) • אוֹהֵב (lover/friend) • אָהוּב (beloved) • אֲהָדָה (sympathy/support)',
      matchTerms: ['אהב', 'אהבה', 'ואהבת', 'לאהב', 'לאהבו', 'לאהבתו', 'באהבתו', 'אוהב', 'ואהביו', 'ואוהבים']
    },
    'שׂ–נ–א': {
      key: 'שׂ–נ–א',
      headword: 'שׂוֹנֵא / שִׂנְאָה',
      root: 'שׂ–נ–א',
      core: 'To hate, detest, or be an enemy (שׂוֹנֵא).',
      biblical: '“לֹא תִשְׂנָא אֶת אָחִיךָ בִּלְבָבֶךָ” (Leviticus 19:17) — “Do not hate your brother in your heart.”',
      daily: ['שִׂנְאַת חִנָּם — baseless hatred', 'שָׂנוּא (sanu) — hated', 'לִשְׂנֹא (lisno) — to hate'],
      related: 'שִׂנְאָה (hatred) • שׂוֹנֵא (enemy/hater) • שָׂנוּא (hated)',
      matchTerms: ['שנא', 'ושנא', 'שונאים', 'ושונאים', 'לשנואתן', 'שנאה']
    },
    'ח–ל–ק': {
      key: 'ח–ל–ק',
      headword: 'חֵלֶק / מַחֲלֹקֶת',
      root: 'ח–ל–ק',
      core: 'To divide, share, distribute — and also to disagree/dispute (חוֹלֵק, מַחֲלֹקֶת).',
      biblical: '“חֵלֶק כְּחֵלֶק יֹאכֵלוּ” (Deuteronomy 18:8) — “They shall eat equal portions.”',
      daily: ['חֵלֶק (chelek) — part / portion', 'מַחֲלֹקֶת (machloket) — dispute / disagreement', 'לְחַלֵּק (lechalek) — to share / divide'],
      related: 'חֵלֶק (portion/part) • חֲלֻקָּה (division) • מַחֲלֹקֶת (dispute) • חָלָק (smooth)',
      matchTerms: ['חלק', 'חלקו', 'חלקים', 'חולק', 'חולקין', 'החולק', 'כחולק', 'מחלקת', 'המחלקת', 'למחלקות', 'נחלק']
    },
    'ע–ב–ר': {
      key: 'ע–ב–ר',
      headword: 'עוֹבֵר / עֲבֵרָה',
      root: 'ע–ב–ר',
      core: 'To pass over, cross (hence עִבְרִי = Hebrew, “one from across the river”!), or cross a boundary (עֲבֵרָה = transgression).',
      biblical: '“לֹא תַעֲבֹר” — “do not transgress / cross.”',
      daily: ['עִבְרִית (Ivrit) — Hebrew language', 'לַעֲבֹר (la’avor) — to pass / cross / move', 'מַעֲבָר (ma’avar) — passage / crossing'],
      related: 'עֲבֵרָה (transgression) • מַעֲבָר (crossing) • עָבָר (past tense!) • עִבְרִי (Hebrew)',
      matchTerms: ['עובר', 'שיעבר', 'בעברה', 'בעברות', 'עברות', 'העברות', 'ועברתו', 'ועברתן']
    },
    'ש–מ–ר': {
      key: 'ש–מ–ר',
      headword: 'שׁוֹמֵר / לִשְׁמֹר',
      root: 'ש–מ–ר',
      core: 'To guard, watch over, protect, preserve, or keep/observe (mitzvot, Shabbat).',
      biblical: '“וּשְׁמַרְתֶּם לַעֲשֹׂתָם” (Deuteronomy 5:1) — “and observe to do them.”',
      daily: ['שׁוֹמֵר (shomer) — guard / watches over', 'שְׁמִירָה (shemirah) — guarding / keeping', 'תִּשְׁמֹר עַל עַצְמְךָ — take care of yourself'],
      related: 'שׁוֹמֵר (guardian) • שְׁמִירָה (protection/observance) • מִשְׁמֶרֶת (watch/shift)',
      matchTerms: ['שמר', 'שמרה', 'שמירת', 'ושמרתם', 'ישמרו', 'השומרים']
    },
    'נ–ה–ג': {
      key: 'נ–ה–ג',
      headword: 'מִנְהָג / לִנְהֹג',
      root: 'נ–ה–ג',
      core: 'To act, practice, conduct oneself, or follow an established custom (מִנְהָג).',
      biblical: '“וַיִּנְהַג אֶת הַצֹּאן” (Exodus 3:1) — “He led the flock.”',
      daily: ['נַהָג (nahag) — driver', 'מִנְהָג (minhag) — custom / tradition', 'הִתְנַהֲגוּת (hitnahagut) — behavior'],
      related: 'מִנְהָג (custom) • מַנְהִיג (leader) • הַנְהָגָה (leadership/conduct) • נַהָג (driver)',
      matchTerms: ['נהג', 'נהגו', 'ונהג', 'לנהג', 'שינהג', 'מנהג', 'המנהג', 'ושנוהגין']
    },
    'י–צ–א': {
      key: 'י–צ–א',
      headword: 'יוֹצֵא / לָצֵאת',
      root: 'י–צ–א',
      core: 'To go out, exit, come forth, or fulfill an obligation (יוֹצֵא יְדֵי חוֹבָה). In Hif’il (הוֹצִיא): to bring out, take out, or deduce.',
      biblical: '“מִמִּצְרַיִם הוֹצִיא ה׳” — “Hashem brought us out of Egypt.”',
      daily: ['יְצִיאָה (yetzi’ah) — exit', 'הוֹצָאָה (hotza’ah) — expense / publishing', 'יוֹצֵא (yotzei) — goes out / turns out'],
      related: 'יְצִיאָה (exit/Exodus) • מוֹצָא (origin) • הוֹצָאָה (expense/edition) • יוֹצֵא דֹּפֶן (exceptional)',
      matchTerms: ['יצא', 'יוצא', 'יוצאין', 'והוציא', 'הוציא', 'שהוצאתנו', 'שיוציא', 'ויוצא', 'ויוציא', 'שיצאה', 'מוציאין', 'כצאת']
    },
    'ב–ו–א': {
      key: 'ב–ו–א',
      headword: 'בָּא / מֵבִיא',
      root: 'ב–ו–א',
      core: 'To come, arrive, enter — and in Hif’il (הֵבִיא / מֵבִיא): to bring, lead to, or cite (a proof/verse).',
      biblical: '“וַיָּבֹא מֹשֶׁה” — “And Moshe came.”',
      daily: ['בּוֹא! (bo!) — come!', 'בָּרוּךְ הַבָּא — welcome!', 'לְהָבִיא (lehavi) — to bring'],
      related: 'בּוֹא (coming) • מָבוֹא (introduction/entry) • מֵבִיא (brings) • תְּבוּאָה (produce/grain)',
      matchTerms: ['בא', 'באים', 'הבאין', 'יבוא', 'שיבוא', 'שיבואו', 'כשיבואו', 'מביא', 'מביאו', 'הביא', 'המביאין', 'שמביאין']
    },
    'ש–ת–ק': {
      key: 'ש–ת–ק',
      headword: 'שְׁתִיקָה / לִשְׁתֹּק',
      root: 'ש–ת–ק',
      core: 'To be silent, keep quiet, calm down. Chazal: “סְיָג לַחָכְמָה שְׁתִיקָה” (silence is a fence for wisdom).',
      biblical: '“וַיִּשְׁתְּקוּ הַמַּיִם” (Psalm 107:30) — “and the waters grew silent.”',
      daily: ['שְׁתִיקָה (shetikah) — silence', 'שֶׁקֶט / שָׁתֵק — quiet!', 'לִשְׁתֹּק (lishtok) — to stay quiet'],
      related: 'שְׁתִיקָה (silence) • שַׁתְקָן (quiet/taciturn person)',
      matchTerms: ['שתיקה', 'בשתיקה', 'ושתיקה']
    },
    'א–ס–ר': {
      key: 'א–ס–ר',
      headword: 'אָסוּר / אִסּוּר',
      root: 'א–ס–ר',
      core: 'To bind, tie, forbid, or prohibit (אָסוּר = forbidden / not allowed, opposite of מֻתָּר!).',
      biblical: '“לֶאְסֹר אִסָּר עַל נַפְשָׁהּ” (Numbers 30:3) — “to bind an obligation upon herself.”',
      daily: ['אָסוּר לְעַשֵּׁן — no smoking / forbidden to smoke', 'אִסּוּר (isur) — prohibition', 'אָסִיר (asir) — prisoner'],
      related: 'אִסּוּר (prohibition) • אָסִיר (prisoner) • מַאֲסָר (imprisonment)',
      matchTerms: ['אסור', 'אסורה', 'באסורו', 'איסור']
    },
    'נ–ת–ר': {
      key: 'נ–ת–ר',
      headword: 'מֻתָּר / לְהַתִּיר',
      root: 'נ–ת–ר',
      core: 'To untie, release, loosen — and in halachah, to permit/allow (מֻתָּר, הֶתֵּר). Initial נ drops in מֻתָּר / לְהַתִּיר!',
      biblical: '“מַתִּיר אֲסוּרִים” (Psalm 146:7) — “Who releases the bound.”',
      daily: ['מֻתָּר (mutar) — allowed / permitted', 'הֶתֵּר (heter) — permission / permit', 'הַתָּרַת נְדָרִים — annulling vows'],
      related: 'מֻתָּר (permitted) • הֶתֵּר (permission) • הַתָּרָה (release/annulment)',
      matchTerms: ['מתר', 'מתיר', 'מתירים', 'מתירין', 'ומתירין', 'להתיר', 'להתירו', 'ויתיר', 'ויתירו', 'התירוהו']
    },
    'פ–ר–נ–ס': {
      key: 'פ–ר–נ–ס',
      headword: 'פַּרְנָסָה / לְהִתְפַּרְנֵס',
      root: 'פ–ר–נ–ס',
      core: 'To provide livelihood, sustain, support, or serve as a community leader (פַּרְנָס). (4-letter Rabbinic root!)',
      biblical: 'Rabbinic/Aramaic root (classic in Chazal, Birkat HaMazon, and Mishneh Torah).',
      daily: ['פַּרְנָסָה טוֹבָה — good livelihood', 'לְהִתְפַּרְנֵס (lehitparnes) — to make a living', 'מְפַרְנֵס (mefarnes) — breadwinner / sustains'],
      related: 'פַּרְנָסָה (livelihood) • פַּרְנָס (community leader) • מְפַרְנֵס (provider)',
      matchTerms: ['פרנס', 'פרנסתו', 'פרנסנו', 'מתפרנס', 'ויתפרנס', 'מפרנס']
    },
    'צ–ד–ק': {
      key: 'צ–ד–ק',
      headword: 'צֶדֶק / צְדָקָה',
      root: 'צ–ד–ק',
      core: 'Justice, righteousness, fairness, and charity (צְדָקָה — giving to the poor is an act of justice, not just pity!).',
      biblical: '“צֶדֶק צֶדֶק תִּרְדֹּף” (Deuteronomy 16:20) — “Justice, justice shall you pursue.”',
      daily: ['אַתָּה צוֹדֵק! (ata tzodek!) — you’re right!', 'צְדָקָה (tzedakah) — charity', 'צַדִּיק (tzaddik) — righteous person'],
      related: 'צַדִּיק (righteous) • צְדָקָה (charity) • צֶדֶק (justice) • הַצְדָּקָה (justification)',
      matchTerms: ['צדק', 'צדקו', 'צדקה', 'הצדקה', 'צדיק', 'לצדיק', 'הצדיקים']
    },
    'ר–ש–ע': {
      key: 'ר–ש–ע',
      headword: 'רָשָׁע / רִשְׁעָה',
      root: 'ר–ש–ע',
      core: 'Wicked, guilty, unjust, morally corrupt (the opposite of צַדִּיק).',
      biblical: '“אַל תִּתְחַבֵּר לָרָשָׁע” (Pirkei Avot 1:7) — “Do not associate with a wicked person.”',
      daily: ['רִשְׁעוּת (rish’ut) — wickedness / cruelty', 'מְרֻשָּׁע (merusha) — evil / wicked'],
      related: 'רָשָׁע (wicked person) • רֶשַׁע (wickedness) • מִרְשַׁעַת (wicked woman)',
      matchTerms: ['רשע', 'הרשע', 'רשעו', 'רשעת', 'מרשעו']
    },
    'מ–ו–ת': {
      key: 'מ–ו–ת',
      headword: 'מֵת / מָוֶת',
      root: 'מ–ו–ת',
      core: 'To die, death, dying, or dead. (Hollow root: the ו drops in מֵת / מָתָה.)',
      biblical: '“כִּי עַד יוֹם מוֹתוֹ” — “until the day of his death.”',
      daily: ['מָוֶת (mavet) — death', 'מִיתָה (mitah) — death / execution', 'לָמוּת (lamut) — to die'],
      related: 'מָוֶת (death) • מִיתָה (death/capital punishment) • מֵת (dead) • תְּמֻתָה (mortality)',
      matchTerms: ['מת', 'מתה', 'ומת', 'מות', 'מותו', 'מותם', 'ימות', 'שימות', 'וכשימות', 'מיתה', 'המיתה', 'ומיתה', 'מיתות', 'ומיתות', 'מיתת', 'מיתתו', 'המתים', 'כמת', 'במיתתן']
    },
    'ח–י–ה': {
      key: 'ח–י–ה',
      headword: 'חַי / חַיִּים',
      root: 'ח–י–ה',
      core: 'To live, be alive, survive, or revive/restore to life.',
      biblical: '“וְחַי בָּהֶם” (Leviticus 18:5) — “and you shall live by them.”',
      daily: ['לְחַיִּים! (lechayim!) — to life! / cheers!', 'חַיָּה (chayah) — animal / living creature', 'מְחַיֶּה (mechayeh) — refreshing / gives life'],
      related: 'חַיִּים (life) • חַיָּה (living creature) • תְּחִיָּה (revival) • חִיּוּנִי (vital/essential)',
      matchTerms: ['חי', 'חיי', 'חייו', 'חייך', 'חייהם', 'וחיי', 'לחיי', 'כחיי', 'תחיה']
    },
    'ע–ל–ה': {
      key: 'ע–ל–ה',
      headword: 'עוֹלֶה / לַעֲלוֹת',
      root: 'ע–ל–ה',
      core: 'To go up, ascend, or rise.',
      biblical: '“מִי יַעֲלֶה בְּהַר ה׳” (Psalm 24:3) — “Who may ascend the mountain of Hashem?”',
      daily: ['עֲלִיָּה (aliyah) — ascent / moving to Israel', 'מַעֲלִית (ma’alit) — elevator!', 'לְמַעְלָה (lema’alah) — upstairs / above'],
      related: 'עֲלִיָּה (ascent) • מַעֲלָה (virtue/level/step) • לְמַעְלָה (above) • מַעֲלִית (elevator)',
      matchTerms: ['עולה', 'יעלה', 'שעלתה', 'עליה']
    },
    'ד–י–ן': {
      key: 'ד–י–ן',
      headword: 'דִּין / דַּיָּן',
      root: 'ד–י–ן',
      core: 'Law, judgment, legal ruling, or court case.',
      biblical: '“דִּין אֱמֶת שְׁפֹטוּ” (Zechariah 7:9) — “Judge with true justice.”',
      daily: ['בֵּית דִּין (beit din) — rabbinical court', 'עוֹרֵךְ דִּין (orech din) — lawyer', 'צֶדֶק וָדִין — justice and law'],
      related: 'דִּין (law/judgment) • דַּיָּן (judge) • מְדִינָה (state/province) • נִדּוֹן (judged/discussed)',
      matchTerms: ['דין', 'דינו', 'דיני', 'דינים', 'נדון']
    },
    'ס–מ–ך': {
      key: 'ס–מ–ך',
      headword: 'סְמִיכָה / לִסְמֹךְ',
      root: 'ס–מ–ך',
      core: 'To lean on, rely upon, support, place hands on (ordain a rabbi — סְמִיכָה), or be right next to.',
      biblical: '“וַיִּסְמֹךְ אֶת יָדָיו עָלָיו” (Numbers 27:23) — “and he laid his hands upon him.”',
      daily: ['סָמוּךְ לְ (samuch le-) — close to / next to', 'לִסְמֹךְ עַל (lismoch al) — to rely on / trust', 'סְמִיכָה (semichah) — rabbinic ordination'],
      related: 'סְמִיכָה (ordination) • סָמוּךְ (adjacent) • סְמִיכוּת (proximity / construct state!)',
      matchTerms: ['סמך', 'נסמך', 'לסמכו', 'סמיכה', 'סמוך']
    },
    'פ–ס–ק': {
      key: 'פ–ס–ק',
      headword: 'פּוֹסֵק / לְהַפְסִיק',
      root: 'פ–ס–ק',
      core: 'To stop, interrupt, break off, or issue a halachic decision (פּוֹסֵק).',
      biblical: 'Rabbinic root; also the source of פָּסוּק (verse) and פִּסְקָה (paragraph).',
      daily: ['הַפְסָקָה (hafsaqah) — break / recess', 'לְהַפְסִיק (lehafsik) — to stop', 'פְּסַק דִּין — court ruling'],
      related: 'פָּסוּק (verse) • פִּסְקָה (paragraph) • הֶפְסֵק (stop/interruption) • פּוֹסֵק (halachic decisor)',
      matchTerms: ['פסק', 'הפסק', 'פוסק', 'מפסיק', 'יפסיק']
    },
    'ג–מ–ר': {
      key: 'ג–מ–ר',
      headword: 'גְּמָרָא / לִגְמֹר',
      root: 'ג–מ–ר',
      core: 'To complete, finish, conclude, or master in full (hence גְּמָרָא — completion/Talmud!).',
      biblical: '“ה׳ יִגְמֹר בַּעֲדִי” (Psalm 138:8) — “Hashem will complete it on my behalf.”',
      daily: ['גָּמַרְתִּי! (gamarti!) — I finished!', 'גְּמַר חֲתִימָה טוֹבָה — may you be sealed well', 'גָּמוּר (gamur) — completely done'],
      related: 'גְּמָרָא (Gemara/Talmud) • גָּמוּר (complete/final) • גְּמָר (final/conclusion)',
      matchTerms: ['גמר', 'גומרין', 'לגמר', 'שגמר', 'גמורה', 'גמרא']
    },
    'ד–ר–ש': {
      key: 'ד–ר–ש',
      headword: 'מִדְרָשׁ / לִדְרֹשׁ',
      root: 'ד–ר–ש',
      core: 'To seek, inquire, demand, or expound Scripture (דְּרָשָׁה / מִדְרָשׁ).',
      biblical: '“כִּי עֶזְרָא הֵכִין לְבָבוֹ לִדְרוֹשׁ אֶת תּוֹרַת ה׳” (Ezra 7:10) — “to seek/expound the Torah of Hashem.”',
      daily: ['דְּרָשָׁה (derashah) — sermon / speech', 'נִדְרָשׁ (nidrash) — required', 'מִדְרָשׁ (midrash) — exposition'],
      related: 'מִדְרָשׁ (Midrash) • דְּרָשָׁה (sermon) • דְּרִישָׁה (demand/request) • דּוֹרֵשׁ (expounds/seeks)',
      matchTerms: ['דרש', 'דרשו', 'לדרש', 'תדרש', 'ודורש', 'מדרש', 'ומדרש', 'למדרש']
    },
    'ע–י–ן': {
      key: 'ע–י–ן',
      headword: 'עַיִן / עֵינַיִם',
      root: 'ע–י–ן',
      core: 'Eye or sight.',
      biblical: '“לְעֵינֵי כָל יִשְׂרָאֵל” (Deuteronomy 34:12) — “in the eyes/sight of all Israel.”',
      daily: ['עַיִן טוֹבָה — generous outlook', 'מַעְיָן (ma’ayan) — spring / fountain', 'עִיּוּן (iyun) — deep look / study'],
      related: 'עַיִן / עֵינַיִם (eye/s) • עִיּוּן (in-depth study) • מַעְיָן (spring)',
      matchTerms: ['עין', 'עיני', 'עיניו', 'לעיניו', 'מעיניו']
    },
    'ס–פ–ר': {
      key: 'ס–פ–ר',
      headword: 'סֵפֶר / סְפָרִים',
      root: 'ס–פ–ר',
      core: 'Book or scroll.',
      biblical: '“וַיִּקְרְאוּ בַסֵּפֶר בְּתוֹרַת הָאֱלֹהִים” (Nehemiah 8:8) — “And they read from the book, from the Torah of God.”',
      daily: ['סֵפֶר (sefer) — book', 'סִפְרִיָּה (sifriyah) — library', 'סִפּוּר (sipur) — story'],
      related: 'סֵפֶר (book) • סוֹפֵר (scribe/author) • סִפְרִיָּה (library) • מִסְפָּר (number)',
      matchTerms: ['ספר', 'ספרים']
    },
    'ת–ר–ג–ם': {
      key: 'ת–ר–ג–ם',
      headword: 'תַּרְגּוּם / מְתַרְגֵּם',
      root: 'ת–ר–ג–ם',
      core: 'To translate, interpret, or explain in another language (4-letter root).',
      biblical: 'Ezra 4:7 — “מְתֻרְגָּם אֲרָמִית” (“translated into Aramaic”).',
      daily: ['תַּרְגּוּם (targum) — translation', 'מְתֻרְגְּמָן (meturgeman) — interpreter', 'לְתַרְגֵּם (letargem) — to translate'],
      related: 'תַּרְגּוּם (translation) • מְתַרְגֵּם (translator) • מְתֻרְגָּם (translated)',
      matchTerms: ['תרגם', 'מתרגם', 'המתרגם', 'והמתרגם', 'למתרגם', 'מתרגמן', 'המתרגמן', 'למתרגמן', 'תרגום']
    },
    'ל–ש–ן': {
      key: 'ל–ש–ן',
      headword: 'לָשׁוֹן / לְשׁוֹנוֹת',
      root: 'ל–ש–ן',
      core: 'Tongue, language, wording, or expression (as in שַׁעַר הַלָּשׁוֹן — Gate of Language!).',
      biblical: '“לְשׁוֹן הַקֹּדֶשׁ” — the Holy Tongue (Hebrew).',
      daily: ['בִּלְשׁוֹן עִבְרִית — in the Hebrew language', 'לָשׁוֹן הָרָע — slander / evil speech', 'בַּלְשָׁן (balshan) — linguist'],
      related: 'לָשׁוֹן (tongue/language) • בַּלְשָׁן (linguist) • מִלּוֹן (dictionary, from מִלָּה)',
      matchTerms: ['לשון', 'לשונך', 'בלשון']
    },
    'פ–ת–ח': {
      key: 'פ–ת–ח',
      headword: 'פֶּתַח / לִפְתֹּחַ',
      root: 'פ–ת–ח',
      core: 'To open, unlock, begin, or create a doorway/entrance (פֶּתַח).',
      biblical: '“פְּתַח לִי אֲחֹתִי” (Song of Songs 5:2) — “Open for me, my sister.”',
      daily: ['פָּתוּחַ (patuach) — open', 'מַפְתֵּחַ (mafteach) — key!', 'פְּתִיחָה (petichah) — opening'],
      related: 'פֶּתַח (doorway/opening) • מַפְתֵּחַ (key) • פְּתִיחָה (opening) • מְפַתֵּחַ (develops)',
      matchTerms: ['פתח', 'הפתחים', 'לפתחן', 'יפתח', 'פותח', 'פתוח']
    },
    'כ–נ–ס': {
      key: 'כ–נ–ס',
      headword: 'נִכְנָס / לְהִכָּנֵס',
      root: 'כ–נ–ס',
      core: 'To enter, gather together, assemble, or bring in (הִכְנִיס).',
      biblical: '“כּוֹנֵס כַּנֵּד מֵי הַיָּם” (Psalm 33:7) — “He gathers the waters of the sea.”',
      daily: ['כְּנִיסָה (kenisah) — entrance', 'בֵּית כְּנֶסֶת — synagogue (“house of gathering”)', 'כֶּנֶס (kenes) — conference'],
      related: 'כְּנִיסָה (entrance) • כְּנֶסֶת (assembly/parliament) • הַכְנָסַת אוֹרְחִים (hospitality)',
      matchTerms: ['כנס', 'נכנס', 'ונכנסים', 'יכנס', 'שיכנסו', 'כשיכנס', 'מכניסים', 'מכניסין', 'מתכנסין', 'כנסיות']
    },
    'פ–ר–ש': {
      key: 'פ–ר–ש',
      headword: 'פֵּרוּשׁ / לְפָרֵשׁ',
      root: 'פ–ר–ש',
      core: 'To explain, interpret, or state explicitly (מְפֹרָשׁ).',
      biblical: '“וַיִּקְרְאוּ בַסֵּפֶר... מְפֹרָשׁ” (Nehemiah 8:8) — “and they read from the book clearly/explained.”',
      daily: ['פֵּרוּשׁ (perush) — meaning / commentary', 'מְפֹרָשׁ (meforash) — explicit / clear', 'לְפָרֵשׁ — to explain'],
      related: 'פֵּרוּשׁ (explanation/commentary) • מְפֹרָשׁ (explicit) • פָּרָשָׁה (Torah portion)',
      matchTerms: ['מפרש', 'פרוש']
    },
    'ב–ר–ר': {
      key: 'ב–ר–ר',
      headword: 'בָּרוּר / לְבָרֵר',
      root: 'ב–ר–ר',
      core: 'To clarify, verify, sort out, or choose clearly (בָּרוּר = clear/certain).',
      biblical: '“בּוֹרֵר” — sorting/selecting.',
      daily: ['בָּרוּר! (barur!) — of course! / clear!', 'לְבָרֵר (levarer) — to check / find out', 'בֵּרוּר (berur) — clarification'],
      related: 'בָּרוּר (clear) • בֵּרוּר (clarification) • בְּרֵרָה (choice/option)',
      matchTerms: ['ברר', 'יתברר', 'שיתברר', 'שנתברר']
    },
    'ר–ח–ק': {
      key: 'ר–ח–ק',
      headword: 'רָחוֹק / לְהִתְרַחֵק',
      root: 'ר–ח–ק',
      core: 'To be far, distant, keep away from, or remove far off.',
      biblical: '“מִדְּבַר שֶׁקֶר תִּרְחָק” (Exodus 23:7) — “Distance yourself from a false matter.”',
      daily: ['רָחוֹק מִפֹּה — far from here', 'מֶרְחָק (merchak) — distance', 'מֵרָחוֹק — from afar'],
      related: 'רָחוֹק (far) • מֶרְחָק (distance) • הִתְרַחֲקוּת (distancing)',
      matchTerms: ['רחוק', 'מרחוק', 'הרחוקות', 'יתרחק', 'ויתרחק', 'להתרחק', 'שיתרחק', 'ירחיק', 'נתרחק']
    },
    'ק–ר–ב': {
      key: 'ק–ר–ב',
      headword: 'קָרוֹב / לְהִתְקָרֵב',
      root: 'ק–ר–ב',
      core: 'Near, close, or to approach / draw close.',
      biblical: '“קָרוֹב ה׳ לְכָל קֹרְאָיו” (Psalm 145:18) — “Hashem is near to all who call upon Him.”',
      daily: ['קָרוֹב (karov) — near / relative', 'בְּקָרוֹב (bekarov) — soon', 'הִתְקָרְבוּת — drawing closer'],
      related: 'קָרוֹב (near/relative) • קָרְבָּן (offering) • בְּקָרוֹב (soon)',
      matchTerms: ['קרוב', 'קרובה', 'משיקרב', 'בתקרבת']
    },
    'ש–ו–ה': {
      key: 'ש–ו–ה',
      headword: 'שָׁוֶה / לְהַשְׁווֹת',
      root: 'ש–ו–ה',
      core: 'To be equal, equivalent, worth, or compare one thing to another.',
      biblical: '“שִׁוִּיתִי ה׳ לְנֶגְדִּי תָמִיד” (Psalm 16:8) — “I have set Hashem before me always.”',
      daily: ['שָׁוֶה (shaveh) — equal / worth it!', 'שִׁוְיוֹן (shivyon) — equality', 'הַשְׁוָאָה (hashva’ah) — comparison'],
      related: 'שָׁוֶה (equal/worth) • שִׁוְיוֹן (equality) • הַשְׁוָאָה (comparison)',
      matchTerms: ['שוה', 'שוים', 'שוין', 'השוין', 'ואשוה']
    },
    'מ–ד–ד': {
      key: 'מ–ד–ד',
      headword: 'מִדָּה / לִמְדֹּד',
      root: 'מ–ד–ד',
      core: 'To measure, dimension, standard — and in Mussar/ethics, a **character trait** (מִדָּה)!',
      biblical: '“בַּמִּדָּה שֶׁאָדָם מוֹדֵד בָּהּ מוֹדְדִין לוֹ” (Sotah 1:7) — “With the measure a person uses, it is measured back to him.”',
      daily: ['מִדּוֹת טוֹבוֹת — good character traits', 'מְדִידָה (medidah) — measurement', 'מַד (mad) — meter / uniform'],
      related: 'מִדָּה / מִדּוֹת (measure/traits) • מְדִידָה (measuring) • מָדוּד (measured)',
      matchTerms: ['מדה', 'מדת', 'ומדת', 'במדה', 'מדות']
    },
    'ד–ק–ד–ק': {
      key: 'ד–ק–ד–ק',
      headword: 'דִּקְדּוּק / לְדַקְדֵּק',
      root: 'ד–ק–ד–ק',
      core: 'To be exact, meticulous, fine, scrutinize carefully — and Hebrew **grammar** (דִּקְדּוּק)!',
      biblical: 'From דַּק (fine/thin/subtle), as in “קוֹל דְּמָמָה דַקָּה” (1 Kings 19:12).',
      daily: ['דִּקְדּוּק (dikduk) — grammar / precision', 'מְדֻקְדָּק (medukdak) — meticulous / exact', 'לְדַקְדֵּק (ledakdek) — to be careful about details'],
      related: 'דִּקְדּוּק (grammar/exactness) • דַּק (thin/minute) • דַּקָּה (minute!)',
      matchTerms: ['דקדק', 'מדקדק', 'בדקדוק', 'ולדקדק', 'דקות']
    },
    'כ–ו–ן': {
      key: 'כ–ו–ן',
      headword: 'כַּוָּנָה / לְכַוֵּן',
      root: 'כ–ו–ן',
      core: 'To direct, aim, intend, establish firmly (נָכוֹן = correct/firm), or pray with focus (כַּוָּנָה).',
      biblical: '“הָכֵן לִקְרַאת אֱלֹהֶיךָ” (Amos 4:12) — “Prepare to meet your God.”',
      daily: ['נָכוֹן! (nachon!) — correct! / true!', 'כַּוָּנָה (kavvanah) — intention / focus', 'לְהָכִין (lehachin) — to prepare'],
      related: 'כַּוָּנָה (intention) • נָכוֹן (right/correct) • כִּוּוּן (direction) • הֲכָנָה (preparation)',
      matchTerms: ['ויכון', 'ומתכון']
    },
    'ח–ש–ב': {
      key: 'ח–ש–ב',
      headword: 'מַחֲשָׁבָה / לַחְשֹׁב',
      root: 'ח–ש–ב',
      core: 'To think, consider, calculate, value, or regard as important (חָשׁוּב).',
      biblical: '“וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה” (Genesis 15:6) — “And He counted it to him as righteousness.”',
      daily: ['מַה אַתָּה חוֹשֵׁב? — what do you think?', 'חָשׁוּב (chashuv) — important', 'מַחְשֵׁב (machshev) — computer!'],
      related: 'מַחֲשָׁבָה (thought) • חָשׁוּב (important) • חֶשְׁבּוֹן (math/account/bill) • מַחְשֵׁב (computer)',
      matchTerms: ['חשב', 'מחשבה', 'וכשמחשב', 'ממחשבתו']
    },
    'צ–ע–ר': {
      key: 'צ–ע–ר',
      headword: 'צַעַר / מְצַעֵר',
      root: 'צ–ע–ר',
      core: 'Pain, sorrow, distress, grief, or causing anguish to someone.',
      biblical: 'In Rabbinic Hebrew: צַעַר בַּעֲלֵי חַיִּים (preventing pain to living creatures).',
      daily: ['אֲנִי מִצְטַעֵר (ani mitzta’er) — I am sorry!', 'צַעַר (tza’ar) — sorrow / grief', 'לְצַעֲרִי — unfortunately'],
      related: 'צַעַר (pain/sorrow) • מִצְטַעֵר (sorry) • מְצַעֵר (distressing)',
      matchTerms: ['צער', 'בצער', 'הצער', 'ומצער']
    },
    'שׂ–מ–ח': {
      key: 'שׂ–מ–ח',
      headword: 'שִׂמְחָה / שָׂמֵחַ',
      root: 'שׂ–מ–ח',
      core: 'Joy, gladness, happiness, celebration.',
      biblical: '“וְשָׂמַחְתָּ בְּחַגֶּךָ” (Deuteronomy 16:14) — “And you shall rejoice on your festival.”',
      daily: ['חַג שָׂמֵחַ! (chag sameach!) — Happy Holiday!', 'בְּשִׂמְחָה! — gladly / with joy!', 'שִׂמְחָה (simchah) — happy occasion / joy'],
      related: 'שִׂמְחָה (joy) • שָׂמֵחַ (happy) • מְשַׂמֵּחַ (gladdening)',
      matchTerms: ['שמח', 'שמחה', 'בשמחה', 'ושמחים', 'ישמח']
    },
    'ב–ו–ש': {
      key: 'ב–ו–ש',
      headword: 'בּוּשָׁה / לְהִתְבַּיֵּשׁ',
      root: 'ב–ו–ש',
      core: 'Shame, embarrassment, bashfulness, or modesty (בַּיְשָׁן — Chazal: “לֹא הַבַּיְשָׁן לָמֵד”, a bashful person cannot learn!).',
      biblical: '“לֹא תֵבוֹשׁ וְלֹא תִכָּלֵם” — “you shall not be ashamed nor humiliated.”',
      daily: ['בּוּשָׁה (bushah) — shame / embarrassment', 'בַּיְשָׁן (bayshan) — shy / bashful', 'אַל תִּתְבַּיֵּשׁ — don’t be shy!'],
      related: 'בּוּשָׁה (shame) • בַּיְשָׁן (shy) • לְבַיֵּשׁ (to embarrass)',
      matchTerms: ['בוש', 'הבישן', 'יתביש', 'נתביש', 'נבוש']
    },
    'כ–ל–ם': {
      key: 'כ–ל–ם',
      headword: 'לְהַכְלִים / נִכְלָם',
      root: 'כ–ל–ם',
      core: 'To humiliate, put to shame, disgrace publicly.',
      biblical: '“וְלֹא תִכָּלֵם לְעוֹלָם וָעֶד” (Isaiah 45:17) — “and never be humiliated forever.”',
      daily: ['כְּלִמָּה (kelimah) — humiliation / shame', 'לְהַכְלִים (lehachlim) — to shame/humiliate'],
      related: 'כְּלִמָּה (shame/reproach) • נִכְלָם (humiliated)',
      matchTerms: ['נכלם', 'ולהכלימן', 'כלמה']
    },
    'ר–ג–ז': {
      key: 'ר–ג–ז',
      headword: 'רֹגֶז / לִרְגֹּז',
      root: 'ר–ג–ז',
      core: 'Anger, agitation, trembling, or getting upset.',
      biblical: '“אַל תִּרְגְּזוּ בַּדָּרֶךְ” (Genesis 45:24) — “Do not quarrel/get agitated on the way.”',
      daily: ['לְהַרְגִּיז (lehargiz) — to annoy / make angry', 'רֹגֶז (rogez) — anger / irritation', 'רָגִיז (ragiz) — grumpy / irritable'],
      related: 'רֹגֶז (anger) • מַרְגִּיז (annoying) • רוֹגֵז (angry)',
      matchTerms: ['רגז', 'ורגז', 'וירגז', 'לרגז']
    },
    'ק–ש–ה': {
      key: 'ק–ש–ה',
      headword: 'קָשֶׁה / קֹשִׁי',
      root: 'ק–ש–ה',
      core: 'Hard, difficult, or severe.',
      biblical: '“עַם קְשֵׁה עֹרֶף” (Exodus 32:9) — “a stiff-necked people.”',
      daily: ['קָשֶׁה (kasheh) — hard / difficult', 'קֹשִׁי (koshi) — difficulty', 'קֻשְׁיָא (kushya) — a tough question'],
      related: 'קָשֶׁה (hard) • קֹשִׁי (difficulty) • קֻשְׁיָא (objection/question)',
      matchTerms: ['קשה', 'קשי']
    },
    'נ–ו–ח': {
      key: 'נ–ו–ח',
      headword: 'לָנוּחַ / נַחַת',
      root: 'נ–ו–ח',
      core: 'To rest, be calm, or act gently (בְּנַחַת).',
      biblical: '“וַיָּנַח בַּיּוֹם הַשְּׁבִיעִי” (Exodus 20:11) — “and He rested on the seventh day.”',
      daily: ['מְנוּחָה (menuchah) — rest', 'בְּנַחַת (benachat) — calmly / gently'],
      related: 'מְנוּחָה (rest) • נַחַת (calmness/serenity) • נֹחַ (comfortable)',
      matchTerms: ['נוח', 'וינוח', 'בנחת', 'ונחת']
    },
    'ר–פ–א': {
      key: 'ר–פ–א',
      headword: 'רְפוּאָה / לְרַפֵּא',
      root: 'ר–פ–א',
      core: 'To heal, cure, or restore health (רוֹפֵא = physician / doctor).',
      biblical: '“רְפָאֵנוּ ה׳ וְנֵרָפֵא” (Jeremiah 17:14) — “Heal us, Hashem, and we will be healed.”',
      daily: ['רְפוּאָה שְׁלֵמָה! — a complete recovery!', 'רוֹפֵא (rofe) — doctor', 'מִרְפָּאָה (mirpa’ah) — clinic'],
      related: 'רְפוּאָה (healing/medicine) • רוֹפֵא (doctor) • מַרְפֵּא (remedy)',
      matchTerms: ['רפואה', 'רפואתם', 'רופאי', 'לרפא', 'וירפאו']
    },
    'ח–ז–ר': {
      key: 'ח–ז–ר',
      headword: 'חוֹזֵר / לַחְזֹר',
      root: 'ח–ז–ר',
      core: 'To return, go back, repeat/review material, or go around begging (מְחַזֵּר עַל הַפְּתָחִים).',
      biblical: 'Rabbinic Hebrew (core term for reviewing Torah study and returning in teshuvah).',
      daily: ['לַחְזֹר הַבַּיְתָה — to return home', 'חֲזָרָה (chazarah) — review / rehearsal', 'חוֹזֵר (chozer) — returns / repeats'],
      related: 'חֲזָרָה (repetition/review) • הַחְזָרָה (return/refund) • מַחְזוֹר (cycle / holiday prayer book)',
      matchTerms: ['חזר', 'חוזר', 'וחוזר', 'יחזר', 'ויחזר', 'שיחזר', 'שיחזרו', 'אחזר', 'מחזר', 'ומחזר', 'מחזירין', 'ומחזירים', 'יחזיר', 'יחזירו']
    },
    'מ–נ–ע': {
      key: 'מ–נ–ע',
      headword: 'מוֹנֵעַ / לִמְנֹעַ',
      root: 'מ–נ–ע',
      core: 'To prevent, withhold, hold back, or refrain from.',
      biblical: '“אַל תִּמְנַע טוֹב מִבְּעָלָיו” (Proverbs 3:27) — “Do not withhold good from those who deserve it.”',
      daily: ['לִמְנֹעַ (limnoa) — to prevent', 'מְנִיעָה (meni’ah) — prevention / obstacle', 'נִמְנָע (nimna) — refrains / abstains'],
      related: 'מְנִיעָה (prevention) • מַעֲצוֹר / מֶנַע (deterrent)',
      matchTerms: ['מונע', 'המונע', 'מנע']
    },
    'ע–ז–ב': {
      key: 'ע–ז–ב',
      headword: 'עוֹזֵב / לַעֲזֹב',
      root: 'ע–ז–ב',
      core: 'To leave, forsake, abandon, or let go.',
      biblical: '“כִּי לֶקַח טוֹב נָתַתִּי לָכֶם תּוֹרָתִי אַל תַּעֲזֹבוּ” (Proverbs 4:2) — “Do not forsake My Torah.”',
      daily: ['לַעֲזֹב (la’azov) — to leave', 'עֲזֹב! (azov!) — leave it / drop it!'],
      related: 'עֲזִיבָה (departure/leaving) • עָזוּב (abandoned)',
      matchTerms: ['עזב', 'ועזב', 'יעזב', 'שיעזב', 'העזבים']
    },
    'כ–ש–ל': {
      key: 'כ–ש–ל',
      headword: 'מִכְשׁוֹל / לְהִכָּשֵׁל',
      root: 'כ–ש–ל',
      core: 'To stumble, trip, fail, or cause someone else to stumble spiritually (לִפְנֵי עִוֵּר לֹא תִתֵּן מִכְשֹׁל).',
      biblical: '“וְלִפְנֵי עִוֵּר לֹא תִתֵּן מִכְשֹׁל” (Leviticus 19:14) — “Do not place a stumbling block before the blind.”',
      daily: ['לְהִכָּשֵׁל (lehikashel) — to fail (a test)', 'כִּשָּׁלוֹן (kishalon) — failure', 'מִכְשׁוֹל (michshol) — obstacle'],
      related: 'מִכְשׁוֹל (obstacle/stumbling block) • כִּשָּׁלוֹן (failure) • מַכְשִׁיל (causes to stumble)',
      matchTerms: ['כשל', 'וכשלת', 'שכשל', 'יכשל', 'המכשיל', 'מכשולות', 'מכשלון']
    },
    'נ–שׂ–א': {
      key: 'נ–שׂ–א',
      headword: 'נוֹשֵׂא / לָשֵׂאת',
      root: 'נ–שׂ–א',
      core: 'To lift, carry, bear, or marry (לָשֵׂאת אִשָּׁה).',
      biblical: '“לְעוֹלָם יִלְמַד אָדָם תּוֹרָה וְאַחַר כָּךְ יִשָּׂא אִשָּׁה” (Rambam, Talmud Torah 1:5).',
      daily: ['נִשּׂוּאִין (nisu’in) — marriage', 'נוֹשֵׂא (noseh) — carries / topic'],
      related: 'נִשּׂוּאִין (marriage) • נָשִׂיא (leader/president) • מַשָּׂא (burden)',
      matchTerms: ['נשא', 'ישא', 'נשוי', 'נושאים', 'נושאין', 'שנשאו']
    },
    'שׂ–י–ם': {
      key: 'שׂ–י–ם',
      headword: 'שָׂם / לָשִׂים',
      root: 'שׂ–י–ם',
      core: 'To put, place, set, appoint, or pay attention (שִׂים לֵב).',
      biblical: '“וְשַׂמְתֶּם אֶת דְּבָרַי אֵלֶּה עַל לְבַבְכֶם” (Deuteronomy 11:18) — “Place these words upon your heart.”',
      daily: ['שִׂים לֵב! (sim lev!) — pay attention!', 'לָשִׂים (lasim) — to put/place', 'תְּשׂוּמַת לֵב — attention'],
      related: 'תְּשׂוּמַת לֵב (attention) • מֵשִׂים (places/appoints)',
      matchTerms: ['ישים', 'שישים', 'המשים']
    },
    'י–כ–ל': {
      key: 'י–כ–ל',
      headword: 'יָכוֹל / יְכֹלֶת',
      root: 'י–כ–ל',
      core: 'To be able, capable, can, or prevail over.',
      biblical: '“אִם יוּכַל אִישׁ לִמְנוֹת” (Genesis 13:16) — “If a person can count.”',
      daily: ['אֲנִי יָכוֹל (ani yachol) — I can', 'יְכֹלֶת (yecholet) — ability / capability'],
      related: 'יָכוֹל (can/able) • יְכֹלֶת (ability)',
      matchTerms: ['יכול', 'יכולה', 'יכולין', 'יכולים', 'שיכולים']
    },
    'צ–ר–ך': {
      key: 'צ–ר–ך',
      headword: 'צָרִיךְ / צֹרֶךְ',
      root: 'צ–ר–ך',
      core: 'To need, must, require; or a need/necessity (צֹרֶךְ).',
      biblical: 'Rabbinic Hebrew (very frequent in Rambam, liturgy, and everyday Hebrew).',
      daily: ['אֲנִי צָרִיךְ (ani tzarich) — I need / have to', 'צָרְכֵי הַצִּבּוּר — community needs', 'אֵין צֹרֶךְ — no need'],
      related: 'צֹרֶךְ / צְרָכִים (need/s) • צָרִיךְ (must/need) • מִצְטָרֵךְ (needy)',
      matchTerms: ['צריך', 'צריכין', 'צרך', 'צרכו', 'לצרך', 'בצרכי', 'תצריכנו']
    },
    'ר–צ–ה': {
      key: 'ר–צ–ה',
      headword: 'רוֹצֶה / רָצוֹן',
      root: 'ר–צ–ה',
      core: 'To want, desire, wish, or appease/reconcile (Pi’el: לְרַצּוֹת).',
      biblical: '“וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן” (Psalm 145:16) — “satisfying every living thing with favor.”',
      daily: ['אֲנִי רוֹצֶה (ani rotzeh) — I want', 'רָצוֹן טוֹב — goodwill', 'מְרֻצֶּה (merutzeh) — satisfied/pleased'],
      related: 'רָצוֹן (will/desire/favor) • מְרֻצֶּה (pleased) • נִתְרַצָּה (was appeased)',
      matchTerms: ['רצה', 'רוצה', 'שירצה', 'לרצות', 'לרצותו', 'וירצהו', 'נתרצה', 'רצון', 'רצונך']
    },
    'ח–פ–ץ': {
      key: 'ח–פ–ץ',
      headword: 'חֵפֶץ / חָפֵץ',
      root: 'ח–פ–ץ',
      core: 'To desire, delight in, wish for — and also an **object/item** (חֵפֶץ).',
      biblical: '“וּבְתוֹרָתוֹ חֶפְצוֹ” (Psalm 1:2) — “in His Torah is his delight.”',
      daily: ['חֵפֶץ (chefetz) — item / object', 'מְחוֹז חֶפְצֵנוּ — our desired destination'],
      related: 'חֵפֶץ (object/desire) • חָפֵץ (desiring)',
      matchTerms: ['חפץ', 'חפצה', 'חפצנו']
    },
    'א–ב–ד': {
      key: 'א–ב–ד',
      headword: 'אֲבֵדָה / לְאַבֵּד',
      root: 'א–ב–ד',
      core: 'To be lost, perish, destroy, or lose an object (אֲבֵדָה = lost item).',
      biblical: '“הָשֵׁב תְּשִׁיבֵם... כָּל אֲבֵדַת אָחִיךָ” (Deuteronomy 22:1–3) — “return every lost item of your brother.”',
      daily: ['הֲשָׁבַת אֲבֵדָה — returning a lost item', 'אִבּוּד (ibud) — loss', 'אָבַדְתִּי! — I got lost!'],
      related: 'אֲבֵדָה (lost item) • אָבְדָן (loss/ruin) • מְאַבֵּד (loses/destroys)',
      matchTerms: ['אבדת', 'אבדתו', 'ואבדת', 'יאבד', 'מאבד']
    },
    'מ–כ–ר': {
      key: 'מ–כ–ר',
      headword: 'מוֹכֵר / לִמְכֹּר',
      root: 'מ–כ–ר',
      core: 'To sell, trade away, or hand over for money.',
      biblical: '“וְכִי תִמְכְּרוּ מִמְכָּר לַעֲמִיתֶךָ” (Leviticus 25:14) — “When you sell something to your neighbor.”',
      daily: ['מְכִירָה (mechirah) — sale', 'מוֹכֵר (mocher) — seller / shopkeeper', 'מָכוּר (machur) — sold'],
      related: 'מוֹכֵר (seller) • מְכִירָה (sale) • מִמְכָּר (merchandise)',
      matchTerms: ['מכר', 'מוכר', 'המוכר', 'למכר', 'למכרן', 'ימכר', 'שימכר']
    },
    'ק–נ–ה': {
      key: 'ק–נ–ה',
      headword: 'קוֹנֶה / לִקְנוֹת',
      root: 'ק–נ–ה',
      core: 'To buy, purchase, or acquire (including acquiring wisdom, friends, or Torah — קְנֵה לְךָ חָבֵר!).',
      biblical: '“עֲשֵׂה לְךָ רַב וּקְנֵה לְךָ חָבֵר” (Pirkei Avot 1:6) — “Make for yourself a teacher and acquire a friend.”',
      daily: ['קְנִיּוֹת (keniyot) — shopping', 'קַנְיוֹן (kanyon) — shopping mall!', 'קִנְיָן (kinyan) — acquisition / property'],
      related: 'קִנְיָן (acquisition) • קְנִיָּה (purchase) • קוֹנֶה (buyer)',
      matchTerms: ['קנה', 'שקנה', 'שיקנה', 'שאקנה', 'קניין', 'קנין']
    },
    'ב–ק–ש': {
      key: 'ב–ק–ש',
      headword: 'מְבַקֵּשׁ / בַּקָּשָׁה',
      root: 'ב–ק–ש',
      core: 'To seek, search for, ask for, or request politely (בְּבַקָּשָׁה).',
      biblical: '“בַּקֵּשׁ שָׁלוֹם וְרָדְפֵהוּ” (Psalm 34:15) — “Seek peace and pursue it.”',
      daily: ['בְּבַקָּשָׁה (bevakashah) — please / you’re welcome!', 'בַּקָּשָׁה (bakashah) — request'],
      related: 'בַּקָּשָׁה (request) • מְבַקֵּשׁ (asks/seeks)',
      matchTerms: ['בקש', 'מבקשים', 'ומבקשין', 'יבקשו', 'שיבקש', 'נבקש']
    },
    'ד–מ–ה': {
      key: 'ד–מ–ה',
      headword: 'דוֹמֶה / לְדַמּוֹת',
      root: 'ד–מ–ה',
      core: 'To resemble, be similar to, compare one thing to another, or imagine (דִּמְיוֹן).',
      biblical: '“וִידַמֶּה דָּבָר לְדָבָר” (Rambam, Talmud Torah 1:11) — “and compare one matter to another.”',
      daily: ['דִּמְיוֹן (dimyon) — imagination / similarity', 'לְדַמּוֹת (ledamot) — to compare', 'דֻּגְמָא / דְּמוּת — figure / likeness'],
      related: 'דְּמוּת (image/likeness) • דִּמְיוֹן (imagination) • דוֹמֶה (similar)',
      matchTerms: ['דמה', 'דומה', 'וידמה', 'מדמה', 'ולהדמות', 'תדמיוני']
    },
    'י–ס–ד': {
      key: 'י–ס–ד',
      headword: 'יְסוֹד / יְסוֹדוֹת',
      root: 'י–ס–ד',
      core: 'Foundation, fundamental principle, or to establish/found.',
      biblical: '“יְסוֹד הַיְּסוֹדוֹת” (Rambam, Yesodei HaTorah 1:1) — “the foundation of all foundations.”',
      daily: ['בֵּית סֵפֶר יְסוֹדִי — elementary school', 'יְסוֹדִי (yesodi) — thorough / basic', 'מְיַסֵּד (meyased) — founder'],
      related: 'יְסוֹד / יְסוֹדוֹת (foundation/s) • יְסוֹדִי (fundamental) • מְיַסֵּד (founder)',
      matchTerms: ['יסוד', 'יסודי', 'היסודות', 'יסודם']
    },
    'ט–ו–ב': {
      key: 'ט–ו–ב',
      headword: 'טוֹב / לְהֵיטִיב',
      root: 'ט–ו–ב',
      core: 'Good, goodness, kindness — and in Hif’il (הֵיטִיב / מֵטִיב / יֵיטִיב): to do good or bestow goodness.',
      biblical: '“הוֹדוּ לַה׳ כִּי טוֹב” (Psalm 118:1) — “Give thanks to Hashem, for He is good.”',
      daily: ['טוֹב מְאֹד! (tov me’od!) — very good!', 'הַטּוֹב וְהַמֵּטִיב — Who is good and does good', 'הֲטָבָה (hatavah) — benefit / perk'],
      related: 'טוֹב / טוֹבָה (good / goodness) • מֵטִיב (does good) • הֲטָבָה (benefit)',
      matchTerms: ['טוב', 'טובה', 'הטוב', 'הטובה', 'בטובו', 'ובטובו', 'היטיב', 'מטיב', 'והמטיב', 'ייטיב']
    },
    'א–כ–ל': {
      key: 'א–כ–ל',
      headword: 'אוֹכֵל / לֶאֱכֹל',
      root: 'א–כ–ל',
      core: 'To eat, consume, or feed.',
      biblical: '“וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ” (Deuteronomy 8:10) — “And you shall eat, be satisfied, and bless.”',
      daily: ['לֶאֱכֹל (le’echol) — to eat', 'אֹכֶל (ochel) — food', 'אֲכִילָה (achilah) — eating'],
      related: 'אֹכֶל (food) • אֲכִילָה (eating) • מַאֲכָל (dish/food)',
      matchTerms: ['אכל', 'ואכלת', 'יאכל', 'לאכל', 'אכילה', 'אכילת', 'אוכלתו']
    },
    'ב–נ–ה': {
      key: 'ב–נ–ה',
      headword: 'בּוֹנֶה / לִבְנוֹת',
      root: 'ב–נ–ה',
      core: 'To build, construct, or rebuild (e.g., Jerusalem).',
      biblical: '“בּוֹנֵה יְרוּשָׁלַיִם ה׳” (Psalm 147:2) — “Hashem rebuilds Jerusalem.”',
      daily: ['בִּנְיָן (binyan) — building / verb pattern', 'לִבְנוֹת (livnot) — to build', 'בְּנִיָּה (beniyah) — construction'],
      related: 'בִּנְיָן (building/structure) • בַּנַּאי (builder) • מִבְנֶה (structure)',
      matchTerms: ['בנה', 'בונה', 'ובנה', 'בנין']
    },
    'ג–א–ל': {
      key: 'ג–א–ל',
      headword: 'גּוֹאֵל / גְּאֻלָּה',
      root: 'ג–א–ל',
      core: 'To redeem, rescue, liberate, or deliver from exile/bondage.',
      biblical: '“גֹּאֲלֵנוּ ה׳ צְבָאוֹת שְׁמוֹ” (Isaiah 47:4) — “Our Redeemer, Hashem of Hosts is His Name.”',
      daily: ['גְּאֻלָּה (ge’ulah) — redemption', 'גּוֹאֵל (go’el) — redeemer / savior'],
      related: 'גְּאֻלָּה (redemption) • גּוֹאֵל (redeemer)',
      matchTerms: ['גואלנו', 'גואל', 'גאולה', 'לגאל']
    },
    'ג–מ–ל': {
      key: 'ג–מ–ל',
      headword: 'גּוֹמֵל / לִגְמֹל',
      root: 'ג–מ–ל',
      core: 'To bestow kindness, repay, deal generously with (also in Birkat HaGomel).',
      biblical: '“כִּי גָמַל עָלָי” (Psalm 13:6) — “for He has dealt bountifully with me.”',
      daily: ['גְּמִילוּת חֲסָדִים — acts of loving-kindness', 'בִּרְכַּת הַגּוֹמֵל — blessing of thanksgiving after danger'],
      related: 'גְּמוּל (reward/repayment) • גּוֹמֵל (bestower) • תַּגְמוּל (compensation)',
      matchTerms: ['גמלנו', 'גומלנו', 'יגמלנו', 'גומל']
    },
    'י–צ–ר': {
      key: 'י–צ–ר',
      headword: 'יוֹצֵר / לִיצֹר',
      root: 'י–צ–ר',
      core: 'To form, fashion, shape, or create (like a potter shaping clay — יוֹצֵר = Maker / Creator).',
      biblical: '“וַיִּיצֶר ה׳ אֱלֹהִים אֶת הָאָדָם” (Genesis 2:7) — “And Hashem God formed the human.”',
      daily: ['יְצִירָה (yetzirah) — creation / artwork', 'יַצְרָן (yatzran) — manufacturer', 'יְצִירָתִי (yetzirati) — creative'],
      related: 'יְצִירָה (creation/work) • יוֹצֵר (maker/creator) • יַצְרָן (producer)',
      matchTerms: ['יוצרנו', 'היוצר', 'יוצר']
    },
    'ק–ד–ש': {
      key: 'ק–ד–ש',
      headword: 'קָדוֹשׁ / לְקַדֵּשׁ',
      root: 'ק–ד–ש',
      core: 'Holy, sacred, set apart for God, or to sanctify/dedicate.',
      biblical: '“קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ ה׳ צְבָאוֹת” (Isaiah 6:3) — “Holy, holy, holy is Hashem of Hosts.”',
      daily: ['קִדּוּשׁ (kiddush) — sanctification over wine', 'קְדֻשָּׁה (kedushah) — holiness', 'בֵּית הַמִּקְדָּשׁ — the Holy Temple'],
      related: 'קְדֻשָּׁה (holiness) • קֹדֶשׁ (sacredness) • מִקְדָּשׁ (sanctuary/Temple)',
      matchTerms: ['קדוש', 'הקדוש', 'והקדוש', 'הקדושה', 'הקדש', 'קדושנו', 'קדושים', 'קדש', 'וקדוש', 'וקדשת', 'ויקדש', 'המקדש', 'מקדשת']
    },
    'מ–ל–ך': {
      key: 'מ–ל–ך',
      headword: 'מֶלֶךְ / מַלְכוּת',
      root: 'מ–ל–ך',
      core: 'King, royalty, sovereignty, kingdom, or to reign.',
      biblical: '“ה׳ מָלָךְ גֵּאוּת לָבֵשׁ” (Psalm 93:1) — “Hashem reigns, robed in majesty.”',
      daily: ['מֶלֶךְ (melech) — king', 'מַלְכָּה (malkah) — queen', 'מַלְכוּת (malchut) — kingdom / sovereignty'],
      related: 'מַלְכָּה (queen) • מַלְכוּת (kingdom) • מְלוּכָה (monarchy) • מַמְלָכָה (kingdom)',
      matchTerms: ['מלך', 'המלך', 'מלכנו', 'מלכות', 'מלכים', 'ימלכו']
    },
    'נ–ח–ל': {
      key: 'נ–ח–ל',
      headword: 'נַחֲלָה / לְהַנְחִיל',
      root: 'נ–ח–ל',
      core: 'To inherit, possess as a heritage — and in Hif’il (הִנְחִיל): to bequeath or give as an everlasting inheritance.',
      biblical: '“עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה” (Birkat HaMazon) — “that You bequeathed to our ancestors a desirable land.”',
      daily: ['נַחֲלָה (nachalah) — heritage / estate', 'לְהַנְחִיל (lehanchil) — to pass down / bequeath'],
      related: 'נַחֲלָה (inheritance/heritage) • נֹחַל (inheritor)',
      matchTerms: ['שהנחלת', 'ינחלו', 'נחלה']
    },
    'ח–ת–ם': {
      key: 'ח–ת–ם',
      headword: 'חָתַם / חֲתִימָה',
      root: 'ח–ת–ם',
      core: 'To seal, sign, stamp, or conclude (e.g., signing a document or sealing a covenant).',
      biblical: '“וְעַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ” (Birkat HaMazon) — “and for Your covenant that You sealed in our flesh.”',
      daily: ['חֲתִימָה (chatimah) — signature', 'חוֹתָם (chotam) — seal / stamp', 'לַחְתֹּם (lachtom) — to sign'],
      related: 'חֲתִימָה (signature) • חוֹתָם / חוֹתֶמֶת (seal/stamp) • מַחְתִּים (stamps)',
      matchTerms: ['שחתמת', 'חתם', 'חותם', 'חתימה']
    },
    'ר–ע–ה': {
      key: 'ר–ע–ה',
      headword: 'רוֹעֶה / לִרְעוֹת',
      root: 'ר–ע–ה',
      core: 'To shepherd, tend, graze, or care for a flock/people.',
      biblical: '“ה׳ רֹעִי לֹא אֶחְסָר” (Psalm 23:1) — “Hashem is my shepherd; I shall not lack.”',
      daily: ['רוֹעֶה צֹאן (ro’eh tzon) — shepherd', 'מִרְעֶה (mir’eh) — pasture'],
      related: 'רוֹעֶה (shepherd) • מִרְעֶה (pasture) • רְעִיָּה (tending/grazing)',
      matchTerms: ['רועה', 'רוענו', 'רענו']
    },
    'כ–ל–כ–ל': {
      key: 'כ–ל–כ–ל',
      headword: 'לְכַלְכֵּל / כַּלְכָּלָה',
      root: 'כ–ל–כ–ל',
      core: 'To sustain, nourish, support financially, or manage an economy (4-letter root from כּוֹל).',
      biblical: '“וַיְכַלְכֵּל יוֹסֵף אֶת אָבִיו וְאֶת אֶחָיו” (Genesis 47:12) — “And Yosef sustained his father and his brothers.”',
      daily: ['כַּלְכָּלָה (kalkalah) — economy / economics', 'לְכַלְכֵּל (lechalkel) — to support / provide for'],
      related: 'כַּלְכָּלָה (economy) • כַּלְכָּלִי (economic) • מְכַלְכֵּל (sustains/supports)',
      matchTerms: ['וכלכלנו', 'כלכלה', 'לכלכל', 'מכלכל']
    },
    'ר–ו–ח': {
      key: 'ר–ו–ח',
      headword: 'רֶוַח / לְהַרְוִיחַ',
      root: 'ר–ו–ח',
      core: 'Relief, breathing room, space, expansion, or profit/earning (רֶוַח).',
      biblical: '“רֶוַח וְהַצָּלָה יַעֲמוֹד לַיְּהוּדִים” (Esther 4:14) — “relief and deliverance will arise for the Jews.”',
      daily: ['רֶוַח (revach) — profit / spacing / relief', 'לְהַרְוִיחַ (leharviach) — to earn / win'],
      related: 'רְוָחָה (relief/well-being) • רֶוַח (profit/space) • מִרְוָח (interval)',
      matchTerms: ['ברוח', 'ולרוח', 'והרוח']
    },
    'ח–ס–ר': {
      key: 'ח–ס–ר',
      headword: 'חָסֵר / לֶחְסֹר',
      root: 'ח–ס–ר',
      core: 'To lack, be missing, decrease, or be deficient.',
      biblical: '“תָּמִיד לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ” (Birkat HaMazon) — “we have never lacked, and may we never lack.”',
      daily: ['חָסֵר (chaser) — missing', 'חִסָּרוֹן (chisaron) — shortcoming / lack', 'מַחְסוֹר (machsor) — shortage'],
      related: 'חִסָּרוֹן (deficiency) • מַחְסוֹר (shortage/need) • חָסֵר (lacking)',
      matchTerms: ['חסר', 'יחסר', 'חסרון']
    },
    'ת–ק–ן': {
      key: 'ת–ק–ן',
      headword: 'לְהַתְקִין / תִּקּוּן',
      root: 'ת–ק–ן',
      core: 'To prepare, install, establish, fix, or repair/improve (תִּקּוּן).',
      biblical: '“וְהִתְקִין מִחְיָה וּמָזוֹן” (Birkat HaMazon) — “and He prepared sustenance and food.”',
      daily: ['תִּקּוּן (tikkun) — repair / fix', 'לְתַקֵּן (letaken) — to fix', 'לְהַתְקִין (lehatkin) — to install / prepare'],
      related: 'תִּקּוּן (repair) • תַּקָּנָה (enactment/remedy) • מְתֻקָּן (fixed/prepared)',
      matchTerms: ['והתקין', 'תקון', 'ותקון', 'תקנת']
    },
    'נ–צ–ל': {
      key: 'נ–צ–ל',
      headword: 'הַצָּלָה / לְהַצִּיל',
      root: 'נ–צ–ל',
      core: 'To rescue, save, deliver from danger (initial נ drops in הַצָּלָה / הִצִּיל).',
      biblical: '“רֶוַח וְהַצָּלָה” (Esther 4:14) — “relief and rescue/salvation.”',
      daily: ['הַצִּילוּ! (hatzilu!) — help! / save me!', 'מַצִּיל (matzil) — lifeguard / rescuer', 'הַצָּלָה (hatzalah) — rescue / salvation'],
      related: 'הַצָּלָה (salvation/rescue) • מַצִּיל (rescuer/lifeguard) • נִצּוֹל (survivor)',
      matchTerms: ['והצלה', 'הצלה', 'להציל']
    },
    'ר–ח–ב': {
      key: 'ר–ח–ב',
      headword: 'רָחָב / הַרְחָבָה',
      root: 'ר–ח–ב',
      core: 'Wide, broad, spacious, open-handed, or generous.',
      biblical: '“אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה” (Birkat HaMazon, echoing Exodus 3:8) — “a desirable, good, and spacious land.”',
      daily: ['רָחָב (rachav) — wide', 'רְחוֹב (rechov) — street!', 'רֹחַב (rochav) — width'],
      related: 'רֹחַב (width) • רְחוֹב (street) • הַרְחָבָה (expansion)',
      matchTerms: ['ורחבה', 'והרחבה', 'רחבה', 'ומרחיבין']
    },
    'מ–ל–א': {
      key: 'מ–ל–א',
      headword: 'מָלֵא / לְמַלֵּא',
      root: 'מ–ל–א',
      core: 'Full, filled, complete, or to fill/fulfill.',
      biblical: '“לְיָדְךָ הַמְּלֵאָה וְהַפְּתוּחָה” (Birkat HaMazon) — “Your full and open hand.”',
      daily: ['מָלֵא (male) — full', 'לְמַלֵּא (lemale) — to fill', 'מְלֹא (melo) — fullness'],
      related: 'מָלֵא (full) • מְלוֹא (fullness) • מִלּוּי (filling)',
      matchTerms: ['המלאה', 'מלא', 'מלאה']
    },
    'ע–ר–ך': {
      key: 'ע–ר–ך',
      headword: 'עָרוּךְ / לַעֲרֹךְ',
      root: 'ע–ר–ך',
      core: 'To arrange, set in order (like setting a table — שֻׁלְחָן עָרוּךְ!), edit, or value.',
      biblical: '“וְשֻׁלְחָנוֹ עָרוּךְ לַכֹּל” (Birkat HaMazon) — “and His table is set for all.”',
      daily: ['לַעֲרֹךְ שֻׁלְחָן — to set the table', 'עֵרֶךְ (erech) — value / entry', 'עוֹרֵךְ (orech) — editor'],
      related: 'עֵרֶךְ (value) • עוֹרֵךְ (editor) • מַעֲרָךְ (layout/array)',
      matchTerms: ['ערוך', 'ערך']
    },
    'ח–מ–ד': {
      key: 'ח–מ–ד',
      headword: 'חֶמְדָּה / נֶחְמָד',
      root: 'ח–מ–ד',
      core: 'Desirable, cherished, lovely, precious, or to covet/long for.',
      biblical: '“אֶרֶץ חֶמְדָּה” (Jeremiah 3:19) — “a desirable/cherished land.”',
      daily: ['נֶחְמָד (nechmad) — nice / pleasant', 'חָמוּד (chamud) — cute / sweet'],
      related: 'חֶמְדָּה (delight/desire) • נֶחְמָד (pleasant) • חָמוּד (cute/dear)',
      matchTerms: ['חמדה', 'נחמדת']
    },
    'ש–כ–ן': {
      key: 'ש–כ–ן',
      headword: 'מִשְׁכָּן / שְׁכִינָה',
      root: 'ש–כ–ן',
      core: 'To dwell, reside, or settle (source of מִשְׁכָּן Tabernacle, שְׁכִינָה Divine Presence, and שָׁכֵן neighbor!).',
      biblical: '“וְשָׁכַנְתִּי בְּתוֹכָם” (Exodus 25:8) — “and I will dwell among them.”',
      daily: ['שָׁכֵן (shachen) — neighbor', 'שְׁכוּנָה (shechunah) — neighborhood', 'שְׁכִינָה (Shechinah) — Divine Presence'],
      related: 'מִשְׁכָּן (dwelling/Tabernacle) • שְׁכִינָה (Divine Presence) • שָׁכֵן (neighbor) • שְׁכוּנָה (neighborhood)',
      matchTerms: ['משכן', 'שכינה', 'השכינה', 'שכינתו', 'לשכינה', 'שכניו', 'שוכני']
    },
    'מ–ש–ח': {
      key: 'מ–ש–ח',
      headword: 'מָשִׁיחַ / לִמְשֹׁחַ',
      root: 'מ–ש–ח',
      core: 'To anoint (with oil, to designate a king or high priest — hence מָשִׁיחַ, “the Anointed One”).',
      biblical: '“בֵּית דָּוִד מְשִׁיחֶךָ” (Birkat HaMazon) — “the House of David Your anointed.”',
      daily: ['מָשִׁיחַ (Mashiach) — Messiah / anointed', 'מִשְׁחָה (mishchah) — ointment / paste (e.g. toothpaste!)'],
      related: 'מָשִׁיחַ (anointed/Messiah) • מִשְׁחָה (ointment/cream) • מְשִׁיחָה (anointing)',
      matchTerms: ['משיחך', 'משיח']
    },
    'ל–ו–ה': {
      key: 'ל–ו–ה',
      headword: 'הַלְוָאָה / לִלְווֹת',
      root: 'ל–ו–ה',
      core: 'To borrow, lend (הַלְוָאָה = loan), or accompany/escort (לְלַוּוֹת).',
      biblical: '“וְלֹא לִידֵי הַלְוָאָתָם” (Birkat HaMazon) — “nor into the hands of their loans.”',
      daily: ['הַלְוָאָה (halva’ah) — loan', 'לִלְווֹת (lilvot) — to borrow', 'לְהַלְווֹת (lehalvot) — to lend'],
      related: 'הַלְוָאָה (loan) • מַלְוֶה (lender) • לוֹוֶה (borrower)',
      matchTerms: ['הלואתם', 'הלואה']
    },
    'מ–ה–ר': {
      key: 'מ–ה–ר',
      headword: 'מְהֵרָה / לְמַהֵר',
      root: 'מ–ה–ר',
      core: 'To hurry, hasten, or act swiftly/speedily.',
      biblical: '“בִּמְהֵרָה בְיָמֵינוּ” (Birkat HaMazon) — “speedily in our days.”',
      daily: ['מַהֵר! (maher!) — hurry! / fast!', 'מְהִירוּת (mehirut) — speed', 'מָהִיר (mahir) — quick / fast'],
      related: 'מָהִיר (fast) • מְהִירוּת (speed) • מְהֵרָה (speedily)',
      matchTerms: ['מהרה', 'במהרה', 'מהיר', 'ימהר']
    }
  };

  function cleanPunct(s) {
    return (s || '').replace(/^[“”"'„(\[—–\u05BE]+|[“”"'.,!?;:)\[\]\u05C3—–\u05BE]+$/g, '').trim();
  }

  function strip(s) {
    return cleanPunct(s).replace(/[\u0591-\u05C7]/g, '').trim();
  }

  // Split a vocalized Hebrew word into clusters of [consonant + attached niqqud] so
  // peeling a 1-2 letter filler prefix (ו, ה, ב, ל, מ, כ, ש) PRESERVES 100% of nikudot on the base word!
  function splitClusters(vocalWord) {
    const w = cleanPunct(vocalWord);
    const out = [];
    const re = /[\u05D0-\u05EA][\u0591-\u05C7]*/g;
    let m;
    while ((m = re.exec(w)) !== null) {
      out.push({ full: m[0], ch: m[0].charAt(0) });
    }
    return out;
  }

  const FILLER_PREFIXES = ['וה', 'וב', 'וכ', 'ול', 'ומ', 'וש', 'שה', 'שב', 'של', 'שמ', 'מה', 'לה', 'בה', 'כה', 'כש', 'ו', 'ה', 'ב', 'ל', 'מ', 'כ', 'ש'];

  function deconstructWord(rawWord) {
    const cleaned = cleanPunct(rawWord);
    const plain = strip(cleaned);
    if (!plain) return { base: '', plainBase: '', prefix: '' };
    if (plain.includes(' ')) return { base: cleaned, plainBase: plain, prefix: '' };

    const dict = window.ReaderEngine && window.ReaderEngine.dict && window.ReaderEngine.dict.HE_DICT;
    if (dict && dict[plain]) return { base: cleaned, plainBase: plain, prefix: '' };

    const clusters = splitClusters(cleaned);
    for (let i = 0; i < FILLER_PREFIXES.length; i++) {
      const p = FILLER_PREFIXES[i];
      if (plain.startsWith(p) && clusters.length > p.length + 1) {
        const restPlain = plain.slice(p.length);
        if (dict && dict[restPlain]) {
          const vocalRest = clusters.slice(p.length).map((c) => c.full).join('');
          return { base: vocalRest, plainBase: restPlain, prefix: p };
        }
      }
    }
    return { base: cleaned, plainBase: plain, prefix: '' };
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

  const EN_STOP = new Set([
    'to', 'the', 'a', 'an', 'of', 'in', 'for', 'and', 'or', 'is', 'be', 'he', 'she', 'it',
    'they', 'we', 'you', 'i', 'his', 'her', 'its', 'their', 'our', 'your', 'my', 'him', 'them', 'us',
    'one', 'ones', 'who', 'whom', 'whose', 'that', 'which', 'with', 'from', 'as', 'on', 'by', 'at',
    'are', 'was', 'were', 'will', 'not', 'very', 'pl', 'sg', 'm', 'f', 'lit', 'when', 'if', 'into', 'out', 'up'
  ]);

  // Irregular past/participle -> base stem map so "taught" matches "teach", "went" matches "go", "sat" matches "sit", etc.
  const IRREG = {
    taught: 'teach', went: 'go', spoke: 'speak', spoken: 'speak', said: 'say',
    saw: 'see', seen: 'see', sees: 'see', gave: 'give', given: 'give', took: 'take', taken: 'take',
    found: 'find', made: 'make', did: 'do', done: 'do', wrote: 'writ', written: 'writ',
    forgave: 'forgiv', forgiven: 'forgiv', sat: 'sit', stood: 'stand', rose: 'rise',
    risen: 'rise', arise: 'rise', arose: 'rise', came: 'come', brought: 'bring',
    bought: 'buy', sold: 'sell', kept: 'keep', dies: 'die', died: 'die',
    lost: 'lose', thought: 'think', knew: 'know', known: 'know', heard: 'hear',
    ate: 'eat', eaten: 'eat', drank: 'drink', forgotten: 'forget', forgot: 'forget',
    created: 'creat', blessed: 'bless', redeemed: 'redeem'
  };

  // Semantic guard: never force a root card onto a word if the word's actual contextual
  // dictionary meaning does not match the root card's core meaning!
  function meaningMatchesRichCard(wordMeaning, rc) {
    if (!rc) return false;
    if (!wordMeaning || wordMeaning === 'Hebrew term') return true;
    const mLow = String(wordMeaning).toLowerCase();
    if (mLow.indexOf(rc.core.split('.')[0].toLowerCase().slice(0, 14)) >= 0) return true;
    const tokens = (mLow.match(/[a-z]{2,}/g) || []).filter((w) => !EN_STOP.has(w));
    if (!tokens.length) return true;
    const haystack = `${rc.core} ${(rc.daily || []).join(' ')}`.toLowerCase();
    for (let i = 0; i < tokens.length; i++) {
      const raw = tokens[i];
      const w = IRREG[raw] || (raw.length >= 4 ? raw.replace(/(ing|ed|s)$/, '') : raw);
      const stem = w.length >= 5 ? w.slice(0, 4) : (w.length >= 2 ? w : raw);
      if (haystack.indexOf(stem) >= 0) return true;
    }
    return false;
  }

  function findRichCard(wordOrRoot, vf, wordMeaning) {
    if (!wordOrRoot) return null;
    const clean = strip(wordOrRoot);
    if (!clean || clean.includes(' ')) return null;

    let candidate = null;
    if (vf && vf.root && TERM_INDEX[vf.root]) {
      candidate = TERM_INDEX[vf.root];
    } else if (TERM_INDEX[clean]) {
      candidate = TERM_INDEX[clean];
    } else {
      for (let i = 0; i < FILLER_PREFIXES.length; i++) {
        const p = FILLER_PREFIXES[i];
        if (clean.startsWith(p) && clean.length > p.length + 1) {
          const rest = clean.slice(p.length);
          if (TERM_INDEX[rest]) { candidate = TERM_INDEX[rest]; break; }
        }
      }
    }
    if (!candidate) return null;
    if (wordMeaning && !meaningMatchesRichCard(wordMeaning, candidate)) return null;
    return candidate;
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.richCards = {
    RICH_CARDS,
    findRichCard,
    meaningMatchesRichCard,
    deconstructWord
  };
})();

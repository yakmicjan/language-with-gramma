(function () {
  // Shared Hebrew Shoresh (Root) & Prefix Engine
  // Powers BOTH Story Explorer Club (kids) and Beit Midrash (adult Rambam)
  const VERB_FAMILIES = {
    // --- Core Story & Everyday Verbs ---
    'א-פ-ה': { root: 'א–פ–ה', meaning: 'bake', presentM: 'אוֹפֶה', presentF: 'אוֹפָה', pastM: 'אָפָה', pastF: 'אָפְתָה', futureM: 'יֹאפֶה', futureF: 'תֹּאפֶה', inf: 'לֶאֱפוֹת', forms: ['אפתה', 'אפה', 'אופה', 'יאפה', 'תאפה', 'לאפות'] },
    'ז-ר-ק': { root: 'ז–ר–ק', meaning: 'throw', presentM: 'זוֹרֵק', presentF: 'זוֹרֶקֶת', pastM: 'זָרַק', pastF: 'זָרְקָה', futureM: 'יִזְרֹק', futureF: 'תִּזְרֹק', inf: 'לִזְרֹק', forms: ['זרק', 'זרקה', 'זורק', 'זורקת', 'לזרוק', 'לזרק'] },
    'ח-ב-ק': { root: 'ח–ב–ק', meaning: 'hug', presentM: 'מְחַבֵּק', presentF: 'מְחַבֶּקֶת', pastM: 'חִבֵּק', pastF: 'חִבְּקָה', futureM: 'יְחַבֵּק', futureF: 'תְּחַבֵּק', inf: 'לְחַבֵּק', forms: ['חיבק', 'חיבקה', 'חבק', 'חבקה', 'וחיבק', 'וחיבקה', 'וחבק', 'וחבקה'] },
    'צ-ח-ק': { root: 'צ–ח–ק', meaning: 'laugh', presentM: 'צוֹחֵק', presentF: 'צוֹחֶקֶת', pastM: 'צָחַק', pastF: 'צָחֲקָה', futureM: 'יִצְחַק', futureF: 'תִּצְחַק', inf: 'לִצְחֹק', forms: ['צחק', 'צחקה', 'צוחק', 'צוחקת'] },
    'ח-י-ך': { root: 'ח–י–ך', meaning: 'smile', presentM: 'מְחַיֵּךְ', presentF: 'מְחַיֶּכֶת', pastM: 'חִיֵּךְ', pastF: 'חִיְּכָה', futureM: 'יְחַיֵּךְ', futureF: 'תְּחַיֵּךְ', inf: 'לְחַיֵּךְ', forms: ['חייך', 'חייכה', 'חיך', 'חיכה'] },
    'ע-ק-ב': { root: 'ע–ק–ב', meaning: 'follow', presentM: 'עוֹקֵב', presentF: 'עוֹקֶבֶת', pastM: 'עָקַב', pastF: 'עָקְבָה', futureM: 'יַעֲקֹב', futureF: 'תַּעֲקֹב', inf: 'לַעֲקֹב', forms: ['עקב', 'עקבה'] },
    'מ-צ-א': { root: 'מ–צ–א', meaning: 'find', presentM: 'מוֹצֵא', presentF: 'מוֹצֵאת', pastM: 'מָצָא', pastF: 'מָצְאָה', futureM: 'יִמְצָא', futureF: 'תִּמְצָא', inf: 'לִמְצֹא', forms: ['מצא', 'מצאה', 'מצאו', 'מצאי', 'ומצאו', 'למצוא', 'למצא', 'נמצא'] },
    'ש-ת-ה': { root: 'ש–ת–ה', meaning: 'drink', presentM: 'שׁוֹתֶה', presentF: 'שׁוֹתָה', pastM: 'שָׁתָה', pastF: 'שָׁתְתָה', futureM: 'יִשְׁתֶּה', futureF: 'תִּשְׁתֶּה', inf: 'לִשְׁתּוֹת', forms: ['שתה', 'שתו', 'לשתות'] },
    'א-כ-ל': { root: 'א–כ–ל', meaning: 'eat', presentM: 'אוֹכֵל', presentF: 'אוֹכֶלֶת', pastM: 'אָכַל', pastF: 'אָכְלָה', futureM: 'יֹאכַל', futureF: 'תֹּאכַל', inf: 'לֶאֱכֹל', forms: ['אכל', 'לאכול', 'אוכל'] },
    'ש-מ-ר': { root: 'ש–מ–ר', meaning: 'guard / keep', presentM: 'שׁוֹמֵר', presentF: 'שׁוֹמֶרֶת', pastM: 'שָׁמַר', pastF: 'שָׁמְרָה', futureM: 'יִשְׁמֹר', futureF: 'תִּשְׁמֹר', inf: 'לִשְׁמֹר', forms: ['שמר', 'שומר', 'שמרו', 'ושמר', 'לשמור', 'לשמר'] },
    'ס-ל-ח': { root: 'ס–ל–ח', meaning: 'forgive', presentM: 'סוֹלֵחַ', presentF: 'סוֹלַחַת', pastM: 'סָלַח', pastF: 'סָלְחָה', futureM: 'יִסְלַח', futureF: 'תִּסְלַח', inf: 'לִסְלֹחַ', forms: ['סלח'] },
    'פ-ל-ל': { root: 'פ–ל–ל', meaning: 'pray', presentM: 'מִתְפַּלֵּל', presentF: 'מִתְפַּלֶּלֶת', pastM: 'הִתְפַּלֵּל', pastF: 'הִתְפַּלְּלָה', futureM: 'יִתְפַּלֵּל', futureF: 'תִּתְפַּלֵּל', inf: 'לְהִתְפַּלֵּל', forms: ['התפלל', 'והתפלל', 'מתפלל'] },
    'י-ר-ד': { root: 'י–ר–ד', meaning: 'come down / descend', presentM: 'יוֹרֵד', presentF: 'יוֹרֶדֶת', pastM: 'יָרַד', pastF: 'יָרְדָה', futureM: 'יֵרֵד', futureF: 'תֵּרֵד', inf: 'לָרֶדֶת', forms: ['ירד', 'יורד', 'ירדו'] },
    'ב-נ-ה': { root: 'ב–נ–ה', meaning: 'build', presentM: 'בּוֹנֶה', presentF: 'בּוֹנָה', pastM: 'בָּנָה', pastF: 'בָּנְתָה', futureM: 'יִבְנֶה', futureF: 'תִּבְנֶה', inf: 'לִבְנוֹת', forms: ['בנה', 'לבנות'] },
    'ש-ל-ח': { root: 'ש–ל–ח', meaning: 'send', presentM: 'שׁוֹלֵחַ', presentF: 'שׁוֹלַחַת', pastM: 'שָׁלַח', pastF: 'שָׁלְחָה', futureM: 'יִשְׁלַח', futureF: 'תִּשְׁלַח', inf: 'לִשְׁלֹחַ', forms: ['שלח', 'שלחו', 'ושלחו'] },
    'נ-ת-ן': { root: 'נ–ת–ן', meaning: 'give', presentM: 'נוֹתֵן', presentF: 'נוֹתֶנֶת', pastM: 'נָתַן', pastF: 'נָתְנָה', futureM: 'יִתֵּן', futureF: 'תִּתֵּן', inf: 'לָתֵת', forms: ['נתן', 'ונתנה', 'שתיתן', 'שתתן', 'נותן', 'ליתן', 'לתת'] },
    'ל-ק-ח': { root: 'ל–ק–ח', meaning: 'take', presentM: 'לוֹקֵחַ', presentF: 'לוֹקַחַת', pastM: 'לָקַח', pastF: 'לָקְחָה', futureM: 'יִקַּח', futureF: 'תִּקַּח', inf: 'לָקַחַת', forms: ['לקח', 'לוקח', 'יקח'] },
    'ר-ו-ץ': { root: 'ר–ו–ץ', meaning: 'run', presentM: 'רָץ', presentF: 'רָצָה', pastM: 'רָץ', pastF: 'רָצָה', futureM: 'יָרוּץ', futureF: 'תָּרוּץ', inf: 'לָרוּץ', forms: ['רץ', 'רצה', 'רצו'] },
    'ר-א-ה': { root: 'ר–א–ה', meaning: 'see', presentM: 'רוֹאֶה', presentF: 'רוֹאָה', pastM: 'רָאָה', pastF: 'רָאֲתָה', futureM: 'יִרְאֶה', futureF: 'תִּרְאֶה', inf: 'לִרְאוֹת', forms: ['ראתה', 'מראה', 'ראה', 'רואה'] },
    'ש-ט-ף': { root: 'ש–ט–ף', meaning: 'wash / rinse', presentM: 'שׁוֹטֵף', presentF: 'שׁוֹטֶפֶת', pastM: 'שָׁטַף', pastF: 'שָׁטְפָה', futureM: 'יִשְׁטֹף', futureF: 'תִּשְׁטֹף', inf: 'לִשְׁטֹף', forms: ['שטפה', 'ושטפה', 'שוטפים'] },
    'ש-מ-ח': { root: 'ש–מ–ח', meaning: 'rejoice / be happy', presentM: 'שָׂמֵחַ', presentF: 'שְׂמֵחָה', pastM: 'שָׂמַח', pastF: 'שָׂמְחָה', futureM: 'יִשְׂמַח', futureF: 'תִּשְׂמַח', inf: 'לִשְׂמֹחַ', forms: ['שמח', 'שמחו', 'ושמח'] },
    'ח-פ-ש': { root: 'ח–פ–שׂ', meaning: 'search / look for', presentM: 'מְחַפֵּשׂ', presentF: 'מְחַפֶּשֶׂת', pastM: 'חִפֵּשׂ', pastF: 'חִפְּשָׂה', futureM: 'יְחַפֵּשׂ', futureF: 'תְּחַפֵּשׂ', inf: 'לְחַפֵּשׂ', forms: ['חפשו', 'חפשי', 'מחפש'] },
    'ב-ל-ע': { root: 'ב–ל–ע', meaning: 'swallow', presentM: 'בּוֹלֵעַ', presentF: 'בּוֹלַעַת', pastM: 'בָּלַע', pastF: 'בָּלְעָה', futureM: 'יִבְלַע', futureF: 'תִּבְלַע', inf: 'לִבְלֹעַ', forms: ['בלע', 'שבלע'] },
    'ב-ק-ש': { root: 'ב–ק–שׁ', meaning: 'ask / seek', presentM: 'מְבַקֵּשׁ', presentF: 'מְבַקֶּשֶׁת', pastM: 'בִּקֵּשׁ', pastF: 'בִּקְּשָׁה', futureM: 'יְבַקֵּשׁ', futureF: 'תְּבַקֵּשׁ', inf: 'לְבַקֵּשׁ', forms: ['ביקש', 'בקש'] },
    'ה-ל-ך': { root: 'ה–ל–ך', meaning: 'walk / go', presentM: 'הוֹלֵךְ', presentF: 'הוֹלֶכֶת', pastM: 'הָלַךְ', pastF: 'הָלְכָה', futureM: 'יֵלֵךְ', futureF: 'תֵּלֵךְ', inf: 'לָלֶכֶת', forms: ['הלך', 'ללכת', 'הולך'] },
    'פ-ח-ד': { root: 'פ–ח–ד', meaning: 'be afraid', presentM: 'מְפַחֵד', presentF: 'מְפַחֶדֶת', pastM: 'פָּחַד', pastF: 'פָּחֲדָה', futureM: 'יְפַחֵד', futureF: 'תְּפַחֵד', inf: 'לְפַחֵד', forms: ['פחד', 'מפחד', 'שהפחיד', 'הפחיד'] },
    'כ-נ-ס': { root: 'כ–נ–ס', meaning: 'enter', presentM: 'נִכְנָס', presentF: 'נִכְנֶסֶת', pastM: 'נִכְנַס', pastF: 'נִכְנְסָה', futureM: 'יִכָּנֵס', futureF: 'תִּכָּנֵס', inf: 'לְהִכָּנֵס', forms: ['נכנסה', 'נכנס'] },
    'ח-ז-ר': { root: 'ח–ז–ר', meaning: 'return / review', presentM: 'חוֹזֵר', presentF: 'חוֹזֶרֶת', pastM: 'חָזַר', pastF: 'חָזְרָה', futureM: 'יַחְזֹר', futureF: 'תַּחְזֹר', inf: 'לַחְזֹר', forms: ['חזר', 'כשחזרה', 'חוזר', 'לחזור'] },
    'י-צ-א': { root: 'י–צ–א', meaning: 'go out / fulfill', presentM: 'יוֹצֵא', presentF: 'יוֹצֵאת', pastM: 'יָצָא', pastF: 'יָצְאָה', futureM: 'יֵצֵא', futureF: 'תֵּצֵא', inf: 'לָצֵאת', forms: ['הוציא', 'הוציאה', 'והוציאה', 'יוצא', 'יצא'] },
    'ק-ש-ב': { root: 'ק–ש–ב', meaning: 'listen closely', presentM: 'מַקְשִׁיב', presentF: 'מַקְשִׁיבָה', pastM: 'הִקְשִׁיב', pastF: 'הִקְשִׁיבָה', futureM: 'יַקְשִׁיב', futureF: 'תַּקְשִׁיב', inf: 'לְהַקְשִׁיב', forms: ['הקשיבה'] },
    'צ-י-ר': { root: 'צ–י–ר', meaning: 'draw / paint', presentM: 'מְצַיֵּר', presentF: 'מְצַיֶּרֶת', pastM: 'צִיֵּר', pastF: 'צִיְּרָה', futureM: 'יְצַיֵּר', futureF: 'תְּצַיֵּר', inf: 'לְצַיֵּר', forms: ['לצייר', 'לציר', 'צייר', 'ציר'] },
    'ס-ב-ב': { root: 'ס–ב–ב', meaning: 'spin / surround', presentM: 'מְסוֹבֵב', presentF: 'מְסוֹבֶבֶת', pastM: 'סוֹבֵב', pastF: 'סוֹבְבָה', futureM: 'יְסוֹבֵב', futureF: 'תְּסוֹבֵב', inf: 'לְסוֹבֵב', forms: ['סובב', 'סבב'] },
    'ע-ל-ה': { root: 'ע–ל–ה', meaning: 'go up / ascend', presentM: 'עוֹלֶה', presentF: 'עוֹלָה', pastM: 'עָלָה', pastF: 'עָלְתָה', futureM: 'יַעֲלֶה', futureF: 'תַּעֲלֶה', inf: 'לַעֲלוֹת', forms: ['ועלה', 'עלה', 'עולה'] },
    'ע-ש-ה': { root: 'ע–שׂ–ה', meaning: 'do / make', presentM: 'עוֹשֶׂה', presentF: 'עוֹשָׂה', pastM: 'עָשָׂה', pastF: 'עָשְׂתָה', futureM: 'יַעֲשֶׂה', futureF: 'תַּעֲשֶׂה', inf: 'לַעֲשׂוֹת', forms: ['עשתה', 'ועשתה', 'לעשות', 'עשה', 'עושה', 'יעשה'] },
    'ב-ט-ח': { root: 'ב–ט–ח', meaning: 'trust', presentM: 'בּוֹטֵחַ', presentF: 'בּוֹטַחַת', pastM: 'בָּטַח', pastF: 'בָּטְחָה', futureM: 'יִבְטַח', futureF: 'תִּבְטַח', inf: 'לִבְטֹחַ', forms: ['לבטוח', 'לבטח'] },
    'נ-פ-ל': { root: 'נ–פ–ל', meaning: 'fall', presentM: 'נוֹפֵל', presentF: 'נוֹפֶלֶת', pastM: 'נָפַל', pastF: 'נָפְלָה', futureM: 'יִפֹּל', futureF: 'תִּפֹּל', inf: 'לִפֹּל', forms: ['נפל'] },
    'ח-ל-ק': { root: 'ח–ל–ק', meaning: 'divide / share', presentM: 'מְחַלֵּק', presentF: 'מְחַלֶּקֶת', pastM: 'חִלֵּק', pastF: 'חִלְּקָה', futureM: 'יְחַלֵּק', futureF: 'תְּחַלֵּק', inf: 'לְחַלֵּק', forms: ['חילק', 'חלק', 'יחלק', 'לחלק', 'מחלק'] },
    'א-ה-ב': { root: 'א–ה–ב', meaning: 'love', presentM: 'אוֹהֵב', presentF: 'אוֹהֶבֶת', pastM: 'אָהַב', pastF: 'אָהֲבָה', futureM: 'יֹאהַב', futureF: 'תֹּאהַב', inf: 'לֶאֱהֹב', forms: ['שאהב', 'ואוהב', 'אוהב'] },
    'י-ש-ב': { root: 'י–ש–ב', meaning: 'sit / dwell', presentM: 'יוֹשֵׁב', presentF: 'יוֹשֶׁבֶת', pastM: 'יָשַׁב', pastF: 'יָשְׁבָה', futureM: 'יֵשֵׁב', futureF: 'תֵּשֵׁב', inf: 'לָשֶׁבֶת', forms: ['ישב', 'יושב', 'לשבת'] },
    'י-ש-ן': { root: 'י–ש–ן', meaning: 'sleep', presentM: 'יָשֵׁן', presentF: 'יְשֵׁנָה', pastM: 'יָשַׁן', pastF: 'יָשְׁנָה', futureM: 'יִישַׁן', futureF: 'תִּישַׁן', inf: 'לִישֹׁן', forms: ['ישן', 'ישנים', 'לישון', 'לישן'] },
    'ק-ר-א': { root: 'ק–ר–א', meaning: 'read / call', presentM: 'קוֹרֵא', presentF: 'קוֹרֵאת', pastM: 'קָרָא', pastF: 'קָרְאָה', futureM: 'יִקְרָא', futureF: 'תִּקְרָא', inf: 'לִקְרֹא', forms: ['קראי', 'ולקרוא', 'ולקרא', 'קורא', 'קרא', 'יקרא', 'לקרוא', 'מקרא'] },

    // --- Core Lashon HaRambam & Mishneh Torah Verb Families ---
    'ל-מ-ד': { root: 'ל–מ–ד', meaning: 'learn / teach', presentM: 'לוֹמֵד', presentF: 'לוֹמֶדֶת', pastM: 'לָמַד', pastF: 'לָמְדָה', futureM: 'יִלְמַד', futureF: 'תִּלְמַד', inf: 'לִלְמֹד', forms: ['למד', 'לומד', 'למדה', 'ללמוד', 'ללמד', 'מלמד', 'לימד', 'ילמד', 'תלמוד', 'תלמידים', 'תלמיד', 'למדו', 'ולימדתם', 'ולמדתם', 'שלומד', 'שילמד', 'ללמדו', 'וללמד'] },
    'ח-י-ב': { root: 'ח–י–ב', meaning: 'obligate / be obligated', presentM: 'מְחַיֵּב', presentF: 'מְחַיֶּבֶת', pastM: 'חִיֵּב', pastF: 'חִיְּבָה', futureM: 'יְחַיֵּב', futureF: 'תְּחַיֵּב', inf: 'לְחַיֵּב', forms: ['חייב', 'חייבת', 'חייבים', 'חייבין', 'חיב', 'חיבין', 'מחויב'] },
    'פ-ט-ר': { root: 'פ–ט–ר', meaning: 'exempt / release', presentM: 'פוֹטֵר', presentF: 'פוֹטֶרֶת', pastM: 'פָּטַר', pastF: 'פָּטְרָה', futureM: 'יִפְטֹר', futureF: 'תִּפְטֹר', inf: 'לִפְטֹר', forms: ['פטור', 'פטורה', 'פטורים', 'פטורין', 'פטורות'] },
    'ק-ב-ע': { root: 'ק–ב–ע', meaning: 'fix / establish', presentM: 'קוֹבֵעַ', presentF: 'קוֹבַעַת', pastM: 'קָבַע', pastF: 'קָבְעָה', futureM: 'יִקְבַּע', futureF: 'תִּקְבַּע', inf: 'לִקְבֹּעַ', forms: ['קובע', 'קבע', 'לקבוע', 'קבועים', 'יקבע'] },
    'ע-ס-ק': { root: 'ע–ס–ק', meaning: 'engage / occupy oneself', presentM: 'עוֹסֵק', presentF: 'עוֹסֶקֶת', pastM: 'עָסַק', pastF: 'עָסְקָה', futureM: 'יַעֲסֹק', futureF: 'תַּעֲסֹק', inf: 'לַעֲסֹק', forms: ['עוסק', 'עסק', 'לעסוק', 'יעסוק', 'עוסקים'] },
    'ש-כ-ר': { root: 'שׂ–כ–ר', meaning: 'hire / reward', presentM: 'שׂוֹכֵר', presentF: 'שׂוֹכֶרֶת', pastM: 'שָׂכַר', pastF: 'שָׂכְרָה', futureM: 'יִשְׂכֹּר', futureF: 'תִּשְׂכֹּר', inf: 'לִשְׂכֹּר', forms: ['שכר', 'לשכור', 'שוכר', 'בשכר'] },
    'ש-כ-ח': { root: 'ש–כ–ח', meaning: 'forget', presentM: 'שׁוֹכֵחַ', presentF: 'שׁוֹכַחַת', pastM: 'שָׁכַח', pastF: 'שָׁכְחָה', futureM: 'יִשְׁכַּח', futureF: 'תִּשְׁכַּח', inf: 'לִשְׁכֹּחַ', forms: ['שכח', 'שוכח', 'ישכח', 'משתכח', 'ומשתכח'] },
    'י-ד-ע': { root: 'י–ד–ע', meaning: 'know / understand', presentM: 'יוֹדֵעַ', presentF: 'יוֹדַעַת', pastM: 'יָדַע', pastF: 'יָדְעָה', futureM: 'יֵדַע', futureF: 'תֵּדַע', inf: 'לָדַעַת', forms: ['ידע', 'יודע', 'לדעת', 'מדע', 'המדע', 'ידוע'] },
    'ב-י-ן': { root: 'ב–י–ן', meaning: 'understand / discern', presentM: 'מֵבִין', presentF: 'מְבִינָה', pastM: 'הֵבִין', pastF: 'הֵבִינָה', futureM: 'יָבִין', futureF: 'תָּבִין', inf: 'לְהָבִין', forms: ['מבין', 'הבין', 'יבין', 'להבין', 'ובין', 'תבונה'] },
    'ש-נ-ן': { root: 'ש–נ–ן', meaning: 'teach sharply / repeat', presentM: 'מְשַׁנֵּן', presentF: 'מְשַׁנֶּנֶת', pastM: 'שִׁנֵּן', pastF: 'שִׁנְּנָה', futureM: 'יְשַׁנֵּן', futureF: 'תְּשַׁנֵּן', inf: 'לְשַׁנֵּן', forms: ['ושיננתם', 'ושננתם', 'משנן'] },
    'ק-ד-ם': { root: 'ק–ד–ם', meaning: 'precede / come first', presentM: 'קוֹדֵם', presentF: 'קוֹדֶמֶת', pastM: 'קָדַם', pastF: 'קָדְמָה', futureM: 'יִקְדַּם', futureF: 'תִּקְדַּם', inf: 'לִקְדֹּם', forms: ['קודם', 'קדם', 'קודמת', 'להקדים'] },
    'צ-ו-ה': { root: 'צ–ו–ה', meaning: 'command', presentM: 'מְצַוֶּה', presentF: 'מְצַוָּה', pastM: 'צִוָּה', pastF: 'צִוְּתָה', futureM: 'יְצַוֶּה', futureF: 'תְּצַוֶּה', inf: 'לְצַוּוֹת', forms: ['מצוה', 'מצווה', 'מצווים', 'מצווה', 'ציווה', 'צוו', 'מצוות'] },
    'ש-ל-ש': { root: 'ש–ל–ש', meaning: 'divide into thirds', presentM: 'מְשַׁלֵּשׁ', presentF: 'מְשַׁלֶּשֶׁת', pastM: 'שִׁלֵּשׁ', pastF: 'שִׁלְּשָׁה', futureM: 'יְשַׁלֵּשׁ', futureF: 'תְּשַׁלֵּשׁ', inf: 'לְשַׁלֵּשׁ', forms: ['לשלש', 'משלש', 'שליש', 'בשליש', 'ושליש'] },
    'א-מ-ר': { root: 'א–מ–ר', meaning: 'say / state', presentM: 'אוֹמֵר', presentF: 'אוֹמֶרֶת', pastM: 'אָמַר', pastF: 'אָמְרָה', futureM: 'יֹאמַר', futureF: 'תֹּאמַר', inf: 'לוֹמַר', forms: ['אמר', 'אמרו', 'אומר', 'שנאמר', 'נאמר', 'לומר'] },
    'ד-ב-ר': { root: 'ד–ב–ר', meaning: 'speak', presentM: 'מְדַבֵּר', presentF: 'מְדַבֶּרֶת', pastM: 'דִּבֵּר', pastF: 'דִּבְּרָה', futureM: 'יְדַבֵּר', futureF: 'תְּדַבֵּר', inf: 'לְדַבֵּר', forms: ['דבר', 'לדבר', 'מדבר', 'דיבר', 'דברי', 'דברים'] },
    'כ-פ-ה': { root: 'כ–פ–ה', meaning: 'compel / force', presentM: 'כּוֹפֶה', presentF: 'כּוֹפָה', pastM: 'כָּפָה', pastF: 'כָּפְתָה', futureM: 'יִכְפֶּה', futureF: 'תִּכְפֶּה', inf: 'לִכְפּוֹת', forms: ['כופה', 'כופין', 'כופים', 'לכפות'] },
    'ז-כ-ר': { root: 'ז–כ–ר', meaning: 'remember', presentM: 'זוֹכֵר', presentF: 'זוֹכֶרֶת', pastM: 'זָכַר', pastF: 'זָכְרָה', futureM: 'יִזְכֹּר', futureF: 'תִּזְכֹּר', inf: 'לִזְכֹּר', forms: ['זכר', 'זוכר', 'לזכור', 'יזכור'] },
    'ח-ש-ב': { root: 'ח–ש–ב', meaning: 'think / consider', presentM: 'חוֹשֵׁב', presentF: 'חוֹשֶׁבֶת', pastM: 'חָשַׁב', pastF: 'חָשְׁבָה', futureM: 'יַחְשֹׁב', futureF: 'תַּחְשֹׁב', inf: 'לַחְשֹׁב', forms: ['חשב', 'חושב', 'יחשוב', 'לחשוב', 'נחשב'] }
  };

  const FORM_INDEX = Object.create(null);
  Object.keys(VERB_FAMILIES).forEach((k) => {
    const fam = VERB_FAMILIES[k];
    fam.forms.forEach((f) => { FORM_INDEX[f] = fam; });
  });

  const PREFIX_MAP = [
    { prefix: 'וה', label: 'וְ (and) + הַ (the)', en: 'and the ' },
    { prefix: 'כש', label: 'כְּשֶׁ (when)', en: 'when ' },
    { prefix: 'ול', label: 'וְ (and) + לְ (to)', en: 'and to ' },
    { prefix: 'וב', label: 'וְ (and) + בְּ (in)', en: 'and in ' },
    { prefix: 'ומ', label: 'וְ (and) + מִ (from)', en: 'and from ' },
    { prefix: 'מה', label: 'מֵ (from) + הַ (the)', en: 'from the ' },
    { prefix: 'שה', label: 'שֶׁ (that) + הַ (the)', en: 'that the ' },
    { prefix: 'שלא', label: 'שֶׁ (that) + לֹא (not)', en: 'that not ' },
    { prefix: 'ב', label: 'בְּ (in / at / with)', en: 'in/with ' },
    { prefix: 'ל', label: 'לְ (to / for)', en: 'to/for ' },
    { prefix: 'מ', label: 'מִ (from)', en: 'from ' },
    { prefix: 'ו', label: 'וְ (and)', en: 'and ' },
    { prefix: 'ה', label: 'הַ (the)', en: 'the ' },
    { prefix: 'כ', label: 'כְּ (like / as)', en: 'like ' },
    { prefix: 'ש', label: 'שֶׁ (that / who)', en: 'that ' }
  ];

  function stripNiqqud(s) {
    return (s || '')
      .replace(/[\u0591-\u05C7]/g, '')
      .replace(/[“”"'.,!?;:()\[\]—–]/g, '')
      .trim();
  }

  function lookupVerbFamily(word) {
    const plain = stripNiqqud(word);
    if (!plain) return null;
    if (FORM_INDEX[plain]) return FORM_INDEX[plain];
    // Try peeling a single common prefix (ו / ש / כ / ל / ב / מ / ה)
    for (const p of PREFIX_MAP) {
      if (plain.startsWith(p.prefix)) {
        const stem = plain.slice(p.prefix.length);
        if (stem.length >= 2 && FORM_INDEX[stem]) return FORM_INDEX[stem];
      }
    }
    return null;
  }

  function lookupPrefixHint(word, dictObj) {
    const plain = stripNiqqud(word);
    if (!plain || plain.length < 4 || !dictObj) return null;
    for (const p of PREFIX_MAP) {
      if (plain.startsWith(p.prefix)) {
        const stem = plain.slice(p.prefix.length);
        if (stem.length >= 2 && dictObj[stem]) {
          return { prefixLabel: p.label, prefixEn: p.en, stem, stemMeaning: dictObj[stem] };
        }
      }
    }
    return null;
  }

  const api = {
    VERB_FAMILIES,
    PREFIX_MAP,
    stripNiqqud,
    lookupVerbFamily,
    lookupPrefixHint
  };

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.roots = api;
  // Seamless compatibility alias for Story Explorer Club!
  window.G3R = window.G3R || {};
  window.G3R.heRoots = api;
})();

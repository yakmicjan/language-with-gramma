(function () {
  // Accurate Shoresh (3-letter root) + base forms + 3-tense mini strip
  // for conjugated Hebrew verbs in Story Explorer Club.
  const VERB_FAMILIES = {
    'א-פ-ה': {
      root: 'א–פ–ה',
      meaning: 'bake',
      presentM: 'אוֹפֶה',
      presentF: 'אוֹפָה',
      pastM: 'אָפָה',
      pastF: 'אָפְתָה',
      futureM: 'יֹאפֶה',
      futureF: 'תֹּאפֶה',
      inf: 'לֶאֱפוֹת',
      forms: ['אפתה', 'אפה', 'אופה', 'יאפה', 'תאפה', 'לאפות']
    },
    'ז-ר-ק': {
      root: 'ז–ר–ק',
      meaning: 'throw',
      presentM: 'זוֹרֵק',
      presentF: 'זוֹרֶקֶת',
      pastM: 'זָרַק',
      pastF: 'זָרְקָה',
      futureM: 'יִזְרֹק',
      futureF: 'תִּזְרֹק',
      inf: 'לִזְרֹק',
      forms: ['זרק', 'זרקה', 'זורק', 'זורקת', 'לזרוק', 'לזרק']
    },
    'ח-ב-ק': {
      root: 'ח–ב–ק',
      meaning: 'hug',
      presentM: 'מְחַבֵּק',
      presentF: 'מְחַבֶּקֶת',
      pastM: 'חִבֵּק',
      pastF: 'חִבְּקָה',
      futureM: 'יְחַבֵּק',
      futureF: 'תְּחַבֵּק',
      inf: 'לְחַבֵּק',
      forms: ['חיבק', 'חיבקה', 'חבק', 'חבקה', 'וחיבק', 'וחיבקה', 'וחבק', 'וחבקה']
    },
    'צ-ח-ק': {
      root: 'צ–ח–ק',
      meaning: 'laugh',
      presentM: 'צוֹחֵק',
      presentF: 'צוֹחֶקֶת',
      pastM: 'צָחַק',
      pastF: 'צָחֲקָה',
      futureM: 'יִצְחַק',
      futureF: 'תִּצְחַק',
      inf: 'לִצְחֹק',
      forms: ['צחק', 'צחקה', 'צוחק', 'צוחקת']
    },
    'ח-י-ך': {
      root: 'ח–י–ך',
      meaning: 'smile',
      presentM: 'מְחַיֵּךְ',
      presentF: 'מְחַיֶּכֶת',
      pastM: 'חִיֵּךְ',
      pastF: 'חִיְּכָה',
      futureM: 'יְחַיֵּךְ',
      futureF: 'תְּחַיֵּךְ',
      inf: 'לְחַיֵּךְ',
      forms: ['חייך', 'חייכה', 'חיך', 'חיכה']
    },
    'ע-ק-ב': {
      root: 'ע–ק–ב',
      meaning: 'follow',
      presentM: 'עוֹקֵב',
      presentF: 'עוֹקֶבֶת',
      pastM: 'עָקַב',
      pastF: 'עָקְבָה',
      futureM: 'יַעֲקֹב',
      futureF: 'תַּעֲקֹב',
      inf: 'לַעֲקֹב',
      forms: ['עקב', 'עקבה']
    },
    'מ-צ-א': {
      root: 'מ–צ–א',
      meaning: 'find',
      presentM: 'מוֹצֵא',
      presentF: 'מוֹצֵאת',
      pastM: 'מָצָא',
      pastF: 'מָצְאָה',
      futureM: 'יִמְצָא',
      futureF: 'תִּמְצָא',
      inf: 'לִמְצֹא',
      forms: ['מצא', 'מצאה', 'מצאו', 'מצאי', 'ומצאו', 'למצוא', 'למצא']
    },
    'ש-ת-ה': {
      root: 'ש–ת–ה',
      meaning: 'drink',
      presentM: 'שׁוֹתֶה',
      presentF: 'שׁוֹתָה',
      pastM: 'שָׁתָה',
      pastF: 'שָׁתְתָה',
      futureM: 'יִשְׁתֶּה',
      futureF: 'תִּשְׁתֶּה',
      inf: 'לִשְׁתּוֹת',
      forms: ['שתה', 'שתו', 'לשתות']
    },
    'א-כ-ל': {
      root: 'א–כ–ל',
      meaning: 'eat',
      presentM: 'אוֹכֵל',
      presentF: 'אוֹכֶלֶת',
      pastM: 'אָכַל',
      pastF: 'אָכְלָה',
      futureM: 'יֹאכַל',
      futureF: 'תֹּאכַל',
      inf: 'לֶאֱכֹל',
      forms: ['אכל', 'לאכול']
    },
    'ש-מ-ר': {
      root: 'ש–מ–ר',
      meaning: 'guard / watch / keep',
      presentM: 'שׁוֹמֵר',
      presentF: 'שׁוֹמֶרֶת',
      pastM: 'שָׁמַר',
      pastF: 'שָׁמְרָה',
      futureM: 'יִשְׁמֹר',
      futureF: 'תִּשְׁמֹר',
      inf: 'לִשְׁמֹר',
      forms: ['שמר', 'שומר', 'שמרו', 'ושמר']
    },
    'ס-ל-ח': {
      root: 'ס–ל–ח',
      meaning: 'forgive',
      presentM: 'סוֹלֵחַ',
      presentF: 'סוֹלַחַת',
      pastM: 'סָלַח',
      pastF: 'סָלְחָה',
      futureM: 'יִסְלַח',
      futureF: 'תִּסְלַח',
      inf: 'לִסְלֹחַ',
      forms: ['סלח']
    },
    'פ-ל-ל': {
      root: 'פ–ל–ל',
      meaning: 'pray',
      presentM: 'מִתְפַּלֵּל',
      presentF: 'מִתְפַּלֶּלֶת',
      pastM: 'הִתְפַּלֵּל',
      pastF: 'הִתְפַּלְּלָה',
      futureM: 'יִתְפַּלֵּל',
      futureF: 'תִּתְפַּלֵּל',
      inf: 'לְהִתְפַּלֵּל',
      forms: ['התפלל', 'והתפלל']
    },
    'י-ר-ד': {
      root: 'י–ר–ד',
      meaning: 'come down / fall (rain)',
      presentM: 'יוֹרֵד',
      presentF: 'יוֹרֶדֶת',
      pastM: 'יָרַד',
      pastF: 'יָרְדָה',
      futureM: 'יֵרֵד',
      futureF: 'תֵּרֵד',
      inf: 'לָרֶדֶת',
      forms: ['ירד', 'יורד']
    },
    'ב-נ-ה': {
      root: 'ב–נ–ה',
      meaning: 'build',
      presentM: 'בּוֹנֶה',
      presentF: 'בּוֹנָה',
      pastM: 'בָּנָה',
      pastF: 'בָּנְתָה',
      futureM: 'יִבְנֶה',
      futureF: 'תִּבְנֶה',
      inf: 'לִבְנוֹת',
      forms: ['בנה', 'לבנות']
    },
    'ש-ל-ח': {
      root: 'ש–ל–ח',
      meaning: 'send',
      presentM: 'שׁוֹלֵחַ',
      presentF: 'שׁוֹלַחַת',
      pastM: 'שָׁלַח',
      pastF: 'שָׁלְחָה',
      futureM: 'יִשְׁלַח',
      futureF: 'תִּשְׁלַח',
      inf: 'לִשְׁלֹחַ',
      forms: ['שלח', 'שלחו', 'ושלחו']
    },
    'נ-ת-ן': {
      root: 'נ–ת–ן',
      meaning: 'give',
      presentM: 'נוֹתֵן',
      presentF: 'נוֹתֶנֶת',
      pastM: 'נָתַן',
      pastF: 'נָתְנָה',
      futureM: 'יִתֵּן',
      futureF: 'תִּתֵּן',
      inf: 'לָתֵת',
      forms: ['נתן', 'ונתנה', 'שתיתן', 'שתתן']
    },
    'ל-ק-ח': {
      root: 'ל–ק–ח',
      meaning: 'take',
      presentM: 'לוֹקֵחַ',
      presentF: 'לוֹקַחַת',
      pastM: 'לָקַח',
      pastF: 'לָקְחָה',
      futureM: 'יִקַּח',
      futureF: 'תִּקַּח',
      inf: 'לָקַחַת',
      forms: ['לקח']
    },
    'ר-ו-ץ': {
      root: 'ר–ו–ץ',
      meaning: 'run',
      presentM: 'רָץ',
      presentF: 'רָצָה',
      pastM: 'רָץ',
      pastF: 'רָצָה',
      futureM: 'יָרוּץ',
      futureF: 'תָּרוּץ',
      inf: 'לָרוּץ',
      forms: ['רץ', 'רצה', 'רצו']
    },
    'ר-א-ה': {
      root: 'ר–א–ה',
      meaning: 'see',
      presentM: 'רוֹאֶה',
      presentF: 'רוֹאָה',
      pastM: 'רָאָה',
      pastF: 'רָאֲתָה',
      futureM: 'יִרְאֶה',
      futureF: 'תִּרְאֶה',
      inf: 'לִרְאוֹת',
      forms: ['ראתה', 'מראה']
    },
    'ש-ט-ף': {
      root: 'ש–ט–ף',
      meaning: 'wash / rinse',
      presentM: 'שׁוֹטֵף',
      presentF: 'שׁוֹטֶפֶת',
      pastM: 'שָׁטַף',
      pastF: 'שָׁטְפָה',
      futureM: 'יִשְׁטֹף',
      futureF: 'תִּשְׁטֹף',
      inf: 'לִשְׁטֹף',
      forms: ['שטפה', 'ושטפה', 'שוטפים']
    },
    'ש-מ-ח': {
      root: 'ש–מ–ח',
      meaning: 'be happy / rejoice',
      presentM: 'שָׂמֵחַ',
      presentF: 'שְׂמֵחָה',
      pastM: 'שָׂמַח',
      pastF: 'שָׂמְחָה',
      futureM: 'יִשְׂמַח',
      futureF: 'תִּשְׂמַח',
      inf: 'לִשְׂמֹחַ',
      forms: ['שמח', 'שמחו', 'ושמח']
    },
    'ח-פ-ש': {
      root: 'ח–פ–שׂ',
      meaning: 'search / look for',
      presentM: 'מְחַפֵּשׂ',
      presentF: 'מְחַפֶּשֶׂת',
      pastM: 'חִפֵּשׂ',
      pastF: 'חִפְּשָׂה',
      futureM: 'יְחַפֵּשׂ',
      futureF: 'תְּחַפֵּשׂ',
      inf: 'לְחַפֵּשׂ',
      forms: ['חפשו', 'חפשי']
    },
    'ב-ל-ע': {
      root: 'ב–ל–ע',
      meaning: 'swallow',
      presentM: 'בּוֹלֵעַ',
      presentF: 'בּוֹלַעַת',
      pastM: 'בָּלַע',
      pastF: 'בָּלְעָה',
      futureM: 'יִבְלַע',
      futureF: 'תִּבְלַע',
      inf: 'לִבְלֹעַ',
      forms: ['בלע', 'שבלע']
    },
    'ב-ק-ש': {
      root: 'ב–ק–שׁ',
      meaning: 'ask / request',
      presentM: 'מְבַקֵּשׁ',
      presentF: 'מְבַקֶּשֶׁת',
      pastM: 'בִּקֵּשׁ',
      pastF: 'בִּקְּשָׁה',
      futureM: 'יְבַקֵּשׁ',
      futureF: 'תְּבַקֵּשׁ',
      inf: 'לְבַקֵּשׁ',
      forms: ['ביקש', 'בקש']
    },
    'ה-ל-ך': {
      root: 'ה–ל–ך',
      meaning: 'walk / go',
      presentM: 'הוֹלֵךְ',
      presentF: 'הוֹלֶכֶת',
      pastM: 'הָלַךְ',
      pastF: 'הָלְכָה',
      futureM: 'יֵלֵךְ',
      futureF: 'תֵּלֵךְ',
      inf: 'לָלֶכֶת',
      forms: ['הלך', 'ללכת']
    },
    'פ-ח-ד': {
      root: 'פ–ח–ד',
      meaning: 'be afraid',
      presentM: 'מְפַחֵד',
      presentF: 'מְפַחֶדֶת',
      pastM: 'פָּחַד',
      pastF: 'פָּחֲדָה',
      futureM: 'יְפַחֵד',
      futureF: 'תְּפַחֵד',
      inf: 'לְפַחֵד',
      forms: ['פחד', 'מפחד', 'שהפחיד', 'הפחיד']
    },
    'כ-נ-ס': {
      root: 'כ–נ–ס',
      meaning: 'go inside / enter',
      presentM: 'נִכְנָס',
      presentF: 'נִכְנֶסֶת',
      pastM: 'נִכְנַס',
      pastF: 'נִכְנְסָה',
      futureM: 'יִכָּנֵס',
      futureF: 'תִּכָּנֵס',
      inf: 'לְהִכָּנֵס',
      forms: ['נכנסה']
    },
    'ח-ז-ר': {
      root: 'ח–ז–ר',
      meaning: 'return / come back',
      presentM: 'חוֹזֵר',
      presentF: 'חוֹזֶרֶת',
      pastM: 'חָזַר',
      pastF: 'חָזְרָה',
      futureM: 'יַחְזֹר',
      futureF: 'תַּחְזֹר',
      inf: 'לַחְזֹר',
      forms: ['חזר', 'כשחזרה']
    },
    'י-צ-א': {
      root: 'י–צ–א',
      meaning: 'go out / take out',
      presentM: 'מוֹצִיא',
      presentF: 'מוֹצִיאָה',
      pastM: 'הוֹצִיא',
      pastF: 'הוֹצִיאָה',
      futureM: 'יוֹצִיא',
      futureF: 'תּוֹצִיא',
      inf: 'לְהוֹצִיא',
      forms: ['הוציא', 'הוציאה', 'והוציאה']
    },
    'ק-ש-ב': {
      root: 'ק–ש–ב',
      meaning: 'listen',
      presentM: 'מַקְשִׁיב',
      presentF: 'מַקְשִׁיבָה',
      pastM: 'הִקְשִׁיב',
      pastF: 'הִקְשִׁיבָה',
      futureM: 'יַקְשִׁיב',
      futureF: 'תַּקְשִׁיב',
      inf: 'לְהַקְשִׁיב',
      forms: ['הקשיבה']
    },
    'צ-י-ר': {
      root: 'צ–י–ר',
      meaning: 'draw / paint',
      presentM: 'מְצַיֵּר',
      presentF: 'מְצַיֶּרֶת',
      pastM: 'צִיֵּר',
      pastF: 'צִיְּרָה',
      futureM: 'יְצַיֵּר',
      futureF: 'תְּצַיֵּר',
      inf: 'לְצַיֵּר',
      forms: ['לצייר', 'לציר', 'צייר', 'ציר']
    },
    'ס-ב-ב': {
      root: 'ס–ב–ב',
      meaning: 'spin / turn',
      presentM: 'מְסוֹבֵב',
      presentF: 'מְסוֹבֶבֶת',
      pastM: 'סוֹבֵב',
      pastF: 'סוֹבְבָה',
      futureM: 'יְסוֹבֵב',
      futureF: 'תְּסוֹבֵב',
      inf: 'לְסוֹבֵב',
      forms: ['סובב', 'סבב']
    },
    'ע-ל-ה': {
      root: 'ע–ל–ה',
      meaning: 'go up / climb',
      presentM: 'עוֹלֶה',
      presentF: 'עוֹלָה',
      pastM: 'עָלָה',
      pastF: 'עָלְתָה',
      futureM: 'יַעֲלֶה',
      futureF: 'תַּעֲלֶה',
      inf: 'לַעֲלוֹת',
      forms: ['ועלה']
    },
    'ע-ש-ה': {
      root: 'ע–שׂ–ה',
      meaning: 'do / make',
      presentM: 'עוֹשֶׂה',
      presentF: 'עוֹשָׂה',
      pastM: 'עָשָׂה',
      pastF: 'עָשְׂתָה',
      futureM: 'יַעֲשֶׂה',
      futureF: 'תַּעֲשֶׂה',
      inf: 'לַעֲשׂוֹת',
      forms: ['עשתה', 'ועשתה', 'לעשות']
    },
    'ב-ט-ח': {
      root: 'ב–ט–ח',
      meaning: 'trust',
      presentM: 'בּוֹטֵחַ',
      presentF: 'בּוֹטַחַת',
      pastM: 'בָּטַח',
      pastF: 'בָּטְחָה',
      futureM: 'יִבְטַח',
      futureF: 'תִּבְטַח',
      inf: 'לִבְטֹחַ',
      forms: ['לבטוח', 'לבטח']
    },
    'נ-פ-ל': {
      root: 'נ–פ–ל',
      meaning: 'fall / land',
      presentM: 'נוֹפֵל',
      presentF: 'נוֹפֶלֶת',
      pastM: 'נָפַל',
      pastF: 'נָפְלָה',
      futureM: 'יִפֹּל',
      futureF: 'תִּפֹּל',
      inf: 'לִפֹּל',
      forms: ['נפל']
    },
    'ח-ל-ק': {
      root: 'ח–ל–ק',
      meaning: 'share / divide',
      presentM: 'מְחַלֵּק',
      presentF: 'מְחַלֶּקֶת',
      pastM: 'חִלֵּק',
      pastF: 'חִלְּקָה',
      futureM: 'יְחַלֵּק',
      futureF: 'תְּחַלֵּק',
      inf: 'לְחַלֵּק',
      forms: ['חילק', 'חלק']
    },
    'א-ה-ב': {
      root: 'א–ה–ב',
      meaning: 'love',
      presentM: 'אוֹהֵב',
      presentF: 'אוֹהֶבֶת',
      pastM: 'אָהַב',
      pastF: 'אָהֲבָה',
      futureM: 'יֹאהַב',
      futureF: 'תֹּאהַב',
      inf: 'לֶאֱהֹב',
      forms: ['שאהב', 'ואוהב']
    },
    'י-ש-ב': {
      root: 'י–ש–ב',
      meaning: 'sit',
      presentM: 'יוֹשֵׁב',
      presentF: 'יוֹשֶׁבֶת',
      pastM: 'יָשַׁב',
      pastF: 'יָשְׁבָה',
      futureM: 'יֵשֵׁב',
      futureF: 'תֵּשֵׁב',
      inf: 'לָשֶׁבֶת',
      forms: ['ישב']
    },
    'י-ש-ן': {
      root: 'י–ש–ן',
      meaning: 'sleep',
      presentM: 'יָשֵׁן',
      presentF: 'יְשֵׁנָה',
      pastM: 'יָשַׁן',
      pastF: 'יָשְׁנָה',
      futureM: 'יִישַׁן',
      futureF: 'תִּישַׁן',
      inf: 'לִישֹׁן',
      forms: ['ישן', 'ישנים', 'לישון', 'לישן']
    },
    'ק-ר-א': {
      root: 'ק–ר–א',
      meaning: 'read / call',
      presentM: 'קוֹרֵא',
      presentF: 'קוֹרֵאת',
      pastM: 'קָרָא',
      pastF: 'קָרְאָה',
      futureM: 'יִקְרָא',
      futureF: 'תִּקְרָא',
      inf: 'לִקְרֹא',
      forms: ['קראי', 'ולקרוא', 'ולקרא']
    }
  };

  // Build quick plain-form -> verb family lookup table
  const FORM_INDEX = Object.create(null);
  Object.keys(VERB_FAMILIES).forEach((k) => {
    const fam = VERB_FAMILIES[k];
    fam.forms.forEach((f) => { FORM_INDEX[f] = fam; });
  });

  // Helpful prefix explanations for young bilingual Hebrew readers
  const PREFIX_MAP = [
    { prefix: 'וה', label: 'וְ (and) + הַ (the)' },
    { prefix: 'כש', label: 'כְּשֶׁ (when)' },
    { prefix: 'ול', label: 'וְ (and) + לְ (to)' },
    { prefix: 'מה', label: 'מֵ (from) + הַ (the)' },
    { prefix: 'שה', label: 'שֶׁ (that) + הַ (the)' },
    { prefix: 'ב', label: 'בְּ (in / at / on)' },
    { prefix: 'ל', label: 'לְ (to / for)' },
    { prefix: 'מ', label: 'מִ (from)' },
    { prefix: 'ו', label: 'וְ (and)' },
    { prefix: 'ה', label: 'הַ (the)' },
    { prefix: 'ש', label: 'שֶׁ (that / who)' }
  ];

  function stripNiqqud(s) {
    return (s || '').replace(/[\u0591-\u05C7]/g, '').replace(/[“”"'.,!?;:()\[\]]/g, '').trim();
  }

  function lookupVerbFamily(word) {
    const plain = stripNiqqud(word);
    return FORM_INDEX[plain] || null;
  }

  function lookupPrefixHint(word, dictObj) {
    const plain = stripNiqqud(word);
    if (!plain || plain.length < 4 || !dictObj) return null;
    for (const p of PREFIX_MAP) {
      if (plain.startsWith(p.prefix)) {
        const stem = plain.slice(p.prefix.length);
        if (stem.length >= 2 && dictObj[stem]) {
          return { prefixLabel: p.label, stem, stemMeaning: dictObj[stem] };
        }
      }
    }
    return null;
  }

  window.G3R = window.G3R || {};
  window.G3R.heRoots = {
    VERB_FAMILIES,
    lookupVerbFamily,
    lookupPrefixHint
  };
})();

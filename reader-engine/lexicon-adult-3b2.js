(function () {
  // =========================================================================
  // Shaar HaLashon — Reviewed Adult Lexicon: Batch 3B (part 2)
  // Covers: Rambam Hilchot Talmud Torah Ch. 6–7 (Honor of Scholars & Nidui/Cherem).
  // Merges into window.ReaderEngine.adultCore before LexicalEngine.create().
  // =========================================================================

  const ROOTS_3B2 = {
    'root.n-d-h': { id: 'root.n-d-h', radicals: ['נ', 'ד', 'ה'], display: 'נ–ד–ה', explanation: 'Banishing, ostracizing, and placing under a halachic ban (נִדּוּי).', status: 'reviewed' },
    'root.p-r-r': { id: 'root.p-r-r', radicals: ['פ', 'ר', 'ר'], display: 'פ–ר–ר', explanation: 'Annulling, revoking (הֲפָרָה), and breaking a ban or vow.', status: 'reviewed' },
    'root.sh-v-ch': { id: 'root.sh-v-ch', radicals: ['ש', 'ב', 'ח'], display: 'שׁ–ב–ח', explanation: 'Praising, acclaiming, and improving.', status: 'reviewed' },
    'root.h-p-k': { id: 'root.h-p-k', radicals: ['ה', 'פ', 'ך'], display: 'ה–פ–ך', explanation: 'Turning away, reversing, and transforming.', status: 'reviewed' },
    'root.m-k-r': { id: 'root.m-k-r', radicals: ['מ', 'כ', 'ר'], display: 'מ–כ–ר', explanation: 'Selling and commerce.', status: 'reviewed' },
    'root.t-r-ch': { id: 'root.t-r-ch', radicals: ['ט', 'ר', 'ח'], display: 'ט–ר–ח', explanation: 'Bothering, troubling, and exerting effort.', status: 'reviewed' },
    'root.r-k-v': { id: 'root.r-k-v', radicals: ['ר', 'כ', 'ב'], display: 'ר–כ–ב', explanation: 'Riding (an animal or vehicle).', status: 'reviewed' },
    'root.k-n-s.2': { id: 'root.k-n-s.2', radicals: ['ק', 'נ', 'ס'], display: 'ק–נ–ס', explanation: 'Fining, imposing a monetary penalty (קְנָס).', status: 'reviewed' },
    'root.n-z-k': { id: 'root.n-z-k', radicals: ['נ', 'ז', 'ק'], display: 'נ–ז–ק', explanation: 'Damaging, causing injury/loss (הֶזֵּק / נֶזֶק).', status: 'reviewed' },
    'root.sh-l-ch': { id: 'root.sh-l-ch', radicals: ['ש', 'ל', 'ח'], display: 'שׁ–ל–ח', explanation: 'Sending, dispatching, and messenger (שָׁלִיחַ).', status: 'reviewed' },
    'root.l-k-h': { id: 'root.l-k-h', radicals: ['ל', 'ק', 'ה'], display: 'ל–ק–ה', explanation: 'Administering lashes (מַלְקוֹת) and physical discipline.', status: 'reviewed' },
    'root.ch-t-a': { id: 'root.ch-t-a', radicals: ['ח', 'ט', 'א'], display: 'ח–ט–א', explanation: 'Sinning, missing the mark, and sin (חֵטְא).', status: 'reviewed' },
    'root.s-l-ch': { id: 'root.s-l-ch', radicals: ['ס', 'ל', 'ח'], display: 'ס–ל–ח', explanation: 'Forgiving, pardoning, and absolving.', status: 'reviewed' },
    'root.ch-r-p': { id: 'root.ch-r-p', radicals: ['ח', 'ר', 'ף'], display: 'ח–ר–ף', explanation: 'Insulting, reproaching, and reviling (חֶרְפָּה).', status: 'reviewed' },
    'root.n-k-m': { id: 'root.n-k-m', radicals: ['נ', 'ק', 'ם'], display: 'נ–ק–ם', explanation: 'Taking vengeance and retaliation.', status: 'reviewed' },
    'root.n-t-r.2': { id: 'root.n-t-r.2', radicals: ['נ', 'ט', 'ר'], display: 'נ–ט–ר', explanation: 'Bearing a grudge (נֹטֵר) or guarding.', status: 'reviewed' },
    'root.a-n-sh': { id: 'root.a-n-sh', radicals: ['ע', 'נ', 'ש'], display: 'ע–נ–שׁ', explanation: 'Punishing and penalty (עֹנֶשׁ).', status: 'reviewed' },
    'root.b-d-l': { id: 'root.b-d-l', radicals: ['ב', 'ד', 'ל'], display: 'ב–ד–ל', explanation: 'Separating, setting apart, and distinguishing.', status: 'reviewed' },
    'root.s-p-d': { id: 'root.s-p-d', radicals: ['ס', 'פ', 'ד'], display: 'ס–פ–ד', explanation: 'Eulogizing and mourning publicly.', status: 'reviewed' },
    'root.s-m-k': { id: 'root.s-m-k', radicals: ['ס', 'מ', 'ך'], display: 'ס–מ–ך', explanation: 'Supporting, leaning on, and ordaining (סְמִיכָה).', status: 'reviewed' },
    'root.g-v-h': { id: 'root.g-v-h', radicals: ['ג', 'ב', 'ה', 'י'], display: 'ג–ב–ה / ג–ב–י', explanation: 'Collecting (taxes/debts).', status: 'reviewed' },
    'root.m-a-s': { id: 'root.m-a-s', radicals: ['מ', 'א', 'ס'], display: 'מ–א–ס', explanation: 'Rejecting, despising, and spurning.', status: 'reviewed' },
    'root.sh-v-a': { id: 'root.sh-v-a', radicals: ['ש', 'ב', 'ע'], display: 'שׁ–ב–ע', explanation: 'Swearing an oath (שְׁבוּעָה).', status: 'reviewed' },
    'root.g-r-sh': { id: 'root.g-r-sh', radicals: ['ג', 'ר', 'ש'], display: 'ג–ר–שׁ', explanation: 'Divorcing and sending away.', status: 'reviewed' },
    'root.p-r-tz': { id: 'root.p-r-tz', radicals: ['פ', 'ר', 'ץ'], display: 'פ–ר–ץ', explanation: 'Breaking through, breaching boundaries.', status: 'reviewed' }
  };

  const EXTRA_FORMS_3B2 = {
    'lex.he.av': [
      { vocalized: 'אַב', grammar: 'construct (head/father of — in אַב בֵּית דִּין)' },
      { vocalized: 'אֲבִיהֶן', grammar: 'their father' }
    ],
    'lex.he.panim': [
      { vocalized: 'פְּנֵיהֶן', grammar: 'their faces' },
      { vocalized: 'מִפָּנָיו', grammar: 'from before him / out of respect for him' }
    ],
    'lex.he.makom': [
      { vocalized: 'בִּמְקוֹמוֹ', grammar: 'in his place' },
      { vocalized: 'בִּמְקוֹמָן', grammar: 'in their place' },
      { vocalized: 'לִמְקוֹמוֹ', grammar: 'to his/its place' },
      { vocalized: 'לִמְקוֹמָם', grammar: 'to their place' }
    ],
    'lex.he.amad': [
      { vocalized: 'עוֹמְדִין', grammar: 'present m. pl. (stand / rise)' },
      { vocalized: 'יַעַמְדוּ', grammar: 'future 3pl.' },
      { vocalized: 'תָּקוּם', grammar: 'see lex.he.kam' }
    ],
    'lex.he.yashav': [
      { vocalized: 'יוֹשְׁבִין', grammar: 'present m. pl. (sit)' },
      { vocalized: 'שְׁבוּ', grammar: 'imperative m. pl. (sit down! — NOT “in which”!)' }
    ],
    'lex.he.natan': [
      { vocalized: 'לִתֵּן', grammar: 'Rabbinic infinitive (to give)' },
      { vocalized: 'יִתְנוּ', grammar: 'future 3pl.' },
      { vocalized: 'תִּתֵּן', grammar: 'future 2m. sg.' },
      { vocalized: 'נוֹתְנִין', grammar: 'present m. pl. (give)' },
      { vocalized: 'נוֹתְנָן', grammar: 'gives them' }
    ],
    'lex.he.halakh': [
      { vocalized: 'יֵלֵךְ', grammar: 'future 3m. sg. (will go)' },
      { vocalized: 'לֵילֵךְ', grammar: 'Rabbinic infinitive (to go / walk)' },
      { vocalized: 'הוֹלְכִין', grammar: 'present m. pl. (walk / go)' },
      { vocalized: 'הָלְכוּ', grammar: 'past 3pl.' },
      { vocalized: 'מְהַלֵּךְ', grammar: 'Pi’el part. (one who walks)' }
    ],
    'lex.he.mutar': [
      { vocalized: 'מַתִּיר', grammar: 'Hif’il part. m. sg. (permits / releases ban)' },
      { vocalized: 'מַתִּירִין', grammar: 'Hif’il part. pl. (release a ban / permit)' },
      { vocalized: 'מַתִּירִים', grammar: 'Hif’il part. pl.' },
      { vocalized: 'לְהַתִּיר', grammar: 'Hif’il inf. (to lift a ban / permit)' },
      { vocalized: 'לְהַתִּירוֹ', grammar: 'to release him from the ban' },
      { vocalized: 'יַתִּיר', grammar: 'Hif’il future 3m. sg.' },
      { vocalized: 'יַתִּירוּ', grammar: 'Hif’il future 3pl.' },
      { vocalized: 'הִתִּירוּהוּ', grammar: 'past 3pl. + him (they released him)' }
    ],
    'lex.he.ba': [
      { vocalized: 'בָּאִין', grammar: 'present m. pl. (come / arrive)' },
      { vocalized: 'בָּאוּ', grammar: 'past 3pl.' }
    ],
    'lex.he.asah': [
      { vocalized: 'עוֹשִׂין', grammar: 'present m. pl. (do / make)' }
    ],
    'lex.he.raah': [
      { vocalized: 'רָאוּ', grammar: 'past 3pl. / imp. (saw / see!)' },
      { vocalized: 'רוֹאֶה', grammar: 'present m. sg. (one who sees)' },
      { vocalized: 'יִרְאֵהוּ', grammar: 'future 3m. sg. + him (sees him)' },
      { vocalized: 'יִרְאוּ', grammar: 'future 3pl.' }
    ],
    'lex.he.bazah': [
      { vocalized: 'לְבַזּוֹת', grammar: 'Pi’el inf. (to disgrace / despise)' },
      { vocalized: 'מְבַזֶּה', grammar: 'Pi’el part. (one who disgraces)' },
      { vocalized: 'בִּזּוּ', grammar: 'Pi’el past 3pl.' },
      { vocalized: 'בִּזָּהוּ', grammar: 'disgraced him' },
      { vocalized: 'בוֹזִים', grammar: 'present m. pl.' },
      { vocalized: 'יִתְבַּזּוּ', grammar: 'Hitpa’el future 3pl. (will be disgraced)' }
    ],
    'lex.he.machal': [
      { vocalized: 'מָחוּל', grammar: 'passive part. (forgiven / waived)' },
      { vocalized: 'מוֹחֲלִים', grammar: 'present m. pl. (forgive)' }
    ],
    'lex.he.tzarikh': [
      { vocalized: 'צְרִיכִין', grammar: 'm. pl. (need / must)' },
      { vocalized: 'צֹרֶךְ', grammar: 'noun (need / necessity)' }
    ],
    'lex.he.kava': [{ vocalized: 'קָבְעוּ', grammar: 'past 3pl. (established)' }],
    'lex.he.chilel': [{ vocalized: 'מְחַלֵּל', grammar: 'Pi’el part. (desecrates)' }],
    'lex.he.shachach': [{ vocalized: 'מְשַׁכֵּחַ', grammar: 'forgets' }],
    'lex.he.hiniach': [
      { vocalized: 'מַנִּיחִים', grammar: 'Hif’il part. pl. (leave / place)' },
      { vocalized: 'מַנִּיחִין', grammar: 'Hif’il part. pl. (Rabbinic)' },
      { vocalized: 'מְנִיחִים', grammar: 'variant pointing (leave / place)' }
    ],
    'lex.he.yada': [{ vocalized: 'יוֹדְעִים', grammar: 'present m. pl.' }],
    'lex.he.ein': [
      { vocalized: 'אֵינָן', grammar: 'they are not' },
      { vocalized: 'שֵׁאֵינָן', grammar: 'typo/plene variant of שֶׁאֵינָן (TT 7:8)' }
    ],
    'lex.he.im.with': [{ vocalized: 'עִמְּךָ', grammar: 'with you' }],
    'lex.he.laylah': [{ vocalized: 'לָיְלָה', grammar: 'night (pausal kamatz)' }],
    'lex.he.meat': [{ vocalized: 'מְּעָט', grammar: 'a little (pausal/Biblical)' }],
    'lex.he.ishah': [{ vocalized: 'אִשְׁתּוֹ', grammar: 'his wife' }],
    'lex.he.rosh': [{ vocalized: 'רָאשֵׁי', grammar: 'construct pl. (heads of / leaders of)' }],
    'lex.he.arur': [{ vocalized: 'אָלָה', grammar: 'curse / oath (see lex.he.alah.curse)' }],
    'lex.he.chayav': [{ vocalized: 'מְחַיְּבִים', grammar: 'Pi’el part. pl. (obligate / require)' }],
    'lex.he.hikir': [{ vocalized: 'מַכִּירֵיהֶן', grammar: 'those who know/recognize them' }],
    'lex.he.shamar': [{ vocalized: 'שׁוֹמְרִים', grammar: 'guards / observers (pl.)' }],
    'lex.he.matza': [{ vocalized: 'מְצוּיִין', grammar: 'found / common (pl.)' }],
    'lex.he.asak': [{ vocalized: 'מִתְעַסְּקִין', grammar: 'Hitpa’el part. pl. (engage in)' }],
    'lex.he.hirbah': [{ vocalized: 'מְרֻבֶּה', grammar: 'Pu’al adj. (great / abundant)' }],
    'lex.he.be.prep': [{ vocalized: 'בְּעַצְמָן', grammar: 'by themselves' }],
    'lex.he.parnes': [{ vocalized: 'פַּרְנָסָתוֹ', grammar: 'his livelihood' }],
    'lex.he.kibel': [{ vocalized: 'קִבֵּל', grammar: 'past 3m. sg. (accepted / received)' }],
    'lex.he.kodesh': [{ vocalized: 'קָדָשִׁים', grammar: 'holy things / sacrificial offerings' }],
    'lex.he.shemuah': [{ vocalized: 'שְׁמוּעָתוֹ', grammar: 'his report / reputation' }],
    'lex.he.sar': [{ vocalized: 'יָסִיר', grammar: 'Hif’il future 3m. sg. (will remove)' }],
    'lex.he.akhal': [{ vocalized: 'אֲכִילַת', grammar: 'eating of' }],
    'lex.he.hecherim': [{ vocalized: 'מֻחְרָם', grammar: 'Hof’al part. (placed under cherem)' }],
    'lex.he.achar.after': [{ vocalized: 'אַחֲרֵיהֶם', grammar: 'after them' }],
    'lex.he.melakhah': [{ vocalized: 'מְלַאכְתָּן', grammar: 'their work / craft' }],
    'lex.he.umanut': [{ vocalized: 'אֻמָּנֻיּוֹת', grammar: 'f. pl. (crafts / trades)' }],
    'lex.he.kibetz': [{ vocalized: 'אֲקַבְּצֵם', grammar: 'Pi’el future 1sg. + them' }],
    'lex.he.chok': [{ vocalized: 'חֻקֹּתַי', grammar: 'My statutes' }, { vocalized: 'חֻקּוֹתַי', grammar: 'My statutes' }],
    'lex.he.din': [{ vocalized: 'דִּינִים', grammar: 'm. pl. (laws / penalties)' }],
    'lex.he.kadam': [{ vocalized: 'מַקְדִּימִין', grammar: 'Hif’il part. pl. (greet first / precede)' }],
    'lex.he.nahag': [{ vocalized: 'נוֹהֲגִין', grammar: 'present m. pl. (practice / act)' }, { vocalized: 'לְהַנְהִיג', grammar: 'Hif’il inf. (to lead / govern)' }],
    'lex.he.chizer': [{ vocalized: 'לְחַזֵּר', grammar: 'to go around' }],
    'lex.he.chazar': [{ vocalized: 'חָזַר', grammar: 'past 3m. sg. (returned / repented)' }],
    'lex.he.shatah': [{ vocalized: 'שׁוֹתֶה', grammar: 'present m. sg. (drinks)' }],
    'lex.he.sakhar.hire': [
      { vocalized: 'שׂוֹכֵר', grammar: 'present m. sg. (hires)' },
      { vocalized: 'נִשְׂכָּר', grammar: 'Nif’al part. (is hired / rewarded)' },
      { vocalized: 'נִשְׂכָּרִין', grammar: 'Nif’al part. pl.' }
    ],
    'lex.he.chomer': [{ vocalized: 'יַחֲמִיר', grammar: 'is strict' }],
    'lex.he.hevi': [{ vocalized: 'מְבִיאִין', grammar: 'present m. pl. (bring)' }],
    'lex.he.zaken': [{ vocalized: 'זִקְנָה', grammar: 'noun (old age)' }],
    'lex.he.yisurin': [{ vocalized: 'לְיַסְּרוֹ', grammar: 'Pi’el inf. + him (to discipline him)' }],
    'lex.he.hadar': [{ vocalized: 'הָדַרְתָּ', grammar: 'past 2m. sg. (you shall honor — Lev. 19:32)' }],
    'lex.he.kanah': [{ vocalized: 'קָנָה', grammar: 'past 3m. sg. (acquired)' }],
    'lex.he.avar': [{ vocalized: 'יַעֲבֹר', grammar: 'future 3m. sg. (will pass / transgress)' }],
    'lex.he.hikhnis': [{ vocalized: 'נִכְנָסִים', grammar: 'Nif’al part. pl. (enter)' }, { vocalized: 'יִכָּנְסוּ', grammar: 'Nif’al future 3pl.' }],
    'lex.he.mechuvan': [{ vocalized: 'יְכַוֵּן', grammar: 'Pi’el future 3m. sg. (intends / aims)' }, { vocalized: 'מִתְכַּוֵּן', grammar: 'Hitpa’el part. (intends)' }],
    'lex.he.chutz': [{ vocalized: 'חִיצוֹנָה', grammar: 'adj. f. sg. (outer)' }, { vocalized: 'חוּצָה', grammar: 'outside / abroad (לָאָרֶץ)' }],
    'lex.he.shama': [{ vocalized: 'מַשְׁמָע', grammar: 'meaning / implication' }],
    'lex.he.navi': [{ vocalized: 'נְבִאָיו', grammar: 'His prophets (defective Biblical spelling)' }],
    'lex.he.amar': [{ vocalized: 'אָמְרָה', grammar: 'past 3f. sg. (she/it said)' }],
    'lex.he.ratzah': [{ vocalized: 'יְרַצֶּה', grammar: 'Pi’el future 3m. sg. (appeases / reconciles)' }],
    'lex.he.kibel': [{ vocalized: 'יְקַבֵּל', grammar: 'Pi’el future 3m. sg. (will accept / receive)' }, { vocalized: 'קִבֵּל', grammar: 'past 3m. sg. (accepted / received)' }],
    'lex.he.hotzi': [{ vocalized: 'הוֹצִיא', grammar: 'past 3m. sg. (brought out / caused)' }],
    'lex.he.matanah': [{ vocalized: 'מַתָּנוֹת', grammar: 'f. pl. (priestly gifts / presents)' }],
    'lex.he.kashal': [{ vocalized: 'מַכִשִׁיל', grammar: 'Hif’il part. (causes to stumble — typo in text)' }],
    'lex.he.yatza': [{ vocalized: 'יָצְאָה', grammar: 'past 3f. sg. (went out / emerged)' }],
    'lex.he.bein': [{ vocalized: 'בֵּינָהּ', grammar: 'between her (and him)' }],
    'lex.he.bayit': [{ vocalized: 'בֵּיתְךָ', grammar: 'your house' }],
    'lex.he.kavod': [{ vocalized: 'כְּבוֹדָן', grammar: 'their honor' }],
    'lex.he.bikesh': [{ vocalized: 'יְבַקֵּשׁ', grammar: 'Pi’el future 3m. sg. (will seek / ask)' }],
    'lex.he.barukh': [{ vocalized: 'נָאִים', grammar: 'm. pl. (pleasant / fitting)' }],
    'lex.he.chasidut': [{ vocalized: 'חֲסִידֵי', grammar: 'construct pl. (pious ones of)' }]
  };

  // Remove accidental duplicate placeholder if present
  delete EXTRA_FORMS_3B2['lex.he.chomer'];
  delete EXTRA_FORMS_3B2['lex.he.arur'];
  EXTRA_FORMS_3B2['lex.he.amad'].pop();

  const LEXEMES_3B2 = {
    // --- Core Particles & Connectors ---
    'lex.he.gam': {
      id: 'lex.he.gam', language: 'hebrew', headword: { vocalized: 'גַּם' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.gam.also', gloss: 'also / too / even', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'גַּם', grammar: 'conjunction' }],
      rich: { core: 'Also, too, even (additive particle).', biblical: 'TT 6:1.', daily: ['גַּם כֵּן — also'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kelapei': {
      id: 'lex.he.kelapei', language: 'hebrew', headword: { vocalized: 'כְּלַפֵּי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.kelapei.toward', gloss: 'toward / facing / with regard to', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּלַפֵּי', grammar: 'preposition' }],
      rich: { core: 'Facing, toward, or directed at.', biblical: 'TT 6:1: turning their faces toward the scholar.', daily: ['כְּלַפֵּי חוּץ — outward'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kelomar': {
      id: 'lex.he.kelomar', language: 'hebrew', headword: { vocalized: 'כְּלוֹמַר' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.kelomar.meaning', gloss: 'that is to say / in other words / meaning', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּלוֹמַר', grammar: 'adverb (כְּ + לוֹמַר)' }],
      rich: { core: 'Explanatory connector: “that is to say / meaning.”', biblical: 'TT 6:11.', daily: ['כְּלוֹמַר — in other words'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.minayin': {
      id: 'lex.he.minayin', language: 'hebrew', headword: { vocalized: 'מִנַּיִן' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.minayin.whence', gloss: 'from where? / how do we derive this?', domain: ['rabbinic', 'biblical'] }],
      forms: [{ vocalized: 'מִנַּיִן', grammar: 'interrogative adverb' }],
      rich: { core: 'From where? (used in halachah to ask for a Scriptural source).', biblical: 'TT 6:1.', daily: ['מִנַּיִן לָנוּ — how do we know?'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sham': {
      id: 'lex.he.sham', language: 'hebrew', headword: { vocalized: 'שָׁם' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.sham.there', gloss: 'there (location)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שָׁם', grammar: 'adverb (kamatz — distinct from שֵׁם “name”!)' }],
      rich: { core: 'There (distinct from שֵׁם “name”, tzere).', biblical: 'TT 6:2.', daily: ['כָּאן וְשָׁם — here and there'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kan': {
      id: 'lex.he.kan', language: 'hebrew', headword: { vocalized: 'כָּאן' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.kan.here', gloss: 'here (מִכָּאן וּמִכָּאן = on both sides)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כָּאן', grammar: 'adverb' }],
      rich: { core: 'Here (Rabbinic/Modern; Biblical פֹּה).', biblical: 'TT 6:3: “מִכָּאן וּמִכָּאן” (on either side).', daily: ['כָּאן — here'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mahoo': {
      id: 'lex.he.mahu', language: 'hebrew', headword: { vocalized: 'מַהוּ' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.mahu.whatis', gloss: 'what is? (contraction of מַה + הוּא)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מַהוּ', grammar: 'interrogative' }],
      rich: { core: 'What is it? (contraction of מַה הוּא).', biblical: 'TT 7:4.', daily: ['מַהוּ הַמִּנְהָג — what is the custom?'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.keivan': {
      id: 'lex.he.keivan', language: 'hebrew', headword: { vocalized: 'כֵּיוָן' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.keivan.since', gloss: 'once / since / as soon as', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כֵּיוָן', grammar: 'conjunction' }],
      rich: { core: 'Once, since, or as soon as (כֵּיוָן שֶׁ...).', biblical: 'TT 6:3.', daily: ['כֵּיוָן שֶׁ... — since...'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.bishvil': {
      id: 'lex.he.bishvil', language: 'hebrew', headword: { vocalized: 'בִּשְׁבִיל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.bishvil.for', gloss: 'for / because of / for the sake of', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'בִּשְׁבִילוֹ', grammar: 'for his sake / because of him' }],
      rich: { core: 'For the sake of / because of.', biblical: 'TT 6:14.', daily: ['בִּשְׁבִילִי — for me'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.biglal': {
      id: 'lex.he.biglal', language: 'hebrew', headword: { vocalized: 'בִּגְלַל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.biglal.because', gloss: 'because of / on account of', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'בִּגְלָלוֹ', grammar: 'because of him' }],
      rich: { core: 'On account of / because of.', biblical: 'TT 7:7.', daily: ['בִּגְלַל — because of'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.levado': {
      id: 'lex.he.levado', language: 'hebrew', headword: { vocalized: 'לְבַדּוֹ' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.levado.alone', gloss: 'alone / by himself', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לְבַדּוֹ', grammar: 'adv. (alone)' }],
      rich: { core: 'Alone / by himself.', biblical: 'TT 7:7.', daily: ['לְבַד — alone'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.atah.now': {
      id: 'lex.he.atah.now', language: 'hebrew', headword: { vocalized: 'עַתָּה' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.atah.now', gloss: 'now / at present', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'עַתָּה', grammar: 'adverb (ayin — distinct from אַתָּה “you”)' }],
      rich: { core: 'Now (spelled with ayin — distinct from pronoun אַתָּה “you”).', biblical: 'Hosea 8:10 (TT 6:10).', daily: ['עַד עַתָּה — until now'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.arba': {
      id: 'lex.he.arba', language: 'hebrew', headword: { vocalized: 'אַרְבַּע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arba.four', gloss: 'four', domain: ['general'] }],
      forms: [{ vocalized: 'אַרְבַּע', grammar: 'f. (four)' }, { vocalized: 'אַרְבָּעָה', grammar: 'm. (four)' }],
      rich: { core: 'The number four (TT 6:2: rising within four cubits אַרְבַּע אַמּוֹת).', biblical: 'TT 6:2–3.', daily: ['אַרְבַּע אַמּוֹת — four cubits'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.asarah': {
      id: 'lex.he.asarah', language: 'hebrew', headword: { vocalized: 'עֲשָׂרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.asarah.ten', gloss: 'ten (a quorum / minyan of ten)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'עֲשָׂרָה', grammar: 'm. (ten)' }, { vocalized: 'עֶשֶׂר', grammar: 'f. (ten)' }],
      rich: { core: 'The number ten (e.g., a minyan quorum of ten men).', biblical: 'TT 7:4.', daily: ['עֲשָׂרָה — ten'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shloshim': {
      id: 'lex.he.shloshim', language: 'hebrew', headword: { vocalized: 'שְׁלֹשִׁים' }, spellings: ['שלושים'], partOfSpeech: 'noun', rootId: 'root.sh-l-sh',
      senses: [{ id: 'sense.shloshim.thirty', gloss: 'thirty (days — standard duration of a nidui ban)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'שְׁלֹשִׁים', grammar: 'numeral (30)' }],
      rich: { core: 'Thirty (from שׁ–ל–שׁ; standard 30-day term of nidui and mourning).', biblical: 'TT 7:6.', daily: ['שְׁלֹשִׁים יוֹם — thirty days'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.acharona': {
      id: 'lex.he.acharonah', language: 'hebrew', headword: { vocalized: 'אַחֲרוֹנָה' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.acharonah.last', gloss: 'last / finally (לָאַחֲרוֹנָה = at the end)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'אַחֲרוֹנָה', grammar: 'f. sg.' }, { vocalized: 'לָאַחֲרוֹנָה', grammar: 'last / at the end' }],
      rich: { core: 'Last or final (לָאַחֲרוֹנָה = last / recently).', biblical: 'TT 6:4.', daily: ['לָאַחֲרוֹנָה — recently / lastly'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kefi': {
      id: 'lex.he.kefi', language: 'hebrew', headword: { vocalized: 'כְּפִי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.kefi.according', gloss: 'according to / in proportion to', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּפִי', grammar: 'compound prep. (כְּ + פִּי)' }],
      rich: { core: 'In accordance with / depending on.', biblical: 'TT 7:11.', daily: ['כְּפִי הַצֹּרֶךְ — as needed'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },

    // --- Core Legal / Honor / Nidui Nouns ---
    'lex.he.nidui': {
      id: 'lex.he.nidui', language: 'hebrew', headword: { vocalized: 'נִדּוּי' }, spellings: ['נידוי'], partOfSpeech: 'noun', rootId: 'root.n-d-h',
      senses: [{ id: 'sense.nidui.ban', gloss: 'ostracism / social ban (nidui, initial 30-day ban)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'נִדּוּי', grammar: 'm. sg.' }, { vocalized: 'נִדּוּיוֹ', grammar: 'his ban (nidui)' }],
      rich: { core: 'A 30-day communal ostracism/ban imposed by a Beit Din or scholar (from נ–ד–ה). Milder than cherem (חֵרֶם).', biblical: 'Central topic of Rambam TT 6:14 & Ch. 7.', daily: ['נִדּוּי וְחֵרֶם — nidui and cherem'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.cherem': {
      id: 'lex.he.cherem', language: 'hebrew', headword: { vocalized: 'חֵרֶם' }, partOfSpeech: 'noun', rootId: 'root.ch-r-m.1',
      senses: [{ id: 'sense.cherem.ban', gloss: 'excommunication / severe ban (cherem)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'חֵרֶם', grammar: 'm. sg.' }],
      rich: { core: 'A severe communal excommunication (from ח–ר–ם I), imposed after nidui is defied.', biblical: 'TT 7:2–6.', daily: ['חֵרֶם — ban / boycott'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.arc.shamta': {
      id: 'lex.arc.shamta', language: 'aramaic', headword: { vocalized: 'שַׁמָּתָא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.shamta.ban', gloss: 'excommunication / ban (Aramaic term for nidui)', domain: ['aramaic', 'halachah'] }],
      forms: [{ vocalized: 'שַׁמָּתָא', grammar: 'f. sg. emphatic (Aram.)' }],
      rich: { core: 'Aramaic term for a halachic ban/ostracism (Moed Katan 16a).', biblical: 'TT 7:2: “יְהֵא פְּלוֹנִי בְּשַׁמָּתָא”.', daily: ['שַׁמָּתָא — excommunication ban'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.arc.parhesya': {
      id: 'lex.arc.parhesya', language: 'aramaic', headword: { vocalized: 'פַּרְהֶסְיָא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.parhesya.public', gloss: 'public / openly (בְּפַרְהֶסְיָא = in public)', domain: ['aramaic', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'פַּרְהֶסְיָא', grammar: 'loanword (Greek parrhesia via Aram.)' }],
      rich: { core: 'Openly in public (Greek loanword parrhesia adopted into Aramaic/Rabbinic Hebrew; opposite of בַּסֵּתֶר “in secret”).', biblical: 'TT 7:1.', daily: ['בְּפַרְהֶסְיָא — publicly'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.arc.parsa': {
      id: 'lex.arc.parsa', language: 'aramaic', headword: { vocalized: 'פַּרְסָא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.parsa.distance', gloss: 'parsah (ancient distance measure, 4 mil / ~4 km)', domain: ['aramaic', 'halachah'] }],
      forms: [{ vocalized: 'פַּרְסָא', grammar: 'f. sg. (Persian loanword via Aram.)' }],
      rich: { core: 'An ancient Persian/Talmudic distance equal to 4 mil (~4 km). Loanword — rootId is null.', biblical: 'TT 7:9.', daily: ['פַּרְסָא — parsah (4 mil)'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.nasi': {
      id: 'lex.he.nasi', language: 'hebrew', headword: { vocalized: 'נָשִׂיא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.nasi.leader', gloss: 'Nasi (head of the Sanhedrin / communal leader)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'נָשִׂיא', grammar: 'm. sg.' }],
      rich: { core: 'President of the Great Sanhedrin or supreme communal leader (in Modern Hebrew: President).', biblical: 'TT 6:3 & TT 7:1.', daily: ['נְשִׂיא הַסַּנְהֶדְרִין — Head of the Sanhedrin'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.seivah': {
      id: 'lex.he.seivah', language: 'hebrew', headword: { vocalized: 'שֵׂיבָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.seivah.oldage', gloss: 'old age / gray hair / elderly person', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'שֵׂיבָה', grammar: 'f. sg.' }],
      rich: { core: 'Gray hair or venerable old age (Lev. 19:32: “מִפְּנֵי שֵׂיבָה תָּקוּם”).', biblical: 'Cited in TT 6:1 & 6:9.', daily: ['שֵׂיבָה טוֹבָה — good old age'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.amah': {
      id: 'lex.he.amah', language: 'hebrew', headword: { vocalized: 'אַמָּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.amah.cubit', gloss: 'cubit (halachic length measure, ~48–58 cm)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'אַמָּה', grammar: 'f. sg.' }, { vocalized: 'אַמּוֹת', grammar: 'f. pl. (cubits)' }],
      rich: { core: 'Standard Biblical/halachic measure of distance (from elbow to fingertip, ~0.5 m).', biblical: 'TT 6:2–3 (four cubits).', daily: ['אַרְבַּע אַמּוֹת — four cubits'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kimah': {
      id: 'lex.he.kimah', language: 'hebrew', headword: { vocalized: 'קִימָה' }, partOfSpeech: 'noun', rootId: 'root.k-w-m',
      senses: [{ id: 'sense.kimah.rising', gloss: 'rising / standing up (out of respect)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'קִימָה', grammar: 'f. sg.' }],
      rich: { core: 'The act of standing up respectfully (from ק–ו–ם).', biblical: 'TT 6:1: “קִימָה שֶׁיֵּשׁ בָּהּ הִדּוּר”.', daily: ['קִימָה — rising'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hidur': {
      id: 'lex.he.hidur', language: 'hebrew', headword: { vocalized: 'הִדּוּר' }, spellings: ['הידור'], partOfSpeech: 'noun', rootId: 'root.h-d-r',
      senses: [{ id: 'sense.hidur.honor', gloss: 'showing honor / deference (NOT “the generation” הַדּוֹר!)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הִדּוּר', grammar: 'm. sg. (chiriq: honor/glorification)' }],
      rich: { core: 'Honoring or beautifying (from ה–ד–ר). Distinct from הַדּוֹר (“the generation”).', biblical: 'TT 6:1: “קִימָה שֶׁיֵּשׁ בָּהּ הִדּוּר”.', daily: ['הִדּוּר מִצְוָה — beautifying a mitzvah'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hafara': {
      id: 'lex.he.hafara', language: 'hebrew', headword: { vocalized: 'הֲפָרָה' }, partOfSpeech: 'noun', rootId: 'root.p-r-r',
      senses: [{ id: 'sense.hafara.annulment', gloss: 'annulment / revocation (of a ban/vow — NOT “the cow” הַפָּרָה!)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הֲפָרָה', grammar: 'f. sg. (chataf-patach: annulment)' }],
      rich: { core: 'Nullifying or revoking a ban or vow (from פ–ר–ר). Distinct from הַפָּרָה (“the cow”).', biblical: 'TT 7:8: a ban pronounced in a dream requires ten scholars “לַהֲפָרָה”.', daily: ['הֲפָרַת נְדָרִים — annulment of vows'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chisaron': {
      id: 'lex.he.chesron', language: 'hebrew', headword: { vocalized: 'חֶסְרוֹן' }, partOfSpeech: 'noun', rootId: 'root.ch-s-r',
      senses: [{ id: 'sense.chesron.loss', gloss: 'loss / deficiency (חֶסְרוֹן כִּיס = financial loss)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'חֶסְרוֹן', grammar: 'construct (loss of)' }],
      rich: { core: 'Lack or monetary loss (from ח–ס–ר).', biblical: 'TT 6:1: rising that involves “חֶסְרוֹן כִּיס” (loss of income).', daily: ['חֶסְרוֹן כִּיס — financial loss'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kis': {
      id: 'lex.he.kis', language: 'hebrew', headword: { vocalized: 'כִּיס' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kis.pocket', gloss: 'pocket / purse / wallet', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'כִּיס', grammar: 'm. sg.' }],
      rich: { core: 'Purse or pocket (in חֶסְרוֹן כִּיס = out-of-pocket financial loss).', biblical: 'TT 6:1.', daily: ['חֶסְרוֹן כִּיס — monetary loss'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mas': {
      id: 'lex.he.mas', language: 'hebrew', headword: { vocalized: 'מַס' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mas.tax', gloss: 'tax / communal levy', domain: ['general', 'halachah', 'biblical'] }],
      forms: [{ vocalized: 'מַס', grammar: 'm. sg.' }],
      rich: { core: 'A communal tax or royal levy.', biblical: 'TT 6:10: scholars are exempt from royal/communal head-taxes.', daily: ['מַס — tax'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.tabach': {
      id: 'lex.he.tabach', language: 'hebrew', headword: { vocalized: 'טַבָּח' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tabach.butcher', gloss: 'butcher (NOT “slaughtered” טָבַח!)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'טַבָּח', grammar: 'm. sg. (butcher)' }],
      rich: { core: 'A meat butcher (in Modern Hebrew: chef/cook). Distinct from past verb טָבַח (“slaughtered”).', biblical: 'TT 6:14: excommunicating a butcher who sells non-kosher meat.', daily: ['טַבָּח — cook / butcher'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kokhav': {
      id: 'lex.he.kokhav', language: 'hebrew', headword: { vocalized: 'כּוֹכָב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kokhav.star', gloss: 'star (עוֹבֵד כּוֹכָבִים = idolater)', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'כּוֹכָב', grammar: 'm. sg.' }, { vocalized: 'כּוֹכָבִים', grammar: 'm. pl. (stars)' }],
      rich: { core: 'Star (in Rambam, עוֹבֵד כּוֹכָבִים = star-worshiper / idolater).', biblical: 'TT 6:14.', daily: ['כּוֹכָבִים — stars'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shevach': {
      id: 'lex.he.shevach', language: 'hebrew', headword: { vocalized: 'שֶׁבַח' }, partOfSpeech: 'noun', rootId: 'root.sh-v-ch',
      senses: [{ id: 'sense.shevach.praise', gloss: 'praise / commendation / honor', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'שֶׁבַח', grammar: 'm. sg.' }],
      rich: { core: 'Praise or distinction (from שׁ–ב–ח).', biblical: 'TT 6:1.', daily: ['שֶׁבַח — praise'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ed': {
      id: 'lex.he.ed', language: 'hebrew', headword: { vocalized: 'עֵד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ed.witness', gloss: 'witness (tzere — distinct from עַד “until”)', domain: ['halachah', 'general', 'biblical'] }],
      forms: [{ vocalized: 'עֵד', grammar: 'm. sg.' }, { vocalized: 'עֵדִים', grammar: 'm. pl. (witnesses)' }],
      rich: { core: 'A legal witness (distinct from preposition עַד “until”).', biblical: 'TT 6:12.', daily: ['עֵדוּת — testimony'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.edut': {
      id: 'lex.he.edut', language: 'hebrew', headword: { vocalized: 'עֵדוּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.edut.testimony', gloss: 'testimony / legal evidence', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'עֵדוּת', grammar: 'f. sg.' }, { vocalized: 'עֵדוּתוֹ', grammar: 'his testimony' }],
      rich: { core: 'Legal testimony given by a witness.', biblical: 'TT 6:14.', daily: ['עֵדוּת — testimony'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hezek': {
      id: 'lex.he.hezek', language: 'hebrew', headword: { vocalized: 'הֶזֵּק' }, partOfSpeech: 'noun', rootId: 'root.n-z-k',
      senses: [{ id: 'sense.hezek.hazard', gloss: 'hazard / damage / harm (NOT “they harmed”)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הֶזֵּקוֹ', grammar: 'his hazard / damage' }],
      rich: { core: 'Damage or physical hazard (from נ–ז–ק).', biblical: 'TT 6:14: removing a dangerous dog or shaky ladder (“עַד שֶׁיָּסִיר הֶזֵּקוֹ”).', daily: ['נֶזֶק — damage'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sakin': {
      id: 'lex.he.sakin', language: 'hebrew', headword: { vocalized: 'סַכִּין' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sakin.knife', gloss: 'knife (slaughterer’s blade)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'סַכִּין', grammar: 'm./f. sg.' }, { vocalized: 'סַכִּינוֹ', grammar: 'his knife' }],
      rich: { core: 'A knife (especially a shochet’s slaughtering knife).', biblical: 'TT 6:14.', daily: ['סַכִּין — knife'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.treifah': {
      id: 'lex.he.treifah', language: 'hebrew', headword: { vocalized: 'טְרֵפָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.treifah.nonkosher', gloss: 'treifah (non-kosher torn/fatally injured animal)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'טְרֵפָה', grammar: 'f. sg.' }],
      rich: { core: 'An animal with a fatal defect rendering its meat forbidden (non-kosher).', biblical: 'TT 6:14.', daily: ['כָּשֵׁר / טְרֵפָה — kosher / non-kosher'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.pesach': {
      id: 'lex.he.pesach', language: 'hebrew', headword: { vocalized: 'פֶּסַח' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.pesach.passover', gloss: 'Passover (Pesach)', domain: ['halachah', 'biblical', 'general'] }],
      forms: [{ vocalized: 'פֶּסַח', grammar: 'proper noun' }],
      rich: { core: 'The festival of Passover (Pesach).', biblical: 'TT 6:14 (working after midday on Erev Pesach).', daily: ['עֶרֶב פֶּסַח — Eve of Passover'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chatzot': {
      id: 'lex.he.chatzot', language: 'hebrew', headword: { vocalized: 'חֲצוֹת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chatzot.midday', gloss: 'midday / noon / midnight (exact half-point)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'חֲצוֹת', grammar: 'f. sg.' }],
      rich: { core: 'The midpoint of day (halachic noon) or night (midnight).', biblical: 'TT 6:14.', daily: ['חֲצוֹת הַיּוֹם — midday'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chodesh': {
      id: 'lex.he.chodesh', language: 'hebrew', headword: { vocalized: 'חֹדֶשׁ' }, spellings: ['חודש'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chodesh.month', gloss: 'month (pl. חֳדָשִׁים — NOT “new” חֲדָשִׁים!)', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'חֹדֶשׁ', grammar: 'm. sg.' }, { vocalized: 'חֳדָשִׁים', grammar: 'm. pl. (months)' }],
      rich: { core: 'A lunar month (distinct from adjective חָדָשׁ “new”).', biblical: 'TT 6:14: sanctifying months outside the Land of Israel.', daily: ['רֹאשׁ חֹדֶשׁ — New Month'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hatraah': {
      id: 'lex.he.hatraah', language: 'hebrew', headword: { vocalized: 'הַתְרָאָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.hatraah.warning', gloss: 'formal halachic warning (before penalty)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הַתְרָאָה', grammar: 'f. sg.' }],
      rich: { core: 'A formal advance warning required before imposing certain punishments.', biblical: 'TT 6:12.', daily: ['הַתְרָאָה — warning'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sofer': {
      id: 'lex.he.sofer', language: 'hebrew', headword: { vocalized: 'סוֹפֵר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sofer.scribe', gloss: 'scribe / rabbinic Sage (דִּבְרֵי סוֹפְרִים)', domain: ['halachah', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'סוֹפֵר', grammar: 'm. sg.' }, { vocalized: 'סוֹפְרִים', grammar: 'm. pl. (Scribes / Sages)' }],
      rich: { core: 'A Torah scribe or early Rabbinic Sage (דִּבְרֵי סוֹפְרִים = rabbinic enactments).', biblical: 'TT 6:14.', daily: ['דִּבְרֵי סוֹפְרִים — rabbinic laws'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.tzibur': {
      id: 'lex.he.tzibur', language: 'hebrew', headword: { vocalized: 'צִבּוּר' }, spellings: ['ציבור'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tzibur.community', gloss: 'community / public / congregation', domain: ['halachah', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'צִבּוּר', grammar: 'm. sg.' }],
      rich: { core: 'The organized Jewish community or public.', biblical: 'TT 7:4–6.', daily: ['שְׁלִיחַ צִבּוּר — prayer leader'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mumcheh': {
      id: 'lex.he.mumcheh', language: 'hebrew', headword: { vocalized: 'מֻמְחֶה' }, spellings: ['מומחה'], partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.mumcheh.expert', gloss: 'recognized / certified expert (NOT “protests”)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מֻמְחֶה', grammar: 'm. sg. (expert / qualified)' }],
      rich: { core: 'A fully qualified or certified expert (יָחִיד מֻמְחֶה = single expert judge).', biblical: 'TT 7:7.', daily: ['יָחִיד מֻמְחֶה — qualified expert'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sayag': {
      id: 'lex.he.sayag', language: 'hebrew', headword: { vocalized: 'סְיָג' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sayag.fence', gloss: 'protective fence / safeguard (NOT “dross” סִיג)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'סְיָג', grammar: 'm. sg. (fence / safeguard)' }],
      rich: { core: 'A protective fence or legal safeguard (Avot 1:1: “עֲשׂוּ סְיָג לַתּוֹרָה”).', biblical: 'TT 7:11.', daily: ['סְיָג לַתּוֹרָה — safeguard for Torah'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.bizayon': {
      id: 'lex.he.bizayon', language: 'hebrew', headword: { vocalized: 'בִּזָּיוֹן' }, partOfSpeech: 'noun', rootId: 'root.b-z-h',
      senses: [{ id: 'sense.bizayon.disgrace', gloss: 'disgrace / humiliation / contempt', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'בִּזָּיוֹן', grammar: 'm. sg.' }, { vocalized: 'בִּזְיוֹן', grammar: 'construct (disgrace of)' }],
      rich: { core: 'Public humiliation or contempt (from ב–ז–ה).', biblical: 'TT 7:13.', daily: ['בִּזָּיוֹן — disgrace'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mechilah': {
      id: 'lex.he.mechilah', language: 'hebrew', headword: { vocalized: 'מְחִילָה' }, partOfSpeech: 'noun', rootId: 'root.m-ch-l',
      senses: [{ id: 'sense.mechilah.forgiveness', gloss: 'forgiveness / pardon / apology', domain: ['general', 'halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מְחִילָה', grammar: 'f. sg.' }],
      rich: { core: 'Forgiveness or asking pardon (from מ–ח–ל).', biblical: 'TT 7:13.', daily: ['לְבַקֵּשׁ מְחִילָה — to ask forgiveness'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.cherpah': {
      id: 'lex.he.cherpah', language: 'hebrew', headword: { vocalized: 'חֶרְפָּה' }, partOfSpeech: 'noun', rootId: 'root.ch-r-p',
      senses: [{ id: 'sense.cherpah.insult', gloss: 'insult / reproach / disgrace', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'חֶרְפָּה', grammar: 'f. sg.' }, { vocalized: 'חֶרְפָּתָם', grammar: 'their insult / reproach' }],
      rich: { core: 'Verbal abuse, reproach, or shame (from ח–ר–ף).', biblical: 'TT 7:13.', daily: ['חֶרְפָּה וּבוּשָׁה — shame and disgrace'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shvuah': {
      id: 'lex.he.shvuah', language: 'hebrew', headword: { vocalized: 'שְׁבוּעָה' }, partOfSpeech: 'noun', rootId: 'root.sh-v-a',
      senses: [{ id: 'sense.shvuah.oath', gloss: 'oath / solemn vow', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'שְׁבוּעָה', grammar: 'f. sg.' }],
      rich: { core: 'A solemn oath (from שׁ–ב–ע).', biblical: 'TT 6:14 & TT 7:3.', daily: ['שְׁבוּעַת שָׁוְא — vain oath'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.alah.curse': {
      id: 'lex.he.alah.curse', language: 'hebrew', headword: { vocalized: 'אָלָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.alah.curse', gloss: 'imprecation / curse / adjuration', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'אָלָה', grammar: 'f. sg.' }],
      rich: { core: 'A solemn curse or adjuration formula included in cherem.', biblical: 'TT 7:3.', daily: ['אָלָה וּשְׁבוּעָה — curse and oath'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.malkot': {
      id: 'lex.he.malkot', language: 'hebrew', headword: { vocalized: 'מַלְקוֹת' }, partOfSpeech: 'noun', rootId: 'root.l-k-h',
      senses: [{ id: 'sense.malkot.lashes', gloss: 'lashes / court-administered corporal punishment', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מַלְקוֹת', grammar: 'f. pl.' }],
      rich: { core: 'Court-ordered lashes (from ל–ק–ה; מַכַּת מַרְדּוּת = rabbinic disciplinary lashes).', biblical: 'TT 7:2.', daily: ['מַכַּת מַרְדּוּת — disciplinary lashes'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mardut': {
      id: 'lex.he.mardut', language: 'hebrew', headword: { vocalized: 'מַרְדּוּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mardut.rebellion', gloss: 'rebelliousness / disciplinary lashes (מַכַּת מַרְדּוּת)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מַרְדּוּת', grammar: 'f. sg.' }],
      rich: { core: 'Defiance or rabbinically imposed disciplinary lashes.', biblical: 'TT 7:2.', daily: ['מַכַּת מַרְדּוּת — disciplinary lashes'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.seter': {
      id: 'lex.he.seter', language: 'hebrew', headword: { vocalized: 'סֵתֶר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.seter.secret', gloss: 'secret / in private (בַּסֵּתֶר)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'סֵתֶר', grammar: 'm. sg.' }],
      rich: { core: 'Hiding place or secrecy (opposite of בְּפַרְהֶסְיָא “in public”).', biblical: 'TT 7:13.', daily: ['בַּסֵּתֶר — privately'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.nachash': {
      id: 'lex.he.nachash', language: 'hebrew', headword: { vocalized: 'נָחָשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.nachash.snake', gloss: 'snake / serpent', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'נָחָשׁ', grammar: 'm. sg.' }],
      rich: { core: 'A serpent or snake (Yoma 23a: a scholar who holds a grudge like a snake is not a true scholar).', biblical: 'TT 7:13.', daily: ['נָחָשׁ — snake'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.navi': {
      id: 'lex.he.navi', language: 'hebrew', headword: { vocalized: 'נָבִיא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.navi.prophet', gloss: 'prophet', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'נָבִיא', grammar: 'm. sg.' }, { vocalized: 'נְבִיאָיו', grammar: 'His prophets' }, { vocalized: 'נְבִיאִים', grammar: 'm. pl.' }],
      rich: { core: 'A prophet or messenger of God.', biblical: 'TT 6:11 & TT 7:1.', daily: ['נָבִיא — prophet'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shaliach': {
      id: 'lex.he.shaliach', language: 'hebrew', headword: { vocalized: 'שָׁלִיחַ' }, partOfSpeech: 'noun', rootId: 'root.sh-l-ch',
      senses: [{ id: 'sense.shaliach.agent', gloss: 'messenger / court agent / emissary', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'שָׁלִיחַ', grammar: 'm. sg.' }],
      rich: { core: 'An authorized messenger or agent (from שׁ–ל–ח).', biblical: 'TT 6:12 (“שְׁלִיחַ בֵּית דִּין”).', daily: ['שְׁלִיחַ מִצְוָה — emissary of a mitzvah'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shuk': {
      id: 'lex.he.shuk', language: 'hebrew', headword: { vocalized: 'שׁוּק' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shuk.market', gloss: 'marketplace / street', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'שׁוּק', grammar: 'm. sg.' }],
      rich: { core: 'A public marketplace or commercial street.', biblical: 'TT 6:10.', daily: ['שׁוּק — market'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shacharit': {
      id: 'lex.he.shacharit', language: 'hebrew', headword: { vocalized: 'שַׁחֲרִית' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shacharit.morning', gloss: 'morning prayer (Shacharit)', domain: ['liturgy', 'halachah'] }],
      forms: [{ vocalized: 'שַׁחֲרִית', grammar: 'f. sg.' }],
      rich: { core: 'The daily morning prayer service (from שַׁחַר, dawn).', biblical: 'TT 6:8.', daily: ['תְּפִלַּת שַׁחֲרִית — morning prayers'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.arvit': {
      id: 'lex.he.arvit', language: 'hebrew', headword: { vocalized: 'עַרְבִית' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arvit.evening', gloss: 'evening prayer (Arvit / Ma’ariv)', domain: ['liturgy', 'halachah'] }],
      forms: [{ vocalized: 'עַרְבִית', grammar: 'f. sg.' }],
      rich: { core: 'The daily evening prayer service (from עֶרֶב, evening).', biblical: 'TT 6:8.', daily: ['תְּפִלַּת עַרְבִית — evening prayers'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.yeled': {
      id: 'lex.he.yeled', language: 'hebrew', headword: { vocalized: 'יֶלֶד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yeled.child', gloss: 'child / boy', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יֶלֶד', grammar: 'm. sg.' }],
      rich: { core: 'A young child or boy.', biblical: 'TT 6:9.', daily: ['יֶלֶד — boy / child'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shurah': {
      id: 'lex.he.shurah', language: 'hebrew', headword: { vocalized: 'שׁוּרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shurah.row', gloss: 'row / line / column', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'שׁוּרָה', grammar: 'f. sg.' }, { vocalized: 'שׁוּרוֹת', grammar: 'f. pl. (rows)' }],
      rich: { core: 'A line or row of people/words.', biblical: 'TT 6:3: standing in rows (“עוֹשִׂין שׁוּרוֹת”).', daily: ['שׁוּרָה — line / row'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.emtzai-mid': {
      id: 'lex.he.emtza', language: 'hebrew', headword: { vocalized: 'אֶמְצַע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.emtza.middle', gloss: 'middle / center', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'אֶמְצַע', grammar: 'm. sg.' }],
      rich: { core: 'The center or midpoint.', biblical: 'TT 6:2.', daily: ['בָּאֶמְצַע — in the middle'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.yamin': {
      id: 'lex.he.yamin', language: 'hebrew', headword: { vocalized: 'יָמִין' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yamin.right', gloss: 'right side / right hand', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יָמִין', grammar: 'f. sg.' }, { vocalized: 'יְמִינוֹ', grammar: 'his right side' }],
      rich: { core: 'The right side or right hand.', biblical: 'TT 6:2.', daily: ['יָמִין וּשְׂמֹאל — right and left'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.smol': {
      id: 'lex.he.smol', language: 'hebrew', headword: { vocalized: 'שְׂמֹאל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.smol.left', gloss: 'left side / left hand', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שְׂמֹאל', grammar: 'm./f. sg.' }, { vocalized: 'שְׂמֹאלוֹ', grammar: 'his left side' }],
      rich: { core: 'The left side or left hand.', biblical: 'TT 6:2.', daily: ['שְׂמֹאל — left'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chelek': {
      id: 'lex.he.chelek', language: 'hebrew', headword: { vocalized: 'חֵלֶק' }, partOfSpeech: 'noun', rootId: 'root.ch-l-k',
      senses: [{ id: 'sense.chelek.share', gloss: 'portion / share / part (חֵלֶק לָעוֹלָם הַבָּא)', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'חֵלֶק', grammar: 'm. sg.' }],
      rich: { core: 'A share, portion, or part (from ח–ל–ק).', biblical: 'TT 6:11.', daily: ['חֵלֶק — part / share'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.zahav': {
      id: 'lex.he.zahav', language: 'hebrew', headword: { vocalized: 'זָהָב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.zahav.gold', gloss: 'gold', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'זָהָב', grammar: 'm. sg.' }],
      rich: { core: 'Gold (TT 6:12: fining a disgracer a לִיטְרָא זָהָב, pound of gold).', biblical: 'TT 6:12.', daily: ['זָהָב — gold'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.aron': {
      id: 'lex.he.aron', language: 'hebrew', headword: { vocalized: 'אָרוֹן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.aron.coffin', gloss: 'coffin / bier (also Torah Ark)', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'אָרוֹן', grammar: 'm. sg.' }, { vocalized: 'אֲרוֹנוֹ', grammar: 'his coffin' }],
      rich: { core: 'Coffin, chest, or Holy Ark.', biblical: 'TT 7:5: placing a stone on the coffin of one who died in nidui.', daily: ['אָרוֹן קֹדֶשׁ — Holy Ark'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.mittah': {
      id: 'lex.he.mittah', language: 'hebrew', headword: { vocalized: 'מִטָּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mittah.bier', gloss: 'bed / funeral bier', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'מִטָּה', grammar: 'f. sg.' }, { vocalized: 'מִטָּתוֹ', grammar: 'his bed / bier' }],
      rich: { core: 'A bed or funeral bier (TT 7:5).', biblical: 'TT 7:5.', daily: ['מִטָּה — bed'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.tenai': {
      id: 'lex.he.tenai', language: 'hebrew', headword: { vocalized: 'תְּנַאי' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tenai.condition', gloss: 'condition / stipulation', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'תְּנַאי', grammar: 'm. sg.' }],
      rich: { core: 'A legal condition or term (עַל תְּנַאי = conditionally).', biblical: 'TT 7:8.', daily: ['תְּנַאי — condition'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chalom': {
      id: 'lex.he.chalom', language: 'hebrew', headword: { vocalized: 'חֲלוֹם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chalom.dream', gloss: 'dream', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'חֲלוֹם', grammar: 'm. sg.' }],
      rich: { core: 'A dream (TT 7:8: one who dreams he was excommunicated).', biblical: 'TT 7:8.', daily: ['חֲלוֹם — dream'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.rega': {
      id: 'lex.he.rega', language: 'hebrew', headword: { vocalized: 'רֶגַע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.rega.moment', gloss: 'moment / instant', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'רֶגַע', grammar: 'm. sg.' }],
      rich: { core: 'A brief moment or instant.', biblical: 'TT 7:11.', daily: ['בְּרֶגַע אֶחָד — in an instant'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ozen': {
      id: 'lex.he.ozen', language: 'hebrew', headword: { vocalized: 'אֹזֶן' }, spellings: ['אוזן'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ozen.ear', gloss: 'ear', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֹזֶן', grammar: 'f. sg.' }, { vocalized: 'אָזְנָיו', grammar: 'his ears' }],
      rich: { core: 'Ear (TT 7:13: closing one’s ears to insults).', biblical: 'TT 7:13.', daily: ['אָזְנַיִם — ears'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ever.idol': {
      id: 'lex.he.arkaot', language: 'hebrew', headword: { vocalized: 'עַרְכָּאוֹת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arkaot.courts', gloss: 'non-Jewish / secular civil courts', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'עַרְכָּאוֹת', grammar: 'f. pl. (Greek archeia loanword)' }],
      rich: { core: 'Secular or non-Jewish courts (Greek loanword archeia). rootId is null.', biblical: 'TT 6:14.', daily: ['עַרְכָּאוֹת — civil courts'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kelev': {
      id: 'lex.he.kelev', language: 'hebrew', headword: { vocalized: 'כֶּלֶב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kelev.dog', gloss: 'dog', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'כֶּלֶב', grammar: 'm. sg.' }],
      rich: { core: 'A dog (TT 6:14: keeping a vicious dog כֶּלֶב רַע).', biblical: 'TT 6:14.', daily: ['כֶּלֶב — dog'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sulam': {
      id: 'lex.he.sulam', language: 'hebrew', headword: { vocalized: 'סֻלָּם' }, spellings: ['סולם'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sulam.ladder', gloss: 'ladder', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'סֻלָּם', grammar: 'm. sg.' }],
      rich: { core: 'A ladder (TT 6:14: keeping an unsafe shaky ladder סֻלָּם רָעוּעַ).', biblical: 'TT 6:14.', daily: ['סֻלָּם — ladder'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.matan': {
      id: 'lex.he.matan', language: 'hebrew', headword: { vocalized: 'מַתָּן' }, partOfSpeech: 'noun', rootId: 'root.n-t-n',
      senses: [{ id: 'sense.matan.giving', gloss: 'giving / commerce (in מַשָּׂא וּמַתָּן = business dealings)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'מַתָּן', grammar: 'm. sg.' }],
      rich: { core: 'Act of giving (from נ–ת–ן; מַשָּׂא וּמַתָּן = trade / business).', biblical: 'TT 6:14 & TT 7:5.', daily: ['מַשָּׂא וּמַתָּן — business dealings'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chomah': {
      id: 'lex.he.chomah', language: 'hebrew', headword: { vocalized: 'חוֹמָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chomah.wall', gloss: 'city wall / fortification', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'חוֹמָה', grammar: 'f. sg.' }],
      rich: { core: 'A fortified wall surrounding a city.', biblical: 'TT 6:10.', daily: ['חוֹמָה — city wall'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shaar': {
      id: 'lex.he.shaar', language: 'hebrew', headword: { vocalized: 'שַׁעַר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shaar.gate', gloss: 'gate / portal / chapter', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שַׁעַר', grammar: 'm. sg.' }, { vocalized: 'שְׁעָרִים', grammar: 'm. pl. (gates)' }],
      rich: { core: 'A city gate or entrance (as in שַׁעַר הַלָּשׁוֹן!).', biblical: 'TT 6:10.', daily: ['שַׁעַר — gate'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hoshea': {
      id: 'lex.he.hoshea', language: 'hebrew', headword: { vocalized: 'הוֹשֵׁעַ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.hoshea.hosea', gloss: 'Book of Hosea (Hoshea)', domain: ['biblical'] }],
      forms: [{ vocalized: 'הוֹשֵׁעַ', grammar: 'proper noun' }, { vocalized: 'הושע', grammar: 'unpointed citation' }],
      rich: { core: 'The Prophet Hosea and his book in Trei Asar.', biblical: 'Cited in TT 6:10 (Hosea 8:10).', daily: ['סֵפֶר הוֹשֵׁעַ — Book of Hosea'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.yeravam': {
      id: 'lex.he.yeravam', language: 'hebrew', headword: { vocalized: 'יָרָבְעָם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yeravam.jeroboam', gloss: 'Jeroboam (son of Nebat, first king of Northern Kingdom)', domain: ['biblical'] }],
      forms: [{ vocalized: 'יָרָבְעָם', grammar: 'proper noun' }],
      rich: { core: 'Jeroboam son of Nebat, archetypal sinful king who led Israel astray.', biblical: 'TT 7:1.', daily: ['יָרָבְעָם בֶּן נְבָט — Jeroboam son of Nebat'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.nevat': {
      id: 'lex.he.nevat', language: 'hebrew', headword: { vocalized: 'נְבָט' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.nevat.nebat', gloss: 'Nebat (father of King Jeroboam)', domain: ['biblical'] }],
      forms: [{ vocalized: 'נְבָט', grammar: 'proper noun' }],
      rich: { core: 'Father of King Jeroboam.', biblical: 'TT 7:1.', daily: ['בֶּן נְבָט — son of Nebat'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    }
  };

  const LEXEMES_3B2_VERBS = {
    'lex.he.nidah': {
      id: 'lex.he.nidah', language: 'hebrew', headword: { vocalized: 'לְנַדּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.n-d-h',
      senses: [{ id: 'sense.nidah.excomm', gloss: 'to place under a ban / ostracize (nidui)', domain: ['halachah', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְנַדּוֹת', grammar: 'Pi’el inf.' },
        { vocalized: 'לְנַדּוֹתוֹ', grammar: 'to place him under nidui' },
        { vocalized: 'מְנַדֶּה', grammar: 'present m. sg.' },
        { vocalized: 'מְנַדִּין', grammar: 'present m. pl. (place under nidui)' },
        { vocalized: 'מְנֻדֶּה', grammar: 'Pu’al part. (one who is under nidui)' },
        { vocalized: 'נִדָּה', grammar: 'Pi’el past 3m. sg.' },
        { vocalized: 'נִדָּהוּ', grammar: 'placed him under nidui' },
        { vocalized: 'נִדּוּ', grammar: 'past 3pl.' },
        { vocalized: 'נִדּוּהוּ', grammar: 'they placed him under nidui' }
      ],
      rich: { core: 'To impose a 30-day communal ostracism/ban (nidui) — from נ–ד–ה.', biblical: 'TT 6:12–14 & Ch. 7.', daily: ['נִדּוּי — ostracism ban'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kam': {
      id: 'lex.he.kam', language: 'hebrew', headword: { vocalized: 'לָקוּם' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-w-m',
      senses: [{ id: 'sense.kam.rise', gloss: 'to rise / stand up (out of respect)', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'לָקוּם', grammar: 'Pa’al inf.' }, { vocalized: 'תָּקוּם', grammar: 'future 2m. sg. (you shall rise)' }],
      rich: { core: 'To rise or stand up (Pa’al of ק–ו–ם).', biblical: 'Lev. 19:32 (TT 6:1): “מִפְּנֵי שֵׂיבָה תָּקוּם”.', daily: ['לָקוּם — to get up / rise'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hafakh': {
      id: 'lex.he.hafakh', language: 'hebrew', headword: { vocalized: 'לַהֲפֹךְ' }, spellings: ['להפוך'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.h-p-k',
      senses: [{ id: 'sense.hafakh.turn', gloss: 'to turn away / reverse / turn over', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'הוֹפְכִין', grammar: 'present m. pl. (turn away)' }],
      rich: { core: 'To turn or reverse (from ה–פ–ך).', biblical: 'TT 6:1.', daily: ['לַהֲפֹךְ — to turn over'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.makhar': {
      id: 'lex.he.makhar', language: 'hebrew', headword: { vocalized: 'לִמְכֹּר' }, spellings: ['למכור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-k-r',
      senses: [{ id: 'sense.makhar.sell', gloss: 'to sell', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִמְכֹּר', grammar: 'Pa’al inf.' },
        { vocalized: 'יִמְכֹּר', grammar: 'future 3m. sg.' },
        { vocalized: 'מוֹכֵר', grammar: 'present m. sg. (seller)' }
      ],
      rich: { core: 'To sell merchandise (from מ–כ–ר).', biblical: 'TT 6:10.', daily: ['מְכִירָה — sale'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shavach': {
      id: 'lex.he.shavach', language: 'hebrew', headword: { vocalized: 'לְשַׁבֵּחַ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.sh-v-ch',
      senses: [{ id: 'sense.shavach.praise', gloss: 'to praise / glorify / boast (Hitpa’el)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מִשְׁתַּבְּחִים', grammar: 'Hitpa’el part. pl. (take pride / boast)' }],
      rich: { core: 'To praise or boast (from שׁ–ב–ח).', biblical: 'TT 7:1.', daily: ['שֶׁבַח — praise'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.salach': {
      id: 'lex.he.salach', language: 'hebrew', headword: { vocalized: 'לִסְלֹחַ' }, spellings: ['לסלוח'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-l-ch',
      senses: [{ id: 'sense.salach.forgive', gloss: 'to forgive / pardon', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'יִסְלַח', grammar: 'future 3m. sg.' }, { vocalized: 'סוֹלְחִים', grammar: 'present m. pl. (forgive)' }],
      rich: { core: 'To forgive wholeheartedly (from ס–ל–ח).', biblical: 'TT 7:13.', daily: ['סְלִיחָה — forgiveness / sorry'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.cheref': {
      id: 'lex.he.cheref', language: 'hebrew', headword: { vocalized: 'לְחָרֵף' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-r-p',
      senses: [{ id: 'sense.cheref.insult', gloss: 'to insult / revile / reproach', domain: ['biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'מְחָרֵף', grammar: 'Pi’el part. m. sg. (one who insults)' },
        { vocalized: 'חֵרְפוֹ', grammar: 'insulted him' },
        { vocalized: 'חֵרְפָהוּ', grammar: 'insulted him (variant)' }
      ],
      rich: { core: 'To verbally insult or reproach (from ח–ר–ף).', biblical: 'TT 7:13.', daily: ['חֶרְפָּה — reproach'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.nakam': {
      id: 'lex.he.nakam', language: 'hebrew', headword: { vocalized: 'לִנְקֹם' }, spellings: ['לנקום'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-k-m',
      senses: [{ id: 'sense.nakam.avenge', gloss: 'to take revenge / avenge', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'נוֹקֵם', grammar: 'present m. sg. (takes revenge)' }],
      rich: { core: 'To take vengeance (from נ–ק–ם).', biblical: 'Lev. 19:18 & TT 7:13.', daily: ['נְקָמָה — revenge'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.natar': {
      id: 'lex.he.natar', language: 'hebrew', headword: { vocalized: 'לִנְטֹר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-t-r.2',
      senses: [{ id: 'sense.natar.grudge', gloss: 'to hold a grudge / harbor resentment', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'נוֹטֵר', grammar: 'present m. sg. (holds a grudge)' }],
      rich: { core: 'To bear a grudge (from נ–ט–ר; TT 7:13: “נוֹקֵם וְנוֹטֵר כְּנָחָשׁ”).', biblical: 'Lev. 19:18 & TT 7:13.', daily: ['נְטִירָה — holding a grudge'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.neenash': {
      id: 'lex.he.neenash', language: 'hebrew', headword: { vocalized: 'לְהֵעָנֵשׁ' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.a-n-sh',
      senses: [{ id: 'sense.neenash.punished', gloss: 'to be punished / penalized', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'נֶעֱנָשׁ', grammar: 'Nif’al past/part. m. sg.' }],
      rich: { core: 'To incur punishment (Nif’al of ע–נ–שׁ).', biblical: 'TT 7:13.', daily: ['עֹנֶשׁ — punishment'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shiluach': {
      id: 'lex.he.shalach', language: 'hebrew', headword: { vocalized: 'לִשְׁלֹחַ' }, spellings: ['לשלוח'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-l-ch',
      senses: [{ id: 'sense.shalach.send', gloss: 'to send / dispatch', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שׁוֹלְחִין', grammar: 'present m. pl. (send)' }, { vocalized: 'שָׁלְחוּ', grammar: 'past 3pl. (they sent)' }],
      rich: { core: 'To send or dispatch (from שׁ–ל–ח).', biblical: 'TT 6:12 & TT 7:5.', daily: ['שָׁלִיחַ — messenger'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.halkot': {
      id: 'lex.he.halkot', language: 'hebrew', headword: { vocalized: 'לְהַלְקוֹת' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.l-k-h',
      senses: [{ id: 'sense.halkot.lash', gloss: 'to administer lashes / flog (by Beit Din)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהַלְקוֹתוֹ', grammar: 'Hif’il inf. + him' }, { vocalized: 'מַלְקִין', grammar: 'Hif’il part. pl. (administer lashes)' }],
      rich: { core: 'To punish with court-ordered lashes (Hif’il of ל–ק–ה).', biblical: 'TT 7:1–2.', daily: ['מַלְקוֹת — lashes'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chata': {
      id: 'lex.he.chata', language: 'hebrew', headword: { vocalized: 'לַחֲטֹא' }, spellings: ['לחטוא'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-t-a',
      senses: [{ id: 'sense.chata.sin', gloss: 'to sin / err', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'חָטָא', grammar: 'past 3m. sg.' },
        { vocalized: 'חוֹטְאִים', grammar: 'present m. pl. (sinners)' },
        { vocalized: 'חַטָּאוֹת', grammar: 'f. pl. (sins)' }
      ],
      rich: { core: 'To sin or transgress (from ח–ט–א).', biblical: 'TT 7:1 & 7:11.', daily: ['חֵטְא — sin'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kashal': {
      id: 'lex.he.kashal', language: 'hebrew', headword: { vocalized: 'לִכְשֹׁל' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-sh-l',
      senses: [{ id: 'sense.kashal.stumble', gloss: 'to stumble / fall / err', domain: ['biblical', 'general'] }],
      forms: [
        { vocalized: 'כָּשַׁל', grammar: 'past 3m. sg.' },
        { vocalized: 'כָּשַׁלְתָּ', grammar: 'past 2m. sg. (you stumbled)' },
        { vocalized: 'מַכְשִׁיל', grammar: 'Hif’il part. (causes to stumble)' }
      ],
      rich: { core: 'To stumble physically or morally (from כ–שׁ–ל).', biblical: 'TT 6:14 & TT 7:1.', daily: ['מִכְשׁוֹל — stumbling block'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.rakav': {
      id: 'lex.he.rakav', language: 'hebrew', headword: { vocalized: 'לִרְכֹּב' }, spellings: ['לרכוב'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.r-k-v',
      senses: [{ id: 'sense.rakav.ride', gloss: 'to ride (an animal or mount)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'רוֹכֵב', grammar: 'present m. sg. (rides / rider)' }],
      rich: { core: 'To ride (from ר–כ–ב; TT 6:2: “הָרוֹכֵב כִּמְהַלֵּךְ”).', biblical: 'TT 6:2.', daily: ['רוֹכֵב — rider'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hatriach': {
      id: 'lex.he.hatriach', language: 'hebrew', headword: { vocalized: 'לְהַטְרִיחַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.t-r-ch',
      senses: [{ id: 'sense.hatriach.bother', gloss: 'to trouble / burden / inconvenience', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'יַטְרִיחַ', grammar: 'Hif’il future 3m. sg.' },
        { vocalized: 'יַטְרִיחֵן', grammar: 'will trouble them' },
        { vocalized: 'יַטְרִיחוּם', grammar: 'they will trouble them' },
        { vocalized: 'טוֹרֵחַ', grammar: 'noun (bother / trouble)' }
      ],
      rich: { core: 'To impose a burden or inconvenience on others (from ט–ר–ח).', biblical: 'TT 6:1 & TT 7:9.', daily: ['טֹרַח — bother / effort'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kanas': {
      id: 'lex.he.kanas', language: 'hebrew', headword: { vocalized: 'לִקְנֹס' }, spellings: ['לקנוס'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-n-s.2',
      senses: [{ id: 'sense.kanas.fine', gloss: 'to fine / impose a monetary penalty', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'קוֹנְסִין', grammar: 'present m. pl. (fine / penalize)' }],
      rich: { core: 'To assess a monetary fine (from ק–נ–ס).', biblical: 'TT 6:12.', daily: ['קְנָס — fine / penalty'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hizik': {
      id: 'lex.he.hizik', language: 'hebrew', headword: { vocalized: 'לְהַזִּיק' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-z-k',
      senses: [{ id: 'sense.hizik.damage', gloss: 'to harm / damage / cause loss', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מַזִּיק', grammar: 'Hif’il part. (one who causes damage)' }],
      rich: { core: 'To injure or cause damage (Hif’il of נ–ז–ק).', biblical: 'TT 6:14.', daily: ['נֶזֶק — damage'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.muvdal': {
      id: 'lex.he.muvdal', language: 'hebrew', headword: { vocalized: 'לְהַבְדִּיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.b-d-l',
      senses: [{ id: 'sense.muvdal.separate', gloss: 'to be separated / set apart from the community', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'מֻבְדָּל', grammar: 'Hof’al part. m. sg. (separated / set apart)' }],
      rich: { core: 'Set apart or excluded (from ב–ד–ל).', biblical: 'TT 7:5.', daily: ['הַבְדָּלָה — separation'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hispid': {
      id: 'lex.he.hispid', language: 'hebrew', headword: { vocalized: 'לְהַסְפִּיד' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.s-p-d',
      senses: [{ id: 'sense.hispid.eulogize', gloss: 'to eulogize / mourn at a funeral', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מַסְפִּידִין', grammar: 'Hif’il part. pl. (eulogize)' }],
      rich: { core: 'To deliver a funeral eulogy (from ס–פ–ד).', biblical: 'TT 7:5.', daily: ['הֶסְפֵּד — eulogy'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.livah': {
      id: 'lex.he.livah', language: 'hebrew', headword: { vocalized: 'לְלַוּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.l-w-h',
      senses: [{ id: 'sense.livah.escort', gloss: 'to escort / accompany (a funeral bier)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'מְלַוִּין', grammar: 'Pi’el part. pl. (accompany / escort)' }],
      rich: { core: 'To accompany respectfully (Pi’el of ל–ו–ה).', biblical: 'TT 7:5.', daily: ['לְוָיָה — funeral / escort'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hefer': {
      id: 'lex.he.hefer', language: 'hebrew', headword: { vocalized: 'לְהָפֵר' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.p-r-r',
      senses: [{ id: 'sense.hefer.nullify', gloss: 'to annul / cancel / revoke (a ban or vow)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'מֵפֵר', grammar: 'Hif’il part. m. sg. (annuls / revokes)' }],
      rich: { core: 'To revoke or nullify legally (Hif’il of פ–ר–ר).', biblical: 'TT 7:8.', daily: ['הֲפָרָה — annulment'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.samakh': {
      id: 'lex.he.samakh', language: 'hebrew', headword: { vocalized: 'לִסְמֹךְ' }, spellings: ['לסמוך'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-m-k',
      senses: [{ id: 'sense.samakh.ordain', gloss: 'to ordain (semichah) / lean / rely on', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'לְסָמְכוֹ', grammar: 'to ordain him' }],
      rich: { core: 'To ordain a scholar with rabbinic authority (from ס–מ–ך).', biblical: 'TT 6:10.', daily: ['סְמִיכָה — rabbinic ordination'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.gavah': {
      id: 'lex.he.gavah', language: 'hebrew', headword: { vocalized: 'לִגְבּוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.g-v-h',
      senses: [{ id: 'sense.gavah.collect', gloss: 'to collect (taxes or payments)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'גּוֹבִין', grammar: 'present m. pl. (collect)' }],
      rich: { core: 'To collect a tax or debt (from ג–ב–ה / ג–ב–י).', biblical: 'TT 6:10.', daily: ['גְּבִיָּה — collection'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.maas': {
      id: 'lex.he.maas', language: 'hebrew', headword: { vocalized: 'לִמְאֹס' }, spellings: ['למאוס'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-a-s',
      senses: [{ id: 'sense.maas.spurn', gloss: 'to reject / despise / spurn', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'תִּמְאָסוּ', grammar: 'future 2m. pl. (you will reject)' }, { vocalized: 'תִּמְאֲסוּ', grammar: 'future 2m. pl.' }],
      rich: { core: 'To scorn or reject (from מ–א–ס).', biblical: 'Lev. 26:15 (TT 6:11).', daily: ['מָאוּס — loathsome'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shilem': {
      id: 'lex.he.shilem', language: 'hebrew', headword: { vocalized: 'לְשַׁלֵּם' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.sh-l-m',
      senses: [{ id: 'sense.shilem.pay', gloss: 'to pay / compensate / restore', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'יְשַׁלֵּם', grammar: 'Pi’el future 3m. sg. (will pay)' }],
      rich: { core: 'To pay or make whole (Pi’el of שׁ–ל–ם).', biblical: 'TT 6:14.', daily: ['תַּשְׁלוּם — payment'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.chishav': {
      id: 'lex.he.chishav', language: 'hebrew', headword: { vocalized: 'לְחַשֵּׁב' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-sh-v',
      senses: [{ id: 'sense.chishav.calculate', gloss: 'to calculate / compute (calendar/months — NOT “the computer”!)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מְחַשֵּׁב', grammar: 'Pi’el part. m. sg. (calculates)' }],
      rich: { core: 'To compute/calculate (Pi’el of ח–שׁ–ב). In TT 6:14, “הַמְחַשֵּׁב קִצִּים / שָׁנִים” means one who calculates the Hebrew calendar abroad — NEVER “the computer”!', biblical: 'TT 6:14.', daily: ['חֶשְׁבּוֹן — calculation'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.saper': {
      id: 'lex.he.saper', language: 'hebrew', headword: { vocalized: 'לְסַפֵּר' }, partOfSpeech: 'verb', binyan: 'piel', rootId: null,
      senses: [
        { id: 'sense.saper.haircut', gloss: 'to cut hair / get a haircut (TT 7:4)', domain: ['halachah', 'general'] },
        { id: 'sense.saper.tell', gloss: 'to tell / recount a story', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'לְסַפֵּר', grammar: 'Pi’el inf. (to cut hair / to tell — NOT “book” סֵפֶר!)' }],
      rich: { core: 'Pi’el verb meaning “to cut hair” (in mourning/nidui, TT 7:4) or “to tell a story.” Distinct from noun סֵפֶר (“book”).', biblical: 'TT 7:4: one in nidui is forbidden “לְסַפֵּר וּלְכַבֵּס” (to cut hair and launder).', daily: ['מִסְפָּרָה — barbershop'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kibes': {
      id: 'lex.he.kibes', language: 'hebrew', headword: { vocalized: 'לְכַבֵּס' }, partOfSpeech: 'verb', binyan: 'piel', rootId: null,
      senses: [{ id: 'sense.kibes.launder', gloss: 'to launder / wash clothes', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'לְכַבֵּס', grammar: 'Pi’el inf. (to launder)' }],
      rich: { core: 'To wash/launder garments (restricted during mourning and nidui).', biblical: 'TT 7:4.', daily: ['כְּבִיסָה — laundry'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.geresh': {
      id: 'lex.he.geresh', language: 'hebrew', headword: { vocalized: 'לְגָרֵשׁ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.g-r-sh',
      senses: [{ id: 'sense.geresh.divorce', gloss: 'to divorce / drive out', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'גֵּרֵשׁ', grammar: 'Pi’el past 3m. sg. (divorced)' }],
      rich: { core: 'To divorce a spouse or expel (from ג–ר–שׁ).', biblical: 'TT 6:14.', daily: ['גֵּרוּשִׁין — divorce'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.paratz': {
      id: 'lex.he.paratz', language: 'hebrew', headword: { vocalized: 'לִפְרֹץ' }, spellings: ['לפרוץ'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.p-r-tz',
      senses: [{ id: 'sense.paratz.breach', gloss: 'to break through / breach (a boundary)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יִפְרְצוּ', grammar: 'future 3pl. (will break through)' }],
      rich: { core: 'To break down a barrier or spread lawlessly (from פ–ר–ץ).', biblical: 'TT 7:11.', daily: ['פְּרִיצָה — breach'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.iver': {
      id: 'lex.he.iver', language: 'hebrew', headword: { vocalized: 'עִוֵּר' }, spellings: ['עיוור'], partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.iver.blind', gloss: 'blind (person — NOT “skin” עוֹר!)', domain: ['biblical', 'general', 'halachah'] }],
      forms: [{ vocalized: 'עִוֵּר', grammar: 'm. sg.' }, { vocalized: 'עִוְּרִים', grammar: 'm. pl. (blind people)' }],
      rich: { core: 'Blind (Lev. 19:14: “לִפְנֵי עִוֵּר לֹא תִתֵּן מִכְשֹׁל”). Distinct from עוֹר (“skin”).', biblical: 'TT 5:4 & TT 6:14.', daily: ['לִפְנֵי עִוֵּר — before the blind'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sharui': {
      id: 'lex.he.sharui', language: 'hebrew', headword: { vocalized: 'שָׁרוּי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.sharui.dwelling', gloss: 'residing / remaining / staying (in a state of nidui)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'שָׁרוּי', grammar: 'm. sg.' }],
      rich: { core: 'Remaining in a particular state or condition (e.g., שָׁרוּי בְּנִדּוּי = remaining under a ban).', biblical: 'TT 7:2.', daily: ['שָׁרוּי בְּשִׂמְחָה — in a state of joy'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.avel': {
      id: 'lex.he.avel', language: 'hebrew', headword: { vocalized: 'אָבֵל' }, partOfSpeech: 'noun', rootId: 'root.a-v-l.2',
      senses: [{ id: 'sense.avel.mourner', gloss: 'mourner (tzere — distinct from אֲבָל “but”)', domain: ['halachah', 'biblical', 'general'] }],
      forms: [{ vocalized: 'אָבֵל', grammar: 'm. sg. (mourner)' }],
      rich: { core: 'A person observing mourning (from א–ב–ל II). Distinct from conjunction אֲבָל (“but”).', biblical: 'TT 7:4: one in nidui conducts himself like a mourner (“כְּאָבֵל”).', daily: ['אֵבֶל — mourning'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ra': {
      id: 'lex.he.ra', language: 'hebrew', headword: { vocalized: 'רַע' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.ra.evil', gloss: 'bad / evil / harmful / vicious', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'רַע', grammar: 'm. sg.' }, { vocalized: 'רָעָה', grammar: 'f. sg. (bad / evil)' }],
      rich: { core: 'Bad, wicked, or dangerous.', biblical: 'TT 6:14 (“כֶּלֶב רַע”) & TT 7:5.', daily: ['יֵצֶר הָרָע — evil inclination'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.raua': {
      id: 'lex.he.raua', language: 'hebrew', headword: { vocalized: 'רָעוּעַ' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.raua.shaky', gloss: 'shaky / weak / rickety / unstable', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'רָעוּעַ', grammar: 'm. sg.' }],
      rich: { core: 'Unstable, broken, or hazardous (TT 6:14: “סֻלָּם רָעוּעַ”).', biblical: 'TT 6:14.', daily: ['רָעוּעַ — shaky'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.yachid': {
      id: 'lex.he.yachid', language: 'hebrew', headword: { vocalized: 'יָחִיד' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.yachid.single', gloss: 'single individual / lone / unique', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'יָחִיד', grammar: 'm. sg.' }],
      rich: { core: 'A lone individual (as in יָחִיד מֻמְחֶה = a single recognized expert).', biblical: 'TT 7:7.', daily: ['יָחִיד — individual'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kaved': {
      id: 'lex.he.kaved', language: 'hebrew', headword: { vocalized: 'לְהִכָּבֵד' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.k-v-d',
      senses: [{ id: 'sense.hichaved.stayhome', gloss: 'to stay honored / keep to oneself at home (TT 7:1 — NOT “liver”!)', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'הִכָּבֵד', grammar: 'Nif’al imp. (stay honored / stay home!)' }],
      rich: { core: 'Nif’al imperative of כ–ב–ד (“keep your honor at home”). Distinct from כָּבֵד (“liver” or “heavy”).', biblical: '2 Kings 14:10 (cited in TT 7:1): “הִכָּבֵד וְשֵׁב בְּבֵיתֶךָ”.', daily: ['כָּבוֹד — honor'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shanim': {
      id: 'lex.he.shanah.year', language: 'hebrew', headword: { vocalized: 'שָׁנָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shanah.year', gloss: 'year (pl. שָׁנִים — kamatz, distinct from שֵׁנָה “sleep”!)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שָׁנָה', grammar: 'f. sg.' }, { vocalized: 'שָׁנִים', grammar: 'pl. (years)' }],
      rich: { core: 'A calendar year (distinct from שֵׁנָה “sleep” and שְׁנַיִם “two”).', biblical: 'TT 6:14 (“שָׁנִים וְחֳדָשִׁים”).', daily: ['שָׁנָה טוֹבָה — Happy New Year'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hefkir': {
      id: 'lex.he.hefkir', language: 'hebrew', headword: { vocalized: 'לְהַפְקִיר' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: null,
      senses: [{ id: 'sense.hefkir.abandon', gloss: 'to abandon / treat as ownerless / act recklessly', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הִפְקִיר', grammar: 'Hif’il past 3m. sg.' }],
      rich: { core: 'To declare ownerless or act without discipline.', biblical: 'TT 6:12.', daily: ['הֶפְקֵר — ownerless'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ones': {
      id: 'lex.he.ones', language: 'hebrew', headword: { vocalized: 'אֹנֶס' }, spellings: ['אונס'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ones.duress', gloss: 'coercion / duress / force majeure', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'אֹנֶס', grammar: 'm. sg.' }],
      rich: { core: 'Coercion or circumstances beyond one’s control.', biblical: 'TT 6:14.', daily: ['אֹנֶס — coercion / unavoidable event'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.shutafut': {
      id: 'lex.he.shutafut', language: 'hebrew', headword: { vocalized: 'שֻׁתָּפוּת' }, spellings: ['שותפות'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shutafut.partnership', gloss: 'partnership / association', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'שֻׁתָּפוּת', grammar: 'f. sg.' }],
      rich: { core: 'Business partnership or joint enterprise.', biblical: 'TT 6:14.', daily: ['שֻׁתָּפוּת — partnership'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.kahal': {
      id: 'lex.he.kahal', language: 'hebrew', headword: { vocalized: 'קָהָל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kahal.assembly', gloss: 'community / congregation / public assembly', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'קָהָל', grammar: 'm. sg.' }],
      rich: { core: 'An assembled congregation or community.', biblical: 'TT 6:10.', daily: ['קָהָל — audience / congregation'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.tikkun': {
      id: 'lex.he.tikkun', language: 'hebrew', headword: { vocalized: 'תִּקּוּן' }, spellings: ['תיקון'], partOfSpeech: 'noun', rootId: 'root.t-k-n',
      senses: [{ id: 'sense.tikkun.repair', gloss: 'repair / upkeep / restoration / improvement', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'תִּקּוּן', grammar: 'm. sg.' }],
      rich: { core: 'Repairing, fixing, or communal upkeep (from ת–ק–ן).', biblical: 'TT 6:10 (repairing city walls and gates).', daily: ['תִּקּוּן עוֹלָם — repairing the world'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.goy': {
      id: 'lex.he.goy', language: 'hebrew', headword: { vocalized: 'גּוֹי' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.goy.nation', gloss: 'nation / gentile / non-Jew', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'גּוֹי', grammar: 'm. sg.' }, { vocalized: 'גּוֹיִם', grammar: 'm. pl. (nations)' }],
      rich: { core: 'A nation or non-Jewish people.', biblical: 'Hosea 8:10 (TT 6:10).', daily: ['בַּגּוֹיִם — among the nations'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.karav': {
      id: 'lex.he.karav', language: 'hebrew', headword: { vocalized: 'לִקְרֹב' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-r-v',
      senses: [{ id: 'sense.karav.approach', gloss: 'to approach / draw near', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יִקְרַב', grammar: 'future 3m. sg. (approaches)' }],
      rich: { core: 'To draw near or come close (from ק–ר–ב).', biblical: 'TT 6:1.', daily: ['קָרוֹב — near'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.teshurah': {
      id: 'lex.he.teshurah', language: 'hebrew', headword: { vocalized: 'תְּשׁוּרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.teshurah.gift', gloss: 'gift / tribute / present', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'תְּשׁוּרָה', grammar: 'f. sg.' }, { vocalized: 'תְּשׁוּרַת', grammar: 'construct (tribute/gift of)' }],
      rich: { core: 'A tribute or gift sent to a ruler.', biblical: 'TT 6:10.', daily: ['תְּשׁוּרָה — gift / token'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.taatea': {
      id: 'lex.he.taatea', language: 'hebrew', headword: { vocalized: 'לְתַעְתֵּעַ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: null,
      senses: [{ id: 'sense.taatea.mock', gloss: 'to mock / scoff / deceive', domain: ['biblical'] }],
      forms: [{ vocalized: 'מִתַּעְתְּעִים', grammar: 'Hitpa’el/Pilpel part. pl. (mock / scoff)' }],
      rich: { core: 'To mock or ridicule (2 Chronicles 36:16).', biblical: 'TT 6:11.', daily: ['תַּעְתּוּעַ — illusion / mockery'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.metzar': {
      id: 'lex.he.metzar', language: 'hebrew', headword: { vocalized: 'מֵצַר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.metzar.boundary', gloss: 'boundary / border / distress (TT 6:14)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'מֵצָר', grammar: 'm. sg. (boundary / neighbor)' }],
      rich: { core: 'A property boundary or border (in TT 6:14, encroaching on a neighbor’s boundary — or distressing a neighbor).', biblical: 'TT 6:14.', daily: ['בַּר מֵצְרָא — adjacent neighbor'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.heid': {
      id: 'lex.he.heid', language: 'hebrew', headword: { vocalized: 'לְהָעִיד' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: null,
      senses: [{ id: 'sense.heid.testify', gloss: 'to testify / bear witness', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מֵעִיד', grammar: 'Hif’il part. m. sg. (testifies)' }],
      rich: { core: 'To give legal testimony (related to עֵד “witness”).', biblical: 'TT 6:14.', daily: ['עֵדוּת — testimony'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.ikev': {
      id: 'lex.he.ikev', language: 'hebrew', headword: { vocalized: 'לְעַכֵּב' }, partOfSpeech: 'verb', binyan: 'piel', rootId: null,
      senses: [{ id: 'sense.ikev.prevent', gloss: 'to prevent / hinder / delay', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מְעַכֵּב', grammar: 'Pi’el part. m. sg. (prevents / delays)' }],
      rich: { core: 'To hold back, prevent, or obstruct (TT 6:14: preventing the public from performing a mitzvah).', biblical: 'TT 6:14.', daily: ['עִכּוּב — delay'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.hikshah': {
      id: 'lex.he.hikshah', language: 'hebrew', headword: { vocalized: 'לְהַקְשׁוֹת' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: null,
      senses: [{ id: 'sense.hikshah.harden', gloss: 'to stiffen / act stubbornly (also: to ask a difficulty)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מַקְשֶׁה', grammar: 'Hif’il part. m. sg.' }],
      rich: { core: 'To harden or raise a stubborn objection.', biblical: 'TT 6:14.', daily: ['קֻשְׁיָא — Talmudic difficulty'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.sarach': {
      id: 'lex.he.sarach', language: 'hebrew', headword: { vocalized: 'לִסְרֹחַ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: null,
      senses: [{ id: 'sense.sarach.stray', gloss: 'to act improperly / stray / offend', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'סָרַח', grammar: 'past 3m. sg. (strayed / sinned)' }],
      rich: { core: 'To act improperly or commit a misdeed (TT 7:1: a great Sage who acted improperly).', biblical: 'TT 7:1.', daily: ['סִרְחוֹן — misdeed'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.nishmat': {
      id: 'lex.he.nishmat', language: 'hebrew', headword: { vocalized: 'לְהִשָּׁמֵט' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: null,
      senses: [{ id: 'sense.nishmat.slipaway', gloss: 'to slip away / evade / dodge', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'נִשְׁמָטִין', grammar: 'Nif’al part. pl. (slip away / evade)' }],
      rich: { core: 'To evade or slip quietly away from an unpleasant duty (TT 7:1).', biblical: 'TT 7:1.', daily: ['הִשְׁתַּמְּטוּת — evasion'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    },
    'lex.he.lechatchilah': {
      id: 'lex.he.lechatchilah', language: 'hebrew', headword: { vocalized: 'לְכַתְּחִלָּה' }, partOfSpeech: 'adv', rootId: 'root.t-ch-l',
      senses: [{ id: 'sense.lechatchilah.initially', gloss: 'from the outset / initially / ideally (lechatchilah)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'לְכַתְּחִלָּה', grammar: 'adverb (from תְּחִלָּה)' }],
      rich: { core: 'Ideally or from the very outset (opposite of בְּדִיעֲבַד “after the fact”).', biblical: 'TT 7:11.', daily: ['לְכַתְּחִלָּה — from the start'] },
      provenance: { source: 'curated-batch-3b2', status: 'reviewed' }
    }
  };

  // Fix key mismatches where id differed from object key
  LEXEMES_3B2['lex.he.mahu'] = LEXEMES_3B2['lex.he.mahoo']; delete LEXEMES_3B2['lex.he.mahoo'];
  LEXEMES_3B2['lex.he.chisaron'].id = 'lex.he.chisaron';
  LEXEMES_3B2['lex.he.emtzai-mid'].id = 'lex.he.emtzai-mid';
  LEXEMES_3B2['lex.he.ever.idol'].id = 'lex.he.ever.idol';
  LEXEMES_3B2_VERBS['lex.he.shiluach'].id = 'lex.he.shiluach';
  LEXEMES_3B2_VERBS['lex.he.shanim'].id = 'lex.he.shanim';

  const PHRASES_3B2 = {
    'phrase.arba-amot': { id: 'phrase.arba-amot', headword: 'אַרְבַּע אַמּוֹת', gloss: 'four cubits (~2 meters, personal halachic space)', literal: 'four cubits', allowedLeadingClitics: ['ב', 'ל', 'מ', 'ו'], status: 'reviewed' },
    'phrase.chesron-kis': { id: 'phrase.chesron-kis', headword: 'חֶסְרוֹן כִּיס', gloss: 'out-of-pocket financial loss', literal: 'loss of the pocket', allowedLeadingClitics: ['ו', 'ב', 'מ'], status: 'reviewed' },
    'phrase.av-beit-din': { id: 'phrase.av-beit-din', headword: 'אַב בֵּית דִּין', gloss: 'Deputy Head of the Supreme Court (Sanhedrin)', literal: 'father of the house of judgment', allowedLeadingClitics: ['ו', 'ל', 'מ', 'ש'], status: 'reviewed' },
    'phrase.ovdei-kokhavim': { id: 'phrase.ovdei-kokhavim', headword: 'עוֹבְדֵי כּוֹכָבִים', variants: ['עוֹבֵד כּוֹכָבִים'], gloss: 'idolater(s) (lit. star-worshipers)', literal: 'worshipers of stars', allowedLeadingClitics: ['ו', 'ל', 'מ', 'ה'], status: 'reviewed' },
    'phrase.masa-umatan': { id: 'phrase.masa-umatan', headword: 'מַשָּׂא וּמַתָּן', gloss: 'business dealings / commerce', literal: 'taking and giving', allowedLeadingClitics: ['ו', 'ב', 'ל'], status: 'reviewed' },
    'phrase.lifnei-iver': { id: 'phrase.lifnei-iver', headword: 'לִפְנֵי עִוֵּר', gloss: 'placing a stumbling block before the blind (Lev. 19:14)', literal: 'before a blind person', allowedLeadingClitics: [], status: 'reviewed' },
    'phrase.nokeim-venoter': { id: 'phrase.nokeim-venoter', headword: 'נוֹקֵם וְנוֹטֵר', gloss: 'vengeful and grudge-bearing', literal: 'avenging and guarding [anger]', allowedLeadingClitics: [], status: 'reviewed' }
  };

  const CONTEXT_RULES_3B2 = [
    {
      id: 'ctx.tt6.1.hidur',
      scope: { bookId: 'talmud-torah', chapter: 6, halachahIdx: 0 },
      targetToken: 'הִדּוּר',
      occurrence: 'all',
      lexemeId: 'lex.he.hidur',
      preferredSenseId: 'sense.hidur.honor',
      note: '“Showing honor/deference” — NOT הַדּוֹר (“the generation”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt6.14.mechasev',
      scope: { bookId: 'talmud-torah', chapter: 6, halachahIdx: 13 },
      targetToken: 'הַמְחַשֵּׁב',
      occurrence: 'all',
      lexemeId: 'lex.he.chishav',
      preferredSenseId: 'sense.chishav.calculate',
      note: '“One who calculates” the calendar/months — NOT “the computer”!',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt7.4.lesaper',
      scope: { bookId: 'talmud-torah', chapter: 7, halachahIdx: 3 },
      targetToken: 'לְסַפֵּר',
      occurrence: 'all',
      lexemeId: 'lex.he.saper',
      preferredSenseId: 'sense.saper.haircut',
      note: '“To cut hair” (restricted like a mourner during nidui) — NOT “book” (סֵפֶר).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt7.8.hafara',
      scope: { bookId: 'talmud-torah', chapter: 7, halachahIdx: 7 },
      targetToken: 'הֲפָרָה',
      occurrence: 'all',
      lexemeId: 'lex.he.hafara',
      preferredSenseId: 'sense.hafara.annulment',
      note: '“Annulment / revocation” of a ban — NOT הַפָּרָה (“the cow”).',
      status: 'reviewed'
    }
  ];

  // Merge Batch 3B2 into adultCore
  if (window.ReaderEngine && window.ReaderEngine.adultCore && typeof window.ReaderEngine.adultCore.mergeBatch === 'function') {
    window.ReaderEngine.adultCore.mergeBatch({
      roots: ROOTS_3B2,
      lexemes: Object.assign({}, LEXEMES_3B2, LEXEMES_3B2_VERBS),
      extraForms: EXTRA_FORMS_3B2,
      phrases: PHRASES_3B2,
      contextRules: CONTEXT_RULES_3B2
    });
  }
})();

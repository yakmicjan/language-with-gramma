(function () {
  // =========================================================================
  // Shaar HaLashon — Reviewed Adult Lexicon: Batch 3A
  // Covers: Rambam Hilchot Talmud Torah Ch. 1–2, Birkat HaMazon (4 blessings),
  // and Mesillat Yesharim Ch. 1.
  // Merges into window.ReaderEngine.adultCore before LexicalEngine.create().
  // =========================================================================

  const ROOTS_3A = {
    'root.y-r-h': { id: 'root.y-r-h', radicals: ['י', 'ר', 'ה'], display: 'י–ר–ה', explanation: 'Directing, instructing, teaching, and Torah.', status: 'reviewed' },
    'root.a-m-r': { id: 'root.a-m-r', radicals: ['א', 'מ', 'ר'], display: 'א–מ–ר', explanation: 'Saying, speaking, declaring, and quoting.', status: 'reviewed' },
    'root.h-y-h': { id: 'root.h-y-h', radicals: ['ה', 'י', 'ה'], display: 'ה–י–ה', explanation: 'Being, existing, becoming, and coming to pass.', status: 'reviewed' },
    'root.k-t-v': { id: 'root.k-t-v', radicals: ['כ', 'ת', 'ב'], display: 'כ–ת–ב', explanation: 'Writing, inscribing, and Scripture (כְּתָב).', status: 'reviewed' },
    'root.sh-m-a': { id: 'root.sh-m-a', radicals: ['ש', 'מ', 'ע'], display: 'שׁ–מ–ע', explanation: 'Hearing, listening, obeying, and oral tradition (שְׁמוּעָה).', status: 'reviewed' },
    'root.b-w-a': { id: 'root.b-w-a', radicals: ['ב', 'ו', 'א'], display: 'ב–ו–א', explanation: 'Coming, entering, arriving, and bringing (Hif’il).', status: 'reviewed' },
    'root.n-s-a': { id: 'root.n-s-a', radicals: ['נ', 'שׂ', 'א'], display: 'נ–שׂ–א', explanation: 'Lifting, carrying, bearing, and marrying (נָשָׂא אִשָּׁה).', status: 'reviewed' },
    'root.s-k-l': { id: 'root.s-k-l', radicals: ['שׂ', 'כ', 'ל'], display: 'שׂ–כ–ל', explanation: 'Intellect, insight, understanding, and acting wisely.', status: 'reviewed' },
    'root.sh-m-r': { id: 'root.sh-m-r', radicals: ['ש', 'מ', 'ר'], display: 'שׁ–מ–ר', explanation: 'Guarding, keeping, observing mitzvot, and watching over.', status: 'reviewed' },
    'root.a-s-h': { id: 'root.a-s-h', radicals: ['ע', 'שׂ', 'ה'], display: 'ע–שׂ–ה', explanation: 'Doing, making, performing, and deeds (מַעֲשֶׂה).', status: 'reviewed' },
    'root.m-tz-a': { id: 'root.m-tz-a', radicals: ['מ', 'צ', 'א'], display: 'מ–צ–א', explanation: 'Finding, discovering, and existing (Nif’al).', status: 'reviewed' },
    'root.r-tz-h': { id: 'root.r-tz-h', radicals: ['ר', 'צ', 'ה'], display: 'ר–צ–ה', explanation: 'Wanting, desiring, will, and Divine favor (רָצוֹן).', status: 'reviewed' },
    'root.p-n-h': { id: 'root.p-n-h', radicals: ['פ', 'נ', 'ה'], display: 'פ–נ–ה', explanation: 'Turning toward, clearing/freeing (פָּנוּי), and face/before.', status: 'reviewed' },
    'root.g-v-r': { id: 'root.g-v-r', radicals: ['ג', 'ב', 'ר'], display: 'ג–ב–ר', explanation: 'Growing strong, prevailing, and overcoming.', status: 'reviewed' },
    'root.y-tz-r': { id: 'root.y-tz-r', radicals: ['י', 'צ', 'ר'], display: 'י–צ–ר', explanation: 'Forming, fashioning, creating, and inner inclination (יֵצֶר).', status: 'reviewed' },
    'root.t-ch-l': { id: 'root.t-ch-l', radicals: ['ת', 'ח', 'ל'], display: 'ת–ח–ל / ח–ל–ל', explanation: 'Beginning, commencing, and start (תְּחִלָּה).', status: 'reviewed' },
    'root.h-l-k': { id: 'root.h-l-k', radicals: ['ה', 'ל', 'ך'], display: 'ה–ל–ך', explanation: 'Walking, going, leading/bringing (Hif’il), and Halachah.', status: 'reviewed' },
    'root.n-h-g': { id: 'root.n-h-g', radicals: ['נ', 'ה', 'ג'], display: 'נ–ה–ג', explanation: 'Leading, conducting oneself, and established custom (מִנְהָג).', status: 'reviewed' },
    'root.n-t-r': { id: 'root.n-t-r', radicals: ['נ', 'ת', 'ר'], display: 'נ–ת–ר', explanation: 'Loosening, untying, and permitting halachically (מֻתָּר).', status: 'reviewed' },
    'root.a-s-r': { id: 'root.a-s-r', radicals: ['א', 'ס', 'ר'], display: 'א–ס–ר', explanation: 'Binding, tying, and forbidding halachically (אָסוּר).', status: 'reviewed' },
    'root.r-a-h': { id: 'root.r-a-h', radicals: ['ר', 'א', 'ה'], display: 'ר–א–ה', explanation: 'Seeing, perceiving, and being fitting/worthy (רָאוּי).', status: 'reviewed' },
    'root.ch-k-k': { id: 'root.ch-k-k', radicals: ['ח', 'ק', 'ק'], display: 'ח–ק–ק', explanation: 'Engraving, legislating, and Torah statutes (חֹק).', status: 'reviewed' },
    'root.sh-p-t': { id: 'root.sh-p-t', radicals: ['ש', 'פ', 'ט'], display: 'שׁ–פ–ט', explanation: 'Judging, ruling, justice, and civil laws (מִשְׁפָּט).', status: 'reviewed' },
    'root.y-s-r': { id: 'root.y-s-r', radicals: ['י', 'ס', 'ר'], display: 'י–ס–ר', explanation: 'Disciplining, admonishing, and suffering/affliction (יִסּוּרִין).', status: 'reviewed' },
    'root.g-d-l': { id: 'root.g-d-l', radicals: ['ג', 'ד', 'ל'], display: 'ג–ד–ל', explanation: 'Growing, becoming great, and magnifying.', status: 'reviewed' },
    'root.t-sh-sh': { id: 'root.t-sh-sh', radicals: ['ת', 'ש', 'ש'], display: 'ת–שׁ–שׁ', explanation: 'Weakening, becoming feeble or exhausted.', status: 'reviewed' },
    'root.tz-d-k': { id: 'root.tz-d-k', radicals: ['צ', 'ד', 'ק'], display: 'צ–ד–ק', explanation: 'Righteousness, justice, and charity (צְדָקָה).', status: 'reviewed' },
    'root.ch-z-r': { id: 'root.ch-z-r', radicals: ['ח', 'ז', 'ר'], display: 'ח–ז–ר', explanation: 'Returning, repeating, and going around from door to door.', status: 'reviewed' },
    'root.p-t-ch': { id: 'root.p-t-ch', radicals: ['פ', 'ת', 'ח'], display: 'פ–ת–ח', explanation: 'Opening, unlocking, and doorway/entrance (פֶּתַח).', status: 'reviewed' },
    'root.h-g-h': { id: 'root.h-g-h', radicals: ['ה', 'ג', 'ה'], display: 'ה–ג–ה', explanation: 'Meditating, speaking softly, and murmuring words of Torah.', status: 'reviewed' },
    'root.ch-t-v': { id: 'root.ch-t-v', radicals: ['ח', 'ט', 'ב'], display: 'ח–ט–ב', explanation: 'Chopping or hewing wood.', status: 'reviewed' },
    'root.sh-a-v': { id: 'root.sh-a-v', radicals: ['ש', 'א', 'ב'], display: 'שׁ–א–ב', explanation: 'Drawing water or extracting.', status: 'reviewed' },
    'root.a-t-k': { id: 'root.a-t-k', radicals: ['ע', 'ת', 'ק'], display: 'ע–ת–ק', explanation: 'Moving from place to place, copying, and transmitting tradition.', status: 'reviewed' },
    'root.m-w-t': { id: 'root.m-w-t', radicals: ['מ', 'ו', 'ת'], display: 'מ–ו–ת', explanation: 'Dying and death (מָוֶת).', status: 'reviewed' },
    'root.s-w-r': { id: 'root.s-w-r', radicals: ['ס', 'ו', 'ר'], display: 'ס–ו–ר', explanation: 'Turning aside, departing, and removing.', status: 'reviewed' },
    'root.ch-y-h': { id: 'root.ch-y-h', radicals: ['ח', 'י', 'ה'], display: 'ח–י–ה', explanation: 'Living, life (חַיִּים), and sustenance (מִחְיָה).', status: 'reviewed' },
    'root.y-tz-a': { id: 'root.y-tz-a', radicals: ['י', 'צ', 'א'], display: 'י–צ–א', explanation: 'Going out, exiting, bringing forth, and deducing (Hif’il).', status: 'reviewed' },
    'root.d-m-h': { id: 'root.d-m-h', radicals: ['ד', 'מ', 'ה'], display: 'ד–מ–ה', explanation: 'Resembling, being like, and comparing (Pi’el).', status: 'reviewed' },
    'root.k-r-a': { id: 'root.k-r-a', radicals: ['ק', 'ר', 'א'], display: 'ק–ר–א', explanation: 'Calling, reading aloud, and Scripture (מִקְרָא).', status: 'reviewed' },
    'root.a-m-n.1': { id: 'root.a-m-n.1', radicals: ['א', 'מ', 'ן'], display: 'א–מ–ן (I)', explanation: 'Faithfulness, truth (אֱמֶת), verifying, and Amen.', status: 'reviewed' },
    'root.a-m-n.2': { id: 'root.a-m-n.2', radicals: ['א', 'מ', 'ן'], display: 'א–מ–ן (II)', explanation: 'Craftsmanship, trade (אֻמָּנוּת), and artisan.', status: 'reviewed' },
    'root.tz-r-k': { id: 'root.tz-r-k', radicals: ['צ', 'ר', 'ך'], display: 'צ–ר–ך', explanation: 'Needing, necessity, and being required.', status: 'reviewed' },
    'root.k-n-s': { id: 'root.k-n-s', radicals: ['כ', 'נ', 'ס'], display: 'כ–נ–ס', explanation: 'Gathering, entering, and bringing in (Hif’il).', status: 'reviewed' },
    'root.n-k-h': { id: 'root.n-k-h', radicals: ['נ', 'כ', 'ה'], display: 'נ–כ–ה', explanation: 'Striking, smiting, and blow/plague (מַכָּה).', status: 'reviewed' },
    'root.t-w-l': { id: 'root.t-w-l', radicals: ['ט', 'ו', 'ל'], display: 'ט–ו–ל', explanation: 'Casting, throwing, and imposing (e.g. awe or responsibility).', status: 'reviewed' },
    'root.ch-n-k': { id: 'root.ch-n-k', radicals: ['ח', 'נ', 'ך'], display: 'ח–נ–ך', explanation: 'Training, educating, initiating, and dedicating.', status: 'reviewed' },
    'root.sh-n-h': { id: 'root.sh-n-h', radicals: ['ש', 'נ', 'ה'], display: 'שׁ–נ–ה', explanation: 'Repeating, reviewing orally (Mishnah), and changing.', status: 'reviewed' },
    'root.n-w-ch': { id: 'root.n-w-ch', radicals: ['נ', 'ו', 'ח'], display: 'נ–ו–ח', explanation: 'Resting, placing down, and leaving (Hif’il).', status: 'reviewed' },
    'root.r-sh-l': { id: 'root.r-sh-l', radicals: ['ר', 'ש', 'ל'], display: 'ר–שׁ–ל', explanation: 'Being slack, lax, negligent, or careless.', status: 'reviewed' },
    'root.a-r-r': { id: 'root.a-r-r', radicals: ['א', 'ר', 'ר'], display: 'א–ר–ר', explanation: 'Cursing and pronouncing a curse (אָרוּר).', status: 'reviewed' },
    'root.r-m-h': { id: 'root.r-m-h', radicals: ['ר', 'מ', 'ה'], display: 'ר–מ–ה', explanation: 'Deceiving, acting slackly or fraudulently (רְמִיָּה).', status: 'reviewed' },
    'root.y-r-a': { id: 'root.y-r-a', radicals: ['י', 'ר', 'א'], display: 'י–ר–א', explanation: 'Reverence, awe, and fear of Heaven (יִרְאָה).', status: 'reviewed' },
    'root.d-k-k': { id: 'root.d-k-k', radicals: ['ד', 'ק', 'ק'], display: 'ד–ק–ק', explanation: 'Fineness, precision, scrutinizing carefully (דִּקְדֵּק), and grammar.', status: 'reviewed' },
    'root.m-h-r': { id: 'root.m-h-r', radicals: ['מ', 'ה', 'ר'], display: 'מ–ה–ר', explanation: 'Speed, swiftness, skill, and hastening (מְהֵרָה).', status: 'reviewed' },
    'root.a-m-d': { id: 'root.a-m-d', radicals: ['ע', 'מ', 'ד'], display: 'ע–מ–ד', explanation: 'Standing, enduring, and appointing/establishing (Hif’il).', status: 'reviewed' },
    'root.p-s-k': { id: 'root.p-s-k', radicals: ['פ', 'ס', 'ק'], display: 'פ–ס–ק', explanation: 'Separating, interrupting, pausing, deciding law, and verse (פָּסוּק).', status: 'reviewed' },
    'root.n-p-l': { id: 'root.n-p-l', radicals: ['נ', 'פ', 'ל'], display: 'נ–פ–ל', explanation: 'Falling, collapsing, and befalling.', status: 'reviewed' },
    'root.b-k-sh': { id: 'root.b-k-sh', radicals: ['ב', 'ק', 'ש'], display: 'ב–ק–שׁ', explanation: 'Seeking, requesting, and wishing.', status: 'reviewed' },
    'root.y-k-l': { id: 'root.y-k-l', radicals: ['י', 'כ', 'ל'], display: 'י–כ–ל', explanation: 'Being able, having capacity or legal power.', status: 'reviewed' },
    'root.sh-k-n': { id: 'root.sh-k-n', radicals: ['ש', 'כ', 'ן'], display: 'שׁ–כ–ן', explanation: 'Dwelling, neighbor (שָׁכֵן), Tabernacle (מִשְׁכָּן), and Shechinah.', status: 'reviewed' },
    'root.ch-p-tz': { id: 'root.ch-p-tz', radicals: ['ח', 'פ', 'ץ'], display: 'ח–פ–ץ', explanation: 'Desiring, delighting in, and cherished wish (חֵפֶץ).', status: 'reviewed' },
    'root.a-d-r': { id: 'root.a-d-r', radicals: ['א', 'ד', 'ר'], display: 'א–ד–ר', explanation: 'Might, majesty, greatness, and glorifying (אַדִּיר).', status: 'reviewed' },
    'root.m-l-k': { id: 'root.m-l-k', radicals: ['מ', 'ל', 'ך'], display: 'מ–ל–ך', explanation: 'Reigning, kingship, king (מֶלֶךְ), and kingdom (מַלְכוּת).', status: 'reviewed' },
    'root.ch-n-n': { id: 'root.ch-n-n', radicals: ['ח', 'נ', 'ן'], display: 'ח–נ–ן', explanation: 'Grace, favor (חֵן), and gracious bestowal.', status: 'reviewed' },
    'root.ch-s-d': { id: 'root.ch-s-d', radicals: ['ח', 'ס', 'ד'], display: 'ח–ס–ד', explanation: 'Loving-kindness (חֶסֶד) and saintly devotion (חֲסִידוּת).', status: 'reviewed' },
    'root.r-w-ch': { id: 'root.r-w-ch', radicals: ['ר', 'ו', 'ח'], display: 'ר–ו–ח', explanation: 'Spaciousness, relief, abundance (רֶוַח), and spirit/wind.', status: 'reviewed' },
    'root.n-t-n': { id: 'root.n-t-n', radicals: ['נ', 'ת', 'ן'], display: 'נ–ת–ן', explanation: 'Giving, granting, placing, and gift (מַתָּנָה).', status: 'reviewed' },
    'root.ch-s-r': { id: 'root.ch-s-r', radicals: ['ח', 'ס', 'ר'], display: 'ח–ס–ר', explanation: 'Lacking, wanting, and deficiency.', status: 'reviewed' },
    'root.a-r-k': { id: 'root.a-r-k', radicals: ['ע', 'ר', 'ך'], display: 'ע–ר–ך', explanation: 'Arranging, setting in order (as a table), and value.', status: 'reviewed' },
    'root.t-k-n': { id: 'root.t-k-n', radicals: ['ת', 'ק', 'ן'], display: 'ת–ק–ן', explanation: 'Preparing, establishing, repairing, and enacting.', status: 'reviewed' },
    'root.s-v-a': { id: 'root.s-v-a', radicals: ['שׂ', 'ב', 'ע'], display: 'שׂ–ב–ע', explanation: 'Being full, satisfied, and satiating (Hif’il).', status: 'reviewed' },
    'root.ch-m-d': { id: 'root.ch-m-d', radicals: ['ח', 'מ', 'ד'], display: 'ח–מ–ד', explanation: 'Desiring, cherishing, and loveliness (חֶמְדָּה).', status: 'reviewed' },
    'root.r-ch-v': { id: 'root.r-ch-v', radicals: ['ר', 'ח', 'ב'], display: 'ר–ח–ב', explanation: 'Wideness, spaciousness, and generosity (רְחָבָה).', status: 'reviewed' },
    'root.a-v-d': { id: 'root.a-v-d', radicals: ['ע', 'ב', 'ד'], display: 'ע–ב–ד', explanation: 'Serving, working, servant (עֶבֶד), and Divine service (עֲבוֹדָה).', status: 'reviewed' },
    'root.ch-t-m': { id: 'root.ch-t-m', radicals: ['ח', 'ת', 'ם'], display: 'ח–ת–ם', explanation: 'Sealing, signing, and concluding a blessing.', status: 'reviewed' },
    'root.a-k-l': { id: 'root.a-k-l', radicals: ['א', 'כ', 'ל'], display: 'א–כ–ל', explanation: 'Eating, consuming, and food.', status: 'reviewed' },
    'root.k-v-d': { id: 'root.k-v-d', radicals: ['כ', 'ב', 'ד'], display: 'כ–ב–ד', explanation: 'Honor, glory (כָּבוֹד), weightiness, and honoring.', status: 'reviewed' },
    'root.m-sh-ch': { id: 'root.m-sh-ch', radicals: ['מ', 'ש', 'ח'], display: 'מ–שׁ–ח', explanation: 'Anointing with oil and the Anointed King (מָשִׁיחַ).', status: 'reviewed' },
    'root.k-d-sh': { id: 'root.k-d-sh', radicals: ['ק', 'ד', 'ש'], display: 'ק–ד–שׁ', explanation: 'Holiness, sanctity (קֹדֶשׁ), sacred (קָדוֹשׁ), and Sanctuary (מִקְדָּשׁ).', status: 'reviewed' },
    'root.r-a-h.2': { id: 'root.r-a-h.2', radicals: ['ר', 'ע', 'ה'], display: 'ר–ע–ה (I)', explanation: 'Shepherding, tending, and feeding a flock.', status: 'reviewed' },
    'root.k-w-l': { id: 'root.k-w-l', radicals: ['כ', 'ו', 'ל'], display: 'כ–ו–ל', explanation: 'Containing, sustaining, and supporting (כִּלְכֵּל).', status: 'reviewed' },
    'root.l-w-h': { id: 'root.l-w-h', radicals: ['ל', 'ו', 'ה'], display: 'ל–ו–ה', explanation: 'Borrowing, lending, and loan (הַלְוָאָה).', status: 'reviewed' },
    'root.m-l-a': { id: 'root.m-l-a', radicals: ['מ', 'ל', 'א'], display: 'מ–ל–א', explanation: 'Fullness, filling, and being complete (מָלֵא).', status: 'reviewed' },
    'root.b-w-sh': { id: 'root.b-w-sh', radicals: ['ב', 'ו', 'ש'], display: 'ב–ו–שׁ', explanation: 'Being ashamed, embarrassed, and modesty (בּוּשָׁה).', status: 'reviewed' },
    'root.k-l-m': { id: 'root.k-l-m', radicals: ['כ', 'ל', 'ם'], display: 'כ–ל–ם', explanation: 'Being humiliated, disgraced, or put to shame.', status: 'reviewed' },
    'root.g-a-l': { id: 'root.g-a-l', radicals: ['ג', 'א', 'ל'], display: 'ג–א–ל', explanation: 'Redeeming, delivering, and Redeemer (גּוֹאֵל).', status: 'reviewed' },
    'root.n-tz-l': { id: 'root.n-tz-l', radicals: ['נ', 'צ', 'ל'], display: 'נ–צ–ל', explanation: 'Rescuing, saving, and deliverance (הַצָּלָה).', status: 'reviewed' },
    'root.z-k-r': { id: 'root.z-k-r', radicals: ['ז', 'כ', 'ר'], display: 'ז–כ–ר', explanation: 'Remembering, memory (זִכָּרוֹן), and mention.', status: 'reviewed' },
    'root.t-m-m': { id: 'root.t-m-m', radicals: ['ת', 'מ', 'ם'], display: 'ת–מ–ם', explanation: 'Completeness, sincerity, and wholeheartedness (תָּמִים).', status: 'reviewed' },
    'root.b-r-r': { id: 'root.b-r-r', radicals: ['ב', 'ר', 'ר'], display: 'ב–ר–ר', explanation: 'Clarifying, sifting, selecting, and making clear.', status: 'reviewed' },
    'root.s-y-m': { id: 'root.s-y-m', radicals: ['שׂ', 'י', 'ם'], display: 'שׂ–י–ם', explanation: 'Placing, setting, putting, and directing attention.', status: 'reviewed' },
    'root.n-b-t': { id: 'root.n-b-t', radicals: ['נ', 'ב', 'ט'], display: 'נ–ב–ט', explanation: 'Looking, gazing, and focus/perspective (מַבָּט).', status: 'reviewed' },
    'root.a-m-l': { id: 'root.a-m-l', radicals: ['ע', 'מ', 'ל'], display: 'ע–מ–ל', explanation: 'Toiling, laboring diligently, and effort.', status: 'reviewed' },
    'root.h-n-h': { id: 'root.h-n-h', radicals: ['ה', 'נ', 'ה'], display: 'ה–נ–ה', explanation: 'Enjoying, benefiting, and deriving pleasure (הֲנָאָה).', status: 'reviewed' },
    'root.a-d-n': { id: 'root.a-d-n', radicals: ['ע', 'ד', 'ן'], display: 'ע–ד–ן', explanation: 'Refined delight, bliss (עִדּוּן), and Eden.', status: 'reviewed' },
    'root.k-w-n': { id: 'root.k-w-n', radicals: ['כ', 'ו', 'ן'], display: 'כ–ו–ן', explanation: 'Preparing (הֲכָנָה), establishing firmly, and directing intent.', status: 'reviewed' },
    'root.n-g-a': { id: 'root.n-g-a', radicals: ['נ', 'ג', 'ע'], display: 'נ–ג–ע', explanation: 'Touching, reaching, arriving, and bringing to a goal (Hif’il).', status: 'reviewed' },
    'root.k-b-l': { id: 'root.k-b-l', radicals: ['ק', 'ב', 'ל'], display: 'ק–ב–ל', explanation: 'Receiving, accepting, and Kabbalah (received tradition).', status: 'reviewed' },
    'root.s-k-l.2': { id: 'root.s-k-l.2', radicals: ['ס', 'כ', 'ל'], display: 'ס–כ–ל', explanation: 'Looking closely, observing, and contemplating (הִסְתַּכֵּל).', status: 'reviewed' },
    'root.n-k-r': { id: 'root.n-k-r', radicals: ['נ', 'כ', 'ר'], display: 'נ–כ–ר', explanation: 'Recognizing, discerning, and distinguishing (הִכִּיר).', status: 'reviewed' },
    'root.sh-n-n': { id: 'root.sh-n-n', radicals: ['ש', 'נ', 'ן'], display: 'שׁ–נ–ן', explanation: 'Sharpening, impressing deeply, and teaching diligently.', status: 'reviewed' }
  };

  const LEXEMES_3A = {
    // =======================================================================
    // PART A: PRONOUNS, PARTICLES, PREPOSITIONS, CONJUNCTIONS & NUMBERS
    // =======================================================================
    'lex.he.hu': {
      id: 'lex.he.hu', language: 'hebrew', headword: { vocalized: 'הוּא' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [
        { id: 'sense.hu.he', gloss: 'he / it (m. sg.)', domain: ['general'] },
        { id: 'sense.hu.is', gloss: 'is (copula linking subject & predicate)', domain: ['rabbinic', 'general'] }
      ],
      forms: [{ vocalized: 'הוּא', grammar: '3m. sg. pronoun' }],
      rich: { core: 'Third-person masculine singular pronoun (“he / it”); also functions as the present-tense linking verb “is”.', biblical: 'Used throughout Tanach, Rambam, and liturgy (e.g., “הוּא הֵיטִיב, הוּא מֵטִיב”).', daily: ['הוּא חָכָם — he is wise', 'שֶׁהוּא — that he/it is'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hem': {
      id: 'lex.he.hem', language: 'hebrew', headword: { vocalized: 'הֵם' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.hem.they', gloss: 'they / are (m. pl.)', domain: ['general'] }],
      forms: [{ vocalized: 'הֵם', grammar: '3m. pl. pronoun' }, { vocalized: 'הֵן', grammar: '3f. pl. pronoun (they, f.)' }],
      rich: { core: 'Third-person plural pronoun (“they”); also functions as the present-tense copula “are”.', biblical: 'Mesillat Yesharim Ch. 1: “הֵם הַמִּצְווֹת” (“they are the mitzvot”).', daily: ['וְהֵם — and they', 'שֶׁהֵם — who are'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ani': {
      id: 'lex.he.ani', language: 'hebrew', headword: { vocalized: 'אֲנִי' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.ani.i', gloss: 'I / me', domain: ['general'] }],
      forms: [{ vocalized: 'אֲנִי', grammar: '1sg. pronoun' }],
      rich: { core: 'First-person singular pronoun “I”.', biblical: 'Rambam Talmud Torah 1:7: “מָה אֲנִי בְּחִנָּם לָמַדְתִּי”.', daily: ['אֲנִי לוֹמֵד — I am learning'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.anachnu': {
      id: 'lex.he.anachnu', language: 'hebrew', headword: { vocalized: 'אֲנַחְנוּ' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.anachnu.we', gloss: 'we', domain: ['general'] }],
      forms: [{ vocalized: 'אֲנַחְנוּ', grammar: '1pl. pronoun' }],
      rich: { core: 'First-person plural pronoun “we”.', biblical: 'Birkat HaMazon 2nd blessing: “אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אֶת שְׁמֶךָ”.', daily: ['אֲנַחְנוּ כָּאן — we are here'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.atah': {
      id: 'lex.he.atah', language: 'hebrew', headword: { vocalized: 'אַתָּה' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.atah.you', gloss: 'you (m. sg.)', domain: ['general'] }],
      forms: [{ vocalized: 'אַתָּה', grammar: '2m. sg. pronoun' }, { vocalized: 'אַתֶּם', grammar: '2m. pl. pronoun (you, pl.)' }],
      rich: { core: 'Second-person masculine pronoun (“you” — singular אַתָּה, plural אַתֶּם). Distinct from אֹתָם (“them”).', biblical: 'Opens every berachah: “בָּרוּךְ אַתָּה ה׳”.', daily: ['אַתָּה יוֹדֵעַ — you know'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.et': {
      id: 'lex.he.et', language: 'hebrew', headword: { vocalized: 'אֶת' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.et.obj', gloss: '(definite direct object marker)', domain: ['general', 'biblical'], explanation: 'Untranslated grammatical particle introducing a definite direct object; takes pronominal suffixes (אוֹתוֹ = him, אֹתָם = them).' },
        { id: 'sense.et.with', gloss: 'with', domain: ['biblical'] }
      ],
      forms: [
        { vocalized: 'אֶת', grammar: 'direct object marker' },
        { vocalized: 'אֵת', grammar: 'direct object marker (long form)' },
        { vocalized: 'אוֹתוֹ', grammar: 'him / it (m.)' },
        { vocalized: 'אוֹתָהּ', grammar: 'her / it (f.) / that same (f.)' },
        { vocalized: 'אוֹתָנוּ', grammar: 'us' },
        { vocalized: 'אֶתְכֶם', grammar: 'you (m. pl. object)' },
        { vocalized: 'אֹתָם', grammar: 'them (m. pl. object)' },
        { vocalized: 'אוֹתָם', grammar: 'them / those (m. pl.)' },
        { vocalized: 'אוֹתָן', grammar: 'them / those (f. pl.)' }
      ],
      rich: { core: 'Direct object marker before a definite noun; with suffixes means “him, her, us, you, them” (e.g., אֹתָם = “them”, NOT “you plural” אַתֶּם).', biblical: 'Genesis 1:1 (“אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ”); Deut. 11:19 (“וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם”).', daily: ['אוֹתוֹ דָּבָר — the same thing', 'אֹתָם — them'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lo': {
      id: 'lex.he.lo', language: 'hebrew', headword: { vocalized: 'לֹא' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.lo.not', gloss: 'no / not', domain: ['general'] }],
      forms: [{ vocalized: 'לֹא', grammar: 'negation particle' }],
      rich: { core: 'Standard Hebrew negation particle (“no / not”).', biblical: 'Used in prohibitions (לֹא תַּעֲשֶׂה) and negative statements.', daily: ['לֹא רַק — not only', 'וְלֹא — and not / nor'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ein': {
      id: 'lex.he.ein', language: 'hebrew', headword: { vocalized: 'אֵין' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.ein.not', gloss: 'there is not / is not', domain: ['general', 'rabbinic'] },
        { id: 'sense.ein.prohib', gloss: 'one may not / we do not (halachic rule)', domain: ['halachah'] }
      ],
      forms: [
        { vocalized: 'אֵין', grammar: 'negative existential' },
        { vocalized: 'אֵינוֹ', grammar: 'he/it is not' },
        { vocalized: 'אֵינָהּ', grammar: 'she/it (f.) is not' },
        { vocalized: 'אֵינָן', grammar: 'they are not (Rabbinic)' },
        { vocalized: 'אֵינָם', grammar: 'they are not' }
      ],
      rich: { core: 'Negates existence (“there is no”) or present-tense verbs (“is not”); in halachah, “אֵין מְבַטְּלִין” means “we do not / may not interrupt.”', biblical: 'Opposite of יֵשׁ (there is).', daily: ['אֵין דָּבָר — no problem', 'אֵינוֹ יָכוֹל — he cannot'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yesh': {
      id: 'lex.he.yesh', language: 'hebrew', headword: { vocalized: 'יֵשׁ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.yesh.exists', gloss: 'there is / exists / has (with לְ)', domain: ['general'] }],
      forms: [{ vocalized: 'יֵשׁ', grammar: 'existential particle' }],
      rich: { core: 'Existential particle meaning “there is / exists”; combined with לְ (“יֵשׁ לָהּ”) means “she has”.', biblical: 'Rambam Talmud Torah 1:13: “אִשָּׁה שֶׁלָּמְדָה תּוֹרָה יֵשׁ לָהּ שָׂכָר”.', daily: ['יֵשׁ לִי — I have'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kol': {
      id: 'lex.he.kol', language: 'hebrew', headword: { vocalized: 'כָּל' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.kol.all', gloss: 'all / every / any / whole', domain: ['general'] },
        { id: 'sense.kol.everything', gloss: 'everything / everyone (הַכֹּל)', domain: ['general', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'כָּל', grammar: 'construct (all / every)' },
        { vocalized: 'כֹּל', grammar: 'absolute (all / everything)' },
        { vocalized: 'הַכֹּל', grammar: 'everything / everyone' },
        { vocalized: 'לַכֹּל', grammar: 'for all / everyone' },
        { vocalized: 'כֻּלּוֹ', grammar: 'all of it / the entirety of' },
        { vocalized: 'כֻּלָּם', grammar: 'all of them' }
      ],
      rich: { core: 'All, every, whole, or entirety (with definite article הַכֹּל = “everything / everyone”).', biblical: 'Birkat HaMazon: “הָעוֹלָם כֻּלּוֹ” (“the entire world”); “זָן וּמְפַרְנֵס לַכֹּל”.', daily: ['בְּכָל יוֹם — every day', 'כָּל הָעוֹלָם — the whole world'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.zeh': {
      id: 'lex.he.zeh', language: 'hebrew', headword: { vocalized: 'זֶה' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.zeh.this', gloss: 'this / that (m. sg.)', domain: ['general'] }],
      forms: [
        { vocalized: 'זֶה', grammar: 'm. sg. demonstrative' },
        { vocalized: 'זֹאת', grammar: 'f. sg. demonstrative' },
        { vocalized: 'זֶהוּ', grammar: 'this is (זֶה + הוּא)' },
        { vocalized: 'אֵלֶּה', grammar: 'pl. demonstrative (these)' },
        { vocalized: 'אֵלּוּ', grammar: 'pl. demonstrative (Rabbinic: these)' }
      ],
      rich: { core: 'Demonstrative pronoun “this” (m. זֶה, f. זֹאת, pl. אֵלֶּה / אֵלּוּ).', biblical: 'Mesillat Yesharim Ch. 1: “הָעוֹלָם הַזֶּה” (“this world”); “שֶׁזֶּהוּ הַתַּעֲנוּג הָאֲמִתִּי”.', daily: ['הַיּוֹם הַזֶּה — this day'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mah': {
      id: 'lex.he.mah', language: 'hebrew', headword: { vocalized: 'מָה' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [
        { id: 'sense.mah.what', gloss: 'what / whatever / how', domain: ['general'] },
        { id: 'sense.mah.justas', gloss: 'just as (in מָה... אַף... comparisons)', domain: ['rabbinic'] }
      ],
      forms: [
        { vocalized: 'מָה', grammar: 'interrogative (what)' },
        { vocalized: 'מֶה', grammar: 'interrogative (before gutturals / in בַּמֶּה)' }
      ],
      rich: { core: 'Interrogative “what?” or relative “that which”; in Rabbinic analogies (“מָה אֲנִי בְּחִנָּם... אַף אַתֶּם”), means “just as”.', biblical: 'Mesillat Yesharim Ch. 1: “מָה חוֹבָתוֹ בְּעוֹלָמוֹ”.', daily: ['בַּמֶּה דְּבָרִים אֲמוּרִים — in what case does this apply?'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mi': {
      id: 'lex.he.mi', language: 'hebrew', headword: { vocalized: 'מִי' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.mi.who', gloss: 'who / whoever / one who', domain: ['general'] }],
      forms: [{ vocalized: 'מִי', grammar: 'interrogative/relative pronoun' }],
      rich: { core: 'Interrogative “who?” or indefinite “whoever / anyone who” (e.g., מִי שֶׁאֵינוֹ יוֹדֵעַ).', biblical: 'Rambam Talmud Torah 1:3: “מִי שֶׁלֹּא לִמְּדוֹ אָבִיו”.', daily: ['מִי שֶׁ... — whoever...'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ela': {
      id: 'lex.he.ela', language: 'hebrew', headword: { vocalized: 'אֶלָּא' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.ela.rather', gloss: 'rather / but instead', domain: ['rabbinic', 'general'] },
        { id: 'sense.ela.except', gloss: 'except / only (after a negative: לֹא... אֶלָּא)', domain: ['rabbinic', 'general'] }
      ],
      forms: [{ vocalized: 'אֶלָּא', grammar: 'conjunction' }],
      rich: { core: 'Rabbinic conjunction (from אִם לֹא) meaning “rather / but instead,” or after a negation (“לֹא... אֶלָּא”), “only / except”.', biblical: 'Mesillat Yesharim Ch. 1: “הָאָדָם לֹא נִבְרָא אֶלָּא לְהִתְעַנֵּג עַל ה׳” (“man was created only to delight in Hashem”).', daily: ['לֹא רַק... אֶלָּא גַּם — not only... but also'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.aval': {
      id: 'lex.he.aval', language: 'hebrew', headword: { vocalized: 'אֲבָל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.aval.but', gloss: 'however / but', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'אֲבָל', grammar: 'conjunction' }],
      rich: { core: 'Adversative conjunction “but / however” (in Biblical Hebrew originally “indeed / truly”).', biblical: 'Ubiquitous in Mishnah and Rambam to introduce a contrasting clause or exception.', daily: ['אֲבָל — but / however'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.akh': {
      id: 'lex.he.akh', language: 'hebrew', headword: { vocalized: 'אַךְ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.akh.however', gloss: 'however / only / yet', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'אַךְ', grammar: 'adverb/conjunction' }],
      rich: { core: 'Restrictive particle meaning “however, yet, solely, or indeed.”', biblical: 'Mesillat Yesharim Ch. 1: “אַךְ הַדֶּרֶךְ לְהַגִּיעַ אֶל מְחוֹז חֶפְצֵנוּ הוּא זֶה הָעוֹלָם”.', daily: ['אַךְ וְרַק — only and exclusively'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.rak': {
      id: 'lex.he.rak', language: 'hebrew', headword: { vocalized: 'רַק' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.rak.only', gloss: 'only / solely / merely', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'רַק', grammar: 'adverb' }],
      rich: { core: 'Restrictive adverb meaning “only / solely.”', biblical: 'Mesillat Yesharim Ch. 1: “הוּא רַק הַדְּבֵקוּת בּוֹ יִתְבָּרַךְ”.', daily: ['רַק רֶגַע — just a moment'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ki': {
      id: 'lex.he.ki', language: 'hebrew', headword: { vocalized: 'כִּי' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.ki.for', gloss: 'for / because', domain: ['biblical', 'general'] },
        { id: 'sense.ki.that', gloss: 'that / when / if', domain: ['biblical', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'כִּי', grammar: 'conjunction' }],
      rich: { core: 'Multi-purpose classical conjunction: “for / because,” “that,” “when,” or “if” (Talmudic mnemonic: אִי, דִּלְמָא, אֶלָּא, דְּהָא).', biblical: 'Birkat HaMazon: “כִּי לְעוֹלָם חַסְדּוֹ” (“for His kindness endures forever”).', daily: ['כִּי טוֹב — because it is good'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.asher': {
      id: 'lex.he.asher', language: 'hebrew', headword: { vocalized: 'אֲשֶׁר' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.asher.which', gloss: 'who / which / that', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'אֲשֶׁר', grammar: 'relative pronoun' }, { vocalized: 'כַּאֲשֶׁר', grammar: 'conj. (as / when)' }],
      rich: { core: 'Classical relative pronoun “who / which / that” (the Biblical counterpart of Rabbinic prefix שֶׁ־).', biblical: 'Birkat HaMazon: “אֲשֶׁר בָּרָא בְּרַחֲמָיו”; “עַל הָאָרֶץ הַטּוֹבָה אֲשֶׁר נָתַן לָךְ”.', daily: ['כַּאֲשֶׁר — when / just as'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.o': {
      id: 'lex.he.o', language: 'hebrew', headword: { vocalized: 'אוֹ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.o.or', gloss: 'or / either', domain: ['general'] }],
      forms: [{ vocalized: 'אוֹ', grammar: 'conjunction' }],
      rich: { core: 'Disjunctive conjunction “or”.', biblical: 'Used throughout Halachah to list alternatives.', daily: ['זֶה אוֹ זֶה — this or that'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.im.if': {
      id: 'lex.he.im.if', language: 'hebrew', headword: { vocalized: 'אִם' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.im.if', gloss: 'if / whether', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'אִם', grammar: 'conditional conjunction' }],
      rich: { core: 'Conditional conjunction “if / whether” (chiriq vowel — distinct from אֵם “mother” with tzere).', biblical: 'Opens conditional halachic clauses across Rambam.', daily: ['אִם כֵּן — if so', 'וְאִם — and if'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.el.to': {
      id: 'lex.he.el.to', language: 'hebrew', headword: { vocalized: 'אֶל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.el.to', gloss: 'to / toward / unto', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֶל', grammar: 'preposition (segol)' }],
      rich: { core: 'Preposition meaning “to / toward” (segol vowel). Distinct from אֵל (“God”, tzere) and אַל (“do not”, patach).', biblical: 'Mesillat Yesharim Ch. 1: “לְהַגִּיעַ אֶל מְחוֹז חֶפְצֵנוּ”.', daily: ['אֶל הַבַּיִת — toward the house'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.al.not': {
      id: 'lex.he.al.not', language: 'hebrew', headword: { vocalized: 'אַל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.al.donot', gloss: 'do not / let not (negative command or plea)', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'אַל', grammar: 'jussive negation (patach)' }],
      rich: { core: 'Negative particle for pleas or immediate commands (“do not / may it not”, patach). Distinct from אֵל (“God”) and אֶל (“to”).', biblical: 'Birkat HaMazon: “וְאַל יֶחְסַר לָנוּ מָזוֹן” (“and may we never lack food”); “וְנָא אַל תַּצְרִיכֵנוּ”.', daily: ['אַל תִּדְאַג — don’t worry'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.le.prep': {
      id: 'lex.he.le.prep', language: 'hebrew', headword: { vocalized: 'לְ־' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.le.to', gloss: 'to / for / belonging to (with pronoun suffixes)', domain: ['general'] }],
      forms: [
        { vocalized: 'לוֹ', grammar: 'to him / for him / he has' },
        { vocalized: 'לָהּ', grammar: 'to her / for her / she has' },
        { vocalized: 'לְךָ', grammar: 'to you / for you (m. sg.)' },
        { vocalized: 'לָךְ', grammar: 'to you (m. pausal / f. sg.)' },
        { vocalized: 'לָנוּ', grammar: 'to us / for us' },
        { vocalized: 'לָהֶם', grammar: 'to them / for them (m.)' },
        { vocalized: 'לָהֶן', grammar: 'to them / for them (f.)' }
      ],
      rich: { core: 'Inflected forms of preposition לְ (“to / for”); with יֵשׁ or אֵין expresses possession (“he has / she has”).', biblical: 'Birkat HaMazon: “נוֹדֶה לְךָ”, “אַל יֶחְסַר לָנוּ”.', daily: ['יֵשׁ לוֹ — he has', 'לָנוּ — to us'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.be.prep': {
      id: 'lex.he.be.prep', language: 'hebrew', headword: { vocalized: 'בְּ־' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.be.in', gloss: 'in / with / by (with pronoun suffixes)', domain: ['general'] }],
      forms: [
        { vocalized: 'בּוֹ', grammar: 'in him / in it (m.)' },
        { vocalized: 'בָּהּ', grammar: 'in her / in it (f.)' },
        { vocalized: 'בָּם', grammar: 'in them / of them' },
        { vocalized: 'בָּהֶם', grammar: 'in them (m.)' },
        { vocalized: 'בָּהֶן', grammar: 'in them (f.)' }
      ],
      rich: { core: 'Inflected forms of preposition בְּ (“in / with / by”).', biblical: 'Deut. 11:19: “לְדַבֵּר בָּם” (“to speak of them”).', daily: ['בּוֹ — in it/him', 'הַדְּבֵקוּת בּוֹ — cleaving to Him'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.min': {
      id: 'lex.he.min', language: 'hebrew', headword: { vocalized: 'מִן' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.min.from', gloss: 'from / out of / of', domain: ['general'] },
        { id: 'sense.min.than', gloss: 'than (comparative)', domain: ['general'] }
      ],
      forms: [
        { vocalized: 'מִן', grammar: 'preposition (from)' },
        { vocalized: 'מִמֶּנִּי', grammar: 'from me / than me' },
        { vocalized: 'מִמֶּנּוּ', grammar: 'from him / than him / from us' },
        { vocalized: 'מֵהֶם', grammar: 'from them / some of them (m.)' },
        { vocalized: 'מֵהֶן', grammar: 'from them / some of them (f.)' }
      ],
      rich: { core: 'Preposition meaning “from / out of” or comparative “more than” (e.g., יוֹתֵר מִמֶּנּוּ = more than him).', biblical: 'Rambam Talmud Torah 1:7: “לְמַדְתֶּם מִמֶּנִּי”.', daily: ['מִן הַתּוֹרָה — from the Torah (Biblical)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shel': {
      id: 'lex.he.shel', language: 'hebrew', headword: { vocalized: 'שֶׁל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.shel.of', gloss: 'of / belonging to', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'שֶׁל', grammar: 'possessive preposition' }],
      rich: { core: 'Possessive preposition “of / belonging to” (originally a Rabbinic fusion of שֶׁ + לְ).', biblical: 'Rabbinic Hebrew: “תִּינוֹקוֹת שֶׁל בֵּית רַבָּן”.', daily: ['הַסֵּפֶר שֶׁל הַמּוֹרֶה — the teacher’s book'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.im.with': {
      id: 'lex.he.im.with', language: 'hebrew', headword: { vocalized: 'עִם' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.im.with', gloss: 'with / together with', domain: ['general'] }],
      forms: [
        { vocalized: 'עִם', grammar: 'preposition (with)' },
        { vocalized: 'עִמּוֹ', grammar: 'with him' },
        { vocalized: 'עִמָּהּ', grammar: 'with her' },
        { vocalized: 'עִמָּהֶם', grammar: 'with them (m.)' },
        { vocalized: 'עִמָּהֶן', grammar: 'with them (f./pl.)' }
      ],
      rich: { core: 'Preposition “with” (chiriq vowel — completely distinct from עַם “people / nation”, patach).', biblical: 'Rambam Talmud Torah 2:3: “עַד שֶׁיּוֹשֵׁב עִמָּהֶן”.', daily: ['עִם כָּל הַלֵּב — with all the heart'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bein': {
      id: 'lex.he.bein', language: 'hebrew', headword: { vocalized: 'בֵּין' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.bein.between', gloss: 'between / among', domain: ['general'] },
        { id: 'sense.bein.whether', gloss: 'whether... or (בֵּין... בֵּין...)', domain: ['halachah', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'בֵּין', grammar: 'preposition' },
        { vocalized: 'בֵּינֵיהֶם', grammar: 'between them' }
      ],
      rich: { core: 'Preposition “between”; when doubled (“בֵּין עָנִי בֵּין עָשִׁיר”), means “whether... or...”.', biblical: 'Rambam Talmud Torah 1:8: “בֵּין עָנִי בֵּין עָשִׁיר, בֵּין שָׁלֵם בְּגוּפוֹ בֵּין בַּעַל יִסּוּרִין”.', daily: ['בֵּין אָדָם לַחֲבֵרוֹ — between person and fellow'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ad.until': {
      id: 'lex.he.ad.until', language: 'hebrew', headword: { vocalized: 'עַד' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.ad.until', gloss: 'until / up to / as far as', domain: ['general', 'biblical'] },
        { id: 'sense.ad.ever', gloss: 'eternity / forever (in לָעַד / לְעוֹלָם וָעֶד)', domain: ['liturgy', 'biblical'] }
      ],
      forms: [
        { vocalized: 'עַד', grammar: 'preposition (until)' },
        { vocalized: 'עֶד', grammar: 'pausal noun (ever — in וָעֶד)' },
        { vocalized: 'לָעַד', grammar: 'forever' }
      ],
      rich: { core: 'Preposition “until / up to” (patach); also poetic noun “eternity” in לָעַד and לְעוֹלָם וָעֶד. Distinct from עֵד (“witness”, tzere).', biblical: 'Birkat HaMazon: “לְעוֹלָם וָעֶד”; “יִגְמְלֵנוּ לָעַד”.', daily: ['עַד יוֹם מוֹתוֹ — until the day of his death'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.etzel': {
      id: 'lex.he.etzel', language: 'hebrew', headword: { vocalized: 'אֵצֶל' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.etzel.at', gloss: 'by / beside / at (a teacher or person)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'אֵצֶל', grammar: 'preposition' }],
      rich: { core: 'Preposition meaning “beside, at, or with a person” (e.g., studying at a teacher’s school).', biblical: 'Rambam Talmud Torah 2:6: moving a child from one teacher to another (“אֵצֶל מְלַמֵּד אַחֵר”).', daily: ['אֵצֶל הָרַב — with / at the rabbi’s'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kedei': {
      id: 'lex.he.kedei', language: 'hebrew', headword: { vocalized: 'כְּדֵי' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.kedei.inorder', gloss: 'in order to / so that', domain: ['general', 'rabbinic'] },
        { id: 'sense.kedei.enough', gloss: 'enough for / sufficient to', domain: ['halachah', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'כְּדֵי', grammar: 'conjunction/prep.' }],
      rich: { core: 'Means “in order to” before an infinitive, or “sufficient for” before a noun (from כְּ + דַּי, “according to enough”).', biblical: 'Rambam Talmud Torah 2:2: “כְּדֵי לְהַטִּיל עֲלֵיהֶן אֵימָה” (“in order to instill awe in them”).', daily: ['כְּדֵי לָדַעַת — in order to know'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kakh': {
      id: 'lex.he.kakh', language: 'hebrew', headword: { vocalized: 'כָּךְ' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.kakh.thus', gloss: 'thus / so / in this manner', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כָּךְ', grammar: 'adverb' }],
      rich: { core: 'Rabbinic adverb “thus / so” (used in אַחַר כָּךְ “afterwards” and לְפִיכָךְ “therefore”).', biblical: 'Rambam Talmud Torah 1:11–12.', daily: ['אַחַר כָּךְ — afterwards', 'כָּךְ אָמְרוּ חֲזַ״ל — thus our Sages said'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ken': {
      id: 'lex.he.ken', language: 'hebrew', headword: { vocalized: 'כֵּן' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.ken.so', gloss: 'so / thus / likewise / yes', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'כֵּן', grammar: 'adverb' }],
      rich: { core: 'Adverb “so / thus / right” (used in וְכֵן “and likewise”, עַל כֵּן “therefore”, אִם כֵּן “if so”).', biblical: 'Genesis 1:7 (“וַיְהִי כֵן”); Rambam Talmud Torah 1:2 (“וְכֵן כָּל חָכָם”).', daily: ['וְכֵן הָלְאָה — and so forth'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kemo': {
      id: 'lex.he.kemo', language: 'hebrew', headword: { vocalized: 'כְּמוֹ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.kemo.like', gloss: 'like / as / just as', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'כְּמוֹ', grammar: 'preposition' }],
      rich: { core: 'Preposition meaning “like / just as”.', biblical: 'Rambam Talmud Torah 1:7: “כְּמוֹ שֶׁלְּמַדְתֶּם מִמֶּנִּי”.', daily: ['כְּמוֹ שֶׁאָמַרְנוּ — as we said'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mipnei': {
      id: 'lex.he.mipnei', language: 'hebrew', headword: { vocalized: 'מִפְּנֵי' }, partOfSpeech: 'particle', rootId: 'root.p-n-h',
      senses: [
        { id: 'sense.mipnei.because', gloss: 'because of / on account of', domain: ['general', 'rabbinic'] },
        { id: 'sense.mipnei.before', gloss: 'from before / in the presence of', domain: ['biblical'] }
      ],
      forms: [{ vocalized: 'מִפְּנֵי', grammar: 'compound preposition' }],
      rich: { core: 'Compound preposition (מִן + פְּנֵי, literally “from the face of”) meaning “because of / due to.”', biblical: 'Rambam Talmud Torah 1:3: “מִפְּנֵי שֶׁהַתַּלְמוּד מֵבִיא לִידֵי מַעֲשֶׂה”.', daily: ['מִפְּנֵי שֶׁ... — because...'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lifnei': {
      id: 'lex.he.lifnei', language: 'hebrew', headword: { vocalized: 'לִפְנֵי' }, partOfSpeech: 'particle', rootId: 'root.p-n-h',
      senses: [{ id: 'sense.lifnei.before', gloss: 'before / in front of / in the presence of', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִפְנֵי', grammar: 'prep. (before)' },
        { vocalized: 'בִּפְנֵי', grammar: 'prep. (in front of / before)' }
      ],
      rich: { core: 'Preposition meaning “before / in front of” (from פָּנִים, face).', biblical: 'Mesillat Yesharim Ch. 1: “דּוֹמֶה לִפְרוֹזְדוֹר בִּפְנֵי הָעוֹלָם הַבָּא”.', daily: ['בִּפְנֵי כֻּלָּם — in front of everyone'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lefi': {
      id: 'lex.he.lefi', language: 'hebrew', headword: { vocalized: 'לְפִי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.lefi.according', gloss: 'according to / in proportion to', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְפִי', grammar: 'compound prep. (לְ + פִּי)' }],
      rich: { core: 'Compound preposition (literally “to the mouth/measure of”) meaning “according to.”', biblical: 'Rambam Talmud Torah 1:6: “הַכֹּל לְפִי בֹּרִי הַבֵּן”.', daily: ['לְפִי הַהֲלָכָה — according to Halachah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lefikhakh': {
      id: 'lex.he.lefikhakh', language: 'hebrew', headword: { vocalized: 'לְפִיכָךְ' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.lefikhakh.therefore', gloss: 'therefore / consequently', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'לְפִיכָךְ', grammar: 'conjunctive adverb' }],
      rich: { core: 'Classical Rabbinic connector (לְפִי + כָּךְ) meaning “therefore / accordingly.”', biblical: 'Frequently used by Rambam to state a legal conclusion.', daily: ['לְפִיכָךְ אֲנַחְנוּ חַיָּבִים — therefore we are obligated'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lemaan': {
      id: 'lex.he.lemaan', language: 'hebrew', headword: { vocalized: 'לְמַעַן' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.lemaan.sake', gloss: 'for the sake of / in order that', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'לְמַעַן', grammar: 'preposition/conjunction' }],
      rich: { core: 'Preposition and conjunction meaning “for the sake of” or “in order that.”', biblical: 'Isaiah 42:21 (cited in TT 2:7): “ה׳ חָפֵץ לְמַעַן צִדְקוֹ יַגְדִּיל תּוֹרָה וְיַאְדִּיר”.', daily: ['לְמַעַן שְׁמוֹ — for the sake of His Name'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bilvad': {
      id: 'lex.he.bilvad', language: 'hebrew', headword: { vocalized: 'בִּלְבַד' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.bilvad.only', gloss: 'only / solely / alone', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'בִּלְבַד', grammar: 'adverb' }],
      rich: { core: 'Post-positive adverb meaning “only / alone” (placed after the noun it restricts).', biblical: 'Rambam Talmud Torah 1:2: “תּוֹרָה שֶׁבִּכְתָב בִּלְבַד” (“the Written Torah only”).', daily: ['זֶה בִּלְבַד — this alone'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.afilu': {
      id: 'lex.he.afilu', language: 'hebrew', headword: { vocalized: 'אֲפִלּוּ' }, spellings: ['אפילו'], partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.afilu.even', gloss: 'even / even if', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'אֲפִלּוּ', grammar: 'conjunction' }, { vocalized: 'אֲפִילוּ', grammar: 'full spelling (even)' }],
      rich: { core: 'Rabbinic particle (from אַף + אִלּוּ) meaning “even / even if.”', biblical: 'Rambam Talmud Torah 2:2: “וַאֲפִלּוּ לְבִנְיַן בֵּית הַמִּקְדָּשׁ”.', daily: ['אֲפִלּוּ אֶחָד — even one'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.achar.after': {
      id: 'lex.he.achar.after', language: 'hebrew', headword: { vocalized: 'אַחַר' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.achar.after', gloss: 'after / afterwards / behind', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אַחַר', grammar: 'preposition (patach)' }, { vocalized: 'אַחֲרֵי', grammar: 'preposition (after)' }],
      rich: { core: 'Preposition “after” (patach vowel — distinct from adjective אַחֵר “other / another”, tzere).', biblical: 'Used in אַחַר כָּךְ (“afterwards”).', daily: ['וְאַחַר כָּךְ — and afterwards'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.acher.other': {
      id: 'lex.he.acher.other', language: 'hebrew', headword: { vocalized: 'אַחֵר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.acher.other', gloss: 'other / another / different', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'אַחֵר', grammar: 'm. sg. (tzere)' },
        { vocalized: 'אַחֶרֶת', grammar: 'f. sg.' },
        { vocalized: 'אֲחֵרִים', grammar: 'm. pl.' },
        { vocalized: 'אֲחֵרוֹת', grammar: 'f. pl.' }
      ],
      rich: { core: 'Adjective “other / another” (tzere vowel — distinct from preposition אַחַר “after”, patach).', biblical: 'Rambam Talmud Torah 2:3: “מְלָאכָה אַחֶרֶת” (“other work”); 2:6: “מְלַמֵּד אַחֵר”.', daily: ['פַּעַם אַחֶרֶת — another time'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yoter': {
      id: 'lex.he.yoter', language: 'hebrew', headword: { vocalized: 'יוֹתֵר' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.yoter.more', gloss: 'more / greater / exceeding', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'יוֹתֵר', grammar: 'comparative adverb' }],
      rich: { core: 'Comparative adverb “more / greater” (opposite of פָּחוֹת “less”).', biblical: 'Rambam Talmud Torah 1:3: “הוּא קוֹדֵם לִבְנוֹ... אִם הָיָה בְנוֹ נָבוֹן וּמַשְׂכִּיל יוֹתֵר מִמֶּנּוּ”.', daily: ['יוֹתֵר מִדַּי — too much', 'יוֹתֵר טוֹב — better'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.pachot': {
      id: 'lex.he.pachot', language: 'hebrew', headword: { vocalized: 'פָּחוֹת' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.pachot.less', gloss: 'less / fewer / inferior', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'פָּחוֹת', grammar: 'comparative adverb' }],
      rich: { core: 'Comparative adverb “less / fewer” (opposite of יוֹתֵר “more”).', biblical: 'Rambam Talmud Torah 2:2: “וּפָחוֹת מִבֶּן שֵׁשׁ אֵין מַכְנִיסִים אוֹתוֹ” (under age six).', daily: ['פָּחוֹת אוֹ יוֹתֵר — more or less'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.meat': {
      id: 'lex.he.meat', language: 'hebrew', headword: { vocalized: 'מְעַט' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.meat.little', gloss: 'a little / few / gradually (מְעַט מְעַט)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מְעַט', grammar: 'adverb/quantifier' }],
      rich: { core: 'A little, a small amount, or few; doubled (“מְעַט מְעַט”) means “little by little / gradually.”', biblical: 'Rambam Talmud Torah 1:6: teaching a child “מְעַט מְעַט” until age six or seven.', daily: ['מְעַט מְעַט — little by little'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tamid': {
      id: 'lex.he.tamid', language: 'hebrew', headword: { vocalized: 'תָּמִיד' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.tamid.always', gloss: 'always / continually / constantly', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'תָּמִיד', grammar: 'adverb' }],
      rich: { core: 'Always, perpetually, or without interruption.', biblical: 'Birkat HaMazon: “לֹא חָסַר לָנוּ... תָּמִיד לְעוֹלָם וָעֶד”.', daily: ['תָּמִיד — always'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.od': {
      id: 'lex.he.od', language: 'hebrew', headword: { vocalized: 'עוֹד' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.od.more', gloss: 'more / still / further / yet', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עוֹד', grammar: 'adverb' }],
      rich: { core: 'Adverb meaning “still, more, again, or further.”', biblical: 'Mesillat Yesharim Ch. 1: “וּכְשֶׁתִּסְתַּכֵּל עוֹד בַּדָּבָר תִּרְאֶה”.', daily: ['עוֹד מְעַט — soon / in a little while'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.keitzad': {
      id: 'lex.he.keitzad', language: 'hebrew', headword: { vocalized: 'כֵּיצַד' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.keitzad.how', gloss: 'how? / how so? / in what manner?', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'כֵּיצַד', grammar: 'interrogative adverb' }],
      rich: { core: 'Rabbinic interrogative (from כְּ + אֵיזֶה + צַד) meaning “how so? / give an example!”', biblical: 'Classic Mishnah & Rambam opener introducing a concrete illustration (e.g., TT 1:12).', daily: ['כֵּיצַד מְבָרְכִין — how do we recite blessings?'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.eimatai': {
      id: 'lex.he.eimatai', language: 'hebrew', headword: { vocalized: 'אֵימָתַי' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.eimatai.when', gloss: 'when? / at what time?', domain: ['rabbinic'] }],
      forms: [
        { vocalized: 'אֵימָתַי', grammar: 'interrogative (when?)' },
        { vocalized: 'מֵאֵימָתַי', grammar: 'from when?' }
      ],
      rich: { core: 'Rabbinic interrogative “when?” (Biblical/Modern מָתַי).', biblical: 'Opens Mishnah Berachot 1:1 (“מֵאֵימָתַי קוֹרִין אֶת שְׁמַע”) and Rambam TT 1:6 & 1:10 (“עַד אֵימָתַי חַיָּב לִלְמֹד”).', daily: ['עַד אֵימָתַי — until when?'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.pen': {
      id: 'lex.he.pen', language: 'hebrew', headword: { vocalized: 'פֶּן' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.pen.lest', gloss: 'lest / so that not', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'פֶּן', grammar: 'conjunction' }],
      rich: { core: 'Warning conjunction meaning “lest / for fear that.”', biblical: 'Deut. 4:9 (cited in TT 1:10): “וּפֶן יָסוּרוּ מִלְּבָבְךָ כֹּל יְמֵי חַיֶּיךָ”.', daily: ['פֶּן יִשְׁכַּח — lest he forget'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.harei': {
      id: 'lex.he.harei', language: 'hebrew', headword: { vocalized: 'הֲרֵי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.harei.behold', gloss: 'behold / indeed / is hereby considered', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'הֲרֵי', grammar: 'presentative particle' }],
      rich: { core: 'Rabbinic presentative particle (“behold / hereby”); in halachah, introduces a definitive legal ruling (“הֲרֵי זֶה...”).', biblical: 'Rambam Talmud Torah 2:3: “הֲרֵי זֶה בִּכְלַל אָרוּר עוֹשֶׂה מְלֶאכֶת ה׳ רְמִיָּה”.', daily: ['הֲרֵי זֶה — this is indeed'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hineh': {
      id: 'lex.he.hineh', language: 'hebrew', headword: { vocalized: 'הִנֵּה' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.hineh.behold', gloss: 'behold / look / now indeed', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'הִנֵּה', grammar: 'presentative particle' }],
      rich: { core: 'Presentative particle drawing attention to a key statement (“behold / look / now”).', biblical: 'Mesillat Yesharim Ch. 1: “וְהִנֵּה מָה שֶׁהוֹרוּנוּ חֲכָמֵינוּ זִכְרוֹנָם לִבְרָכָה”.', daily: ['הִנֵּה מַה טּוֹב — behold how good'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.na': {
      id: 'lex.he.na', language: 'hebrew', headword: { vocalized: 'נָא' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.na.please', gloss: 'please / we beseech You', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'נָא', grammar: 'entreaty particle' }],
      rich: { core: 'Polite particle of entreaty (“please / pray”).', biblical: 'Birkat HaMazon 3rd blessing: “וְנָא אַל תַּצְרִיכֵנוּ” (“and please do not make us dependent”).', daily: ['בְּבַקָּשָׁה / נָא — please'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mitokh': {
      id: 'lex.he.mitokh', language: 'hebrew', headword: { vocalized: 'מִתּוֹךְ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.mitokh.fromwithin', gloss: 'from within / out of / through', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מִתּוֹךְ', grammar: 'compound preposition' }],
      rich: { core: 'Compound preposition (מִן + תּוֹךְ, “from the midst of”) meaning “out of / from within.”', biblical: 'Rambam Talmud Torah 1:11: “יָבִין דָּבָר מִתּוֹךְ דָּבָר” (“deduce one matter from within another”).', daily: ['מִתּוֹךְ שִׂמְחָה — out of joy'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chutz': {
      id: 'lex.he.chutz', language: 'hebrew', headword: { vocalized: 'חוּץ' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.chutz.except', gloss: 'except / aside from (חוּץ מִן)', domain: ['general', 'rabbinic'] },
        { id: 'sense.chutz.outside', gloss: 'outside / exterior', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'חוּץ', grammar: 'm. sg. / prep.' }],
      rich: { core: 'Outside; with מִן (“חוּץ מֵעַרְבֵי שַׁבָּתוֹת”), means “except for / excluding.”', biblical: 'Rambam Talmud Torah 2:2: children do not stop studying except on Erev Shabbat and Erev Yom Tov.', daily: ['חוּץ מִזֶּה — besides this / except for this'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.baladei': {
      id: 'lex.he.baladei', language: 'hebrew', headword: { vocalized: 'בַּלְעֲדֵי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.baladei.without', gloss: 'apart from / aside from / without', domain: ['biblical', 'mussar'] }],
      forms: [{ vocalized: 'בַּלְעֲדֵי', grammar: 'preposition' }, { vocalized: 'מִבַּלְעֲדֵי', grammar: 'apart from / without' }],
      rich: { core: 'Preposition meaning “aside from / without / except for.”', biblical: 'Mesillat Yesharim Ch. 1: “וְכָל דָּבָר מִבַּלְעֲדֵי זֶה...” (“everything other than this”).', daily: ['בִּלְעָדֶיךָ — without you'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Numbers ---
    'lex.he.echad': {
      id: 'lex.he.echad', language: 'hebrew', headword: { vocalized: 'אֶחָד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.echad.one', gloss: 'one / single / someone', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֶחָד', grammar: 'm. sg. (one)' }, { vocalized: 'אַחַת', grammar: 'f. sg. (one)' }],
      rich: { core: 'The number one (m. אֶחָד, f. אַחַת); also “a certain one / someone.”', biblical: 'Deut. 6:4 (“ה׳ אֶחָד”); TT 2:7 (“אֶחָד מִבְּנֵי מָבוֹי”).', daily: ['עִיר אַחַת — one city'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shenayim': {
      id: 'lex.he.shenayim', language: 'hebrew', headword: { vocalized: 'שְׁנַיִם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shenayim.two', gloss: 'two / pair / both', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'שְׁנַיִם', grammar: 'm. (two)' },
        { vocalized: 'שְׁנֵי', grammar: 'm. construct (two of — NOT “second/crimson”!)' },
        { vocalized: 'שְׁנֵיהֶם', grammar: 'both of them' },
        { vocalized: 'שְׁתַּיִם', grammar: 'f. (two)' },
        { vocalized: 'שְׁתֵּי', grammar: 'f. construct (two of)' }
      ],
      rich: { core: 'The cardinal number two (construct שְׁנֵי “two of”, distinct from ordinal שֵׁנִי “second” or שָׁנִי “crimson”).', biblical: 'Rambam Talmud Torah 2:5: over 40 students requires “שְׁנֵי מְלַמְּדֵי תִּינוֹקוֹת” (two teachers).', daily: ['שְׁנֵי אֲנָשִׁים — two people', 'שְׁנֵיהֶם — both of them'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shalosh': {
      id: 'lex.he.shalosh', language: 'hebrew', headword: { vocalized: 'שָׁלֹשׁ' }, spellings: ['שלוש'], partOfSpeech: 'noun', rootId: 'root.sh-l-sh',
      senses: [{ id: 'sense.shalosh.three', gloss: 'three', domain: ['general'] }],
      forms: [{ vocalized: 'שָׁלֹשׁ', grammar: 'f. (three)' }, { vocalized: 'שְׁלֹשָׁה', grammar: 'm. (three)' }],
      rich: { core: 'The number three (shares root שׁ–ל–שׁ with שְׁלִישׁ “one-third” and לְשַׁלֵּשׁ “to divide in thirds”).', biblical: 'Rambam Talmud Torah 1:12: working 3 hours and studying 9 hours (3 + 3 + 3).', daily: ['שָׁלֹשׁ שָׁעוֹת — three hours'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shelish': {
      id: 'lex.he.shelish', language: 'hebrew', headword: { vocalized: 'שְׁלִישׁ' }, partOfSpeech: 'noun', rootId: 'root.sh-l-sh',
      senses: [{ id: 'sense.shelish.third', gloss: 'one-third (1/3)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'שְׁלִישׁ', grammar: 'm. sg. (one-third)' }],
      rich: { core: 'One-third (1/3), from root שׁ–ל–שׁ.', biblical: 'Rambam Talmud Torah 1:11: “שְׁלִישׁ בַּתּוֹרָה שֶׁבִּכְתָב וּשְׁלִישׁ בַּתּוֹרָה שֶׁבְּעַל פֶּה וּשְׁלִישׁ יָבִין”.', daily: ['שְׁלִישׁ הַזְּמַן — one-third of the time'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chamesh': {
      id: 'lex.he.chamesh', language: 'hebrew', headword: { vocalized: 'חָמֵשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chamesh.five', gloss: 'five', domain: ['general'] }],
      forms: [{ vocalized: 'חָמֵשׁ', grammar: 'f. (five)' }, { vocalized: 'חֲמִשָּׁה', grammar: 'm. (five)' }],
      rich: { core: 'The number five (m. חֲמִשָּׁה, f. חָמֵשׁ).', biblical: 'Rambam Talmud Torah 2:5: class cap of “עֶשְׂרִים וַחֲמִשָּׁה תִּינוֹקוֹת” (25 children per teacher).', daily: ['עֶשְׂרִים וַחֲמִשָּׁה — twenty-five'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shesh': {
      id: 'lex.he.shesh', language: 'hebrew', headword: { vocalized: 'שֵׁשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shesh.six', gloss: 'six', domain: ['general'] }],
      forms: [{ vocalized: 'שֵׁשׁ', grammar: 'f. (six)' }, { vocalized: 'שִׁשָּׁה', grammar: 'm. (six)' }],
      rich: { core: 'The number six.', biblical: 'Rambam Talmud Torah 1:6 & 2:2: children begin formal school around age six or seven (“כְּבֶן שֵׁשׁ כְּבֶן שֶׁבַע”).', daily: ['בֶּן שֵׁשׁ — six years old'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sheva': {
      id: 'lex.he.sheva', language: 'hebrew', headword: { vocalized: 'שֶׁבַע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sheva.seven', gloss: 'seven', domain: ['general'] }],
      forms: [{ vocalized: 'שֶׁבַע', grammar: 'f. (seven — shin dot)' }, { vocalized: 'שִׁבְעָה', grammar: 'm. (seven)' }],
      rich: { core: 'The number seven (spelled with shin שׁ — distinct from שָׂבֵעַ “satisfied / full” with sin שׂ).', biblical: 'Rambam Talmud Torah 1:6 & 2:2: “כְּבֶן שֵׁשׁ כְּבֶן שֶׁבַע”.', daily: ['שֶׁבַע בְּרָכוֹת — Sheva Berachot'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tesha': {
      id: 'lex.he.tesha', language: 'hebrew', headword: { vocalized: 'תֵּשַׁע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tesha.nine', gloss: 'nine', domain: ['general'] }],
      forms: [{ vocalized: 'תֵּשַׁע', grammar: 'f. (nine)' }, { vocalized: 'תִּשְׁעָה', grammar: 'm. (nine)' }],
      rich: { core: 'The number nine.', biblical: 'Rambam Talmud Torah 1:12: studying “תֵּשַׁע שָׁעוֹת” divided into three 3-hour blocks.', daily: ['תֵּשַׁע שָׁעוֹת — nine hours'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.esrim': {
      id: 'lex.he.esrim', language: 'hebrew', headword: { vocalized: 'עֶשְׂרִים' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.esrim.twenty', gloss: 'twenty', domain: ['general'] }],
      forms: [{ vocalized: 'עֶשְׂרִים', grammar: 'numeral (20)' }],
      rich: { core: 'The number twenty.', biblical: 'Rambam Talmud Torah 2:5: “עֶשְׂרִים וַחֲמִשָּׁה תִּינוֹקוֹת” (25 students per teacher).', daily: ['עֶשְׂרִים וַחֲמִשָּׁה — twenty-five'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.arbaim': {
      id: 'lex.he.arbaim', language: 'hebrew', headword: { vocalized: 'אַרְבָּעִים' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arbaim.forty', gloss: 'forty', domain: ['general'] }],
      forms: [{ vocalized: 'אַרְבָּעִים', grammar: 'numeral (40)' }],
      rich: { core: 'The number forty.', biblical: 'Rambam Talmud Torah 2:5: between 25 and 40 children get an assistant; above 40, two teachers.', daily: ['אַרְבָּעִים יוֹם — forty days'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.rishon': {
      id: 'lex.he.rishon', language: 'hebrew', headword: { vocalized: 'רִאשׁוֹן' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.rishon.first', gloss: 'first / primary / former', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'רִאשׁוֹן', grammar: 'm. sg.' },
        { vocalized: 'בָּרִאשׁוֹן', grammar: 'in the first / previously learned (TT 2:2)' },
        { vocalized: 'רִאשׁוֹנָה', grammar: 'f. sg.' },
        { vocalized: 'רִאשׁוֹנִים', grammar: 'm. pl. (Rishonim / early authorities)' }
      ],
      rich: { core: 'First, initial, or earlier (plural רִאשׁוֹנִים also refers to the medieval Torah authorities).', biblical: 'Rambam Talmud Torah 2:2: on Shabbat children do not start new material, “אֲבָל שׁוֹנִין בָּרִאשׁוֹן” (they review what was learned earlier).', daily: ['יוֹם רִאשׁוֹן — Sunday (first day)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },

    // =======================================================================
    // PART B: CORE NOUNS (TORAH, PEOPLE, FAMILY, WORLD, HALACHAH, LITURGY, MUSSAR)
    // =======================================================================
    'lex.he.torah': {
      id: 'lex.he.torah', language: 'hebrew', headword: { vocalized: 'תּוֹרָה' }, partOfSpeech: 'noun', rootId: 'root.y-r-h',
      senses: [
        { id: 'sense.torah.torah', gloss: 'Torah (Written & Oral Divine Law)', domain: ['general', 'biblical', 'halachah'] },
        { id: 'sense.torah.teaching', gloss: 'instruction / teaching / law', domain: ['biblical', 'general'] }
      ],
      forms: [
        { vocalized: 'תּוֹרָה', grammar: 'f. sg.' },
        { vocalized: 'תּוֹרַת', grammar: 'construct (Torah of)' },
        { vocalized: 'תּוֹרָתְךָ', grammar: 'Your Torah' },
        { vocalized: 'תּוֹרָתוֹ', grammar: 'his/His Torah' }
      ],
      rich: { core: 'Torah — literally “instruction / guidance” (from root י–ר–ה, to direct/teach), encompassing both Written and Oral Torah.', biblical: 'Deut. 33:4 (“תּוֹרָה צִוָּה לָנוּ מֹשֶׁה”); Birkat HaMazon 2nd blessing (“עַל תּוֹרָתְךָ שֶׁלִּמַּדְתָּנוּ”).', daily: ['תַּלְמוּד תּוֹרָה — Torah study', 'סֵפֶר תּוֹרָה — Torah scroll'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.olam': {
      id: 'lex.he.olam', language: 'hebrew', headword: { vocalized: 'עוֹלָם' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.olam.world', gloss: 'world / universe', domain: ['rabbinic', 'general'] },
        { id: 'sense.olam.eternity', gloss: 'eternity / forever (לְעוֹלָם)', domain: ['biblical', 'liturgy', 'general'] }
      ],
      forms: [
        { vocalized: 'עוֹלָם', grammar: 'm. sg.' },
        { vocalized: 'עוֹלָמוֹ', grammar: 'his world' },
        { vocalized: 'לְעוֹלָם', grammar: 'always / forever' },
        { vocalized: 'עוֹלָמִים', grammar: 'm. pl. (worlds / ages)' }
      ],
      rich: { core: 'World/universe (Rabbinic & Modern) and eternity/forever (Biblical & liturgical, e.g., לְעוֹלָם = always/forever).', biblical: 'Birkat HaMazon: “מֶלֶךְ הָעוֹלָם” (“King of the Universe”); “לְעוֹלָם וָעֶד” (“forever and ever”). Mesillat Yesharim Ch. 1: “הָעוֹלָם הַזֶּה” vs. “הָעוֹלָם הַבָּא”.', daily: ['כָּל הָעוֹלָם — the entire world', 'לְעוֹלָם לֹא — never'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.el.god': {
      id: 'lex.he.el.god', language: 'hebrew', headword: { vocalized: 'אֵל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.el.god', gloss: 'God / the Almighty', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'אֵל', grammar: 'm. sg. (tzere)' }, { vocalized: 'הָאֵל', grammar: 'the Almighty God' }],
      rich: { core: 'God / the Almighty (spelled with tzere — distinct from אֶל “to” and אַל “do not”).', biblical: 'Birkat HaMazon: “הָאֵל הַזָּן אוֹתָנוּ”; “הָאֵל אָבִינוּ מַלְכֵּנוּ”.', daily: ['אֵל חַי — the Living God'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.elohim': {
      id: 'lex.he.elohim', language: 'hebrew', headword: { vocalized: 'אֱלֹהִים' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.elohim.god', gloss: 'God / Lord', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [
        { vocalized: 'אֱלֹהִים', grammar: 'God' },
        { vocalized: 'אֱלֹהֵינוּ', grammar: 'our God' },
        { vocalized: 'אֱלֹהֶיךָ', grammar: 'your God' },
        { vocalized: 'אֱלֹהֵי', grammar: 'construct (God of)' }
      ],
      rich: { core: 'God (plural of majesty, taking singular verbs when referring to the Creator).', biblical: 'Genesis 1:1; Birkat HaMazon: “ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם”.', daily: ['אֱלֹהֵינוּ — our God'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shem': {
      id: 'lex.he.shem', language: 'hebrew', headword: { vocalized: 'שֵׁם' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.shem.name', gloss: 'name / reputation / Divine Name', domain: ['general', 'biblical', 'liturgy'] },
        { id: 'sense.shem.justas', gloss: 'just as (in כְּשֵׁם שֶׁ...)', domain: ['rabbinic'] }
      ],
      forms: [
        { vocalized: 'שֵׁם', grammar: 'm. sg.' },
        { vocalized: 'שִׁמְךָ', grammar: 'Your Name' },
        { vocalized: 'שְׁמֶךָ', grammar: 'Your Name (pausal)' },
        { vocalized: 'שְׁמוֹ', grammar: 'His/his Name' },
        { vocalized: 'כְּשֵׁם', grammar: 'just as (lit. like the name/manner of)' },
        { vocalized: 'שֵׁמוֹת', grammar: 'pl. (names)' }
      ],
      rich: { core: 'Name, reputation, or God’s Name; in Rabbinic Hebrew, כְּשֵׁם שֶׁ... means “just as...”.', biblical: 'Birkat HaMazon: “וּמְבָרְכִים אֶת שְׁמֶךָ”; Mesillat Yesharim Ch. 1: “יִתְבָּרַךְ שְׁמוֹ”.', daily: ['בָּרוּךְ הַשֵּׁם — thank God', 'שֵׁם טוֹב — a good name'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ben': {
      id: 'lex.he.ben', language: 'hebrew', headword: { vocalized: 'בֵּן' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.ben.son', gloss: 'son / child / descendant', domain: ['general', 'biblical'] },
        { id: 'sense.ben.age', gloss: 'aged / years old (בֶּן שֵׁשׁ = six years old)', domain: ['biblical', 'rabbinic'] },
        { id: 'sense.ben.member', gloss: 'member / resident of (בְּנֵי מָבוֹי)', domain: ['rabbinic'] }
      ],
      forms: [
        { vocalized: 'בֵּן', grammar: 'm. sg. (absolute)' },
        { vocalized: 'בֶּן', grammar: 'm. sg. construct (son of / age of)' },
        { vocalized: 'בְּנוֹ', grammar: 'his son' },
        { vocalized: 'בְּנָהּ', grammar: 'her son (NOT 55!)' },
        { vocalized: 'בָּנִים', grammar: 'm. pl. (sons / children)' },
        { vocalized: 'בְּנֵי', grammar: 'construct pl. (sons/children/residents of)' },
        { vocalized: 'בָּנֶיךָ', grammar: 'your sons / children / disciples' },
        { vocalized: 'בָנֶיךָ', grammar: 'your sons / children (rafe)' },
        { vocalized: 'בָּנָיו', grammar: 'his sons / children' },
        { vocalized: 'בְּנֵיכֶם', grammar: 'your (pl.) children' },
        { vocalized: 'בְּנֵיהֶם', grammar: 'their children' }
      ],
      rich: { core: 'Son, child, descendant, age indicator (בֶּן שֵׁשׁ), or resident/member (בְּנֵי מָבוֹי). In Torah, בָּנֶיךָ also includes disciples (Rambam TT 1:2).', biblical: 'Deut. 6:7 (“וְשִׁנַּנְתָּם לְבָנֶיךָ”); Rambam TT 1:1 (“אִשָּׁה אֵינָהּ חַיֶּבֶת לְלַמֵּד אֶת בְּנָהּ”).', daily: ['בֶּן תּוֹרָה — Torah scholar', 'בְּנֵי יִשְׂרָאֵל — the Children of Israel'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.av': {
      id: 'lex.he.av', language: 'hebrew', headword: { vocalized: 'אָב' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.av.father', gloss: 'father / patriarch / ancestor', domain: ['general', 'biblical'] },
        { id: 'sense.av.source', gloss: 'primary category / archetype', domain: ['halachah'] }
      ],
      forms: [
        { vocalized: 'אָב', grammar: 'm. sg.' },
        { vocalized: 'אָבִיו', grammar: 'his father' },
        { vocalized: 'אָבִינוּ', grammar: 'our Father' },
        { vocalized: 'אֲבוֹתֵינוּ', grammar: 'our ancestors / forefathers' },
        { vocalized: 'אֲבוֹתֵיהֶם', grammar: 'their fathers' },
        { vocalized: 'אָבוֹת', grammar: 'pl. (fathers / patriarchs)' }
      ],
      rich: { core: 'Father, ancestor, or patriarch (takes feminine-looking plural אָבוֹת).', biblical: 'Birkat HaMazon: “שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ”; “הָאֵל אָבִינוּ מַלְכֵּנוּ”.', daily: ['אֲבוֹתֵינוּ — our forefathers', 'פִּרְקֵי אָבוֹת — Ethics of the Fathers'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.em.mother': {
      id: 'lex.he.em.mother', language: 'hebrew', headword: { vocalized: 'אֵם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.em.mother', gloss: 'mother', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'אֵם', grammar: 'f. sg. (tzere)' },
        { vocalized: 'אִמּוֹ', grammar: 'his mother' },
        { vocalized: 'אִמּוֹתֵיהֶם', grammar: 'their mothers' },
        { vocalized: 'אִמָּהוֹת', grammar: 'f. pl. (mothers / matriarchs)' }
      ],
      rich: { core: 'Mother (spelled with tzere — distinct from conjunction אִם “if”, chiriq).', biblical: 'Rambam Talmud Torah 2:4: unmarried teachers are not appointed because “אִמּוֹתֵיהֶם הַבָּאוֹת אֵצֶל בְּנֵיהֶם”.', daily: ['כַּבֵּד אֶת אָבִיךָ וְאֶת אִמֶּךָ — honor your father and mother'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.adam': {
      id: 'lex.he.adam', language: 'hebrew', headword: { vocalized: 'אָדָם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.adam.person', gloss: 'person / human being / humanity', domain: ['general', 'biblical', 'mussar'] }],
      forms: [{ vocalized: 'אָדָם', grammar: 'm. sg.' }],
      rich: { core: 'Human being, person, or humanity as a whole (distinct from אָדֹם “red”).', biblical: 'Genesis 1:26; Mesillat Yesharim Ch. 1: “שֶׁהָאָדָם לֹא נִבְרָא אֶלָּא לְהִתְעַנֵּג עַל ה׳”.', daily: ['בֶּן אָדָם — human being'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ish': {
      id: 'lex.he.ish', language: 'hebrew', headword: { vocalized: 'אִישׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ish.man', gloss: 'man / individual / person / each one', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'אִישׁ', grammar: 'm. sg.' },
        { vocalized: 'אֲנָשִׁים', grammar: 'm. pl. (men / people)' },
        { vocalized: 'אַנְשֵׁי', grammar: 'construct pl. (people/residents of)' }
      ],
      rich: { core: 'Man, person, or individual (irregular plural אֲנָשִׁים, construct אַנְשֵׁי).', biblical: 'Rambam TT 1:8 (“כָּל אִישׁ מִיִּשְׂרָאֵל חַיָּב”); TT 2:1 (“אַנְשֵׁי הָעִיר”).', daily: ['אִישׁ מִפִּי אִישׁ — person to person'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ishah': {
      id: 'lex.he.ishah', language: 'hebrew', headword: { vocalized: 'אִשָּׁה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ishah.woman', gloss: 'woman / wife', domain: ['general', 'biblical', 'halachah'] }],
      forms: [
        { vocalized: 'אִשָּׁה', grammar: 'f. sg.' },
        { vocalized: 'נָשִׁים', grammar: 'f. pl. (women / wives)' }
      ],
      rich: { core: 'Woman or wife (irregular plural נָשִׁים).', biblical: 'Rambam TT 1:1 (“נָשִׁים וַעֲבָדִים וּקְטַנִּים”); TT 1:5 (“יִלְמֹד תּוֹרָה וְאַחַר כָּךְ יִשָּׂא אִשָּׁה”).', daily: ['בַּעַל אִשָּׁה וּבָנִים — a man with a wife and children'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.eved': {
      id: 'lex.he.eved', language: 'hebrew', headword: { vocalized: 'עֶבֶד' }, partOfSpeech: 'noun', rootId: 'root.a-v-d',
      senses: [{ id: 'sense.eved.servant', gloss: 'servant / slave', domain: ['biblical', 'halachah'] }],
      forms: [
        { vocalized: 'עֶבֶד', grammar: 'm. sg.' },
        { vocalized: 'עֲבָדִים', grammar: 'm. pl. (servants / slaves)' }
      ],
      rich: { core: 'Servant or bondservant (from root ע–ב–ד, to serve/work).', biblical: 'Birkat HaMazon: “מִבֵּית עֲבָדִים” (“from the house of bondage”); TT 1:1 (“נָשִׁים וַעֲבָדִים וּקְטַנִּים”).', daily: ['עֶבֶד ה׳ — servant of God'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.avodah': {
      id: 'lex.he.avodah', language: 'hebrew', headword: { vocalized: 'עֲבוֹדָה' }, partOfSpeech: 'noun', rootId: 'root.a-v-d',
      senses: [
        { id: 'sense.avodah.service', gloss: 'service of God / worship', domain: ['mussar', 'liturgy', 'rabbinic'] },
        { id: 'sense.avodah.work', gloss: 'work / labor / occupation', domain: ['general'] }
      ],
      forms: [{ vocalized: 'עֲבוֹדָה', grammar: 'f. sg.' }],
      rich: { core: 'Divine worship/service (in Torah and mussar) or daily work/labor (Modern Hebrew).', biblical: 'Opens Mesillat Yesharim Ch. 1: “יְסוֹד הַחֲסִידוּת וְשֹׁרֶשׁ הָעֲבוֹדָה הַתְּמִימָה”.', daily: ['עֲבוֹדַת ה׳ — service of God'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chacham': {
      id: 'lex.he.chacham', language: 'hebrew', headword: { vocalized: 'חָכָם' }, partOfSpeech: 'noun', rootId: 'root.ch-k-m',
      senses: [
        { id: 'sense.chacham.sage', gloss: 'Torah sage / scholar', domain: ['rabbinic', 'halachah'] },
        { id: 'sense.chacham.wise', gloss: 'wise / intelligent (adj.)', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'חָכָם', grammar: 'm. sg.' },
        { vocalized: 'חֲכָמִים', grammar: 'm. pl. (Sages / wise people)' },
        { vocalized: 'חַכְמֵי', grammar: 'construct pl. (sages of)' },
        { vocalized: 'חֲכָמֵינוּ', grammar: 'our Sages' }
      ],
      rich: { core: 'A wise person or Torah Sage (plural חֲכָמִים = Chazal, our Sages).', biblical: 'Rambam TT 1:9 (“גְּדוֹלֵי חַכְמֵי יִשְׂרָאֵל”); Mesillat Yesharim Ch. 1 (“חֲכָמֵינוּ זִכְרוֹנָם לִבְרָכָה”).', daily: ['תַּלְמִיד חָכָם — Torah scholar'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chokhmah': {
      id: 'lex.he.chokhmah', language: 'hebrew', headword: { vocalized: 'חָכְמָה' }, partOfSpeech: 'noun', rootId: 'root.ch-k-m',
      senses: [{ id: 'sense.chokhmah.wisdom', gloss: 'wisdom / Torah insight / mastery', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'חָכְמָה', grammar: 'f. sg.' }],
      rich: { core: 'Wisdom, profound understanding, or mastery of Torah.', biblical: 'Rambam TT 1:12: “כְּשֶׁיִּגְדַּל בְּחָכְמָה” (“when he grows in wisdom”).', daily: ['חָכְמַת חַיִּים — life wisdom'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chaver': {
      id: 'lex.he.chaver', language: 'hebrew', headword: { vocalized: 'חָבֵר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chaver.friend', gloss: 'friend / fellow / colleague / study partner', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'חָבֵר', grammar: 'm. sg.' },
        { vocalized: 'חֲבֵרוֹ', grammar: 'his friend / fellow' },
        { vocalized: 'חֲבֵרִים', grammar: 'm. pl.' }
      ],
      rich: { core: 'Friend, companion, or fellow Jew/scholar.', biblical: 'Rambam TT 1:2: one who teaches “בֶּן חֲבֵרוֹ” (his fellow’s son).', daily: ['בֵּין אָדָם לַחֲבֵרוֹ — interpersonal laws'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.baal': {
      id: 'lex.he.baal', language: 'hebrew', headword: { vocalized: 'בַּעַל' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.baal.possessor', gloss: 'possessor of / one characterized by (בַּעַל...)', domain: ['rabbinic', 'general'] },
        { id: 'sense.baal.owner', gloss: 'owner / master / husband', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'בַּעַל', grammar: 'm. sg.' }, { vocalized: 'בַּעֲלֵי', grammar: 'construct pl.' }],
      rich: { core: 'Owner, master, or husband; in construct chains, means “a person who has X” (e.g., בַּעַל אֻמָּנוּת = craftsman, בַּעַל יִסּוּרִין = one afflicted with suffering).', biblical: 'Rambam TT 1:8 (“בַּעַל אִשָּׁה וּבָנִים”) & TT 1:12 (“בַּעַל אֻמָּנוּת”).', daily: ['בַּעַל בַּיִת — homeowner / host', 'בַּעַל תְּשׁוּבָה — returnee to Torah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.rav': {
      id: 'lex.he.rav', language: 'hebrew', headword: { vocalized: 'רַב' }, partOfSpeech: 'adj', rootId: null,
      senses: [
        { id: 'sense.rav.many', gloss: 'much / many / great / abundant', domain: ['general', 'biblical'] },
        { id: 'sense.rav.rabbi', gloss: 'rabbi / master / teacher (רַב / רַבֵּנוּ / רַבָּן)', domain: ['rabbinic', 'general'] }
      ],
      forms: [
        { vocalized: 'רַב', grammar: 'm. sg. (much / rabbi)' },
        { vocalized: 'רַבִּים', grammar: 'm. pl. (many / great / the public)' },
        { vocalized: 'רַבּוֹת', grammar: 'f. pl. (many)' },
        { vocalized: 'רַבֵּנוּ', grammar: 'our Teacher / Rabbeinu' },
        { vocalized: 'רַבָּן', grammar: 'Rabban (their master — in בֵּית רַבָּן)' }
      ],
      rich: { core: 'As an adjective: much, many, abundant; as a noun/title: master, teacher, Rabbi (רַבֵּנוּ = our Teacher; בֵּית רַבָּן = schoolhouse).', biblical: 'Birkat HaMazon: “וּבְרַחֲמִים רַבִּים”; TT 1:9: “מֹשֶׁה רַבֵּנוּ”.', daily: ['תּוֹדָה רַבָּה — thank you very much', 'רַבֵּנוּ — our Rabbi/Teacher'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.rov': {
      id: 'lex.he.rov', language: 'hebrew', headword: { vocalized: 'רֹב' }, spellings: ['רוב'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.rov.abundance', gloss: 'abundance / multitude / majority', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'רֹב', grammar: 'm. sg. (cholam)' }],
      rich: { core: 'Abundance, great amount, or majority (spelled with cholam — related to רַב).', biblical: 'Birkat HaMazon: “וּבְרֹב חֲסָדָיו” (“and in the abundance of His kindnesses”).', daily: ['רֹב הָאֲנָשִׁים — most people'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.etzem': {
      id: 'lex.he.etzem', language: 'hebrew', headword: { vocalized: 'עֶצֶם' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.etzem.self', gloss: 'self / himself (עַצְמוֹ)', domain: ['general', 'rabbinic'] },
        { id: 'sense.etzem.essence', gloss: 'essence / substance / bone', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'עֶצֶם', grammar: 'f. sg.' },
        { vocalized: 'עַצְמוֹ', grammar: 'himself / itself' },
        { vocalized: 'עַצְמָהּ', grammar: 'herself' }
      ],
      rich: { core: 'Bone or essence; with possessive suffixes (עַצְמוֹ, עַצְמִי), serves as the Hebrew reflexive pronoun “himself / myself.”', biblical: 'Rambam TT 1:3: “חַיָּב הוּא לְלַמֵּד אֶת עַצְמוֹ” (“he is obligated to teach himself”).', daily: ['בְּעַצְמוֹ — by himself'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mitzvah': {
      id: 'lex.he.mitzvah', language: 'hebrew', headword: { vocalized: 'מִצְוָה' }, partOfSpeech: 'noun', rootId: 'root.tz-v-h',
      senses: [{ id: 'sense.mitzvah.cmd', gloss: 'mitzvah / Divine commandment / religious duty', domain: ['halachah', 'general', 'biblical'] }],
      forms: [
        { vocalized: 'מִצְוָה', grammar: 'f. sg.' },
        { vocalized: 'מִצְוַת', grammar: 'construct (commandment of)' },
        { vocalized: 'מִצְווֹת', grammar: 'f. pl.' },
        { vocalized: 'מִצְו‍ֹת', grammar: 'f. pl. (single-vav)' }
      ],
      rich: { core: 'A Divine commandment (mitzvah), from root צ–ו–ה (to command). Distinct from participle מְצֻוֶּה (“one who is commanded”).', biblical: 'Mesillat Yesharim Ch. 1: the mitzvot are the means leading man to his ultimate purpose.', daily: ['קִיּוּם מִצְווֹת — fulfilling mitzvot'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.davar': {
      id: 'lex.he.davar', language: 'hebrew', headword: { vocalized: 'דָּבָר' }, partOfSpeech: 'noun', rootId: 'root.d-b-r',
      senses: [
        { id: 'sense.davar.matter', gloss: 'matter / thing / affair', domain: ['general', 'rabbinic'] },
        { id: 'sense.davar.word', gloss: 'word / statement / teaching', domain: ['biblical', 'general'] }
      ],
      forms: [
        { vocalized: 'דָּבָר', grammar: 'm. sg.' },
        { vocalized: 'דְּבַר', grammar: 'construct (word/matter of)' },
        { vocalized: 'דְּבָרִים', grammar: 'm. pl. (words / matters)' },
        { vocalized: 'דִּבְרֵי', grammar: 'construct pl. (words of)' }
      ],
      rich: { core: 'Word, statement, thing, or matter (from root ד–ב–ר, to speak).', biblical: 'Rambam TT 1:11: “יָבִין דָּבָר מִתּוֹךְ דָּבָר וִידַמֶּה דָּבָר לְדָבָר”; TT 2:6: “בַּמֶּה דְּבָרִים אֲמוּרִים”.', daily: ['דִּבְרֵי תּוֹרָה — words of Torah', 'כָּל דָּבָר — everything'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.maaseh': {
      id: 'lex.he.maaseh', language: 'hebrew', headword: { vocalized: 'מַעֲשֶׂה' }, partOfSpeech: 'noun', rootId: 'root.a-s-h',
      senses: [
        { id: 'sense.maaseh.deed', gloss: 'deed / action / practice', domain: ['general', 'halachah', 'rabbinic'] },
        { id: 'sense.maaseh.story', gloss: 'incident / story / case', domain: ['rabbinic', 'general'] }
      ],
      forms: [
        { vocalized: 'מַעֲשֶׂה', grammar: 'm. sg.' },
        { vocalized: 'מַעֲשֵׂה', grammar: 'construct (work/deed of)' },
        { vocalized: 'מַעֲשִׂים', grammar: 'm. pl. (deeds)' }
      ],
      rich: { core: 'Deed, action, practical observance, or story (from root ע–שׂ–ה).', biblical: 'Rambam TT 1:3: “הַתַּלְמוּד קוֹדֵם לַמַּעֲשֶׂה, מִפְּנֵי שֶׁהַתַּלְמוּד מֵבִיא לִידֵי מַעֲשֶׂה”.', daily: ['לְמַעֲשֶׂה — in practice', 'מַעֲשִׂים טוֹבִים — good deeds'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.asiyah': {
      id: 'lex.he.asiyah', language: 'hebrew', headword: { vocalized: 'עֲשִׂיָּה' }, partOfSpeech: 'noun', rootId: 'root.a-s-h',
      senses: [{ id: 'sense.asiyah.doing', gloss: 'doing / performance / carrying out', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'עֲשִׂיָּה', grammar: 'f. sg.' }, { vocalized: 'עֲשִׂיַּת', grammar: 'construct (performance of)' }],
      rich: { core: 'The act of doing or performing (gerund of ע–שׂ–ה).', biblical: 'Mesillat Yesharim Ch. 1: “מְקוֹם עֲשִׂיַּת הַמִּצְווֹת הוּא הָעוֹלָם הַזֶּה”.', daily: ['עֲשִׂיַּת חֶסֶד — performing kindness'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bayit': {
      id: 'lex.he.bayit', language: 'hebrew', headword: { vocalized: 'בַּיִת' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.bayit.house', gloss: 'house / home / household', domain: ['general', 'biblical'] },
        { id: 'sense.bayit.temple', gloss: 'the Holy Temple (הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ)', domain: ['liturgy', 'halachah'] }
      ],
      forms: [
        { vocalized: 'בַּיִת', grammar: 'm. sg.' },
        { vocalized: 'בֵּית', grammar: 'construct (house of)' },
        { vocalized: 'בָּתִּים', grammar: 'm. pl. (houses)' }
      ],
      rich: { core: 'House, home, or institution (construct בֵּית in בֵּית הַמִּקְדָּשׁ, בֵּית הַמִּדְרָשׁ, בֵּית רַבָּן).', biblical: 'Birkat HaMazon 3rd blessing: “וְעַל הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ”.', daily: ['בֵּית הַמִּדְרָשׁ — study hall', 'בֵּית הַמִּקְדָּשׁ — the Temple'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mikdash': {
      id: 'lex.he.mikdash', language: 'hebrew', headword: { vocalized: 'מִקְדָּשׁ' }, partOfSpeech: 'noun', rootId: 'root.k-d-sh',
      senses: [{ id: 'sense.mikdash.temple', gloss: 'Sanctuary / Holy Temple (בֵּית הַמִּקְדָּשׁ)', domain: ['biblical', 'halachah', 'liturgy'] }],
      forms: [{ vocalized: 'מִקְדָּשׁ', grammar: 'm. sg. (NOT “one who sanctifies”!)' }, { vocalized: 'מִקְדָּשׁוֹ', grammar: 'His Sanctuary' }],
      rich: { core: 'Sanctuary or Holy Temple (noun with chiriq under מִ, from ק–ד–שׁ; completely distinct from Pi’el participle מְקַדֵּשׁ “one who sanctifies”).', biblical: 'Exodus 25:8 (“וְעָשׂוּ לִי מִקְדָּשׁ”); Rambam TT 2:2 (“לְבִנְיַן בֵּית הַמִּקְדָּשׁ”).', daily: ['בֵּית הַמִּקְדָּשׁ — the Holy Temple'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kodesh': {
      id: 'lex.he.kodesh', language: 'hebrew', headword: { vocalized: 'קֹדֶשׁ' }, spellings: ['קודש'], partOfSpeech: 'noun', rootId: 'root.k-d-sh',
      senses: [{ id: 'sense.kodesh.holiness', gloss: 'holiness / sanctity / sacredness', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'קֹדֶשׁ', grammar: 'm. sg.' }, { vocalized: 'קָדְשׁוֹ', grammar: 'His holiness' }],
      rich: { core: 'Holiness, sanctity, or sacred domain (from ק–ד–שׁ).', biblical: 'Birkat HaMazon 3rd blessing: “יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ” (“Jerusalem the Holy City”).', daily: ['עִיר הַקֹּדֶשׁ — the Holy City', 'לְשׁוֹן הַקֹּדֶשׁ — the Sacred Tongue'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.peh': {
      id: 'lex.he.peh', language: 'hebrew', headword: { vocalized: 'פֶּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.peh.mouth', gloss: 'mouth / speech / oral transmission', domain: ['general', 'biblical', 'rabbinic'] },
        { id: 'sense.peh.measure', gloss: 'measure / proportion / authority (in עַל פִּי)', domain: ['rabbinic'] }
      ],
      forms: [
        { vocalized: 'פֶּה', grammar: 'm. sg. (mouth)' },
        { vocalized: 'פִּי', grammar: 'construct (mouth of / according to)' },
        { vocalized: 'פִּיו', grammar: 'his mouth' },
        { vocalized: 'פִּיהֶם', grammar: 'their mouth' }
      ],
      rich: { core: 'Mouth or spoken word (construct פִּי — used in תּוֹרָה שֶׁבְּעַל פֶּה “Oral Torah”, עַל פִּי “according to”, מִפִּי “from the mouth of”).', biblical: 'Rambam TT 2:1: “בְּהֶבֶל פִּיהֶם שֶׁל תִּינוֹקוֹת”.', daily: ['תּוֹרָה שֶׁבְּעַל פֶּה — Oral Torah', 'מִפִּי הַשְּׁמוּעָה — by oral tradition'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lev': {
      id: 'lex.he.lev', language: 'hebrew', headword: { vocalized: 'לֵב' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.lev.heart', gloss: 'heart / mind / inner seat of thought & feeling', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'לֵב', grammar: 'm. sg.' },
        { vocalized: 'לֵבָב', grammar: 'm. sg. (poetic/Biblical)' },
        { vocalized: 'לְבָבְךָ', grammar: 'your heart' },
        { vocalized: 'לִבּוֹ', grammar: 'his heart' }
      ],
      rich: { core: 'Heart — in classical Hebrew, the seat of both intellect/focus and emotion.', biblical: 'Deut. 4:9 (“וּפֶן יָסוּרוּ מִלְּבָבְךָ”); Rambam TT 1:5 (“וְיִלְמֹד בְּלֵב פָּנוּי”).', daily: ['בְּלֵב שָׁלֵם — wholeheartedly'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yom': {
      id: 'lex.he.yom', language: 'hebrew', headword: { vocalized: 'יוֹם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yom.day', gloss: 'day / daytime / lifetime (pl. יָמִים)', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'יוֹם', grammar: 'm. sg. (day)' },
        { vocalized: 'הַיּוֹם', grammar: 'today / the day' },
        { vocalized: 'יוֹמָם', grammar: 'adv. (by day)' },
        { vocalized: 'יָמִים', grammar: 'm. pl. (days — kamatz, distinct from יַמִּים “seas”!)' },
        { vocalized: 'יְמֵי', grammar: 'construct pl. (days of)' },
        { vocalized: 'יָמָיו', grammar: 'his days' },
        { vocalized: 'יָמֵינוּ', grammar: 'our days' },
        { vocalized: 'בְיָמֵינוּ', grammar: 'in our days' }
      ],
      rich: { core: 'Day or daytime; plural יָמִים (with kamatz — distinct from יַמִּים “seas”) also means “days / lifetime” and with טוֹבִים means “Festivals (Yom Tov).”', biblical: 'Joshua 1:8 (“וְהָגִיתָ בּוֹ יוֹמָם וָלַיְלָה”); Birkat HaMazon (“בִּמְהֵרָה בְיָמֵינוּ”); TT 2:2 (“יָמִים טוֹבִים”).', daily: ['כָּל יְמֵי חַיָּיו — all the days of his life', 'יָמִים טוֹבִים — Jewish festivals'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.laylah': {
      id: 'lex.he.laylah', language: 'hebrew', headword: { vocalized: 'לַיְלָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.laylah.night', gloss: 'night / nighttime', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לַיְלָה', grammar: 'm. sg.' }, { vocalized: 'לֵילוֹת', grammar: 'pl. (nights)' }],
      rich: { core: 'Night or nighttime (masculine despite the ־ָה ending).', biblical: 'Rambam TT 1:8: “בַּיּוֹם וּבַלַּיְלָה”; TT 2:2: “וּמִקְצָת הַלַּיְלָה”.', daily: ['יוֹמָם וָלַיְלָה — day and night'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.erev': {
      id: 'lex.he.erev', language: 'hebrew', headword: { vocalized: 'עֶרֶב' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.erev.eve', gloss: 'eve of (day before Shabbat/festival)', domain: ['halachah', 'general'] },
        { id: 'sense.erev.evening', gloss: 'evening / dusk', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'עֶרֶב', grammar: 'm. sg.' },
        { vocalized: 'עַרְבֵי', grammar: 'construct pl. (eves of — NOT “western”!)' },
        { vocalized: 'עֲרָבִים', grammar: 'm. pl.' }
      ],
      rich: { core: 'Evening, or the eve/afternoon preceding Shabbat or a festival (construct plural עַרְבֵי, distinct from מַעֲרָבִי “western”).', biblical: 'Rambam Talmud Torah 2:2: “חוּץ מֵעַרְבֵי שַׁבָּתוֹת וְיָמִים טוֹבִים” (“except on the eves of Shabbatot and festivals”).', daily: ['עֶרֶב שַׁבָּת — Friday / Eve of Shabbat'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.zman': {
      id: 'lex.he.zman', language: 'hebrew', headword: { vocalized: 'זְמַן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.zman.time', gloss: 'time / set period / season', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'זְמַן', grammar: 'm. sg.' }, { vocalized: 'זְמַנִּים', grammar: 'm. pl.' }],
      rich: { core: 'Time, fixed period, or season.', biblical: 'Rambam TT 1:8: “לִקְבֹּעַ לוֹ זְמַן לְתַלְמוּד תּוֹרָה”; TT 1:10: “כָּל זְמַן שֶׁלֹּא יַעֲסֹק”.', daily: ['כָּל זְמַן שֶׁ... — as long as...'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shaah': {
      id: 'lex.he.shaah', language: 'hebrew', headword: { vocalized: 'שָׁעָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shaah.hour', gloss: 'hour / moment / time', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'שָׁעָה', grammar: 'f. sg.' }, { vocalized: 'שָׁעוֹת', grammar: 'f. pl. (hours)' }],
      rich: { core: 'Hour or particular moment in time.', biblical: 'Rambam TT 1:12: “עוֹשֶׂה בִּמְלַאכְתּוֹ שָׁלֹשׁ שָׁעוֹת בַּיּוֹם וְעוֹסֵק בַּתּוֹרָה תֵּשַׁע”.', daily: ['שָׁלֹשׁ שָׁעוֹת — three hours'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.et.time': {
      id: 'lex.he.et.time', language: 'hebrew', headword: { vocalized: 'עֵת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.et.time', gloss: 'time / occasion / appointed time', domain: ['biblical', 'rabbinic', 'general'] }],
      forms: [
        { vocalized: 'עֵת', grammar: 'f. sg.' },
        { vocalized: 'עִתִּים', grammar: 'pl. (times / fixed intervals)' }
      ],
      rich: { core: 'Time, occasion, or appointed season (plural עִתִּים = regular intervals).', biblical: 'Rambam TT 1:12: “יִקְרָא בְּעִתִּים מְזֻמָּנִים” / “יִקְרָא בְּעִתִּים” (at set times).', daily: ['בְּכָל עֵת — at all times'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.machar': {
      id: 'lex.he.machar', language: 'hebrew', headword: { vocalized: 'מָחָר' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.machar.tomorrow', gloss: 'tomorrow / the future (World to Come)', domain: ['general', 'biblical', 'mussar'] }],
      forms: [{ vocalized: 'מָחָר', grammar: 'adverb' }],
      rich: { core: 'Tomorrow; in Rabbinic metaphor (“הַיּוֹם לַעֲשׂוֹתָם וּמָחָר לְקַבֵּל שְׂכָרָם”), the World to Come.', biblical: 'Eruvin 22a, cited in Mesillat Yesharim Ch. 1.', daily: ['הַיּוֹם וּמָחָר — today and tomorrow'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dor': {
      id: 'lex.he.dor', language: 'hebrew', headword: { vocalized: 'דּוֹר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.dor.generation', gloss: 'generation / era', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'דּוֹר', grammar: 'm. sg.' }, { vocalized: 'דּוֹרוֹת', grammar: 'pl. (generations)' }],
      rich: { core: 'A generation or age.', biblical: 'Rambam TT 1:7: “כְּשֶׁתְּלַמְּדוּ לַדּוֹרוֹת לַמְּדוּ בְּחִנָּם”.', daily: ['מִדּוֹר לְדוֹר — from generation to generation'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ketav': {
      id: 'lex.he.ketav', language: 'hebrew', headword: { vocalized: 'כְּתָב' }, partOfSpeech: 'noun', rootId: 'root.k-t-v',
      senses: [{ id: 'sense.ketav.writing', gloss: 'writing / script / Written Law (שֶׁבִּכְתָב)', domain: ['general', 'halachah'] }],
      forms: [
        { vocalized: 'כְּתָב', grammar: 'm. sg.' },
        { vocalized: 'שֶׁבִּכְתָב', grammar: 'that is in writing (Written Torah)' }
      ],
      rich: { core: 'Writing or written script (from כ–ת–ב); in תּוֹרָה שֶׁבִּכְתָב, refers to the Written Torah (Tanach).', biblical: 'Rambam TT 1:2, 1:7, 1:11–12.', daily: ['תּוֹרָה שֶׁבִּכְתָב — Written Torah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shemuah': {
      id: 'lex.he.shemuah', language: 'hebrew', headword: { vocalized: 'שְׁמוּעָה' }, partOfSpeech: 'noun', rootId: 'root.sh-m-a',
      senses: [
        { id: 'sense.shemuah.tradition', gloss: 'received oral tradition (מִפִּי הַשְּׁמוּעָה)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.shemuah.report', gloss: 'report / news / rumor', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'שְׁמוּעָה', grammar: 'f. sg.' }],
      rich: { core: 'Something heard/received (from שׁ–מ–ע); in Rambam, מִפִּי הַשְּׁמוּעָה denotes an authoritative Oral Tradition from Sinai.', biblical: 'Rambam TT 1:2: “לָמְדוּ מִפִּי הַשְּׁמוּעָה”.', daily: ['שְׁמוּעָה טוֹבָה — good news'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mikra': {
      id: 'lex.he.mikra', language: 'hebrew', headword: { vocalized: 'מִקְרָא' }, partOfSpeech: 'noun', rootId: 'root.k-r-a',
      senses: [{ id: 'sense.mikra.scripture', gloss: 'Scripture / Written Bible (Tanach)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מִקְרָא', grammar: 'm. sg.' }],
      rich: { core: 'Scripture — the Written Torah/Tanach that is read aloud (from ק–ר–א, to read/call).', biblical: 'Rambam TT 2:5: reading “בְּמִקְרָא בְּדִקְדּוּק” (Scripture with exactness).', daily: ['שְׁנַיִם מִקְרָא וְאֶחָד תַּרְגּוּם — twice Scripture, once Targum'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.pasuk': {
      id: 'lex.he.pasuk', language: 'hebrew', headword: { vocalized: 'פָּסוּק' }, partOfSpeech: 'noun', rootId: 'root.p-s-k',
      senses: [{ id: 'sense.pasuk.verse', gloss: 'biblical verse (pasuk)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'פָּסוּק', grammar: 'm. sg.' }, { vocalized: 'פְּסוּקִים', grammar: 'm. pl. (verses)' }],
      rich: { core: 'A verse of Scripture (literally a “division / clause,” from פ–ס–ק).', biblical: 'Rambam TT 1:6: teaching a child “פְּסוּקִים מְעַט מְעַט”.', daily: ['פָּסוּק מִן הַתּוֹרָה — a verse from the Torah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.limmud': {
      id: 'lex.he.limmud', language: 'hebrew', headword: { vocalized: 'לִמּוּד' }, partOfSpeech: 'noun', rootId: 'root.l-m-d',
      senses: [{ id: 'sense.limmud.study', gloss: 'study / learning / instruction', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לִמּוּד', grammar: 'm. sg.' },
        { vocalized: 'לִמּוּדוֹ', grammar: 'his study' },
        { vocalized: 'לִמּוּדָם', grammar: 'their study' },
        { vocalized: 'לִמּוּדָן', grammar: 'their study (Rabbinic)' }
      ],
      rich: { core: 'The process of learning or studying (verbal noun of Pi’el לִמֵּד, root ל–מ–ד).', biblical: 'Rambam TT 1:10 (“בַּלִּמּוּד”), TT 2:3 (“בְּלִמּוּדָן”), TT 2:5 (“בְּלִמּוּדָם”).', daily: ['שְׂכַר לִמּוּד — tuition'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lemidah': {
      id: 'lex.he.lemidah', language: 'hebrew', headword: { vocalized: 'לְמִידָה' }, partOfSpeech: 'noun', rootId: 'root.l-m-d',
      senses: [{ id: 'sense.lemidah.study', gloss: 'learning / studying (verbal noun)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְמִידָה', grammar: 'f. sg.' }, { vocalized: 'לְמִידָתוֹ', grammar: 'his studying' }],
      rich: { core: 'The act of learning (verbal noun of Pa’al לָמַד, root ל–מ–ד).', biblical: 'Rambam TT 1:11: “חַיָּב לְשַׁלֵּשׁ אֶת זְמַן לְמִידָתוֹ”.', daily: ['זְמַן לְמִידָה — study time'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chok': {
      id: 'lex.he.chok', language: 'hebrew', headword: { vocalized: 'חֹק' }, spellings: ['חוק'], partOfSpeech: 'noun', rootId: 'root.ch-k-k',
      senses: [{ id: 'sense.chok.statute', gloss: 'statute / decree / Divine law', domain: ['biblical', 'halachah', 'liturgy'] }],
      forms: [
        { vocalized: 'חֹק', grammar: 'm. sg.' },
        { vocalized: 'חֻקִּים', grammar: 'm. pl. (statutes)' },
        { vocalized: 'חֻקֵּי', grammar: 'construct pl. (statutes of)' }
      ],
      rich: { core: 'An engraved statute or Divine decree (from ח–ק–ק, to engrave).', biblical: 'Deut. 4:5 (“חֻקִּים וּמִשְׁפָּטִים”); Birkat HaMazon 2nd blessing (“חֻקֵּי רְצוֹנְךָ”).', daily: ['חֻקֵּי הַתּוֹרָה — the statutes of the Torah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mishpat': {
      id: 'lex.he.mishpat', language: 'hebrew', headword: { vocalized: 'מִשְׁפָּט' }, partOfSpeech: 'noun', rootId: 'root.sh-p-t',
      senses: [
        { id: 'sense.mishpat.law', gloss: 'law / civil ordinance / judgment', domain: ['biblical', 'halachah', 'general'] },
        { id: 'sense.mishpat.sentence', gloss: 'sentence (grammar)', domain: ['general'] }
      ],
      forms: [{ vocalized: 'מִשְׁפָּט', grammar: 'm. sg.' }, { vocalized: 'מִשְׁפָּטִים', grammar: 'm. pl. (laws / judgments)' }],
      rich: { core: 'Justice, judgment, or rational civil law (paired with חֻקִּים in Torah, from שׁ–פ–ט).', biblical: 'Deut. 4:5 (cited in TT 1:7): “רְאֵה לִמַּדְתִּי אֶתְכֶם חֻקִּים וּמִשְׁפָּטִים”.', daily: ['בֵּית מִשְׁפָּט — courthouse'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yetzer': {
      id: 'lex.he.yetzer', language: 'hebrew', headword: { vocalized: 'יֵצֶר' }, partOfSpeech: 'noun', rootId: 'root.y-tz-r',
      senses: [{ id: 'sense.yetzer.inclination', gloss: 'inclination / inner drive / urge', domain: ['rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'יֵצֶר', grammar: 'm. sg.' }, { vocalized: 'יִצְרוֹ', grammar: 'his inclination / urge' }],
      rich: { core: 'Inner inclination, impulse, or formation of the heart (from י–צ–ר, to form).', biblical: 'Rambam TT 1:5: “שֶׁאִם יִצְרוֹ מִתְגַּבֵּר עָלָיו יִשָּׂא אִשָּׁה תְּחִלָּה”.', daily: ['יֵצֶר הַטּוֹב / יֵצֶר הָרָע — good / evil inclination'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.techilah': {
      id: 'lex.he.techilah', language: 'hebrew', headword: { vocalized: 'תְּחִלָּה' }, partOfSpeech: 'noun', rootId: 'root.t-ch-l',
      senses: [{ id: 'sense.techilah.first', gloss: 'beginning / at first / initially', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'תְּחִלָּה', grammar: 'f. sg. (first / start)' }, { vocalized: 'בַּתְּחִלָּה', grammar: 'at first / initially' }],
      rich: { core: 'Beginning, start, or adverbially “first / at first.”', biblical: 'Rambam TT 1:5 (“יִשָּׂא אִשָּׁה תְּחִלָּה”) & TT 2:2 (“בַּתְּחִלָּה”).', daily: ['לְכַתְּחִלָּה — ideally / from the outset'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sof': {
      id: 'lex.he.sof', language: 'hebrew', headword: { vocalized: 'סוֹף' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sof.end', gloss: 'end / conclusion / limit', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'סוֹף', grammar: 'm. sg.' }],
      rich: { core: 'End, conclusion, or extremity.', biblical: 'Rambam TT 2:2: “בְּסוֹף הַיָּמִים” (at the end of the day).', daily: ['בְּסוֹף — at the end / finally'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.guf': {
      id: 'lex.he.guf', language: 'hebrew', headword: { vocalized: 'גוּף' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.guf.body', gloss: 'body / physical constitution', domain: ['general', 'rabbinic'] },
        { id: 'sense.guf.essence', gloss: 'essence / main substance (גּוּף הַדָּבָר)', domain: ['rabbinic'] }
      ],
      forms: [{ vocalized: 'גוּף', grammar: 'm. sg.' }, { vocalized: 'גּוּפוֹ', grammar: 'his body' }],
      rich: { core: 'Physical body, or the core substance of a legal matter.', biblical: 'Rambam TT 1:8 (“שָׁלֵם בְּגוּפוֹ”) & TT 2:2 (“בִּנְיַן גּוּפוֹ”).', daily: ['בְּרִיאוּת הַגּוּף — physical health'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.koach': {
      id: 'lex.he.koach', language: 'hebrew', headword: { vocalized: 'כֹּחַ' }, spellings: ['כוח'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.koach.strength', gloss: 'strength / power / vigor / capacity', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'כֹּחַ', grammar: 'm. sg.' }, { vocalized: 'כֹּחוֹ', grammar: 'his strength' }],
      rich: { core: 'Physical strength, energy, power, or legal force.', biblical: 'Rambam TT 1:8 (“זָקֵן גָּדוֹל שֶׁתָּשַׁשׁ כֹּחוֹ”) & TT 2:2 (“כֹּחַ הַבֵּן”).', daily: ['יִישַׁר כֹּחַ — well done! (may your strength be firm)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yisurin': {
      id: 'lex.he.yisurin', language: 'hebrew', headword: { vocalized: 'יִסּוּרִין' }, partOfSpeech: 'noun', rootId: 'root.y-s-r',
      senses: [{ id: 'sense.yisurin.suffering', gloss: 'suffering / physical afflictions / pain', domain: ['rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'יִסּוּרִין', grammar: 'm. pl. (Rabbinic)' }, { vocalized: 'יִסּוּרִים', grammar: 'm. pl.' }],
      rich: { core: 'Physical pain, hardship, or spiritual chastisements (from י–ס–ר, to discipline).', biblical: 'Rambam TT 1:8: even a “בַּעַל יִסּוּרִין” (one afflicted with suffering) must set time for Torah.', daily: ['יִסּוּרִין שֶׁל אַהֲבָה — afflictions of love'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzedakah': {
      id: 'lex.he.tzedakah', language: 'hebrew', headword: { vocalized: 'צְדָקָה' }, partOfSpeech: 'noun', rootId: 'root.tz-d-k',
      senses: [
        { id: 'sense.tzedakah.charity', gloss: 'charity / financial support for the poor', domain: ['halachah', 'general'] },
        { id: 'sense.tzedakah.righteousness', gloss: 'righteousness / justice', domain: ['biblical'] }
      ],
      forms: [{ vocalized: 'צְדָקָה', grammar: 'f. sg.' }],
      rich: { core: 'Charity (literally “righteousness / justice,” from צ–ד–ק — in Jewish law, giving to the poor is an act of justice, not mere philanthropy).', biblical: 'Rambam TT 1:8: even one “הַמִּתְפַּרְנֵס מִן הַצְּדָקָה” (supported by charity) must study Torah.', daily: ['קֻפַּת צְדָקָה — charity box'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzedek': {
      id: 'lex.he.tzedek', language: 'hebrew', headword: { vocalized: 'צֶדֶק' }, partOfSpeech: 'noun', rootId: 'root.tz-d-k',
      senses: [{ id: 'sense.tzedek.righteousness', gloss: 'righteousness / justice / vindication', domain: ['biblical', 'general'] }],
      forms: [
        { vocalized: 'צֶדֶק', grammar: 'm. sg.' },
        { vocalized: 'צִדְקוֹ', grammar: 'His/his righteousness (NOT “they were righteous”!)' }
      ],
      rich: { core: 'Righteousness, fairness, and justice (from צ–ד–ק). Note צִדְקוֹ = “His righteousness” (noun + suffix), distinct from past verb צָדְקוּ (“they were righteous”).', biblical: 'Isaiah 42:21 (cited in TT 2:7): “ה׳ חָפֵץ לְמַעַן צִדְקוֹ יַגְדִּיל תּוֹרָה וְיַאְדִּיר”.', daily: ['צֶדֶק צֶדֶק תִּרְדֹּף — justice, justice you shall pursue'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.petach.door': {
      id: 'lex.he.petach.door', language: 'hebrew', headword: { vocalized: 'פֶּתַח' }, partOfSpeech: 'noun', rootId: 'root.p-t-ch',
      senses: [{ id: 'sense.petach.doorway', gloss: 'doorway / entrance / opening', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'פֶּתַח', grammar: 'm. sg. (segol)' },
        { vocalized: 'פְּתָחִים', grammar: 'm. pl. (doorways)' }
      ],
      rich: { core: 'Doorway, gate, or opening (noun from פ–ת–ח, distinct from past verb פָּתַח “he opened”).', biblical: 'Rambam TT 1:8: “מְחַזֵּר עַל הַפְּתָחִים” (going door to door collecting charity).', daily: ['פֶּתַח הַבַּיִת — entrance of the house'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.etz': {
      id: 'lex.he.etz', language: 'hebrew', headword: { vocalized: 'עֵץ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.etz.wood', gloss: 'tree / wood / timber', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עֵץ', grammar: 'm. sg.' }, { vocalized: 'עֵצִים', grammar: 'm. pl. (wood / trees)' }],
      rich: { core: 'Tree or cut wood/firewood.', biblical: 'Rambam TT 1:9: some of Israel’s greatest sages were “חוֹטְבֵי עֵצִים” (woodchoppers).', daily: ['עֵץ חַיִּים — Tree of Life'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mayim': {
      id: 'lex.he.mayim', language: 'hebrew', headword: { vocalized: 'מַיִם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mayim.water', gloss: 'water', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מַיִם', grammar: 'm. pl. (water)' }],
      rich: { core: 'Water (grammatically plural in Hebrew).', biblical: 'Rambam TT 1:9: “שׁוֹאֲבֵי מַיִם” (water-drawers).', daily: ['מַיִם חַיִּים — spring water / living waters'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kelal': {
      id: 'lex.he.kelal', language: 'hebrew', headword: { vocalized: 'כְּלָל' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.kelal.group', gloss: 'general rule / category / group (בִּכְלַל / מִכְּלַל)', domain: ['rabbinic', 'halachah'] },
        { id: 'sense.kelal.atall', gloss: 'at all (with negation: לֹא... כְּלָל)', domain: ['general', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'כְּלָל', grammar: 'm. sg.' },
        { vocalized: 'כְּלַל', grammar: 'construct (category/group of)' }
      ],
      rich: { core: 'A general principle, category, or community; with negation means “at all” (לֹא... כְּלָל).', biblical: 'Rambam TT 1:9 (“מִכְּלַל מַעְתִּיקֵי הַשְּׁמוּעָה”), TT 2:2 (“אֵין מְבַטְּלִין כְּלָל”), TT 2:3 (“בִּכְלַל אָרוּר”).', daily: ['בִּכְלָל — in general / at all', 'כְּלַל יִשְׂרָאֵל — the Jewish community'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mavet': {
      id: 'lex.he.mavet', language: 'hebrew', headword: { vocalized: 'מָוֶת' }, partOfSpeech: 'noun', rootId: 'root.m-w-t',
      senses: [{ id: 'sense.mavet.death', gloss: 'death', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מָוֶת', grammar: 'm. sg.' }, { vocalized: 'מוֹת', grammar: 'construct (death of)' }, { vocalized: 'מוֹתוֹ', grammar: 'his death' }],
      rich: { core: 'Death (from root מ–ו–ת).', biblical: 'Rambam TT 1:10: “עַד יוֹם מוֹתוֹ” (“until the day of his death”).', daily: ['יוֹם מוֹתוֹ — the day of his death'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chayim': {
      id: 'lex.he.chayim', language: 'hebrew', headword: { vocalized: 'חַיִּים' }, partOfSpeech: 'noun', rootId: 'root.ch-y-h',
      senses: [{ id: 'sense.chayim.life', gloss: 'life / lifetime / living', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'חַיִּים', grammar: 'm. pl. (life)' },
        { vocalized: 'חַיֶּיךָ', grammar: 'your life' },
        { vocalized: 'חַיָּיו', grammar: 'his life' }
      ],
      rich: { core: 'Life (always grammatically plural in Hebrew, from ח–י–ה).', biblical: 'Deut. 4:9 (“כֹּל יְמֵי חַיֶּיךָ”); Birkat HaMazon (“חַיִּים חֵן וָחֶסֶד”); Mesillat Yesharim Ch. 1 (“יְמֵי חַיָּיו”).', daily: ['לְחַיִּים! — To life!'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.michyah': {
      id: 'lex.he.michyah', language: 'hebrew', headword: { vocalized: 'מִחְיָה' }, partOfSpeech: 'noun', rootId: 'root.ch-y-h',
      senses: [{ id: 'sense.michyah.sustenance', gloss: 'sustenance / livelihood / means of living', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מִחְיָה', grammar: 'f. sg.' }],
      rich: { core: 'Sustenance and basic provision for life (from ח–י–ה).', biblical: 'Genesis 45:5; Birkat HaMazon 1st blessing: “וְהִתְקִין מִחְיָה וּמָזוֹן לְכָל בְּרִיּוֹתָיו”.', daily: ['מִחְיָה — livelihood / subsistence'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.acharit': {
      id: 'lex.he.acharit', language: 'hebrew', headword: { vocalized: 'אַחֲרִית' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.acharit.outcome', gloss: 'end / outcome / consequence / future', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'אַחֲרִית', grammar: 'f. sg.' }],
      rich: { core: 'End, eventual outcome, or final result (opposite of רֵאשִׁית “beginning”).', biblical: 'Rambam TT 1:11: “יָבִין וְיַשְׂכִּיל אַחֲרִית דָּבָר מֵרֵאשִׁיתוֹ” (discerning the end of a matter from its beginning).', daily: ['אַחֲרִית הַיָּמִים — the end of days'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.reshit': {
      id: 'lex.he.reshit', language: 'hebrew', headword: { vocalized: 'רֵאשִׁית' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.reshit.beginning', gloss: 'beginning / starting point / firstfruits', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'רֵאשִׁית', grammar: 'f. sg.' }, { vocalized: 'רֵאשִׁיתוֹ', grammar: 'its beginning' }],
      rich: { core: 'Beginning, outset, or premier portion (derived from רֹאשׁ “head”).', biblical: 'Genesis 1:1 (“בְּרֵאשִׁית”); Rambam TT 1:11 (“אַחֲרִית דָּבָר מֵרֵאשִׁיתוֹ”).', daily: ['רֵאשִׁית חָכְמָה — the beginning of wisdom'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.inyan': {
      id: 'lex.he.inyan', language: 'hebrew', headword: { vocalized: 'עִנְיָן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.inyan.matter', gloss: 'matter / subject / topic / concept', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'עִנְיָן', grammar: 'm. sg.' }, { vocalized: 'עִנְיָנִים', grammar: 'm. pl.' }],
      rich: { core: 'Subject matter, topic, concern, or concept.', biblical: 'Rambam TT 1:11: “וְעִנְיָן זֶה הוּא הַנִּקְרָא גְּמָרָא” (“and this subject is what is called Gemara”).', daily: ['מְעַנְיֵן — interesting'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.umanut': {
      id: 'lex.he.umanut', language: 'hebrew', headword: { vocalized: 'אֻמָּנוּת' }, spellings: ['אומנות'], partOfSpeech: 'noun', rootId: 'root.a-m-n.2',
      senses: [{ id: 'sense.umanut.craft', gloss: 'craft / trade / skilled occupation', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'אֻמָּנוּת', grammar: 'f. sg.' }],
      rich: { core: 'Skilled craft, trade, or profession (from א–מ–ן II, craftsmanship).', biblical: 'Rambam TT 1:12: “הָיָה בַּעַל אֻמָּנוּת” (“if he was a tradesman / artisan”).', daily: ['אֻמָּן — craftsman / artist'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.melakhah': {
      id: 'lex.he.melakhah', language: 'hebrew', headword: { vocalized: 'מְלָאכָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.melakhah.work', gloss: 'work / occupation / labor / task', domain: ['general', 'biblical', 'halachah'] }],
      forms: [
        { vocalized: 'מְלָאכָה', grammar: 'f. sg.' },
        { vocalized: 'מְלֶאכֶת', grammar: 'construct (work/task of)' },
        { vocalized: 'מְלַאכְתּוֹ', grammar: 'his work / trade' }
      ],
      rich: { core: 'Work, trade, creative labor, or assigned task (e.g., the 39 melachot of Shabbat).', biblical: 'Rambam TT 1:12 (“בִּמְלַאכְתּוֹ”) & TT 2:3 (“מְלֶאכֶת ה׳”, the work of Hashem).', daily: ['מְלָאכָה — work / craftsmanship'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.makah': {
      id: 'lex.he.makah', language: 'hebrew', headword: { vocalized: 'מַכָּה' }, partOfSpeech: 'noun', rootId: 'root.n-k-h',
      senses: [{ id: 'sense.makah.blow', gloss: 'blow / strike / wound / plague', domain: ['biblical', 'halachah', 'general'] }],
      forms: [{ vocalized: 'מַכָּה', grammar: 'f. sg.' }, { vocalized: 'מַכַּת', grammar: 'construct (blow of)' }],
      rich: { core: 'A physical strike, blow, injury, or plague (from נ–כ–ה, to strike).', biblical: 'Rambam TT 2:2: a teacher must NOT strike a child “מַכַּת אוֹיֵב, מַכַּת אַכְזָרִי” (“the blow of a cruel enemy”).', daily: ['עֶשֶׂר הַמַּכּוֹת — the Ten Plagues'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.eimah': {
      id: 'lex.he.eimah', language: 'hebrew', headword: { vocalized: 'אֵימָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.eimah.awe', gloss: 'awe / dread / healthy respect', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'אֵימָה', grammar: 'f. sg.' }],
      rich: { core: 'Awe, fear, or respectful discipline.', biblical: 'Rambam TT 2:2: “כְּדֵי לְהַטִּיל עֲלֵיהֶן אֵימָה” (to maintain classroom awe/discipline).', daily: ['אֵימָה וָפַחַד — awe and dread'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.oyev': {
      id: 'lex.he.oyev', language: 'hebrew', headword: { vocalized: 'אוֹיֵב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.oyev.enemy', gloss: 'enemy / foe', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אוֹיֵב', grammar: 'm. sg.' }, { vocalized: 'אוֹיְבִים', grammar: 'm. pl.' }],
      rich: { core: 'Enemy or adversary.', biblical: 'Jeremiah 30:14, echoed in Rambam TT 2:2 (“מַכַּת אוֹיֵב”).', daily: ['אוֹיֵב — enemy'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shot': {
      id: 'lex.he.shot', language: 'hebrew', headword: { vocalized: 'שׁוֹט' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shot.whip', gloss: 'whip / scourge / lash', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'שׁוֹט', grammar: 'm. sg.' }, { vocalized: 'שׁוֹטִים', grammar: 'm. pl. (whips)' }],
      rich: { core: 'A whip or scourge.', biblical: 'Rambam TT 2:2: a teacher may NOT strike children “בְּשׁוֹטִים וְלֹא בְּמַקְלוֹת”.', daily: ['שׁוֹט — whip'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.makel': {
      id: 'lex.he.makel', language: 'hebrew', headword: { vocalized: 'מַקֵּל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.makel.stick', gloss: 'stick / rod / staff', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מַקֵּל', grammar: 'm. sg.' }, { vocalized: 'מַקְלוֹת', grammar: 'pl. (sticks / rods)' }],
      rich: { core: 'A stick, rod, or walking staff.', biblical: 'Rambam TT 2:2: forbids beating students with sticks (“בְּמַקְלוֹת”).', daily: ['מַקֵּל הֲלִיכָה — walking stick'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.retzuah': {
      id: 'lex.he.retzuah', language: 'hebrew', headword: { vocalized: 'רְצוּעָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.retzuah.strap', gloss: 'strap / leather strip / shoe-lace', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'רְצוּעָה', grammar: 'f. sg.' }],
      rich: { core: 'A narrow leather strap or strip (such as tefillin straps or a small sandal-strap).', biblical: 'Rambam TT 2:2: “אֶלָּא בִּרְצוּעָה קְטַנָּה” (referencing Bava Batra 21a’s shoe-lace limit).', daily: ['רְצוּעוֹת תְּפִלִּין — tefillin straps'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.miktzat': {
      id: 'lex.he.miktzat', language: 'hebrew', headword: { vocalized: 'מִקְצָת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.miktzat.part', gloss: 'part of / portion of / some of', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מִקְצָת', grammar: 'f. sg. construct' }],
      rich: { core: 'A part, fraction, or portion of something (opposite of כֻּלּוֹ “all of it”).', biblical: 'Rambam TT 2:2: “יוֹשֵׁב וּמְלַמְּדָן כָּל הַיּוֹם וּמִקְצָת הַלַּיְלָה”.', daily: ['מִקְצָת הַיּוֹם — part of the day'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.remiyah': {
      id: 'lex.he.remiyah', language: 'hebrew', headword: { vocalized: 'רְמִיָּה' }, partOfSpeech: 'noun', rootId: 'root.r-m-h',
      senses: [
        { id: 'sense.remiyah.slackness', gloss: 'slackness / negligence / laxity', domain: ['biblical', 'rabbinic'] },
        { id: 'sense.remiyah.deceit', gloss: 'deceit / fraud / treachery', domain: ['biblical', 'general'] }
      ],
      forms: [{ vocalized: 'רְמִיָּה', grammar: 'f. sg.' }],
      rich: { core: 'Slackness, negligence, or deceit (from ר–מ–ה).', biblical: 'Jeremiah 48:10 (cited in TT 2:3): “אָרוּר עוֹשֶׂה מְלֶאכֶת ה׳ רְמִיָּה” (“cursed is one who does the work of Hashem negligently”).', daily: ['קֶשֶׁת רְמִיָּה — a slack/deceitful bow'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yirah': {
      id: 'lex.he.yirah', language: 'hebrew', headword: { vocalized: 'יִרְאָה' }, partOfSpeech: 'noun', rootId: 'root.y-r-a',
      senses: [{ id: 'sense.yirah.awe', gloss: 'awe / reverence / fear of Heaven', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'יִרְאָה', grammar: 'f. sg.' }, { vocalized: 'יִרְאַת', grammar: 'construct (awe of)' }],
      rich: { core: 'Reverence, awe, and God-fearing integrity (from י–ר–א).', biblical: 'Rambam TT 2:3: appoint only a “בַּעַל יִרְאָה” (a God-fearing teacher).', daily: ['יִרְאַת שָׁמַיִם — awe of Heaven'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dikduk': {
      id: 'lex.he.dikduk', language: 'hebrew', headword: { vocalized: 'דִּקְדּוּק' }, partOfSpeech: 'noun', rootId: 'root.d-k-k',
      senses: [
        { id: 'sense.dikduk.precision', gloss: 'precision / exactness / careful scrutiny', domain: ['rabbinic', 'general'] },
        { id: 'sense.dikduk.grammar', gloss: 'grammar (dikduk)', domain: ['general'] }
      ],
      forms: [{ vocalized: 'דִּקְדּוּק', grammar: 'm. sg.' }],
      rich: { core: 'Exactness, meticulous precision, or Hebrew grammar (from ד–ק–ק, fine/exact).', biblical: 'Rambam TT 2:5: teaching Scripture “בְּדִקְדּוּק” (with exactness and care).', daily: ['דִּקְדּוּק עִבְרִי — Hebrew grammar'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzad': {
      id: 'lex.he.tzad', language: 'hebrew', headword: { vocalized: 'צַד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tzad.side', gloss: 'side / bank (of river) / aspect', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'צַד', grammar: 'm. sg.' },
        { vocalized: 'צִדּוֹ', grammar: 'its/his side' }
      ],
      rich: { core: 'Side, edge, river-bank, or legal angle/aspect.', biblical: 'Rambam TT 2:6: crossing “מִצַּד הַנָּהָר לְצִדּוֹ” (from one side of a river to the other); TT 2:7: opening a school “בְּצִדּוֹ” (beside him).', daily: ['מִצַּד אֶחָד — on one hand'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mavoi': {
      id: 'lex.he.mavoi', language: 'hebrew', headword: { vocalized: 'מָבוֹי' }, partOfSpeech: 'noun', rootId: 'root.b-w-a',
      senses: [{ id: 'sense.mavoi.alley', gloss: 'alleyway / residential lane', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מָבוֹי', grammar: 'm. sg.' }],
      rich: { core: 'A shared residential alleyway into which courtyards open (from ב–ו–א, entrance).', biblical: 'Rambam TT 2:7: “אֶחָד מִבְּנֵי מָבוֹי” (a resident of an alleyway opening a school).', daily: ['מָבוֹי סָתוּם — dead-end alley'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chatzer': {
      id: 'lex.he.chatzer', language: 'hebrew', headword: { vocalized: 'חָצֵר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chatzer.courtyard', gloss: 'courtyard / residential compound', domain: ['general', 'halachah', 'biblical'] }],
      forms: [{ vocalized: 'חָצֵר', grammar: 'f./m. sg.' }, { vocalized: 'חֲצֵרוֹת', grammar: 'pl.' }],
      rich: { core: 'Courtyard or enclosed residential yard.', biblical: 'Rambam TT 2:7: “בְּנֵי הֶחָצֵר” (courtyard residents).', daily: ['חֲצַר הַבַּיִת — courtyard of the house'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shakhen': {
      id: 'lex.he.shakhen', language: 'hebrew', headword: { vocalized: 'שָׁכֵן' }, partOfSpeech: 'noun', rootId: 'root.sh-k-n',
      senses: [{ id: 'sense.shakhen.neighbor', gloss: 'neighbor / nearby resident', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'שָׁכֵן', grammar: 'm. sg.' }, { vocalized: 'שְׁכֵנָיו', grammar: 'his neighbors' }, { vocalized: 'שְׁכֵנִים', grammar: 'm. pl.' }],
      rich: { core: 'Neighbor (from שׁ–כ–ן, to dwell).', biblical: 'Rambam TT 2:7: “אֵין שְׁכֵנָיו יְכוֹלִין לִמְחוֹת בְּיָדוֹ” (his neighbors cannot stop him from teaching children).', daily: ['שָׁכֵן טוֹב — a good neighbor'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Birkat HaMazon & Liturgy Nouns ---
    'lex.he.melekh': {
      id: 'lex.he.melekh', language: 'hebrew', headword: { vocalized: 'מֶלֶךְ' }, partOfSpeech: 'noun', rootId: 'root.m-l-k',
      senses: [{ id: 'sense.melekh.king', gloss: 'king / sovereign', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'מֶלֶךְ', grammar: 'm. sg.' },
        { vocalized: 'מַלְכֵּנוּ', grammar: 'our King' },
        { vocalized: 'מְלָכִים', grammar: 'm. pl. (kings)' }
      ],
      rich: { core: 'King or sovereign ruler (from מ–ל–ך).', biblical: 'Every berachah: “מֶלֶךְ הָעוֹלָם”; Birkat HaMazon 4th blessing: “הָאֵל אָבִינוּ מַלְכֵּנוּ”.', daily: ['מֶלֶךְ מַלְכֵי הַמְּלָכִים — King of Kings'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.malkhut': {
      id: 'lex.he.malkhut', language: 'hebrew', headword: { vocalized: 'מַלְכוּת' }, partOfSpeech: 'noun', rootId: 'root.m-l-k',
      senses: [{ id: 'sense.malkhut.kingdom', gloss: 'kingdom / kingship / sovereignty', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'מַלְכוּת', grammar: 'f. sg.' }],
      rich: { core: 'Kingdom, royal dynasty, or Divine sovereignty (from מ–ל–ך).', biblical: 'Birkat HaMazon 3rd blessing: “מַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ”.', daily: ['קַבָּלַת עֹל מַלְכוּת שָׁמַיִם — accepting God’s sovereignty'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tuv': {
      id: 'lex.he.tuv', language: 'hebrew', headword: { vocalized: 'טוּב' }, partOfSpeech: 'noun', rootId: 'root.y-t-v',
      senses: [{ id: 'sense.tuv.goodness', gloss: 'goodness / bounty / generosity', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'טוּב', grammar: 'm. sg.' }, { vocalized: 'טוּבוֹ', grammar: 'His goodness' }],
      rich: { core: 'Goodness, bounty, and abundance (noun with shuruk, distinct from adjective טוֹב “good”).', biblical: 'Birkat HaMazon 1st blessing: “הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ”.', daily: ['בְּטוּבוֹ הַגָּדוֹל — in His great goodness'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chen': {
      id: 'lex.he.chen', language: 'hebrew', headword: { vocalized: 'חֵן' }, partOfSpeech: 'noun', rootId: 'root.ch-n-n',
      senses: [{ id: 'sense.chen.grace', gloss: 'grace / favor / charm', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'חֵן', grammar: 'm. sg. (NOT “quiz/test” בֹּחַן!)' }],
      rich: { core: 'Grace, unmerited favor, and charm (from ח–נ–ן). Note: בְּחֵן means “with grace,” NEVER “quiz/test” (בֹּחַן).', biblical: 'Genesis 6:8 (“נֹחַ מָצָא חֵן”); Birkat HaMazon (“בְּחֵן בְּחֶסֶד בְּרֶוַח וּבְרַחֲמִים רַבִּים”).', daily: ['מָצָא חֵן בְּעֵינָיו — found favor in his eyes'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chesed': {
      id: 'lex.he.chesed', language: 'hebrew', headword: { vocalized: 'חֶסֶד' }, partOfSpeech: 'noun', rootId: 'root.ch-s-d',
      senses: [{ id: 'sense.chesed.kindness', gloss: 'loving-kindness / steadfast grace / benevolence', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'חֶסֶד', grammar: 'm. sg.' },
        { vocalized: 'חַסְדּוֹ', grammar: 'His loving-kindness' },
        { vocalized: 'חֲסָדָיו', grammar: 'His acts of kindness' },
        { vocalized: 'חֲסָדִים', grammar: 'm. pl.' }
      ],
      rich: { core: 'Unconditional loving-kindness, loyalty, and benevolence (from ח–ס–ד).', biblical: 'Psalms 136:25 & Birkat HaMazon: “כִּי לְעוֹלָם חַסְדּוֹ”; “וּבְרֹב חֲסָדָיו”.', daily: ['גְּמִילוּת חֲסָדִים — acts of loving-kindness'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chasidut': {
      id: 'lex.he.chasidut', language: 'hebrew', headword: { vocalized: 'חֲסִידוּת' }, partOfSpeech: 'noun', rootId: 'root.ch-s-d',
      senses: [{ id: 'sense.chasidut.piety', gloss: 'piety / saintly devotion / going beyond the letter of the law', domain: ['mussar', 'rabbinic'] }],
      forms: [{ vocalized: 'חֲסִידוּת', grammar: 'f. sg.' }],
      rich: { core: 'Saintly piety and loving devotion to God (from ח–ס–ד).', biblical: 'Opening words of Mesillat Yesharim Ch. 1: “יְסוֹד הַחֲסִידוּת וְשֹׁרֶשׁ הָעֲבוֹדָה הַתְּמִימָה”.', daily: ['מִדַּת חֲסִידוּת — an act of pious devotion'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.revach': {
      id: 'lex.he.revach', language: 'hebrew', headword: { vocalized: 'רֶוַח' }, partOfSpeech: 'noun', rootId: 'root.r-w-ch',
      senses: [
        { id: 'sense.revach.relief', gloss: 'abundance / ample relief / spaciousness', domain: ['liturgy', 'biblical'] },
        { id: 'sense.revach.profit', gloss: 'profit / space / gap', domain: ['general'] }
      ],
      forms: [{ vocalized: 'רֶוַח', grammar: 'm. sg.' }],
      rich: { core: 'Spacious relief, ample bounty (liturgical); profit or spacing (Modern Hebrew). Distinct from רוּחַ (“wind / spirit”).', biblical: 'Esther 4:14 (“רֶוַח וְהַצָּלָה”); Birkat HaMazon (“בְּחֵן בְּחֶסֶד בְּרֶוַח”; “לְרֶוַח וְהַצָּלָה”).', daily: ['רֶוַח וְהַצָּלָה — relief and deliverance'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.lechem': {
      id: 'lex.he.lechem', language: 'hebrew', headword: { vocalized: 'לֶחֶם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.lechem.bread', gloss: 'bread / food / nourishment', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'לֶחֶם', grammar: 'm. sg.' }],
      rich: { core: 'Bread, or food in general.', biblical: 'Psalms 136:25 (Birkat HaMazon): “נוֹתֵן לֶחֶם לְכָל בָּשָׂר”.', daily: ['הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ — blessing over bread'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.basar': {
      id: 'lex.he.basar', language: 'hebrew', headword: { vocalized: 'בָּשָׂר' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.basar.flesh', gloss: 'flesh / mortal creature / physical body', domain: ['biblical', 'liturgy'] },
        { id: 'sense.basar.meat', gloss: 'meat', domain: ['general', 'halachah'] }
      ],
      forms: [{ vocalized: 'בָּשָׂר', grammar: 'm. sg.' }, { vocalized: 'בְשָׂרֵנוּ', grammar: 'our flesh' }, { vocalized: 'בְּשָׂרֵנוּ', grammar: 'our flesh' }],
      rich: { core: 'Flesh, physical body, or mortal humanity (e.g., כָּל בָּשָׂר “all living flesh”, בָּשָׂר וָדָם “flesh and blood”).', biblical: 'Birkat HaMazon: “נוֹתֵן לֶחֶם לְכָל בָּשָׂר”; “בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ”.', daily: ['בָּשָׂר וָדָם — flesh and blood (mortal)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dam': {
      id: 'lex.he.dam', language: 'hebrew', headword: { vocalized: 'דָּם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.dam.blood', gloss: 'blood', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'דָּם', grammar: 'm. sg.' }],
      rich: { core: 'Blood; paired with בָּשָׂר in בָּשָׂר וָדָם (“mortal human being”).', biblical: 'Birkat HaMazon 3rd blessing: “מַתְּנַת בָּשָׂר וָדָם” (gifts of mortal humans).', daily: ['בָּשָׂר וָדָם — flesh and blood'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shulchan': {
      id: 'lex.he.shulchan', language: 'hebrew', headword: { vocalized: 'שֻׁלְחָן' }, spellings: ['שולחן'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shulchan.table', gloss: 'table', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'שֻׁלְחָן', grammar: 'm. sg.' }, { vocalized: 'שֻׁלְחָנוֹ', grammar: 'His/his table' }],
      rich: { core: 'Table (dining table, or the golden Showbread Table in the Temple).', biblical: 'Birkat HaMazon 1st blessing: “וְשֻׁלְחָנוֹ עָרוּךְ לַכֹּל” (“His table is set for all”).', daily: ['שֻׁלְחָן עָרוּךְ — the Set Table (Code of Jewish Law)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ratzon': {
      id: 'lex.he.ratzon', language: 'hebrew', headword: { vocalized: 'רָצוֹן' }, partOfSpeech: 'noun', rootId: 'root.r-tz-h',
      senses: [
        { id: 'sense.ratzon.will', gloss: 'will / desire / intent', domain: ['general', 'biblical', 'liturgy'] },
        { id: 'sense.ratzon.favor', gloss: 'favor / goodwill / delight', domain: ['biblical', 'liturgy'] }
      ],
      forms: [{ vocalized: 'רָצוֹן', grammar: 'm. sg.' }, { vocalized: 'רְצוֹנְךָ', grammar: 'Your will' }],
      rich: { core: 'Will, desire, or gracious favor (from ר–צ–ה).', biblical: 'Psalms 145:16 (“וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן”); Birkat HaMazon 2nd blessing (“חֻקֵּי רְצוֹנְךָ”).', daily: ['יְהִי רָצוֹן — may it be Your will'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chemdah': {
      id: 'lex.he.chemdah', language: 'hebrew', headword: { vocalized: 'חֶמְדָּה' }, partOfSpeech: 'noun', rootId: 'root.ch-m-d',
      senses: [{ id: 'sense.chemdah.desirable', gloss: 'desirable / cherished / precious delight', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'חֶמְדָּה', grammar: 'f. sg.' }],
      rich: { core: 'Desirableness, preciousness, or cherished treasure (from ח–מ–ד).', biblical: 'Jeremiah 3:19 & Birkat HaMazon 2nd blessing: “אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה”.', daily: ['חֶמְדַּת יָמִים — most cherished of days'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.berit': {
      id: 'lex.he.berit', language: 'hebrew', headword: { vocalized: 'בְּרִית' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.berit.covenant', gloss: 'covenant / sacred pact (esp. Brit Milah)', domain: ['biblical', 'halachah', 'liturgy'] }],
      forms: [{ vocalized: 'בְּרִית', grammar: 'f. sg.' }, { vocalized: 'בְּרִיתְךָ', grammar: 'Your covenant' }],
      rich: { core: 'A sacred covenant or pact, especially the covenant of circumcision (בְּרִית מִילָה).', biblical: 'Birkat HaMazon 2nd blessing: “עַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ”.', daily: ['בְּרִית מִילָה — covenant of circumcision'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.am': {
      id: 'lex.he.am', language: 'hebrew', headword: { vocalized: 'עַם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.am.people', gloss: 'people / nation', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'עַם', grammar: 'm. sg. (patach — NOT preposition עִם “with”!)' },
        { vocalized: 'עַמֶּךָ', grammar: 'Your people' },
        { vocalized: 'עַמְּךָ', grammar: 'Your people' },
        { vocalized: 'עַמּוֹ', grammar: 'His people' },
        { vocalized: 'עַמִּים', grammar: 'm. pl. (nations)' }
      ],
      rich: { core: 'People or nation (patach vowel — completely distinct from preposition עִם “with”, chiriq).', biblical: 'Birkat HaMazon 3rd blessing: “עַל יִשְׂרָאֵל עַמֶּךָ” (“upon Israel Your people”).', daily: ['עַם יִשְׂרָאֵל — the Jewish people'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mishkan': {
      id: 'lex.he.mishkan', language: 'hebrew', headword: { vocalized: 'מִשְׁכָּן' }, partOfSpeech: 'noun', rootId: 'root.sh-k-n',
      senses: [{ id: 'sense.mishkan.dwelling', gloss: 'dwelling place / Tabernacle', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מִשְׁכָּן', grammar: 'm. sg.' }, { vocalized: 'מִשְׁכַּן', grammar: 'construct (dwelling place of)' }],
      rich: { core: 'Dwelling place or Sanctuary/Tabernacle (from שׁ–כ–ן, to dwell).', biblical: 'Birkat HaMazon 3rd blessing: “צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ” (“Zion, dwelling place of Your glory”).', daily: ['הַמִּשְׁכָּן — the Wilderness Tabernacle'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kavod': {
      id: 'lex.he.kavod', language: 'hebrew', headword: { vocalized: 'כָּבוֹד' }, partOfSpeech: 'noun', rootId: 'root.k-v-d',
      senses: [{ id: 'sense.kavod.glory', gloss: 'glory / honor / dignity / respect', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'כָּבוֹד', grammar: 'm. sg.' },
        { vocalized: 'כְּבוֹד', grammar: 'construct (honor/glory of)' },
        { vocalized: 'כְּבוֹדֶךָ', grammar: 'Your glory' },
        { vocalized: 'כְּבוֹדוֹ', grammar: 'His/his honor' }
      ],
      rich: { core: 'Honor, respect, dignity, or Divine Glory (from כ–ב–ד).', biblical: 'Birkat HaMazon 3rd blessing: “צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ”.', daily: ['כָּל הַכָּבוֹד — well done / all honor'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mashiach': {
      id: 'lex.he.mashiach', language: 'hebrew', headword: { vocalized: 'מָשִׁיחַ' }, partOfSpeech: 'noun', rootId: 'root.m-sh-ch',
      senses: [{ id: 'sense.mashiach.anointed', gloss: 'anointed one / Messiah (Mashiach)', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מָשִׁיחַ', grammar: 'm. sg.' }, { vocalized: 'מְשִׁיחֶךָ', grammar: 'Your anointed one' }],
      rich: { core: 'Anointed king or priest — especially the Messianic king of the House of David (from מ–שׁ–ח, to anoint).', biblical: 'Birkat HaMazon 3rd blessing: “מַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ”.', daily: ['יְמוֹת הַמָּשִׁיחַ — the Messianic era'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzarah': {
      id: 'lex.he.tzarah', language: 'hebrew', headword: { vocalized: 'צָרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tzarah.trouble', gloss: 'trouble / distress / affliction', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'צָרָה', grammar: 'f. sg.' }, { vocalized: 'צָרוֹתֵינוּ', grammar: 'our troubles' }],
      rich: { core: 'Trouble, distress, or straitened circumstance (related to צַר “narrow”).', biblical: 'Birkat HaMazon 3rd blessing: “וְהַרְוַח לָנוּ מְהֵרָה מִכָּל צָרוֹתֵינוּ”.', daily: ['עֵת צָרָה — time of trouble'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.matanah': {
      id: 'lex.he.matanah', language: 'hebrew', headword: { vocalized: 'מַתָּנָה' }, partOfSpeech: 'noun', rootId: 'root.n-t-n',
      senses: [{ id: 'sense.matanah.gift', gloss: 'gift / handout / present', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מַתָּנָה', grammar: 'f. sg.' }, { vocalized: 'מַתְּנַת', grammar: 'construct (gift of)' }],
      rich: { core: 'A gift or handout (from נ–ת–ן, to give).', biblical: 'Birkat HaMazon 3rd blessing: “לֹא לִידֵי מַתְּנַת בָּשָׂר וָדָם”.', daily: ['מַתָּנָה יָפָה — a nice gift'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.halvaah': {
      id: 'lex.he.halvaah', language: 'hebrew', headword: { vocalized: 'הַלְוָאָה' }, partOfSpeech: 'noun', rootId: 'root.l-w-h',
      senses: [{ id: 'sense.halvaah.loan', gloss: 'loan / borrowing', domain: ['general', 'halachah', 'liturgy'] }],
      forms: [{ vocalized: 'הַלְוָאָה', grammar: 'f. sg.' }, { vocalized: 'הַלְוָאָתָם', grammar: 'their loan' }],
      rich: { core: 'A financial loan (from ל–ו–ה, to lend/borrow).', biblical: 'Birkat HaMazon 3rd blessing: “וְלֹא לִידֵי הַלְוָאָתָם” (“nor dependent on their loans”).', daily: ['הַלְוָאָה בְּלִי רִבִּית — interest-free loan'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hatzalah': {
      id: 'lex.he.hatzalah', language: 'hebrew', headword: { vocalized: 'הַצָּלָה' }, partOfSpeech: 'noun', rootId: 'root.n-tz-l',
      senses: [{ id: 'sense.hatzalah.rescue', gloss: 'rescue / deliverance / salvation', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'הַצָּלָה', grammar: 'f. sg.' }],
      rich: { core: 'Rescue, deliverance, or saving from danger (from נ–צ–ל).', biblical: 'Esther 4:14; Birkat HaMazon 4th blessing: “לְחֵן וּלְחֶסֶד וּלְרַחֲמִים וּלְרֶוַח וְהַצָּלָה”.', daily: ['מְגֵן דָּוִד / הַצָּלָה — emergency rescue'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.amen': {
      id: 'lex.he.amen', language: 'hebrew', headword: { vocalized: 'אָמֵן' }, partOfSpeech: 'particle', rootId: 'root.a-m-n.1',
      senses: [{ id: 'sense.amen.amen', gloss: 'Amen (“so be it / truly”)', domain: ['liturgy', 'biblical', 'general'] }],
      forms: [{ vocalized: 'אָמֵן', grammar: 'affirmation' }],
      rich: { core: 'Affirmation meaning “truly / may it be fulfilled” (from א–מ–ן I, truth/faithfulness).', biblical: 'Numbers 5:22; concludes the 3rd blessing of Birkat HaMazon.', daily: ['אָמֵן כֵּן יְהִי רָצוֹן — Amen, may it be His will'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.berakhah': {
      id: 'lex.he.berakhah', language: 'hebrew', headword: { vocalized: 'בְּרָכָה' }, partOfSpeech: 'noun', rootId: 'root.b-r-k',
      senses: [{ id: 'sense.berakhah.blessing', gloss: 'blessing / berachah / abundance', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'בְּרָכָה', grammar: 'f. sg.' },
        { vocalized: 'בִּרְכַּת', grammar: 'construct (blessing of)' },
        { vocalized: 'בְּרָכוֹת', grammar: 'f. pl.' }
      ],
      rich: { core: 'A blessing, berachah, or Divine abundance (from ב–ר–ך).', biblical: 'Mesillat Yesharim Ch. 1: “זִכְרוֹנָם לִבְרָכָה” (“may their memory be for a blessing”).', daily: ['בִּרְכַּת הַמָּזוֹן — Grace After Meals'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.zikaron': {
      id: 'lex.he.zikaron', language: 'hebrew', headword: { vocalized: 'זִכָּרוֹן' }, partOfSpeech: 'noun', rootId: 'root.z-k-r',
      senses: [{ id: 'sense.zikaron.memory', gloss: 'memory / remembrance / memorial', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'זִכָּרוֹן', grammar: 'm. sg.' }, { vocalized: 'זִכְרוֹנָם', grammar: 'their memory (in זִכְרוֹנָם לִבְרָכָה)' }],
      rich: { core: 'Memory or remembrance (from ז–כ–ר).', biblical: 'Mesillat Yesharim Ch. 1: “חֲכָמֵינוּ זִכְרוֹנָם לִבְרָכָה” (our Sages of blessed memory).', daily: ['זִכְרוֹנוֹ לִבְרָכָה (זַ״ל) — of blessed memory'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Mesillat Yesharim Ch. 1 Nouns ---
    'lex.he.shoresh': {
      id: 'lex.he.shoresh', language: 'hebrew', headword: { vocalized: 'שֹׁרֶשׁ' }, spellings: ['שורש'], partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.shoresh.root', gloss: 'root / fundamental source', domain: ['general', 'mussar', 'biblical'] },
        { id: 'sense.shoresh.grammar', gloss: 'Hebrew grammatical root (shoresh)', domain: ['grammar'] }
      ],
      forms: [{ vocalized: 'שֹׁרֶשׁ', grammar: 'm. sg.' }, { vocalized: 'שָׁרָשִׁים', grammar: 'm. pl.' }],
      rich: { core: 'Root of a plant, fundamental spiritual source, or three-letter Hebrew root (shoresh).', biblical: 'Mesillat Yesharim Ch. 1: “יְסוֹד הַחֲסִידוּת וְשֹׁרֶשׁ הָעֲבוֹדָה הַתְּמִימָה”.', daily: ['שֹׁרֶשׁ הַמִּלָּה — root of the word'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mabat': {
      id: 'lex.he.mabat', language: 'hebrew', headword: { vocalized: 'מַבָּט' }, partOfSpeech: 'noun', rootId: 'root.n-b-t',
      senses: [{ id: 'sense.mabat.gaze', gloss: 'gaze / focus / outlook / perspective', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'מַבָּט', grammar: 'm. sg.' }, { vocalized: 'מַבָּטוֹ', grammar: 'his gaze / focus' }],
      rich: { core: 'Gaze, mental focus, or outlook (from נ–ב–ט, to look).', biblical: 'Mesillat Yesharim Ch. 1: “וּלְמָה צָרִיךְ שֶׁיָּשִׂים מַבָּטוֹ וּמְגַמָּתוֹ”.', daily: ['נְקֻדַּת מַבָּט — point of view'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.megamah': {
      id: 'lex.he.megamah', language: 'hebrew', headword: { vocalized: 'מְגַמָּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.megamah.aim', gloss: 'aim / direction / goal / aspiration', domain: ['mussar', 'general'] }],
      forms: [{ vocalized: 'מְגַמָּה', grammar: 'f. sg.' }, { vocalized: 'מְגַמָּתוֹ', grammar: 'his aim / goal' }],
      rich: { core: 'Aim, direction, guiding aspiration, or trend.', biblical: 'Habakkuk 1:9; Mesillat Yesharim Ch. 1: “מַבָּטוֹ וּמְגַמָּתוֹ” (“his focus and his aim”).', daily: ['מְגַמָּה בְּרוּרָה — a clear direction'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ziv': {
      id: 'lex.he.ziv', language: 'hebrew', headword: { vocalized: 'זִיו' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ziv.radiance', gloss: 'radiance / splendor / luminous glow', domain: ['rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'זִיו', grammar: 'm. sg.' }],
      rich: { core: 'Splendor, luminous radiance, or spiritual glow (Rabbinic/Aramaic noun).', biblical: 'Berachot 17a & Mesillat Yesharim Ch. 1: “לֵהָנוֹת מִזִּיו שְׁכִינָתוֹ” (“to bask in the radiance of His Divine Presence”).', daily: ['זִיו פָּנִים — facial radiance'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shekhinah': {
      id: 'lex.he.shekhinah', language: 'hebrew', headword: { vocalized: 'שְׁכִינָה' }, partOfSpeech: 'noun', rootId: 'root.sh-k-n',
      senses: [{ id: 'sense.shekhinah.presence', gloss: 'the Divine Presence (Shechinah)', domain: ['rabbinic', 'mussar', 'liturgy'] }],
      forms: [{ vocalized: 'שְׁכִינָה', grammar: 'f. sg.' }, { vocalized: 'שְׁכִינָתוֹ', grammar: 'His Divine Presence' }],
      rich: { core: 'The indwelling Divine Presence of God in the world (from שׁ–כ–ן, to dwell).', biblical: 'Mesillat Yesharim Ch. 1: “מִזִּיו שְׁכִינָתוֹ”.', daily: ['הַשְׁרָאַת הַשְּׁכִינָה — resting of the Divine Presence'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.iddun': {
      id: 'lex.he.iddun', language: 'hebrew', headword: { vocalized: 'עִדּוּן' }, spellings: ['עידון'], partOfSpeech: 'noun', rootId: 'root.a-d-n',
      senses: [{ id: 'sense.iddun.bliss', gloss: 'refined delight / spiritual pleasure / bliss', domain: ['mussar', 'rabbinic'] }],
      forms: [{ vocalized: 'עִדּוּן', grammar: 'm. sg.' }, { vocalized: 'עִדּוּנִים', grammar: 'm. pl. (pleasures / delights)' }],
      rich: { core: 'Exquisite, refined delight or spiritual bliss (same root ע–ד–ן as גַּן עֵדֶן, Garden of Eden).', biblical: 'Mesillat Yesharim Ch. 1: “וְהָעִדּוּן הַגָּדוֹל מִכָּל הָעִדּוּנִים שֶׁיְּכוֹלִים לְהִמָּצֵא”.', daily: ['עָדִין — gentle / refined'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.emet': {
      id: 'lex.he.emet', language: 'hebrew', headword: { vocalized: 'אֱמֶת' }, partOfSpeech: 'noun', rootId: 'root.a-m-n.1',
      senses: [{ id: 'sense.emet.truth', gloss: 'truth / reality / reliability', domain: ['general', 'biblical', 'mussar'] }],
      forms: [{ vocalized: 'אֱמֶת', grammar: 'f. sg.' }],
      rich: { core: 'Truth, authenticity, and enduring reality (from א–מ–ן I).', biblical: 'Mesillat Yesharim Ch. 1: “בֶּאֱמֶת” (“in truth / truly”).', daily: ['בֶּאֱמֶת — really / truly'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hakhanah': {
      id: 'lex.he.hakhanah', language: 'hebrew', headword: { vocalized: 'הֲכָנָה' }, partOfSpeech: 'noun', rootId: 'root.k-w-n',
      senses: [{ id: 'sense.hakhanah.prep', gloss: 'preparation / readiness', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'הֲכָנָה', grammar: 'f. sg.' }],
      rich: { core: 'Preparation or getting ready (verbal noun of Hif’il הֵכִין, root כ–ו–ן).', biblical: 'Mesillat Yesharim Ch. 1: the World to Come is created “בַּהֲכָנָה הַמִּצְטָרֶכֶת” (with the necessary preparation).', daily: ['הֲכָנָה לַשַּׁבָּת — preparation for Shabbat'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.derekh': {
      id: 'lex.he.derekh', language: 'hebrew', headword: { vocalized: 'דֶּרֶךְ' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.derekh.path', gloss: 'way / path / road', domain: ['general', 'biblical', 'mussar'] },
        { id: 'sense.derekh.manner', gloss: 'manner / custom / conduct', domain: ['general', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'דֶּרֶךְ', grammar: 'f./m. sg.' }, { vocalized: 'דְּרָכִים', grammar: 'pl.' }],
      rich: { core: 'Way, road, path, or moral conduct.', biblical: 'Mesillat Yesharim Ch. 1: “אַךְ הַדֶּרֶךְ לְהַגִּיעַ אֶל מְחוֹז חֶפְצֵנוּ הוּא זֶה הָעוֹלָם”.', daily: ['דֶּרֶךְ אֶרֶץ — ethical conduct / respect'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.machoz': {
      id: 'lex.he.machoz', language: 'hebrew', headword: { vocalized: 'מָחוֹז' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.machoz.haven', gloss: 'haven / harbor / destination / district', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'מָחוֹז', grammar: 'm. sg.' }, { vocalized: 'מְחוֹז', grammar: 'construct (haven/destination of)' }],
      rich: { core: 'Harbor, desired haven, destination, or administrative district.', biblical: 'Psalms 107:30 (“אֶל מְחוֹז חֶפְצָם”) & Mesillat Yesharim Ch. 1 (“מְחוֹז חֶפְצֵנוּ”, our desired destination).', daily: ['מְחוֹז חֶפְצוֹ — one’s desired destination'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chefetz.noun': {
      id: 'lex.he.chefetz.noun', language: 'hebrew', headword: { vocalized: 'חֵפֶץ' }, partOfSpeech: 'noun', rootId: 'root.ch-p-tz',
      senses: [
        { id: 'sense.chefetz.desire', gloss: 'desire / wish / delight', domain: ['biblical', 'mussar'] },
        { id: 'sense.chefetz.object', gloss: 'object / article / item', domain: ['general', 'halachah'] }
      ],
      forms: [{ vocalized: 'חֵפֶץ', grammar: 'm. sg. (tzere)' }, { vocalized: 'חֶפְצֵנוּ', grammar: 'our desire / wish' }],
      rich: { core: 'Desire, delight, or cherished aim (Biblical/Mussar); physical object/item (Modern/Halachic).', biblical: 'Psalms 107:30 & Mesillat Yesharim Ch. 1 (“מְחוֹז חֶפְצֵנוּ”).', daily: ['מְחוֹז חֶפְצֵנוּ — the destination of our desire'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // =======================================================================
    // PART C: CORE ADJECTIVES & VERBS (SEPARATE LEXEMES PER BINYAN!)
    // =======================================================================
    'lex.he.gadol': {
      id: 'lex.he.gadol', language: 'hebrew', headword: { vocalized: 'גָּדוֹל' }, partOfSpeech: 'adj', rootId: 'root.g-d-l',
      senses: [
        { id: 'sense.gadol.great', gloss: 'great / large / grand / foremost', domain: ['general', 'biblical'] },
        { id: 'sense.gadol.adult', gloss: 'adult / elder / older', domain: ['halachah', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'גָּדוֹל', grammar: 'm. sg.' },
        { vocalized: 'גְּדוֹלָה', grammar: 'f. sg.' },
        { vocalized: 'גְּדוֹלִים', grammar: 'm. pl.' },
        { vocalized: 'גְּדוֹלֵי', grammar: 'construct pl. (the greatest of)' }
      ],
      rich: { core: 'Great, large, important, or halachic adult (opposite of קָטָן, small/minor).', biblical: 'Rambam TT 1:9 (“גְּדוֹלֵי חַכְמֵי יִשְׂרָאֵל”); Birkat HaMazon (“הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ”).', daily: ['גְּדוֹלֵי יִשְׂרָאֵל — the great sages of Israel'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.katan': {
      id: 'lex.he.katan', language: 'hebrew', headword: { vocalized: 'קָטָן' }, partOfSpeech: 'adj', rootId: null,
      senses: [
        { id: 'sense.katan.minor', gloss: 'minor / young child (under Bar/Bat Mitzvah)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.katan.small', gloss: 'small / little / lesser', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'קָטָן', grammar: 'm. sg.' },
        { vocalized: 'קְטַנָּה', grammar: 'f. sg.' },
        { vocalized: 'קְטַנִּים', grammar: 'm. pl. (minors / young children)' }
      ],
      rich: { core: 'Small/little, or in Halachah, a legal minor under the age of mitzvot (opposite of גָּדוֹל).', biblical: 'Rambam TT 1:1 (“נָשִׁים וַעֲבָדִים וּקְטַנִּים פְּטוּרִים”); TT 2:2 (“בִּרְצוּעָה קְטַנָּה”).', daily: ['מִגָּדוֹל וְעַד קָטָן — from great to small'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tov': {
      id: 'lex.he.tov', language: 'hebrew', headword: { vocalized: 'טוֹב' }, partOfSpeech: 'adj', rootId: 'root.y-t-v',
      senses: [
        { id: 'sense.tov.good', gloss: 'good / benevolent / fine', domain: ['general', 'biblical', 'liturgy'] },
        { id: 'sense.tov.benefit', gloss: 'goodness / favor / festival (יָמִים טוֹבִים)', domain: ['general', 'halachah'] }
      ],
      forms: [
        { vocalized: 'טוֹב', grammar: 'm. sg.' },
        { vocalized: 'טוֹבָה', grammar: 'f. sg. (good / goodness)' },
        { vocalized: 'טוֹבִים', grammar: 'm. pl.' },
        { vocalized: 'טוֹבוֹת', grammar: 'f. pl.' }
      ],
      rich: { core: 'Good, benevolent, or pleasant (from י–ט–ב); in יָמִים טוֹבִים, means Jewish festivals.', biblical: 'Birkat HaMazon: “הַטּוֹב וְהַמֵּטִיב”; “אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה”.', daily: ['יוֹם טוֹב — Jewish festival / good day'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kadosh': {
      id: 'lex.he.kadosh', language: 'hebrew', headword: { vocalized: 'קָדוֹשׁ' }, partOfSpeech: 'adj', rootId: 'root.k-d-sh',
      senses: [{ id: 'sense.kadosh.holy', gloss: 'holy / sacred / sanctified', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [
        { vocalized: 'קָדוֹשׁ', grammar: 'm. sg.' },
        { vocalized: 'קְדוֹשׁ', grammar: 'construct (Holy One of)' },
        { vocalized: 'קְדוֹשֵׁנוּ', grammar: 'our Holy One' },
        { vocalized: 'קְדוֹשָׁה', grammar: 'f. sg.' }
      ],
      rich: { core: 'Holy, sacred, or set apart for God (from ק–ד–שׁ).', biblical: 'Birkat HaMazon: “הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ”; “קְדוֹשֵׁנוּ קְדוֹשׁ יַעֲקֹב”.', daily: ['הַקָּדוֹשׁ בָּרוּךְ הוּא — the Holy One, blessed be He'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.adir': {
      id: 'lex.he.adir', language: 'hebrew', headword: { vocalized: 'אַדִּיר' }, partOfSpeech: 'adj', rootId: 'root.a-d-r',
      senses: [{ id: 'sense.adir.mighty', gloss: 'mighty / majestic / awesome', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'אַדִּיר', grammar: 'm. sg.' }, { vocalized: 'אַדִּירֵנוּ', grammar: 'our Mighty One' }],
      rich: { core: 'Mighty, majestic, or glorious (from א–ד–ר).', biblical: 'Birkat HaMazon 4th blessing: “אָבִינוּ מַלְכֵּנוּ אַדִּירֵנוּ”.', daily: ['אַדִּיר בַּמָּרוֹם — Mighty on high'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chai': {
      id: 'lex.he.chai', language: 'hebrew', headword: { vocalized: 'חַי' }, partOfSpeech: 'adj', rootId: 'root.ch-y-h',
      senses: [{ id: 'sense.chai.living', gloss: 'living / alive / living creature', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'חַי', grammar: 'm. sg.' }],
      rich: { core: 'Living or alive (from ח–י–ה).', biblical: 'Psalms 145:16 (Birkat HaMazon): “וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן” (“satisfying the desire of every living being”).', daily: ['עַם יִשְׂרָאֵל חַי — the people of Israel live'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ani.poor': {
      id: 'lex.he.ani.poor', language: 'hebrew', headword: { vocalized: 'עָנִי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.ani.poor', gloss: 'poor / needy / impoverished person', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'עָנִי', grammar: 'm. sg.' }, { vocalized: 'עֲנִיִּים', grammar: 'm. pl.' }],
      rich: { core: 'Poor or destitute person (opposite of עָשִׁיר “rich”).', biblical: 'Rambam TT 1:8: “בֵּין עָנִי בֵּין עָשִׁיר”.', daily: ['מַתָּנוֹת לָאֶבְיוֹנִים / עֲנִיִּים — gifts to the poor'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ashir': {
      id: 'lex.he.ashir', language: 'hebrew', headword: { vocalized: 'עָשִׁיר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.ashir.rich', gloss: 'rich / wealthy person', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עָשִׁיר', grammar: 'm. sg.' }, { vocalized: 'עֲשִׁירִים', grammar: 'm. pl.' }],
      rich: { core: 'Wealthy or rich person (opposite of עָנִי “poor”).', biblical: 'Rambam TT 1:8: “בֵּין עָנִי בֵּין עָשִׁיר”.', daily: ['אֵיזֶהוּ עָשִׁיר? הַשָּׂמֵחַ בְּחֶלְקוֹ — who is rich? One who rejoices in his lot'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shalem': {
      id: 'lex.he.shalem', language: 'hebrew', headword: { vocalized: 'שָׁלֵם' }, partOfSpeech: 'adj', rootId: 'root.sh-l-m',
      senses: [{ id: 'sense.shalem.whole', gloss: 'whole / complete / sound / healthy', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שָׁלֵם', grammar: 'm. sg.' }, { vocalized: 'שְׁלֵמָה', grammar: 'f. sg.' }],
      rich: { core: 'Whole, complete, unblemished, or sound in body (from שׁ–ל–ם).', biblical: 'Rambam TT 1:8: “בֵּין שָׁלֵם בְּגוּפוֹ בֵּין בַּעַל יִסּוּרִין”.', daily: ['בְּלֵב שָׁלֵם — with a whole heart'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bachur': {
      id: 'lex.he.bachur', language: 'hebrew', headword: { vocalized: 'בָּחוּר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.bachur.youth', gloss: 'young man / youth', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'בָּחוּר', grammar: 'm. sg.' }, { vocalized: 'בַּחוּרִים', grammar: 'm. pl.' }],
      rich: { core: 'A young man in his prime (opposite of זָקֵן “elderly”).', biblical: 'Rambam TT 1:8: “בֵּין בָּחוּר בֵּין שֶׁהָיָה זָקֵן גָּדוֹל”.', daily: ['בָּחוּר יְשִׁיבָה — yeshiva student'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.zaken': {
      id: 'lex.he.zaken', language: 'hebrew', headword: { vocalized: 'זָקֵן' }, partOfSpeech: 'adj', rootId: null,
      senses: [
        { id: 'sense.zaken.elderly', gloss: 'old / elderly person', domain: ['general', 'biblical'] },
        { id: 'sense.zaken.elder', gloss: 'elder / senior scholar', domain: ['biblical', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'זָקֵן', grammar: 'm. sg.' }, { vocalized: 'זְקֵנִים', grammar: 'm. pl.' }],
      rich: { core: 'Elderly person, or venerated Torah elder (“זֶה שֶׁקָּנָה חָכְמָה”).', biblical: 'Rambam TT 1:8: “זָקֵן גָּדוֹל שֶׁתָּשַׁשׁ כֹּחוֹ”.', daily: ['מִפְּנֵי שֵׂיבָה תָּקוּם וְהָדַרְתָּ פְּנֵי זָקֵן — rise before the elderly'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.suma': {
      id: 'lex.he.suma', language: 'hebrew', headword: { vocalized: 'סוּמָא' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.suma.blind', gloss: 'blind / visually impaired', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'סוּמָא', grammar: 'm. sg. (Rabbinic)' }, { vocalized: 'סוּמִים', grammar: 'm. pl. (blind people)' }],
      rich: { core: 'Rabbinic Hebrew/Aramaic term for a blind person (Biblical עִוֵּר).', biblical: 'Rambam TT 1:9: some of Israel’s greatest sages were “סוּמִים” (blind), yet studied Torah day and night.', daily: ['סוּמָא בָּאֲרֻבָּה — blind in the dark (idiom)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.navon': {
      id: 'lex.he.navon', language: 'hebrew', headword: { vocalized: 'נָבוֹן' }, partOfSpeech: 'adj', rootId: 'root.b-y-n',
      senses: [{ id: 'sense.navon.discerning', gloss: 'discerning / understanding / perceptive', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'נָבוֹן', grammar: 'm. sg.' }, { vocalized: 'נְבוֹנִים', grammar: 'm. pl.' }],
      rich: { core: 'Discerning, insightful, and perceptive (Nif’al participle of ב–י–ן).', biblical: 'Rambam TT 1:3: “אִם הָיָה בְנוֹ נָבוֹן וּמַשְׂכִּיל יוֹתֵר מִמֶּנּוּ”.', daily: ['חָכָם וְנָבוֹן — wise and discerning'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.panui': {
      id: 'lex.he.panui', language: 'hebrew', headword: { vocalized: 'פָּנוּי' }, partOfSpeech: 'adj', rootId: 'root.p-n-h',
      senses: [{ id: 'sense.panui.free', gloss: 'free / clear / unoccupied / undistracted', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'פָּנוּי', grammar: 'm. sg.' }, { vocalized: 'פְּנוּיָה', grammar: 'f. sg.' }],
      rich: { core: 'Free, clear, unoccupied, or mentally undistracted (passive participle of פ–נ–ה).', biblical: 'Rambam TT 1:5: “אֵין דַּעְתּוֹ פְּנוּיָה לִלְמֹד”; “וְיִלְמֹד בְּלֵב פָּנוּי”.', daily: ['זְמַן פָּנוּי — free time'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mutar': {
      id: 'lex.he.mutar', language: 'hebrew', headword: { vocalized: 'מֻתָּר' }, spellings: ['מותר'], partOfSpeech: 'adj', rootId: 'root.n-t-r',
      senses: [{ id: 'sense.mutar.permitted', gloss: 'halachically permitted / allowed (mutar)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מֻתָּר', grammar: 'm. sg.' }, { vocalized: 'מֻתֶּרֶת', grammar: 'f. sg.' }],
      rich: { core: 'Permitted or allowed under Halachah (Hof’al participle of נ–ת–ר, literally “untied / released”). Opposite of אָסוּר.', biblical: 'Rambam TT 1:7: in a place where it is customary to charge for Written Torah, “מֻתָּר” (it is permitted).', daily: ['מֻתָּר וְאָסוּר — permitted and forbidden'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.asur': {
      id: 'lex.he.asur', language: 'hebrew', headword: { vocalized: 'אָסוּר' }, partOfSpeech: 'adj', rootId: 'root.a-s-r',
      senses: [{ id: 'sense.asur.forbidden', gloss: 'halachically forbidden / prohibited (asur)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'אָסוּר', grammar: 'm. sg.' }, { vocalized: 'אֲסוּרָה', grammar: 'f. sg.' }],
      rich: { core: 'Forbidden or prohibited by Jewish law (Pa’al passive participle of א–ס–ר, literally “bound”). Opposite of מֻתָּר.', biblical: 'Rambam TT 1:7: charging for Oral Torah is “אָסוּר” (forbidden).', daily: ['אָסוּר מִן הַתּוֹרָה — Biblically prohibited'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.akhzari': {
      id: 'lex.he.akhzari', language: 'hebrew', headword: { vocalized: 'אַכְזָרִי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.akhzari.cruel', gloss: 'cruel / harsh / merciless', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אַכְזָרִי', grammar: 'm. sg.' }],
      rich: { core: 'Cruel, merciless, or harsh.', biblical: 'Jeremiah 30:14 & Rambam TT 2:2 (“מַכַּת אַכְזָרִי”).', daily: ['אַכְזָרִיּוּת — cruelty'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.arur': {
      id: 'lex.he.arur', language: 'hebrew', headword: { vocalized: 'אָרוּר' }, partOfSpeech: 'adj', rootId: 'root.a-r-r',
      senses: [{ id: 'sense.arur.cursed', gloss: 'cursed / accursed', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'אָרוּר', grammar: 'm. sg. passive part.' }],
      rich: { core: 'Cursed (passive participle of א–ר–ר; opposite of בָּרוּךְ “blessed”).', biblical: 'Jeremiah 48:10 (cited in TT 2:3): “אָרוּר עוֹשֶׂה מְלֶאכֶת ה׳ רְמִיָּה”.', daily: ['אָרוּר — cursed'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.raui': {
      id: 'lex.he.raui', language: 'hebrew', headword: { vocalized: 'רָאוּי' }, partOfSpeech: 'adj', rootId: 'root.r-a-h',
      senses: [{ id: 'sense.raui.worthy', gloss: 'fitting / worthy / proper / suitable', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'רָאוּי', grammar: 'm. sg.' }, { vocalized: 'רְאוּיָה', grammar: 'f. sg.' }],
      rich: { core: 'Fitting, appropriate, worthy, or deserving (passive participle of ר–א–ה, “seen to be right”).', biblical: 'Rambam TT 2:3: only a God-fearing, skilled teacher is “רָאוּי” to teach children.', daily: ['כָּרָאוּי — properly / as fitting'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mahir': {
      id: 'lex.he.mahir', language: 'hebrew', headword: { vocalized: 'מָהִיר' }, partOfSpeech: 'adj', rootId: 'root.m-h-r',
      senses: [
        { id: 'sense.mahir.skilled', gloss: 'skilled / fluent / quick / adept', domain: ['biblical', 'rabbinic'] },
        { id: 'sense.mahir.fast', gloss: 'fast / swift', domain: ['general'] }
      ],
      forms: [
        { vocalized: 'מָהִיר', grammar: 'm. sg. (skilled / quick)' },
        { vocalized: 'מְהֵרָה', grammar: 'adv. (speedily / quickly)' },
        { vocalized: 'בִּמְהֵרָה', grammar: 'adv. (speedily / soon)' }
      ],
      rich: { core: 'Skilled, fluent, and quick (from מ–ה–ר); adverbial forms מְהֵרָה / בִּמְהֵרָה mean “speedily / soon.”', biblical: 'Proverbs 22:29 (“אִישׁ מָהִיר בִּמְלַאכְתּוֹ”); Rambam TT 2:3 (“מָהִיר לִקְרוֹת וּלְדַקְדֵּק”); Birkat HaMazon (“בִּמְהֵרָה בְיָמֵינוּ”).', daily: ['מְהֵרָה — quickly / speedily'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzarikh': {
      id: 'lex.he.tzarikh', language: 'hebrew', headword: { vocalized: 'צָרִיךְ' }, partOfSpeech: 'adj', rootId: 'root.tz-r-k',
      senses: [{ id: 'sense.tzarikh.needs', gloss: 'needs / must / is required to', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'צָרִיךְ', grammar: 'm. sg.' },
        { vocalized: 'צְרִיכָה', grammar: 'f. sg.' },
        { vocalized: 'צְרִיכִים', grammar: 'm. pl.' }
      ],
      rich: { core: 'Needs to, must, or requires (from צ–ר–ך).', biblical: 'Rambam TT 1:12; Mesillat Yesharim Ch. 1: “וּלְמָה צָרִיךְ שֶׁיָּשִׂים מַבָּטוֹ”.', daily: ['צָרִיךְ לָדַעַת — one must know'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitzrikh': {
      id: 'lex.he.hitzrikh', language: 'hebrew', headword: { vocalized: 'לְהַצְרִיךְ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.tz-r-k',
      senses: [{ id: 'sense.hitzrikh.makeneed', gloss: 'to make dependent / cause to need', domain: ['liturgy', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהַצְרִיךְ', grammar: 'Hif’il infinitive' },
        { vocalized: 'תַּצְרִיכֵנוּ', grammar: 'future 2m. sg. + us (make us need)' }
      ],
      rich: { core: 'To cause someone to be needy or dependent (Hif’il of צ–ר–ך).', biblical: 'Birkat HaMazon 3rd blessing: “וְנָא אַל תַּצְרִיכֵנוּ... לֹא לִידֵי מַתְּנַת בָּשָׂר וָדָם”.', daily: ['צֹרֶךְ — need'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitztarekh': {
      id: 'lex.he.hitztarekh', language: 'hebrew', headword: { vocalized: 'לְהִצְטָרֵךְ' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.tz-r-k',
      senses: [{ id: 'sense.hitztarekh.needed', gloss: 'to be needed / required / necessary', domain: ['mussar', 'rabbinic'] }],
      forms: [{ vocalized: 'מִצְטָרֶכֶת', grammar: 'Hitpa’el part. f. sg. (that is needed)' }],
      rich: { core: 'To be necessary or required (Hitpa’el of צ–ר–ך with metathesis of צ and ט).', biblical: 'Mesillat Yesharim Ch. 1: “בַּהֲכָנָה הַמִּצְטָרֶכֶת” (“with the required preparation”).', daily: ['הֲכָנָה מִצְטָרֶכֶת — necessary preparation'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yakhol': {
      id: 'lex.he.yakhol', language: 'hebrew', headword: { vocalized: 'יָכוֹל' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.y-k-l',
      senses: [{ id: 'sense.yakhol.can', gloss: 'can / is able / has legal authority to', domain: ['general', 'halachah'] }],
      forms: [
        { vocalized: 'יָכוֹל', grammar: 'm. sg. (can)' },
        { vocalized: 'יְכוֹלָה', grammar: 'f. sg.' },
        { vocalized: 'יְכוֹלִים', grammar: 'm. pl.' },
        { vocalized: 'יְכוֹלִין', grammar: 'm. pl. (Rabbinic)' },
        { vocalized: 'יוּכַל', grammar: 'future 3m. sg. (will be able)' }
      ],
      rich: { core: 'To be able, capable, or legally empowered (from י–כ–ל).', biblical: 'Rambam TT 2:7 (“אֵין שְׁכֵנָיו יְכוֹלִין לִמְחוֹת”); Mesillat Yesharim Ch. 1 (“שֶׁיְּכוֹלִים לְהִמָּצֵא”, “יוּכַל הָאָדָם”).', daily: ['אֲנִי יָכוֹל — I can'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.male': {
      id: 'lex.he.male', language: 'hebrew', headword: { vocalized: 'מָלֵא' }, partOfSpeech: 'adj', rootId: 'root.m-l-a',
      senses: [{ id: 'sense.male.full', gloss: 'full / abundant / brimming', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מָלֵא', grammar: 'm. sg.' }, { vocalized: 'מְלֵאָה', grammar: 'f. sg.' }],
      rich: { core: 'Full, abundant, or overflowing (from מ–ל–א).', biblical: 'Birkat HaMazon 3rd blessing: “לְיָדְךָ הַמְּלֵאָה הַפְּתוּחָה הַקְּדוֹשָׁה וְהָרְחָבָה”.', daily: ['בִּמְלוֹאוֹ — in full'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.rachav': {
      id: 'lex.he.rachav', language: 'hebrew', headword: { vocalized: 'רָחָב' }, partOfSpeech: 'adj', rootId: 'root.r-ch-v',
      senses: [{ id: 'sense.rachav.spacious', gloss: 'wide / spacious / generous / open-handed', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'רָחָב', grammar: 'm. sg.' }, { vocalized: 'רְחָבָה', grammar: 'f. sg.' }],
      rich: { core: 'Wide, spacious, or generous (from ר–ח–ב).', biblical: 'Birkat HaMazon: “אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה”; “יָדְךָ... וְהָרְחָבָה”.', daily: ['יָד רְחָבָה — generous hand'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tamim': {
      id: 'lex.he.tamim', language: 'hebrew', headword: { vocalized: 'תָּמִים' }, partOfSpeech: 'adj', rootId: 'root.t-m-m',
      senses: [{ id: 'sense.tamim.pure', gloss: 'complete / wholehearted / sincere / pure', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'תָּמִים', grammar: 'm. sg.' }, { vocalized: 'תְּמִימָה', grammar: 'f. sg.' }],
      rich: { core: 'Complete, unblemished, sincere, and wholehearted (from ת–מ–ם).', biblical: 'Deut. 18:13 (“תָּמִים תִּהְיֶה עִם ה׳”); Mesillat Yesharim Ch. 1 (“הָעֲבוֹדָה הַתְּמִימָה”).', daily: ['תָּמִים — sincere / wholehearted'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.amiti': {
      id: 'lex.he.amiti', language: 'hebrew', headword: { vocalized: 'אֲמִתִּי' }, spellings: ['אמיתי'], partOfSpeech: 'adj', rootId: 'root.a-m-n.1',
      senses: [{ id: 'sense.amiti.true', gloss: 'true / genuine / authentic', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'אֲמִתִּי', grammar: 'm. sg.' }, { vocalized: 'אֲמִתִּית', grammar: 'f. sg.' }],
      rich: { core: 'True, real, genuine, and authentic (from אֱמֶת, root א–מ–ן I).', biblical: 'Mesillat Yesharim Ch. 1: “הַתַּעֲנוּג הָאֲמִתִּי”; “הַשְּׁלֵמוּת הָאֲמִתִּי”.', daily: ['חָבֵר אֲמִתִּי — a true friend'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chafetz.desire': {
      id: 'lex.he.chafetz.desire', language: 'hebrew', headword: { vocalized: 'חָפֵץ' }, partOfSpeech: 'adj', rootId: 'root.ch-p-tz',
      senses: [{ id: 'sense.chafetz.desires', gloss: 'desires / delights in / wishes', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'חָפֵץ', grammar: 'm. sg. (kamatz — distinct from noun חֵפֶץ)' }],
      rich: { core: 'Desiring, willing, or delighting in (stative verb/adj. from ח–פ–ץ; distinct from noun חֵפֶץ “desire / object”).', biblical: 'Isaiah 42:21 (cited in TT 2:7): “ה׳ חָפֵץ לְמַעַן צִדְקוֹ” (“Hashem desired for the sake of His righteousness”).', daily: ['חָפֵץ חַיִּים — one who desires life'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Verbs ---
    'lex.he.hayah': {
      id: 'lex.he.hayah', language: 'hebrew', headword: { vocalized: 'לִהְיוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.h-y-h',
      senses: [{ id: 'sense.hayah.be', gloss: 'to be / exist / become / happen', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִהְיוֹת', grammar: 'Pa’al infinitive' },
        { vocalized: 'הָיָה', grammar: 'past 3m. sg. (was)' },
        { vocalized: 'הָיְתָה', grammar: 'past 3f. sg.' },
        { vocalized: 'הָיוּ', grammar: 'past 3pl. (were)' },
        { vocalized: 'יִהְיֶה', grammar: 'future 3m. sg. (will be)' },
        { vocalized: 'יִהְיוּ', grammar: 'future 3pl.' }
      ],
      rich: { core: 'The verb “to be / become / exist” (root ה–י–ה).', biblical: 'Used in every chapter of Rambam, Tanach, and Mesillat Yesharim.', daily: ['יִהְיֶה טוֹב — it will be good'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.amar': {
      id: 'lex.he.amar', language: 'hebrew', headword: { vocalized: 'לֹאמַר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-m-r',
      senses: [{ id: 'sense.amar.say', gloss: 'to say / state / declare', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'לֹאמַר', grammar: 'Pa’al infinitive' },
        { vocalized: 'אָמַר', grammar: 'past 3m. sg.' },
        { vocalized: 'אָמְרוּ', grammar: 'past 3pl. (they said)' },
        { vocalized: 'אוֹמֵר', grammar: 'present m. sg.' },
        { vocalized: 'אָמוּר', grammar: 'passive part. m. sg. (said / stated)' },
        { vocalized: 'כָּאָמוּר', grammar: 'as it is stated (in Scripture)' },
        { vocalized: 'אֲמוּרִים', grammar: 'passive part. m. pl. (are said / apply)' },
        { vocalized: 'נֶאֱמַר', grammar: 'Nif’al past (it is said in Scripture)' },
        { vocalized: 'שֶׁנֶּאֱמַר', grammar: 'as it is stated (in Scripture)' }
      ],
      rich: { core: 'To say or state (root א–מ–ר). In Rabbinic Hebrew, שֶׁנֶּאֱמַר and כָּאָמוּר introduce a Scriptural proof-text.', biblical: 'Rambam TT 1:1–2 (“שֶׁנֶּאֱמַר”); Birkat HaMazon (“כָּאָמוּר”); TT 2:6 (“בַּמֶּה דְּבָרִים אֲמוּרִים”).', daily: ['אָמְרוּ חֲזַ״ל — our Sages said'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dibber': {
      id: 'lex.he.dibber', language: 'hebrew', headword: { vocalized: 'לְדַבֵּר' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.d-b-r',
      senses: [{ id: 'sense.dibber.speak', gloss: 'to speak / talk / discuss', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לְדַבֵּר', grammar: 'Pi’el infinitive (to speak)' },
        { vocalized: 'דִּבֵּר', grammar: 'past 3m. sg.' },
        { vocalized: 'מְדַבֵּר', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To speak or converse (Pi’el of ד–ב–ר, sharing a root with דָּבָר “word / matter”).', biblical: 'Deut. 11:19 (“לְדַבֵּר בָּם”); TT 1:6 (“מִשֶּׁיַּתְחִיל הַתִּינוֹק לְדַבֵּר”).', daily: ['לְדַבֵּר עִבְרִית — to speak Hebrew'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.asah': {
      id: 'lex.he.asah', language: 'hebrew', headword: { vocalized: 'לַעֲשׂוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-s-h',
      senses: [{ id: 'sense.asah.do', gloss: 'to do / make / perform / fulfill', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לַעֲשׂוֹת', grammar: 'Pa’al infinitive' },
        { vocalized: 'לַעֲשֹׂתָם', grammar: 'to do/perform them (defective)' },
        { vocalized: 'לַעֲשׂוֹתָם', grammar: 'to perform them' },
        { vocalized: 'לַעֲשׂוֹתוֹ', grammar: 'to do it' },
        { vocalized: 'עָשָׂה', grammar: 'past 3m. sg. (did / performed)' },
        { vocalized: 'עוֹשֶׂה', grammar: 'present m. sg. (does / makes)' },
        { vocalized: 'עוֹשִׂים', grammar: 'present m. pl.' },
        { vocalized: 'לְהֵעָשׂוֹת', grammar: 'Nif’al inf. (to become / be made)' }
      ],
      rich: { core: 'To do, make, act, or perform a mitzvah (Pa’al of ע–שׂ–ה).', biblical: 'Rambam TT 1:13 (“אֵינוֹ דּוֹמֶה הַמְּצֻוֶּה וְעוֹשֶׂה...”); Mesillat Yesharim Ch. 1 (“הַיּוֹם לַעֲשׂוֹתָם”).', daily: ['לַעֲשׂוֹת מִצְוָה — to do a mitzvah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.natan': {
      id: 'lex.he.natan', language: 'hebrew', headword: { vocalized: 'לָתֵת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-t-n',
      senses: [{ id: 'sense.natan.give', gloss: 'to give / grant / bestow / place', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָתֵת', grammar: 'Pa’al infinitive' },
        { vocalized: 'נָתַן', grammar: 'past 3m. sg. (gave)' },
        { vocalized: 'נוֹתֵן', grammar: 'present m. sg. (gives)' },
        { vocalized: 'יִתֵּן', grammar: 'future 3m. sg.' }
      ],
      rich: { core: 'To give, grant, or place (root נ–ת–ן, whose initial and final נ drop in the infinitive לָתֵת).', biblical: 'Birkat HaMazon: “נוֹתֵן לֶחֶם לְכָל בָּשָׂר”; “הָאָרֶץ הַטּוֹבָה אֲשֶׁר נָתַן לָךְ”.', daily: ['נוֹתֵן לֶחֶם — Who gives bread'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ba': {
      id: 'lex.he.ba', language: 'hebrew', headword: { vocalized: 'לָבוֹא' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.b-w-a',
      senses: [
        { id: 'sense.ba.come', gloss: 'to come / arrive / enter', domain: ['general', 'biblical'] },
        { id: 'sense.ba.coming', gloss: 'coming / next (הַבָּא — e.g., הָעוֹלָם הַבָּא)', domain: ['rabbinic', 'general'] }
      ],
      forms: [
        { vocalized: 'לָבוֹא', grammar: 'Pa’al infinitive' },
        { vocalized: 'בָּא', grammar: 'past/pres. 3m. sg. (came / coming)' },
        { vocalized: 'בָּאִים', grammar: 'present m. pl. (coming)' },
        { vocalized: 'בָּאוֹת', grammar: 'present f. pl. (coming)' },
        { vocalized: 'יָבוֹאוּ', grammar: 'future 3pl. (will come)' }
      ],
      rich: { core: 'To come, enter, or arrive (Pa’al of ב–ו–א).', biblical: 'Mesillat Yesharim Ch. 1 (“הָעוֹלָם הַבָּא”); Rambam TT 2:4 (“אִמּוֹתֵיהֶם הַבָּאוֹת”, “אֲבוֹתֵיהֶם שֶׁהֵם בָּאִים”).', daily: ['בָּרוּךְ הַבָּא — welcome!'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hevi': {
      id: 'lex.he.hevi', language: 'hebrew', headword: { vocalized: 'לְהָבִיא' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.b-w-a',
      senses: [{ id: 'sense.hevi.bring', gloss: 'to bring / cause to come / lead to', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהָבִיא', grammar: 'Hif’il infinitive' },
        { vocalized: 'מֵבִיא', grammar: 'present m. sg. (brings / leads to)' },
        { vocalized: 'הֵבִיא', grammar: 'past 3m. sg.' }
      ],
      rich: { core: 'To bring or lead toward a result (Hif’il of ב–ו–א, distinct from Pa’al לָבוֹא “to come”).', biblical: 'Rambam TT 1:3: “שֶׁהַתַּלְמוּד מֵבִיא לִידֵי מַעֲשֶׂה” (“for study leads to deed”).', daily: ['מֵבִיא לִידֵי — leads to'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shama': {
      id: 'lex.he.shama', language: 'hebrew', headword: { vocalized: 'לִשְׁמֹעַ' }, spellings: ['לשמוע'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-m-a',
      senses: [{ id: 'sense.shama.hear', gloss: 'to hear / listen / heed / understand', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִשְׁמֹעַ', grammar: 'Pa’al infinitive' },
        { vocalized: 'שְׁמַע', grammar: 'imperative m. sg. (Hear! / Shema)' },
        { vocalized: 'שָׁמַע', grammar: 'past 3m. sg.' },
        { vocalized: 'שׁוֹמֵעַ', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To hear, listen attentively, obey, or understand (root שׁ–מ–ע).', biblical: 'Deut. 6:4 (“שְׁמַע יִשְׂרָאֵל”) — one of the first two verses a father teaches his child (Rambam TT 1:6).', daily: ['שְׁמַע יִשְׂרָאֵל — Hear, O Israel'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tzivah': {
      id: 'lex.he.tzivah', language: 'hebrew', headword: { vocalized: 'לְצַוּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.tz-v-h',
      senses: [{ id: 'sense.tzivah.command', gloss: 'to command / instruct / ordain', domain: ['biblical', 'halachah', 'general'] }],
      forms: [
        { vocalized: 'לְצַוּוֹת', grammar: 'Pi’el infinitive' },
        { vocalized: 'צִוָּה', grammar: 'past 3m. sg. (commanded)' },
        { vocalized: 'צִוַּנִי', grammar: 'past 3m. sg. + me (commanded me)' },
        { vocalized: 'צִוָּנוּ', grammar: 'past 3m. sg. + us (commanded us)' },
        { vocalized: 'מְצַוֶּה', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To command or direct (Pi’el of צ–ו–ה, sharing root with מִצְוָה).', biblical: 'Deut. 33:4 (“תּוֹרָה צִוָּה לָנוּ מֹשֶׁה”); Mesillat Yesharim Ch. 1 (“הַמִּצְווֹת אֲשֶׁר צִוָּנוּ הָאֵל”).', daily: ['אֲשֶׁר קִדְּשָׁנוּ בְּמִצְווֹתָיו וְצִוָּנוּ — Who sanctified us and commanded us'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.metzuveh': {
      id: 'lex.he.metzuveh', language: 'hebrew', headword: { vocalized: 'מְצֻוֶּה' }, spellings: ['מצווה'], partOfSpeech: 'adj', rootId: 'root.tz-v-h',
      senses: [{ id: 'sense.metzuveh.commanded', gloss: 'commanded / one who is obligated by a commandment', domain: ['halachah', 'rabbinic'] }],
      forms: [
        { vocalized: 'מְצֻוֶּה', grammar: 'Pu’al part. m. sg. (one who is commanded — NOT noun “the mitzvah”!)' },
        { vocalized: 'נִצְטַוָּת', grammar: 'Hitpa’el past 3f. sg. (she was commanded)' },
        { vocalized: 'נִצְטַוָּה', grammar: 'Hitpa’el past 3m. sg. (he was commanded)' }
      ],
      rich: { core: 'One who is commanded/obligated (Pu’al/Hitpa’el of צ–ו–ה). Distinct from the noun מִצְוָה (“a commandment”).', biblical: 'Kiddushin 31a & Rambam TT 1:13: “שֶׁאֵינוֹ דּוֹמֶה מִי שֶׁהוּא מְצֻוֶּה וְעוֹשֶׂה לְמִי שֶׁאֵינוֹ מְצֻוֶּה וְעוֹשֶׂה” (one who is commanded and fulfills is greater than one not commanded).', daily: ['מְצֻוֶּה וְעוֹשֶׂה — commanded and performing'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hodia': {
      id: 'lex.he.hodia', language: 'hebrew', headword: { vocalized: 'לְהוֹדִיעַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.y-d-a',
      senses: [{ id: 'sense.hodia.inform', gloss: 'to make known / inform / teach', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [
        { vocalized: 'לְהוֹדִיעַ', grammar: 'Hif’il infinitive' },
        { vocalized: 'הוֹדַעְתָּם', grammar: 'past 2m. sg. + them (make them known)' },
        { vocalized: 'הוֹדַעְתָּנוּ', grammar: 'past 2m. sg. + us (You made known to us)' }
      ],
      rich: { core: 'To make known, announce, or transmit knowledge (Hif’il of י–ד–ע).', biblical: 'Deut. 4:9 (“וְהוֹדַעְתָּם לְבָנֶיךָ”); Birkat HaMazon 2nd blessing (“חֻקֵּי רְצוֹנְךָ שֶׁהוֹדַעְתָּנוּ”).', daily: ['הוֹדָעָה — announcement / message'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shinen': {
      id: 'lex.he.shinen', language: 'hebrew', headword: { vocalized: 'לְשַׁנֵּן' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.sh-n-n',
      senses: [{ id: 'sense.shinen.teachdiligently', gloss: 'to teach diligently / impress sharply / review repeatedly', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'לְשַׁנֵּן', grammar: 'Pi’el infinitive' }, { vocalized: 'שִׁנַּנְתָּם', grammar: 'past 2m. sg. + them (teach them diligently)' }],
      rich: { core: 'To teach so sharply and clearly that words are fluent on the tongue (Pi’el of שׁ–נ–ן, to sharpen).', biblical: 'Deut. 6:7 (cited in TT 1:2): “וְשִׁנַּנְתָּם לְבָנֶיךָ”.', daily: ['לְשַׁנֵּן — to drill / memorize sharply'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sakhar.hire': {
      id: 'lex.he.sakhar.hire', language: 'hebrew', headword: { vocalized: 'לִשְׂכֹּר' }, spellings: ['לשכור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-k-r',
      senses: [{ id: 'sense.sakhar.hire', gloss: 'to hire / employ / rent', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'לִשְׂכֹּר', grammar: 'Pa’al infinitive (to hire)' }, { vocalized: 'שָׂכַר', grammar: 'past 3m. sg.' }],
      rich: { core: 'To hire a worker/teacher or rent property (Pa’al verb from שׂ–כ–ר, distinct from noun שָׂכָר “wage / reward”).', biblical: 'Rambam TT 1:3: a father who cannot teach his son himself is obligated “לִשְׂכֹּר לוֹ מְלַמֵּד” (to hire a teacher for him).', daily: ['לִשְׂכֹּר דִּירָה — to rent an apartment'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hikir': {
      id: 'lex.he.hikir', language: 'hebrew', headword: { vocalized: 'לְהַכִּיר' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-k-r',
      senses: [{ id: 'sense.hikir.recognize', gloss: 'to recognize / understand / become aware of', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהַכִּיר', grammar: 'Hif’il infinitive' }, { vocalized: 'יַכִּיר', grammar: 'future 3m. sg. (understands/recognizes)' }],
      rich: { core: 'To recognize, discern, or come to realize (Hif’il of נ–כ–ר).', biblical: 'Rambam TT 1:3: “כְּשֶׁיַּכִּיר” (once he reaches understanding and recognizes his own obligation).', daily: ['הַכָּרַת הַטּוֹב — gratitude (recognizing the good)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shamar': {
      id: 'lex.he.shamar', language: 'hebrew', headword: { vocalized: 'לִשְׁמֹר' }, spellings: ['לשמור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-m-r',
      senses: [{ id: 'sense.shamar.guard', gloss: 'to guard / keep / observe (mitzvot)', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִשְׁמֹר', grammar: 'Pa’al infinitive' },
        { vocalized: 'שְׁמַרְתֶּם', grammar: 'past 2m. pl. (you shall observe)' },
        { vocalized: 'שׁוֹמֵר', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To guard, protect, watch over, or observe Torah commandments (root שׁ–מ–ר).', biblical: 'Deut. 5:1 (cited in TT 1:3): “וּלְמַדְתֶּם אֹתָם וּשְׁמַרְתֶּם לַעֲשֹׂתָם”.', daily: ['לִשְׁמֹר שַׁבָּת — to observe Shabbat'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.matza': {
      id: 'lex.he.matza', language: 'hebrew', headword: { vocalized: 'לִמְצֹא' }, spellings: ['למצוא'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-tz-a',
      senses: [{ id: 'sense.matza.find', gloss: 'to find / discover / obtain', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִמְצֹא', grammar: 'Pa’al infinitive' },
        { vocalized: 'מוֹצֵא', grammar: 'present m. sg. (finds)' },
        { vocalized: 'מָצָא', grammar: 'past 3m. sg.' }
      ],
      rich: { core: 'To find, discover, or acquire (Pa’al of מ–צ–א).', biblical: 'Rambam TT 1:3 (“לֹא מוֹצֵא מִי שֶׁיְּלַמְּדוֹ”).', daily: ['מָצָא חֵן — found favor'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nimtza': {
      id: 'lex.he.nimtza', language: 'hebrew', headword: { vocalized: 'לְהִמָּצֵא' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.m-tz-a',
      senses: [{ id: 'sense.nimtza.exist', gloss: 'to be found / exist / be present', domain: ['general', 'mussar', 'biblical'] }],
      forms: [{ vocalized: 'לְהִמָּצֵא', grammar: 'Nif’al infinitive' }, { vocalized: 'נִמְצָא', grammar: 'past/pres. m. sg.' }],
      rich: { core: 'To be found or exist (Nif’al of מ–צ–א).', biblical: 'Mesillat Yesharim Ch. 1: “הַגָּדוֹל מִכָּל הָעִדּוּנִים שֶׁיְּכוֹלִים לְהִמָּצֵא” (the greatest delight that can possibly exist).', daily: ['מְצִיאוּת — reality / existence'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.ratzah': {
      id: 'lex.he.ratzah', language: 'hebrew', headword: { vocalized: 'לִרְצוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.r-tz-h',
      senses: [{ id: 'sense.ratzah.want', gloss: 'to want / desire / be willing', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִרְצוֹת', grammar: 'Pa’al infinitive' }, { vocalized: 'רוֹצֶה', grammar: 'present m. sg.' }, { vocalized: 'רָצָה', grammar: 'past 3m. sg.' }],
      rich: { core: 'To want, desire, or be pleased with (root ר–צ–ה).', biblical: 'Rambam TT 1:3: “אִם רוֹצֶה לִלְמֹד”.', daily: ['בְּרָצוֹן — willingly / gladly'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hiskil': {
      id: 'lex.he.hiskil', language: 'hebrew', headword: { vocalized: 'לְהַשְׂכִּיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.s-k-l',
      senses: [{ id: 'sense.hiskil.insight', gloss: 'to gain insight / comprehend deeply / be intellectually sharp', domain: ['biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהַשְׂכִּיל', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַשְׂכִּיל', grammar: 'present m. sg. (insightful / wise)' },
        { vocalized: 'יַשְׂכִּיל', grammar: 'future 3m. sg. (comprehends wisely)' }
      ],
      rich: { core: 'To understand deeply, grasp intellectual implications, or act wisely (Hif’il of שׂ–כ–ל).', biblical: 'Rambam TT 1:3 (“נָבוֹן וּמַשְׂכִּיל”) & TT 1:11 (“יָבִין וְיַשְׂכִּיל אַחֲרִית דָּבָר מֵרֵאשִׁיתוֹ”).', daily: ['שֵׂכֶל — intellect / common sense'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nasa': {
      id: 'lex.he.nasa', language: 'hebrew', headword: { vocalized: 'לָשֵׂאת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-s-a',
      senses: [
        { id: 'sense.nasa.marry', gloss: 'to marry (a wife: נָשָׂא אִשָּׁה)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.nasa.carry', gloss: 'to lift / carry / bear', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'לָשֵׂאת', grammar: 'Pa’al infinitive' },
        { vocalized: 'נָשָׂא', grammar: 'past 3m. sg. (married / carried)' },
        { vocalized: 'יִשָּׂא', grammar: 'future 3m. sg. (will marry / carry)' }
      ],
      rich: { core: 'To lift or carry; with אִשָּׁה (“נָשָׂא אִשָּׁה”), means “to marry a wife” (root נ–שׂ–א).', biblical: 'Rambam TT 1:5: “יִלְמֹד תּוֹרָה וְאַחַר כָּךְ יִשָּׂא אִשָּׁה”.', daily: ['נִשּׂוּאִין — marriage'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitgaber': {
      id: 'lex.he.hitgaber', language: 'hebrew', headword: { vocalized: 'לְהִתְגַּבֵּר' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.g-v-r',
      senses: [{ id: 'sense.hitgaber.overcome', gloss: 'to grow strong / overpower / prevail over', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לְהִתְגַּבֵּר', grammar: 'Hitpa’el infinitive' }, { vocalized: 'מִתְגַּבֵּר', grammar: 'present m. sg. (overcomes)' }],
      rich: { core: 'To surge in strength, overpower, or prevail (Hitpa’el of ג–ב–ר).', biblical: 'Rambam TT 1:5: “אִם יִצְרוֹ מִתְגַּבֵּר עָלָיו” (if his inclination overpowers him).', daily: ['לְהִתְגַּבֵּר עַל קֹשִׁי — to overcome a difficulty'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitchil': {
      id: 'lex.he.hitchil', language: 'hebrew', headword: { vocalized: 'לְהַתְחִיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.t-ch-l',
      senses: [{ id: 'sense.hitchil.begin', gloss: 'to begin / start / commence', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהַתְחִיל', grammar: 'Hif’il infinitive' }, { vocalized: 'יַתְחִיל', grammar: 'future 3m. sg. (begins)' }],
      rich: { core: 'To begin or start (Rabbinic Hif’il verb related to תְּחִלָּה).', biblical: 'Rambam TT 1:6: “מִשֶּׁיַּתְחִיל הַתִּינוֹק לְדַבֵּר” (“as soon as the child begins to speak”).', daily: ['הַתְחָלָה — beginning'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.holikh': {
      id: 'lex.he.holikh', language: 'hebrew', headword: { vocalized: 'לְהוֹלִיךְ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.h-l-k',
      senses: [{ id: 'sense.holikh.lead', gloss: 'to bring / lead / escort / take along', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהוֹלִיךְ', grammar: 'Hif’il infinitive' },
        { vocalized: 'מוֹלִיכוֹ', grammar: 'brings/takes him' },
        { vocalized: 'מוֹלִיכִין', grammar: 'present m. pl. (Rabbinic: bring/lead)' },
        { vocalized: 'מוֹלִיכִים', grammar: 'present m. pl.' }
      ],
      rich: { core: 'To lead, escort, or bring someone somewhere (Hif’il of ה–ל–ך “to walk”).', biblical: 'Rambam TT 1:6 (“וּמוֹלִיכוֹ אֵצֶל מְלַמֵּד”) & TT 2:6 (“מוֹלִיכִין הַקָּטָן מִמְּלַמֵּד לִמְלַמֵּד”).', daily: ['הֲלָכָה — Halachah (the path to walk)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nahag': {
      id: 'lex.he.nahag', language: 'hebrew', headword: { vocalized: 'לִנְהֹג' }, spellings: ['לנהוג'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-h-g',
      senses: [{ id: 'sense.nahag.custom', gloss: 'to be accustomed / follow a practice / conduct oneself', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'לִנְהֹג', grammar: 'Pa’al infinitive' }, { vocalized: 'נָהֲגוּ', grammar: 'past 3pl. (they are accustomed)' }],
      rich: { core: 'To practice as custom, conduct oneself, or lead/drive (root נ–ה–ג, related to מִנְהָג “custom”).', biblical: 'Rambam TT 1:7: “מָקוֹם שֶׁנָּהֲגוּ לְלַמֵּד תּוֹרָה שֶׁבִּכְתָב בְּשָׂכָר”.', daily: ['מִנְהָג — Jewish custom'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.raah': {
      id: 'lex.he.raah', language: 'hebrew', headword: { vocalized: 'לִרְאוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.r-a-h',
      senses: [{ id: 'sense.raah.see', gloss: 'to see / perceive / realize / behold', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִרְאוֹת', grammar: 'Pa’al infinitive' },
        { vocalized: 'רְאֵה', grammar: 'imperative m. sg. (See! / Behold!)' },
        { vocalized: 'רָאָה', grammar: 'past 3m. sg.' },
        { vocalized: 'תִּרְאֶה', grammar: 'future 2m. sg. (you will see)' }
      ],
      rich: { core: 'To see visually or perceive intellectually (root ר–א–ה).', biblical: 'Deut. 4:5 (cited in TT 1:7: “רְאֵה לִמַּדְתִּי אֶתְכֶם”); Mesillat Yesharim Ch. 1 (“תִּרְאֶה כִּי הַשְּׁלֵמוּת הָאֲמִתִּי”).', daily: ['תִּרְאֶה — you will see'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tashash': {
      id: 'lex.he.tashash', language: 'hebrew', headword: { vocalized: 'לִתְשֹׁשׁ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.t-sh-sh',
      senses: [{ id: 'sense.tashash.weaken', gloss: 'to grow weak / become feeble / lose strength', domain: ['rabbinic'] }],
      forms: [{ vocalized: 'תָּשַׁשׁ', grammar: 'past 3m. sg. (weakened)' }],
      rich: { core: 'To weaken or grow physically exhausted (Rabbinic verb, root ת–שׁ–שׁ).', biblical: 'Rambam TT 1:8: “זָקֵן גָּדוֹל שֶׁתָּשַׁשׁ כֹּחוֹ” (“a very elderly man whose strength has waned”).', daily: ['תָּשׁוּשׁ — exhausted / weak'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chizer': {
      id: 'lex.he.chizer', language: 'hebrew', headword: { vocalized: 'לְחַזֵּר' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-z-r',
      senses: [{ id: 'sense.chizer.goaround', gloss: 'to go around / make the rounds (e.g., begging door to door)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'לְחַזֵּר', grammar: 'Pi’el infinitive' }, { vocalized: 'מְחַזֵּר', grammar: 'present m. sg.' }],
      rich: { core: 'To go around repeatedly seeking something (Pi’el of ח–ז–ר; “מְחַזֵּר עַל הַפְּתָחִים” = going door to door for charity).', biblical: 'Rambam TT 1:8: even a beggar going from door to door must fix a time for Torah.', daily: ['לַחֲזֹר — to return / review'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hagah': {
      id: 'lex.he.hagah', language: 'hebrew', headword: { vocalized: 'לַהֲגוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.h-g-h',
      senses: [{ id: 'sense.hagah.meditate', gloss: 'to meditate / study softly / murmur words of Torah', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'לַהֲגוֹת', grammar: 'Pa’al infinitive' }, { vocalized: 'הָגִיתָ', grammar: 'past 2m. sg. (you shall meditate)' }],
      rich: { core: 'To study aloud softly, ponder, and meditate continually (root ה–ג–ה).', biblical: 'Joshua 1:8 (cited in TT 1:8): “וְהָגִיתָ בּוֹ יוֹמָם וָלַיְלָה”.', daily: ['הָגוּת — deep thought / philosophy'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chatav': {
      id: 'lex.he.chatav', language: 'hebrew', headword: { vocalized: 'לַחְטֹב' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-t-v',
      senses: [{ id: 'sense.chatav.chop', gloss: 'to chop / hew (wood)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'לַחְטֹב', grammar: 'Pa’al infinitive' }, { vocalized: 'חוֹטְבֵי', grammar: 'part. construct pl. (choppers of)' }],
      rich: { core: 'To chop or hew wood (root ח–ט–ב).', biblical: 'Rambam TT 1:9: “חוֹטְבֵי עֵצִים” (woodchoppers — alluding to Hillel the Elder).', daily: ['חוֹטֵב עֵצִים — woodcutter'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shaav': {
      id: 'lex.he.shaav', language: 'hebrew', headword: { vocalized: 'לִשְׁאֹב' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-a-v',
      senses: [{ id: 'sense.shaav.draw', gloss: 'to draw (water)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'לִשְׁאֹב', grammar: 'Pa’al infinitive' }, { vocalized: 'שׁוֹאֲבֵי', grammar: 'part. construct pl. (drawers of)' }],
      rich: { core: 'To draw water from a well (root שׁ–א–ב).', biblical: 'Rambam TT 1:9: “שׁוֹאֲבֵי מַיִם” (water-drawers).', daily: ['שִׂמְחַת בֵּית הַשּׁוֹאֵבָה — Water-Drawing Celebration'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.heetik': {
      id: 'lex.he.heetik', language: 'hebrew', headword: { vocalized: 'לְהַעְתִּיק' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.a-t-k',
      senses: [
        { id: 'sense.heetik.transmit', gloss: 'to transmit / hand down (Oral Tradition)', domain: ['rabbinic'] },
        { id: 'sense.heetik.copy', gloss: 'to copy / move / translate', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'לְהַעְתִּיק', grammar: 'Hif’il infinitive' }, { vocalized: 'מַעְתִּיקֵי', grammar: 'part. construct pl. (transmitters of)' }],
      rich: { core: 'To transmit faithfully from generation to generation (in Rambam: מַעְתִּיקֵי הַשְּׁמוּעָה), or to copy/relocate (Hif’il of ע–ת–ק).', biblical: 'Rambam TT 1:9: “מִכְּלַל מַעְתִּיקֵי הַשְּׁמוּעָה אִישׁ מִפִּי אִישׁ מִפִּי מֹשֶׁה רַבֵּנוּ”.', daily: ['הַעְתָּקָה — copying / transmission'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sar': {
      id: 'lex.he.sar', language: 'hebrew', headword: { vocalized: 'לָסוּר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-w-r',
      senses: [{ id: 'sense.sar.depart', gloss: 'to turn aside / depart / fade away', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'לָסוּר', grammar: 'Pa’al infinitive' }, { vocalized: 'יָסוּרוּ', grammar: 'future 3pl. (they will depart)' }],
      rich: { core: 'To turn aside, depart, or vanish (root ס–ו–ר).', biblical: 'Deut. 4:9 (cited in TT 1:10): “וּפֶן יָסוּרוּ מִלְּבָבְךָ” (“lest they depart from your heart”).', daily: ['סוּר מֵרָע וַעֲשֵׂה טוֹב — turn from evil and do good'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yatza': {
      id: 'lex.he.yatza', language: 'hebrew', headword: { vocalized: 'לָצֵאת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.y-tz-a',
      senses: [{ id: 'sense.yatza.goout', gloss: 'to go out / leave / exit', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לָצֵאת', grammar: 'Pa’al infinitive' }, { vocalized: 'יוֹצֵא', grammar: 'present m. sg. (goes out)' }, { vocalized: 'יָצָא', grammar: 'past 3m. sg.' }],
      rich: { core: 'To go out, leave, or fulfill an obligation (Pa’al of י–צ–א).', biblical: 'Rambam TT 2:3: a teacher who “מֵנִיחַ הַתִּינוֹקוֹת וְיוֹצֵא” (leaves the children and goes out).', daily: ['יְצִיאַת מִצְרַיִם — the Exodus from Egypt'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hotzi': {
      id: 'lex.he.hotzi', language: 'hebrew', headword: { vocalized: 'לְהוֹצִיא' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.y-tz-a',
      senses: [
        { id: 'sense.hotzi.bringout', gloss: 'to bring out / deliver / extract', domain: ['general', 'biblical', 'liturgy'] },
        { id: 'sense.hotzi.deduce', gloss: 'to deduce / infer (a law from another)', domain: ['rabbinic', 'halachah'] }
      ],
      forms: [
        { vocalized: 'לְהוֹצִיא', grammar: 'Hif’il infinitive' },
        { vocalized: 'יוֹצִיא', grammar: 'future 3m. sg. (will deduce / bring out)' },
        { vocalized: 'הוֹצֵאתָנוּ', grammar: 'past 2m. sg. + us (You brought us out)' }
      ],
      rich: { core: 'To bring forth, deliver from Egypt, or logically deduce one principle from another (Hif’il of י–צ–א).', biblical: 'Rambam TT 1:11 (“וְיוֹצִיא דָּבָר מִדָּבָר”); Birkat HaMazon 2nd blessing (“שֶׁהוֹצֵאתָנוּ מֵאֶרֶץ מִצְרַיִם”).', daily: ['הַמּוֹצִיא לֶחֶם — Who brings forth bread'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.damah': {
      id: 'lex.he.damah', language: 'hebrew', headword: { vocalized: 'לִדְמוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.d-m-h',
      senses: [{ id: 'sense.damah.resemble', gloss: 'to resemble / be similar to / be comparable to', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לִדְמוֹת', grammar: 'Pa’al infinitive' }, { vocalized: 'דּוֹמֶה', grammar: 'present m. sg. (similar to / resembles)' }],
      rich: { core: 'To resemble or be analogous to (Pa’al of ד–מ–ה; distinct from Pi’el לְדַמּוֹת “to compare”).', biblical: 'Mesillat Yesharim Ch. 1: “הָעוֹלָם הַזֶּה דּוֹמֶה לִפְרוֹזְדוֹר”.', daily: ['דּוֹמֶה לְ... — similar to...'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dimah': {
      id: 'lex.he.dimah', language: 'hebrew', headword: { vocalized: 'לְדַמּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.d-m-h',
      senses: [{ id: 'sense.dimah.compare', gloss: 'to compare / liken one case to another', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'לְדַמּוֹת', grammar: 'Pi’el infinitive' }, { vocalized: 'יְדַמֶּה', grammar: 'future 3m. sg. (will compare)' }],
      rich: { core: 'To actively compare or draw legal analogies between cases (Pi’el of ד–מ–ה).', biblical: 'Rambam TT 1:11: “וִידַמֶּה דָּבָר לְדָבָר” (comparing one halachic case to another — the essence of Gemara).', daily: ['דִּמּוּי מִלְּתָא לְמִלְּתָא — comparing one matter to another'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kara': {
      id: 'lex.he.kara', language: 'hebrew', headword: { vocalized: 'לִקְרֹא' }, spellings: ['לקרוא'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-r-a',
      senses: [
        { id: 'sense.kara.read', gloss: 'to read aloud / recite (esp. Scripture)', domain: ['general', 'biblical', 'rabbinic'] },
        { id: 'sense.kara.call', gloss: 'to call / name / summon', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'לִקְרֹא', grammar: 'Pa’al infinitive' },
        { vocalized: 'לִקְרוֹת', grammar: 'Rabbinic infinitive (to read)' },
        { vocalized: 'קוֹרֵא', grammar: 'present m. sg. (reads)' },
        { vocalized: 'קוֹרִין', grammar: 'present m. pl. (Rabbinic: read)' },
        { vocalized: 'קוֹרְאִים', grammar: 'present m. pl.' },
        { vocalized: 'יִקְרָא', grammar: 'future 3m. sg. (will read)' },
        { vocalized: 'נִקְרָא', grammar: 'Nif’al part./past (is called)' }
      ],
      rich: { core: 'To read aloud (especially Written Torah/Mikra) or call by name (root ק–ר–א).', biblical: 'Rambam TT 1:11 (“הַנִּקְרָא גְּמָרָא”), TT 1:12 (“קוֹרֵא בַּתּוֹרָה”), TT 2:2 (“אֵין קוֹרִין בַּתְּחִלָּה בְּשַׁבָּת”), Birkat HaMazon (“שֶׁנִּקְרָא שְׁמֶךָ עָלָיו”).', daily: ['קְרִיאַת שְׁמַע — recitation of Shema'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitbonen': {
      id: 'lex.he.hitbonen', language: 'hebrew', headword: { vocalized: 'לְהִתְבּוֹנֵן' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.b-y-n',
      senses: [{ id: 'sense.hitbonen.reflect', gloss: 'to reflect deeply / contemplate / analyze', domain: ['biblical', 'mussar', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהִתְבּוֹנֵן', grammar: 'Hitpolel infinitive' }, { vocalized: 'מִתְבּוֹנֵן', grammar: 'present m. sg. (reflects / contemplates)' }],
      rich: { core: 'To contemplate, meditate deeply, and analyze intellectually (Hitpolel of ב–י–ן).', biblical: 'Rambam TT 1:12: “וּבְשָׁלֹשׁ מִתְבּוֹנֵן בְּדַעְתּוֹ לְהָבִין דָּבָר מִתּוֹךְ דָּבָר”.', daily: ['הִתְבּוֹנְנוּת — deep reflection'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.gadal': {
      id: 'lex.he.gadal', language: 'hebrew', headword: { vocalized: 'לִגְדֹּל' }, spellings: ['לגדול'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.g-d-l',
      senses: [{ id: 'sense.gadal.grow', gloss: 'to grow / mature / increase in stature', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִגְדֹּל', grammar: 'Pa’al infinitive' }, { vocalized: 'יִגְדַּל', grammar: 'future 3m. sg. (grows)' }],
      rich: { core: 'To grow up or grow greater (Pa’al of ג–ד–ל).', biblical: 'Rambam TT 1:12: “כְּשֶׁיִּגְדַּל בְּחָכְמָה” (when he matures in Torah wisdom).', daily: ['יִגְדַּל — may He be magnified'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.higdil': {
      id: 'lex.he.higdil', language: 'hebrew', headword: { vocalized: 'לְהַגְדִּיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.g-d-l',
      senses: [{ id: 'sense.higdil.magnify', gloss: 'to make great / magnify / enlarge / expand', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לְהַגְדִּיל', grammar: 'Hif’il infinitive' }, { vocalized: 'יַגְדִּיל', grammar: 'future 3m. sg. (will make great)' }],
      rich: { core: 'To make great, enlarge, or elevate (Hif’il of ג–ד–ל).', biblical: 'Isaiah 42:21 (cited in TT 2:7): “יַגְדִּיל תּוֹרָה וְיַאְדִּיר” (“He will make Torah great and glorious”).', daily: ['לְהַגְדִּיל תּוֹרָה — to expand Torah study'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.headir': {
      id: 'lex.he.headir', language: 'hebrew', headword: { vocalized: 'לְהַאְדִּיר' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.a-d-r',
      senses: [{ id: 'sense.headir.glorify', gloss: 'to glorify / make mighty and majestic', domain: ['biblical'] }],
      forms: [{ vocalized: 'יַאְדִּיר', grammar: 'Hif’il future 3m. sg. (will make majestic)' }],
      rich: { core: 'To render majestic, glorious, and mighty (Hif’il of א–ד–ר).', biblical: 'Isaiah 42:21 (cited in TT 2:7): “יַגְדִּיל תּוֹרָה וְיַאְדִּיר”.', daily: ['אַדִּיר — mighty / majestic'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.pinah': {
      id: 'lex.he.pinah', language: 'hebrew', headword: { vocalized: 'לְפַנּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.p-n-h',
      senses: [{ id: 'sense.pinah.devote', gloss: 'to clear / free up / devote (time to something)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְפַנּוֹת', grammar: 'Pi’el infinitive' }, { vocalized: 'יְפַנֶּה', grammar: 'future 3m. sg.' }, { vocalized: 'יִפְנֶה', grammar: 'Pa’al future 3m. sg. (turn/devote)' }],
      rich: { core: 'To clear away distractions and devote one’s time or attention (root פ–נ–ה).', biblical: 'Rambam TT 1:12: “וְיִפְנֶה כָּל יָמָיו לַגְּמָרָא” (devoting all his days to Gemara).', daily: ['פָּנוּי — free / available'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitkayem': {
      id: 'lex.he.hitkayem', language: 'hebrew', headword: { vocalized: 'לְהִתְקַיֵּם' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.k-w-m',
      senses: [{ id: 'sense.hitkayem.endure', gloss: 'to endure / be sustained / exist / be fulfilled', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'לְהִתְקַיֵּם', grammar: 'Hitpa’el infinitive' }, { vocalized: 'מִתְקַיֵּם', grammar: 'present m. sg. (endures / is sustained)' }],
      rich: { core: 'To endure, survive, or be fulfilled (Hitpa’el of ק–ו–ם).', biblical: 'Rambam TT 2:1: “שֶׁאֵין הָעוֹלָם מִתְקַיֵּם אֶלָּא בְּהֶבֶל פִּיהֶם שֶׁל תִּינוֹקוֹת” (“the world endures only by the breath of schoolchildren”).', daily: ['קִיּוּם — existence / fulfillment'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hikhnis': {
      id: 'lex.he.hikhnis', language: 'hebrew', headword: { vocalized: 'לְהַכְנִיס' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.k-n-s',
      senses: [{ id: 'sense.hikhnis.bringin', gloss: 'to bring in / enroll / admit (e.g., into school)', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהַכְנִיס', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַכְנִיסִין', grammar: 'present m. pl. (Rabbinic: enroll/bring in)' },
        { vocalized: 'מַכְנִיסִים', grammar: 'present m. pl.' }
      ],
      rich: { core: 'To bring inside or enroll a child in school (Hif’il of כ–נ–ס).', biblical: 'Rambam TT 2:2: “מַכְנִיסִין הַתִּינוֹקוֹת לְהִתְלַמֵּד כְּבֶן שֵׁשׁ כְּבֶן שֶׁבַע”.', daily: ['הַכְנָסַת אוֹרְחִים — welcoming guests'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hikah': {
      id: 'lex.he.hikah', language: 'hebrew', headword: { vocalized: 'לְהַכּוֹת' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-k-h',
      senses: [{ id: 'sense.hikah.strike', gloss: 'to strike / hit / discipline physically', domain: ['general', 'biblical', 'halachah'] }],
      forms: [
        { vocalized: 'לְהַכּוֹת', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַכֶּה', grammar: 'present m. sg. (strikes)' },
        { vocalized: 'יַכֶּה', grammar: 'future 3m. sg. (will strike)' }
      ],
      rich: { core: 'To strike or hit (Hif’il of נ–כ–ה; shares root with noun מַכָּה “blow”).', biblical: 'Rambam TT 2:2: strictly limits a teacher’s physical discipline (“וְלֹא יַכֶּה אוֹתָם בְּשׁוֹטִים”).', daily: ['לְהַכּוֹת — to hit / strike'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hetil': {
      id: 'lex.he.hetil', language: 'hebrew', headword: { vocalized: 'לְהַטִּיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.t-w-l',
      senses: [{ id: 'sense.hetil.impose', gloss: 'to cast / impose / instill (e.g., awe)', domain: ['biblical', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'לְהַטִּיל', grammar: 'Hif’il infinitive' }],
      rich: { core: 'To cast, throw, or impose/instill (Hif’il of ט–ו–ל).', biblical: 'Rambam TT 2:2: “כְּדֵי לְהַטִּיל עֲלֵיהֶן אֵימָה” (“in order to instill awe in them”).', daily: ['לְהַטִּיל שָׁלוֹם — to bring peace'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chinekh': {
      id: 'lex.he.chinekh', language: 'hebrew', headword: { vocalized: 'לְחַנֵּךְ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-n-k',
      senses: [{ id: 'sense.chinekh.educate', gloss: 'to train / educate / habituate a child', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'לְחַנֵּךְ', grammar: 'Pi’el infinitive' }, { vocalized: 'לְחַנְּכָן', grammar: 'to train/educate them' }],
      rich: { core: 'To train, educate, or habituate children in Torah and mitzvot (Pi’el of ח–נ–ך, same root as חֲנֻכָּה).', biblical: 'Proverbs 22:6 (“חֲנֹךְ לַנַּעַר”); Rambam TT 2:2 (“לְחַנְּכָן לִלְמֹד בַּיּוֹם וּבַלַּיְלָה”).', daily: ['חִנּוּךְ — education'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.shanah': {
      id: 'lex.he.shanah', language: 'hebrew', headword: { vocalized: 'לִשְׁנוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-n-h',
      senses: [{ id: 'sense.shanah.review', gloss: 'to repeat / review / study orally (Mishnah)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'לִשְׁנוֹת', grammar: 'Pa’al infinitive' }, { vocalized: 'שׁוֹנִין', grammar: 'present m. pl. (Rabbinic: review/repeat)' }],
      rich: { core: 'To repeat, review material previously learned, or teach Mishnah (root שׁ–נ–ה, source of the word מִשְׁנָה).', biblical: 'Rambam TT 2:2: on Shabbat children do not learn new passages, “אֲבָל שׁוֹנִין בָּרִאשׁוֹן” (but they review what they already learned).', daily: ['מִשְׁנָה — Mishnah (oral repetition)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hiniach': {
      id: 'lex.he.hiniach', language: 'hebrew', headword: { vocalized: 'לְהַנִּיחַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-w-ch',
      senses: [
        { id: 'sense.hiniach.leave', gloss: 'to leave behind / abandon / let be', domain: ['rabbinic', 'general'] },
        { id: 'sense.hiniach.place', gloss: 'to place / set down / put on (tefillin)', domain: ['general', 'halachah'] }
      ],
      forms: [{ vocalized: 'לְהַנִּיחַ', grammar: 'Hif’il infinitive' }, { vocalized: 'מֵנִיחַ', grammar: 'present m. sg. (leaves / places)' }],
      rich: { core: 'To leave behind/neglect, or to place down (Hif’il of נ–ו–ח).', biblical: 'Rambam TT 2:3: “מְלַמֵּד תִּינוֹקוֹת שֶׁמֵּנִיחַ הַתִּינוֹקוֹת וְיוֹצֵא” (a teacher who leaves his students unattended).', daily: ['לְהַנִּיחַ תְּפִלִּין — to put on tefillin'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitrashel': {
      id: 'lex.he.hitrashel', language: 'hebrew', headword: { vocalized: 'לְהִתְרַשֵּׁל' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.r-sh-l',
      senses: [{ id: 'sense.hitrashel.negligent', gloss: 'to be negligent / lax / slack off', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהִתְרַשֵּׁל', grammar: 'Hitpa’el infinitive' }, { vocalized: 'מִתְרַשֵּׁל', grammar: 'present m. sg. (is negligent)' }],
      rich: { core: 'To act negligently, slack off, or be careless in duty (Hitpa’el of ר–שׁ–ל).', biblical: 'Rambam TT 2:3: a teacher who “מִתְרַשֵּׁל בְּלִמּוּדָן” (is negligent in teaching them).', daily: ['רַשְׁלָנוּת — negligence'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.dikdek': {
      id: 'lex.he.dikdek', language: 'hebrew', headword: { vocalized: 'לְדַקְדֵּק' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.d-k-k',
      senses: [{ id: 'sense.dikdek.exacting', gloss: 'to be exact / meticulous / careful in pronunciation or law', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'לְדַקְדֵּק', grammar: 'Pi’el infinitive' }],
      rich: { core: 'To be painstakingly exact and meticulous (Pilpel/Pi’el of ד–ק–ק, sharing root with דִּקְדּוּק).', biblical: 'Rambam TT 2:3: “מָהִיר לִקְרוֹת וּלְדַקְדֵּק” (fluent in reading and exact in precision).', daily: ['מְדַקְדֵּק בְּמִצְווֹת — meticulous in mitzvot'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.heemid': {
      id: 'lex.he.heemid', language: 'hebrew', headword: { vocalized: 'לְהַעֲמִיד' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.a-m-d',
      senses: [{ id: 'sense.heemid.appoint', gloss: 'to appoint / station / establish / set up', domain: ['halachah', 'biblical', 'general'] }],
      forms: [
        { vocalized: 'לְהַעֲמִיד', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַעֲמִידִין', grammar: 'present m. pl. (Rabbinic: appoint/establish)' },
        { vocalized: 'מַעֲמִידִים', grammar: 'present m. pl.' }
      ],
      rich: { core: 'To set standing, appoint to office, or establish (Hif’il of ע–מ–ד).', biblical: 'Rambam TT 2:5: “מַעֲמִידִין לוֹ אֶחָד לְסַיְּעוֹ” (we appoint an assistant for him).', daily: ['הֶעֱמִיד תַּלְמִידִים הַרְבֵּה — raised many disciples'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hifsik': {
      id: 'lex.he.hifsik', language: 'hebrew', headword: { vocalized: 'לְהַפְסִיק' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.p-s-k',
      senses: [
        { id: 'sense.hifsik.separate', gloss: 'to separate / intervene / divide between', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.hifsik.stop', gloss: 'to stop / pause / interrupt', domain: ['general', 'halachah'] }
      ],
      forms: [{ vocalized: 'לְהַפְסִיק', grammar: 'Hif’il infinitive' }, { vocalized: 'מַפְסִיק', grammar: 'present m. sg. (separates / interrupts)' }],
      rich: { core: 'To divide/intervene physically between two places, or to stop/interrupt an activity (Hif’il of פ–ס–ק).', biblical: 'Rambam TT 2:6: “וְלֹא הָיָה נָהָר מַפְסִיק בֵּינֵיהֶם” (“and no river separated between them”).', daily: ['הַפְסָקָה — break / pause'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nafal': {
      id: 'lex.he.nafal', language: 'hebrew', headword: { vocalized: 'לִפֹּל' }, spellings: ['ליפול', 'לפל'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-p-l',
      senses: [{ id: 'sense.nafal.fall', gloss: 'to fall / collapse', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִפֹּל', grammar: 'Pa’al infinitive' },
        { vocalized: 'לִפּל', grammar: 'Pa’al infinitive (defective spelling in TT 2:6)' },
        { vocalized: 'נוֹפֵל', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To fall or collapse (root נ–פ–ל, initial נ assimilates into פּ).', biblical: 'Rambam TT 2:6: a sturdy bridge “שֶׁאֵינוֹ רָאוּי לִפֹּל בִּמְהֵרָה” (“not likely to collapse soon”).', daily: ['לִפֹּל — to fall'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bikesh': {
      id: 'lex.he.bikesh', language: 'hebrew', headword: { vocalized: 'לְבַקֵּשׁ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.b-k-sh',
      senses: [{ id: 'sense.bikesh.seek', gloss: 'to seek / wish / request / intend', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'לְבַקֵּשׁ', grammar: 'Pi’el infinitive' }, { vocalized: 'בִּקֵּשׁ', grammar: 'past 3m. sg. (sought / wished)' }],
      rich: { core: 'To seek, ask for, or intend to do something (Pi’el of ב–ק–שׁ).', biblical: 'Rambam TT 2:7: “שֶׁבִּקֵּשׁ לְהֵעָשׂוֹת מְלַמֵּד תִּינוֹקוֹת” (who wished to become a children’s teacher).', daily: ['בְּבַקָּשָׁה — please'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.patach.open': {
      id: 'lex.he.patach.open', language: 'hebrew', headword: { vocalized: 'לִפְתֹּחַ' }, spellings: ['לפתוח'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.p-t-ch',
      senses: [{ id: 'sense.patach.open', gloss: 'to open / unlock / start (a school or hand)', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'לִפְתֹּחַ', grammar: 'Pa’al infinitive' },
        { vocalized: 'פָּתַח', grammar: 'past 3m. sg. (opened — NOT noun “opening/gate”!)' },
        { vocalized: 'פּוֹתֵחַ', grammar: 'present m. sg. (opens)' },
        { vocalized: 'פְּתוּחָה', grammar: 'passive part. f. sg. (open / generous)' }
      ],
      rich: { core: 'To open (Pa’al of פ–ת–ח). Note: verb פָּתַח (“he opened”, kamatz) is distinct from noun פֶּתַח (“doorway”, segol).', biblical: 'Rambam TT 2:7 (“וּפָתַח בְּצִדּוֹ”, opened a school beside him); Birkat HaMazon (“פּוֹתֵחַ אֶת יָדֶךָ”; “יָדְךָ... הַפְּתוּחָה”).', daily: ['פְּתוּחָה — open (f.)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Birkat HaMazon Verbs ---
    'lex.he.chasar': {
      id: 'lex.he.chasar', language: 'hebrew', headword: { vocalized: 'לַחְסֹר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-s-r',
      senses: [{ id: 'sense.chasar.lack', gloss: 'to lack / be missing / be in want of', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'חָסַר', grammar: 'past 3m. sg. (lacked)' },
        { vocalized: 'יֶחְסַר', grammar: 'future 3m. sg. (will lack)' }
      ],
      rich: { core: 'To lack or be deficient (root ח–ס–ר).', biblical: 'Birkat HaMazon 1st blessing: “לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ מָזוֹן” (“we have never lacked food, and may we never lack it”).', daily: ['חָסֵר — missing / lacking'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.arakh': {
      id: 'lex.he.arakh', language: 'hebrew', headword: { vocalized: 'לַעֲרֹךְ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-r-k',
      senses: [{ id: 'sense.arakh.set', gloss: 'to arrange / set (a table) / prepare in order', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'לַעֲרֹךְ', grammar: 'Pa’al infinitive' }, { vocalized: 'עָרוּךְ', grammar: 'passive part. m. sg. (set / prepared)' }],
      rich: { core: 'To arrange in order or set a table (root ע–ר–ך).', biblical: 'Birkat HaMazon 1st blessing: “וְשֻׁלְחָנוֹ עָרוּךְ לַכֹּל”.', daily: ['שֻׁלְחָן עָרוּךְ — set table (Code of Law)'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitkin': {
      id: 'lex.he.hitkin', language: 'hebrew', headword: { vocalized: 'לְהַתְקִין' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.t-k-n',
      senses: [{ id: 'sense.hitkin.prepare', gloss: 'to prepare / provide / establish / enact', domain: ['rabbinic', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'לְהַתְקִין', grammar: 'Hif’il infinitive' }, { vocalized: 'הִתְקִין', grammar: 'past 3m. sg. (prepared / established)' }],
      rich: { core: 'To prepare, provision, or enact (Hif’il of ת–ק–ן).', biblical: 'Birkat HaMazon 1st blessing: “וְהִתְקִין מִחְיָה וּמָזוֹן לְכָל בְּרִיּוֹתָיו”.', daily: ['תַּקָּנָה — rabbinic enactment'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sava': {
      id: 'lex.he.sava', language: 'hebrew', headword: { vocalized: 'לִשְׂבֹּעַ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-v-a',
      senses: [{ id: 'sense.sava.satisfied', gloss: 'to be satisfied / eat one’s fill', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'לִשְׂבֹּעַ', grammar: 'Pa’al infinitive' }, { vocalized: 'שָׂבָעְתָּ', grammar: 'past 2m. sg. (and you shall be satisfied)' }],
      rich: { core: 'To be satiated and full after eating (Pa’al of שׂ–ב–ע, with sin dot — distinct from שֶׁבַע “seven”).', biblical: 'Deut. 8:10 (Birkat HaMazon): “וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ”.', daily: ['שׂוֹבַע — satiety'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hisbia': {
      id: 'lex.he.hisbia', language: 'hebrew', headword: { vocalized: 'לְהַשְׂבִּיעַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.s-v-a',
      senses: [{ id: 'sense.hisbia.satiate', gloss: 'to satisfy / fill / satiate', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'לְהַשְׂבִּיעַ', grammar: 'Hif’il infinitive' }, { vocalized: 'מַשְׂבִּיעַ', grammar: 'present m. sg. (satisfies)' }],
      rich: { core: 'To satisfy or fill someone’s hunger/desire (Hif’il of שׂ–ב–ע).', biblical: 'Psalms 145:16 (Birkat HaMazon): “וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן”.', daily: ['מַשְׂבִּיעַ רָצוֹן — satisfactory'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hinchil': {
      id: 'lex.he.hinchil', language: 'hebrew', headword: { vocalized: 'לְהַנְחִיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-ch-l',
      senses: [{ id: 'sense.hinchil.bequeath', gloss: 'to bequeath / grant as an eternal heritage', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'לְהַנְחִיל', grammar: 'Hif’il infinitive' }, { vocalized: 'הִנְחַלְתָּ', grammar: 'past 2m. sg. (You bequeathed)' }],
      rich: { core: 'To give as an enduring inheritance or heritage (Hif’il of נ–ח–ל).', biblical: 'Birkat HaMazon 2nd blessing: “עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה”.', daily: ['נַחֲלָה — inheritance / heritage'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.padah': {
      id: 'lex.he.padah', language: 'hebrew', headword: { vocalized: 'לִפְדּוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.p-d-h',
      senses: [{ id: 'sense.padah.redeem', gloss: 'to redeem / ransom / liberate', domain: ['biblical', 'liturgy', 'halachah'] }],
      forms: [{ vocalized: 'לִפְדּוֹת', grammar: 'Pa’al infinitive' }, { vocalized: 'פְדִיתָנוּ', grammar: 'past 2m. sg. + us (You redeemed us)' }, { vocalized: 'פְּדִיתָנוּ', grammar: 'You redeemed us' }],
      rich: { core: 'To redeem, liberate, or ransom (root פ–ד–ה).', biblical: 'Birkat HaMazon 2nd blessing: “וּפְדִיתָנוּ מִבֵּית עֲבָדִים”.', daily: ['פִּדְיוֹן הַבֵּן — redemption of the firstborn'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.chatam': {
      id: 'lex.he.chatam', language: 'hebrew', headword: { vocalized: 'לַחְתֹּם' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-t-m',
      senses: [{ id: 'sense.chatam.seal', gloss: 'to seal / imprint / sign / conclude', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'לַחְתֹּם', grammar: 'Pa’al infinitive' }, { vocalized: 'חָתַמְתָּ', grammar: 'past 2m. sg. (You sealed)' }],
      rich: { core: 'To seal, imprint permanently, or sign (root ח–ת–ם).', biblical: 'Birkat HaMazon 2nd blessing: “עַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ”.', daily: ['חֲתִימָה — signature / seal'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.berekh': {
      id: 'lex.he.berekh', language: 'hebrew', headword: { vocalized: 'לְבָרֵךְ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.b-r-k',
      senses: [{ id: 'sense.berekh.bless', gloss: 'to bless / recite a berachah / praise God', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'לְבָרֵךְ', grammar: 'Pi’el infinitive' },
        { vocalized: 'בֵרַכְתָּ', grammar: 'past 2m. sg. (you shall bless)' },
        { vocalized: 'בֵּרַכְתָּ', grammar: 'past 2m. sg.' },
        { vocalized: 'מְבָרְכִים', grammar: 'present m. pl. (bless)' }
      ],
      rich: { core: 'To bless or praise God (Pi’el of ב–ר–ך).', biblical: 'Deut. 8:10 (Birkat HaMazon): “וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ”; “וּמְבָרְכִים אֶת שְׁמֶךָ”.', daily: ['לְבָרֵךְ בִּרְכַּת הַמָּזוֹן — to recite Grace After Meals'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitbarekh': {
      id: 'lex.he.hitbarekh', language: 'hebrew', headword: { vocalized: 'לְהִתְבָּרֵךְ' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.b-r-k',
      senses: [{ id: 'sense.hitbarekh.beblessed', gloss: 'may He be blessed (יִתְבָּרַךְ — reverential epithet for God)', domain: ['liturgy', 'mussar'] }],
      forms: [{ vocalized: 'יִתְבָּרַךְ', grammar: 'Hitpa’el future 3m. sg. (may He be blessed)' }],
      rich: { core: 'To be blessed; יִתְבָּרַךְ is the classic reverential expression appended to God’s Name (“blessed be He”).', biblical: 'Mesillat Yesharim Ch. 1: “הַדְּבֵקוּת בּוֹ יִתְבָּרַךְ”.', daily: ['יִתְבָּרַךְ שְׁמוֹ — blessed be His Name'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.akhal': {
      id: 'lex.he.akhal', language: 'hebrew', headword: { vocalized: 'לֶאֱכֹל' }, spellings: ['לאכול'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-k-l',
      senses: [{ id: 'sense.akhal.eat', gloss: 'to eat / consume', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לֶאֱכֹל', grammar: 'Pa’al infinitive' }, { vocalized: 'אָכַלְתָּ', grammar: 'past 2m. sg. (you ate / shall eat)' }],
      rich: { core: 'To eat (root א–כ–ל).', biblical: 'Deut. 8:10 (Birkat HaMazon): “וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ”.', daily: ['אֹכֶל — food'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.raah.shepherd': {
      id: 'lex.he.raah.shepherd', language: 'hebrew', headword: { vocalized: 'לִרְעוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.r-a-h.2',
      senses: [{ id: 'sense.raah.shepherd', gloss: 'to shepherd / tend / feed / guide (a flock)', domain: ['biblical', 'liturgy'] }],
      forms: [
        { vocalized: 'לִרְעוֹת', grammar: 'Pa’al infinitive' },
        { vocalized: 'רְעֵנוּ', grammar: 'imperative + us (shepherd us!)' },
        { vocalized: 'רוֹעֶה', grammar: 'present m. sg. (shepherd / tends)' },
        { vocalized: 'רוֹעֵה', grammar: 'construct (Shepherd of)' },
        { vocalized: 'רוֹעֵנוּ', grammar: 'our Shepherd' }
      ],
      rich: { core: 'To shepherd, tend, and feed lovingly (root ר–ע–ה I).', biblical: 'Psalms 23:1 (“ה׳ רֹעִי”); Birkat HaMazon (“רְעֵנוּ זוּנֵנוּ פַּרְנְסֵנוּ”; “רוֹעֵנוּ רוֹעֵה יִשְׂרָאֵל”).', daily: ['רוֹעֶה צֹאן — shepherd'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kilkel': {
      id: 'lex.he.kilkel', language: 'hebrew', headword: { vocalized: 'לְכַלְכֵּל' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.k-w-l',
      senses: [{ id: 'sense.kilkel.support', gloss: 'to sustain / support / provide for', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'לְכַלְכֵּל', grammar: 'Pilpel infinitive' }, { vocalized: 'כַלְכְּלֵנוּ', grammar: 'imperative + us (support us!)' }, { vocalized: 'כַּלְכְּלֵנוּ', grammar: 'support us!' }],
      rich: { core: 'To sustain, nourish, and provide economic support (Pilpel of כ–ו–ל).', biblical: 'Genesis 45:11; Birkat HaMazon 3rd blessing: “רְעֵנוּ זוּנֵנוּ פַּרְנְסֵנוּ וְכַלְכְּלֵנוּ”.', daily: ['כַּלְכָּלָה — economics / sustenance'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hirviach': {
      id: 'lex.he.hirviach', language: 'hebrew', headword: { vocalized: 'לְהַרְוִיחַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.r-w-ch',
      senses: [
        { id: 'sense.hirviach.relieve', gloss: 'to grant relief / bring spacious deliverance', domain: ['liturgy', 'rabbinic'] },
        { id: 'sense.hirviach.earn', gloss: 'to profit / earn', domain: ['general'] }
      ],
      forms: [{ vocalized: 'לְהַרְוִיחַ', grammar: 'Hif’il infinitive' }, { vocalized: 'הַרְוַח', grammar: 'imperative m. sg. (grant relief!)' }],
      rich: { core: 'To grant breathing-room and relief from distress (Hif’il of ר–ו–ח); in Modern Hebrew, to earn/profit.', biblical: 'Birkat HaMazon 3rd blessing: “וְהַרְוַח לָנוּ מְהֵרָה מִכָּל צָרוֹתֵינוּ”.', daily: ['רֶוַח — relief / profit'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.bosh': {
      id: 'lex.he.bosh', language: 'hebrew', headword: { vocalized: 'לָבוֹשׁ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.b-w-sh',
      senses: [{ id: 'sense.bosh.ashamed', gloss: 'to be ashamed / embarrassed / disappointed', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'נֵבוֹשׁ', grammar: 'Pa’al future 1pl. (may we [not] be ashamed)' }],
      rich: { core: 'To feel shame or embarrassment (root ב–ו–שׁ).', biblical: 'Birkat HaMazon 3rd blessing: “שֶׁלֹּא נֵבוֹשׁ וְלֹא נִכָּלֵם לְעוֹלָם וָעֶד”.', daily: ['בּוּשָׁה — shame / modesty'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nikhlam': {
      id: 'lex.he.nikhlam', language: 'hebrew', headword: { vocalized: 'לְהִכָּלֵם' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.k-l-m',
      senses: [{ id: 'sense.nikhlam.humiliated', gloss: 'to be humiliated / disgraced / put to shame', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'נִכָּלֵם', grammar: 'Nif’al future 1pl. (may we [not] be humiliated)' }],
      rich: { core: 'To suffer humiliation or disgrace (Nif’al of כ–ל–ם).', biblical: 'Isaiah 45:17 & Birkat HaMazon 3rd blessing: “שֶׁלֹּא נֵבוֹשׁ וְלֹא נִכָּלֵם”.', daily: ['כְּלִמָּה — disgrace'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.gaal': {
      id: 'lex.he.gaal', language: 'hebrew', headword: { vocalized: 'לִגְאֹל' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.g-a-l',
      senses: [{ id: 'sense.gaal.redeem', gloss: 'to redeem / rescue / deliver', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'גּוֹאֵל', grammar: 'present m. sg. (Redeemer)' }, { vocalized: 'גּוֹאֲלֵנוּ', grammar: 'our Redeemer' }],
      rich: { core: 'To redeem and deliver (root ג–א–ל, source of גְּאֻלָּה “redemption”).', biblical: 'Birkat HaMazon 4th blessing: “אַדִּירֵנוּ בּוֹרְאֵנוּ גּוֹאֲלֵנוּ”.', daily: ['גְּאֻלָּה — redemption'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yatzar': {
      id: 'lex.he.yatzar', language: 'hebrew', headword: { vocalized: 'לִיצֹר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.y-tz-r',
      senses: [{ id: 'sense.yatzar.fashion', gloss: 'to form / fashion / shape / create', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'יוֹצֵר', grammar: 'present m. sg. (Fashioner / Maker)' }, { vocalized: 'יוֹצְרֵנוּ', grammar: 'our Fashioner / Creator' }],
      rich: { core: 'To shape and fashion with craft, as a potter forms clay (root י–צ–ר).', biblical: 'Genesis 2:7; Birkat HaMazon 4th blessing: “גּוֹאֲלֵנוּ יוֹצְרֵנוּ קְדוֹשֵׁנוּ”.', daily: ['יוֹצֵר אוֹר — Fashioner of light'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    // --- Mesillat Yesharim Ch. 1 Verbs ---
    'lex.he.hitbarer': {
      id: 'lex.he.hitbarer', language: 'hebrew', headword: { vocalized: 'לְהִתְבָּרֵר' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.b-r-r',
      senses: [{ id: 'sense.hitbarer.clarified', gloss: 'to become crystal clear / be clarified', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'לְהִתְבָּרֵר', grammar: 'Hitpa’el infinitive' }, { vocalized: 'יִתְבָּרֵר', grammar: 'future 3m. sg. (be clarified)' }],
      rich: { core: 'To become thoroughly clear and unmistakable (Hitpa’el of ב–ר–ר).', biblical: 'Mesillat Yesharim Ch. 1: “שֶׁיִּתְבָּרֵר וְיִתְאַמֵּת אֵצֶל הָאָדָם מָה חוֹבָתוֹ בְּעוֹלָמוֹ”.', daily: ['בָּרוּר — clear'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hitamet': {
      id: 'lex.he.hitamet', language: 'hebrew', headword: { vocalized: 'לְהִתְאַמֵּת' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.a-m-n.1',
      senses: [{ id: 'sense.hitamet.verified', gloss: 'to be verified / proven true / established firmly', domain: ['mussar', 'general'] }],
      forms: [{ vocalized: 'לְהִתְאַמֵּת', grammar: 'Hitpa’el infinitive' }, { vocalized: 'יִתְאַמֵּת', grammar: 'future 3m. sg. (be verified)' }],
      rich: { core: 'To be established as undeniable truth (Hitpa’el derived from אֱמֶת, root א–מ–ן I).', biblical: 'Mesillat Yesharim Ch. 1: “שֶׁיִּתְבָּרֵר וְיִתְאַמֵּת אֵצֶל הָאָדָם”.', daily: ['לְאַמֵּת — to verify'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.sam': {
      id: 'lex.he.sam', language: 'hebrew', headword: { vocalized: 'לָשִׂים' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-y-m',
      senses: [{ id: 'sense.sam.place', gloss: 'to place / set / put / direct (one’s focus)', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָשִׂים', grammar: 'Pa’al infinitive' },
        { vocalized: 'יָשִׂים', grammar: 'future 3m. sg. (should place)' },
        { vocalized: 'הוּשַׂם', grammar: 'Hof’al past 3m. sg. (was placed)' }
      ],
      rich: { core: 'To place, set, or direct attention (root שׂ–י–ם, with sin dot).', biblical: 'Mesillat Yesharim Ch. 1: “שֶׁיָּשִׂים מַבָּטוֹ וּמְגַמָּתוֹ”; “הוּשַׂם הָאָדָם בָּעוֹלָם הַזֶּה”.', daily: ['לָשִׂים לֵב — to pay attention'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.amal': {
      id: 'lex.he.amal', language: 'hebrew', headword: { vocalized: 'לַעֲמֹל' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-m-l',
      senses: [{ id: 'sense.amal.toil', gloss: 'to toil / labor / strive diligently', domain: ['biblical', 'mussar', 'general'] }],
      forms: [{ vocalized: 'לַעֲמֹל', grammar: 'Pa’al infinitive' }, { vocalized: 'עָמֵל', grammar: 'present m. sg. (labors / toils)' }],
      rich: { core: 'To toil diligently and invest sustained effort (root ע–מ–ל).', biblical: 'Mesillat Yesharim Ch. 1: “בְּכָל אֲשֶׁר הוּא עָמֵל כָּל יְמֵי חַיָּיו”.', daily: ['עָמָל בַּתּוֹרָה — toil in Torah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.horah': {
      id: 'lex.he.horah', language: 'hebrew', headword: { vocalized: 'לְהוֹרוֹת' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.y-r-h',
      senses: [{ id: 'sense.horah.teach', gloss: 'to teach / instruct / rule halachically', domain: ['biblical', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לְהוֹרוֹת', grammar: 'Hif’il infinitive' }, { vocalized: 'הוֹרוּנוּ', grammar: 'past 3pl. + us (they taught us)' }],
      rich: { core: 'To instruct, guide, or issue a Torah ruling (Hif’il of י–ר–ה, the very root of תּוֹרָה!).', biblical: 'Mesillat Yesharim Ch. 1: “וְהִנֵּה מָה שֶׁהוֹרוּנוּ חֲכָמֵינוּ זִכְרוֹנָם לִבְרָכָה”.', daily: ['מוֹרֶה — teacher', 'הוֹרָאָה — instruction / ruling'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.nehenah': {
      id: 'lex.he.nehenah', language: 'hebrew', headword: { vocalized: 'לֵהָנוֹת' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.h-n-h',
      senses: [{ id: 'sense.nehenah.enjoy', gloss: 'to enjoy / derive pleasure / benefit from', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לֵהָנוֹת', grammar: 'Nif’al infinitive (to enjoy)' }, { vocalized: 'נֶהֱנֶה', grammar: 'present m. sg.' }],
      rich: { core: 'To enjoy, benefit, or bask in spiritual pleasure (Nif’al of ה–נ–ה).', biblical: 'Mesillat Yesharim Ch. 1: “וְלֵהָנוֹת מִזִּיו שְׁכִינָתוֹ”.', daily: ['הֲנָאָה — enjoyment / benefit'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.higia': {
      id: 'lex.he.higia', language: 'hebrew', headword: { vocalized: 'לְהַגִּיעַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.n-g-a',
      senses: [
        { id: 'sense.higia.reach', gloss: 'to reach / arrive at / attain', domain: ['general', 'mussar'] },
        { id: 'sense.higia.bring', gloss: 'to bring / lead someone to a goal', domain: ['mussar', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'לְהַגִּיעַ', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַגִּיעִים', grammar: 'present m. pl. (lead / bring to)' }
      ],
      rich: { core: 'To reach/arrive at a destination, or transitively to bring someone to their goal (Hif’il of נ–ג–ע).', biblical: 'Mesillat Yesharim Ch. 1: “לְהַגִּיעַ אֶל מְחוֹז חֶפְצֵנוּ”; “וְהָאֶמְצָעִים הַמַּגִּיעִים אֶת הָאָדָם לַתַּכְלִית”.', daily: ['לְהַגִּיעַ לַמַּטָּרָה — to reach the goal'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.hukhan': {
      id: 'lex.he.hukhan', language: 'hebrew', headword: { vocalized: 'הוּכַן' }, partOfSpeech: 'verb', binyan: 'hofal', rootId: 'root.k-w-n',
      senses: [{ id: 'sense.hukhan.prepared', gloss: 'was prepared / was readied', domain: ['general', 'mussar'] }],
      forms: [{ vocalized: 'הוּכַן', grammar: 'Hof’al past 3m. sg. (was prepared)' }],
      rich: { core: 'Was prepared or readied (Hof’al of כ–ו–ן, sharing root with הֲכָנָה).', biblical: 'Mesillat Yesharim Ch. 1: “הַמָּקוֹם שֶׁהוּכַן לָזֶה” (the place prepared for this).', daily: ['מוּכָן — ready / prepared'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.kibel': {
      id: 'lex.he.kibel', language: 'hebrew', headword: { vocalized: 'לְקַבֵּל' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.k-b-l',
      senses: [{ id: 'sense.kibel.receive', gloss: 'to receive / accept / take upon oneself', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לְקַבֵּל', grammar: 'Pi’el infinitive' }, { vocalized: 'מְקַבֵּל', grammar: 'present m. sg.' }],
      rich: { core: 'To receive (e.g., reward or tradition) or accept willingly (Pi’el of ק–ב–ל).', biblical: 'Mesillat Yesharim Ch. 1: “הַיּוֹם לַעֲשׂוֹתָם וּמָחָר לְקַבֵּל שְׂכָרָם”.', daily: ['לְקַבֵּל שָׂכָר — to receive reward'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.histakel': {
      id: 'lex.he.histakel', language: 'hebrew', headword: { vocalized: 'לְהִסְתַּכֵּל' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.s-k-l.2',
      senses: [{ id: 'sense.histakel.look', gloss: 'to look closely / observe / examine deeply', domain: ['general', 'rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'לְהִסְתַּכֵּל', grammar: 'Hitpa’el infinitive' }, { vocalized: 'תִּסְתַּכֵּל', grammar: 'future 2m. sg. (you look closely)' }],
      rich: { core: 'To look carefully, examine closely, and reflect (Hitpa’el of ס–כ–ל with metathesis of ס and ת).', biblical: 'Mesillat Yesharim Ch. 1: “וּכְשֶׁתִּסְתַּכֵּל עוֹד בַּדָּבָר תִּרְאֶה”.', daily: ['הִסְתַּכְּלוּת — observation / gaze'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },

    // =======================================================================
    // PART D: PROPER NAMES, PLACES & BIBLICAL CITATIONS (rootId: null)
    // =======================================================================
    'lex.he.yisrael': {
      id: 'lex.he.yisrael', language: 'hebrew', headword: { vocalized: 'יִשְׂרָאֵל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yisrael.israel', gloss: 'Israel / the Jewish people', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'יִשְׂרָאֵל', grammar: 'proper noun' }],
      rich: { core: 'Israel — the Patriarch Jacob’s second name, the Jewish people (עַם יִשְׂרָאֵל), and the Land of Israel.', biblical: 'Genesis 32:29; Rambam TT 1:8 (“כָּל אִישׁ מִיִּשְׂרָאֵל”); Birkat HaMazon (“עַל יִשְׂרָאֵל עַמֶּךָ”).', daily: ['אֶרֶץ יִשְׂרָאֵל — the Land of Israel'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.moshe': {
      id: 'lex.he.moshe', language: 'hebrew', headword: { vocalized: 'מֹשֶׁה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.moshe.moses', gloss: 'Moses (Moshe Rabbeinu)', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מֹשֶׁה', grammar: 'proper noun' }],
      rich: { core: 'Moses (מֹשֶׁה רַבֵּנוּ), foremost prophet and giver of the Torah at Sinai.', biblical: 'Deut. 33:4 (“תּוֹרָה צִוָּה לָנוּ מֹשֶׁה”); Rambam TT 1:9 (“מִפִּי מֹשֶׁה רַבֵּנוּ”).', daily: ['מֹשֶׁה רַבֵּנוּ — Moses our Teacher'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yerushalayim': {
      id: 'lex.he.yerushalayim', language: 'hebrew', headword: { vocalized: 'יְרוּשָׁלַיִם' }, spellings: ['ירושלם'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yerushalayim.jerusalem', gloss: 'Jerusalem (the Holy City)', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'יְרוּשָׁלַיִם', grammar: 'proper noun' }, { vocalized: 'יְרוּשָׁלָיִם', grammar: 'pausal proper noun' }],
      rich: { core: 'Jerusalem — capital of Israel and site of the Holy Temple.', biblical: 'Birkat HaMazon 3rd blessing: “וְעַל יְרוּשָׁלַיִם עִירֶךָ”; “בּוֹנֶה בְּרַחֲמָיו יְרוּשָׁלָיִם”.', daily: ['יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ — Jerusalem the Holy City'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.tziyon': {
      id: 'lex.he.tziyon', language: 'hebrew', headword: { vocalized: 'צִיּוֹן' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.tziyon.zion', gloss: 'Zion (Jerusalem / Temple Mount)', domain: ['biblical', 'liturgy'] },
        { id: 'sense.tziyon.mark', gloss: 'marker / landmark / grade (Modern: צִיּוּן)', domain: ['general'] }
      ],
      forms: [{ vocalized: 'צִיּוֹן', grammar: 'proper noun (cholam — Zion, NOT “score/grade” צִיּוּן!)' }],
      rich: { core: 'Zion — the Biblical and liturgical name for Jerusalem and the Temple Mount (spelled with cholam צִיּוֹן, completely distinct from Modern Hebrew צִיּוּן “score / grade”).', biblical: 'Psalms 132:13 & Birkat HaMazon 3rd blessing: “וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ” (“and upon Zion, dwelling place of Your glory”).', daily: ['בַּת צִיּוֹן — Daughter of Zion'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.mitzrayim': {
      id: 'lex.he.mitzrayim', language: 'hebrew', headword: { vocalized: 'מִצְרַיִם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mitzrayim.egypt', gloss: 'Egypt (Mitzrayim)', domain: ['biblical', 'liturgy', 'general'] }],
      forms: [{ vocalized: 'מִצְרַיִם', grammar: 'proper noun' }],
      rich: { core: 'Egypt — site of the Israelite bondage and the Exodus (יְצִיאַת מִצְרַיִם).', biblical: 'Birkat HaMazon 2nd blessing: “שֶׁהוֹצֵאתָנוּ מֵאֶרֶץ מִצְרַיִם”.', daily: ['יְצִיאַת מִצְרַיִם — the Exodus from Egypt'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.david': {
      id: 'lex.he.david', language: 'hebrew', headword: { vocalized: 'דָּוִד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.david.king', gloss: 'King David', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'דָּוִד', grammar: 'proper noun' }],
      rich: { core: 'King David, author of Tehillim and founder of the Messianic royal dynasty.', biblical: 'Birkat HaMazon 3rd blessing: “מַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ”.', daily: ['בֵּית דָּוִד — House of David'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yaakov': {
      id: 'lex.he.yaakov', language: 'hebrew', headword: { vocalized: 'יַעֲקֹב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yaakov.jacob', gloss: 'Jacob (the Patriarch Yaakov)', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'יַעֲקֹב', grammar: 'proper noun' }],
      rich: { core: 'Jacob (Yaakov Avinu), third of the Patriarchs and father of the Twelve Tribes.', biblical: 'Birkat HaMazon 4th blessing: “קְדוֹשֵׁנוּ קְדוֹשׁ יַעֲקֹב”.', daily: ['בֵּית יַעֲקֹב — House of Jacob'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yirmiyah': {
      id: 'lex.he.yirmiyah', language: 'hebrew', headword: { vocalized: 'יִרְמְיָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yirmiyah.jeremiah', gloss: 'Book of Jeremiah (Yirmiyahu)', domain: ['biblical'] }],
      forms: [{ vocalized: 'יִרְמְיָה', grammar: 'proper noun' }, { vocalized: 'ירמיה', grammar: 'unpointed citation' }],
      rich: { core: 'The Prophet Jeremiah (Yirmiyahu) and his prophetic book in Nevi’im.', biblical: 'Cited in Rambam TT 2:3 (Jeremiah 48:10).', daily: ['סֵפֶר יִרְמְיָהוּ — Book of Jeremiah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    },
    'lex.he.yeshayah': {
      id: 'lex.he.yeshayah', language: 'hebrew', headword: { vocalized: 'יְשַׁעְיָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yeshayah.isaiah', gloss: 'Book of Isaiah (Yeshayahu)', domain: ['biblical'] }],
      forms: [{ vocalized: 'יְשַׁעְיָה', grammar: 'proper noun' }, { vocalized: 'ישעיה', grammar: 'unpointed citation' }],
      rich: { core: 'The Prophet Isaiah (Yeshayahu) and his prophetic book in Nevi’im.', biblical: 'Cited in Rambam TT 2:7 (Isaiah 42:21).', daily: ['סֵפֶר יְשַׁעְיָהוּ — Book of Isaiah'] },
      provenance: { source: 'curated-batch-3a', status: 'reviewed' }
    }
  };

  // Extra chapter/verse citation numerals used in TT2 citations (מח, י, מב, כא)
  const ABBR_3A = {};

  // Extra curated phrases from TT1, TT2, BMZ, MY1
  const PHRASES_3A = {
    'phrase.zikhronam-livrakhah': {
      id: 'phrase.zikhronam-livrakhah',
      headword: 'זִכְרוֹנָם לִבְרָכָה',
      gloss: 'of blessed memory (plural)',
      literal: 'may their memory be for a blessing',
      allowedLeadingClitics: [],
      status: 'reviewed'
    },
    'phrase.bameh-devarim-amurim': {
      id: 'phrase.bameh-devarim-amurim',
      headword: 'בַּמֶּה דְּבָרִים אֲמוּרִים',
      gloss: 'in what case does this ruling apply?',
      literal: 'concerning what are these words said?',
      allowedLeadingClitics: [],
      notes: 'Classic Mishnaic & Maimonidean formula qualifying the exact scope of the preceding halachah.',
      status: 'reviewed'
    },
    'phrase.yamim-tovim': {
      id: 'phrase.yamim-tovim',
      headword: 'יָמִים טוֹבִים',
      gloss: 'Jewish Festivals (Yom Tov)',
      literal: 'good days',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.chotvei-etzim': {
      id: 'phrase.chotvei-etzim',
      headword: 'חוֹטְבֵי עֵצִים',
      gloss: 'woodchoppers (humble laborers)',
      literal: 'hewers of wood',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.shoevei-mayim': {
      id: 'phrase.shoevei-mayim',
      headword: 'שׁוֹאֲבֵי מַיִם',
      gloss: 'water-drawers (humble laborers)',
      literal: 'drawers of water',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.maaseh-yadav': {
      id: 'phrase.maaseh-yadav',
      headword: 'מַעֲשֵׂה יָדָיו',
      gloss: 'his handiwork / the work of his hands',
      literal: 'deed of his hands',
      allowedLeadingClitics: ['ו', 'ב', 'מ'],
      status: 'reviewed'
    },
    'phrase.melekh-haolam': {
      id: 'phrase.melekh-haolam',
      headword: 'מֶלֶךְ הָעוֹלָם',
      gloss: 'King of the Universe',
      literal: 'King of the world',
      allowedLeadingClitics: [],
      status: 'reviewed'
    },
    'phrase.beit-avadim': {
      id: 'phrase.beit-avadim',
      headword: 'בֵּית עֲבָדִים',
      gloss: 'house of bondage (slavery in Egypt)',
      literal: 'house of servants',
      allowedLeadingClitics: ['מ'],
      status: 'reviewed'
    },
    'phrase.ir-hakodesh': {
      id: 'phrase.ir-hakodesh',
      headword: 'עִיר הַקֹּדֶשׁ',
      gloss: 'the Holy City (Jerusalem)',
      literal: 'city of holiness',
      allowedLeadingClitics: ['ו', 'ל', 'ב'],
      status: 'reviewed'
    },
    'phrase.moshe-rabbeinu': {
      id: 'phrase.moshe-rabbeinu',
      headword: 'מֹשֶׁה רַבֵּנוּ',
      gloss: 'Moses our Teacher',
      literal: 'Moses our master',
      allowedLeadingClitics: ['ו', 'מ'],
      status: 'reviewed'
    }
  };

  // Passage-specific Context Rules for TT1, TT2, BMZ, MY1
  const CONTEXT_RULES_3A = [
    {
      id: 'ctx.bmz3.tziyon',
      scope: { bookId: 'birkat-hamazon', chapter: 1, halachahIdx: 2 },
      targetToken: 'צִיּוֹן',
      occurrence: 'all',
      lexemeId: 'lex.he.tziyon',
      preferredSenseId: 'sense.tziyon.zion',
      note: 'Refers to Zion (Jerusalem / the Temple Mount), dwelling place of God’s Glory.',
      status: 'reviewed'
    },
    {
      id: 'ctx.bmz1.chen',
      scope: { bookId: 'birkat-hamazon', chapter: 1, halachahIdx: 0 },
      targetToken: 'בְּחֵן',
      occurrence: 'all',
      lexemeId: 'lex.he.chen',
      preferredSenseId: 'sense.chen.grace',
      note: '“With grace” (בְּ + חֵן), not בֹּחַן (“test/quiz”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt2.7.tzidko',
      scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 6 },
      targetToken: 'צִדְקוֹ',
      occurrence: 'all',
      lexemeId: 'lex.he.tzedek',
      preferredSenseId: 'sense.tzedek.righteousness',
      note: '“His righteousness” (noun צֶדֶק + His), quoting Isaiah 42:21.',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt2.3.remiyah',
      scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 2 },
      targetToken: 'רְמִיָּה',
      occurrence: 'all',
      lexemeId: 'lex.he.remiyah',
      preferredSenseId: 'sense.remiyah.slackness',
      note: 'In Jeremiah 48:10 as cited here, means performing God’s work slackly or negligently.',
      status: 'reviewed'
    },
    {
      id: 'ctx.my1.1.avodah',
      scope: { bookId: 'mesillat-yesharim', chapter: 1, halachahIdx: 0 },
      targetToken: 'הָעֲבוֹדָה',
      occurrence: 'all',
      lexemeId: 'lex.he.avodah',
      preferredSenseId: 'sense.avodah.service',
      note: 'Refers to wholehearted Divine service (עֲבוֹדַת ה׳).',
      status: 'reviewed'
    }
  ];

  // Merge Batch 3A into adultCore
  if (window.ReaderEngine && window.ReaderEngine.adultCore && typeof window.ReaderEngine.adultCore.mergeBatch === 'function') {
    window.ReaderEngine.adultCore.mergeBatch({
      roots: ROOTS_3A,
      lexemes: LEXEMES_3A,
      abbreviations: ABBR_3A,
      phrases: PHRASES_3A,
      contextRules: CONTEXT_RULES_3A
    });
  }
})();

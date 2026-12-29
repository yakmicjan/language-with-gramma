(function () {
  // =========================================================================
  // Shaar HaLashon — Reviewed Adult Lexicon: Batch 3B
  // Covers: Rambam Hilchot Talmud Torah Ch. 3–5.
  // Merges into window.ReaderEngine.adultCore before LexicalEngine.create().
  // =========================================================================

  const ROOTS_3B = {
    'root.k-t-r': { id: 'root.k-t-r', radicals: ['כ', 'ת', 'ר'], display: 'כ–ת–ר', explanation: 'Crown, crowning, and surrounding like a crown.', status: 'reviewed' },
    'root.z-k-h': { id: 'root.z-k-h', radicals: ['ז', 'כ', 'ה'], display: 'ז–כ–ה', explanation: 'Meriting, earning, being worthy, and innocence.', status: 'reviewed' },
    'root.k-h-n': { id: 'root.k-h-n', radicals: ['כ', 'ה', 'ן'], display: 'כ–ה–ן', explanation: 'Priesthood (כְּהֻנָּה) and serving as a kohen.', status: 'reviewed' },
    'root.z-r-a': { id: 'root.z-r-a', radicals: ['ז', 'ר', 'ע'], display: 'ז–ר–ע', explanation: 'Seed, sowing, and offspring/descendants.', status: 'reviewed' },
    'root.n-t-l': { id: 'root.n-t-l', radicals: ['נ', 'ט', 'ל'], display: 'נ–ט–ל', explanation: 'Taking, lifting, and removing.', status: 'reviewed' },
    'root.sh-k-l': { id: 'root.sh-k-l', radicals: ['ש', 'ק', 'ל'], display: 'שׁ–ק–ל', explanation: 'Weighing, balancing, and being equal in weight (שָׁקוּל).', status: 'reviewed' },
    'root.d-y-n': { id: 'root.d-y-n', radicals: ['ד', 'י', 'ן'], display: 'ד–י–ן', explanation: 'Judging, judgment, law (דִּין), and court.', status: 'reviewed' },
    'root.k-n-h': { id: 'root.k-n-h', radicals: ['ק', 'נ', 'ה'], display: 'ק–נ–ה', explanation: 'Acquiring, purchasing, and attaining wisdom.', status: 'reviewed' },
    'root.sh-t-h': { id: 'root.sh-t-h', radicals: ['ש', 'ת', 'ה'], display: 'שׁ–ת–ה', explanation: 'Drinking (שְׁתִיָּה).', status: 'reviewed' },
    'root.y-sh-n': { id: 'root.y-sh-n', radicals: ['י', 'ש', 'ן'], display: 'י–שׁ–ן', explanation: 'Sleeping, slumber, and sleep (שֵׁנָה).', status: 'reviewed' },
    'root.g-m-r': { id: 'root.g-m-r', radicals: ['ג', 'מ', 'ר'], display: 'ג–מ–ר', explanation: 'Completing, finishing, and mastering.', status: 'reviewed' },
    'root.k-b-tz': { id: 'root.k-b-tz', radicals: ['ק', 'ב', 'ץ'], display: 'ק–ב–ץ', explanation: 'Gathering, collecting, and assembling.', status: 'reviewed' },
    'root.a-l-h': { id: 'root.a-l-h', radicals: ['ע', 'ל', 'ה'], display: 'ע–ל–ה', explanation: 'Rising, ascending, arising (in mind), and level (מַעֲלָה).', status: 'reviewed' },
    'root.ch-sh-v': { id: 'root.ch-sh-v', radicals: ['ח', 'ש', 'ב'], display: 'ח–שׁ–ב', explanation: 'Thinking, thought (מַחֲשָׁבָה), and reckoning.', status: 'reviewed' },
    'root.r-b-h': { id: 'root.r-b-h', radicals: ['ר', 'ב', 'ה'], display: 'ר–ב–ה', explanation: 'Increasing, multiplying, and making great/many.', status: 'reviewed' },
    'root.m-a-t': { id: 'root.m-a-t', radicals: ['מ', 'ע', 'ט'], display: 'מ–ע–ט', explanation: 'Reducing, minimizing, and little (מְעַט).', status: 'reviewed' },
    'root.m-sh-l': { id: 'root.m-sh-l', radicals: ['מ', 'ש', 'ל'], display: 'מ–שׁ–ל', explanation: 'Parable, proverb (מָשָׁל), and likening (נִמְשַׁל).', status: 'reviewed' },
    'root.g-b-h': { id: 'root.g-b-h', radicals: ['ג', 'ב', 'ה'], display: 'ג–ב–ה', explanation: 'Height, loftiness, raising, and haughtiness.', status: 'reviewed' },
    'root.sh-p-l': { id: 'root.sh-p-l', radicals: ['ש', 'פ', 'ל'], display: 'שׁ–פ–ל', explanation: 'Lowness, humility, and descending.', status: 'reviewed' },
    'root.a-v-k': { id: 'root.a-v-k', radicals: ['א', 'ב', 'ק'], display: 'א–ב–ק', explanation: 'Dust (אָבָק) and covering oneself in dust.', status: 'reviewed' },
    'root.ch-l-l': { id: 'root.ch-l-l', radicals: ['ח', 'ל', 'ל'], display: 'ח–ל–ל', explanation: 'Profaning, desecrating (חִלּוּל), and slain (חָלָל).', status: 'reviewed' },
    'root.b-z-h': { id: 'root.b-z-h', radicals: ['ב', 'ז', 'ה'], display: 'ב–ז–ה', explanation: 'Despising, disdaining, and treating with contempt.', status: 'reviewed' },
    'root.k-b-h': { id: 'root.k-b-h', radicals: ['כ', 'ב', 'ה'], display: 'כ–ב–ה', explanation: 'Extinguishing, quenching, and putting out (a light).', status: 'reviewed' },
    'root.g-r-m': { id: 'root.g-r-m', radicals: ['ג', 'ר', 'ם'], display: 'ג–ר–ם', explanation: 'Causing, bringing about, and indirect cause.', status: 'reviewed' },
    'root.a-h-v': { id: 'root.a-h-v', radicals: ['א', 'ה', 'ב'], display: 'א–ה–ב', explanation: 'Loving, love, and affection.', status: 'reviewed' },
    'root.s-n-a': { id: 'root.s-n-a', radicals: ['שׂ', 'נ', 'א'], display: 'שׂ–נ–א', explanation: 'Hating, disliking, and shunning.', status: 'reviewed' },
    'root.g-r-r': { id: 'root.g-r-r', radicals: ['ג', 'ר', 'ר'], display: 'ג–ר–ר', explanation: 'Dragging, drawing along, and leading to.', status: 'reviewed' },
    'root.r-p-h': { id: 'root.r-p-h', radicals: ['ר', 'פ', 'ה'], display: 'ר–פ–ה', explanation: 'Slackening, weakening, letting go, and relaxing grip.', status: 'reviewed' },
    'root.tz-a-r': { id: 'root.tz-a-r', radicals: ['צ', 'ע', 'ר'], display: 'צ–ע–ר', explanation: 'Pain, distress, anguish, and troubling.', status: 'reviewed' },
    'root.n-w-m': { id: 'root.n-w-m', radicals: ['נ', 'ו', 'ם'], display: 'נ–ו–ם', explanation: 'Dozing, slumbering, and drowsiness (תְּנוּמָה).', status: 'reviewed' },
    'root.z-h-r': { id: 'root.z-h-r', radicals: ['ז', 'ה', 'ר'], display: 'ז–ה–ר', explanation: 'Being careful, taking heed, warning, and radiance.', status: 'reviewed' },
    'root.a-b-d': { id: 'root.a-b-d', radicals: ['א', 'ב', 'ד'], display: 'א–ב–ד', explanation: 'Losing, perishing, wasting, and lost item (אֲבֵדָה).', status: 'reviewed' },
    'root.m-sh-k': { id: 'root.m-sh-k', radicals: ['מ', 'ש', 'ך'], display: 'מ–שׁ–ך', explanation: 'Drawing, pulling, extending, and continuing.', status: 'reviewed' },
    'root.p-r-sh': { id: 'root.p-r-sh', radicals: ['פ', 'ר', 'ש'], display: 'פ–ר–שׁ', explanation: 'Explaining clearly, specifying, separating, and withdrawing.', status: 'reviewed' },
    'root.z-n-ch': { id: 'root.z-n-ch', radicals: ['ז', 'נ', 'ח'], display: 'ז–נ–ח', explanation: 'Abandoning, forsaking, and neglecting.', status: 'reviewed' },
    'root.b-d-k': { id: 'root.b-d-k', radicals: ['ב', 'ד', 'ק'], display: 'ב–ד–ק', explanation: 'Examining, inspecting, and testing carefully.', status: 'reviewed' },
    'root.z-r-k': { id: 'root.z-r-k', radicals: ['ז', 'ר', 'ק'], display: 'ז–ר–ק', explanation: 'Throwing, tossing, and casting.', status: 'reviewed' },
    'root.n-k-p': { id: 'root.n-k-p', radicals: ['נ', 'ק', 'ף'], display: 'נ–ק–ף', explanation: 'Surrounding, encircling (מֻקָּף), and knocking.', status: 'reviewed' },
    'root.sh-w-v': { id: 'root.sh-w-v', radicals: ['ש', 'ו', 'ב'], display: 'שׁ–ו–ב', explanation: 'Returning, answering (הֵשִׁיב), and repentance (תְּשׁוּבָה).', status: 'reviewed' },
    'root.t-r-g-m': { id: 'root.t-r-g-m', radicals: ['ת', 'ר', 'ג', 'ם'], display: 'ת–ר–ג–ם', explanation: 'Translating, interpreting, and announcing aloud (מְתַרְגְּמָן).', status: 'reviewed' },
    'root.y-s-p': { id: 'root.y-s-p', radicals: ['י', 'ס', 'ף'], display: 'י–ס–ף', explanation: 'Adding, increasing, and continuing.', status: 'reviewed' },
    'root.p-ch-t': { id: 'root.p-ch-t', radicals: ['פ', 'ח', 'ת'], display: 'פ–ח–ת', explanation: 'Decreasing, subtracting, and reducing.', status: 'reviewed' },
    'root.sh-a-l': { id: 'root.sh-a-l', radicals: ['ש', 'א', 'ל'], display: 'שׁ–א–ל', explanation: 'Asking, inquiring, question (שְׁאֵלָה), and borrowing.', status: 'reviewed' },
    'root.k-a-s': { id: 'root.k-a-s', radicals: ['כ', 'ע', 'ס'], display: 'כ–ע–ס', explanation: 'Anger, getting angry, and vexation.', status: 'reviewed' },
    'root.r-g-z': { id: 'root.r-g-z', radicals: ['ר', 'ג', 'ז'], display: 'ר–ג–ז', explanation: 'Agitating, growing angry, and trembling.', status: 'reviewed' },
    'root.ch-d-d': { id: 'root.ch-d-d', radicals: ['ח', 'ד', 'ד'], display: 'ח–ד–ד', explanation: 'Sharpening (the mind), honing, and keenness.', status: 'reviewed' },
    'root.z-r-z': { id: 'root.z-r-z', radicals: ['ז', 'ר', 'ז'], display: 'ז–ר–ז', explanation: 'Urging, encouraging, hastening, and alacrity.', status: 'reviewed' },
    'root.t-a-h': { id: 'root.t-a-h', radicals: ['ט', 'ע', 'ה'], display: 'ט–ע–ה', explanation: 'Erring, making a mistake, and misleading (הִטְעָה).', status: 'reviewed' },
    'root.s-ch-k': { id: 'root.s-ch-k', radicals: ['שׂ', 'ח', 'ק'], display: 'שׂ–ח–ק', explanation: 'Laughing, joking, jesting, and playing.', status: 'reviewed' },
    'root.s-y-ch': { id: 'root.s-y-ch', radicals: ['שׂ', 'י', 'ח'], display: 'שׂ–י–ח', explanation: 'Conversing, chatting, and speech (שִׂיחָה).', status: 'reviewed' },
    'root.k-r-a.2': { id: 'root.k-r-a.2', radicals: ['ק', 'ר', 'ע'], display: 'ק–ר–ע', explanation: 'Tearing, rending garments (in mourning), and rags (קְרָעִים).', status: 'reviewed' },
    'root.z-k-k': { id: 'root.z-k-k', radicals: ['ז', 'ק', 'ק'], display: 'ז–ק–ק', explanation: 'Attending to, addressing, binding, and refining (נִזְקָק).', status: 'reviewed' },
    'root.ch-l-k': { id: 'root.ch-l-k', radicals: ['ח', 'ל', 'ק'], display: 'ח–ל–ק', explanation: 'Dividing, sharing, disputing (מַחֲלֹקֶת), and according honor.', status: 'reviewed' },
    'root.m-n-a': { id: 'root.m-n-a', radicals: ['מ', 'נ', 'ע'], display: 'מ–נ–ע', explanation: 'Preventing, withholding, and holding back.', status: 'reviewed' },
    'root.p-l-l': { id: 'root.p-l-l', radicals: ['פ', 'ל', 'ל'], display: 'פ–ל–ל', explanation: 'Praying (הִתְפַּלֵּל) and prayer (תְּפִלָּה).', status: 'reviewed' },
    'root.m-ch-l': { id: 'root.m-ch-l', radicals: ['מ', 'ח', 'ל'], display: 'מ–ח–ל', explanation: 'Forgiving, pardoning, and waiving one’s honor/debt.', status: 'reviewed' },
    'root.d-r-sh': { id: 'root.d-r-sh', radicals: ['ד', 'ר', 'ש'], display: 'ד–ר–שׁ', explanation: 'Expounding, seeking, inquiring, and study hall (מִדְרָשׁ).', status: 'reviewed' },
    'root.ch-v-l': { id: 'root.ch-v-l', radicals: ['ח', 'ב', 'ל'], display: 'ח–ב–ל', explanation: 'Damaging, spoiling, destroying, and harming.', status: 'reviewed' },
    'root.sh-m-sh': { id: 'root.sh-m-sh', radicals: ['ש', 'מ', 'ש'], display: 'שׁ–מ–שׁ', explanation: 'Serving, attending (שִׁמֵּשׁ), and sun (שֶׁמֶשׁ).', status: 'reviewed' },
    'root.z-l-z-l': { id: 'root.z-l-z-l', radicals: ['ז', 'ל', 'ז', 'ל'], display: 'ז–ל–ז–ל', explanation: 'Disrespecting, treating lightly, and demeaning.', status: 'reviewed' },
    'root.s-l-k': { id: 'root.s-l-k', radicals: ['ס', 'ל', 'ק'], display: 'ס–ל–ק', explanation: 'Removing, departing (הִסְתַּלֵּק), and ascending.', status: 'reviewed' },
    'root.a-v-r': { id: 'root.a-v-r', radicals: ['ע', 'ב', 'ר'], display: 'ע–ב–ר', explanation: 'Crossing, passing over, transgressing, and beyond (עֵבֶר).', status: 'reviewed' },
    'root.h-d-r': { id: 'root.h-d-r', radicals: ['ה', 'ד', 'ר'], display: 'ה–ד–ר', explanation: 'Honoring, showing deference (הָדַר), and splendor.', status: 'reviewed' },
    'root.r-ch-k': { id: 'root.r-ch-k', radicals: ['ר', 'ח', 'ק'], display: 'ר–ח–ק', explanation: 'Distancing, staying far (רָחוֹק), and separating.', status: 'reviewed' },
    'root.k-r-v': { id: 'root.k-r-v', radicals: ['ק', 'ר', 'ב'], display: 'ק–ר–ב', explanation: 'Drawing near, approaching, and offering (קָרְבָּן).', status: 'reviewed' },
    'root.ch-l-tz': { id: 'root.ch-l-tz', radicals: ['ח', 'ל', 'ץ'], display: 'ח–ל–ץ', explanation: 'Removing (shoes/tefillin), rescuing, and releasing.', status: 'reviewed' },
    'root.a-v-l.2': { id: 'root.a-v-l.2', radicals: ['א', 'ב', 'ל'], display: 'א–ב–ל (II)', explanation: 'Mourning and grieving (מִתְאַבֵּל).', status: 'reviewed' },
    'root.p-a-r': { id: 'root.p-a-r', radicals: ['פ', 'א', 'ר'], display: 'פ–א–ר', explanation: 'Glorifying, honoring, and splendor.', status: 'reviewed' },
    'root.d-l-k': { id: 'root.d-l-k', radicals: ['ד', 'ל', 'ק'], display: 'ד–ל–ק', explanation: 'Kindling, lighting (a flame), and burning.', status: 'reviewed' },
    'root.r-d-m': { id: 'root.r-d-m', radicals: ['ר', 'ד', 'ם'], display: 'ר–ד–ם', explanation: 'Deep sleep and slumber.', status: 'reviewed' },
    'root.a-r-a': { id: 'root.a-r-a', radicals: ['א', 'ר', 'ע'], display: 'א–ר–ע / ק–ר–ה', explanation: 'Happening, occurring, and accidental event (מִקְרֶה).', status: 'reviewed' },
    'root.r-a-m': { id: 'root.r-a-m', radicals: ['ר', 'ע', 'ם'], display: 'ר–ע–ם', explanation: 'Complaining, grumbling (מִתְרַעֵם), and thunder.', status: 'reviewed' },
    'root.h-r-h-r': { id: 'root.h-r-h-r', radicals: ['ה', 'ר', 'ה', 'ר'], display: 'ה–ר–ה–ר', explanation: 'Thinking, brooding, and contemplating critically.', status: 'reviewed' },
    'root.k-p-tz': { id: 'root.k-p-tz', radicals: ['ק', 'פ', 'ץ'], display: 'ק–פ–ץ', explanation: 'Jumping, rushing forward eagerly.', status: 'reviewed' },
    'root.k-s-h': { id: 'root.k-s-h', radicals: ['כ', 'ס', 'ה'], display: 'כ–ס–ה', explanation: 'Covering, concealing, and clothing.', status: 'reviewed' },
    'root.r-sh-a': { id: 'root.r-sh-a', radicals: ['ר', 'ש', 'ע'], display: 'ר–שׁ–ע', explanation: 'Wickedness, evil, and wrongdoer (רָשָׁע).', status: 'reviewed' },
    'root.k-sh-l': { id: 'root.k-sh-l', radicals: ['כ', 'ש', 'ל'], display: 'כ–שׁ–ל', explanation: 'Stumbling and stumbling block (מִכְשׁוֹל).', status: 'reviewed' },
    'root.h-r-g': { id: 'root.h-r-g', radicals: ['ה', 'ר', 'ג'], display: 'ה–ר–ג', explanation: 'Slaying, killing, and slain ones (הֲרוּגִים).', status: 'reviewed' },
    'root.g-l-h': { id: 'root.g-l-h', radicals: ['ג', 'ל', 'ה'], display: 'ג–ל–ה', explanation: 'Uncovering, revealing, and exile.', status: 'reviewed' },
    'root.a-ch-h': { id: 'root.a-ch-h', radicals: ['א', 'ח', 'ה'], display: 'א–ח–ה', explanation: 'Stitching, mending, and sewing back together.', status: 'reviewed' },
    'root.b-h-k': { id: 'root.b-h-k', radicals: ['ב', 'ה', 'ק'], display: 'ב–ה–ק', explanation: 'Shining, clarity, and primary/distinguished (מֻבְהָק).', status: 'reviewed' },
    'root.y-g-a': { id: 'root.y-g-a', radicals: ['י', 'ג', 'ע'], display: 'י–ג–ע', explanation: 'Toiling, growing weary, and earned labor (יְגִיעַ).', status: 'reviewed' }
  };

  // Extend existing reviewed lexemes with new inflected / prefixed forms seen in TT 3–5
  const EXTRA_FORMS_3B = {
    'lex.he.rav': [
      { vocalized: 'רַבּוֹ', grammar: 'his teacher / master (NOT “multiplied”!)' },
      { vocalized: 'רַבָּךְ', grammar: 'your teacher / master' },
      { vocalized: 'רַבִּי', grammar: 'Rabbi / my teacher' },
      { vocalized: 'רַבּוֹתַי', grammar: 'my teachers' },
      { vocalized: 'רָבוּ', grammar: 'his teacher (variant pointing)' },
      { vocalized: 'רַבּוֹתָיו', grammar: 'his teachers' }
    ],
    'lex.he.mah': [{ vocalized: 'מַה', grammar: 'what (before maqaf / gutturals)' }],
    'lex.he.be.prep': [{ vocalized: 'בִּי', grammar: 'in me / by me (Heb. — distinct from Aram. בֵּי)' }],
    'lex.he.le.prep': [{ vocalized: 'לִי', grammar: 'to me / for me' }, { vocalized: 'לִּי', grammar: 'to me (dagesh)' }],
    'lex.he.im.with': [{ vocalized: 'עִמִּי', grammar: 'with me' }],
    'lex.he.zeh': [{ vocalized: 'זוֹ', grammar: 'this (f. sg.)' }],
    'lex.he.kol': [{ vocalized: 'כֻּלָּן', grammar: 'all of them (f.)' }],
    'lex.he.shem': [
      { vocalized: 'שְׁמָם', grammar: 'their name' },
      { vocalized: 'לִשְׁמָהּ', grammar: 'for its own sake (Torah — f. suffix)' }
    ],
    'lex.he.chokhmah': [
      { vocalized: 'חָכְמָתוֹ', grammar: 'his/His wisdom' },
      { vocalized: 'חָכְמָתִי', grammar: 'my wisdom' },
      { vocalized: 'חָכְמַת', grammar: 'construct (wisdom of)' }
    ],
    'lex.he.lev': [{ vocalized: 'לִבְּךָ', grammar: 'your heart' }],
    'lex.he.peh': [{ vocalized: 'מִפִּיהוּ', grammar: 'from his mouth' }, { vocalized: 'מִפִּיו', grammar: 'from his mouth' }],
    'lex.he.davar': [{ vocalized: 'דְּבָרָיו', grammar: 'his words' }],
    'lex.he.maaseh': [{ vocalized: 'מַעֲשָׂיו', grammar: 'his deeds' }],
    'lex.he.bayit': [{ vocalized: 'בָּתֵּי', grammar: 'construct pl. (houses of)' }],
    'lex.he.chaver': [{ vocalized: 'חֲבֵרָיו', grammar: 'his colleagues / friends' }, { vocalized: 'חֲבֵרַי', grammar: 'my colleagues (NOT “authors”!)' }],
    'lex.he.talmid': [{ vocalized: 'תַּלְמִידָיו', grammar: 'his students' }],
    'lex.he.talmud': [{ vocalized: 'תַּלְמוּדוֹ', grammar: 'his study' }],
    'lex.he.yom': [{ vocalized: 'יוֹמוֹ', grammar: 'his day' }],
    'lex.he.laylah': [{ vocalized: 'לֵילוֹ', grammar: 'his night' }, { vocalized: 'לֵילוֹתָיו', grammar: 'his nights' }],
    'lex.he.koach': [{ vocalized: 'כֹּחֶכָה', grammar: 'your strength (pausal Biblical form)' }],
    'lex.he.daat': [{ vocalized: 'דֵּעוֹתָיו', grammar: 'his opinions / character traits' }],
    'lex.he.yirah': [{ vocalized: 'יִרְאָתוֹ', grammar: 'his/His awe' }],
    'lex.he.eimah': [{ vocalized: 'אֵימָתוֹ', grammar: 'awe/fear of him' }],
    'lex.he.ir': [{ vocalized: 'עִירָם', grammar: 'their city' }],
    'lex.he.am': [{ vocalized: 'עַמֵּי', grammar: 'construct pl. (peoples of — in עַמֵּי הָאָרֶץ)' }],
    'lex.he.et.time': [{ vocalized: 'שְׁעַת', grammar: 'hour/time of' }],
    'lex.he.shaah': [{ vocalized: 'שְׁעַת', grammar: 'time/hour of' }],
    'lex.he.chayim': [{ vocalized: 'חַיֵּי', grammar: 'construct (life of)' }, { vocalized: 'חַיָּי', grammar: 'my life' }],
    'lex.he.mavet': [{ vocalized: 'מוֹתָם', grammar: 'their death' }],
    'lex.he.sof': [{ vocalized: 'סוֹפוֹ', grammar: 'his/its end' }, { vocalized: 'סוֹפָהּ', grammar: 'her/its end' }],
    'lex.he.techilah': [{ vocalized: 'תְּחִלַּת', grammar: 'construct (beginning of)' }],
    'lex.he.acharit': [{ vocalized: 'אַחֲרִיתֶךָ', grammar: 'your end' }],
    'lex.he.amar': [
      { vocalized: 'לוֹמַר', grammar: 'Rabbinic infinitive (to say)' },
      { vocalized: 'תֹּאמַר', grammar: 'future 2m. sg. (you might say)' },
      { vocalized: 'יֹאמַר', grammar: 'future 3m. sg. (will say)' },
      { vocalized: 'יֹאמְרוּ', grammar: 'future 3pl.' },
      { vocalized: 'אוֹמְרִים', grammar: 'present m. pl.' },
      { vocalized: 'אוֹמְרוֹ', grammar: 'his saying' }
    ],
    'lex.he.asah': [
      { vocalized: 'יַעֲשֶׂה', grammar: 'future 3m. sg.' },
      { vocalized: 'עֲשֵׂה', grammar: 'imperative m. sg. (make! / positive mitzvah)' },
      { vocalized: 'תַּעֲשֵׂם', grammar: 'future 2m. sg. + them (make them)' },
      { vocalized: 'נַעֲשֵׂית', grammar: 'Nif’al f. sg. (is done / made)' }
    ],
    'lex.he.hayah': [
      { vocalized: 'יְהֵא', grammar: 'jussive / Rabbinic future (let it be)' },
      { vocalized: 'יְהִי', grammar: 'jussive 3m. sg. (may it be)' },
      { vocalized: 'תְּהֵא', grammar: 'future 3f. sg.' },
      { vocalized: 'יְהוּ', grammar: 'future 3pl. (Rabbinic)' },
      { vocalized: 'הֱוֵי', grammar: 'imperative m. sg. (be!)' }
    ],
    'lex.he.akhal': [
      { vocalized: 'תֹּאכַל', grammar: 'future 2m. sg. (you shall eat)' },
      { vocalized: 'תֹאכֵל', grammar: 'future 2m. sg. (pausal)' },
      { vocalized: 'אוֹכַלְתּוֹ', grammar: 'consumes it' },
      { vocalized: 'תְּאָכְלֵהוּ', grammar: 'will consume him' }
    ],
    'lex.he.shamar': [
      { vocalized: 'יִשְׁמְרוּ', grammar: 'future 3pl. (will guard/keep)' }
    ],
    'lex.he.dibber': [
      { vocalized: 'וַיְדַבֵּר', grammar: 'vayiktol (and spoke)' }
    ],
    'lex.he.raah': [
      { vocalized: 'יִרְאֶה', grammar: 'future 3m. sg. (will see)' },
      { vocalized: 'יִרְאֶנּוּ', grammar: 'future 3m. sg. + him (sees him)' },
      { vocalized: 'רוֹאִים', grammar: 'present m. pl. (see)' }
    ],
    'lex.he.shama': [
      { vocalized: 'שׁוֹמְעִים', grammar: 'present m. pl. (hear)' },
      { vocalized: 'נִשְׁמָעִים', grammar: 'Nif’al part. m. pl. (are heard / accepted)' }
    ],
    'lex.he.natan': [{ vocalized: 'נוֹתְנִים', grammar: 'present m. pl. (give)' }],
    'lex.he.ba': [{ vocalized: 'יָבוֹא', grammar: 'future 3m. sg. (will come)' }],
    'lex.he.hevi': [{ vocalized: 'מְבִיאוֹ', grammar: 'brings him' }],
    'lex.he.hotzi': [{ vocalized: 'יוֹצִיא', grammar: 'future 3m. sg. (will bring out)' }],
    'lex.he.kara': [{ vocalized: 'אֶקְרָא', grammar: 'future 1sg. (I will call)' }, { vocalized: 'קָרָא', grammar: 'past 3m. sg.' }],
    'lex.he.tzivah': [{ vocalized: 'צִוּוּ', grammar: 'past 3pl. (they commanded)' }, { vocalized: 'יְצַוֶּה', grammar: 'future 3m. sg.' }],
    'lex.he.horah': [{ vocalized: 'מוֹרֶה', grammar: 'teacher / one who rules halachah' }, { vocalized: 'מוֹרִי', grammar: 'my teacher / teachers of' }],
    'lex.he.bikesh': [{ vocalized: 'יְבַקְשׁוּ', grammar: 'future 3pl.' }, { vocalized: 'יְבַקְּשׁוּ', grammar: 'future 3pl.' }, { vocalized: 'מְבַקְּשִׁים', grammar: 'present m. pl.' }],
    'lex.he.hifsik': [{ vocalized: 'יַפְסִיק', grammar: 'future 3m. sg. (will interrupt)' }],
    'lex.he.hikhnis': [{ vocalized: 'יִכָּנֵס', grammar: 'Nif’al future 3m. sg. (will enter)' }, { vocalized: 'נִכְנָס', grammar: 'Nif’al past/pres. (enters)' }],
    'lex.he.hitkayem': [
      { vocalized: 'לְקַיֵּם', grammar: 'Pi’el inf. (to fulfill / uphold)' },
      { vocalized: 'לְקַיְּמָהּ', grammar: 'to fulfill it (f.)' },
      { vocalized: 'מְקַיֵּם', grammar: 'Pi’el part. (upholds / fulfills)' },
      { vocalized: 'מִתְקַיְּמִין', grammar: 'present m. pl. (endure)' },
      { vocalized: 'מִתְקַיֶּמֶת', grammar: 'present f. sg. (endures)' },
      { vocalized: 'קַיָּם', grammar: 'adj. (exists / valid)' }
    ],
    'lex.he.hitrashel': [{ vocalized: 'מִתְרַשְּׁלִין', grammar: 'present m. pl. (are negligent)' }],
    'lex.he.nehenah': [{ vocalized: 'הַנֶּהֱנֶה', grammar: 'one who derives benefit' }],
    'lex.he.higia': [{ vocalized: 'הִגִּיעַ', grammar: 'past 3m. sg. (arrived / reached)' }],
    'lex.he.hiniach': [{ vocalized: 'הֵנִיחַ', grammar: 'past 3m. sg. (left / abandoned)' }],
    'lex.he.sam': [{ vocalized: 'מֵשִׂים', grammar: 'Hif’il part. (places / makes)' }],
    'lex.he.nasa': [{ vocalized: 'נְשָׂאוֹ', grammar: 'carried/impelled him' }, { vocalized: 'נוֹשְׂאִים', grammar: 'carry / lift (pl.)' }],
    'lex.he.ratzah': [{ vocalized: 'יִרְצֶה', grammar: 'future 3m. sg. (wants)' }],
    'lex.he.asak': [{ vocalized: 'עֲסָקַי', grammar: 'my business affairs' }, { vocalized: 'עֲסוּקִין', grammar: 'engaged / busy (pl.)' }],
    'lex.he.chok': [{ vocalized: 'יְחֹקְקוּ', grammar: 'Po’el future 3pl. (they decree / enact — Proverbs 8:15)' }],
    'lex.he.shenayim': [{ vocalized: 'שְׁנֵים', grammar: 'two (in שְׁנֵים עָשָׂר = twelve)' }],
    'lex.he.min': [{ vocalized: 'מִמֶּנָּה', grammar: 'from her / from it (f.)' }],
    'lex.he.elohim': [{ vocalized: 'בֵּאלֹהִים', grammar: 'in / against God' }],
    'lex.he.asur': [{ vocalized: 'אִסּוּר', grammar: 'noun (prohibition / forbidden thing)' }, { vocalized: 'בְּאִסּוּרוֹ', grammar: 'in his forbidden act / prohibition' }],
    'lex.he.tamim': [{ vocalized: 'תָּם', grammar: 'm. sg. (sincere / upright / simple)' }],
    'lex.he.tov': [{ vocalized: 'מוּטָב', grammar: 'better / improved (לַמּוּטָב = for the better)' }],
    'lex.he.hiniach': [{ vocalized: 'יָנוּחַ', grammar: 'Pa’al future 3m. sg. (will rest / settle)' }],
    'lex.he.sar': [{ vocalized: 'מֵסִיר', grammar: 'Hif’il part. m. sg. (removes / sets aside)' }],
    'lex.he.nahag': [{ vocalized: 'מַנְהִיגִין', grammar: 'Hif’il part. pl. (guide / lead)' }],
    'lex.he.kadosh': [{ vocalized: 'וַיִּקָּדֵשׁ', grammar: 'Nif’al vayiktol (and was sanctified)' }],
    'lex.he.churban': [{ vocalized: 'חֻרְבַּן', grammar: 'construct (destruction of)' }],
    'lex.he.bittel': [{ vocalized: 'לִבָּטֵל', grammar: 'Nif’al inf. (to be neglected / idle)' }, { vocalized: 'בְּטֵלָה', grammar: 'noun/adj. f. (idleness / nullified)' }],
    'lex.he.gadol': [{ vocalized: 'לְהִתְגַּדֵּל', grammar: 'Hitpa’el inf. (to aggrandize oneself)' }],
    'lex.he.barukh': [{ vocalized: 'נָאֶה', grammar: 'adj. (fitting / becoming)' }],
    'lex.he.heitiv': [{ vocalized: 'לְהֵיטִבְךָ', grammar: 'to do good to you' }],
    'lex.he.padah': [{ vocalized: 'פּוֹדֶה', grammar: 'present m. sg. (redeems)' }],
    'lex.he.pinah': [{ vocalized: 'אֶפָּנֶה', grammar: 'Nif’al future 1sg. (I will be free)' }, { vocalized: 'תִּפָּנֶה', grammar: 'Nif’al future 2m. sg.' }],
    'lex.he.hukhan': [{ vocalized: 'מוּכָן', grammar: 'adj. (ready / prepared)' }],
    'lex.he.male': [{ vocalized: 'מְלֹא', grammar: 'construct (fullness of / as far as)' }],
    'lex.he.parnes': [{ vocalized: 'יִתְפַּרְנֵס', grammar: 'Hitpa’el future 3m. sg.' }],
    'lex.he.patur': [{ vocalized: 'יִפָּטֵר', grammar: 'Nif’al future 3m. sg. (takes leave / departs)' }],
    'lex.he.kava': [{ vocalized: 'קֶבַע', grammar: 'noun (fixed / permanent)' }],
    'lex.he.kodesh': [{ vocalized: 'קְדֻשַּׁת', grammar: 'construct (holiness/sanctity of)' }],
    'lex.he.mishpat': [{ vocalized: 'מִשְׁפָּט', grammar: 'law / judgment' }],
    'lex.he.shemuah': [{ vocalized: 'שְׁמוּעָה', grammar: 'received report / oral tradition' }],
    'lex.he.shanah': [{ vocalized: 'שׁוֹנֶה', grammar: 'present m. sg. (teaches / reviews)' }, { vocalized: 'אֶשְׁנֶה', grammar: 'future 1sg. (I will study/review)' }],
    'lex.he.lifnei': [{ vocalized: 'לְפָנָיו', grammar: 'before him' }, { vocalized: 'בְּפָנָיו', grammar: 'in his presence' }, { vocalized: 'מִלְּפָנָיו', grammar: 'from before him' }, { vocalized: 'בִּפְנֵיהֶם', grammar: 'in their presence' }],
    'lex.he.achar.after': [{ vocalized: 'אַחֲרָיו', grammar: 'after him' }, { vocalized: 'לְאַחַר', grammar: 'after / afterwards' }],
    'lex.he.bosh': [{ vocalized: 'בּוֹשׁ', grammar: 'is ashamed' }],
    'lex.he.nikhlam': [{ vocalized: 'לְהַכְלִימָן', grammar: 'Hif’il inf. + them (to humiliate them)' }],
    'lex.he.lamad.learn': [
      { vocalized: 'לָמֵד', grammar: 'adj./part. (learns — in לָמַדְתָּ / לָמֵד)' },
      { vocalized: 'לִמֵּד', grammar: 'Pi’el past (taught)' }
    ],
    'lex.he.limmed.teach': [
      { vocalized: 'לִמְּדָם', grammar: 'taught them' },
      { vocalized: 'מִתְלַמְּדִין', grammar: 'Hitpa’el part. pl. (train/study)' }
    ],
    'lex.he.malkhut': [{ vocalized: 'מַלְכוּת', grammar: 'royalty / kingship' }],
    'lex.he.melekh': [{ vocalized: 'יִמְלֹכוּ', grammar: 'Pa’al future 3pl. (will reign)' }],
    'lex.he.shoresh': [{ vocalized: 'שֹׁרֶשׁ', grammar: 'root' }],
    'lex.he.taanug': [{ vocalized: 'תַּעֲנוּגֵי', grammar: 'construct pl. (delights of)' }],
    'lex.he.kavod': [{ vocalized: 'לְכַבֵּד', grammar: 'Pi’el inf. (to honor)' }, { vocalized: 'כְּבוֹדוֹ', grammar: 'his honor' }],
    'lex.he.hiskil': [{ vocalized: 'מַחְכִּים', grammar: 'Hif’il part. (makes wise — see lex.he.hichkim)' }]
  };

  const LEXEMES_3B = {
    // --- Pronouns, Particles, Aramaic ---
    'lex.he.hi': {
      id: 'lex.he.hi', language: 'hebrew', headword: { vocalized: 'הִיא' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.hi.she', gloss: 'she / it / is (f. sg.)', domain: ['general'] }],
      forms: [{ vocalized: 'הִיא', grammar: '3f. sg. pronoun' }],
      rich: { core: 'Third-person feminine singular pronoun (“she / it”); also links subject and predicate as “is”.', biblical: 'TT 3:3: “אֵין לְךָ מִצְוָה... שֶׁהִיא שְׁקוּלָה כְּנֶגֶד תַּלְמוּד תּוֹרָה”.', daily: ['שֶׁהִיא — that she/it is'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.keneged': {
      id: 'lex.he.keneged', language: 'hebrew', headword: { vocalized: 'כְּנֶגֶד' }, partOfSpeech: 'particle', rootId: null,
      senses: [
        { id: 'sense.keneged.equal', gloss: 'equal to / equivalent to / corresponding to', domain: ['rabbinic', 'halachah'] },
        { id: 'sense.keneged.opposite', gloss: 'opposite / facing (נֶגֶד)', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'כְּנֶגֶד', grammar: 'preposition' }, { vocalized: 'נֶגְדִּי', grammar: 'before me / opposite me' }],
      rich: { core: 'Corresponding to, opposite, or equal in value (Pe’ah 1:1: “וְתַלְמוּד תּוֹרָה כְּנֶגֶד כֻּלָּם”).', biblical: 'Psalms 89:37 (“כַשֶּׁמֶשׁ נֶגְדִּי”); TT 3:3.', daily: ['כְּנֶגֶד כֻּלָּם — equal to them all'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shema': {
      id: 'lex.he.shema', language: 'hebrew', headword: { vocalized: 'שֶׁמָּא' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.shema.perhaps', gloss: 'perhaps / lest / might (you say)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'שֶׁמָּא', grammar: 'conjunction' }],
      rich: { core: 'Rabbinic particle meaning “perhaps / lest” (e.g., שֶׁמָּא תֹּאמַר = “lest you say”).', biblical: 'TT 3:1: “שֶׁמָּא תֹּאמַר שֶׁאוֹתָם הַכְּתָרִים גְּדוֹלִים מִכֶּתֶר תּוֹרָה”.', daily: ['שֶׁמָּא תֹּאמַר — lest you say'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.keilu': {
      id: 'lex.he.keilu', language: 'hebrew', headword: { vocalized: 'כְּאִלּוּ' }, spellings: ['כאילו'], partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.keilu.asif', gloss: 'as if / as though', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּאִלּוּ', grammar: 'conjunction' }],
      rich: { core: 'As if / as though (compound of כְּ + אִלּוּ).', biblical: 'TT 4:1, TT 5:1: “כְּאִלּוּ חוֹלֵק עַל הַשְּׁכִינָה”.', daily: ['כְּאִלּוּ — as if'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kamah': {
      id: 'lex.he.kamah', language: 'hebrew', headword: { vocalized: 'כַּמָּה' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.kamah.howmany', gloss: 'how many / several / how much', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'כַּמָּה', grammar: 'interrogative/quantifier' }],
      rich: { core: 'How many, how much, or several (כַּמָּה פְּעָמִים = several times).', biblical: 'TT 4:4: “אֲפִלּוּ כַּמָּה פְּעָמִים”.', daily: ['כַּמָּה פְּעָמִים — several times'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.klum': {
      id: 'lex.he.klum', language: 'hebrew', headword: { vocalized: 'כְּלוּם' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.klum.anything', gloss: 'anything / nothing / at all (in questions)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּלוּם', grammar: 'pronoun' }],
      rich: { core: 'Anything at all (Rabbinic Hebrew; used in rhetorical questions and negations).', biblical: 'TT 4:4: “וְאַל תֹּאמַר כְּלוּם”.', daily: ['שׁוּם כְּלוּם — nothing at all'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kegon': {
      id: 'lex.he.kegon', language: 'hebrew', headword: { vocalized: 'כְּגוֹן' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.kegon.suchas', gloss: 'such as / for example', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'כְּגוֹן', grammar: 'preposition' }],
      rich: { core: 'For example / such as (Aramaic-influenced Rabbinic connector).', biblical: 'TT 5:2: “כְּגוֹן שֶׁרָאָה אָדָם עוֹבֵר עֲבֵרָה”.', daily: ['כְּגוֹן — for example'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.eizehu': {
      id: 'lex.he.eizehu', language: 'hebrew', headword: { vocalized: 'אֵיזֶהוּ' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.eizehu.whois', gloss: 'who is? / which is?', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'אֵיזֶהוּ', grammar: 'interrogative (אֵי + זֶה + הוּא)' }],
      rich: { core: 'Classical Mishnaic interrogative “who is? / which one is?”', biblical: 'TT 5:1: “וְאֵיזֶהוּ הַחוֹלֵק עַל רַבּוֹ?”; Avot 4:1 (“אֵיזֶהוּ חָכָם”).', daily: ['אֵיזֶהוּ — who/which is'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.efshar': {
      id: 'lex.he.efshar', language: 'hebrew', headword: { vocalized: 'אֶפְשָׁר' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.efshar.possible', gloss: 'possible / it is possible', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'אֶפְשָׁר', grammar: 'predicate adverb' }],
      rich: { core: 'Possible / feasible (contrasted with אִי אֶפְשָׁר “impossible”).', biblical: 'TT 3:4: “אִם אֶפְשָׁר לַמִּצְוָה לְהֵעָשׂוֹת עַל יְדֵי אֲחֵרִים”.', daily: ['אֶפְשָׁר — possible'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tachat': {
      id: 'lex.he.tachat', language: 'hebrew', headword: { vocalized: 'תַּחַת' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.tachat.because', gloss: 'because / instead of / under (תַּחַת אֲשֶׁר)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'תַּחַת', grammar: 'preposition' }],
      rich: { core: 'Under, beneath, instead of; in תַּחַת אֲשֶׁר, means “because / in return for the fact that.”', biblical: 'Deut. 28:47 (cited in TT 3:13): “תַּחַת אֲשֶׁר לֹא עָבַדְתָּ... בְּשִׂמְחָה”.', daily: ['תַּחַת — under / instead of'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shear': {
      id: 'lex.he.shear', language: 'hebrew', headword: { vocalized: 'שְׁאָר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shear.rest', gloss: 'rest / remainder / the other', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'שְׁאָר', grammar: 'construct noun' }],
      rich: { core: 'The remainder or the rest of something (שְׁאָר מַעֲשָׂיו = the rest of his deeds).', biblical: 'TT 3:5: “וְאַחַר כָּךְ עַל שְׁאָר מַעֲשָׂיו”.', daily: ['שְׁאָר הַדְּבָרִים — the rest of the things'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yeter': {
      id: 'lex.he.yeter', language: 'hebrew', headword: { vocalized: 'יֶתֶר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yeter.more', gloss: 'more than / exceeding (יֶתֶר עַל)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'יֶתֶר', grammar: 'm. sg.' }],
      rich: { core: 'More / remainder; in יֶתֶר עַל, means “even more than.”', biblical: 'TT 5:1: “חַיָּב אָדָם לְכַבֵּד אֶת רַבּוֹ... יֶתֶר עַל אָבִיו”.', daily: ['יֶתֶר עַל כֵּן — furthermore'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.harbeh': {
      id: 'lex.he.harbeh', language: 'hebrew', headword: { vocalized: 'הַרְבֵּה' }, partOfSpeech: 'adv', rootId: 'root.r-b-h',
      senses: [{ id: 'sense.harbeh.much', gloss: 'much / many / a great deal', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'הַרְבֵּה', grammar: 'adverb/quantifier' }],
      rich: { core: 'Much, many, or a lot (from ר–ב–ה, to increase).', biblical: 'TT 5:13: “וּמִתַּלְמִידַי יוֹתֵר מִכֻּלָּם / הַרְבֵּה”.', daily: ['תּוֹדָה הַרְבֵּה — many thanks'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mechata': {
      id: 'lex.he.meatah', language: 'hebrew', headword: { vocalized: 'מֵעַתָּה' }, partOfSpeech: 'adv', rootId: null,
      senses: [{ id: 'sense.meatah.fromnow', gloss: 'from now on / therefore / henceforth', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מֵעַתָּה', grammar: 'adverb (מִן + עַתָּה)' }],
      rich: { core: 'From now on, or logically “consequently / it follows that.”', biblical: 'TT 4:6.', daily: ['עַתָּה — now'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hoy': {
      id: 'lex.he.hoy', language: 'hebrew', headword: { vocalized: 'הוֹי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.hoy.ho', gloss: 'ho! / alas! / woe! (calling attention)', domain: ['biblical'] }],
      forms: [{ vocalized: 'הוֹי', grammar: 'interjection' }],
      rich: { core: 'Prophetic exclamation calling out (“Ho! / O! / Woe!”).', biblical: 'Isaiah 55:1 (cited in TT 3:9): “הוֹי כָּל צָמֵא לְכוּ לַמַּיִם”.', daily: ['הוֹי — alas / O'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ashrei': {
      id: 'lex.he.ashrei', language: 'hebrew', headword: { vocalized: 'אַשְׁרֵי' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.ashrei.fortunate', gloss: 'happy / fortunate / praiseworthy is', domain: ['biblical', 'liturgy', 'rabbinic'] }],
      forms: [{ vocalized: 'אַשְׁרֵי', grammar: 'construct' }, { vocalized: 'אַשְׁרֶיךָ', grammar: 'fortunate are you!' }],
      rich: { core: '“Fortunate / blessed is…” (Avot 6:4: “אַשְׁרֶיךָ בָּעוֹלָם הַזֶּה”).', biblical: 'Psalms 128:2 (cited in TT 3:10): “יְגִיעַ כַּפֶּיךָ כִּי תֹאכֵל אַשְׁרֶיךָ וְטוֹב לָךְ”.', daily: ['אַשְׁרֵי יוֹשְׁבֵי בֵיתֶךָ — praiseworthy are those who dwell in Your house'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shnei-asar': {
      id: 'lex.he.asar', language: 'hebrew', headword: { vocalized: 'עָשָׂר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.asar.ten', gloss: 'ten / -teen (in compound numbers 11–19)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עָשָׂר', grammar: 'numeral (10 / -teen)' }],
      rich: { core: 'Combines with units to form 11–19 (e.g., שְׁנֵים עָשָׂר = twelve). Distinct from עֹשֶׁר (“wealth”).', biblical: 'TT 5:2: “שְׁנֵים עָשָׂר מִיל” (12 mil).', daily: ['שְׁנֵים עָשָׂר — twelve'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.osher': {
      id: 'lex.he.osher', language: 'hebrew', headword: { vocalized: 'עֹשֶׁר' }, spellings: ['עושר'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.osher.wealth', gloss: 'wealth / riches / affluence', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עֹשֶׁר', grammar: 'm. sg.' }],
      rich: { core: 'Material wealth or riches (spelled with sin שׂ — distinct from אֹשֶׁר “happiness”).', biblical: 'TT 3:6 (“הָעֹשֶׁר”) & TT 3:10 (“מֵעֹשֶׁר”).', daily: ['עֹשֶׁר — wealth'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.oni': {
      id: 'lex.he.oni', language: 'hebrew', headword: { vocalized: 'עֹנִי' }, spellings: ['עוני'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.oni.poverty', gloss: 'poverty / affliction / hardship', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'עֹנִי', grammar: 'm. sg.' }],
      rich: { core: 'Poverty or hardship (related to עָנִי “poor person”).', biblical: 'Avot 4:9 (cited in TT 3:10): one who fulfills Torah from poverty (“מֵעֹנִי”) will fulfill it from wealth.', daily: ['עֹנִי — poverty'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.arc.ha': {
      id: 'lex.arc.ha', language: 'aramaic', headword: { vocalized: 'הָא' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.arc.ha.behold', gloss: 'behold / from this (Aramaic: הָא לָמַדְתָּ)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'הָא', grammar: 'demonstrative (Aram.)' }],
      rich: { core: 'Aramaic demonstrative “this / behold” (e.g., הָא לָמַדְתָּ = “from this you have learned”).', biblical: 'TT 3:1: “הָא לָמַדְתָּ שֶׁכֶּתֶר תּוֹרָה גָּדוֹל מִשְּׁנֵיהֶם”.', daily: ['הָא לַחְמָא עַנְיָא — this is the bread of affliction'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.arc.lav': {
      id: 'lex.arc.lav', language: 'aramaic', headword: { vocalized: 'לָאו' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.arc.lav.not', gloss: 'no / not / if not (Aramaic = Hebrew לֹא)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'לָאו', grammar: 'negation (Aram.)' }],
      rich: { core: 'Aramaic negation “no / not” (in וְאִם לָאו = “and if not”; also noun “a negative commandment”).', biblical: 'TT 3:4: “וְאִם לָאו יַעֲשֶׂה הַמִּצְוָה”.', daily: ['וְאִם לָאו — and if not'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.arc.abba': {
      id: 'lex.arc.abba', language: 'aramaic', headword: { vocalized: 'אַבָּא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.abba.father', gloss: 'father / Abba (Aramaic title & address)', domain: ['aramaic', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'אַבָּא', grammar: 'm. sg. emphatic (Aram.)' }],
      rich: { core: 'Aramaic emphatic form of אָב (“father”), used both as an affectionate address and in respectful titles like אַבָּא מָרִי (“my honored father”).', biblical: 'TT 4:3: “כָּךְ אָמַר אַבָּא מָרִי” (“thus said my father, my master”).', daily: ['אַבָּא — Dad / father'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.arc.mari': {
      id: 'lex.arc.mari', language: 'aramaic', headword: { vocalized: 'מָרִי' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.mari.mymaster', gloss: 'my master / my lord / my teacher (Aramaic: מָר + י)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'מָרִי', grammar: 'm. sg. + my (Aram.: NOT “rebellion/bitterness”!)' }],
      rich: { core: 'Aramaic title מָר (“master”) + 1st person suffix ־ִי (“my”) — e.g., אַבָּא מָרִי (“my honored father/master”). Distinct from Hebrew מֶרִי (“rebellion”).', biblical: 'TT 4:3 (quoting Kiddushin 31b): “אָמַר אַבָּא מָרִי”.', daily: ['אַבָּא מָרִי — my revered father'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.arc.rabbana': {
      id: 'lex.arc.rabbana', language: 'aramaic', headword: { vocalized: 'רַבָּנָא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.arc.rabbana.ourmaster', gloss: 'our master / our teacher (Aramaic)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'רַבָּנָא', grammar: 'm. sg. + our (Aram.)' }],
      rich: { core: 'Aramaic title meaning “our master / our Rabbi” (used in place of calling one’s father by his bare name, TT 4:3).', biblical: 'TT 4:3: “רַבָּנָא שֶׁלִּמְּדֵנִי”.', daily: ['רַבָּנַן — our Sages'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.beino': {
      id: 'lex.he.beino', language: 'hebrew', headword: { vocalized: 'בֵּינוֹ' }, partOfSpeech: 'particle', rootId: null,
      senses: [{ id: 'sense.beino.betweenhim', gloss: 'between him (and…)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'בֵּינוֹ', grammar: 'prep. + him (NOT “understand! pl.” בִּינוּ)' }],
      rich: { core: 'Preposition בֵּין (“between”) + 3rd person suffix ־וֹ (“him”).', biblical: 'TT 4:2: “יוֹשֵׁב בֵּינוֹ לְבֵין הָעָם” (sitting between the rabbi and the audience).', daily: ['בֵּינוֹ לְבֵין עַצְמוֹ — between himself and himself'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },

    // --- Core Nouns: Crowns, Study Hall, Respect, Halachah ---
    'lex.he.keter': {
      id: 'lex.he.keter', language: 'hebrew', headword: { vocalized: 'כֶּתֶר' }, partOfSpeech: 'noun', rootId: 'root.k-t-r',
      senses: [{ id: 'sense.keter.crown', gloss: 'crown / diadem', domain: ['rabbinic', 'general'] }],
      forms: [
        { vocalized: 'כֶּתֶר', grammar: 'm. sg.' },
        { vocalized: 'כְּתָרִים', grammar: 'm. pl. (crowns)' },
        { vocalized: 'כִּתְרָהּ', grammar: 'her/its crown' }
      ],
      rich: { core: 'A royal or spiritual crown (from כ–ת–ר).', biblical: 'Opens TT 3:1 (Avot 4:13): “בִּשְׁלֹשָׁה כְּתָרִים נִכְתְּרוּ יִשְׂרָאֵל: כֶּתֶר תּוֹרָה וְכֶתֶר כְּהֻנָּה וְכֶתֶר מַלְכוּת”.', daily: ['כֶּתֶר תּוֹרָה — the crown of Torah'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kehunah': {
      id: 'lex.he.kehunah', language: 'hebrew', headword: { vocalized: 'כְּהֻנָּה' }, spellings: ['כהונה'], partOfSpeech: 'noun', rootId: 'root.k-h-n',
      senses: [{ id: 'sense.kehunah.priesthood', gloss: 'priesthood (Kehunah)', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'כְּהֻנָּה', grammar: 'f. sg.' }, { vocalized: 'כְּהֻנַּת', grammar: 'construct (priesthood of)' }],
      rich: { core: 'The hereditary priesthood of Aaron and his sons (from כ–ה–ן).', biblical: 'Numbers 25:13 (cited in TT 3:1): “בְּרִית כְּהֻנַּת עוֹלָם”.', daily: ['כֶּתֶר כְּהֻנָּה — the crown of priesthood'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kohen': {
      id: 'lex.he.kohen', language: 'hebrew', headword: { vocalized: 'כֹּהֵן' }, spellings: ['כהן'], partOfSpeech: 'noun', rootId: 'root.k-h-n',
      senses: [{ id: 'sense.kohen.priest', gloss: 'priest (Kohen, descendant of Aaron)', domain: ['biblical', 'halachah', 'general'] }],
      forms: [{ vocalized: 'כֹּהֵן', grammar: 'm. sg.' }, { vocalized: 'כֹהֵן', grammar: 'm. sg. (rafe)' }, { vocalized: 'כֹּהֲנִים', grammar: 'm. pl.' }],
      rich: { core: 'A priest of Aaron’s lineage who served in the Temple (from כ–ה–ן).', biblical: 'TT 3:2 (“כֹּהֵן גָּדוֹל”) & Malachi 2:7 (cited in TT 4:1).', daily: ['כֹּהֵן גָּדוֹל — High Priest'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.midrash': {
      id: 'lex.he.midrash', language: 'hebrew', headword: { vocalized: 'מִדְרָשׁ' }, partOfSpeech: 'noun', rootId: 'root.d-r-sh',
      senses: [
        { id: 'sense.midrash.hall', gloss: 'study hall (בֵּית הַמִּדְרָשׁ)', domain: ['rabbinic', 'general'] },
        { id: 'sense.midrash.exposition', gloss: 'Midrash / homiletic & legal Torah exposition', domain: ['rabbinic'] }
      ],
      forms: [{ vocalized: 'מִדְרָשׁ', grammar: 'm. sg.' }],
      rich: { core: 'Study, Torah exposition (Midrash), or study hall (בֵּית הַמִּדְרָשׁ), from ד–ר–שׁ.', biblical: 'TT 3:6, TT 4:2, TT 4:7.', daily: ['בֵּית הַמִּדְרָשׁ — study hall'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mishnah': {
      id: 'lex.he.mishnah', language: 'hebrew', headword: { vocalized: 'מִשְׁנָה' }, partOfSpeech: 'noun', rootId: 'root.sh-n-h',
      senses: [{ id: 'sense.mishnah.mishnah', gloss: 'Mishnah (Oral Law compilation) / Mishneh Torah', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'מִשְׁנָה', grammar: 'f. sg.' }, { vocalized: 'משנה', grammar: 'unpointed (Mishnah / Mishneh)' }],
      rich: { core: 'The foundational codification of the Oral Torah (from שׁ–נ–ה, to repeat/review).', biblical: 'Core text of Jewish law studied after Mikra.', daily: ['פִּרְקֵי מִשְׁנָה — chapters of Mishnah'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.halachah': {
      id: 'lex.he.halachah', language: 'hebrew', headword: { vocalized: 'הֲלָכָה' }, partOfSpeech: 'noun', rootId: 'root.h-l-k',
      senses: [{ id: 'sense.halachah.law', gloss: 'Halachah (Jewish law / ruling)', domain: ['halachah', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'הֲלָכָה', grammar: 'f. sg.' }, { vocalized: 'הֲלָכוֹת', grammar: 'f. pl. (laws)' }],
      rich: { core: 'Jewish law — literally “the path to walk” (from ה–ל–ך).', biblical: 'TT 4:4: “שֶׁיָּבִינוּ עֹמֶק הַהֲלָכָה”.', daily: ['הֲלָכָה לְמַעֲשֶׂה — practical Jewish law'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.aggadah': {
      id: 'lex.he.aggadah', language: 'hebrew', headword: { vocalized: 'אַגָּדָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.aggadah.aggadah', gloss: 'Aggadah (Rabbinic stories, ethics & homiletics)', domain: ['rabbinic'] }],
      forms: [{ vocalized: 'אַגָּדָה', grammar: 'f. sg.' }],
      rich: { core: 'Non-legal Rabbinic teachings: parables, theology, history, and moral lessons.', biblical: 'TT 4:6: distinguishing Halachah, Midrash, and Aggadah.', daily: ['דִּבְרֵי אַגָּדָה — words of Aggadah'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shalom': {
      id: 'lex.he.shalom', language: 'hebrew', headword: { vocalized: 'שָׁלוֹם' }, partOfSpeech: 'noun', rootId: 'root.sh-l-m',
      senses: [
        { id: 'sense.shalom.peace', gloss: 'peace / harmony / well-being', domain: ['general', 'biblical', 'liturgy'] },
        { id: 'sense.shalom.greeting', gloss: 'greeting of “Shalom” (שָׁלוֹם עָלֶיךָ)', domain: ['halachah', 'general'] }
      ],
      forms: [{ vocalized: 'שָׁלוֹם', grammar: 'm. sg.' }],
      rich: { core: 'Peace, wholeness, harmony, and formal greeting (from שׁ–ל–ם).', biblical: 'TT 5:6: a student must not greet his teacher casually like a peer, but say “שָׁלוֹם עָלֶיךָ רַבִּי”.', daily: ['שָׁלוֹם עָלֶיךָ — peace be upon you'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.horaah': {
      id: 'lex.he.horaah', language: 'hebrew', headword: { vocalized: 'הוֹרָאָה' }, partOfSpeech: 'noun', rootId: 'root.y-r-h',
      senses: [{ id: 'sense.horaah.ruling', gloss: 'halachic ruling / instruction / authority to decide law', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'הוֹרָאָה', grammar: 'f. sg.' }],
      rich: { core: 'Authoritative halachic instruction or legal decision (from י–ר–ה, the root of תּוֹרָה).', biblical: 'TT 5:2–4: a student who has not reached the level of “הוֹרָאָה” may not issue rulings.', daily: ['שְׁאֵלַת הוֹרָאָה — a halachic question'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.reshut': {
      id: 'lex.he.reshut', language: 'hebrew', headword: { vocalized: 'רְשׁוּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.reshut.permission', gloss: 'permission / authorization', domain: ['general', 'halachah'] },
        { id: 'sense.reshut.domain', gloss: 'domain / jurisdiction', domain: ['halachah'] }
      ],
      forms: [{ vocalized: 'רְשׁוּת', grammar: 'f. sg.' }],
      rich: { core: 'Permission, authorization, or legal domain.', biblical: 'TT 4:2 & TT 5:2 (“בִּרְשׁוּת רַבּוֹ”, with his teacher’s permission).', daily: ['לִטֹּל רְשׁוּת — to ask permission'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mora': {
      id: 'lex.he.mora', language: 'hebrew', headword: { vocalized: 'מוֹרָא' }, partOfSpeech: 'noun', rootId: 'root.y-r-a',
      senses: [{ id: 'sense.mora.awe', gloss: 'awe / deep reverence / respect', domain: ['biblical', 'rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'מוֹרָא', grammar: 'm. sg.' }],
      rich: { core: 'Deep awe and reverence (from י–ר–א).', biblical: 'Avot 4:12 & TT 5:1: “מוֹרָא רַבָּךְ כְּמוֹרָא שָׁמַיִם”.', daily: ['מוֹרָא שָׁמַיִם — awe of Heaven'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ruach': {
      id: 'lex.he.ruach', language: 'hebrew', headword: { vocalized: 'רוּחַ' }, partOfSpeech: 'noun', rootId: 'root.r-w-ch',
      senses: [
        { id: 'sense.ruach.spirit', gloss: 'spirit / mind / disposition (e.g., גַּס רוּחַ = arrogant)', domain: ['biblical', 'mussar', 'general'] },
        { id: 'sense.ruach.wind', gloss: 'wind / breath', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'רוּחַ', grammar: 'f./m. sg.' }],
      rich: { core: 'Spirit, attitude, or wind (from ר–ו–ח). In “גַּס רוּחַ” = arrogant; in “שְׁפַל רוּחַ” = humble.', biblical: 'Isaiah 57:15 (TT 3:9): “שְׁפַל רוּחַ”; TT 5:4: “רָשָׁע, שׁוֹטֶה וְגַס רוּחַ”.', daily: ['רוּחַ הַקֹּדֶשׁ — Divine inspiration'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kol-voice': {
      id: 'lex.he.kol.voice', language: 'hebrew', headword: { vocalized: 'קוֹל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kol.voice', gloss: 'voice / sound', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'קוֹל', grammar: 'm. sg.' }, { vocalized: 'קוֹלוֹ', grammar: 'his voice' }],
      rich: { core: 'Voice or audible sound.', biblical: 'TT 3:12 (“קוֹלוֹ”) & TT 4:2 (the interpreter must not raise his voice above the rabbi’s).', daily: ['בְּקוֹל רָם — aloud'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.panim': {
      id: 'lex.he.panim', language: 'hebrew', headword: { vocalized: 'פָּנִים' }, partOfSpeech: 'noun', rootId: 'root.p-n-h',
      senses: [{ id: 'sense.panim.face', gloss: 'face / countenance / presence / inside', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'פָּנִים', grammar: 'pl. (face)' },
        { vocalized: 'פְּנֵי', grammar: 'construct (face/presence of)' },
        { vocalized: 'פָּנָיו', grammar: 'his face' }
      ],
      rich: { core: 'Face, outward expression, or presence (from פ–נ–ה).', biblical: 'TT 5:7: “לְהַקְבִּיל פְּנֵי רַבּוֹ בָּרֶגֶל” (to greet one’s teacher on a festival).', daily: ['סֵבֶר פָּנִים יָפוֹת — warm, welcoming face'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shamayim': {
      id: 'lex.he.shamayim', language: 'hebrew', headword: { vocalized: 'שָׁמַיִם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shamayim.heaven', gloss: 'Heaven / sky (also epithet for God)', domain: ['general', 'biblical', 'liturgy'] }],
      forms: [{ vocalized: 'שָׁמַיִם', grammar: 'dual (Heaven / sky)' }],
      rich: { core: 'Sky or Heaven; in Rabbinic Hebrew, often a reverential name for God (e.g., מוֹרָא שָׁמַיִם).', biblical: 'Genesis 1:1; TT 3:7; TT 5:1.', daily: ['יִרְאַת שָׁמַיִם — fear of Heaven'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.din': {
      id: 'lex.he.din', language: 'hebrew', headword: { vocalized: 'דִּין' }, partOfSpeech: 'noun', rootId: 'root.d-y-n',
      senses: [{ id: 'sense.din.law', gloss: 'law / judgment / legal verdict / trial', domain: ['halachah', 'biblical', 'general'] }],
      forms: [{ vocalized: 'דִּין', grammar: 'm. sg.' }, { vocalized: 'דִּינוֹ', grammar: 'his judgment / ruling' }],
      rich: { core: 'Law, strict justice, or judicial verdict (from ד–י–ן).', biblical: 'TT 3:5: “תְּחִלַּת דִּינוֹ שֶׁל אָדָם אֵינוֹ נִדּוֹן אֶלָּא עַל הַתַּלְמוּד”.', daily: ['בֵּית דִּין — rabbinical court'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.metargem': {
      id: 'lex.he.metargem', language: 'hebrew', headword: { vocalized: 'מְתַרְגֵּם' }, partOfSpeech: 'noun', rootId: 'root.t-r-g-m',
      senses: [{ id: 'sense.metargem.interpreter', gloss: 'interpreter / announcer (Amora repeating the rabbi’s lecture aloud)', domain: ['rabbinic', 'general'] }],
      forms: [
        { vocalized: 'מְתַרְגֵּם', grammar: 'm. sg.' },
        { vocalized: 'מְתֻרְגְּמָן', grammar: 'm. sg. (interpreter / translator)' }
      ],
      rich: { core: 'Translator or public announcer who relayed a Sage’s teaching to the assembly (from ת–ר–ג–ם).', biblical: 'TT 4:2–3: rules of etiquette between the Sage and his metargem.', daily: ['תַּרְגּוּם — translation'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.paam': {
      id: 'lex.he.paam', language: 'hebrew', headword: { vocalized: 'פַּעַם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.paam.time', gloss: 'time / occasion / instance', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'פַּעַם', grammar: 'f. sg.' }, { vocalized: 'פְּעָמִים', grammar: 'f. pl. (times / twice)' }],
      rich: { core: 'A single instance or time (plural פְּעָמִים = times).', biblical: 'TT 4:4: “כַּמָּה פְּעָמִים” (several times).', daily: ['פַּעַם שְׁנִיָּה — a second time'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.zera': {
      id: 'lex.he.zera', language: 'hebrew', headword: { vocalized: 'זֶרַע' }, partOfSpeech: 'noun', rootId: 'root.z-r-a',
      senses: [{ id: 'sense.zera.offspring', gloss: 'offspring / descendants / seed', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'זֶרַע', grammar: 'm. sg.' }, { vocalized: 'זַרְעוֹ', grammar: 'his offspring / descendants' }],
      rich: { core: 'Seed, lineage, or descendants (from ז–ר–ע).', biblical: 'Numbers 25:13 & Psalms 89:37 (cited in TT 3:1).', daily: ['זֶרַע קֹדֶשׁ — holy offspring'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kise': {
      id: 'lex.he.kise', language: 'hebrew', headword: { vocalized: 'כִּסֵּא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kise.chair', gloss: 'chair / seat / throne', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'כִּסֵּא', grammar: 'm. sg.' },
        { vocalized: 'כִּסְאוֹ', grammar: 'his/His throne' },
        { vocalized: 'כִּסְאוֹת', grammar: 'pl. (chairs / seats)' }
      ],
      rich: { core: 'Seat, chair, or royal throne.', biblical: 'Psalms 89:37 (TT 3:1) & TT 4:2 (students seated in a circle facing the rabbi’s chair).', daily: ['כִּסֵּא הַכָּבוֹד — Throne of Glory'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shemesh': {
      id: 'lex.he.shemesh', language: 'hebrew', headword: { vocalized: 'שֶׁמֶשׁ' }, partOfSpeech: 'noun', rootId: 'root.sh-m-sh',
      senses: [{ id: 'sense.shemesh.sun', gloss: 'sun', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שֶׁמֶשׁ', grammar: 'f./m. sg.' }],
      rich: { core: 'The sun (distinct from שַׁמָּשׁ “attendant”).', biblical: 'Psalms 89:37 (TT 3:1): “וְכִסְאוֹ כַשֶּׁמֶשׁ נֶגְדִּי”.', daily: ['זְרִיחַת הַשֶּׁמֶשׁ — sunrise'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.morashah': {
      id: 'lex.he.morashah', language: 'hebrew', headword: { vocalized: 'מוֹרָשָׁה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.morashah.heritage', gloss: 'heritage / eternal inheritance', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'מוֹרָשָׁה', grammar: 'f. sg.' }],
      rich: { core: 'An enduring heritage passed down across generations.', biblical: 'Deut. 33:4 (cited in TT 3:1): “תּוֹרָה צִוָּה לָנוּ מֹשֶׁה מוֹרָשָׁה קְהִלַּת יַעֲקֹב”.', daily: ['מוֹרָשָׁה — heritage'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kehilah': {
      id: 'lex.he.kehilah', language: 'hebrew', headword: { vocalized: 'קְהִלָּה' }, spellings: ['קהילה'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kehilah.community', gloss: 'congregation / community / assembly', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'קְהִלָּה', grammar: 'f. sg.' }, { vocalized: 'קְהִלַּת', grammar: 'construct (congregation of)' }],
      rich: { core: 'Assembly or Jewish community.', biblical: 'Deut. 33:4 (TT 3:1): “קְהִלַּת יַעֲקֹב”.', daily: ['קְהִלָּה — community'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chomer': {
      id: 'lex.he.chomer', language: 'hebrew', headword: { vocalized: 'חֹמֶר' }, spellings: ['חומר'], partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.chomer.stringent', gloss: 'stringent / weighty matter (in קַל וָחֹמֶר)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.chomer.material', gloss: 'material / substance / matter', domain: ['general'] }
      ],
      forms: [{ vocalized: 'חֹמֶר', grammar: 'm. sg.' }],
      rich: { core: 'Weightiness/stringency (paired with קַל in קַל וָחֹמֶר, a fortiori inference) or physical material.', biblical: 'TT 4:6: teaching “קַל וָחֹמֶר”.', daily: ['קַל וָחֹמֶר — all the more so'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.avot.tzvaot': {
      id: 'lex.he.tzvaot', language: 'hebrew', headword: { vocalized: 'צְבָאוֹת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tzvaot.hosts', gloss: 'Hosts / heavenly legions (Divine Name: ה׳ צְבָאוֹת)', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'צְבָאוֹת', grammar: 'f. pl.' }],
      rich: { core: 'Armies or heavenly hosts — in ה׳ צְבָאוֹת, “Lord of Hosts.”', biblical: 'Malachi 2:7 (cited in TT 4:1): “מַלְאַךְ ה׳ צְבָאוֹת”.', daily: ['ה׳ צְבָאוֹת — Lord of Hosts'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.malakh': {
      id: 'lex.he.malakh', language: 'hebrew', headword: { vocalized: 'מַלְאָךְ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.malakh.angel', gloss: 'angel / Divine messenger', domain: ['biblical', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'מַלְאָךְ', grammar: 'm. sg.' }, { vocalized: 'מַלְאַךְ', grammar: 'construct (angel/messenger of)' }, { vocalized: 'מַלְאָכִים', grammar: 'm. pl.' }],
      rich: { core: 'Messenger or angel (Malachi 2:7: a true Torah teacher is likened to “מַלְאַךְ ה׳ צְבָאוֹת”).', biblical: 'TT 4:1.', daily: ['מַלְאַךְ ה׳ — angel of God'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.even': {
      id: 'lex.he.even', language: 'hebrew', headword: { vocalized: 'אֶבֶן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.even.stone', gloss: 'stone / rock', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֶבֶן', grammar: 'f. sg.' }, { vocalized: 'אֲבָנִים', grammar: 'f. pl.' }],
      rich: { core: 'A stone or rock.', biblical: 'Proverbs 26:8 (cited in TT 4:1): teaching an unworthy student is like throwing a stone to the idol Markulis.', daily: ['אֶבֶן פִּנָּה — cornerstone'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.avedah': {
      id: 'lex.he.avedah', language: 'hebrew', headword: { vocalized: 'אֲבֵדָה' }, partOfSpeech: 'noun', rootId: 'root.a-b-d',
      senses: [{ id: 'sense.avedah.lostitem', gloss: 'lost item / lost property', domain: ['halachah', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'אֲבֵדָה', grammar: 'f. sg.' }, { vocalized: 'אֲבֵדַת', grammar: 'construct (lost item of)' }, { vocalized: 'אֲבֵדָתוֹ', grammar: 'his lost item' }],
      rich: { core: 'A lost object (from א–ב–ד; הֲשָׁבַת אֲבֵדָה = returning lost property).', biblical: 'TT 5:1: returning one’s teacher’s lost item precedes one’s father’s (unless the father is an equal scholar).', daily: ['הֲשָׁבַת אֲבֵדָה — returning lost objects'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.merivah': {
      id: 'lex.he.merivah', language: 'hebrew', headword: { vocalized: 'מְרִיבָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.merivah.quarrel', gloss: 'quarrel / strife / contention', domain: ['biblical', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'מְרִיבָה', grammar: 'f. sg.' }],
      rich: { core: 'A bitter argument, strife, or quarrel.', biblical: 'Numbers 20:13 & TT 5:1 (“הָעוֹשֶׂה מְרִיבָה עִם רַבּוֹ”).', daily: ['רִיב וּמְרִיבָה — quarrel and strife'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.machloket': {
      id: 'lex.he.machloket', language: 'hebrew', headword: { vocalized: 'מַחֲלֹקֶת' }, spellings: ['מחלוקת'], partOfSpeech: 'noun', rootId: 'root.ch-l-k',
      senses: [{ id: 'sense.machloket.dispute', gloss: 'dispute / disagreement / controversy', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מַחֲלֹקֶת', grammar: 'f. sg.' }],
      rich: { core: 'A dispute, division, or scholarly disagreement (from ח–ל–ק).', biblical: 'TT 5:4: condemning “הַמַּרְבִּים הַמַּחֲלֹקֶת” (those who foment strife).', daily: ['מַחֲלֹקֶת לְשֵׁם שָׁמַיִם — dispute for Heaven’s sake'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shual': {
      id: 'lex.he.shual', language: 'hebrew', headword: { vocalized: 'שׁוּעָל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shual.fox', gloss: 'fox / small fox', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'שׁוּעָל', grammar: 'm. sg.' }, { vocalized: 'שׁוּעָלִים', grammar: 'm. pl. (foxes)' }],
      rich: { core: 'A fox (Song of Songs 2:15: “שׁוּעָלִים קְטַנִּים מְחַבְּלִים כְּרָמִים”).', biblical: 'Cited in TT 5:4 regarding unqualified young men who jump to issue rulings.', daily: ['שׁוּעָל — fox'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kerem': {
      id: 'lex.he.kerem', language: 'hebrew', headword: { vocalized: 'כֶּרֶם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kerem.vineyard', gloss: 'vineyard', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'כֶּרֶם', grammar: 'm. sg.' }, { vocalized: 'כְּרָמִים', grammar: 'm. pl. (vineyards)' }],
      rich: { core: 'A vineyard (in Song of Songs 2:15, a metaphor for the vineyard of Israel / Torah).', biblical: 'Cited in TT 5:4.', daily: ['כֶּרֶם ה׳ — vineyard of Hashem'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.regal': {
      id: 'lex.he.regel', language: 'hebrew', headword: { vocalized: 'רֶגֶל' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.regel.festival', gloss: 'pilgrimage festival (Pesach, Shavuot, Sukkot)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.regel.foot', gloss: 'foot / leg', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'רֶגֶל', grammar: 'f. sg.' },
        { vocalized: 'בָּרֶגֶל', grammar: 'on the festival (def. + vowel shift)' },
        { vocalized: 'רַגְלֵי', grammar: 'construct dual (feet of)' }
      ],
      rich: { core: 'Foot or leg; in Halachah (שָׁלֹשׁ רְגָלִים), one of the three pilgrimage festivals.', biblical: 'TT 5:7: “חַיָּב לְהַקְבִּיל פְּנֵי רַבּוֹ בָּרֶגֶל”; TT 3:9: “בַּעֲפַר רַגְלֵי חֲכָמִים”.', daily: ['שָׁלֹשׁ רְגָלִים — the three pilgrimage festivals'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tefillin': {
      id: 'lex.he.tefillin', language: 'hebrew', headword: { vocalized: 'תְּפִלִּין' }, spellings: ['תפילין'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tefillin.phylacteries', gloss: 'tefillin (phylacteries)', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'תְּפִלִּין', grammar: 'pl. (tefillin)' }, { vocalized: 'תְּפִלָּיו', grammar: 'his tefillin' }],
      rich: { core: 'Leather ritual boxes containing Torah passages worn during weekday morning prayers.', biblical: 'TT 5:6 (not removing one’s tefillin directly in front of one’s teacher).', daily: ['תְּפִלִּין שֶׁל רֹאשׁ / שֶׁל יָד — head / arm tefillin'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tefillah': {
      id: 'lex.he.tefillah', language: 'hebrew', headword: { vocalized: 'תְּפִלָּה' }, spellings: ['תפילה'], partOfSpeech: 'noun', rootId: 'root.p-l-l',
      senses: [{ id: 'sense.tefillah.prayer', gloss: 'prayer / Tefillah', domain: ['general', 'liturgy', 'halachah'] }],
      forms: [{ vocalized: 'תְּפִלָּה', grammar: 'f. sg.' }],
      rich: { core: 'Prayer (from פ–ל–ל).', biblical: 'Psalms 42:9 (cited in TT 3:13).', daily: ['בֵּית כְּנֶסֶת / תְּפִלָּה — prayer'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.achor': {
      id: 'lex.he.achor', language: 'hebrew', headword: { vocalized: 'אָחוֹר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.achor.back', gloss: 'back / rear / behind (לַאֲחוֹרָיו)', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'אָחוֹר', grammar: 'm. sg.' },
        { vocalized: 'אֲחוֹרָיו', grammar: 'his back' },
        { vocalized: 'לַאֲחוֹרָיו', grammar: 'behind him / backwards' },
        { vocalized: 'מֵאֲחוֹרֵי', grammar: 'from behind' }
      ],
      rich: { core: 'Back or rear; לַאֲחוֹרָיו = walking backwards (out of respect when taking leave of one’s teacher).', biblical: 'TT 5:6.', daily: ['לַאֲחוֹרָיו — backwards'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kera': {
      id: 'lex.he.kera', language: 'hebrew', headword: { vocalized: 'קֶרַע' }, partOfSpeech: 'noun', rootId: 'root.k-r-a.2',
      senses: [{ id: 'sense.kera.tear', gloss: 'torn garment / rag / rip (קְרָעִים)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'קֶרַע', grammar: 'm. sg.' }, { vocalized: 'קְרָעִים', grammar: 'm. pl. (rags / tatters)' }],
      rich: { core: 'A tear, rip, or tattered rag (from ק–ר–ע).', biblical: 'Proverbs 23:21 (TT 4:9): “וּקְרָעִים תַּלְבִּישׁ נוּמָה” (“drowsiness clothes a person in rags”).', daily: ['קְרִיעָה — rending garments in mourning'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.beged': {
      id: 'lex.he.beged', language: 'hebrew', headword: { vocalized: 'בֶּגֶד' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.beged.garment', gloss: 'garment / clothing', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'בֶּגֶד', grammar: 'm. sg.' }, { vocalized: 'בְּגָדָיו', grammar: 'his clothes / garments' }, { vocalized: 'בְּגָדִים', grammar: 'm. pl.' }],
      rich: { core: 'Garment or article of clothing.', biblical: 'TT 5:9: tearing one’s garments upon the death of a primary teacher.', daily: ['בְּגָדִים — clothes'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.karka': {
      id: 'lex.he.karka', language: 'hebrew', headword: { vocalized: 'קַרְקַע' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.karka.ground', gloss: 'ground / floor / land', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'קַרְקַע', grammar: 'f./m. sg.' }],
      rich: { core: 'The floor, ground, or landed property.', biblical: 'TT 4:2: students originally sat on the ground around their teacher.', daily: ['קַרְקַע — land / ground'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sheelah': {
      id: 'lex.he.sheelah', language: 'hebrew', headword: { vocalized: 'שְׁאֵלָה' }, partOfSpeech: 'noun', rootId: 'root.sh-a-l',
      senses: [{ id: 'sense.sheelah.question', gloss: 'question / inquiry', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'שְׁאֵלָה', grammar: 'f. sg.' },
        { vocalized: 'שְׁאֵלוֹת', grammar: 'f. pl. (questions)' },
        { vocalized: 'שְׁאֵלוֹתָיו', grammar: 'his questions' }
      ],
      rich: { core: 'A question or inquiry (from שׁ–א–ל).', biblical: 'TT 4:4–6.', daily: ['שְׁאֵלוֹת וּתְשׁוּבוֹת — questions and answers (Responsa)'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.teshuvah': {
      id: 'lex.he.teshuvah', language: 'hebrew', headword: { vocalized: 'תְּשׁוּבָה' }, partOfSpeech: 'noun', rootId: 'root.sh-w-v',
      senses: [
        { id: 'sense.teshuvah.answer', gloss: 'answer / response / reply', domain: ['general', 'halachah'] },
        { id: 'sense.teshuvah.repentance', gloss: 'repentance / return to God (teshuvah)', domain: ['halachah', 'mussar'] }
      ],
      forms: [{ vocalized: 'תְּשׁוּבָה', grammar: 'f. sg.' }, { vocalized: 'תְּשׁוּבוֹת', grammar: 'f. pl. (answers)' }],
      rich: { core: 'An answer/reply or repentance/return (from שׁ–ו–ב).', biblical: 'TT 4:6 (“שְׁאֵלוֹת וּתְשׁוּבוֹת”).', daily: ['תְּשׁוּבָה — answer / repentance'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kneset': {
      id: 'lex.he.knesiyah', language: 'hebrew', headword: { vocalized: 'כְּנֵסִיָּה' }, partOfSpeech: 'noun', rootId: 'root.k-n-s',
      senses: [{ id: 'sense.knesiyah.synagogue', gloss: 'synagogue (in בָּתֵּי כְּנֵסִיּוֹת)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'כְּנֵסִיּוֹת', grammar: 'f. pl. (synagogues)' }],
      rich: { core: 'In Rabbinic Hebrew, בָּתֵּי כְּנֵסִיּוֹת means synagogues (houses of assembly, from כ–נ–ס).', biblical: 'TT 4:9: the sanctity of a study hall exceeds that of synagogues.', daily: ['בֵּית כְּנֶסֶת — synagogue'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shenah': {
      id: 'lex.he.shenah', language: 'hebrew', headword: { vocalized: 'שֵׁנָה' }, partOfSpeech: 'noun', rootId: 'root.y-sh-n',
      senses: [{ id: 'sense.shenah.sleep', gloss: 'sleep / sleeping', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שֵׁנָה', grammar: 'f. sg. (tzere — sleep, NOT “year” שָׁנָה!)' }],
      rich: { core: 'Sleep (spelled with tzere — completely distinct from שָׁנָה “year”, kamatz).', biblical: 'TT 3:12: “אַל יַרְבֶּה שֵׁנָה לְעֵינָיו”.', daily: ['שֵׁנָה טוֹבָה — good sleep'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sichah': {
      id: 'lex.he.sichah', language: 'hebrew', headword: { vocalized: 'שִׂיחָה' }, partOfSpeech: 'noun', rootId: 'root.s-y-ch',
      senses: [{ id: 'sense.sichah.conversation', gloss: 'conversation / idle talk / speech', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'שִׂיחָה', grammar: 'f. sg.' }],
      rich: { core: 'Conversation or talk (from שׂ–י–ח).', biblical: 'TT 3:12: wasting nights in sleep, eating, and idle conversation.', daily: ['שִׂיחַת חֻלִּין — mundane conversation'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.akhilah': {
      id: 'lex.he.akhilah', language: 'hebrew', headword: { vocalized: 'אֲכִילָה' }, partOfSpeech: 'noun', rootId: 'root.a-k-l',
      senses: [{ id: 'sense.akhilah.eating', gloss: 'eating / dining', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'אֲכִילָה', grammar: 'f. sg.' }],
      rich: { core: 'The act of eating (from א–כ–ל).', biblical: 'TT 3:12.', daily: ['אֲכִילָה — eating'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shetiyah': {
      id: 'lex.he.shetiyah', language: 'hebrew', headword: { vocalized: 'שְׁתִיָּה' }, partOfSpeech: 'noun', rootId: 'root.sh-t-h',
      senses: [{ id: 'sense.shetiyah.drinking', gloss: 'drinking', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'שְׁתִיָּה', grammar: 'f. sg.' }],
      rich: { core: 'The act of drinking (from שׁ–ת–ה).', biblical: 'TT 3:12.', daily: ['שְׁתִיָּה — drinking'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mikhshol': {
      id: 'lex.he.mikhshol', language: 'hebrew', headword: { vocalized: 'מִכְשׁוֹל' }, partOfSpeech: 'noun', rootId: 'root.k-sh-l',
      senses: [{ id: 'sense.mikhshol.stumblingblock', gloss: 'stumbling block / moral obstacle', domain: ['biblical', 'halachah', 'general'] }],
      forms: [{ vocalized: 'מִכְשׁוֹל', grammar: 'm. sg.' }, { vocalized: 'מִכְשׁוֹלוֹת', grammar: 'pl. (stumbling blocks)' }],
      rich: { core: 'Obstacle or cause of sin/error (from כ–שׁ–ל).', biblical: 'Lev. 19:14; TT 5:4.', daily: ['לִפְנֵי עִוֵּר לֹא תִתֵּן מִכְשׁוֹל — do not place a stumbling block before the blind'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.malkush': {
      id: 'lex.he.ner', language: 'hebrew', headword: { vocalized: 'נֵר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ner.lamp', gloss: 'lamp / candle / light', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'נֵר', grammar: 'm. sg.' }, { vocalized: 'נֵרָהּ', grammar: 'her/its lamp (NOT “we will see”!)' }],
      rich: { core: 'Lamp or candle (metaphor for Torah’s light).', biblical: 'Proverbs 6:23 (“כִּי נֵר מִצְוָה וְתוֹרָה אוֹר”); TT 5:4 (“וְהַמְכַבִּין נֵרָהּ”).', daily: ['נֵר שַׁבָּת — Shabbat candle'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mikreh': {
      id: 'lex.he.mikreh', language: 'hebrew', headword: { vocalized: 'מִקְרֶה' }, partOfSpeech: 'noun', rootId: 'root.a-r-a',
      senses: [{ id: 'sense.mikreh.case', gloss: 'case / occurrence / event / incident', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מִקְרֶה', grammar: 'm. sg.' }, { vocalized: 'שֶׁנִּקְרָה', grammar: 'that happened / occurred' }],
      rich: { core: 'An occurrence, incident, or incidental case (in TT 5:2, “מִקְרֶה” = an urgent event that happens unexpectedly).', biblical: 'TT 5:2.', daily: ['בְּמִקְרֶה — by chance'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.merchatz': {
      id: 'lex.he.merchatz', language: 'hebrew', headword: { vocalized: 'מֶרְחָץ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.merchatz.bathhouse', gloss: 'bathhouse', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'מֶרְחָץ', grammar: 'm. sg.' }],
      rich: { core: 'A public bathhouse (TT 5:6: a student may not bathe with his teacher).', biblical: 'TT 5:6.', daily: ['בֵּית מֶרְחָץ — bathhouse'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ayin': {
      id: 'lex.he.ayin', language: 'hebrew', headword: { vocalized: 'עַיִן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ayin.eye', gloss: 'eye / sight (מְלֹא עֵינָיו = as far as he can see)', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'עַיִן', grammar: 'f. sg.' },
        { vocalized: 'עֵינָיו', grammar: 'his eyes' },
        { vocalized: 'עֵינֵי', grammar: 'construct dual (eyes of)' }
      ],
      rich: { core: 'Eye or sight.', biblical: 'TT 5:7: standing from afar “מְלֹא עֵינָיו” (as soon as one sees his teacher in the distance).', daily: ['מְלֹא עֵינָיו — as far as the eye can see'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.komah': {
      id: 'lex.he.komah', language: 'hebrew', headword: { vocalized: 'קוֹמָה' }, partOfSpeech: 'noun', rootId: 'root.k-w-m',
      senses: [{ id: 'sense.komah.stature', gloss: 'height / full stature / standing posture', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'קוֹמָה', grammar: 'f. sg.' }, { vocalized: 'קוֹמָתוֹ', grammar: 'his height / stature' }],
      rich: { core: 'Physical height or upright stature (from ק–ו–ם).', biblical: 'TT 5:7: standing until the teacher is out of sight (“עַד שֶׁיִּתְכַּסֶּה מִמֶּנּוּ”).', daily: ['זְקוּף קוֹמָה — standing tall'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.minal': {
      id: 'lex.he.minal', language: 'hebrew', headword: { vocalized: 'מִנְעָל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.minal.shoe', gloss: 'shoe / sandal', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'מִנְעָל', grammar: 'm. sg.' }, { vocalized: 'מִנְעָלוֹ', grammar: 'his shoe' }],
      rich: { core: 'A shoe or footwear (TT 5:8: putting on or removing a teacher’s shoe).', biblical: 'TT 5:8.', daily: ['נַעַל / מִנְעָל — shoe'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.korban': {
      id: 'lex.he.korban', language: 'hebrew', headword: { vocalized: 'קָרְבָּן' }, spellings: ['קורבן'], partOfSpeech: 'noun', rootId: 'root.k-r-v',
      senses: [{ id: 'sense.korban.offering', gloss: 'offering / sacrifice (literally “drawing near”)', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'קָרְבָּן', grammar: 'm. sg.' }],
      rich: { core: 'A Temple offering/sacrifice (from ק–ר–ב, to draw close to God).', biblical: 'TT 5:11.', daily: ['קָרְבָּן — offering'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ikar': {
      id: 'lex.he.ikar', language: 'hebrew', headword: { vocalized: 'עִקָּר' }, spellings: ['עיקר'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ikar.essence', gloss: 'main principle / essence / fundamental rule', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'עִקָּר', grammar: 'm. sg.' }],
      rich: { core: 'The core essence, foundation, or primary point of a matter.', biblical: 'TT 3:13.', daily: ['עִקָּר הַדָּבָר — the main point'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mil': {
      id: 'lex.he.mil', language: 'hebrew', headword: { vocalized: 'מִיל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mil.distance', gloss: 'mil (ancient halachic distance, ~1 km / 2,000 amot)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מִיל', grammar: 'm. sg.' }],
      rich: { core: 'Ancient Roman/Rabbinic unit of distance (~1 km, Latin mille passus). Loanword — rootId is null.', biblical: 'TT 5:2: 12 mil distance.', daily: ['שְׁנֵים עָשָׂר מִיל — twelve mil'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kardom': {
      id: 'lex.he.kardom', language: 'hebrew', headword: { vocalized: 'קַרְדֹּם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kardom.axe', gloss: 'axe / spade / digging tool', domain: ['rabbinic', 'biblical'] }],
      forms: [{ vocalized: 'קַרְדֹּם', grammar: 'm. sg.' }],
      rich: { core: 'A spade or axe for digging.', biblical: 'Avot 4:5 (cited in TT 3:10): do not make Torah “קַרְדֹּם לַחְפֹּר בָּהּ” (a tool for personal profit).', daily: ['קַרְדֹּם לַחְפֹּר בּוֹ — a tool to profit from'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.atarah': {
      id: 'lex.he.atarah', language: 'hebrew', headword: { vocalized: 'עֲטָרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.atarah.crown', gloss: 'crown / wreath / circle', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'עֲטָרָה', grammar: 'f. sg.' }],
      rich: { core: 'A crown or semicircular wreath (TT 4:2: students arranged like a crown around the teacher).', biblical: 'Avot 4:5 (TT 3:10) & TT 4:2.', daily: ['עֲטָרָה לְיָשְׁנָהּ — crown to its former glory'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mamon': {
      id: 'lex.he.mamon', language: 'hebrew', headword: { vocalized: 'מָמוֹן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mamon.money', gloss: 'money / wealth / property', domain: ['rabbinic', 'halachah', 'general'] }],
      forms: [{ vocalized: 'מָמוֹן', grammar: 'm. sg.' }],
      rich: { core: 'Money, financial assets, or monetary property.', biblical: 'TT 3:7: “שֶׁאֲקַבֵּץ מָמוֹן”.', daily: ['דִּינֵי מָמוֹנוֹת — civil/monetary law'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.esek': {
      id: 'lex.he.esek', language: 'hebrew', headword: { vocalized: 'עֵסֶק' }, partOfSpeech: 'noun', rootId: 'root.a-s-k',
      senses: [{ id: 'sense.esek.business', gloss: 'business / commerce / worldly occupation', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'עֵסֶק', grammar: 'm. sg.' }, { vocalized: 'עֲסָקַי', grammar: 'my business affairs' }],
      rich: { core: 'Business, trade, or worldly involvement (from ע–ס–ק).', biblical: 'Avot 4:10 (TT 3:8): “מְמַעֵט בְּעֵסֶק וַעֲסֹק בַּתּוֹרָה”.', daily: ['עֵסֶק — business'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sechorah': {
      id: 'lex.he.sechorah', language: 'hebrew', headword: { vocalized: 'סְחוֹרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.sechorah.commerce', gloss: 'merchandise / commerce / trade', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'סְחוֹרָה', grammar: 'f. sg.' }],
      rich: { core: 'Trade, merchandise, or business dealings.', biblical: 'Eruvin 55a (cited in TT 3:8): Torah is not found among those heavily immersed in commerce.', daily: ['סְחוֹרָה — merchandise'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ohel': {
      id: 'lex.he.ohel', language: 'hebrew', headword: { vocalized: 'אֹהֶל' }, spellings: ['אוהל'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.ohel.tent', gloss: 'tent (metaphor for Torah study)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'אֹהֶל', grammar: 'm. sg.' }, { vocalized: 'אָהֳלֵי', grammar: 'construct pl. (tents of)' }],
      rich: { core: 'A tent (Numbers 19:14: “כִּי יָמוּת בְּאֹהֶל” — homiletically: Torah endures only in one who gives himself completely to it).', biblical: 'TT 3:12.', daily: ['אָהֳלָהּ שֶׁל תּוֹרָה — the tent of Torah'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.dat': {
      id: 'lex.he.dat', language: 'hebrew', headword: { vocalized: 'דָּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.dat.law', gloss: 'religion / Torah law / faith', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'דָּת', grammar: 'f. sg.' }],
      rich: { core: 'Law, decree, or religion (ancient Persian loanword adopted into Biblical & Rabbinic Hebrew — rootId is null).', biblical: 'TT 3:10: “וְכִבָּה מְאוֹר הַדָּת” (extinguished the light of Torah/faith).', daily: ['דָּת — religion'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.maor': {
      id: 'lex.he.maor', language: 'hebrew', headword: { vocalized: 'מְאוֹר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.maor.light', gloss: 'light / luminary / source of radiance', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מְאוֹר', grammar: 'construct (light of)' }],
      rich: { core: 'A luminous light or beacon.', biblical: 'TT 3:10: “מְאוֹר הַדָּת”.', daily: ['מְאוֹר עֵינַיִם — light of the eyes'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tzaar': {
      id: 'lex.he.tzaar', language: 'hebrew', headword: { vocalized: 'צַעַר' }, partOfSpeech: 'noun', rootId: 'root.tz-a-r',
      senses: [{ id: 'sense.tzaar.pain', gloss: 'pain / hardship / distress / sorrow', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'צַעַר', grammar: 'm. sg.' }],
      rich: { core: 'Suffering, pain, or hardship (from צ–ע–ר).', biblical: 'Avot 6:4 (TT 3:6): “וְחַיֵּי צַעַר תִּחְיֶה”.', daily: ['צַעַר בַּעֲלֵי חַיִּים — kindness to animals'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.pat': {
      id: 'lex.he.pat', language: 'hebrew', headword: { vocalized: 'פַּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.pat.bread', gloss: 'morsel / piece of bread', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'פַּת', grammar: 'f. sg.' }],
      rich: { core: 'A modest piece or loaf of bread.', biblical: 'Avot 6:4 (TT 3:6): “פַּת בַּמֶּלַח תֹּאכַל” (bread with salt).', daily: ['פַּת שַׁחֲרִית — morning bread'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.melach': {
      id: 'lex.he.melach', language: 'hebrew', headword: { vocalized: 'מֶלַח' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.melach.salt', gloss: 'salt', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מֶלַח', grammar: 'm. sg.' }],
      rich: { core: 'Salt (Avot 6:4: a humble diet of bread with salt).', biblical: 'TT 3:6.', daily: ['מֶלַח — salt'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mesurah': {
      id: 'lex.he.mesurah', language: 'hebrew', headword: { vocalized: 'מְשׂוּרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mesurah.measure', gloss: 'ration / small measured amount', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מְשׂוּרָה', grammar: 'f. sg.' }],
      rich: { core: 'A strict ration or measured quantity (water by measure).', biblical: 'Avot 6:4 (TT 3:6): “וּמַיִם בַּמְּשׂוּרָה תִּשְׁתֶּה”.', daily: ['בַּמְּשׂוּרָה — sparingly'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.machshavah': {
      id: 'lex.he.machshavah', language: 'hebrew', headword: { vocalized: 'מַחֲשָׁבָה' }, partOfSpeech: 'noun', rootId: 'root.ch-sh-v',
      senses: [{ id: 'sense.machshavah.thought', gloss: 'thought / idea / intention', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מַחֲשָׁבָה', grammar: 'f. sg.' }],
      rich: { core: 'A thought, plan, or mental intention (from ח–שׁ–ב).', biblical: 'TT 3:7.', daily: ['מַחֲשָׁבָה טוֹבָה — a good thought'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.arai': {
      id: 'lex.he.arai', language: 'hebrew', headword: { vocalized: 'עַרְאַי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.arai.temporary', gloss: 'temporary / casual / secondary (opposite of קֶבַע)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'עַרְאַי', grammar: 'adv./adj.' }],
      rich: { core: 'Temporary, occasional, or secondary (contrasted with קֶבַע “fixed / primary”).', biblical: 'Avot 1:15 (TT 3:7): “עֲשֵׂה תוֹרָתְךָ קֶבַע וּמְלַאכְתְּךָ עַרְאַי”.', daily: ['בְּאֹרַח עַרְאַי — casually / temporarily'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ever': {
      id: 'lex.he.ever', language: 'hebrew', headword: { vocalized: 'עֵבֶר' }, partOfSpeech: 'noun', rootId: 'root.a-v-r',
      senses: [{ id: 'sense.ever.beyond', gloss: 'other side / across / beyond (מֵעֵבֶר לַיָּם)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'עֵבֶר', grammar: 'm. sg.' }],
      rich: { core: 'The far side or beyond (from ע–ב–ר). Note: מֵעֵבֶר לַיָּם means “across the sea,” NOT “past tense.”', biblical: 'Deut. 30:13 (TT 3:8): “וְלֹא מֵעֵבֶר לַיָּם הִיא”.', daily: ['מֵעֵבֶר לַיָּם — overseas / across the sea'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yam': {
      id: 'lex.he.yam', language: 'hebrew', headword: { vocalized: 'יָם' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.yam.sea', gloss: 'sea / ocean', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יָם', grammar: 'm. sg.' }, { vocalized: 'יַמִּים', grammar: 'm. pl. (seas — distinct from יָמִים “days”)' }],
      rich: { core: 'Sea or ocean.', biblical: 'Deut. 30:13 (TT 3:8).', daily: ['יַם תִּיכוֹן — Mediterranean Sea'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.rabanut': {
      id: 'lex.he.rabanut', language: 'hebrew', headword: { vocalized: 'רַבָּנוּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.rabanut.authority', gloss: 'lordship / position of authority / rabbinate', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'רַבָּנוּת', grammar: 'f. sg.' }],
      rich: { core: 'Holding authority or domineering over others (Avot 1:10: “אֱהֹב אֶת הַמְּלָאכָה וּשְׂנָא אֶת הָרַבָּנוּת”).', biblical: 'TT 3:10.', daily: ['רַבָּנוּת — rabbinate'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.avon': {
      id: 'lex.he.avon', language: 'hebrew', headword: { vocalized: 'עָוֹן' }, spellings: ['עוון'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.avon.sin', gloss: 'sin / iniquity / transgression', domain: ['biblical', 'halachah', 'liturgy'] }],
      forms: [{ vocalized: 'עָוֹן', grammar: 'm. sg.' }, { vocalized: 'עֲוֹנוֹת', grammar: 'pl.' }],
      rich: { core: 'Iniquity or deliberate sin.', biblical: 'Avot 2:2 (TT 3:10): idleness “גּוֹרֶרֶת עָוֹן” (leads to sin).', daily: ['עֲו‍ֹנוֹת — sins'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.middah': {
      id: 'lex.he.middah', language: 'hebrew', headword: { vocalized: 'מִדָּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.middah.trait', gloss: 'virtue / character trait / path (מִדַּת חֲסִידִים)', domain: ['mussar', 'rabbinic'] },
        { id: 'sense.middah.measure', gloss: 'measure / extent / attribute', domain: ['general', 'biblical'] }
      ],
      forms: [{ vocalized: 'מִדָּה', grammar: 'f. sg.' }, { vocalized: 'מִדַּת', grammar: 'construct (trait/way of)' }, { vocalized: 'מִדּוֹת', grammar: 'pl.' }],
      rich: { core: 'Character trait, virtue, or standard of measure.', biblical: 'TT 3:10: “וּמִדַּת חֲסִידִים הִיא”.', daily: ['מִדּוֹת טוֹבוֹת — good character traits'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.maalah': {
      id: 'lex.he.maalah', language: 'hebrew', headword: { vocalized: 'מַעֲלָה' }, partOfSpeech: 'noun', rootId: 'root.a-l-h',
      senses: [{ id: 'sense.maalah.virtue', gloss: 'virtue / spiritual level / distinction / rank', domain: ['mussar', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'מַעֲלָה', grammar: 'f. sg.' }],
      rich: { core: 'Spiritual height, merit, or rank (from ע–ל–ה, to ascend).', biblical: 'TT 3:10: “מַעֲלָה גְּדוֹלָה הִיא לְמִי שֶׁיִּתְפַּרְנֵס מִמַּעֲשֵׂה יָדָיו”.', daily: ['מַעֲלָה טוֹבָה — a great virtue'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kaf': {
      id: 'lex.he.kaf', language: 'hebrew', headword: { vocalized: 'כַּף' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kaf.palm', gloss: 'palm / hand (יְגִיעַ כַּפֶּיךָ = labor of your hands)', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'כַּף', grammar: 'f. sg.' }, { vocalized: 'כַּפֶּיךָ', grammar: 'your hands / palms' }],
      rich: { core: 'Palm of the hand.', biblical: 'Psalms 128:2 (TT 3:10): “יְגִיעַ כַּפֶּיךָ כִּי תֹאכֵל”.', daily: ['יְגִיעַ כַּפַּיִם — honest manual labor'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tenumah': {
      id: 'lex.he.tenumah', language: 'hebrew', headword: { vocalized: 'תְּנוּמָה' }, partOfSpeech: 'noun', rootId: 'root.n-w-m',
      senses: [{ id: 'sense.tenumah.slumber', gloss: 'slumber / drowsiness / dozing', domain: ['biblical'] }],
      forms: [{ vocalized: 'תְּנוּמָה', grammar: 'f. sg.' }],
      rich: { core: 'Light sleep or drowsiness (from נ–ו–ם).', biblical: 'Proverbs 6:4 (TT 3:12): “וּלְעַפְעַפָּיו תְּנוּמָה”.', daily: ['נִימָה / תְּנוּמָה — slumber'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.afaf': {
      id: 'lex.he.afaf', language: 'hebrew', headword: { vocalized: 'עַפְעַף' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.afaf.eyelid', gloss: 'eyelid', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'עַפְעַפָּיו', grammar: 'his eyelids' }],
      rich: { core: 'Eyelid (poetic Biblical noun).', biblical: 'Proverbs 6:4 (TT 3:12).', daily: ['עַפְעַפַּיִם — eyelids'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tziniah': {
      id: 'lex.he.tziniah', language: 'hebrew', headword: { vocalized: 'צִנְעָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tziniah.privacy', gloss: 'modesty / privacy / discretion', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'צִנְעָה', grammar: 'f. sg.' }],
      rich: { core: 'Quiet privacy and humility (avoiding showiness).', biblical: 'TT 3:12: learning in private (“בְּצִנְעָה”).', daily: ['בְּצִנְעָה — privately / modestly'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.lachash': {
      id: 'lex.he.lachash', language: 'hebrew', headword: { vocalized: 'לַחַשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.lachash.whisper', gloss: 'whisper / quiet murmur', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לַחַשׁ', grammar: 'm. sg.' }],
      rich: { core: 'A soft whisper or quiet undertone.', biblical: 'TT 3:12: “לִלְמֹד בְּלַחַשׁ”.', daily: ['בְּלַחַשׁ — in a whisper'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.rinah': {
      id: 'lex.he.rinah', language: 'hebrew', headword: { vocalized: 'רִנָּה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.rinah.song', gloss: 'joyous song / singing out', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'רִנָּה', grammar: 'f. sg.' }, { vocalized: 'רֹנִּי', grammar: 'imperative f. sg. (cry out / sing!)' }],
      rich: { core: 'Joyful chanting or fervent cry (in Torah study, studying with melody/fervor at night).', biblical: 'Lamentations 2:19 (TT 3:13): “קוּמִי רֹנִּי בַלַּיְלָה”.', daily: ['בְּרִנָּה — with joyful song'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chut': {
      id: 'lex.he.chut', language: 'hebrew', headword: { vocalized: 'חוּט' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chut.thread', gloss: 'thread / cord / strand', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'חוּט', grammar: 'm. sg.' }],
      rich: { core: 'A fine thread (figuratively, a “thread of grace” חוּט שֶׁל חֶסֶד).', biblical: 'TT 3:13 (Chagigah 12b).', daily: ['חוּט שֶׁל חֶסֶד — a thread of grace'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.esh': {
      id: 'lex.he.esh', language: 'hebrew', headword: { vocalized: 'אֵשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.esh.fire', gloss: 'fire / flame', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֵשׁ', grammar: 'f. sg.' }],
      rich: { core: 'Fire or flame.', biblical: 'Job 20:26 (TT 3:13): “תְּאָכְלֵהוּ אֵשׁ לֹא נֻפָּח”.', daily: ['אֵשׁ — fire'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.choshekh': {
      id: 'lex.he.choshekh', language: 'hebrew', headword: { vocalized: 'חֹשֶׁךְ' }, spellings: ['חשך'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.choshekh.darkness', gloss: 'darkness / gloom', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'חֹשֶׁךְ', grammar: 'm. sg.' }],
      rich: { core: 'Darkness or obscurity.', biblical: 'Job 20:26 (TT 3:13): “כָּל חֹשֶׁךְ טָמוּן לִצְפּוּנָיו”.', daily: ['חֹשֶׁךְ — darkness'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.simchah': {
      id: 'lex.he.simchah', language: 'hebrew', headword: { vocalized: 'שִׂמְחָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.simchah.joy', gloss: 'joy / gladness / rejoicing', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שִׂמְחָה', grammar: 'f. sg.' }],
      rich: { core: 'Joy and gladness.', biblical: 'Deut. 28:47 (TT 3:13): “בְּשִׂמְחָה וּבְטוּב לֵבָב”.', daily: ['בְּשִׂמְחָה — with joy'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.rosh': {
      id: 'lex.he.rosh', language: 'hebrew', headword: { vocalized: 'רֹאשׁ' }, partOfSpeech: 'noun', rootId: null,
      senses: [
        { id: 'sense.rosh.head', gloss: 'head / top / leader', domain: ['general', 'biblical'] },
        { id: 'sense.rosh.frivolity', gloss: 'frivolity (in קַלּוּת רֹאשׁ = light-headedness)', domain: ['rabbinic'] }
      ],
      forms: [{ vocalized: 'רֹאשׁ', grammar: 'm. sg.' }],
      rich: { core: 'Head, beginning, or leader.', biblical: 'TT 4:2 (“בָּרֹאשׁ”) & TT 4:5 (“קַלּוּת רֹאשׁ”).', daily: ['רֹאשׁ הַשָּׁנָה — New Year'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kalut': {
      id: 'lex.he.kalut', language: 'hebrew', headword: { vocalized: 'קַלּוּת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kalut.frivolity', gloss: 'lightness / frivolity (קַלּוּת רֹאשׁ)', domain: ['rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'קַלּוּת', grammar: 'f. sg. construct' }],
      rich: { core: 'Frivolity or lack of seriousness (קַלּוּת רֹאשׁ = light-headedness / joking in the study hall).', biblical: 'TT 4:5.', daily: ['קַלּוּת רֹאשׁ — frivolity'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.gezerah': {
      id: 'lex.he.gezerah', language: 'hebrew', headword: { vocalized: 'גְּזֵרָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.gezerah.analogy', gloss: 'verbal analogy (גְּזֵרָה שָׁוָה) / rabbinic decree', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'גְּזֵרָה', grammar: 'f. sg.' }],
      rich: { core: 'A decree, or in Talmudic hermeneutics, גְּזֵרָה שָׁוָה (inference from identical words).', biblical: 'TT 4:6.', daily: ['גְּזֵרָה שָׁוָה — verbal analogy'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.omak': {
      id: 'lex.he.omek', language: 'hebrew', headword: { vocalized: 'עֹמֶק' }, spellings: ['עומק'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.omek.depth', gloss: 'depth / profundity', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'עֹמֶק', grammar: 'm. sg.' }, { vocalized: 'עָמְקוֹ', grammar: 'its depth' }],
      rich: { core: 'Depth or profundity (especially intellectual depth in Torah study).', biblical: 'TT 4:4 (“עֹמֶק הַהֲלָכָה”).', daily: ['עֹמֶק — depth'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.safah': {
      id: 'lex.he.safah', language: 'hebrew', headword: { vocalized: 'שָׂפָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.safah.lip', gloss: 'lip / speech / language', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שָׂפָה', grammar: 'f. sg.' }, { vocalized: 'שִׂפְתֵי', grammar: 'construct dual (lips of)' }],
      rich: { core: 'Lip, edge, or spoken language.', biblical: 'Malachi 2:7 (TT 4:1): “שִׂפְתֵי כֹהֵן יִשְׁמְרוּ דַעַת”.', daily: ['שָׂפָה — language / lip'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.afar': {
      id: 'lex.he.afar', language: 'hebrew', headword: { vocalized: 'עָפָר' }, partOfSpeech: 'noun', rootId: 'root.a-v-k',
      senses: [{ id: 'sense.afar.dust', gloss: 'dust / earth / soil', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'עָפָר', grammar: 'm. sg.' }],
      rich: { core: 'Dust or dry earth (Avot 1:4: sitting in the dust at the feet of the Sages).', biblical: 'TT 3:9.', daily: ['עֲפַר רַגְלֵיהֶם — dust of their feet'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.taavah': {
      id: 'lex.he.taavah', language: 'hebrew', headword: { vocalized: 'תַּאֲוָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.taavah.desire', gloss: 'bodily desire / craving / appetite', domain: ['biblical', 'mussar'] }],
      forms: [{ vocalized: 'תַּאֲוָה', grammar: 'f. sg.' }, { vocalized: 'תַּאֲווֹת', grammar: 'f. pl. (desires)' }],
      rich: { core: 'Physical craving or worldly lust.', biblical: 'TT 3:9: removing worldly desires and pleasures from one’s heart.', daily: ['תַּאֲוָה — craving'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.refuah': {
      id: 'lex.he.refuah', language: 'hebrew', headword: { vocalized: 'רְפוּאָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.refuah.health', gloss: 'healing / good health / remedy (רְפוּאָה = “Bless you!”)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'רְפוּאָה', grammar: 'f. sg.' }],
      rich: { core: 'Healing or recovery (TT 4:9: do not say “health/bless you” to one who sneezes inside the study hall).', biblical: 'TT 4:9.', daily: ['רְפוּאָה שְׁלֵמָה — complete recovery'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.numah': {
      id: 'lex.he.numah', language: 'hebrew', headword: { vocalized: 'נוּמָה' }, partOfSpeech: 'noun', rootId: 'root.n-w-m',
      senses: [{ id: 'sense.numah.drowsiness', gloss: 'drowsiness / slumber / laziness', domain: ['biblical'] }],
      forms: [{ vocalized: 'נוּמָה', grammar: 'f. sg.' }],
      rich: { core: 'Slumber or sluggishness (from נ–ו–ם).', biblical: 'Proverbs 23:21 (TT 4:9).', daily: ['נוּמָה — slumber'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.churban': {
      id: 'lex.he.churban', language: 'hebrew', headword: { vocalized: 'חֻרְבָּן' }, spellings: ['חורבן'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.churban.destruction', gloss: 'destruction (esp. of the Holy Temple)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'חֻרְבָּן', grammar: 'm. sg.' }],
      rich: { core: 'Destruction or ruin, especially the destruction of the First or Second Temple.', biblical: 'TT 4:2: after the destruction of the Temple, students sat on the floor.', daily: ['חֻרְבַּן הַבַּיִת — Destruction of the Temple'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.midron': {
      id: 'lex.he.midron', language: 'hebrew', headword: { vocalized: 'מִדְרוֹן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.midron.slope', gloss: 'slope / incline / downhill', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מִדְרוֹן', grammar: 'm. sg.' }],
      rich: { core: 'A downward slope (Sifrei: water flows down from high ground to low).', biblical: 'TT 3:9.', daily: ['מִדְרוֹן — slope'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.eshboren': {
      id: 'lex.he.eshboren', language: 'hebrew', headword: { vocalized: 'אַשְׁבּוֹרֶן' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.eshboren.basin', gloss: 'hollow / basin / low cistern (where water gathers)', domain: ['rabbinic'] }],
      forms: [{ vocalized: 'אַשְׁבּוֹרֶן', grammar: 'm. sg.' }],
      rich: { core: 'A low depression or basin where rainwater pools (analogy for a humble heart that retains Torah).', biblical: 'TT 3:9 (Ta’anit 7a).', daily: ['מְקוֹם אַשְׁבּוֹרֶן — a low basin'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mitah': {
      id: 'lex.he.mitah', language: 'hebrew', headword: { vocalized: 'מִיתָה' }, partOfSpeech: 'noun', rootId: 'root.m-w-t',
      senses: [{ id: 'sense.mitah.death', gloss: 'death / death penalty (מִיתָה בִּידֵי שָׁמַיִם)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מִיתָה', grammar: 'f. sg.' }],
      rich: { core: 'Death or capital punishment (from מ–ו–ת).', biblical: 'TT 5:2: issuing rulings without permission in front of one’s teacher incurs “מִיתָה” (at the hands of Heaven).', daily: ['מִיתָה בִּידֵי שָׁמַיִם — death by Heaven'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chilul': {
      id: 'lex.he.chilul', language: 'hebrew', headword: { vocalized: 'חִלּוּל' }, spellings: ['חילול'], partOfSpeech: 'noun', rootId: 'root.ch-l-l',
      senses: [{ id: 'sense.chilul.desecration', gloss: 'desecration / profanation', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'חִלּוּל', grammar: 'm. sg.' }],
      rich: { core: 'Profanation or desecration (from ח–ל–ל; חִלּוּל הַשֵּׁם = desecration of God’s Name).', biblical: 'TT 5:3.', daily: ['חִלּוּל הַשֵּׁם — desecration of God’s Name'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.resha': {
      id: 'lex.he.resha', language: 'hebrew', headword: { vocalized: 'רֶשַׁע' }, partOfSpeech: 'noun', rootId: 'root.r-sh-a',
      senses: [{ id: 'sense.resha.wickedness', gloss: 'wickedness / wrongdoing / evil', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'רֶשַׁע', grammar: 'm. sg.' }, { vocalized: 'רִשְׁעוֹ', grammar: 'his wickedness' }],
      rich: { core: 'Wickedness or wrongdoing (from ר–שׁ–ע).', biblical: 'TT 5:3.', daily: ['רֶשַׁע — wickedness'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.telunah': {
      id: 'lex.he.telunah', language: 'hebrew', headword: { vocalized: 'תְּלוּנָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.telunah.complaint', gloss: 'complaint / grumbling', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'תְּלוּנָה', grammar: 'f. sg.' }, { vocalized: 'תְלֻנֹתֵיכֶם', grammar: 'your complaints (Biblical spelling)' }],
      rich: { core: 'A complaint or murmuring.', biblical: 'Exodus 16:8 (cited in TT 5:1).', daily: ['תְּלוּנָה — complaint'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.masa': {
      id: 'lex.he.masa', language: 'hebrew', headword: { vocalized: 'מַשָּׂא' }, partOfSpeech: 'noun', rootId: 'root.n-s-a',
      senses: [{ id: 'sense.masa.carrying', gloss: 'load / burden / carrying', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מַשָּׂא', grammar: 'm. sg.' }],
      rich: { core: 'A physical load or burden (from נ–שׂ–א, to lift/carry).', biblical: 'TT 5:1: helping unload a burden.', daily: ['מַשָּׂא — load / burden'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shivyeh': {
      id: 'lex.he.shivyeh', language: 'hebrew', headword: { vocalized: 'שִׁבְיָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shivyeh.captivity', gloss: 'captivity', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'שִׁבְיָה', grammar: 'f. sg.' }],
      rich: { core: 'Captivity or imprisonment.', biblical: 'TT 5:1: redeeming one’s teacher from captivity.', daily: ['פִּדְיוֹן שְׁבוּיִים — redeeming captives'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shavui': {
      id: 'lex.he.shavui', language: 'hebrew', headword: { vocalized: 'שָׁבוּי' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shavui.captive', gloss: 'captive / prisoner', domain: ['biblical', 'halachah', 'general'] }],
      forms: [{ vocalized: 'שָׁבוּי', grammar: 'm. sg.' }, { vocalized: 'שְׁבוּיִים', grammar: 'm. pl. (captives)' }],
      rich: { core: 'A person taken captive.', biblical: 'TT 5:1.', daily: ['פִּדְיוֹן שְׁבוּיִים — redeeming captives'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chorin': {
      id: 'lex.he.chorin', language: 'hebrew', headword: { vocalized: 'חוֹרִין' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.chorin.freedom', gloss: 'freedom / free people (בֶּן חוֹרִין)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'חוֹרִין', grammar: 'm. pl.' }],
      rich: { core: 'Freedom or nobility (Avot 6:2: “אֵין לְךָ בֶּן חוֹרִין אֶלָּא מִי שֶׁעוֹסֵק בְּתַלְמוּד תּוֹרָה”).', biblical: 'TT 3:6.', daily: ['בֶּן חוֹרִין — a free person'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shir': {
      id: 'lex.he.shir', language: 'hebrew', headword: { vocalized: 'שִׁיר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shir.song', gloss: 'song / poem / psalm', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שִׁיר', grammar: 'm. sg.' }, { vocalized: 'שִׁירֹה', grammar: 'His song (Biblical)' }, { vocalized: 'שִׁירִים', grammar: 'm. pl.' }],
      rich: { core: 'Song or sacred poetry.', biblical: 'Psalms 42:9 (TT 3:13) & Song of Songs (TT 5:4).', daily: ['שִׁיר הַשִּׁירִים — Song of Songs'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mamzer': {
      id: 'lex.he.mamzer', language: 'hebrew', headword: { vocalized: 'מַמְזֵר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.mamzer.mamzer', gloss: 'mamzer (person of restricted halachic lineage)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מַמְזֵר', grammar: 'm. sg.' }],
      rich: { core: 'Halachic status of a child born from a severely forbidden union (Horayot 13a: a learned mamzer precedes an ignorant High Priest).', biblical: 'TT 3:2.', daily: ['מַמְזֵר תַּלְמִיד חָכָם — a scholarly mamzer'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.peninim': {
      id: 'lex.he.peninim', language: 'hebrew', headword: { vocalized: 'פְּנִינִים' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.peninim.pearls', gloss: 'pearls / precious rubies / jewels', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'פְּנִינִים', grammar: 'pl. (pearls)' }],
      rich: { core: 'Pearls or precious gems (Proverbs 3:15: wisdom is “יְקָרָה מִפְּנִינִים”).', biblical: 'TT 3:2.', daily: ['פְּנִינִים — pearls'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.markulis': {
      id: 'lex.he.markulis', language: 'hebrew', headword: { vocalized: 'מַרְקוּלִיס' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.markulis.idol', gloss: 'Markulis (ancient Roman idol Mercury, worshipped by throwing stones)', domain: ['rabbinic'] }],
      forms: [{ vocalized: 'מַרְקוּלִיס', grammar: 'proper noun (loanword)' }],
      rich: { core: 'Rabbinic Hebrew name for the Roman deity Mercury (Latin Mercurius). Loanword — rootId is null.', biblical: 'TT 4:1 (Avodah Zarah 49b).', daily: ['זוֹרֵק אֶבֶן לְמַרְקוּלִיס — throwing a stone to Markulis'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tzror': {
      id: 'lex.he.tzror', language: 'hebrew', headword: { vocalized: 'צְרוֹר' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tzror.pebble', gloss: 'pebble / small stone / bundle', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'צְרוֹר', grammar: 'm. sg.' }],
      rich: { core: 'A pebble or tied bundle.', biblical: 'Proverbs 26:8 (TT 4:1): “כִּצְרוֹר אֶבֶן בְּמַרְגֵּמָה”.', daily: ['צְרוֹר הַחַיִּים — bond of eternal life'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.margemah': {
      id: 'lex.he.margemah', language: 'hebrew', headword: { vocalized: 'מַרְגֵּמָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.margemah.sling', gloss: 'sling / pile of stones', domain: ['biblical'] }],
      forms: [{ vocalized: 'מַרְגֵּמָה', grammar: 'f. sg.' }],
      rich: { core: 'A stone-heap or sling (Proverbs 26:8).', biblical: 'TT 4:1.', daily: ['מַרְגֵּמָה — sling'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kesil': {
      id: 'lex.he.kesil', language: 'hebrew', headword: { vocalized: 'כְּסִיל' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kesil.fool', gloss: 'fool / morally foolish person', domain: ['biblical'] }],
      forms: [{ vocalized: 'כְּסִיל', grammar: 'm. sg.' }],
      rich: { core: 'A stubborn fool (Proverbs 26:8: giving honor to a fool).', biblical: 'TT 4:1.', daily: ['כְּסִיל — fool'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ploni': {
      id: 'lex.he.ploni', language: 'hebrew', headword: { vocalized: 'פְּלוֹנִי' }, partOfSpeech: 'pronoun', rootId: null,
      senses: [{ id: 'sense.ploni.soandso', gloss: 'so-and-so / a certain person', domain: ['general', 'biblical', 'halachah'] }],
      forms: [{ vocalized: 'פְּלוֹנִי', grammar: 'm. sg.' }],
      rich: { core: 'An unnamed placeholder person (“so-and-so”).', biblical: 'TT 4:3: “אָמַר רַבִּי פְּלוֹנִי” (do not refer to your father by name).', daily: ['פְּלוֹנִי אַלְמוֹנִי — John Doe / so-and-so'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.peli': {
      id: 'lex.he.peli', language: 'hebrew', headword: { vocalized: 'פֶּלֶא' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.peli.wonder', gloss: 'wonder / marvel / astonishing thing', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'פֶּלֶא', grammar: 'm. sg.' }, { vocalized: 'פֶּלְאִי', grammar: 'wondrous / extraordinary' }],
      rich: { core: 'A wonder or miracle.', biblical: 'TT 5:5.', daily: ['פֶּלֶא — wonder'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },

    // --- Biblical Proper Names & Book Titles in TT 3–5 (rootId: null) ---
    'lex.he.aharon': {
      id: 'lex.he.aharon', language: 'hebrew', headword: { vocalized: 'אַהֲרֹן' }, spellings: ['אהרון'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.aharon.aaron', gloss: 'Aaron (first High Priest)', domain: ['biblical'] }],
      forms: [{ vocalized: 'אַהֲרֹן', grammar: 'proper noun' }],
      rich: { core: 'Aaron, brother of Moses and first High Priest.', biblical: 'TT 3:1: “כֶּתֶר כְּהֻנָּה זָכָה בּוֹ אַהֲרֹן”.', daily: ['אַהֲרֹן הַכֹּהֵן — Aaron the Priest'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shlomo': {
      id: 'lex.he.shlomo', language: 'hebrew', headword: { vocalized: 'שְׁלֹמֹה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shlomo.solomon', gloss: 'King Solomon (Shlomo)', domain: ['biblical'] }],
      forms: [{ vocalized: 'שְׁלֹמֹה', grammar: 'proper noun (NOT “why/for what” שֶׁלָּמָה!)' }],
      rich: { core: 'King Solomon, author of Proverbs, Ecclesiastes, and Song of Songs.', biblical: 'TT 3:6–13.', daily: ['שְׁלֹמֹה הַמֶּלֶךְ — King Solomon'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mishlei': {
      id: 'lex.he.mishlei', language: 'hebrew', headword: { vocalized: 'מִשְׁלֵי' }, partOfSpeech: 'noun', rootId: 'root.m-sh-l',
      senses: [{ id: 'sense.mishlei.proverbs', gloss: 'Book of Proverbs (Mishlei — NOT “to me”!)', domain: ['biblical'] }],
      forms: [{ vocalized: 'מִשְׁלֵי', grammar: 'proper noun (construct pl.: Proverbs of)' }, { vocalized: 'משלי', grammar: 'unpointed citation' }],
      rich: { core: 'The Biblical Book of Proverbs (from מָשָׁל “proverb”). Never “to me” (מִשֶּׁלִּי).', biblical: 'Cited 10 times in TT 3–5.', daily: ['סֵפֶר מִשְׁלֵי — Book of Proverbs'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tehillim': {
      id: 'lex.he.tehillim', language: 'hebrew', headword: { vocalized: 'תְּהִלִּים' }, spellings: ['תהלים'], partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.tehillim.psalms', gloss: 'Book of Psalms (Tehillim)', domain: ['biblical', 'liturgy'] }],
      forms: [{ vocalized: 'תְּהִלִּים', grammar: 'proper noun' }, { vocalized: 'תהילים', grammar: 'unpointed citation' }],
      rich: { core: 'The Biblical Book of Psalms (literally “praises”).', biblical: 'Cited in TT 3:1, TT 3:10, TT 3:13.', daily: ['סֵפֶר תְּהִלִּים — Book of Psalms'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kohelet': {
      id: 'lex.he.kohelet', language: 'hebrew', headword: { vocalized: 'קֹהֶלֶת' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.kohelet.ecclesiastes', gloss: 'Book of Ecclesiastes (Kohelet)', domain: ['biblical'] }],
      forms: [{ vocalized: 'קֹהֶלֶת', grammar: 'proper noun' }, { vocalized: 'קהלת', grammar: 'unpointed citation' }],
      rich: { core: 'The Biblical Book of Ecclesiastes (attributed to King Solomon).', biblical: 'Cited in TT 3:12.', daily: ['מְגִלַּת קֹהֶלֶת — Scroll of Ecclesiastes'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.eikhah': {
      id: 'lex.he.eikhah', language: 'hebrew', headword: { vocalized: 'אֵיכָה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.eikhah.lamentations', gloss: 'Book of Lamentations (Eichah); “how!”', domain: ['biblical'] }],
      forms: [{ vocalized: 'אֵיכָה', grammar: 'proper noun / exclamation' }, { vocalized: 'איכה', grammar: 'unpointed citation' }],
      rich: { core: 'Book of Lamentations (read on Tisha B’Av); also poetic “how!”.', biblical: 'Cited in TT 3:13.', daily: ['מְגִלַּת אֵיכָה — Scroll of Lamentations'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.iyov': {
      id: 'lex.he.iyov', language: 'hebrew', headword: { vocalized: 'אִיּוֹב' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.iyov.job', gloss: 'Book of Job (Iyov)', domain: ['biblical'] }],
      forms: [{ vocalized: 'אִיּוֹב', grammar: 'proper noun' }, { vocalized: 'איוב', grammar: 'unpointed citation' }],
      rich: { core: 'The Biblical Book of Job.', biblical: 'Cited in TT 3:13 (Job 20:26).', daily: ['סֵפֶר אִיּוֹב — Book of Job'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.eruvin': {
      id: 'lex.he.eruvin', language: 'hebrew', headword: { vocalized: 'עֵרוּבִין' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.eruvin.tractate', gloss: 'Tractate Eruvin (Talmud)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'עֵרוּבִין', grammar: 'proper noun' }, { vocalized: 'עירובין', grammar: 'unpointed citation' }],
      rich: { core: 'Talmudic tractate dealing with Shabbat boundaries and carrying.', biblical: 'Cited in TT 3:8 (Eruvin 55a).', daily: ['מַסֶּכֶת עֵרוּבִין — Tractate Eruvin'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.malakhi': {
      id: 'lex.he.malakhi', language: 'hebrew', headword: { vocalized: 'מַלְאָכִי' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.malakhi.prophet', gloss: 'Book of Malachi (last of the Twelve Prophets)', domain: ['biblical'] }],
      forms: [{ vocalized: 'מַלְאָכִי', grammar: 'proper noun' }, { vocalized: 'מלאכי', grammar: 'unpointed citation' }],
      rich: { core: 'The Prophet Malachi and his book in Trei Asar.', biblical: 'Cited in TT 4:1 (Malachi 2:7).', daily: ['סֵפֶר מַלְאָכִי — Book of Malachi'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    }
  };

  const LEXEMES_3B_MORE = {
    // --- Verbs & Adjectives in TT 3–5 ---
    'lex.he.zakhah': {
      id: 'lex.he.zakhah', language: 'hebrew', headword: { vocalized: 'לִזְכּוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.z-k-h',
      senses: [{ id: 'sense.zakhah.merit', gloss: 'to merit / be worthy / attain', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לִזְכּוֹת', grammar: 'Pa’al inf.' }, { vocalized: 'זָכָה', grammar: 'past 3m. sg. (merited)' }, { vocalized: 'זוֹכֶה', grammar: 'present m. sg. (merits)' }],
      rich: { core: 'To earn spiritual merit or be deemed worthy (from ז–כ–ה).', biblical: 'TT 3:1 (“כֶּתֶר כְּהֻנָּה זָכָה בּוֹ אַהֲרֹן”) & TT 3:12 (“לִזְכּוֹת לְכֶתֶר תּוֹרָה”).', daily: ['זְכוּת — merit / privilege'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.nikhtar': {
      id: 'lex.he.nikhtar', language: 'hebrew', headword: { vocalized: 'לְהִכָּתֵר' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.k-t-r',
      senses: [{ id: 'sense.nikhtar.crowned', gloss: 'to be crowned (with honor/Torah)', domain: ['rabbinic'] }],
      forms: [{ vocalized: 'נִכְתְּרוּ', grammar: 'Nif’al past 3pl. (were crowned)' }, { vocalized: 'מֻכְתָּר', grammar: 'Hof’al part. (crowned)' }],
      rich: { core: 'To be crowned (from כ–ת–ר, sharing root with כֶּתֶר “crown”).', biblical: 'TT 3:1 (“נִכְתְּרוּ יִשְׂרָאֵל”) & TT 3:6 (“מֻכְתָּר בְּכֶתֶר תּוֹרָה”).', daily: ['כֶּתֶר — crown'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.natal': {
      id: 'lex.he.natal', language: 'hebrew', headword: { vocalized: 'לִטֹּל' }, spellings: ['ליטול'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.n-t-l',
      senses: [{ id: 'sense.natal.take', gloss: 'to take / receive / ask (permission)', domain: ['rabbinic', 'halachah'] }],
      forms: [
        { vocalized: 'לִטֹּל', grammar: 'Pa’al inf.' },
        { vocalized: 'נָטַל', grammar: 'past 3m. sg. (took)' },
        { vocalized: 'יִטֹּל', grammar: 'future 3m. sg. (will take)' },
        { vocalized: 'יִטּל', grammar: 'future 3m. sg. (defective)' }
      ],
      rich: { core: 'To take, lift, or claim (from נ–ט–ל; e.g., יָבוֹא וְיִטֹּל “let him come and claim it”).', biblical: 'TT 3:1, TT 3:10, TT 5:6 (“יִטֹּל רְשׁוּת”).', daily: ['נְטִילַת יָדַיִם — ritual handwashing'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shakul': {
      id: 'lex.he.shakul', language: 'hebrew', headword: { vocalized: 'שָׁקוּל' }, partOfSpeech: 'adj', rootId: 'root.sh-k-l',
      senses: [{ id: 'sense.shakul.equal', gloss: 'equal in weight / equivalent to', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'שָׁקוּל', grammar: 'm. sg.' }, { vocalized: 'שְׁקוּלָה', grammar: 'f. sg.' }],
      rich: { core: 'Balanced or equal in value (from שׁ–ק–ל).', biblical: 'TT 3:3 (“שְׁקוּלָה כְּנֶגֶד תַּלְמוּד תּוֹרָה”) & TT 5:1.', daily: ['שִׁקּוּל דַּעַת — balanced judgment'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chazar': {
      id: 'lex.he.chazar', language: 'hebrew', headword: { vocalized: 'לַחֲזֹר' }, spellings: ['לחזור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-z-r',
      senses: [
        { id: 'sense.chazar.return', gloss: 'to return / go back / review', domain: ['general', 'rabbinic'] },
        { id: 'sense.chazar.restore', gloss: 'to return something / bring back (Hif’il: הֶחֱזִיר)', domain: ['general', 'halachah'] }
      ],
      forms: [
        { vocalized: 'לַחֲזֹר', grammar: 'Pa’al inf.' },
        { vocalized: 'יַחֲזֹר', grammar: 'future 3m. sg.' },
        { vocalized: 'אֶחֱזֹר', grammar: 'future 1sg. (I will return)' },
        { vocalized: 'חוֹזֵר', grammar: 'present m. sg. (returns / repeats)' },
        { vocalized: 'יַחֲזִיר', grammar: 'Hif’il future 3m. sg. (will return object)' },
        { vocalized: 'מַחְזִירִין', grammar: 'Hif’il part. pl. (bring back)' },
        { vocalized: 'מַחֲזִירִים', grammar: 'Hif’il part. pl.' }
      ],
      rich: { core: 'To return, go back, or review Torah (Pa’al חָזַר); to bring/give back (Hif’il הֶחֱזִיר).', biblical: 'TT 3:4 (“וְיַחֲזֹר לְתַלְמוּדוֹ”), TT 3:7 (“וְאֶחֱזֹר לַתּוֹרָה”), TT 4:1, TT 5:1.', daily: ['חֲזָרָה — review / return'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.nidon': {
      id: 'lex.he.nidon', language: 'hebrew', headword: { vocalized: 'לִדּוֹן' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.d-y-n',
      senses: [{ id: 'sense.nidon.judged', gloss: 'to be judged / evaluated (in Heavenly court)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'נִדּוֹן', grammar: 'Nif’al part./past m. sg. (is judged)' }],
      rich: { core: 'To be judged or put on trial (Nif’al of ד–י–ן).', biblical: 'TT 3:5: “תְּחִלַּת דִּינוֹ שֶׁל אָדָם אֵינוֹ נִדּוֹן אֶלָּא עַל הַתַּלְמוּד”.', daily: ['נִדּוֹן — judged / discussed'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kanah': {
      id: 'lex.he.kanah', language: 'hebrew', headword: { vocalized: 'לִקְנוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-n-h',
      senses: [{ id: 'sense.kanah.acquire', gloss: 'to acquire / purchase / attain (wisdom)', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לִקְנוֹת', grammar: 'Pa’al inf.' },
        { vocalized: 'יִקְנֶה', grammar: 'future 3m. sg.' },
        { vocalized: 'אֶקְנֶה', grammar: 'future 1sg. (I will acquire)' }
      ],
      rich: { core: 'To buy, purchase, or spiritually acquire (from ק–נ–ה).', biblical: 'TT 3:6–7.', daily: ['קִנְיָן — acquisition / purchase'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shatah': {
      id: 'lex.he.shatah', language: 'hebrew', headword: { vocalized: 'לִשְׁתּוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-t-h',
      senses: [{ id: 'sense.shatah.drink', gloss: 'to drink', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִשְׁתּוֹת', grammar: 'Pa’al inf.' }, { vocalized: 'תִּשְׁתֶּה', grammar: 'future 2m. sg.' }],
      rich: { core: 'To drink (from שׁ–ת–ה).', biblical: 'Avot 6:4 (TT 3:6) & TT 4:5.', daily: ['לִשְׁתּוֹת מַיִם — to drink water'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yashen': {
      id: 'lex.he.yashen', language: 'hebrew', headword: { vocalized: 'לִישֹׁן' }, spellings: ['לישון'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.y-sh-n',
      senses: [{ id: 'sense.yashen.sleep', gloss: 'to sleep / be asleep', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'תִּישַׁן', grammar: 'future 2m. sg. (you shall sleep)' }, { vocalized: 'יְשֵׁנִים', grammar: 'adj./part. m. pl. (sleeping)' }],
      rich: { core: 'To sleep (from י–שׁ–ן).', biblical: 'Avot 6:4 (TT 3:6): “וְעַל הָאָרֶץ תִּישַׁן”; TT 4:9.', daily: ['לִישֹׁן — to sleep'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.gamar': {
      id: 'lex.he.gamar', language: 'hebrew', headword: { vocalized: 'לִגְמֹר' }, spellings: ['לגמור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.g-m-r',
      senses: [{ id: 'sense.gamar.finish', gloss: 'to complete / finish / master', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לִגְמֹר', grammar: 'Pa’al inf.' }],
      rich: { core: 'To finish or complete fully (from ג–מ–ר).', biblical: 'Avot 2:16 (TT 3:6): “לֹא עָלֶיךָ הַמְּלָאכָה לִגְמֹר”.', daily: ['גָּמוּר — finished / complete'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kibetz': {
      id: 'lex.he.kibetz', language: 'hebrew', headword: { vocalized: 'לְקַבֵּץ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.k-b-tz',
      senses: [{ id: 'sense.kibetz.gather', gloss: 'to gather / collect / amass', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'אֲקַבֵּץ', grammar: 'Pi’el future 1sg. (I will gather)' }, { vocalized: 'מִתְקַבְּצִים', grammar: 'Hitpa’el part. pl. (gather together)' }],
      rich: { core: 'To collect or accumulate (from ק–ב–ץ).', biblical: 'TT 3:7 (“עַד שֶׁאֲקַבֵּץ מָמוֹן”) & TT 3:9.', daily: ['לְקַבֵּץ — to gather'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.alah': {
      id: 'lex.he.alah', language: 'hebrew', headword: { vocalized: 'לַעֲלוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-l-h',
      senses: [{ id: 'sense.alah.rise', gloss: 'to rise / go up / come to mind (עַל לִבְּךָ)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'תַּעֲלֶה', grammar: 'future 3f. sg. (let [not] arise)' }],
      rich: { core: 'To ascend or arise (from ע–ל–ה; אַל תַּעֲלֶה מַחֲשָׁבָה זוֹ עַל לִבְּךָ = do not entertain such a thought).', biblical: 'TT 3:7.', daily: ['לַעֲלוֹת לְיִשְׂרָאֵל — to ascend to Israel'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hirbah': {
      id: 'lex.he.hirbah', language: 'hebrew', headword: { vocalized: 'לְהַרְבּוֹת' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.r-b-h',
      senses: [{ id: 'sense.hirbah.increase', gloss: 'to increase / multiply / do excessively', domain: ['general', 'biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'הִרְבֵּיתָ', grammar: 'past 2m. sg. (you increased)' },
        { vocalized: 'הִרְבּוּ', grammar: 'past 3pl. (they increased)' },
        { vocalized: 'מַרְבֶּה', grammar: 'present m. sg. (increases / engages heavily)' },
        { vocalized: 'מַרְבִּים', grammar: 'present m. pl. (increase / foment)' }
      ],
      rich: { core: 'To increase or do a great deal of (Hif’il of ר–ב–ה).', biblical: 'TT 3:6, TT 3:8, TT 5:4.', daily: ['הַרְבֵּה — much / many'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mimeat': {
      id: 'lex.he.mimeat', language: 'hebrew', headword: { vocalized: 'לְמַעֵט' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.m-a-t',
      senses: [{ id: 'sense.mimeat.reduce', gloss: 'to minimize / reduce / engage less in', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מְמַעֵט', grammar: 'Pi’el part. m. sg. (reduces / minimizes)' }],
      rich: { core: 'To cut down or limit (Pi’el of מ–ע–ט).', biblical: 'Avot 4:10 (TT 3:8): “הֱוֵי מְמַעֵט בְּעֵסֶק וַעֲסֹק בַּתּוֹרָה”.', daily: ['מְעַט — a little'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hichkim': {
      id: 'lex.he.hichkim', language: 'hebrew', headword: { vocalized: 'לְהַחְכִּים' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.ch-k-m',
      senses: [{ id: 'sense.hichkim.makewise', gloss: 'to make wise / impart wisdom', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מַחְכִּים', grammar: 'Hif’il part. m. sg. (makes wise — NOT “waiting” מְחַכִּים!)' }],
      rich: { core: 'To grant wisdom (Hif’il of ח–כ–ם). Distinct from Pi’el מְחַכִּים (“waiting”).', biblical: 'Psalms 19:8 (TT 3:9): “עֵדוּת ה׳ נֶאֱמָנָה מַחְכִּימַת פֶּתִי”.', daily: ['חָכְמָה — wisdom'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.nimshal': {
      id: 'lex.he.nimshal', language: 'hebrew', headword: { vocalized: 'לְהִמָּשֵׁל' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.m-sh-l',
      senses: [{ id: 'sense.nimshal.likened', gloss: 'to be compared / likened to', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'נִמְשְׁלוּ', grammar: 'Nif’al past 3pl. (were likened / compared)' }],
      rich: { core: 'To be compared in a parable (Nif’al of מ–שׁ–ל).', biblical: 'TT 3:9: words of Torah are likened (“נִמְשְׁלוּ”) to water.', daily: ['מָשָׁל — parable'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hemit': {
      id: 'lex.he.hemit', language: 'hebrew', headword: { vocalized: 'לְהָמִית' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.m-w-t',
      senses: [{ id: 'sense.hemit.kill', gloss: 'to put to death / sacrifice oneself (מֵמִית עַצְמוֹ)', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מֵמִית', grammar: 'Hif’il part. m. sg. (puts to death / NOT “spider/lizard” שְׂמָמִית!)' }],
      rich: { core: 'To kill or exhaust oneself completely (Hif’il of מ–ו–ת). In TT 3:12, שֶׁמֵּמִית עַצְמוֹ = “who dedicates himself completely.” Never “spider/lizard” (שְׂמָמִית)!', biblical: 'Berachot 63b & TT 3:12.', daily: ['מָוֶת — death'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mat': {
      id: 'lex.he.mut', language: 'hebrew', headword: { vocalized: 'לָמוּת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-w-t',
      senses: [{ id: 'sense.mut.die', gloss: 'to die / pass away', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָמוּת', grammar: 'Pa’al inf.' },
        { vocalized: 'מֵת', grammar: 'past/part. m. sg. (died / dead)' },
        { vocalized: 'מֵתִים', grammar: 'm. pl. (the dead)' },
        { vocalized: 'יָמוּת', grammar: 'future 3m. sg. (will die)' }
      ],
      rich: { core: 'To die (Pa’al of מ–ו–ת).', biblical: 'Numbers 19:14 (TT 3:12) & TT 5:3.', daily: ['מָוֶת — death'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.amad': {
      id: 'lex.he.amad', language: 'hebrew', headword: { vocalized: 'לַעֲמֹד' }, spellings: ['לעמוד'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-m-d',
      senses: [{ id: 'sense.amad.stand', gloss: 'to stand / rise / remain standing', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לַעֲמֹד', grammar: 'Pa’al inf.' },
        { vocalized: 'עֹמֵד', grammar: 'present m. sg.' },
        { vocalized: 'עוֹמֵד', grammar: 'present m. sg. (stands)' },
        { vocalized: 'עוֹמְדִים', grammar: 'present m. pl. (stand)' },
        { vocalized: 'עָמְדָה', grammar: 'past 3f. sg. (stood / endured)' },
        { vocalized: 'יַעֲמֹד', grammar: 'future 3m. sg. (will stand)' },
        { vocalized: 'עֲמֹד', grammar: 'inf./imp. (standing / stand!)' }
      ],
      rich: { core: 'To stand up, remain, or endure (Pa’al of ע–מ–ד).', biblical: 'TT 3:1, TT 3:12, TT 4:2, TT 5:7.', daily: ['לַעֲמֹד — to stand'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.bazah': {
      id: 'lex.he.bazah', language: 'hebrew', headword: { vocalized: 'לִבְזוֹת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.b-z-h',
      senses: [{ id: 'sense.bazah.despise', gloss: 'to despise / disdain / scorn', domain: ['biblical', 'rabbinic'] }],
      forms: [
        { vocalized: 'בָּזָה', grammar: 'past 3m. sg. (despised)' },
        { vocalized: 'בּוֹזֶה', grammar: 'present m. sg. (despises)' },
        { vocalized: 'בִּזָּה', grammar: 'Pi’el past 3m. sg. (disgraced/despised)' }
      ],
      rich: { core: 'To show contempt for or despise (from ב–ז–ה; Numbers 15:31: “כִּי דְבַר ה׳ בָּזָה”).', biblical: 'TT 3:10 & TT 3:13.', daily: ['בִּזָּיוֹן — humiliation / contempt'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chilel': {
      id: 'lex.he.chilel', language: 'hebrew', headword: { vocalized: 'לְחַלֵּל' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-l-l',
      senses: [{ id: 'sense.chilel.profane', gloss: 'to profane / desecrate', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'חִלֵּל', grammar: 'Pi’el past 3m. sg. (desecrated)' }],
      rich: { core: 'To desecrate or profane something sacred (Pi’el of ח–ל–ל).', biblical: 'TT 3:10: one who derives worldly profit from Torah “חִלֵּל אֶת הַשֵּׁם”.', daily: ['חִלּוּל הַשֵּׁם — desecration of God’s Name'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kibah': {
      id: 'lex.he.kibah', language: 'hebrew', headword: { vocalized: 'לְכַבּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.k-b-h',
      senses: [{ id: 'sense.kibah.extinguish', gloss: 'to extinguish / put out (a light or flame)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'כִּבָּה', grammar: 'Pi’el past 3m. sg. (extinguished)' }, { vocalized: 'מְכַבִּין', grammar: 'Pi’el part. pl. (extinguish)' }],
      rich: { core: 'To quench or extinguish a flame (from כ–ב–ה).', biblical: 'TT 3:10 (“וְכִבָּה מְאוֹר הַדָּת”) & TT 5:4 (“וְהַמְכַבִּין נֵרָהּ”).', daily: ['לְכַבּוֹת אֵשׁ — to put out a fire'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.garam': {
      id: 'lex.he.garam', language: 'hebrew', headword: { vocalized: 'לִגְרֹם' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.g-r-m',
      senses: [{ id: 'sense.garam.cause', gloss: 'to cause / bring about', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'גָּרַם', grammar: 'past 3m. sg.' }, { vocalized: 'גּוֹרֵם', grammar: 'present m. sg. (causes)' }],
      rich: { core: 'To cause or bring about a result (from ג–ר–ם).', biblical: 'TT 3:10 & TT 5:9.', daily: ['גָּרַם לְ... — caused...'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ahav': {
      id: 'lex.he.ahav', language: 'hebrew', headword: { vocalized: 'לֶאֱהֹב' }, spellings: ['לאהוב'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-h-v',
      senses: [{ id: 'sense.ahav.love', gloss: 'to love / cherish', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לֶאֱהֹב', grammar: 'Pa’al inf.' },
        { vocalized: 'לְאָהֳבָם', grammar: 'to love them' },
        { vocalized: 'אֱהֹב', grammar: 'imperative m. sg. (love!)' }
      ],
      rich: { core: 'To love or hold dear (from א–ה–ב).', biblical: 'Avot 1:10 (TT 3:10: “אֱהֹב אֶת הַמְּלָאכָה”) & TT 5:12 (“וּלְאָהֳבָם”).', daily: ['אַהֲבָה — love'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sane': {
      id: 'lex.he.sane', language: 'hebrew', headword: { vocalized: 'לִשְׂנֹא' }, spellings: ['לשנוא'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-n-a',
      senses: [{ id: 'sense.sane.hate', gloss: 'to hate / shun / reject', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שְׂנָא', grammar: 'imperative m. sg. (hate/shun!)' }],
      rich: { core: 'To hate or recoil from (from שׂ–נ–א).', biblical: 'Avot 1:10 (TT 3:10): “וּשְׂנָא אֶת הָרַבָּנוּת”.', daily: ['שִׂנְאָה — hatred'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.nizhar': {
      id: 'lex.he.nizhar', language: 'hebrew', headword: { vocalized: 'לְהִזָּהֵר' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.z-h-r',
      senses: [{ id: 'sense.nizhar.careful', gloss: 'to be careful / take heed / guard against', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'לְהִזָּהֵר', grammar: 'Nif’al inf.' }, { vocalized: 'יִזָּהֵר', grammar: 'future 3m. sg. (be careful)' }],
      rich: { core: 'To be vigilant and cautious (Nif’al of ז–ה–ר).', biblical: 'TT 3:12 & TT 5:12.', daily: ['זְהִירוּת — carefulness'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ibed': {
      id: 'lex.he.ibed', language: 'hebrew', headword: { vocalized: 'לְאַבֵּד' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.a-b-d',
      senses: [{ id: 'sense.ibed.waste', gloss: 'to waste / squander / lose', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יְאַבֵּד', grammar: 'Pi’el future 3m. sg. (wastes / loses)' }],
      rich: { core: 'To waste or destroy (Pi’el of א–ב–ד).', biblical: 'TT 3:12: “אַל יְאַבֵּד לֵילוֹתָיו בְּשֵׁנָה”.', daily: ['לְאַבֵּד — to lose / waste'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shaal': {
      id: 'lex.he.shaal', language: 'hebrew', headword: { vocalized: 'לִשְׁאֹל' }, spellings: ['לשאול'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.sh-a-l',
      senses: [{ id: 'sense.shaal.ask', gloss: 'to ask / inquire', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִשְׁאֹל', grammar: 'Pa’al inf.' },
        { vocalized: 'לִשְׁאל', grammar: 'Pa’al inf. (defective)' },
        { vocalized: 'שׁוֹאֵל', grammar: 'present m. sg. (asks)' },
        { vocalized: 'שׁוֹאֲלִין', grammar: 'present m. pl. (ask)' },
        { vocalized: 'שָׁאַל', grammar: 'past 3m. sg.' },
        { vocalized: 'שָׁאֲלוּ', grammar: 'past 3pl.' },
        { vocalized: 'יִשְׁאַל', grammar: 'future 3m. sg.' }
      ],
      rich: { core: 'To ask a question or inquire (from שׁ–א–ל).', biblical: 'TT 4:2–7.', daily: ['שְׁאֵלָה — question'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.heshiv': {
      id: 'lex.he.heshiv', language: 'hebrew', headword: { vocalized: 'לְהָשִׁיב' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.sh-w-v',
      senses: [{ id: 'sense.heshiv.answer', gloss: 'to answer / reply / respond', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהָשִׁיב', grammar: 'Hif’il inf.' },
        { vocalized: 'מֵשִׁיב', grammar: 'present m. sg. (answers)' },
        { vocalized: 'מְשִׁיבִין', grammar: 'present m. pl. (answer)' }
      ],
      rich: { core: 'To answer or respond; also to return an object (Hif’il of שׁ–ו–ב).', biblical: 'TT 4:2–6 & TT 5:2.', daily: ['תְּשׁוּבָה — answer'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.nizkak': {
      id: 'lex.he.nizkak', language: 'hebrew', headword: { vocalized: 'לְהִזָּקֵק' }, partOfSpeech: 'verb', binyan: 'nifal', rootId: 'root.z-k-k',
      senses: [{ id: 'sense.nizkak.attend', gloss: 'to address / respond to / attend to', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'נִזְקָקִין', grammar: 'Nif’al part. pl. (attend to / answer)' }],
      rich: { core: 'In Rabbinic Hebrew, אֵין נִזְקָקִין לוֹ means “we do not entertain/respond to him” (from ז–ק–ק).', biblical: 'TT 4:5–6.', daily: ['נִזְקָק — needs / attends to'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.targem': {
      id: 'lex.he.targem', language: 'hebrew', headword: { vocalized: 'לְתַרְגֵּם' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.t-r-g-m',
      senses: [{ id: 'sense.targem.translate', gloss: 'to translate / interpret / relay aloud', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מְתַרְגֵּם', grammar: 'present m. sg. (translates / interpreter)' }],
      rich: { core: 'To translate or announce aloud (from ת–ר–ג–ם).', biblical: 'TT 4:2–3.', daily: ['תַּרְגּוּם — translation'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hizkir': {
      id: 'lex.he.hizkir', language: 'hebrew', headword: { vocalized: 'לְהַזְכִּיר' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.z-k-r',
      senses: [{ id: 'sense.hizkir.mention', gloss: 'to mention / cite by name / remind', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לְהַזְכִּיר', grammar: 'Hif’il inf.' },
        { vocalized: 'הִזְכִּיר', grammar: 'past 3m. sg.' },
        { vocalized: 'מַזְכִּיר', grammar: 'present m. sg.' },
        { vocalized: 'יַזְכִּיר', grammar: 'future 3m. sg.' }
      ],
      rich: { core: 'To mention aloud or remind (Hif’il of ז–כ–ר).', biblical: 'TT 4:3 & TT 5:5.', daily: ['זֵכֶר — memory'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitbayesh': {
      id: 'lex.he.hitbayesh', language: 'hebrew', headword: { vocalized: 'לְהִתְבַּיֵּשׁ' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.b-w-sh',
      senses: [{ id: 'sense.hitbayesh.shy', gloss: 'to be shy / embarrassed / ashamed', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'נִתְבַּיֵּשׁ', grammar: 'Nitpa’el past 3m. sg.' }, { vocalized: 'יִתְבַּיֵּשׁ', grammar: 'future 3m. sg.' }],
      rich: { core: 'To feel embarrassed or shy (Hitpa’el/Nitpa’el of ב–ו–שׁ).', biblical: 'Avot 2:5 (TT 4:4): “לֹא הַבַּיְשָׁן לָמֵד”.', daily: ['בַּיְשָׁן — shy person'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kaas': {
      id: 'lex.he.kaas', language: 'hebrew', headword: { vocalized: 'לִכְעֹס' }, spellings: ['לכעוס'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-a-s',
      senses: [{ id: 'sense.kaas.angry', gloss: 'to become angry / lose one’s temper', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'כָּעַס', grammar: 'past 3m. sg.' }, { vocalized: 'יִכְעֹס', grammar: 'future 3m. sg.' }],
      rich: { core: 'To grow angry (from כ–ע–ס).', biblical: 'TT 4:4: a teacher must NOT get angry when a student asks again.', daily: ['כַּעַס — anger'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.ragaz': {
      id: 'lex.he.ragaz', language: 'hebrew', headword: { vocalized: 'לִרְגֹּז' }, spellings: ['לרגוז'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.r-g-z',
      senses: [{ id: 'sense.ragaz.irate', gloss: 'to grow irritated / agitated / angry', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'לִרְגֹּז', grammar: 'Pa’al inf.' }, { vocalized: 'לִרְגֹז', grammar: 'Pa’al inf. (def.)' }, { vocalized: 'רָגַז', grammar: 'past 3m. sg.' }, { vocalized: 'יִרְגַּז', grammar: 'future 3m. sg.' }],
      rich: { core: 'To get upset or angry (from ר–ג–ז).', biblical: 'TT 4:4–5.', daily: ['רֹגֶז — anger / irritation'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chided': {
      id: 'lex.he.chided', language: 'hebrew', headword: { vocalized: 'לְחַדֵּד' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-d-d',
      senses: [{ id: 'sense.chided.sharpen', gloss: 'to sharpen (students’ minds / analytical skill)', domain: ['rabbinic', 'general'] }],
      forms: [
        { vocalized: 'לְחַדְּדָם', grammar: 'to sharpen them' },
        { vocalized: 'לְחַדְּדָן', grammar: 'to sharpen them (Rabbinic)' },
        { vocalized: 'מְחַדֵּד', grammar: 'present m. sg.' }
      ],
      rich: { core: 'To sharpen the mind through probing questions (from ח–ד–ד).', biblical: 'TT 4:5 & TT 5:13 (“עֵץ קָטָן מַדְלִיק אֶת הַגָּדוֹל”).', daily: ['חָד — sharp'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitpallel': {
      id: 'lex.he.hitpallel', language: 'hebrew', headword: { vocalized: 'לְהִתְפַּלֵּל' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.p-l-l',
      senses: [{ id: 'sense.hitpallel.pray', gloss: 'to pray', domain: ['general', 'liturgy', 'halachah'] }],
      forms: [{ vocalized: 'לְהִתְפַּלֵּל', grammar: 'Hitpa’el inf.' }, { vocalized: 'יִתְפַּלֵּל', grammar: 'future 3m. sg.' }],
      rich: { core: 'To pray (Hitpa’el of פ–ל–ל).', biblical: 'TT 5:6.', daily: ['תְּפִלָּה — prayer'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chalak': {
      id: 'lex.he.chalak', language: 'hebrew', headword: { vocalized: 'לַחֲלֹק' }, spellings: ['לחלוק'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-l-k',
      senses: [
        { id: 'sense.chalak.dispute', gloss: 'to dispute / disagree with / rebel against', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.chalak.honor', gloss: 'to accord / give (honor: לַחֲלֹק כָּבוֹד)', domain: ['general', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'לַחֲלֹק', grammar: 'Pa’al inf.' },
        { vocalized: 'חוֹלֵק', grammar: 'present m. sg. (disputes / disagrees)' },
        { vocalized: 'חוֹלְקִין', grammar: 'present m. pl. (dispute)' }
      ],
      rich: { core: 'To disagree/dispute (חָלַק עַל), or to bestow honor (חָלַק כָּבוֹד) — from ח–ל–ק.', biblical: 'TT 5:1 (“הַחוֹלֵק עַל רַבּוֹ”) & TT 5:7 (“לַחֲלֹק לוֹ כָּבוֹד”).', daily: ['מַחֲלֹקֶת — dispute'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mana': {
      id: 'lex.he.mana', language: 'hebrew', headword: { vocalized: 'לִמְנֹעַ' }, spellings: ['למנוע'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-n-a',
      senses: [{ id: 'sense.mana.prevent', gloss: 'to prevent / withhold / hold back', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִמְנֹעַ', grammar: 'Pa’al inf.' }, { vocalized: 'מוֹנֵעַ', grammar: 'present m. sg.' }],
      rich: { core: 'To hold back or prevent (from מ–נ–ע).', biblical: 'TT 5:2 & TT 5:8.', daily: ['מְנִיעָה — prevention'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.machal': {
      id: 'lex.he.machal', language: 'hebrew', headword: { vocalized: 'לִמְחֹל' }, spellings: ['למחול'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.m-ch-l',
      senses: [{ id: 'sense.machal.waive', gloss: 'to waive (honor) / forgive / pardon', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'לִמְחֹל', grammar: 'Pa’al inf.' }, { vocalized: 'לִמְחל', grammar: 'Pa’al inf. (def.)' }, { vocalized: 'מָחַל', grammar: 'past 3m. sg. (waived / forgave)' }],
      rich: { core: 'To forgive or waive one’s due honor (from מ–ח–ל; TT 5:11: a teacher may waive his honor).', biblical: 'TT 5:11.', daily: ['מְחִילָה — forgiveness'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kibeid': {
      id: 'lex.he.kibeid', language: 'hebrew', headword: { vocalized: 'לְכַבֵּד' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.k-v-d',
      senses: [{ id: 'sense.kibeid.honor', gloss: 'to honor / show respect to', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לְכַבֵּד', grammar: 'Pi’el inf.' }],
      rich: { core: 'To honor or respect (Pi’el of כ–ב–ד).', biblical: 'TT 5:1, TT 5:11.', daily: ['כָּבוֹד — honor'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hishmia': {
      id: 'lex.he.hishmia', language: 'hebrew', headword: { vocalized: 'לְהַשְׁמִיעַ' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.sh-m-a',
      senses: [{ id: 'sense.hishmia.announce', gloss: 'to make heard / announce / read aloud', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מַשְׁמִיעַ', grammar: 'Hif’il part. m. sg. (lets hear / announces)' }],
      rich: { core: 'To cause to be heard or project one’s voice (Hif’il of שׁ–מ–ע).', biblical: 'TT 3:12 & TT 4:2.', daily: ['לְהַשְׁמִיעַ קוֹל — to make a voice heard'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hoseef': {
      id: 'lex.he.hosif', language: 'hebrew', headword: { vocalized: 'לְהוֹסִיף' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.y-s-p',
      senses: [{ id: 'sense.hosif.add', gloss: 'to add / increase / continue', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לְהוֹסִיף', grammar: 'Hif’il inf.' }, { vocalized: 'מוֹסִיפִין', grammar: 'present m. pl. (add)' }],
      rich: { core: 'To add or expand (Hif’il of י–ס–ף).', biblical: 'TT 4:3 & TT 5:13.', daily: ['תּוֹסֶפֶת — addition'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shanah.change': {
      id: 'lex.he.shanah.change', language: 'hebrew', headword: { vocalized: 'לְשַׁנּוֹת' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.sh-n-h',
      senses: [{ id: 'sense.shanah.change', gloss: 'to change / alter / modify (NOT “years of”!)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'לְשַׁנּוֹת', grammar: 'Pi’el inf. (to change/alter)' }, { vocalized: 'יְשַׁנֶּה', grammar: 'Pi’el future 3m. sg.' }],
      rich: { core: 'To alter or change wording/practice (Pi’el of שׁ–נ–ה). Distinct from שְׁנוֹת (“years of”).', biblical: 'TT 4:3: the interpreter may not omit, add, or alter (“לְשַׁנּוֹת”) the rabbi’s words.', daily: ['שִׁנּוּי — change'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.pachat': {
      id: 'lex.he.pachat', language: 'hebrew', headword: { vocalized: 'לִפְחֹת' }, spellings: ['לפחות'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.p-ch-t',
      senses: [{ id: 'sense.pachat.omit', gloss: 'to omit / subtract / decrease (NOT “pit”)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'לִפְחֹת', grammar: 'Pa’al inf. (to subtract/omit)' }],
      rich: { core: 'To leave out, diminish, or subtract (from פ–ח–ת).', biblical: 'TT 4:3: “אֵינוֹ רַשַּׁאי לִפְחֹת וְלֹא לְהוֹסִיף”.', daily: ['פָּחוֹת — less'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.rashai': {
      id: 'lex.he.rashai', language: 'hebrew', headword: { vocalized: 'רַשַּׁאי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.rashai.permitted', gloss: 'permitted / allowed / entitled (to do something)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'רַשַּׁאי', grammar: 'm. sg.' }],
      rich: { core: 'Halachically permitted or authorized to act.', biblical: 'TT 4:3.', daily: ['אֵינוֹ רַשַּׁאי — he is not permitted'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kora': {
      id: 'lex.he.kara.tear', language: 'hebrew', headword: { vocalized: 'לִקְרֹעַ' }, spellings: ['לקרוע'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-r-a.2',
      senses: [{ id: 'sense.kara.tear', gloss: 'to tear / rend (one’s garment in mourning)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'לִקְרֹעַ', grammar: 'Pa’al inf.' }, { vocalized: 'קוֹרֵעַ', grammar: 'present m. sg. (tears/rends)' }],
      rich: { core: 'To tear or rend clothing as a ritual of mourning (from ק–ר–ע).', biblical: 'TT 5:9.', daily: ['קְרִיעָה — ritual garment-rending'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chaviv': {
      id: 'lex.he.chaviv', language: 'hebrew', headword: { vocalized: 'חָבִיב' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.chaviv.dear', gloss: 'dear / beloved / cherished', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'חָבִיב', grammar: 'm. sg.' }],
      rich: { core: 'Dear, beloved, or treasured.', biblical: 'Avot 4:12 (TT 5:12): “יְהִי כְּבוֹד תַּלְמִידְךָ חָבִיב עָלֶיךָ כְּשֶׁלָּךְ”.', daily: ['חָבִיב — dear / pleasant'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hagun': {
      id: 'lex.he.hagun', language: 'hebrew', headword: { vocalized: 'הָגוּן' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.hagun.worthy', gloss: 'proper / worthy / upright / decent', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'הָגוּן', grammar: 'm. sg.' }],
      rich: { core: 'Morally upright, decent, and worthy.', biblical: 'TT 4:1: teach only a worthy student (“תַּלְמִיד הָגוּן”).', daily: ['הָגוּן — fair / decent'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.rasha': {
      id: 'lex.he.rasha', language: 'hebrew', headword: { vocalized: 'רָשָׁע' }, partOfSpeech: 'adj', rootId: 'root.r-sh-a',
      senses: [{ id: 'sense.rasha.wicked', gloss: 'wicked / evildoer', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'רָשָׁע', grammar: 'm. sg.' }],
      rich: { core: 'A wicked or morally corrupt person (from ר–שׁ–ע).', biblical: 'TT 5:4.', daily: ['רָשָׁע — wicked'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shoteh': {
      id: 'lex.he.shoteh', language: 'hebrew', headword: { vocalized: 'שׁוֹטֶה' }, partOfSpeech: 'noun', rootId: null,
      senses: [{ id: 'sense.shoteh.fool', gloss: 'fool / reckless / mentally incompetent', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'שׁוֹטֶה', grammar: 'm. sg.' }],
      rich: { core: 'A reckless fool (TT 5:4: “רָשָׁע שׁוֹטֶה וְגַס רוּחַ”).', biblical: 'Sotah 22a & TT 5:4.', daily: ['שׁוֹטֶה — fool'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.gas': {
      id: 'lex.he.gas', language: 'hebrew', headword: { vocalized: 'גַּס' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.gas.arrogant', gloss: 'coarse / arrogant (גַּס רוּחַ = haughty)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'גַּס', grammar: 'm. sg.' }, { vocalized: 'גַּסֵּי', grammar: 'construct pl.' }],
      rich: { core: 'Coarse, crude, or haughty (in גַּסֵּי רוּחַ = arrogant people).', biblical: 'TT 3:9 & TT 5:4.', daily: ['גַּסּוּת רוּחַ — arrogance'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.bayshan': {
      id: 'lex.he.bayshan', language: 'hebrew', headword: { vocalized: 'בַּיְשָׁן' }, partOfSpeech: 'adj', rootId: 'root.b-w-sh',
      senses: [{ id: 'sense.bayshan.shy', gloss: 'shy / bashful person', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'בַּיְשָׁן', grammar: 'm. sg.' }],
      rich: { core: 'A bashful or overly shy person (from ב–ו–שׁ).', biblical: 'Avot 2:5 (TT 4:4): “לֹא הַבַּיְשָׁן לָמֵד וְלֹא הַקַּפְּדָן מְלַמֵּד”.', daily: ['בַּיְשָׁן — shy'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kapdan': {
      id: 'lex.he.kapdan', language: 'hebrew', headword: { vocalized: 'קַפְּדָן' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.kapdan.impatient', gloss: 'short-tempered / strict / irritable person', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'קַפְּדָן', grammar: 'm. sg.' }],
      rich: { core: 'A harsh, impatient, or easily angered teacher.', biblical: 'Avot 2:5 (TT 4:4): “וְלֹא הַקַּפְּדָן מְלַמֵּד”.', daily: ['קַפְּדָן — strict / irritable'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mubhak': {
      id: 'lex.he.mubhak', language: 'hebrew', headword: { vocalized: 'מֻבְהָק' }, spellings: ['מובהק'], partOfSpeech: 'adj', rootId: 'root.b-h-k',
      senses: [{ id: 'sense.mubhak.primary', gloss: 'primary / preeminent / outstanding (רַב מֻבְהָק)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'מֻבְהָק', grammar: 'm. sg.' }],
      rich: { core: 'Primary, shining, or chief (from ב–ה–ק; רַב מֻבְהָק = one’s primary Torah teacher from whom most wisdom was gained).', biblical: 'TT 5:9–10.', daily: ['רַב מֻבְהָק — primary teacher'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tzanua': {
      id: 'lex.he.tzanua', language: 'hebrew', headword: { vocalized: 'צָנוּעַ' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.tzanua.modest', gloss: 'modest / humble / discreet', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'צָנוּעַ', grammar: 'm. sg.' }, { vocalized: 'צְנוּעִים', grammar: 'm. pl.' }],
      rich: { core: 'Modest, unassuming, and discreet.', biblical: 'TT 3:12.', daily: ['צָנוּעַ — modest'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yakar': {
      id: 'lex.he.yakar', language: 'hebrew', headword: { vocalized: 'יָקָר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.yakar.precious', gloss: 'precious / dear / valuable', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יָקָר', grammar: 'm. sg.' }, { vocalized: 'יְקָרָה', grammar: 'f. sg. (precious — NOT “will happen”!)' }],
      rich: { core: 'Precious, dear, or costly.', biblical: 'Proverbs 3:15 (TT 3:2): “יְקָרָה הִיא מִפְּנִינִים”.', daily: ['יָקָר — dear / expensive'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kal': {
      id: 'lex.he.kal', language: 'hebrew', headword: { vocalized: 'קַל' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.kal.light', gloss: 'light / easy / lenient (in קַל וָחֹמֶר)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'קַל', grammar: 'm. sg.' }],
      rich: { core: 'Light, easy, or lenient (paired with חָמוּר / חֹמֶר).', biblical: 'TT 4:6 (“קַל וָחֹמֶר”).', daily: ['קַל — easy'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chamur': {
      id: 'lex.he.chamur', language: 'hebrew', headword: { vocalized: 'חָמוּר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.chamur.severe', gloss: 'severe / strict / grave / stringent', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'חָמוּר', grammar: 'm. sg.' }, { vocalized: 'חֲמוּרָה', grammar: 'f. sg.' }],
      rich: { core: 'Grave, strict, or stringent (opposite of קַל).', biblical: 'TT 4:9: the sanctity of a study hall is greater (“חֲמוּרָה”) than a synagogue’s.', daily: ['חָמוּר — serious / strict'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shaveh': {
      id: 'lex.he.shaveh', language: 'hebrew', headword: { vocalized: 'שָׁוֶה' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.shaveh.equal', gloss: 'equal / equivalent (in גְּזֵרָה שָׁוָה)', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'שָׁוֶה', grammar: 'm. sg.' }, { vocalized: 'שָׁוָה', grammar: 'f. sg.' }],
      rich: { core: 'Equal or identical in wording or value.', biblical: 'TT 4:6 (“גְּזֵרָה שָׁוָה”).', daily: ['שָׁוֶה — equal / worth'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yashar': {
      id: 'lex.he.yashar', language: 'hebrew', headword: { vocalized: 'יָשָׁר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.yashar.upright', gloss: 'straight / upright / honest / direct', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יָשָׁר', grammar: 'm. sg.' }, { vocalized: 'יְשָׁרָה', grammar: 'f. sg.' }],
      rich: { core: 'Straight, honest, and morally upright.', biblical: 'TT 4:1 (“בְּדֶרֶךְ יְשָׁרָה”).', daily: ['מְסִלַּת יְשָׁרִים — Path of the Just'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.katzar': {
      id: 'lex.he.katzar', language: 'hebrew', headword: { vocalized: 'קָצָר' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.katzar.short', gloss: 'short / brief / concise', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'קָצָר', grammar: 'm. sg.' }, { vocalized: 'קְצָרָה', grammar: 'f. sg.' }],
      rich: { core: 'Brief or concise (TT 4:3: teaching in a concise manner, “דֶּרֶךְ קְצָרָה”).', biblical: 'TT 4:3.', daily: ['קָצָר — short'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tzame': {
      id: 'lex.he.tzame', language: 'hebrew', headword: { vocalized: 'צָמֵא' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.tzame.thirsty', gloss: 'thirsty (spiritually eager for Torah)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'צָמֵא', grammar: 'm. sg.' }],
      rich: { core: 'Thirsty (Isaiah 55:1: “הוֹי כָּל צָמֵא לְכוּ לַמַּיִם”).', biblical: 'Cited in TT 3:9.', daily: ['צָמֵא — thirsty'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yagea': {
      id: 'lex.he.yagea', language: 'hebrew', headword: { vocalized: 'יָגֵעַ' }, partOfSpeech: 'adj', rootId: 'root.y-g-a',
      senses: [
        { id: 'sense.yagea.toils', gloss: 'toils / labors / works hard (יְגִיעַ כַּפֶּיךָ)', domain: ['biblical', 'rabbinic'] },
        { id: 'sense.yagea.weary', gloss: 'weary / tired', domain: ['biblical'] }
      ],
      forms: [{ vocalized: 'יָגֵעַ', grammar: 'm. sg.' }, { vocalized: 'יְגִיעַ', grammar: 'construct (labor/fruit of)' }],
      rich: { core: 'Toiling diligently or weary from effort (from י–ג–ע).', biblical: 'TT 3:10 (“יְגִיעַ כַּפֶּיךָ”).', daily: ['יְגִיעָה — toil / effort'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.halakh': {
      id: 'lex.he.halakh', language: 'hebrew', headword: { vocalized: 'לָלֶכֶת' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.h-l-k',
      senses: [{ id: 'sense.halakh.walk', gloss: 'to walk / go / follow a path', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָלֶכֶת', grammar: 'Pa’al inf.' },
        { vocalized: 'לְהַלֵּךְ', grammar: 'Pi’el inf. (to walk around)' },
        { vocalized: 'הוֹלֵךְ', grammar: 'present m. sg.' },
        { vocalized: 'לְכוּ', grammar: 'imperative m. pl. (go!)' }
      ],
      rich: { core: 'To walk or go (Pa’al / Pi’el of ה–ל–ך).', biblical: 'Isaiah 55:1 (TT 3:9), TT 4:1, TT 5:6.', daily: ['הֲלָכָה — Jewish law'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.zarak': {
      id: 'lex.he.zarak', language: 'hebrew', headword: { vocalized: 'לִזְרֹק' }, spellings: ['לזרוק'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.z-r-k',
      senses: [{ id: 'sense.zarak.throw', gloss: 'to throw / toss / cast (into students)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'זָרַק', grammar: 'past 3m. sg.' }, { vocalized: 'זְרֹק', grammar: 'imperative m. sg. (throw!)' }],
      rich: { core: 'To throw or cast (in Ketubot 103b / TT 4:5: “זְרֹק מָרָה בַּתַּלְמִידִים”, instill seriousness).', biblical: 'TT 4:1 & TT 4:5.', daily: ['לִזְרֹק — to throw'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shachak': {
      id: 'lex.he.sachak', language: 'hebrew', headword: { vocalized: 'לִשְׂחֹק' }, spellings: ['לשחוק'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.s-ch-k',
      senses: [{ id: 'sense.sachak.laugh', gloss: 'to laugh / joke / jest', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִשְׂחֹק', grammar: 'Pa’al inf.' }],
      rich: { core: 'To laugh or joke lightly (from שׂ–ח–ק).', biblical: 'TT 4:5.', daily: ['שְׂחוֹק — laughter'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sach': {
      id: 'lex.he.sach', language: 'hebrew', headword: { vocalized: 'לְשׂוֹחֵחַ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.s-y-ch',
      senses: [{ id: 'sense.sach.converse', gloss: 'to converse / chat / talk', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מְשִׂיחִין', grammar: 'Hif’il part. pl. (converse / chat)' }],
      rich: { core: 'To converse or chat (from שׂ–י–ח).', biblical: 'TT 4:9: do not hold mundane conversations in the study hall.', daily: ['שִׂיחָה — conversation'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.meforash': {
      id: 'lex.he.peresh', language: 'hebrew', headword: { vocalized: 'לְפָרֵשׁ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.p-r-sh',
      senses: [
        { id: 'sense.peresh.explain', gloss: 'to explain / interpret / state explicitly', domain: ['general', 'rabbinic'] },
        { id: 'sense.peresh.separate', gloss: 'to separate / withdraw from sin (Hif’il: הִפְרִישׁ)', domain: ['halachah', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'פֵּרַשׁ', grammar: 'past 3m. sg. (explained / separated)' },
        { vocalized: 'מְפֹרָשׁ', grammar: 'Pu’al part. (explicitly stated)' },
        { vocalized: 'לְהַפְרִישׁ', grammar: 'Hif’il inf. (to separate/prevent from sin)' },
        { vocalized: 'לְהַפְרִישׁוֹ', grammar: 'Hif’il inf. + him' }
      ],
      rich: { core: 'To clarify/explain (Pi’el) or separate/dissuade (Hif’il), from פ–ר–שׁ.', biblical: 'TT 3:13 & TT 5:2–3.', daily: ['פֵּרוּשׁ — commentary'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.zanach': {
      id: 'lex.he.zanach', language: 'hebrew', headword: { vocalized: 'לִזְנֹחַ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.z-n-ch',
      senses: [{ id: 'sense.zanach.abandon', gloss: 'to abandon / forsake / neglect', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'זְנָחוֹ', grammar: 'past 3m. sg. + him/it (abandoned it)' }],
      rich: { core: 'To forsake or abandon (from ז–נ–ח).', biblical: 'TT 3:13: one who learns Torah and then abandons it.', daily: ['זְנִיחָה — abandonment'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.badak': {
      id: 'lex.he.badak', language: 'hebrew', headword: { vocalized: 'לִבְדֹּק' }, spellings: ['לבדוק'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.b-d-k',
      senses: [{ id: 'sense.badak.examine', gloss: 'to examine / test / inspect', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'בוֹדְקִין', grammar: 'present m. pl. (examine / test)' }],
      rich: { core: 'To inspect or test carefully (from ב–ד–ק).', biblical: 'TT 4:1: assessing a student’s character.', daily: ['בְּדִיקָה — check / inspection'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.avar': {
      id: 'lex.he.avar', language: 'hebrew', headword: { vocalized: 'לַעֲבֹר' }, spellings: ['לעבור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.a-v-r',
      senses: [{ id: 'sense.avar.transgress', gloss: 'to transgress / violate / pass by', domain: ['halachah', 'general', 'biblical'] }],
      forms: [{ vocalized: 'עוֹבֵר', grammar: 'present m. sg. (transgresses / passes)' }],
      rich: { core: 'To pass over or transgress a law (from ע–ב–ר).', biblical: 'TT 5:2 & TT 5:9.', daily: ['עֲבֵרָה — transgression'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.zillezel': {
      id: 'lex.he.zillezel', language: 'hebrew', headword: { vocalized: 'לְזַלְזֵל' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.z-l-z-l',
      senses: [{ id: 'sense.zillezel.disrespect', gloss: 'to disrespect / belittle / treat lightly', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מְזַלְזֵל', grammar: 'present m. sg. (treats lightly / disrespects)' }],
      rich: { core: 'To demean or treat with contempt (from ז–ל–ז–ל).', biblical: 'TT 5:9.', daily: ['זִלְזוּל — disrespect'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.histalek': {
      id: 'lex.he.histalek', language: 'hebrew', headword: { vocalized: 'לְהִסְתַּלֵּק' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.s-l-k',
      senses: [{ id: 'sense.histalek.depart', gloss: 'to depart / withdraw / pass away', domain: ['rabbinic', 'mussar'] }],
      forms: [{ vocalized: 'תִּסְתַּלֵּק', grammar: 'Hitpa’el future 3f. sg. (will depart)' }],
      rich: { core: 'To withdraw or depart (Hitpa’el of ס–ל–ק).', biblical: 'TT 5:9: disrespecting one’s teacher causes the Shechinah to depart.', daily: ['סִלּוּק — removal / departure'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hadar': {
      id: 'lex.he.hadar', language: 'hebrew', headword: { vocalized: 'לַהֲדֹר' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.h-d-r',
      senses: [{ id: 'sense.hadar.honor', gloss: 'to honor / revere / defer to', domain: ['biblical', 'halachah'] }],
      forms: [{ vocalized: 'לְהַדְּרוֹ', grammar: 'Pi’el inf. + him (to honor him)' }],
      rich: { core: 'To show outward splendor and respect (from ה–ד–ר).', biblical: 'Lev. 19:32 & TT 5:11.', daily: ['הָדָר — splendor / honor'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hikbil': {
      id: 'lex.he.hikbil', language: 'hebrew', headword: { vocalized: 'לְהַקְבִּיל' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.k-b-l',
      senses: [{ id: 'sense.hikbil.greet', gloss: 'to greet / visit respectfully (לְהַקְבִּיל פְּנֵי רַבּוֹ)', domain: ['halachah', 'rabbinic'] }],
      forms: [{ vocalized: 'לְהַקְבִּיל', grammar: 'Hif’il inf.' }],
      rich: { core: 'To welcome or visit in person (Hif’il of ק–ב–ל).', biblical: 'TT 5:7: obligation to visit one’s teacher on a festival.', daily: ['הַקְבָּלַת פְּנֵי רַבּוֹ — greeting one’s teacher'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitkabel': {
      id: 'lex.he.hidlik', language: 'hebrew', headword: { vocalized: 'לְהַדְלִיק' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.d-l-k',
      senses: [{ id: 'sense.hidlik.kindle', gloss: 'to ignite / kindle / light', domain: ['general', 'halachah'] }],
      forms: [{ vocalized: 'מַדְלִיק', grammar: 'present m. sg. (lights / kindles)' }],
      rich: { core: 'To kindle or light (Hif’il of ד–ל–ק).', biblical: 'TT 5:13 (Ta’anit 7a): “עֵץ קָטָן מַדְלִיק אֶת הַגָּדוֹל” (a small twig ignites a large log).', daily: ['לְהַדְלִיק נֵרוֹת — to light candles'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chibel': {
      id: 'lex.he.chibel', language: 'hebrew', headword: { vocalized: 'לְחַבֵּל' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.ch-v-l',
      senses: [{ id: 'sense.chibel.spoil', gloss: 'to damage / ruin / destroy', domain: ['biblical', 'general'] }],
      forms: [{ vocalized: 'מְחַבְּלִים', grammar: 'present m. pl. (ruin / destroy)' }],
      rich: { core: 'To ruin or harm (Pi’el of ח–ב–ל).', biblical: 'Song of Songs 2:15 (TT 5:4): “שׁוּעָלִים קְטַנִּים מְחַבְּלִים כְּרָמִים”.', daily: ['חַבָּלָה — damage / sabotage'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hirchiv': {
      id: 'lex.he.hirchiv', language: 'hebrew', headword: { vocalized: 'לְהַרְחִיב' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: 'root.r-ch-v',
      senses: [{ id: 'sense.hirchiv.expand', gloss: 'to expand / broaden / widen', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'מַרְחִיבִין', grammar: 'present m. pl. (broaden / expand)' }],
      rich: { core: 'To widen or broaden one’s mind/knowledge (Hif’il of ר–ח–ב).', biblical: 'TT 5:13: students broaden their teacher’s wisdom.', daily: ['הַרְחָבָה — expansion'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitchase': {
      id: 'lex.he.hitkaseh', language: 'hebrew', headword: { vocalized: 'לְהִתְכַּסּוֹת' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.k-s-h',
      senses: [{ id: 'sense.hitkaseh.hidden', gloss: 'to be hidden / out of sight / covered', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'יִתְכַּסֶּה', grammar: 'Hitpa’el future 3m. sg. (is hidden/covered)' }],
      rich: { core: 'To cover oneself or vanish from view (Hitpa’el of כ–ס–ה).', biblical: 'TT 5:7: standing until the teacher passes out of sight.', daily: ['כִּסּוּי — covering'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.mechuvan': {
      id: 'lex.he.mechuvan', language: 'hebrew', headword: { vocalized: 'מְכֻוָּן' }, spellings: ['מכוון'], partOfSpeech: 'adj', rootId: 'root.k-w-n',
      senses: [{ id: 'sense.mechuvan.aligned', gloss: 'upright / aligned / properly directed (NOT “bases”!)', domain: ['rabbinic', 'general'] }],
      forms: [
        { vocalized: 'מְכֻוָּן', grammar: 'm. sg.' },
        { vocalized: 'מְכֻוָּנוֹת', grammar: 'f. pl. (aligned / upright — NOT “bases” מְכוֹנוֹת!)' },
        { vocalized: 'מְכַוֵּן', grammar: 'Pi’el part. (aims / aligns)' }
      ],
      rich: { core: 'Aligned, upright, or well-directed (from כ–ו–ן). Note: מְכֻוָּנוֹת means “aligned/upright,” NOT “bases” (מְכוֹנוֹת).', biblical: 'TT 5:6 & TT 5:9 (“שֶׁדֵּעוֹתָיו מְכֻוָּנוֹת”, whose opinions/traits are upright).', daily: ['מְכֻוָּן — directed / aligned'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitrachek': {
      id: 'lex.he.hitrachek', language: 'hebrew', headword: { vocalized: 'לְהִתְרַחֵק' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.r-ch-k',
      senses: [{ id: 'sense.hitrachek.distance', gloss: 'to distance oneself / stay far from', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'יִתְרַחֵק', grammar: 'Hitpa’el future 3m. sg.' }, { vocalized: 'רָחוֹק', grammar: 'adj. (far / distant)' }],
      rich: { core: 'To keep one’s distance (from ר–ח–ק).', biblical: 'TT 5:6.', daily: ['רָחוֹק — far'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.shimesh': {
      id: 'lex.he.shimesh', language: 'hebrew', headword: { vocalized: 'לְשַׁמֵּשׁ' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.sh-m-sh',
      senses: [{ id: 'sense.shimesh.serve', gloss: 'to serve / attend (a Torah scholar: שִׁמּוּשׁ תַּלְמִידֵי חֲכָמִים)', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'לְשַׁמְּשׁוֹ', grammar: 'Pi’el inf. + him (to serve him)' }],
      rich: { core: 'To personally attend to a Sage and learn practical conduct by observing him (from שׁ–מ–שׁ).', biblical: 'TT 5:8.', daily: ['שִׁמּוּשׁ חֲכָמִים — serving Torah sages'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitavel': {
      id: 'lex.he.hitavel', language: 'hebrew', headword: { vocalized: 'לְהִתְאַבֵּל' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.a-v-l.2',
      senses: [{ id: 'sense.hitavel.mourn', gloss: 'to mourn / observe mourning', domain: ['halachah', 'general'] }],
      forms: [{ vocalized: 'מִתְאַבֵּל', grammar: 'Hitpa’el part. m. sg. (mourns)' }],
      rich: { core: 'To observe mourning rites (Hitpa’el of א–ב–ל II, distinct from conjunction אֲבָל “but”).', biblical: 'TT 5:9.', daily: ['אֵבֶל — mourning'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chalatz': {
      id: 'lex.he.chalatz', language: 'hebrew', headword: { vocalized: 'לַחֲלֹץ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.ch-l-tz',
      senses: [{ id: 'sense.chalatz.remove', gloss: 'to remove / take off (shoes or tefillin)', domain: ['halachah', 'biblical'] }],
      forms: [{ vocalized: 'יַחֲלֹץ', grammar: 'future 3m. sg.' }, { vocalized: 'חוֹלְצוֹ', grammar: 'present + him (removes his shoe)' }],
      rich: { core: 'To take off footwear or tefillin (from ח–ל–ץ).', biblical: 'TT 5:6 & TT 5:8.', daily: ['חֲלִיצָה — removing the shoe'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.poer': {
      id: 'lex.he.paer', language: 'hebrew', headword: { vocalized: 'לְפָאֵר' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.p-a-r',
      senses: [{ id: 'sense.paer.glorify', gloss: 'to glorify / beautify / bring honor to', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'מְפֹאָרָה', grammar: 'Pu’al f. sg. (glorified / magnificent)' }],
      rich: { core: 'To beautify or glorify (from פ–א–ר).', biblical: 'TT 5:13.', daily: ['מְפֹאָר — splendid / glorious'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.sheni': {
      id: 'lex.he.sheni', language: 'hebrew', headword: { vocalized: 'שֵׁנִי' }, partOfSpeech: 'adj', rootId: null,
      senses: [{ id: 'sense.sheni.second', gloss: 'second (ordinal — NOT שְׁנֵי “two of” or שָׁנִי “crimson”)', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'שֵׁנִי', grammar: 'm. sg. (tzere: second)' }, { vocalized: 'שְׁנִיָּה', grammar: 'f. sg. (second)' }],
      rich: { core: 'Ordinal number “second” (tzere). Distinct from construct שְׁנֵי (“two of”) and שָׁנִי (“crimson”).', biblical: 'TT 4:2: “בַּיִת שֵׁנִי” (Second Temple).', daily: ['פַּעַם שְׁנִיָּה — second time'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.tzier': {
      id: 'lex.he.tzier', language: 'hebrew', headword: { vocalized: 'לְצַעֵר' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.tz-a-r',
      senses: [{ id: 'sense.tzier.distress', gloss: 'to cause pain / afflict / distress', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'מְצַעֵר', grammar: 'Pi’el part. m. sg. (distresses / afflicts)' }],
      rich: { core: 'To afflict or cause discomfort (Pi’el of צ–ע–ר).', biblical: 'TT 3:12.', daily: ['צַעַר — pain / distress'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.zirez': {
      id: 'lex.he.zirez', language: 'hebrew', headword: { vocalized: 'לְזָרֵז' }, partOfSpeech: 'verb', binyan: 'piel', rootId: 'root.z-r-z',
      senses: [{ id: 'sense.zirez.encourage', gloss: 'to encourage / urge / stimulate', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'לְזָרְזָם', grammar: 'Pi’el inf. + them (to encourage/stimulate them)' }],
      rich: { core: 'To urge on or energize (Pi’el of ז–ר–ז).', biblical: 'TT 4:6.', daily: ['זָרִיז — eager / diligent'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitnamnem': {
      id: 'lex.he.hitnamnem', language: 'hebrew', headword: { vocalized: 'לְהִתְנַמְנֵם' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.n-w-m',
      senses: [{ id: 'sense.hitnamnem.doze', gloss: 'to doze / nod off / grow drowsy', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מִתְנַמְנֵם', grammar: 'Hitpalpel part. m. sg. (dozes off)' }],
      rich: { core: 'To nod off or drowse while studying (from נ–ו–ם).', biblical: 'TT 4:9.', daily: ['נִמְנוּם — nap / dozing'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hitraem': {
      id: 'lex.he.hitraem', language: 'hebrew', headword: { vocalized: 'לְהִתְרַעֵם' }, partOfSpeech: 'verb', binyan: 'hitpael', rootId: 'root.r-a-m',
      senses: [{ id: 'sense.hitraem.complain', gloss: 'to complain / grumble / express resentment', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'מִתְרַעֵם', grammar: 'Hitpa’el part. m. sg. (complains / grumbles)' }],
      rich: { core: 'To grumble or harbor resentment (from ר–ע–ם).', biblical: 'TT 5:1: one who complains against his teacher is like one who complains against the Shechinah.', daily: ['תַּרְעֹמֶת — grievance / complaint'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.kafatz': {
      id: 'lex.he.kafatz', language: 'hebrew', headword: { vocalized: 'לִקְפֹּץ' }, spellings: ['לקפוץ'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.k-p-tz',
      senses: [{ id: 'sense.kafatz.jump', gloss: 'to jump / rush forward eagerly (into ruling)', domain: ['general', 'rabbinic'] }],
      forms: [{ vocalized: 'קוֹפְצִין', grammar: 'present m. pl. (rush / jump ahead)' }],
      rich: { core: 'To leap or rush forward prematurely (from ק–פ–ץ).', biblical: 'TT 5:4.', daily: ['לִקְפֹּץ בָּרֹאשׁ — to jump in prematurely'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.hecheriv': {
      id: 'lex.he.hecheriv', language: 'hebrew', headword: { vocalized: 'לְהַחֲרִיב' }, partOfSpeech: 'verb', binyan: 'hifil', rootId: null,
      senses: [{ id: 'sense.hecheriv.destroy', gloss: 'to destroy / lay waste to', domain: ['biblical', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'מַחֲרִיבִים', grammar: 'Hif’il part. pl. (destroyers)' }],
      rich: { core: 'To ruin or lay waste to (related to חֻרְבָּן “destruction”).', biblical: 'TT 5:4: unqualified young scholars “הַמַּחֲרִיבִים אֶת הָעוֹלָם”.', daily: ['חֻרְבָּן — destruction'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.parak': {
      id: 'lex.he.parak', language: 'hebrew', headword: { vocalized: 'לִפְרֹק' }, spellings: ['לפרוק'], partOfSpeech: 'verb', binyan: 'paal', rootId: null,
      senses: [{ id: 'sense.parak.castoff', gloss: 'to cast off / throw off (the yoke of awe/Torah)', domain: ['rabbinic', 'general'] }],
      forms: [{ vocalized: 'פּוֹרֵק', grammar: 'present m. sg. (throws off / casts off)' }],
      rich: { core: 'To unload or throw off a yoke (פּוֹרֵק עֹל מוֹרָא שָׁמַיִם).', biblical: 'TT 5:9.', daily: ['פְּרִיקַת עֹל — throwing off discipline'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.chash': {
      id: 'lex.he.chash', language: 'hebrew', headword: { vocalized: 'לָחוּשׁ' }, partOfSpeech: 'verb', binyan: 'paal', rootId: null,
      senses: [{ id: 'sense.chash.feel', gloss: 'to feel / be concerned / pay heed to', domain: ['halachah', 'rabbinic', 'general'] }],
      forms: [{ vocalized: 'חָשׁ', grammar: 'present/past m. sg. (is concerned / feels)' }],
      rich: { core: 'To feel or be halachically concerned (לֹא חָשׁ = disregards / does not worry about).', biblical: 'TT 5:8.', daily: ['חָשׁ — feels'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    },
    'lex.he.yada.hirga': {
      id: 'lex.he.zakhav', language: 'hebrew', headword: { vocalized: 'לִזְכֹּר' }, spellings: ['לזכור'], partOfSpeech: 'verb', binyan: 'paal', rootId: 'root.z-k-r',
      senses: [{ id: 'sense.zakhar.remember', gloss: 'to remember / recall', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'לִזְכֹּר', grammar: 'Pa’al inf.' }, { vocalized: 'זוֹכְרִים', grammar: 'present m. pl. (remember)' }],
      rich: { core: 'To remember or keep in mind (from ז–כ–ר).', biblical: 'TT 4:5.', daily: ['זִכָּרוֹן — memory'] },
      provenance: { source: 'curated-batch-3b', status: 'reviewed' }
    }
  };

  const PHRASES_3B = {
    'phrase.shema-tomar': {
      id: 'phrase.shema-tomar',
      headword: 'שֶׁמָּא תֹּאמַר',
      gloss: 'lest you say / you might think',
      literal: 'perhaps you will say',
      allowedLeadingClitics: [],
      status: 'reviewed'
    },
    'phrase.am-haaretz': {
      id: 'phrase.am-haaretz',
      headword: 'עַם הָאָרֶץ',
      variants: ['עַמֵּי הָאָרֶץ'],
      gloss: 'unlearned / ignorant person(s)',
      literal: 'people of the land',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.kohen-gadol': {
      id: 'phrase.kohen-gadol',
      headword: 'כֹּהֵן גָּדוֹל',
      gloss: 'High Priest (Kohen Gadol)',
      literal: 'great priest',
      allowedLeadingClitics: ['ו', 'ל', 'מ', 'ה'],
      status: 'reviewed'
    },
    'phrase.keter-torah': {
      id: 'phrase.keter-torah',
      headword: 'כֶּתֶר תּוֹרָה',
      gloss: 'the crown of Torah',
      literal: 'crown of Torah',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ', 'ש'],
      status: 'reviewed'
    },
    'phrase.rav-mubhak': {
      id: 'phrase.rav-mubhak',
      headword: 'רַב מֻבְהָק',
      variants: ['רַבּוֹ הַמֻּבְהָק'],
      gloss: 'one’s primary Torah teacher',
      literal: 'preeminent/shining master',
      allowedLeadingClitics: ['ו', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.kalut-rosh': {
      id: 'phrase.kalut-rosh',
      headword: 'קַלּוּת רֹאשׁ',
      gloss: 'frivolity / lack of seriousness',
      literal: 'lightness of head',
      allowedLeadingClitics: ['ו', 'ב', 'מ'],
      status: 'reviewed'
    },
    'phrase.gezerah-shavah': {
      id: 'phrase.gezerah-shavah',
      headword: 'גְּזֵרָה שָׁוָה',
      gloss: 'verbal analogy (Talmudic hermeneutic rule)',
      literal: 'equal decree',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.batei-knesiyot': {
      id: 'phrase.batei-knesiyot',
      headword: 'בָּתֵּי כְּנֵסִיּוֹת',
      gloss: 'synagogues',
      literal: 'houses of assembly',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.al-yedei': {
      id: 'phrase.al-yedei',
      headword: 'עַל יְדֵי',
      gloss: 'by means of / through',
      literal: 'upon the hands of',
      allowedLeadingClitics: ['ו', 'ש'],
      status: 'reviewed'
    },
    'phrase.chaye-olam': {
      id: 'phrase.chayei-olam-haba',
      headword: 'חַיֵּי הָעוֹלָם הַבָּא',
      gloss: 'life of the World to Come',
      literal: 'life of the coming world',
      allowedLeadingClitics: ['ו', 'ל', 'ב'],
      status: 'reviewed'
    },
    'phrase.abba-mari': {
      id: 'phrase.abba-mari',
      headword: 'אַבָּא מָרִי',
      gloss: 'my revered father (Aramaic title)',
      literal: 'father, my master',
      allowedLeadingClitics: [],
      status: 'reviewed'
    },
    'phrase.gas-ruach': {
      id: 'phrase.gas-ruach',
      headword: 'גַּס רוּחַ',
      variants: ['גַּסֵּי רוּחַ'],
      gloss: 'arrogant / haughty person(s)',
      literal: 'coarse of spirit',
      allowedLeadingClitics: ['ו', 'ב'],
      status: 'reviewed'
    },
    'phrase.shfal-ruach': {
      id: 'phrase.shfal-ruach',
      headword: 'שְׁפַל רוּחַ',
      gloss: 'humble / lowly in spirit',
      literal: 'low of spirit',
      allowedLeadingClitics: ['ו', 'ב'],
      status: 'reviewed'
    },
    'phrase.melo-einav': {
      id: 'phrase.melo-einav',
      headword: 'מְלֹא עֵינָיו',
      gloss: 'as far as the eye can see',
      literal: 'fullness of his eyes',
      allowedLeadingClitics: [],
      status: 'reviewed'
    }
  };

  const CONTEXT_RULES_3B = [
    {
      id: 'ctx.tt3.1.yechokeku',
      scope: { bookId: 'talmud-torah', chapter: 3, halachahIdx: 0 },
      targetToken: 'יְחֹקְקוּ',
      occurrence: 'all',
      lexemeId: 'lex.he.chok',
      preferredSenseId: 'sense.chok.statute',
      note: 'Quoting Proverbs 8:15: rulers “decree / enact justice” (from ח–ק–ק), not merely “will be engraved.”',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt3.12.memit',
      scope: { bookId: 'talmud-torah', chapter: 3, halachahIdx: 11 },
      targetToken: 'שֶׁמֵּמִית',
      occurrence: 'all',
      lexemeId: 'lex.he.hemit',
      preferredSenseId: 'sense.hemit.kill',
      note: '“Who kills/sacrifices himself” (totally devotes himself) for Torah — NOT שְׂמָמִית (“spider/lizard”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt4.3.mari',
      scope: { bookId: 'talmud-torah', chapter: 4, halachahIdx: 2 },
      targetToken: 'מָרִי',
      occurrence: 'all',
      lexemeId: 'lex.arc.mari',
      preferredSenseId: 'sense.arc.mari.mymaster',
      note: 'Aramaic title “my master / lord” in אַבָּא מָרִי — NOT Hebrew מֶרִי (“rebellion”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt4.2.beino',
      scope: { bookId: 'talmud-torah', chapter: 4, halachahIdx: 1 },
      targetToken: 'בֵּינוֹ',
      occurrence: 'all',
      lexemeId: 'lex.he.beino',
      preferredSenseId: 'sense.beino.betweenhim',
      note: '“Between him (and the people)” — NOT imperative בִּינוּ (“understand!”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt4.3.leshanot',
      scope: { bookId: 'talmud-torah', chapter: 4, halachahIdx: 2 },
      targetToken: 'לְשַׁנּוֹת',
      occurrence: 'all',
      lexemeId: 'lex.he.shanah.change',
      preferredSenseId: 'sense.shanah.change',
      note: '“To alter / change” the teacher’s words — NOT “years of” (שְׁנוֹת).',
      status: 'reviewed'
    }
  ];

  // Merge Batch 3B into adultCore
  if (window.ReaderEngine && window.ReaderEngine.adultCore && typeof window.ReaderEngine.adultCore.mergeBatch === 'function') {
    window.ReaderEngine.adultCore.mergeBatch({
      roots: ROOTS_3B,
      lexemes: Object.assign({}, LEXEMES_3B, LEXEMES_3B_MORE),
      extraForms: EXTRA_FORMS_3B,
      phrases: PHRASES_3B,
      contextRules: CONTEXT_RULES_3B
    });
  }
})();

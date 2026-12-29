(function () {
  // =========================================================================
  // Shaar HaLashon — Reviewed Adult Core Lexicon (Phase 1)
  // Covers: Talmud Torah Ch. 1–2, Birkat HaMazon (4 blessings),
  // Mesillat Yesharim Ch. 1, and all 16 Golden Regression Test cases.
  // =========================================================================

  // 1. ROOTS (member lexeme lists are auto-generated from lexeme.rootId at load time!)
  // Homonymous roots have distinct permanent IDs (e.g. root.b-r-a.1 vs root.b-r-a.2).
  const ADULT_ROOTS = {
    'root.l-m-d': { id: 'root.l-m-d', radicals: ['ל', 'מ', 'ד'], display: 'ל–מ–ד', explanation: 'Learning, studying, training, and teaching.', status: 'reviewed' },
    'root.b-n-h': { id: 'root.b-n-h', radicals: ['ב', 'נ', 'ה'], display: 'ב–נ–ה', explanation: 'Building, constructing, rebuilding, and structuring.', status: 'reviewed' },
    'root.b-r-a.1': { id: 'root.b-r-a.1', radicals: ['ב', 'ר', 'א'], display: 'ב–ר–א (I)', explanation: 'Creating out of nothing (Divine creation) and forming creatures.', status: 'reviewed' },
    'root.b-r-a.2': { id: 'root.b-r-a.2', radicals: ['ב', 'ר', 'א'], display: 'ב–ר–א (II)', explanation: 'Health, physical vigor, solidity, and sturdiness.', status: 'reviewed' },
    'root.y-sh-v': { id: 'root.y-sh-v', radicals: ['י', 'ש', 'ב'], display: 'י–שׁ–ב', explanation: 'Sitting, dwelling, settling, and appointing (in Hif’il).', status: 'reviewed' },
    'root.ch-y-v': { id: 'root.ch-y-v', radicals: ['ח', 'י', 'ב'], display: 'ח–י–ב', explanation: 'Obligation, legal liability, and duty.', status: 'reviewed' },
    'root.p-t-r': { id: 'root.p-t-r', radicals: ['פ', 'ט', 'ר'], display: 'פ–ט–ר', explanation: 'Exemption, release, and dismissal.', status: 'reviewed' },
    'root.k-v-a': { id: 'root.k-v-a', radicals: ['ק', 'ב', 'ע'], display: 'ק–ב–ע', explanation: 'Fixing, establishing permanently, and setting regular times.', status: 'reviewed' },
    'root.a-s-k': { id: 'root.a-s-k', radicals: ['ע', 'ס', 'ק'], display: 'ע–ס–ק', explanation: 'Engaging in, occupying oneself with, and business.', status: 'reviewed' },
    'root.s-k-r': { id: 'root.s-k-r', radicals: ['שׂ', 'כ', 'ר'], display: 'שׂ–כ–ר', explanation: 'Wage, reward, payment, and hiring.', status: 'reviewed' },
    'root.sh-k-ch': { id: 'root.sh-k-ch', radicals: ['ש', 'כ', 'ח'], display: 'שׁ–כ–ח', explanation: 'Forgetting and losing from memory.', status: 'reviewed' },
    'root.y-d-a': { id: 'root.y-d-a', radicals: ['י', 'ד', 'ע'], display: 'י–ד–ע', explanation: 'Knowing, understanding, recognizing, and awareness.', status: 'reviewed' },
    'root.b-y-n': { id: 'root.b-y-n', radicals: ['ב', 'י', 'ן'], display: 'ב–י–ן', explanation: 'Discerning, understanding, and contemplating deeply.', status: 'reviewed' },
    'root.k-d-m': { id: 'root.k-d-m', radicals: ['ק', 'ד', 'ם'], display: 'ק–ד–ם', explanation: 'Preceding, coming first, priority, and east/antiquity.', status: 'reviewed' },
    'root.tz-v-h': { id: 'root.tz-v-h', radicals: ['צ', 'ו', 'ה'], display: 'צ–ו–ה', explanation: 'Commanding, instructing, and mitzvot.', status: 'reviewed' },
    'root.sh-l-sh': { id: 'root.sh-l-sh', radicals: ['ש', 'ל', 'ש'], display: 'שׁ–ל–שׁ', explanation: 'Three, dividing into thirds, and tripling.', status: 'reviewed' },
    'root.b-t-l': { id: 'root.b-t-l', radicals: ['ב', 'ט', 'ל'], display: 'ב–ט–ל', explanation: 'Ceasing, interrupting, neglecting, and nullifying.', status: 'reviewed' },
    'root.ch-r-m.1': { id: 'root.ch-r-m.1', radicals: ['ח', 'ר', 'ם'], display: 'ח–ר–ם (I)', explanation: 'Excommunicating, placing under communal ban, or dedicating.', status: 'reviewed' },
    'root.s-y-a': { id: 'root.s-y-a', radicals: ['ס', 'י', 'ע'], display: 'ס–י–ע', explanation: 'Assisting, helping, and supporting.', status: 'reviewed' },
    'root.m-ch-h': { id: 'root.m-ch-h', radicals: ['מ', 'ח', 'ה'], display: 'מ–ח–ה', explanation: 'Protesting, objecting, or wiping out.', status: 'reviewed' },
    'root.z-w-n': { id: 'root.z-w-n', radicals: ['ז', 'ו', 'ן'], display: 'ז–ו–ן', explanation: 'Nourishing, feeding, and providing sustenance.', status: 'reviewed' },
    'root.b-r-k': { id: 'root.b-r-k', radicals: ['ב', 'ר', 'ך'], display: 'ב–ר–ך', explanation: 'Blessing, praising, and bestowing abundance.', status: 'reviewed' },
    'root.y-d-h': { id: 'root.y-d-h', radicals: ['י', 'ד', 'ה'], display: 'י–ד–ה', explanation: 'Giving thanks, acknowledging, and confessing.', status: 'reviewed' },
    'root.r-ch-m': { id: 'root.r-ch-m', radicals: ['ר', 'ח', 'ם'], display: 'ר–ח–ם', explanation: 'Mercy, compassion, and tender care.', status: 'reviewed' },
    'root.p-r-n-s': { id: 'root.p-r-n-s', radicals: ['פ', 'ר', 'נ', 'ס'], display: 'פ–ר–נ–ס', explanation: 'Sustaining, supporting, and earning a livelihood.', status: 'reviewed' },
    'root.y-t-v': { id: 'root.y-t-v', radicals: ['י', 'ט', 'ב'], display: 'י–ט–ב', explanation: 'Goodness, doing good, and bestowing benefit.', status: 'reviewed' },
    'root.g-m-l': { id: 'root.g-m-l', radicals: ['ג', 'מ', 'ל'], display: 'ג–מ–ל', explanation: 'Bestowing kindness, repaying, and weaning/maturing.', status: 'reviewed' },
    'root.a-n-g': { id: 'root.a-n-g', radicals: ['ע', 'נ', 'ג'], display: 'ע–נ–ג', explanation: 'Delight, spiritual pleasure, and enjoyment.', status: 'reviewed' },
    'root.d-v-k': { id: 'root.d-v-k', radicals: ['ד', 'ב', 'ק'], display: 'ד–ב–ק', explanation: 'Cleaving, clinging, and spiritual attachment (devekut).', status: 'reviewed' },
    'root.sh-l-m': { id: 'root.sh-l-m', radicals: ['ש', 'ל', 'ם'], display: 'שׁ–ל–ם', explanation: 'Wholeness, perfection, peace, and paying in full.', status: 'reviewed' },
    'root.k-w-m': { id: 'root.k-w-m', radicals: ['ק', 'ו', 'ם'], display: 'ק–ו–ם', explanation: 'Rising, standing, enduring, and place (מָקוֹם).', status: 'reviewed' },
    'root.d-b-r': { id: 'root.d-b-r', radicals: ['ד', 'ב', 'ר'], display: 'ד–ב–ר', explanation: 'Speaking, words, and matters.', status: 'reviewed' },
    'root.n-ch-l': { id: 'root.n-ch-l', radicals: ['נ', 'ח', 'ל'], display: 'נ–ח–ל', explanation: 'Inheriting and bequeathing a heritage.', status: 'reviewed' },
    'root.p-d-h': { id: 'root.p-d-h', radicals: ['פ', 'ד', 'ה'], display: 'פ–ד–ה', explanation: 'Redeeming, ransoming, and rescuing.', status: 'reviewed' },
    'root.ch-k-m': { id: 'root.ch-k-m', radicals: ['ח', 'כ', 'ם'], display: 'ח–כ–ם', explanation: 'Wisdom, Torah scholarship, and discernment.', status: 'reviewed' }
  };

  // 2. REVIEWED LEXEMES (Permanent IDs; unvocalized keys generated at load time!)
  const ADULT_LEXEMES = {
    // --- Homographs: שָׂכָר vs שֵׁכָר (Golden Tests #1 & #2) ---
    'lex.he.sakhar.reward': {
      id: 'lex.he.sakhar.reward',
      language: 'hebrew',
      headword: { vocalized: 'שָׂכָר' },
      partOfSpeech: 'noun',
      rootId: 'root.s-k-r',
      senses: [
        { id: 'sense.sakhar.reward', gloss: 'reward / spiritual merit', domain: ['general', 'halachah'], explanation: 'Divine or moral recompense for fulfilling mitzvot.' },
        { id: 'sense.sakhar.wage', gloss: 'wage / payment / fee', domain: ['general', 'halachah'], explanation: 'Monetary payment for labor or teaching (e.g., בְּשָׂכָר).' }
      ],
      forms: [
        { vocalized: 'שָׂכָר', grammar: 'm. sg.' },
        { vocalized: 'שְׂכַר', grammar: 'construct (reward/wage of)' },
        { vocalized: 'בְּשָׂכָר', grammar: 'for pay / for a fee' },
        { vocalized: 'שְׂכָרוֹ', grammar: 'his reward / wage' },
        { vocalized: 'שְׂכָרָם', grammar: 'their reward / wage' },
        { vocalized: 'כִּשְׂכַר', grammar: 'like the reward of' }
      ],
      rich: {
        core: 'Wage, fee, payment, or spiritual reward. Note the sin (שׂ), completely distinct from שֵׁכָר (strong drink).',
        biblical: 'Genesis 15:1 — “שְׂכָרְךָ הַרְבֵּה מְאֹד” (“Your reward shall be very great”). In Rambam Talmud Torah 1:7, distinguishes teaching Written Torah בְּשָׂכָר (for pay) vs. Oral Torah בְּחִנָּם (for free).',
        daily: ['שְׂכַר לִמּוּד — tuition', 'שְׂכַר דִּירָה — rent', 'שְׂכַר עֲבוֹדָה — wages / salary']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.shekhar.drink': {
      id: 'lex.he.shekhar.drink',
      language: 'hebrew',
      headword: { vocalized: 'שֵׁכָר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.shekhar.drink', gloss: 'strong drink / intoxicating beverage', domain: ['biblical', 'halachah'], explanation: 'Fermented intoxicating drink (such as aged wine or beer), paired with יַיִן in Torah.' }
      ],
      forms: [
        { vocalized: 'שֵׁכָר', grammar: 'm. sg.' },
        { vocalized: 'וְשֵׁכָר', grammar: 'and strong drink' }
      ],
      rich: {
        core: 'Intoxicating liquor or strong fermented drink. Spelled with shin (שׁ) and tzere, distinct from שָׂכָר (reward/wage).',
        biblical: 'Leviticus 10:9 — “יַיִן וְשֵׁכָר אַל תֵּשְׁתְּ” (“Do not drink wine or strong drink” when entering the Tent of Meeting).',
        daily: ['יַיִן וְשֵׁכָר — wine and strong drink', 'שִׁכּוֹר — intoxicated / drunk']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Tier 2 Exact-Vocalized Ambiguity Example: אַף (nose/anger vs also) ---
    'lex.he.af.also': {
      id: 'lex.he.af.also',
      language: 'hebrew',
      headword: { vocalized: 'אַף' },
      partOfSpeech: 'particle',
      rootId: null,
      senses: [
        { id: 'sense.af.also', gloss: 'also / even / moreover', domain: ['general', 'rabbinic'], explanation: 'Emphatic conjunction introducing an added point (e.g., אַף עַל פִּי).' }
      ],
      forms: [{ vocalized: 'אַף', grammar: 'conjunction' }],
      rich: {
        core: 'Also, even, indeed, or moreover. Very common in Rabbinic Hebrew (e.g., אַף עַל פִּי, “even though”).',
        biblical: 'Used across Tanach and Mishnah as an emphatic “also / even”.',
        daily: ['אַף עַל פִּי כֵן — nevertheless', 'אַף אֶחָד — not even one / nobody']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.af.nose': {
      id: 'lex.he.af.nose',
      language: 'hebrew',
      headword: { vocalized: 'אַף' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.af.nose', gloss: 'nose / face', domain: ['general', 'biblical'], explanation: 'Physical nose or nostril.' },
        { id: 'sense.af.anger', gloss: 'anger / wrath / strenuous effort', domain: ['biblical', 'rabbinic'], explanation: 'Anger (e.g., אֶרֶךְ אַפַּיִם, slow to anger) or strenuous exertion (לָמַדְתִּי בְּאַף).' }
      ],
      forms: [
        { vocalized: 'אַף', grammar: 'm. sg.' },
        { vocalized: 'בְּאַף', grammar: 'with effort / in anger' },
        { vocalized: 'אַפַּיִם', grammar: 'dual (nostrils / anger)' }
      ],
      rich: {
        core: 'Nose, or metaphorically anger / strenuous exertion.',
        biblical: 'Exodus 34:6 — “אֶרֶךְ אַפַּיִם” (“slow to anger”). In Talmud Torah 3:12, “חָכְמָה שֶׁלָּמַדְתִּי בְּאַף” means wisdom learned through strenuous effort.',
        daily: ['אֶרֶךְ אַפַּיִם — patient / slow to anger']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Talmud Torah 2:6 Showcase: בִּנְיָן, בָּרִיא, בֹּרִי, בָּרָא, גַּב, נָהָר ---
    'lex.he.binyan': {
      id: 'lex.he.binyan',
      language: 'hebrew',
      headword: { vocalized: 'בִּנְיָן' },
      spellings: ['בניין'],
      partOfSpeech: 'noun',
      rootId: 'root.b-n-h',
      senses: [
        { id: 'sense.binyan.structure', gloss: 'building / physical structure', domain: ['general', 'halachah'], explanation: 'A constructed physical structure, edifice, or bridge.' },
        { id: 'sense.binyan.construction', gloss: 'construction / rebuilding', domain: ['general', 'liturgy'], explanation: 'The act of building or rebuilding (e.g., בִּנְיַן יְרוּשָׁלַיִם).' },
        { id: 'sense.binyan.grammar', gloss: 'verb stem pattern (grammar)', domain: ['grammar'], explanation: 'One of the seven Hebrew verbal patterns in dikduk.' }
      ],
      forms: [
        { vocalized: 'בִּנְיָן', grammar: 'm. sg.' },
        { vocalized: 'בִּנְיַן', grammar: 'construct (building/structure of)' },
        { vocalized: 'לְבִנְיַן', grammar: 'prep. + construct (for the building of)' },
        { vocalized: 'וּבִנְיַן', grammar: 'and the build/structure of' },
        { vocalized: 'בִּנְיָנוֹ', grammar: 'his/its building' },
        { vocalized: 'בִּנְיָנִים', grammar: 'm. pl.' }
      ],
      rich: {
        core: 'A building, physical structure, or the act of building/rebuilding.',
        biblical: 'Ezekiel 40–42 (referring to the Temple edifice). In Rambam Talmud Torah 2:6, “בִּנְיָן בָּרִיא עַל גַּבֵּי הַנָּהָר” means a sturdy physical bridge/structure over a river; in 2:2, “בִּנְיַן גּוּפוֹ” means the child’s physical build; in liturgy, “בִּנְיַן יְרוּשָׁלַיִם” means rebuilding Jerusalem.',
        daily: ['בִּנְיַן מְגוּרִים — apartment building', 'בִּנְיָן בָּרִיא — a sturdy, well-built structure']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.banah': {
      id: 'lex.he.banah',
      language: 'hebrew',
      headword: { vocalized: 'לִבְנוֹת' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.b-n-h',
      senses: [
        { id: 'sense.banah.build', gloss: 'to build / construct / rebuild', domain: ['general', 'biblical', 'liturgy'], explanation: 'To erect a structure, establish, or rebuild.' }
      ],
      forms: [
        { vocalized: 'לִבְנוֹת', grammar: 'infinitive' },
        { vocalized: 'בָּנָה', grammar: 'past 3m. sg.' },
        { vocalized: 'בּוֹנֶה', grammar: 'present m. sg. (builds / builder)' },
        { vocalized: 'בְּנֵה', grammar: 'imperative m. sg. (build / rebuild!)' },
        { vocalized: 'וּבְנֵה', grammar: 'and rebuild!' },
        { vocalized: 'יִבְנֶה', grammar: 'future 3m. sg.' },
        { vocalized: 'יִבָּנֶה', grammar: 'Nif’al future (will be built)' }
      ],
      rich: {
        core: 'To build, construct, establish, or rebuild.',
        biblical: 'Psalms 147:2 — “בּוֹנֵה יְרוּשָׁלַיִם ה׳” (“Hashem rebuilds Jerusalem”), echoed in the third blessing of Birkat HaMazon.',
        daily: ['לִבְנוֹת בַּיִת — to build a house', 'בּוֹנֶה — builder / one who builds']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.bari': {
      id: 'lex.he.bari',
      language: 'hebrew',
      headword: { vocalized: 'בָּרִיא' },
      partOfSpeech: 'adj',
      rootId: 'root.b-r-a.2',
      senses: [
        { id: 'sense.bari.healthy', gloss: 'healthy / well', domain: ['general'], explanation: 'In good physical health.' },
        { id: 'sense.bari.sturdy', gloss: 'strong / sturdy / sound / solidly built', domain: ['halachah', 'rabbinic'], explanation: 'Structurally solid and dependable (e.g., בִּנְיָן בָּרִיא, a sturdy bridge/structure).' },
        { id: 'sense.bari.certain', gloss: 'certain / definite (claim)', domain: ['halachah'], explanation: 'In Talmudic law, a definite claim (טַעֲנַת בָּרִי) vs. an uncertain one (שֶׁמָּא).' }
      ],
      forms: [
        { vocalized: 'בָּרִיא', grammar: 'm. sg.' },
        { vocalized: 'בְּרִיאָה', grammar: 'f. sg.' },
        { vocalized: 'בְּרִיאִים', grammar: 'm. pl.' }
      ],
      rich: {
        core: 'Healthy, strong, sturdy, or sound. Belongs to root ב–ר–א (II: health/strength), NOT ב–ר–א (I: create).',
        biblical: 'Genesis 41:2 — Pharaoh’s “בְּרִיאֹת בָּשָׂר” (healthy/plump cows). In Rambam Talmud Torah 2:6, “בִּנְיָן בָּרִיא” refers to a sturdy structure unlikely to collapse.',
        daily: ['אוֹכֶל בָּרִיא — healthy food', 'בְּרִיאוּת — health']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.bori': {
      id: 'lex.he.bori',
      language: 'hebrew',
      headword: { vocalized: 'בֹּרִי' },
      partOfSpeech: 'noun',
      rootId: 'root.b-r-a.2',
      senses: [
        { id: 'sense.bori.health', gloss: 'health / vigor / physical strength', domain: ['rabbinic'], explanation: 'A person’s physical health and stamina (e.g., לְפִי בֹּרִי הַבֵּן).' }
      ],
      forms: [
        { vocalized: 'בֹּרִי', grammar: 'm. sg. (health/vigor)' },
        { vocalized: 'בֻּרְיוֹ', grammar: 'its full clarity / strength (עַל בֻּרְיוֹ)' }
      ],
      rich: {
        core: 'Physical health, strength, and vigor (Rabbinic Hebrew). Related to בָּרִיא (healthy/strong), NOT to בָּרָא (create).',
        biblical: 'Talmudic & Maimonidean usage: Rambam Talmud Torah 1:6 — “הַכֹּל לְפִי בֹּרִי הַבֵּן” (“all according to the child’s health and strength”).',
        daily: ['בְּרִיאוּת — health (modern equivalent)', 'עַל בֻּרְיוֹ — thoroughly / with complete clarity']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.bara': {
      id: 'lex.he.bara',
      language: 'hebrew',
      headword: { vocalized: 'לִבְרֹא' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.b-r-a.1',
      senses: [
        { id: 'sense.bara.create', gloss: 'to create (ex nihilo)', domain: ['biblical', 'rabbinic', 'general'], explanation: 'To bring into existence; in Biblical Hebrew used exclusively with God as subject.' }
      ],
      forms: [
        { vocalized: 'לִבְרֹא', grammar: 'infinitive' },
        { vocalized: 'בָּרָא', grammar: 'past 3m. sg. (created)' },
        { vocalized: 'בּוֹרֵא', grammar: 'present m. sg. (Creator / creates)' },
        { vocalized: 'בּוֹרְאֵנוּ', grammar: 'our Creator' },
        { vocalized: 'נִבְרָא', grammar: 'Nif’al past/part. (was created)' }
      ],
      rich: {
        core: 'To create (specifically Divine creation out of nothing). Distinct homonymous root from בָּרִיא / בֹּרִי (healthy/sturdy).',
        biblical: 'Genesis 1:1 — “בְּרֵאשִׁית בָּרָא אֱלֹהִים”. Used in Birkat HaMazon (“אֲשֶׁר בָּרָא בְּרַחֲמָיו”) and Mesillat Yesharim Ch. 1 (“הָאָדָם לֹא נִבְרָא אֶלָּא לְהִתְעַנֵּג עַל ה׳”).',
        daily: ['בְּרִיאַת הָעוֹלָם — Creation of the world', 'בְּרִיָּה — creature']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.beriyah': {
      id: 'lex.he.beriyah',
      language: 'hebrew',
      headword: { vocalized: 'בְּרִיָּה' },
      partOfSpeech: 'noun',
      rootId: 'root.b-r-a.1',
      senses: [
        { id: 'sense.beriyah.creature', gloss: 'creature / created being / person', domain: ['rabbinic', 'general'], explanation: 'Any living being created by God; in plural (בְּרִיּוֹת), humanity / people.' }
      ],
      forms: [
        { vocalized: 'בְּרִיָּה', grammar: 'f. sg.' },
        { vocalized: 'בְּרִיּוֹת', grammar: 'f. pl. (creatures / people)' },
        { vocalized: 'בְּרִיּוֹתָיו', grammar: 'His creatures' },
        { vocalized: 'הַבְּרִיּוֹת', grammar: 'the creatures / people' }
      ],
      rich: {
        core: 'A creature or created being; in the plural (הַבְּרִיּוֹת), human beings / people in general.',
        biblical: 'Rabbinic Hebrew: Pirkei Avot 1:12 (“אוֹהֵב אֶת הַבְּרִיּוֹת”), Birkat HaMazon (“לְכָל בְּרִיּוֹתָיו”).',
        daily: ['כָּל הַבְּרִיּוֹת — all creatures / all people']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.gav': {
      id: 'lex.he.gav',
      language: 'hebrew',
      headword: { vocalized: 'גַּב' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.gav.back', gloss: 'back / upper surface', domain: ['general'], explanation: 'The back of a body or top surface of an object.' },
        { id: 'sense.gav.upon', gloss: 'upon / on top of (in עַל גַּבֵּי); regarding', domain: ['rabbinic'], explanation: 'Used in construct plural גַּבֵּי in Rabbinic phrases like עַל גַּבֵּי (on top of / over) and לְגַבֵּי (regarding).' }
      ],
      forms: [
        { vocalized: 'גַּב', grammar: 'm. sg.' },
        { vocalized: 'גַּבֵּי', grammar: 'construct pl. (surface of / upon)' },
        { vocalized: 'גַּבּוֹ', grammar: 'his back' }
      ],
      rich: {
        core: 'Back or top surface; in Rabbinic Hebrew, גַּבֵּי combines with עַל to mean “on top of / over” (עַל גַּבֵּי).',
        biblical: 'Ezekiel 16:24 (mound/surface). Ubiquitous in Mishnah and Rambam as עַל גַּבֵּי (over/upon) and לְגַבֵּי (with regard to).',
        daily: ['כְּאֵב גַּב — backache', 'עַל גַּבֵּי — on top of / across', 'לְגַבֵּי — regarding']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.nahar': {
      id: 'lex.he.nahar',
      language: 'hebrew',
      headword: { vocalized: 'נָהָר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.nahar.river', gloss: 'river / stream', domain: ['general', 'biblical'], explanation: 'A flowing river or large waterway.' }],
      forms: [
        { vocalized: 'נָהָר', grammar: 'm. sg.' },
        { vocalized: 'הַנָּהָר', grammar: 'the river' },
        { vocalized: 'בַּנָּהָר', grammar: 'in the river' },
        { vocalized: 'נְהָרוֹת', grammar: 'pl. (rivers)' }
      ],
      rich: {
        core: 'A river or flowing waterway.',
        biblical: 'Genesis 2:10 — “וְנָהָר יֹצֵא מֵעֵדֶן”. In Rambam Talmud Torah 2:6, children may not cross a river between teachers unless there is a sturdy bridge over it.',
        daily: ['נְהַר הַיַּרְדֵּן — the Jordan River']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Root ל–מ–ד Family: Separate Lexemes! (Golden Tests #4 & #5) ---
    'lex.he.lamad.learn': {
      id: 'lex.he.lamad.learn',
      language: 'hebrew',
      headword: { vocalized: 'לִלְמֹד' },
      spellings: ['ללמוד'],
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.l-m-d',
      senses: [{ id: 'sense.lamad.learn', gloss: 'to learn / study', domain: ['general', 'biblical', 'rabbinic'], explanation: 'To acquire knowledge or study Torah (Pa’al stem).' }],
      forms: [
        { vocalized: 'לִלְמֹד', grammar: 'Pa’al infinitive' },
        { vocalized: 'לָמַד', grammar: 'past 3m. sg.' },
        { vocalized: 'לָמְדָה', grammar: 'past 3f. sg.' },
        { vocalized: 'לָמְדוּ', grammar: 'past 3pl.' },
        { vocalized: 'לָמַדְתִּי', grammar: 'past 1sg.' },
        { vocalized: 'לָמַדְתָּ', grammar: 'past 2m. sg.' },
        { vocalized: 'לְמַדְתֶּם', grammar: 'past 2m. pl.' },
        { vocalized: 'לוֹמֵד', grammar: 'present m. sg.' },
        { vocalized: 'לוֹמְדִים', grammar: 'present m. pl.' },
        { vocalized: 'לוֹמְדִין', grammar: 'present m. pl. (Rabbinic)' },
        { vocalized: 'לְמֵדִים', grammar: 'adj./part. m. pl. (studying)' },
        { vocalized: 'יִלְמַד', grammar: 'future 3m. sg.' },
        { vocalized: 'יִלְמֹד', grammar: 'future 3m. sg.' },
        { vocalized: 'יִלְמְדוּ', grammar: 'future 3pl.' },
        { vocalized: 'לָמַדְתֶּם', grammar: 'past 2m. pl. (pausal/Rabbinic)' },
        { vocalized: 'לְהִתְלַמֵּד', grammar: 'Hitpa’el inf. (to be taught / study)' }
      ],
      rich: {
        core: 'To learn or study (Pa’al binyan). Distinct from the Pi’el verb לְלַמֵּד (to teach someone else), though both share root ל–מ–ד.',
        biblical: 'Deuteronomy 5:1 — “וּלְמַדְתֶּם אֹתָם וּשְׁמַרְתֶּם לַעֲשֹׂתָם” (“You shall learn them and observe to do them”).',
        daily: ['לִלְמֹד עִבְרִית — to learn Hebrew', 'אֲנִי לוֹמֵד רַמְבַּ״ם — I am studying Rambam']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.limmed.teach': {
      id: 'lex.he.limmed.teach',
      language: 'hebrew',
      headword: { vocalized: 'לְלַמֵּד' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.l-m-d',
      senses: [{ id: 'sense.limmed.teach', gloss: 'to teach / instruct / train', domain: ['general', 'biblical', 'rabbinic'], explanation: 'To actively instruct or train another person (Pi’el stem).' }],
      forms: [
        { vocalized: 'לְלַמֵּד', grammar: 'Pi’el infinitive' },
        { vocalized: 'לְלַמְּדוֹ', grammar: 'to teach him' },
        { vocalized: 'לְלַמְּדָהּ', grammar: 'to teach it (f.)' },
        { vocalized: 'לִמֵּד', grammar: 'past 3m. sg.' },
        { vocalized: 'לִמְּדוֹ', grammar: 'taught him' },
        { vocalized: 'לִמְּדָם', grammar: 'taught them' },
        { vocalized: 'לִמַּדְתִּי', grammar: 'past 1sg.' },
        { vocalized: 'לִמַּדְתָּנוּ', grammar: 'you taught us' },
        { vocalized: 'לִמַּדְתֶּם', grammar: 'past 2m. pl.' },
        { vocalized: 'מְלַמְּדוֹ', grammar: 'teaches him' },
        { vocalized: 'מְלַמְּדָן', grammar: 'teaches them' },
        { vocalized: 'מְלַמְּדִים', grammar: 'teach (m. pl.)' },
        { vocalized: 'מְלַמְּדִין', grammar: 'teach (m. pl., Rabbinic)' },
        { vocalized: 'יְלַמֵּד', grammar: 'future 3m. sg.' },
        { vocalized: 'תְּלַמֵּד', grammar: 'future 3f. sg.' },
        { vocalized: 'תְּלַמְּדוּ', grammar: 'future 2m. pl.' },
        { vocalized: 'לַמְּדוּ', grammar: 'imperative m. pl. (teach!)' }
      ],
      rich: {
        core: 'To teach, instruct, or train someone else (Pi’el binyan of ל–מ–ד, contrasted with Pa’al לִלְמֹד “to learn”).',
        biblical: 'Deuteronomy 11:19 — “וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם” (“And you shall teach them to your children”).',
        daily: ['הַמּוֹרָה מְלַמֶּדֶת — the teacher teaches', 'לְלַמֵּד זְכוּת — to judge favorably']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.talmid': {
      id: 'lex.he.talmid',
      language: 'hebrew',
      headword: { vocalized: 'תַּלְמִיד' },
      partOfSpeech: 'noun',
      rootId: 'root.l-m-d',
      senses: [{ id: 'sense.talmid.student', gloss: 'student / disciple / learner', domain: ['general', 'rabbinic'], explanation: 'One who learns from a teacher or sage.' }],
      forms: [
        { vocalized: 'תַּלְמִיד', grammar: 'm. sg.' },
        { vocalized: 'תַּלְמִידִים', grammar: 'm. pl.' },
        { vocalized: 'תַּלְמִידֵי', grammar: 'construct pl. (students of)' },
        { vocalized: 'תַּלְמִידוֹ', grammar: 'his student' },
        { vocalized: 'תַּלְמִידָיו', grammar: 'his students' },
        { vocalized: 'תַּלְמִידֶיךָ', grammar: 'your students' },
        { vocalized: 'תַּלְמִידְךָ', grammar: 'your student' },
        { vocalized: 'תַּלְמִידַי', grammar: 'm. pl. + my (my students)' }
      ],
      rich: {
        core: 'A student, pupil, or disciple.',
        biblical: '1 Chronicles 25:8 (“מֵבִין עִם תַּלְמִיד”). In Rabbinic Hebrew, the standard word for a disciple, especially תַּלְמִיד חָכָם (Torah scholar).',
        daily: ['תַּלְמִיד חָכָם — Torah scholar', 'וּמִתַּלְמִידַי יוֹתֵר מִכֻּלָּם — and from my students most of all']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.melamed': {
      id: 'lex.he.melamed',
      language: 'hebrew',
      headword: { vocalized: 'מְלַמֵּד' },
      partOfSpeech: 'noun',
      rootId: 'root.l-m-d',
      senses: [{ id: 'sense.melamed.teacher', gloss: 'teacher / instructor (esp. of children)', domain: ['rabbinic', 'general'], explanation: 'A Torah instructor, especially a teacher of young children (מְלַמֵּד תִּינוֹקוֹת).' }],
      forms: [
        { vocalized: 'מְלַמֵּד', grammar: 'm. sg.' },
        { vocalized: 'הַמְּלַמֵּד', grammar: 'the teacher' },
        { vocalized: 'מְלַמְּדֵי', grammar: 'construct pl. (teachers of)' },
        { vocalized: 'מְלַמְּדִים', grammar: 'm. pl.' }
      ],
      rich: {
        core: 'A teacher or instructor, classically a teacher of young Torah students (מְלַמֵּד תִּינוֹקוֹת).',
        biblical: 'Psalms 119:99 — “מִכָּל מְלַמְּדַי הִשְׂכַּלְתִּי” (“From all my teachers I have gained insight”).',
        daily: ['מְלַמֵּד תִּינוֹקוֹת — children’s Torah teacher']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.talmud': {
      id: 'lex.he.talmud',
      language: 'hebrew',
      headword: { vocalized: 'תַּלְמוּד' },
      partOfSpeech: 'noun',
      rootId: 'root.l-m-d',
      senses: [
        { id: 'sense.talmud.study', gloss: 'study / learning', domain: ['rabbinic'], explanation: 'The act of Torah study (e.g., תַּלְמוּד תּוֹרָה).' },
        { id: 'sense.talmud.text', gloss: 'the Talmud (Gemara & Mishnah)', domain: ['rabbinic'], explanation: 'The canonical compilation of Rabbinic Oral Law.' }
      ],
      forms: [
        { vocalized: 'תַּלְמוּד', grammar: 'm. sg.' },
        { vocalized: 'תַּלְמוּדוֹ', grammar: 'his study' },
        { vocalized: 'תַּלְמוּדָם', grammar: 'their study' }
      ],
      rich: {
        core: 'Study and deep analytical learning; also the Talmud itself.',
        biblical: 'Post-biblical Rabbinic noun from ל–מ–ד. In Rambam Talmud Torah 1:3, “הַתַּלְמוּד קוֹדֵם לַמַּעֲשֶׂה” (study precedes action).',
        daily: ['תַּלְמוּד תּוֹרָה — Torah study', 'תַּלְמוּד בַּבְלִי — Babylonian Talmud']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Short & Pausal / Article-Shifted Words (Golden Tests #6, #7, #8, #10) ---
    'lex.he.eretz': {
      id: 'lex.he.eretz',
      language: 'hebrew',
      headword: { vocalized: 'אֶרֶץ' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.eretz.land', gloss: 'land / country', domain: ['general', 'biblical'], explanation: 'A specific land or territory, especially the Land of Israel (אֶרֶץ יִשְׂרָאֵל).' },
        { id: 'sense.eretz.earth', gloss: 'earth / ground', domain: ['general', 'biblical'], explanation: 'The earth or the ground beneath one’s feet.' }
      ],
      forms: [
        { vocalized: 'אֶרֶץ', grammar: 'f. sg.' },
        { vocalized: 'הָאָרֶץ', grammar: 'def. f. sg. (the land / the earth — vowel shift)' },
        { vocalized: 'בָּאָרֶץ', grammar: 'in the land / on earth' },
        { vocalized: 'לָאָרֶץ', grammar: 'to the land / to the ground' },
        { vocalized: 'וָאָרֶץ', grammar: 'and earth (pausal)' },
        { vocalized: 'אַרְצוֹ', grammar: 'his land' },
        { vocalized: 'אֲרָצוֹת', grammar: 'f. pl. (lands)' }
      ],
      rich: {
        core: 'Land, country, earth, or ground. Note the classical vowel shift from segol (אֶרֶץ) to kamatz under the definite article (הָאָרֶץ).',
        biblical: 'Genesis 1:1 (“הַשָּׁמַיִם וְאֵת הָאָרֶץ”); Birkat HaMazon 2nd blessing (“אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה”).',
        daily: ['אֶרֶץ יִשְׂרָאֵל — the Land of Israel', 'דֶּרֶךְ אֶרֶץ — proper manners / livelihood']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.yad': {
      id: 'lex.he.yad',
      language: 'hebrew',
      headword: { vocalized: 'יָד' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.yad.hand', gloss: 'hand', domain: ['general', 'biblical'], explanation: 'Physical hand.' },
        { id: 'sense.yad.power', gloss: 'power / agency / means / possession', domain: ['biblical', 'rabbinic'], explanation: 'Means or control (e.g., עַל יְדֵי = by means of; בְּיָדוֹ = in his power).' }
      ],
      forms: [
        { vocalized: 'יָד', grammar: 'f. sg.' },
        { vocalized: 'יַד', grammar: 'construct (hand of)' },
        { vocalized: 'בְּיָד', grammar: 'prep. + noun (in hand / by hand)' },
        { vocalized: 'יָדְךָ', grammar: 'your hand' },
        { vocalized: 'יָדֶךָ', grammar: 'your hand (pausal)' },
        { vocalized: 'יָדוֹ', grammar: 'his hand / power' },
        { vocalized: 'יָדָיו', grammar: 'his hands' },
        { vocalized: 'יְדֵי', grammar: 'construct dual (hands of / means of)' },
        { vocalized: 'יָדַיִם', grammar: 'dual (hands)' }
      ],
      rich: {
        core: 'Hand; idiomatically agency, power, control, or means (עַל יְדֵי).',
        biblical: 'Psalms 145:16 (Birkat HaMazon): “פּוֹתֵחַ אֶת יָדֶךָ” (“You open Your hand”).',
        daily: ['בְּיָד — by hand / in hand', 'עַל יְדֵי — by means of / through']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.al': {
      id: 'lex.he.al',
      language: 'hebrew',
      headword: { vocalized: 'עַל' },
      partOfSpeech: 'particle',
      rootId: null,
      senses: [
        { id: 'sense.al.upon', gloss: 'on / upon / over', domain: ['general'] },
        { id: 'sense.al.about', gloss: 'about / concerning / because of', domain: ['general', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'עַל', grammar: 'preposition' },
        { vocalized: 'וְעַל', grammar: 'conj. + prep. (and upon / and for)' },
        { vocalized: 'עָלָיו', grammar: 'upon him / about it' },
        { vocalized: 'עָלֶיךָ', grammar: 'upon you' },
        { vocalized: 'עָלֵינוּ', grammar: 'upon us' },
        { vocalized: 'עֲלֵיהֶם', grammar: 'upon them' },
        { vocalized: 'עֲלֵיהֶן', grammar: 'upon them (f.)' }
      ],
      rich: {
        core: 'Preposition meaning on, upon, over, about, or on account of.',
        biblical: 'One of the highest-frequency prepositions in Biblical and Rabbinic Hebrew.',
        daily: ['עַל הַשֻּׁלְחָן — on the table', 'וְעַל הַכֹּל — and for everything']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.bat': {
      id: 'lex.he.bat',
      language: 'hebrew',
      headword: { vocalized: 'בַּת' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.bat.daughter', gloss: 'daughter / girl', domain: ['general', 'biblical'] }],
      forms: [{ vocalized: 'בַּת', grammar: 'f. sg.' }, { vocalized: 'בָּנוֹת', grammar: 'f. pl.' }],
      rich: {
        core: 'Daughter or girl.',
        biblical: 'Used throughout Tanach and Halachah (e.g., בַּת קוֹל, heavenly voice).',
        daily: ['בַּת מִצְוָה — Bat Mitzvah']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.makom': {
      id: 'lex.he.makom',
      language: 'hebrew',
      headword: { vocalized: 'מָקוֹם' },
      partOfSpeech: 'noun',
      rootId: 'root.k-w-m',
      senses: [
        { id: 'sense.makom.place', gloss: 'place / location / space', domain: ['general', 'biblical'] },
        { id: 'sense.makom.god', gloss: 'the Omnipresent (הַמָּקוֹם — God)', domain: ['rabbinic'], explanation: 'Rabbinic epithet for God (“the Place of the world”).' }
      ],
      forms: [
        { vocalized: 'מָקוֹם', grammar: 'm. sg.' },
        { vocalized: 'מְקוֹם', grammar: 'construct (place of)' },
        { vocalized: 'מְקוֹמוֹ', grammar: 'his place' },
        { vocalized: 'מְקוֹמוֹת', grammar: 'm. pl.' }
      ],
      rich: {
        core: 'Place, location, or space; with the definite article (הַמָּקוֹם), a classic Rabbinic name for God.',
        biblical: 'Genesis 28:11. In Rabbinic Hebrew: בֵּין אָדָם לַמָּקוֹם (between man and God).',
        daily: ['בְּכָל מָקוֹם — everywhere', 'מְקוֹם הָעִדּוּן — the place of delight']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Loanwords / Non-Root Terms (Golden Test #12: rootId MUST be null!) ---
    'lex.he.prozdor': {
      id: 'lex.he.prozdor',
      language: 'hebrew',
      headword: { vocalized: 'פְּרוֹזְדוֹר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.prozdor.corridor', gloss: 'corridor / hallway / vestibule / antechamber', domain: ['rabbinic', 'general'], explanation: 'An entry hall leading into a grand banquet hall (Greek loanword prothyron).' }],
      forms: [
        { vocalized: 'פְּרוֹזְדוֹר', grammar: 'm. sg.' },
        { vocalized: 'לִפְרוֹזְדוֹר', grammar: 'to/like a corridor' }
      ],
      rich: {
        core: 'Corridor, hallway, or vestibule leading into a main room. Ancient Greek loanword (prothyron) — has NO Hebrew three-letter shoresh.',
        biblical: 'Not Biblical. Famous from Pirkei Avot 4:16 and Mesillat Yesharim Ch. 1: “הָעוֹלָם הַזֶּה דּוֹמֶה לִפְרוֹזְדוֹר בִּפְנֵי הָעוֹלָם הַבָּא” (“This world is like a corridor before the World to Come”).',
        daily: ['פְּרוֹזְדוֹר אָרֹךְ — a long hallway / corridor']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.litra': {
      id: 'lex.he.litra',
      language: 'hebrew',
      headword: { vocalized: 'לִיטְרָא' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.litra.pound', gloss: 'litra / pound (ancient unit of weight)', domain: ['halachah', 'rabbinic'], explanation: 'Roman/Greek weight measure (libra / litra), roughly one Roman pound.' }],
      forms: [{ vocalized: 'לִיטְרָא', grammar: 'f. sg.' }],
      rich: {
        core: 'An ancient weight unit equal to a Roman pound (from Greek litra / Latin libra). Loanword — has NO Hebrew shoresh.',
        biblical: 'Used in Talmud and Rambam (e.g., Talmud Torah 6:12: fining one who disgraced a scholar a “לִיטְרָא זָהָב”, a pound of gold).',
        daily: ['לִיטְרָא זָהָב — a pound of gold (classic halachic fine)']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hedyot': {
      id: 'lex.he.hedyot',
      language: 'hebrew',
      headword: { vocalized: 'הֶדְיוֹט' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.hedyot.layperson', gloss: 'layperson / commoner / non-expert', domain: ['halachah', 'rabbinic'], explanation: 'An ordinary person without specialized ordination or royal/priestly rank (Greek idiotes).' }],
      forms: [
        { vocalized: 'הֶדְיוֹט', grammar: 'm. sg.' },
        { vocalized: 'הֶדְיוֹטוֹת', grammar: 'm. pl. (laypeople / commoners)' }
      ],
      rich: {
        core: 'An ordinary layperson, commoner, or unordained judge (from Greek idiotes, meaning private citizen). Loanword — has NO Hebrew shoresh.',
        biblical: 'Rabbinic Hebrew: e.g., כֹּהֵן הֶדְיוֹט (ordinary priest vs. High Priest), and Talmud Torah 7:7 (“בִּשְׁלֹשָׁה אֲפִלּוּ הֶדְיוֹטוֹת”).',
        daily: ['אֶזְרָח הֶדְיוֹט — an ordinary lay citizen']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Core Reviewed Vocabulary: Talmud Torah Ch. 1–2 ---
    'lex.he.chayav': {
      id: 'lex.he.chayav',
      language: 'hebrew',
      headword: { vocalized: 'חַיָּב' },
      partOfSpeech: 'adj',
      rootId: 'root.ch-y-v',
      senses: [
        { id: 'sense.chayav.obligated', gloss: 'obligated / duty-bound', domain: ['halachah', 'general'] },
        { id: 'sense.chayav.liable', gloss: 'liable / guilty / owes', domain: ['halachah', 'general'] }
      ],
      forms: [
        { vocalized: 'חַיָּב', grammar: 'm. sg.' },
        { vocalized: 'חַיֶּבֶת', grammar: 'f. sg.' },
        { vocalized: 'חַיָּבִים', grammar: 'm. pl.' },
        { vocalized: 'חַיָּבִין', grammar: 'm. pl. (Rabbinic)' }
      ],
      rich: {
        core: 'Obligated by law or duty, liable, or owing a debt. The direct opposite of פָּטוּר (exempt).',
        biblical: 'Rabbinic legal cornerstone (cf. Daniel 1:10). Opens Rambam Talmud Torah 1:1–8.',
        daily: ['חַיָּב בְּמִצְווֹת — obligated in mitzvot', 'אֲנִי חַיָּב לָלֶכֶת — I have to go']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.chovah': {
      id: 'lex.he.chovah',
      language: 'hebrew',
      headword: { vocalized: 'חוֹבָה' },
      partOfSpeech: 'noun',
      rootId: 'root.ch-y-v',
      senses: [{ id: 'sense.chovah.duty', gloss: 'obligation / duty / responsibility', domain: ['general', 'halachah'] }],
      forms: [
        { vocalized: 'חוֹבָה', grammar: 'f. sg.' },
        { vocalized: 'חוֹבַת', grammar: 'construct (duty of)' },
        { vocalized: 'חוֹבָתוֹ', grammar: 'his duty / obligation' }
      ],
      rich: {
        core: 'An obligation, duty, or moral/halachic responsibility.',
        biblical: 'Mesillat Yesharim Ch. 1 opens: “שֶׁיִּתְבָּרֵר... מָה חוֹבָתוֹ בְּעוֹלָמוֹ” (“to clarify what his duty is in his world”).',
        daily: ['חוֹבָה עָלֵינוּ — it is our duty']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.patur': {
      id: 'lex.he.patur',
      language: 'hebrew',
      headword: { vocalized: 'פָּטוּר' },
      partOfSpeech: 'adj',
      rootId: 'root.p-t-r',
      senses: [{ id: 'sense.patur.exempt', gloss: 'exempt / free from obligation', domain: ['halachah', 'general'], explanation: 'Not legally required to perform an obligation (opposite of חַיָּב).' }],
      forms: [
        { vocalized: 'פָּטוּר', grammar: 'm. sg.' },
        { vocalized: 'פְּטוּרָה', grammar: 'f. sg.' },
        { vocalized: 'פְּטוּרִים', grammar: 'm. pl.' },
        { vocalized: 'פְּטוּרִין', grammar: 'm. pl. (Rabbinic)' }
      ],
      rich: {
        core: 'Exempt or released from a legal obligation (opposite of חַיָּב).',
        biblical: 'Rabbinic halachic term. Opens Rambam Talmud Torah 1:1 (“נָשִׁים וַעֲבָדִים וּקְטַנִּים פְּטוּרִים מִתַּלְמוּד תּוֹרָה”).',
        daily: ['פָּטוּר מִמַּס — tax-exempt', 'הַפְטָרָה — Haftarah (concluding prophetic reading)']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hoshiv': {
      id: 'lex.he.hoshiv',
      language: 'hebrew',
      headword: { vocalized: 'לְהוֹשִׁיב' },
      partOfSpeech: 'verb',
      binyan: 'hifil',
      rootId: 'root.y-sh-v',
      senses: [
        { id: 'sense.hoshiv.appoint', gloss: 'to appoint / establish (in office)', domain: ['halachah', 'rabbinic'], explanation: 'To install teachers or judges in a community.' },
        { id: 'sense.hoshiv.seat', gloss: 'to seat / settle', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'לְהוֹשִׁיב', grammar: 'Hif’il infinitive' },
        { vocalized: 'הוֹשִׁיבוּ', grammar: 'past 3pl. (they appointed/seated)' },
        { vocalized: 'מוֹשִׁיבִין', grammar: 'present m. pl. (we appoint/seat)' },
        { vocalized: 'מוֹשִׁיבִים', grammar: 'present m. pl.' }
      ],
      rich: {
        core: 'To seat, settle, or officially appoint teachers/judges (Hif’il binyan of י–שׁ–ב).',
        biblical: 'Rambam Talmud Torah 2:1 opens: “מוֹשִׁיבִין מְלַמְּדֵי תִּינוֹקוֹת בְּכָל מְדִינָה וּמְדִינָה” (“We appoint teachers of children in every province”).',
        daily: ['לְהוֹשִׁיב בֵּית דִּין — to convene/seat a court']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.yashav': {
      id: 'lex.he.yashav',
      language: 'hebrew',
      headword: { vocalized: 'לָשֶׁבֶת' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.y-sh-v',
      senses: [{ id: 'sense.yashav.sit', gloss: 'to sit / dwell / reside', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָשֶׁבֶת', grammar: 'Pa’al infinitive' },
        { vocalized: 'לֵישֵׁב', grammar: 'Rabbinic infinitive' },
        { vocalized: 'יָשַׁב', grammar: 'past 3m. sg.' },
        { vocalized: 'יוֹשֵׁב', grammar: 'present m. sg.' },
        { vocalized: 'יוֹשְׁבִים', grammar: 'present m. pl.' },
        { vocalized: 'יֵשֵׁב', grammar: 'future 3m. sg.' },
        { vocalized: 'שֵׁב', grammar: 'imperative m. sg.' }
      ],
      rich: {
        core: 'To sit, remain, or dwell (Pa’al binyan of י–שׁ–ב).',
        biblical: 'Psalms 1:1 — “וּבְמוֹשַׁב לֵצִים לֹא יָשָׁב”.',
        daily: ['לָשֶׁבֶת בְּבֵית הַמִּדְרָשׁ — to sit in the study hall']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hevel': {
      id: 'lex.he.hevel',
      language: 'hebrew',
      headword: { vocalized: 'הֶבֶל' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.hevel.breath', gloss: 'breath / warm vapor', domain: ['rabbinic', 'general'], explanation: 'Exhaled breath (e.g., הֶבֶל פִּיהֶם, the pure breath of schoolchildren).' },
        { id: 'sense.hevel.vanity', gloss: 'vanity / emptiness / fleeting futility', domain: ['biblical', 'general'], explanation: 'Something empty or transient (Ecclesiastes: הֲבֵל הֲבָלִים).' }
      ],
      forms: [
        { vocalized: 'הֶבֶל', grammar: 'm. sg.' },
        { vocalized: 'בְּהֶבֶל', grammar: 'by the breath of / in vanity' },
        { vocalized: 'הַבְלֵי', grammar: 'construct pl. (vanities of)' }
      ],
      rich: {
        core: 'Breath/vapor, or metaphorically emptiness/vanity (as transient as breath).',
        biblical: 'Ecclesiastes 1:2 (“הֲבֵל הֲבָלִים”). In Talmud Torah 2:1, “בְּהֶבֶל פִּיהֶם שֶׁל תִּינוֹקוֹת” means the pure, sinless breath of schoolchildren studying Torah.',
        daily: ['הֶבֶל פֶּה — breath of the mouth', 'הַבְלֵי הָעוֹלָם — worldly vanities']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.tinok': {
      id: 'lex.he.tinok',
      language: 'hebrew',
      headword: { vocalized: 'תִּינוֹק' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.tinok.schoolchild', gloss: 'young child / schoolchild', domain: ['rabbinic'], explanation: 'In Rabbinic Hebrew, a young child of school age (6–7+).' },
        { id: 'sense.tinok.baby', gloss: 'baby / infant', domain: ['general'], explanation: 'In Modern Hebrew, an infant or baby.' }
      ],
      forms: [
        { vocalized: 'תִּינוֹק', grammar: 'm. sg.' },
        { vocalized: 'תִּינוֹקוֹת', grammar: 'm. pl. (young children)' }
      ],
      rich: {
        core: 'In Rabbinic Hebrew, a young schoolchild; in Modern Hebrew, a baby/infant.',
        biblical: 'Talmud & Rambam Talmud Torah Ch. 2: “תִּינוֹקוֹת שֶׁל בֵּית רַבָּן” (young Torah schoolchildren).',
        daily: ['תִּינוֹק חָדָשׁ — a new baby (modern)', 'מְלַמֵּד תִּינוֹקוֹת — children’s teacher (Rabbinic)']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.medinah': {
      id: 'lex.he.medinah',
      language: 'hebrew',
      headword: { vocalized: 'מְדִינָה' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.medinah.province', gloss: 'province / region / city-district', domain: ['biblical', 'rabbinic'], explanation: 'An administrative jurisdiction or large city-district.' },
        { id: 'sense.medinah.state', gloss: 'state / country / nation', domain: ['general'] }
      ],
      forms: [
        { vocalized: 'מְדִינָה', grammar: 'f. sg.' },
        { vocalized: 'מְדִינוֹת', grammar: 'f. pl.' }
      ],
      rich: {
        core: 'Province or district (Biblical/Rabbinic); country or state (Modern).',
        biblical: 'Esther 1:1 (127 provinces). Rambam Talmud Torah 2:1: “בְּכָל מְדִינָה וּמְדִינָה”.',
        daily: ['מְדִינַת יִשְׂרָאֵל — the State of Israel']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.pelekh': {
      id: 'lex.he.pelekh',
      language: 'hebrew',
      headword: { vocalized: 'פֶּלֶךְ' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.pelekh.district', gloss: 'district / region / sub-province', domain: ['biblical', 'rabbinic'] }],
      forms: [{ vocalized: 'פֶּלֶךְ', grammar: 'm. sg.' }],
      rich: {
        core: 'A district or administrative region (between a province and a town).',
        biblical: 'Nehemiah 3:9 (“שַׂר חֲצִי פֶלֶךְ יְרוּשָׁלָיִם”). Rambam Talmud Torah 2:1: “וּבְכָל פֶּלֶךְ וּפֶלֶךְ”.',
        daily: ['בְּכָל פֶּלֶךְ וּפֶלֶךְ — in every single district']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.ir': {
      id: 'lex.he.ir',
      language: 'hebrew',
      headword: { vocalized: 'עִיר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.ir.city', gloss: 'city / town', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'עִיר', grammar: 'f. sg.' },
        { vocalized: 'עִירֶךָ', grammar: 'your city' },
        { vocalized: 'עִירוֹ', grammar: 'his city' },
        { vocalized: 'עָרִים', grammar: 'f. pl. (cities)' }
      ],
      rich: {
        core: 'A city or town.',
        biblical: 'Birkat HaMazon: “יְרוּשָׁלַיִם עִירֶךָ”. Rambam Talmud Torah 2:1: “וּבְכָל עִיר וָעִיר”.',
        daily: ['עִיר הַקֹּדֶשׁ — the Holy City']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hecherim': {
      id: 'lex.he.hecherim',
      language: 'hebrew',
      headword: { vocalized: 'לְהַחֲרִים' },
      partOfSpeech: 'verb',
      binyan: 'hifil',
      rootId: 'root.ch-r-m.1',
      senses: [
        { id: 'sense.hecherim.ban', gloss: 'to place under a ban / excommunicate', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.hecherim.confiscate', gloss: 'to confiscate / boycott / devote', domain: ['general', 'biblical'] }
      ],
      forms: [
        { vocalized: 'לְהַחֲרִים', grammar: 'Hif’il infinitive' },
        { vocalized: 'מַחְרִימִין', grammar: 'present m. pl. (Rabbinic)' },
        { vocalized: 'מַחְרִימִים', grammar: 'present m. pl.' },
        { vocalized: 'הֶחְרִימוּהוּ', grammar: 'past 3pl. + him' }
      ],
      rich: {
        core: 'To place under a communal ban (cherem) or excommunicate; in Modern Hebrew, also to confiscate or boycott.',
        biblical: 'Rambam Talmud Torah 2:1: a city without children’s teachers is placed under cherem until they appoint teachers.',
        daily: ['חֵרֶם — excommunication / boycott']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.bittel': {
      id: 'lex.he.bittel',
      language: 'hebrew',
      headword: { vocalized: 'לְבַטֵּל' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.b-t-l',
      senses: [
        { id: 'sense.bittel.interrupt', gloss: 'to interrupt / suspend / neglect', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.bittel.cancel', gloss: 'to cancel / annul / nullify', domain: ['general', 'halachah'] }
      ],
      forms: [
        { vocalized: 'לְבַטֵּל', grammar: 'Pi’el infinitive' },
        { vocalized: 'יְבַטֵּל', grammar: 'future 3m. sg.' },
        { vocalized: 'מְבַטְּלִין', grammar: 'present m. pl. (Rabbinic)' },
        { vocalized: 'מְבַטֵּל', grammar: 'present m. sg.' },
        { vocalized: 'יִבָּטְלוּ', grammar: 'Nif’al future 3pl. (shall cease/be idle)' }
      ],
      rich: {
        core: 'To interrupt, neglect, cancel, or nullify (Pi’el of ב–ט–ל).',
        biblical: 'Rambam Talmud Torah 2:2: “אֵין מְבַטְּלִין הַתִּינוֹקוֹת וַאֲפִלּוּ לְבִנְיַן בֵּית הַמִּקְדָּשׁ” (“We do not interrupt schoolchildren even to build the Temple”).',
        daily: ['לְבַטֵּל פְּגִישָׁה — to cancel a meeting', 'בִּטּוּל תּוֹרָה — neglect/interruption of Torah study']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.siyea': {
      id: 'lex.he.siyea',
      language: 'hebrew',
      headword: { vocalized: 'לְסַיֵּעַ' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.s-y-a',
      senses: [{ id: 'sense.siyea.assist', gloss: 'to assist / help / aid', domain: ['rabbinic', 'general'] }],
      forms: [
        { vocalized: 'לְסַיֵּעַ', grammar: 'Pi’el infinitive' },
        { vocalized: 'לְסַיְּעוֹ', grammar: 'to assist him' },
        { vocalized: 'מְסַיֵּעַ', grammar: 'present m. sg.' }
      ],
      rich: {
        core: 'To assist, help, or support someone.',
        biblical: 'Rambam Talmud Torah 2:5: when a class exceeds 25 children (up to 40), an assistant is appointed “לְסַיְּעוֹ בְּלִמּוּדָם”.',
        daily: ['סִיּוּעַ — assistance / aid', 'סִיעַתָּא דִּשְׁמַיָּא — help from Heaven']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.machah': {
      id: 'lex.he.machah',
      language: 'hebrew',
      headword: { vocalized: 'לִמְחוֹת' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.m-ch-h',
      senses: [
        { id: 'sense.machah.protest', gloss: 'to protest / object / prevent', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.machah.erase', gloss: 'to wipe out / erase', domain: ['biblical', 'general'] }
      ],
      forms: [
        { vocalized: 'לִמְחוֹת', grammar: 'Pa’al infinitive' },
        { vocalized: 'מוֹחֶה', grammar: 'present m. sg.' }
      ],
      rich: {
        core: 'To protest or legally object (לִמְחוֹת בְּיָדוֹ); in Biblical Hebrew, to wipe out or erase.',
        biblical: 'Rambam Talmud Torah 2:7: neighbors or a rival teacher cannot protest (“אֵינוֹ יָכוֹל לִמְחוֹת בְּיָדוֹ”) when someone opens a Torah schoolroom.',
        daily: ['מְחָאָה — protest / objection']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.kava': {
      id: 'lex.he.kava',
      language: 'hebrew',
      headword: { vocalized: 'לִקְבֹּעַ' },
      spellings: ['לקבוע'],
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.k-v-a',
      senses: [{ id: 'sense.kava.fix', gloss: 'to fix / establish / set a regular time', domain: ['halachah', 'general'] }],
      forms: [
        { vocalized: 'לִקְבֹּעַ', grammar: 'Pa’al infinitive' },
        { vocalized: 'קוֹבֵעַ', grammar: 'present m. sg.' },
        { vocalized: 'קָבַע', grammar: 'past 3m. sg.' },
        { vocalized: 'קָבְעוּ', grammar: 'past 3pl.' }
      ],
      rich: {
        core: 'To fix firmly, establish, or schedule regular times.',
        biblical: 'Rambam Talmud Torah 1:8: every Jew is obligated “לִקְבֹּעַ לוֹ זְמַן לְתַלְמוּד תּוֹרָה בַּיּוֹם וּבַלַּיְלָה”.',
        daily: ['לִקְבֹּעַ פְּגִישָׁה — to set a meeting', 'קֶבַע — fixed / permanent']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.asak': {
      id: 'lex.he.asak',
      language: 'hebrew',
      headword: { vocalized: 'לַעֲסֹק' },
      spellings: ['לעסוק'],
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.a-s-k',
      senses: [{ id: 'sense.asak.engage', gloss: 'to engage in / occupy oneself with', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'לַעֲסֹק', grammar: 'Pa’al infinitive' },
        { vocalized: 'עוֹסֵק', grammar: 'present m. sg.' },
        { vocalized: 'עוֹסְקִים', grammar: 'present m. pl.' },
        { vocalized: 'עוֹסְקִין', grammar: 'present m. pl. (Rabbinic)' },
        { vocalized: 'יַעֲסֹק', grammar: 'future 3m. sg.' }
      ],
      rich: {
        core: 'To be busy with, engage in, or actively occupy oneself with a pursuit.',
        biblical: 'Rambam Talmud Torah 1:9–10: sages who were woodchoppers still engaged (“עוֹסְקִים”) in Torah day and night.',
        daily: ['עֵסֶק — business', 'עָסוּק — busy']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.shachach': {
      id: 'lex.he.shachach',
      language: 'hebrew',
      headword: { vocalized: 'לִשְׁכֹּחַ' },
      spellings: ['לשכוח'],
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.sh-k-ch',
      senses: [{ id: 'sense.shachach.forget', gloss: 'to forget', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לִשְׁכֹּחַ', grammar: 'Pa’al infinitive' },
        { vocalized: 'שׁוֹכֵחַ', grammar: 'present m. sg.' },
        { vocalized: 'יִשְׁכַּח', grammar: 'future 3m. sg.' },
        { vocalized: 'שָׁכַח', grammar: 'past 3m. sg.' },
        { vocalized: 'מְשַׁכֵּחַ', grammar: 'Pi’el part. (forgets)' }
      ],
      rich: {
        core: 'To forget or lose from memory.',
        biblical: 'Rambam Talmud Torah 1:10: “כָּל זְמַן שֶׁלֹּא יַעֲסֹק בַּלִּמּוּד הוּא שׁוֹכֵחַ” (“whenever one does not study, he forgets”).',
        daily: ['אַל תִּשְׁכַּח — don’t forget', 'שִׁכְחָה — forgetfulness']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.yada': {
      id: 'lex.he.yada',
      language: 'hebrew',
      headword: { vocalized: 'לָדַעַת' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.y-d-a',
      senses: [{ id: 'sense.yada.know', gloss: 'to know / recognize / understand', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לָדַעַת', grammar: 'Pa’al infinitive' },
        { vocalized: 'לֵידַע', grammar: 'Rabbinic infinitive' },
        { vocalized: 'יוֹדֵעַ', grammar: 'present m. sg.' },
        { vocalized: 'יוֹדְעִים', grammar: 'present m. pl.' },
        { vocalized: 'יוֹדְעִין', grammar: 'present m. pl. (Rabbinic)' },
        { vocalized: 'יָדַע', grammar: 'past 3m. sg.' },
        { vocalized: 'יֵדַע', grammar: 'future 3m. sg.' }
      ],
      rich: {
        core: 'To know, understand, or recognize deeply.',
        biblical: 'Deuteronomy 4:39. Opens Rambam Yesodei HaTorah 1:1 (“יְסוֹד הַיְסוֹדוֹת... לֵידַע שֶׁיֵּשׁ שָׁם מָצוּי רִאשׁוֹן”).',
        daily: ['אֲנִי יוֹדֵעַ — I know', 'מַדָּע — knowledge / science']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.daat': {
      id: 'lex.he.daat',
      language: 'hebrew',
      headword: { vocalized: 'דַּעַת' },
      partOfSpeech: 'noun',
      rootId: 'root.y-d-a',
      senses: [
        { id: 'sense.daat.mind', gloss: 'mind / knowledge / intellect / understanding', domain: ['general', 'biblical', 'rabbinic'] },
        { id: 'sense.daat.opinion', gloss: 'opinion / consent / intent', domain: ['halachah', 'general'] }
      ],
      forms: [
        { vocalized: 'דַּעַת', grammar: 'f. sg.' },
        { vocalized: 'דַּעְתּוֹ', grammar: 'his mind / knowledge' },
        { vocalized: 'דַּעְתִּי', grammar: 'my mind / understanding' },
        { vocalized: 'דַּעְתָּן', grammar: 'their mind' }
      ],
      rich: {
        core: 'Mind, knowledge, understanding, or opinion (derived from root י–ד–ע).',
        biblical: 'Talmud Torah 1:5: “אֵין דַּעְתּוֹ פְּנוּיָה לִלְמֹד” (his mind is not free to study).',
        daily: ['שִׁקּוּל דַּעַת — sound judgment', 'גְּנֵבַת דַּעַת — deception / misleading']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hevin': {
      id: 'lex.he.hevin',
      language: 'hebrew',
      headword: { vocalized: 'לְהָבִין' },
      partOfSpeech: 'verb',
      binyan: 'hifil',
      rootId: 'root.b-y-n',
      senses: [{ id: 'sense.hevin.understand', gloss: 'to understand / discern / comprehend', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'לְהָבִין', grammar: 'Hif’il infinitive' },
        { vocalized: 'מֵבִין', grammar: 'present m. sg.' },
        { vocalized: 'הֵבִין', grammar: 'past 3m. sg.' },
        { vocalized: 'הֵבִינוּ', grammar: 'past 3pl.' },
        { vocalized: 'יָבִין', grammar: 'future 3m. sg.' },
        { vocalized: 'יָבִינוּ', grammar: 'future 3pl.' }
      ],
      rich: {
        core: 'To understand, discern, or deduce deeply (Hif’il of ב–י–ן).',
        biblical: '1 Kings 3:9. Rambam Talmud Torah 1:11–12 defines Gemara as “לְהָבִין דָּבָר מִתּוֹךְ דָּבָר”.',
        daily: ['הֵבַנְתִּי — I understand', 'הֲבָנָה — comprehension']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.shilesh': {
      id: 'lex.he.shilesh',
      language: 'hebrew',
      headword: { vocalized: 'לְשַׁלֵּשׁ' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.sh-l-sh',
      senses: [
        { id: 'sense.shilesh.thirds', gloss: 'to divide into three equal parts (thirds)', domain: ['halachah', 'rabbinic'] },
        { id: 'sense.shilesh.thirdtime', gloss: 'to do a third time / repeat three times', domain: ['rabbinic'] }
      ],
      forms: [
        { vocalized: 'לְשַׁלֵּשׁ', grammar: 'Pi’el infinitive' },
        { vocalized: 'יְשַׁלֵּשׁ', grammar: 'future 3m. sg.' }
      ],
      rich: {
        core: 'To divide into thirds, or to repeat a third time (Pi’el of שׁ–ל–שׁ).',
        biblical: 'Rambam Talmud Torah 1:11: “חַיָּב לְשַׁלֵּשׁ אֶת זְמַן לְמִידָתוֹ” (one must divide his study time into thirds: Written Torah, Oral Torah, and Gemara).',
        daily: ['שְׁלִישׁ — one third']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.gemara': {
      id: 'lex.he.gemara',
      language: 'aramaic',
      headword: { vocalized: 'גְּמָרָא' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.gemara.talmud', gloss: 'Gemara / deep analytical Talmudic reasoning', domain: ['rabbinic', 'halachah'] }],
      forms: [{ vocalized: 'גְּמָרָא', grammar: 'f. sg. (Aram.)' }],
      rich: {
        core: 'Aramaic term for received tradition and analytical reasoning — deducing one matter from another and comparing cases (Rambam Talmud Torah 1:11).',
        biblical: 'Aramaic (from ג–מ–ר, to complete/learn thoroughly).',
        daily: ['דַּף גְּמָרָא — a page of Talmud']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.chinam': {
      id: 'lex.he.chinam',
      language: 'hebrew',
      headword: { vocalized: 'חִנָּם' },
      partOfSpeech: 'adv',
      rootId: null,
      senses: [
        { id: 'sense.chinam.free', gloss: 'for free / without payment', domain: ['general', 'halachah'] },
        { id: 'sense.chinam.vain', gloss: 'without cause / in vain', domain: ['biblical', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'חִנָּם', grammar: 'adverb' },
        { vocalized: 'בְּחִנָּם', grammar: 'for free / without charge' }
      ],
      rich: {
        core: 'For free (without payment), or without cause (e.g., שִׂנְאַת חִנָּם, baseless hatred).',
        biblical: 'Rambam Talmud Torah 1:7: “מָה אֲנִי בְּחִנָּם לָמַדְתִּי אַף אַתֶּם בְּחִנָּם לְמַדְתֶּם מִמֶּנִּי”.',
        daily: ['כְּנִיסָה בְּחִנָּם — free admission']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.kadam': {
      id: 'lex.he.kadam',
      language: 'hebrew',
      headword: { vocalized: 'לִקְדֹּם' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.k-d-m',
      senses: [{ id: 'sense.kadam.precede', gloss: 'to precede / take precedence over', domain: ['halachah', 'general'] }],
      forms: [
        { vocalized: 'קוֹדֵם', grammar: 'present m. sg. (takes precedence)' },
        { vocalized: 'קוֹדֶמֶת', grammar: 'present f. sg.' },
        { vocalized: 'קֹדֶם', grammar: 'adv./prep. (before / earlier)' }
      ],
      rich: {
        core: 'To come before or take halachic precedence over something else.',
        biblical: 'Rambam Talmud Torah 1:3: “הַתַּלְמוּד קוֹדֵם לַמַּעֲשֶׂה” (study precedes action).',
        daily: ['קוֹדֶם כֹּל — first of all']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Core Reviewed Vocabulary: Birkat HaMazon (4 Blessings) ---
    'lex.he.zan': {
      id: 'lex.he.zan',
      language: 'hebrew',
      headword: { vocalized: 'לָזוּן' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.z-w-n',
      senses: [{ id: 'sense.zan.nourish', gloss: 'to nourish / feed / sustain', domain: ['liturgy', 'rabbinic'] }],
      forms: [
        { vocalized: 'זָן', grammar: 'present m. sg. (nourishes)' },
        { vocalized: 'הַזָּן', grammar: 'Who nourishes (the Nourisher)' },
        { vocalized: 'זוּנֵנוּ', grammar: 'imperative + us (nourish us!)' }
      ],
      rich: {
        core: 'To nourish, feed, and provide daily sustenance.',
        biblical: 'Opens the first blessing of Birkat HaMazon: “הָאֵל הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ”.',
        daily: ['מָזוֹן — food / sustenance', 'תְּזוּנָה — nutrition']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.mazon': {
      id: 'lex.he.mazon',
      language: 'hebrew',
      headword: { vocalized: 'מָזוֹן' },
      partOfSpeech: 'noun',
      rootId: 'root.z-w-n',
      senses: [{ id: 'sense.mazon.food', gloss: 'food / sustenance / nourishment', domain: ['general', 'liturgy'] }],
      forms: [
        { vocalized: 'מָזוֹן', grammar: 'm. sg.' },
        { vocalized: 'הַמָּזוֹן', grammar: 'the food / sustenance' },
        { vocalized: 'מְזוֹנוֹת', grammar: 'pl. (grains / sustenance)' }
      ],
      rich: {
        core: 'Food, nourishment, and physical sustenance (from root ז–ו–ן).',
        biblical: 'Genesis 45:23. Central word of בִּרְכַּת הַמָּזוֹן (Grace After Meals).',
        daily: ['בִּרְכַּת הַמָּזוֹן — Grace After Meals', 'בּוֹרֵא מִינֵי מְזוֹנוֹת — blessing over grain foods']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.parnes': {
      id: 'lex.he.parnes',
      language: 'hebrew',
      headword: { vocalized: 'לְפַרְנֵס' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.p-r-n-s',
      senses: [{ id: 'sense.parnes.sustain', gloss: 'to sustain / support / provide livelihood', domain: ['liturgy', 'general'] }],
      forms: [
        { vocalized: 'מְפַרְנֵס', grammar: 'present m. sg.' },
        { vocalized: 'פַּרְנְסֵנוּ', grammar: 'imperative + us (sustain us!)' },
        { vocalized: 'מִתְפַּרְנֵס', grammar: 'Hitpa’el part. (supports himself / earns livelihood)' },
        { vocalized: 'יִתְפַּרְנֵס', grammar: 'Hitpa’el future 3m. sg.' }
      ],
      rich: {
        core: 'To sustain, support financially, or provide a livelihood (quadriliteral root פ–ר–נ–ס).',
        biblical: 'Birkat HaMazon: “אֵל זָן וּמְפַרְנֵס לַכֹּל”; Rambam Talmud Torah 1:8 & 3:10 (“מִתְפַּרְנֵס מִמַּעֲשֵׂה יָדָיו”).',
        daily: ['פַּרְנָסָה — livelihood / income']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hodah': {
      id: 'lex.he.hodah',
      language: 'hebrew',
      headword: { vocalized: 'לְהוֹדוֹת' },
      partOfSpeech: 'verb',
      binyan: 'hifil',
      rootId: 'root.y-d-h',
      senses: [
        { id: 'sense.hodah.thank', gloss: 'to thank / give thanks / praise', domain: ['general', 'liturgy'] },
        { id: 'sense.hodah.admit', gloss: 'to acknowledge / admit / confess', domain: ['halachah', 'general'] }
      ],
      forms: [
        { vocalized: 'לְהוֹדוֹת', grammar: 'Hif’il infinitive' },
        { vocalized: 'נוֹדֶה', grammar: 'future 1pl. (we thank)' },
        { vocalized: 'מוֹדִים', grammar: 'present m. pl. (we thank)' },
        { vocalized: 'מוֹדֶה', grammar: 'present m. sg. (thanks / admits)' }
      ],
      rich: {
        core: 'To give thanks or acknowledge truth (Hif’il of י–ד–ה). In Hebrew, thanking and acknowledging share one root!',
        biblical: 'Psalms 107:1 (“הוֹדוּ לַה׳ כִּי טוֹב”). Opens the 2nd blessing of Birkat HaMazon: “נוֹדֶה לְךָ ה׳ אֱלֹהֵינוּ”.',
        daily: ['תּוֹדָה רַבָּה — thank you very much', 'מוֹדֶה אֲנִי — morning thanksgiving prayer']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.richem': {
      id: 'lex.he.richem',
      language: 'hebrew',
      headword: { vocalized: 'לְרַחֵם' },
      partOfSpeech: 'verb',
      binyan: 'piel',
      rootId: 'root.r-ch-m',
      senses: [{ id: 'sense.richem.mercy', gloss: 'to have mercy / show compassion', domain: ['general', 'liturgy', 'biblical'] }],
      forms: [
        { vocalized: 'לְרַחֵם', grammar: 'Pi’el infinitive' },
        { vocalized: 'רַחֵם', grammar: 'imperative m. sg. (have mercy!)' }
      ],
      rich: {
        core: 'To have mercy or deep maternal compassion (same root as רֶחֶם, womb).',
        biblical: 'Opens the 3rd blessing of Birkat HaMazon: “רַחֵם ה׳ אֱלֹהֵינוּ עָלֵינוּ”.',
        daily: ['רַחֲמִים — mercy / compassion', 'רַחֲמָן — merciful']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.rachamim': {
      id: 'lex.he.rachamim',
      language: 'hebrew',
      headword: { vocalized: 'רַחֲמִים' },
      partOfSpeech: 'noun',
      rootId: 'root.r-ch-m',
      senses: [{ id: 'sense.rachamim.mercy', gloss: 'mercy / compassion', domain: ['general', 'liturgy'] }],
      forms: [
        { vocalized: 'רַחֲמִים', grammar: 'm. pl.' },
        { vocalized: 'רַחֲמָיו', grammar: 'His mercy' }
      ],
      rich: {
        core: 'Mercy, tender compassion, and Divine clemency.',
        biblical: 'Birkat HaMazon: “בְּחֵן בְּחֶסֶד בְּרֶוַח וּבְרַחֲמִים רַבִּים”; “בּוֹנֶה בְּרַחֲמָיו יְרוּשָׁלָיִם”.',
        daily: ['בְּרַחֲמִים רַבִּים — with abundant mercy']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.heitiv': {
      id: 'lex.he.heitiv',
      language: 'hebrew',
      headword: { vocalized: 'לְהֵיטִיב' },
      partOfSpeech: 'verb',
      binyan: 'hifil',
      rootId: 'root.y-t-v',
      senses: [{ id: 'sense.heitiv.dogood', gloss: 'to do good / bestow kindness / improve', domain: ['liturgy', 'biblical', 'general'] }],
      forms: [
        { vocalized: 'לְהֵיטִיב', grammar: 'Hif’il infinitive' },
        { vocalized: 'הֵיטִיב', grammar: 'past 3m. sg. (has done good)' },
        { vocalized: 'מֵטִיב', grammar: 'present m. sg. (does good)' },
        { vocalized: 'הַמֵּטִיב', grammar: 'Who does good' },
        { vocalized: 'יֵיטִיב', grammar: 'future 3m. sg. (will do good)' }
      ],
      rich: {
        core: 'To do good, bestow goodness, or improve (Hif’il of י–ט–ב).',
        biblical: 'Birkat HaMazon 4th blessing: “הוּא הֵיטִיב, הוּא מֵטִיב, הוּא יֵיטִיב לָנוּ” (past, present, and future).',
        daily: ['הַטּוֹב וְהַמֵּטִיב — Who is good and does good']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.gamal': {
      id: 'lex.he.gamal',
      language: 'hebrew',
      headword: { vocalized: 'לִגְמֹל' },
      partOfSpeech: 'verb',
      binyan: 'paal',
      rootId: 'root.g-m-l',
      senses: [{ id: 'sense.gamal.bestow', gloss: 'to bestow kindness / repay / deal bountifully', domain: ['liturgy', 'biblical'] }],
      forms: [
        { vocalized: 'לִגְמֹל', grammar: 'Pa’al infinitive' },
        { vocalized: 'גְּמָלָנוּ', grammar: 'past 3m. sg. + us (has bestowed on us)' },
        { vocalized: 'גּוֹמְלֵנוּ', grammar: 'present m. sg. + us (bestows on us)' },
        { vocalized: 'יִגְמְלֵנוּ', grammar: 'future 3m. sg. + us (will bestow on us)' }
      ],
      rich: {
        core: 'To bestow kindness freely or repay a deed (Pa’al of ג–מ–ל).',
        biblical: 'Birkat HaMazon 4th blessing: “הוּא גְמָלָנוּ, הוּא גוֹמְלֵנוּ, הוּא יִגְמְלֵנוּ לָעַד”.',
        daily: ['גְּמִילוּת חֲסָדִים — acts of loving-kindness']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.barukh': {
      id: 'lex.he.barukh',
      language: 'hebrew',
      headword: { vocalized: 'בָּרוּךְ' },
      partOfSpeech: 'adj',
      rootId: 'root.b-r-k',
      senses: [{ id: 'sense.barukh.blessed', gloss: 'blessed / source of blessing', domain: ['liturgy', 'biblical', 'general'] }],
      forms: [
        { vocalized: 'בָּרוּךְ', grammar: 'm. sg.' },
        { vocalized: 'בְּרוּכָה', grammar: 'f. sg.' }
      ],
      rich: {
        core: 'Blessed — in blessings addressed to God, acknowledging Him as the infinite Source of all blessing.',
        biblical: 'Opens every berachah: “בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם”.',
        daily: ['בָּרוּךְ הַבָּא — welcome!', 'בָּרוּךְ הַשֵּׁם — thank God']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Core Reviewed Vocabulary: Mesillat Yesharim Ch. 1 ---
    'lex.he.yesod': {
      id: 'lex.he.yesod',
      language: 'hebrew',
      headword: { vocalized: 'יְסוֹד' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.yesod.foundation', gloss: 'foundation / fundamental principle / base', domain: ['general', 'rabbinic'] }],
      forms: [
        { vocalized: 'יְסוֹד', grammar: 'm. sg.' },
        { vocalized: 'יְסוֹדוֹת', grammar: 'm. pl.' },
        { vocalized: 'יְסוֹדָם', grammar: 'their foundation' }
      ],
      rich: {
        core: 'Foundation, base, or foundational principle.',
        biblical: 'Opens both Mesillat Yesharim Ch. 1 (“יְסוֹד הַחֲסִידוּת”) and Rambam Yesodei HaTorah 1:1 (“יְסוֹד הַיְסוֹדוֹת”).',
        daily: ['בֵּית סֵפֶר יְסוֹדִי — elementary school']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.hitaneg': {
      id: 'lex.he.hitaneg',
      language: 'hebrew',
      headword: { vocalized: 'לְהִתְעַנֵּג' },
      partOfSpeech: 'verb',
      binyan: 'hitpael',
      rootId: 'root.a-n-g',
      senses: [{ id: 'sense.hitaneg.delight', gloss: 'to delight in / take deep spiritual pleasure in', domain: ['biblical', 'mussar'] }],
      forms: [{ vocalized: 'לְהִתְעַנֵּג', grammar: 'Hitpa’el infinitive' }],
      rich: {
        core: 'To delight oneself deeply and experience spiritual joy (Hitpa’el of ע–נ–ג).',
        biblical: 'Psalms 37:4 (“וְהִתְעַנַּג עַל ה׳”). Mesillat Yesharim Ch. 1: man was created solely “לְהִתְעַנֵּג עַל ה׳”.',
        daily: ['תַּעֲנוּג — delight / pleasure', 'עֹנֶג שַׁבָּת — Shabbat delight']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.taanug': {
      id: 'lex.he.taanug',
      language: 'hebrew',
      headword: { vocalized: 'תַּעֲנוּג' },
      partOfSpeech: 'noun',
      rootId: 'root.a-n-g',
      senses: [{ id: 'sense.taanug.delight', gloss: 'delight / deep pleasure / enjoyment', domain: ['general', 'mussar'] }],
      forms: [
        { vocalized: 'תַּעֲנוּג', grammar: 'm. sg.' },
        { vocalized: 'תַּעֲנוּגֵי', grammar: 'construct pl. (pleasures of)' }
      ],
      rich: {
        core: 'Delight, pleasure, or spiritual bliss.',
        biblical: 'Mesillat Yesharim Ch. 1: “שֶׁזֶּהוּ הַתַּעֲנוּג הָאֲמִתִּי” (true delight is basking in God’s Presence).',
        daily: ['תַּעֲנוּג גָּדוֹל — a great pleasure']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.takhlit': {
      id: 'lex.he.takhlit',
      language: 'hebrew',
      headword: { vocalized: 'תַּכְלִית' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.takhlit.purpose', gloss: 'purpose / ultimate goal / end', domain: ['mussar', 'general'] },
        { id: 'sense.takhlit.limit', gloss: 'limit / utmost end', domain: ['biblical', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'תַּכְלִית', grammar: 'f. sg.' }],
      rich: {
        core: 'Ultimate goal, purpose, or furthest limit.',
        biblical: 'Job 11:7; Mesillat Yesharim Ch. 1: mitzvot are the means leading man “לַתַּכְלִית הַזֶּה” (to this ultimate purpose).',
        daily: ['מָה הַתַּכְלִית? — what is the ultimate purpose?']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.devekut': {
      id: 'lex.he.devekut',
      language: 'hebrew',
      headword: { vocalized: 'דְּבֵקוּת' },
      partOfSpeech: 'noun',
      rootId: 'root.d-v-k',
      senses: [{ id: 'sense.devekut.closeness', gloss: 'cleaving / closeness / spiritual attachment to God', domain: ['mussar', 'rabbinic'] }],
      forms: [{ vocalized: 'דְּבֵקוּת', grammar: 'f. sg.' }],
      rich: {
        core: 'Deep spiritual attachment, devotion, and closeness to God (from ד–ב–ק, to cling/adhere).',
        biblical: 'Rooted in Deut. 11:22 (“וּלְדָבְקָה בוֹ”). Mesillat Yesharim Ch. 1 concludes: “הַשְּׁלֵמוּת הָאֲמִתִּי הוּא רַק הַדְּבֵקוּת בּוֹ יִתְבָּרַךְ”.',
        daily: ['דְּבֵקוּת בַּמַּטָּרָה — perseverance / devotion to a goal']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.shelemut': {
      id: 'lex.he.shelemut',
      language: 'hebrew',
      headword: { vocalized: 'שְׁלֵמוּת' },
      partOfSpeech: 'noun',
      rootId: 'root.sh-l-m',
      senses: [{ id: 'sense.shelemut.perfection', gloss: 'perfection / wholeness / completeness', domain: ['mussar', 'general'] }],
      forms: [{ vocalized: 'שְׁלֵמוּת', grammar: 'f. sg.' }],
      rich: {
        core: 'Wholeness, spiritual perfection, or completeness (from שׁ–ל–ם).',
        biblical: 'Mesillat Yesharim Ch. 1: “הַשְּׁלֵמוּת הָאֲמִתִּי הוּא רַק הַדְּבֵקוּת בּוֹ”.',
        daily: ['בִּשְׁלֵמוּת — completely / in full']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.emtzaim': {
      id: 'lex.he.emtzaim',
      language: 'hebrew',
      headword: { vocalized: 'אֶמְצָעִי' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.emtzai.means', gloss: 'means / instrument / method (to a goal)', domain: ['mussar', 'general'] },
        { id: 'sense.emtzai.middle', gloss: 'middle / intermediate (adj.)', domain: ['general', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'אֶמְצָעִי', grammar: 'm. sg.' },
        { vocalized: 'אֶמְצָעִים', grammar: 'm. pl. (means / tools)' },
        { vocalized: 'הָאֶמְצָעִים', grammar: 'the means' }
      ],
      rich: {
        core: 'A means or tool leading toward a goal; as an adjective, “middle / intermediate.”',
        biblical: 'Mesillat Yesharim Ch. 1: “וְהָאֶמְצָעִים הַמַּגִּיעִים אֶת הָאָדָם לַתַּכְלִית הַזֶּה הֵם הַמִּצְווֹת”.',
        daily: ['אֶמְצָעֵי תִּקְשֹׁרֶת — communications media']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },

    // --- Hebrew vs. Aramaic Disambiguation Core (Spec Invariant #12 & Golden Test #17) ---
    'lex.he.bar.pure': {
      id: 'lex.he.bar.pure',
      language: 'hebrew',
      headword: { vocalized: 'בַּר' },
      partOfSpeech: 'adj',
      rootId: null,
      senses: [
        { id: 'sense.bar.pure', gloss: 'pure / clear / sincere (e.g., בַּר לֵבָב)', domain: ['biblical', 'mussar'] },
        { id: 'sense.bar.grain', gloss: 'grain / wild / open field', domain: ['biblical', 'general'] }
      ],
      forms: [
        { vocalized: 'בַּר', grammar: 'm. sg. (Hebrew: pure / grain / wild)' },
        { vocalized: 'בָּרוֹ', grammar: 'his exterior / outside (in תּוֹכוֹ כְּבָרוֹ)' }
      ],
      rich: {
        core: 'In Hebrew: pure/clear (בַּר לֵבָב = pure of heart), grain (Genesis 41:35), or open field/wild. Distinct from Aramaic בַּר (“son of”).',
        biblical: 'Psalms 24:4 (“נְקִי כַפַּיִם וּבַר לֵבָב”); Genesis 41:35 (“וְיִצְבְּרוּ בָר”).',
        daily: ['בַּר לֵבָב — pure-hearted', 'פֶּרַח בַּר — wildflower']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.bar.son': {
      id: 'lex.arc.bar.son',
      language: 'aramaic',
      headword: { vocalized: 'בַּר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.arc.bar.son', gloss: 'son of / person of (Aramaic, e.g., בַּר מִצְוָה)', domain: ['aramaic', 'rabbinic'] },
        { id: 'sense.arc.bar.outside', gloss: 'outside / external (Aramaic: לְבַר)', domain: ['aramaic', 'rabbinic'] }
      ],
      forms: [
        { vocalized: 'בַּר', grammar: 'm. sg. (Aram.: son of / outside)' },
        { vocalized: 'בְּרֵיהּ', grammar: 'his son (Aram.)' }
      ],
      rich: {
        core: 'Aramaic counterpart of Hebrew בֵּן (“son / child / one subject to”) — e.g., בַּר מִצְוָה, בַּר דַּעַת, רַבִּי שִׁמְעוֹן בַּר יוֹחָאי.',
        biblical: 'Standard in Talmud, Targum, Zohar, and Rabbinic names; distinct from Hebrew בַּר (“pure / grain”).',
        daily: ['בַּר מִצְוָה — Bar Mitzvah', 'בַּר סַמְכָא — recognized authority']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.he.mar.bitter': {
      id: 'lex.he.mar.bitter',
      language: 'hebrew',
      headword: { vocalized: 'מַר' },
      partOfSpeech: 'adj',
      rootId: null,
      senses: [{ id: 'sense.mar.bitter', gloss: 'bitter / sorrowful / sharp', domain: ['general', 'biblical'] }],
      forms: [
        { vocalized: 'מַר', grammar: 'm. sg. (Hebrew: bitter)' },
        { vocalized: 'מָר', grammar: 'm. sg. (pausal: bitter)' },
        { vocalized: 'מָרָה', grammar: 'f. sg.' },
        { vocalized: 'מָרוֹר', grammar: 'bitter herbs (maror)' }
      ],
      rich: {
        core: 'In Hebrew: bitter or grievous (distinct from Aramaic מָר “master / sir / Rabbi”).',
        biblical: 'Exodus 15:23 (“מָרִים הֵם”); Ruth 1:20.',
        daily: ['קָפֶה מַר — bitter coffee', 'מָרוֹר — bitter herbs']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.mar.master': {
      id: 'lex.arc.mar.master',
      language: 'aramaic',
      headword: { vocalized: 'מָר' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.arc.mar.master', gloss: 'master / sir / Rabbi / Mar (Aramaic title)', domain: ['aramaic', 'rabbinic', 'general'] }],
      forms: [
        { vocalized: 'מָר', grammar: 'm. sg. (Aram.: master / sir)' },
        { vocalized: 'מַר', grammar: 'm. sg. (title: Mr. / Master)' },
        { vocalized: 'מָרַן', grammar: 'our Master (Maran)' },
        { vocalized: 'מָרֵיהּ', grammar: 'its master / owner (Aram.)' }
      ],
      rich: {
        core: 'Aramaic title meaning “master / lord / Rabbi” (also Modern Hebrew “Mr.”; מָרַן = “our Master”, famously Rabbi Yosef Karo). Distinct from Hebrew מַר (“bitter”).',
        biblical: 'Ubiquitous in Talmudic Aramaic (“אָמַר מָר” = the Master stated).',
        daily: ['מָרַן הַשֻּׁלְחָן עָרוּךְ — Maran, author of the Shulchan Aruch']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.mai': {
      id: 'lex.arc.mai',
      language: 'aramaic',
      headword: { vocalized: 'מַאי' },
      partOfSpeech: 'pronoun',
      rootId: null,
      senses: [{ id: 'sense.arc.mai.what', gloss: 'what? (Aramaic interrogative)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'מַאי', grammar: 'interrogative (Aram.)' }],
      rich: {
        core: 'Talmudic Aramaic for “what?” (contraction of מָה הִיא; e.g., מַאי טַעְמָא = “what is the reason?”).',
        biblical: 'Ubiquitous in Gemara, Rashi, and Rabbinic commentary.',
        daily: ['מַאי נַפְקָא מִנַּהּ — what practical difference does it make?']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.shemaya': {
      id: 'lex.arc.shemaya',
      language: 'aramaic',
      headword: { vocalized: 'שְׁמַיָּא' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.arc.shemaya.heaven', gloss: 'Heaven / the sky (Aramaic emphatic)', domain: ['aramaic', 'rabbinic', 'liturgy'] }],
      forms: [{ vocalized: 'שְׁמַיָּא', grammar: 'm. pl. emphatic (Aram.)' }],
      rich: {
        core: 'Aramaic emphatic form of “Heaven” (Hebrew שָׁמַיִם). Notice final ־ָא is the Aramaic definite ending (“the”), NOT a Hebrew feminine suffix.',
        biblical: 'Daniel 2:18; Kaddish; “סִיעַתָּא דִּשְׁמַיָּא” (“help from Heaven”).',
        daily: ['בְּסִיעַתָּא דִּשְׁמַיָּא (בס״ד) — with the help of Heaven']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.alma': {
      id: 'lex.arc.alma',
      language: 'aramaic',
      headword: { vocalized: 'עָלְמָא' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [
        { id: 'sense.arc.alma.world', gloss: 'the world / everyone (Aramaic: כּוּלֵּי עָלְמָא)', domain: ['aramaic', 'rabbinic', 'liturgy'] },
        { id: 'sense.arc.alma.mere', gloss: 'mere / in general (Aramaic: בְּעָלְמָא)', domain: ['aramaic', 'rabbinic'] }
      ],
      forms: [{ vocalized: 'עָלְמָא', grammar: 'm. sg. emphatic (Aram.)' }],
      rich: {
        core: 'Aramaic for “the world” (Hebrew הָעוֹלָם). Appears in Kaddish (“בְּעָלְמָא”) and Talmudic idioms like כּוּלֵּי עָלְמָא (“everyone agrees”) and בְּעָלְמָא (“merely / in general”).',
        biblical: 'Kaddish & Talmudic Aramaic.',
        daily: ['כּוּלֵּי עָלְמָא — everyone (all opinions)']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.dina': {
      id: 'lex.arc.dina',
      language: 'aramaic',
      headword: { vocalized: 'דִּינָא' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.arc.dina.law', gloss: 'the law / legal ruling / judgment (Aramaic)', domain: ['aramaic', 'halachah'] }],
      forms: [{ vocalized: 'דִּינָא', grammar: 'm. sg. emphatic (Aram.)' }],
      rich: {
        core: 'Aramaic emphatic form of דִּין (“the law / judgment”).',
        biblical: 'Talmudic maxim: “דִּינָא דְּמַלְכוּתָא דִּינָא” (“the law of the land is the law”).',
        daily: ['דִּינָא דְּמַלְכוּתָא דִּינָא — civil law is binding']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.leit': {
      id: 'lex.arc.leit',
      language: 'aramaic',
      headword: { vocalized: 'לֵית' },
      partOfSpeech: 'particle',
      rootId: null,
      senses: [{ id: 'sense.arc.leit.isnot', gloss: 'there is not / is not (Aramaic = Hebrew אֵין)', domain: ['aramaic', 'rabbinic'] }],
      forms: [
        { vocalized: 'לֵית', grammar: 'neg. existential (Aram.)' },
        { vocalized: 'לֵיכָּא', grammar: 'there is not here (Aram.: לֵית + הָכָא)' }
      ],
      rich: {
        core: 'Aramaic negative existential “there is not” (contraction of לָא אִית, equivalent to Hebrew אֵין).',
        biblical: 'Talmud & Zohar: “לֵית אֲתַר פָּנוּי מִנֵּיהּ” (“no place is devoid of Him”).',
        daily: ['לֵית מַאן דְּפָלִיג — no one disagrees']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.it': {
      id: 'lex.arc.it',
      language: 'aramaic',
      headword: { vocalized: 'אִית' },
      partOfSpeech: 'particle',
      rootId: null,
      senses: [{ id: 'sense.arc.it.thereis', gloss: 'there is / exists (Aramaic = Hebrew יֵשׁ)', domain: ['aramaic', 'rabbinic'] }],
      forms: [
        { vocalized: 'אִית', grammar: 'existential (Aram.)' },
        { vocalized: 'אִיכָּא', grammar: 'there is here (Aram.: אִית + הָכָא)' }
      ],
      rich: {
        core: 'Aramaic existential “there is / exists” (equivalent to Hebrew יֵשׁ; אִיכָּא = “there is”).',
        biblical: 'Ubiquitous in Talmudic Aramaic.',
        daily: ['אִיכָּא לְמֵימַר — one could say']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.hacha': {
      id: 'lex.arc.hacha',
      language: 'aramaic',
      headword: { vocalized: 'הָכָא' },
      partOfSpeech: 'adv',
      rootId: null,
      senses: [{ id: 'sense.arc.hacha.here', gloss: 'here / in this case (Aramaic = Hebrew כָּאן)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'הָכָא', grammar: 'adverb (Aram.)' }],
      rich: {
        core: 'Talmudic Aramaic for “here / in our case” (paired with הָתָם “there”).',
        biblical: 'Ubiquitous in Gemara & Rashi (“הָכָא בְּמַאי עָסְקִינַן” = “what case are we dealing with here?”).',
        daily: ['הָכָא וְהָתָם — here and there']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.hatam': {
      id: 'lex.arc.hatam',
      language: 'aramaic',
      headword: { vocalized: 'הָתָם' },
      partOfSpeech: 'adv',
      rootId: null,
      senses: [{ id: 'sense.arc.hatam.there', gloss: 'there / in that other case (Aramaic = Hebrew שָׁם)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'הָתָם', grammar: 'adverb (Aram.)' }],
      rich: {
        core: 'Talmudic Aramaic for “there / in that case” (contrasted with הָכָא “here”).',
        biblical: 'Ubiquitous in Gemara & Rashi.',
        daily: ['הָתָם — there']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    },
    'lex.arc.bei': {
      id: 'lex.arc.bei',
      language: 'aramaic',
      headword: { vocalized: 'בֵּי' },
      partOfSpeech: 'noun',
      rootId: null,
      senses: [{ id: 'sense.arc.bei.house', gloss: 'house of / academy of (Aramaic = Hebrew בֵּית)', domain: ['aramaic', 'rabbinic'] }],
      forms: [{ vocalized: 'בֵּי', grammar: 'construct (Aram.: house of — tzere, distinct from Hebrew בִּי “in me”!)' }],
      rich: {
        core: 'Aramaic construct for “house of / academy of” (e.g., בֵּי מִדְרָשָׁא = study hall, דְּבֵי רַב = of the academy). Distinct from Hebrew בִּי (“in me”).',
        biblical: 'Ubiquitous in Gemara and Rabbinic commentary.',
        daily: ['בֵּי מִדְרָשָׁא — study hall (Beit Midrash)']
      },
      provenance: { source: 'curated-adult-core', status: 'reviewed' }
    }
  };

  // 3. ABBREVIATIONS (geresh / gershayim — checked BEFORE general clitic peeling!)
  const ADULT_ABBREVIATIONS = {
    'abbr.hashem': { id: 'abbr.hashem', headword: 'ה׳', expansion: 'הַשֵּׁם (שֵׁם ה׳)', gloss: 'Hashem (God’s Name)', variants: ['ה\''], status: 'reviewed' },
    'abbr.vechu': { id: 'abbr.vechu', headword: 'וְכוּ׳', expansion: 'וְכוּלֵּי (Aramaic: and all the rest)', gloss: 'etc. / and so forth', variants: ['וכו׳', 'וְכוּ\''], status: 'reviewed' },
    'abbr.vego': { id: 'abbr.vego', headword: 'וְגוֹ׳', expansion: 'וְגוֹמֵר (and finish the verse)', gloss: 'etc. / and so the verse continues', variants: ['וגו׳'], status: 'reviewed' },
    'abbr.rashi': { id: 'abbr.rashi', headword: 'רַשִׁ״י', expansion: 'רַבֵּנוּ שְׁלֹמֹה יִצְחָקִי', gloss: 'Rashi (Rabbi Shlomo Yitzchaki)', variants: ['רש״י'], status: 'reviewed' },
    'abbr.rambam': { id: 'abbr.rambam', headword: 'רַמְבַּ״ם', expansion: 'רַבֵּנוּ מֹשֶׁה בֶּן מַיְמוֹן', gloss: 'Rambam (Maimonides)', variants: ['רמב״ם'], status: 'reviewed' },
    'abbr.ramchal': { id: 'abbr.ramchal', headword: 'רַמְחַ״ל', expansion: 'רַבֵּנוּ מֹשֶׁה חַיִּים לוּצָּאטוֹ', gloss: 'Ramchal (Rabbi Moshe Chaim Luzzatto)', variants: ['רמח״ל'], status: 'reviewed' },
    'abbr.kadosh': { id: 'abbr.kadosh', headword: 'קב״ה', expansion: 'קֻדְשָׁא בְּרִיךְ הוּא', gloss: 'the Holy One, blessed be He', variants: ['קָבָּ״ה'], status: 'reviewed' },
    'abbr.zal': { id: 'abbr.zal', headword: 'זַ״ל', expansion: 'זִכְרוֹנָם לִבְרָכָה', gloss: 'of blessed memory', variants: ['ז״ל'], status: 'reviewed' },
    // Hebrew chapter / halachah numerals (א׳..כ׳) — NOT Kids "Grade 1"!
    'abbr.num.1': { id: 'abbr.num.1', headword: 'א׳', expansion: 'אָלֶף (1)', gloss: '1 (Aleph)', status: 'reviewed' },
    'abbr.num.2': { id: 'abbr.num.2', headword: 'ב׳', expansion: 'בֵּית (2)', gloss: '2 (Bet)', status: 'reviewed' },
    'abbr.num.3': { id: 'abbr.num.3', headword: 'ג׳', expansion: 'גִּימֶל (3)', gloss: '3 (Gimel)', status: 'reviewed' },
    'abbr.num.4': { id: 'abbr.num.4', headword: 'ד׳', expansion: 'דָּלֶת (4)', gloss: '4 (Dalet)', status: 'reviewed' },
    'abbr.num.5': { id: 'abbr.num.5', headword: 'ה׳', expansion: 'הֵא (5) / הַשֵּׁם', gloss: '5 (He) / Hashem', status: 'reviewed' },
    'abbr.num.6': { id: 'abbr.num.6', headword: 'ו׳', expansion: 'וָו (6)', gloss: '6 (Vav)', status: 'reviewed' },
    'abbr.num.7': { id: 'abbr.num.7', headword: 'ז׳', expansion: 'זַיִן (7)', gloss: '7 (Zayin)', status: 'reviewed' },
    'abbr.num.8': { id: 'abbr.num.8', headword: 'ח׳', expansion: 'חֵית (8)', gloss: '8 (Chet)', status: 'reviewed' },
    'abbr.num.9': { id: 'abbr.num.9', headword: 'ט׳', expansion: 'טֵית (9)', gloss: '9 (Tet)', status: 'reviewed' },
    'abbr.num.10': { id: 'abbr.num.10', headword: 'י׳', expansion: 'יוֹד (10)', gloss: '10 (Yod)', status: 'reviewed' },
    'abbr.num.11': { id: 'abbr.num.11', headword: 'יא׳', expansion: '11', gloss: '11 (Yod-Aleph)', status: 'reviewed' },
    'abbr.num.12': { id: 'abbr.num.12', headword: 'יב׳', expansion: '12', gloss: '12 (Yod-Bet)', status: 'reviewed' },
    'abbr.num.13': { id: 'abbr.num.13', headword: 'יג׳', expansion: '13', gloss: '13 (Yod-Gimel)', status: 'reviewed' },
    'abbr.num.14': { id: 'abbr.num.14', headword: 'יד׳', expansion: '14', gloss: '14 (Yod-Dalet)', status: 'reviewed' }
  };

  // Note: avoid duplicate ה׳ colliding with Hashem unless intentional — keep ה׳ strictly Hashem in ABBR, and put 5 only as distinct note in abbr.hashem!
  delete ADULT_ABBREVIATIONS['abbr.num.5'];
  ADULT_ABBREVIATIONS['abbr.hashem'].gloss = 'Hashem (God’s Name); also numeral 5';

  // 4. PHRASES (Curated multi-word idioms & construct chains, with explicit allowedLeadingClitics!)
  const ADULT_PHRASES = {
    'phrase.al-gabei': {
      id: 'phrase.al-gabei',
      headword: 'עַל גַּבֵּי',
      gloss: 'on top of / over / upon',
      literal: 'upon the back/surface of',
      allowedLeadingClitics: ['ו', 'ש'],
      notes: 'Standard Rabbinic preposition meaning directly on top of or spanning over (e.g., a bridge over a river).',
      status: 'reviewed'
    },
    'phrase.binyan-bari': {
      id: 'phrase.binyan-bari',
      headword: 'בִּנְיָן בָּרִיא',
      gloss: 'a sturdy / solidly built structure (bridge)',
      literal: 'a sound/strong construction',
      allowedLeadingClitics: ['ו', 'ש'],
      notes: 'In Rambam Talmud Torah 2:6, refers to a solid bridge over a river that is not likely to collapse.',
      status: 'reviewed'
    },
    'phrase.al-pi': {
      id: 'phrase.al-pi',
      headword: 'עַל פִּי',
      variants: ['עַל־פִּי'],
      gloss: 'according to / by / through',
      literal: 'upon the mouth of',
      allowedLeadingClitics: ['ו', 'ש'],
      notes: 'One of the most frequent Rabbinic prepositional phrases (e.g., עַל פִּי מְתַרְגֵּם).',
      status: 'reviewed'
    },
    'phrase.behevel-pihem': {
      id: 'phrase.behevel-pihem',
      headword: 'בְּהֶבֶל פִּיהֶם',
      variants: ['הֶבֶל פִּיהֶם'],
      gloss: 'by the breath of their mouths (pure Torah study)',
      literal: 'in the breath/vapor of their mouth',
      allowedLeadingClitics: ['ו', 'ש'],
      notes: 'Shabbat 119b & Rambam Talmud Torah 2:1: the world endures only by the pure, sinless breath of schoolchildren studying Torah.',
      status: 'reviewed'
    },
    'phrase.tinokot-beit-rabban': {
      id: 'phrase.tinokot-beit-rabban',
      headword: 'תִּינוֹקוֹת שֶׁל בֵּית רַבָּן',
      gloss: 'schoolchildren (young Torah students)',
      literal: 'children of the house of their teacher',
      allowedLeadingClitics: ['ו', 'ש', 'ה'],
      notes: 'Classical Talmudic phrase for young elementary Torah students.',
      status: 'reviewed'
    },
    'phrase.genevat-daat': {
      id: 'phrase.genevat-daat',
      headword: 'גְּנֵבַת דַּעַת',
      gloss: 'misleading / deceiving someone’s mind',
      literal: 'stealing of knowledge/mind',
      allowedLeadingClitics: ['ו', 'ש', 'ב', 'ל', 'מ'],
      notes: 'Halachic prohibition against creating a false impression (Rambam De’ot 2:6).',
      status: 'reviewed'
    },
    'phrase.tocho-kevaro': {
      id: 'phrase.tocho-kevaro',
      headword: 'תּוֹכוֹ כְּבָרוֹ',
      gloss: 'his inner self matches his outward appearance',
      literal: 'his inside like his outside',
      allowedLeadingClitics: ['ו', 'ש'],
      notes: 'Complete personal integrity (Rambam De’ot 2:6).',
      status: 'reviewed'
    },
    'phrase.af-al-pi-ken': {
      id: 'phrase.af-al-pi-ken',
      headword: 'אַף עַל פִּי כֵן',
      gloss: 'nevertheless / even so',
      literal: 'even upon the mouth of thus',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.af-al-pi': {
      id: 'phrase.af-al-pi',
      headword: 'אַף עַל פִּי',
      gloss: 'even though / although',
      literal: 'even upon the mouth of',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.ela-im-ken': {
      id: 'phrase.ela-im-ken',
      headword: 'אֶלָּא אִם כֵּן',
      gloss: 'unless / except if',
      literal: 'except if thus',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.lifnim-mishurat-hadin': {
      id: 'phrase.lifnim-mishurat-hadin',
      headword: 'לִפְנִים מִשּׁוּרַת הַדִּין',
      gloss: 'beyond the strict letter of the law',
      literal: 'inside the line of the law',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.hakadosh-baruch-hu': {
      id: 'phrase.hakadosh-baruch-hu',
      headword: 'הַקָּדוֹשׁ בָּרוּךְ הוּא',
      gloss: 'the Holy One, blessed be He',
      literal: 'the Holy One, blessed is He',
      allowedLeadingClitics: ['ו', 'ש', 'ל'],
      status: 'reviewed'
    },
    'phrase.torah-shebeal-peh': {
      id: 'phrase.torah-shebeal-peh',
      headword: 'תּוֹרָה שֶׁבְּעַל פֶּה',
      gloss: 'the Oral Torah',
      literal: 'Torah that is upon the mouth',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.torah-shebikhtav': {
      id: 'phrase.torah-shebikhtav',
      headword: 'תּוֹרָה שֶׁבִּכְתָב',
      gloss: 'the Written Torah',
      literal: 'Torah that is in writing',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.talmud-torah': {
      id: 'phrase.talmud-torah',
      headword: 'תַּלְמוּד תּוֹרָה',
      gloss: 'Torah study',
      literal: 'learning of Torah',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.talmid-chacham': {
      id: 'phrase.talmid-chacham',
      headword: 'תַּלְמִיד חָכָם',
      variants: ['תַּלְמִידֵי חֲכָמִים'],
      gloss: 'a Torah scholar / Torah scholars',
      literal: 'disciple of a wise person',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ', 'ה', 'ש'],
      status: 'reviewed'
    },
    'phrase.beit-hamidrash': {
      id: 'phrase.beit-hamidrash',
      headword: 'בֵּית הַמִּדְרָשׁ',
      gloss: 'the study hall (Beit Midrash)',
      literal: 'house of study/exposition',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.beit-hamikdash': {
      id: 'phrase.beit-hamikdash',
      headword: 'בֵּית הַמִּקְדָּשׁ',
      gloss: 'the Holy Temple',
      literal: 'house of the sanctuary',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.beit-din': {
      id: 'phrase.beit-din',
      headword: 'בֵּית דִּין',
      gloss: 'rabbinical court (Beit Din)',
      literal: 'house of judgment',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.olam-haba': {
      id: 'phrase.olam-haba',
      headword: 'הָעוֹלָם הַבָּא',
      variants: ['עוֹלָם הַבָּא'],
      gloss: 'the World to Come',
      literal: 'the coming world',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.olam-hazeh': {
      id: 'phrase.olam-hazeh',
      headword: 'הָעוֹלָם הַזֶּה',
      variants: ['עוֹלָם הַזֶּה'],
      gloss: 'this world',
      literal: 'this world',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.chilul-hashem': {
      id: 'phrase.chilul-hashem',
      headword: 'חִלּוּל הַשֵּׁם',
      variants: ['חִילּוּל הַשֵּׁם'],
      gloss: 'desecration of God’s Name',
      literal: 'profanation of the Name',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.sever-panim-yafot': {
      id: 'phrase.sever-panim-yafot',
      headword: 'סֵבֶר פָּנִים יָפוֹת',
      gloss: 'a cheerful, welcoming countenance',
      literal: 'expression of a pleasant face',
      allowedLeadingClitics: ['ו', 'ב'],
      status: 'reviewed'
    },
    'phrase.basar-vadam': {
      id: 'phrase.basar-vadam',
      headword: 'בָּשָׂר וָדָם',
      gloss: 'flesh and blood (a mortal human)',
      literal: 'flesh and blood',
      allowedLeadingClitics: ['ו', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.eretz-chemdah': {
      id: 'phrase.eretz-chemdah',
      headword: 'אֶרֶץ חֶמְדָּה',
      gloss: 'a desirable / cherished land',
      literal: 'land of delight',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.bimherah-veyameinu': {
      id: 'phrase.bimherah-veyameinu',
      headword: 'בִּמְהֵרָה בְיָמֵינוּ',
      gloss: 'speedily in our days',
      literal: 'quickly in our days',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.hatov-vehameitiv': {
      id: 'phrase.hatov-vehameitiv',
      headword: 'הַטּוֹב וְהַמֵּטִיב',
      gloss: 'Who is good and does good',
      literal: 'the good and the doer of good',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.ziv-shekhinato': {
      id: 'phrase.ziv-shekhinato',
      headword: 'זִיו שְׁכִינָתוֹ',
      gloss: 'the radiance of His Divine Presence',
      literal: 'splendor of His Shechinah',
      allowedLeadingClitics: ['ו', 'מ'],
      status: 'reviewed'
    },
    'phrase.mechoz-cheftzeinu': {
      id: 'phrase.mechoz-cheftzeinu',
      headword: 'מְחוֹז חֶפְצֵנוּ',
      gloss: 'our desired destination',
      literal: 'haven/district of our desire',
      allowedLeadingClitics: ['ו', 'ל'],
      status: 'reviewed'
    },
    'phrase.kal-vachomer': {
      id: 'phrase.kal-vachomer',
      headword: 'קַל וָחֹמֶר',
      gloss: 'all the more so (a fortiori inference)',
      literal: 'light and stringent',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.mitzvah-aseh': {
      id: 'phrase.mitzvah-aseh',
      headword: 'מִצְוַת עֲשֵׂה',
      gloss: 'positive commandment',
      literal: 'commandment of “do”',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.lo-taaseh': {
      id: 'phrase.lo-taaseh',
      headword: 'לֹא תַּעֲשֶׂה',
      gloss: 'negative commandment (prohibition)',
      literal: 'you shall not do',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    },
    'phrase.achar-kakh': {
      id: 'phrase.achar-kakh',
      headword: 'אַחַר כָּךְ',
      gloss: 'afterwards / subsequently',
      literal: 'after thus',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.al-ken': {
      id: 'phrase.al-ken',
      headword: 'עַל כֵּן',
      gloss: 'therefore / accordingly',
      literal: 'upon thus',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.al-menat': {
      id: 'phrase.al-menat',
      headword: 'עַל מְנָת',
      gloss: 'on condition that / in order to',
      literal: 'upon a portion/stipulation',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.shelo-lishmah': {
      id: 'phrase.shelo-lishmah',
      headword: 'שֶׁלֹּא לִשְׁמָהּ',
      gloss: 'not for its own sake (with ulterior motive)',
      literal: 'not for its name',
      allowedLeadingClitics: ['ו', 'מ'],
      status: 'reviewed'
    },
    'phrase.mepi-hashmuah': {
      id: 'phrase.mepi-hashmuah',
      headword: 'מִפִּי הַשְּׁמוּעָה',
      gloss: 'by oral tradition (from Sinai)',
      literal: 'from the mouth of the received report',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.lidei-maaseh': {
      id: 'phrase.lidei-maaseh',
      headword: 'לִידֵי מַעֲשֶׂה',
      gloss: 'to practical action / deed',
      literal: 'to the hands of action',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.yomam-valaylah': {
      id: 'phrase.yomam-valaylah',
      headword: 'יוֹמָם וָלַיְלָה',
      gloss: 'day and night',
      literal: 'by day and night',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.ish-mepi-ish': {
      id: 'phrase.ish-mepi-ish',
      headword: 'אִישׁ מִפִּי אִישׁ',
      gloss: 'from person to person (chain of tradition)',
      literal: 'a man from the mouth of a man',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.leolam-vaed': {
      id: 'phrase.leolam-vaed',
      headword: 'לְעוֹלָם וָעֶד',
      gloss: 'forever and ever',
      literal: 'to eternity and beyond',
      allowedLeadingClitics: ['ו'],
      status: 'reviewed'
    },
    'phrase.melamed-tinokot': {
      id: 'phrase.melamed-tinokot',
      headword: 'מְלַמֵּד תִּינוֹקוֹת',
      variants: ['מְלַמְּדֵי תִּינוֹקוֹת', 'מְלַמֵּד הַתִּינוֹקוֹת'],
      gloss: 'teacher(s) of young children',
      literal: 'instructor of children',
      allowedLeadingClitics: ['ו', 'ל', 'מ', 'ה'],
      status: 'reviewed'
    },
    'phrase.binyan-yerushalayim': {
      id: 'phrase.binyan-yerushalayim',
      headword: 'בִּנְיַן יְרוּשָׁלַיִם',
      gloss: 'the rebuilding of Jerusalem',
      literal: 'building of Jerusalem',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.binyan-beit-hamikdash': {
      id: 'phrase.binyan-beit-hamikdash',
      headword: 'בִּנְיַן בֵּית הַמִּקְדָּשׁ',
      gloss: 'building the Holy Temple',
      literal: 'construction of the House of the Sanctuary',
      allowedLeadingClitics: ['ו', 'ב', 'ל', 'מ'],
      status: 'reviewed'
    },
    'phrase.nachon-o-lo': {
      id: 'phrase.nachon-o-lo',
      headword: 'נָכוֹן אוֹ לֹא נָכוֹן',
      gloss: 'True or False',
      literal: 'correct or not correct',
      allowedLeadingClitics: [],
      status: 'reviewed'
    },
    'phrase.otzar-milim': {
      id: 'phrase.otzar-milim',
      headword: 'אוֹצַר מִלִּים',
      gloss: 'vocabulary',
      literal: 'treasury of words',
      allowedLeadingClitics: ['ו', 'ב', 'ל'],
      status: 'reviewed'
    }
  };

  // 5. CONTEXT RULES (Passage-specific sense selection without mutating general LEXEMES!)
  const ADULT_CONTEXT_RULES = [
    {
      id: 'ctx.tt2.6.binyan',
      scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 5 },
      targetToken: 'בִּנְיָן',
      occurrence: 'all',
      lexemeId: 'lex.he.binyan',
      preferredSenseId: 'sense.binyan.structure',
      note: 'Here refers to a sturdy physical bridge/structure spanning a river.',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt2.6.bari',
      scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 5 },
      targetToken: 'בָּרִיא',
      occurrence: 1,
      lexemeId: 'lex.he.bari',
      preferredSenseId: 'sense.bari.sturdy',
      note: 'In architectural/halachic context, בָּרִיא means sturdy, solidly built, and unlikely to collapse.',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt2.1.hevel',
      scope: { bookId: 'talmud-torah', chapter: 2, halachahIdx: 0 },
      targetToken: 'בְּהֶבֶל',
      occurrence: 1,
      lexemeId: 'lex.he.hevel',
      preferredSenseId: 'sense.hevel.breath',
      note: 'Refers to the pure, sinless breath of schoolchildren studying Torah (not “vanity”).',
      status: 'reviewed'
    },
    {
      id: 'ctx.tt1.7.sakhar',
      scope: { bookId: 'talmud-torah', chapter: 1, halachahIdx: 6 },
      targetToken: 'בְּשָׂכָר',
      occurrence: 'all',
      lexemeId: 'lex.he.sakhar.reward',
      preferredSenseId: 'sense.sakhar.wage',
      note: 'Here means monetary payment / fee for teaching.',
      status: 'reviewed'
    }
  ];

  // 6. LEGACY MIGRATIONS (Published IDs are never reused; old cards migrate cleanly & idempotently!)
  const LEGACY_MIGRATIONS = {
    'root:ל–מ–ד': { to: 'lex.he.lamad.learn' },
    'root:ח–י–ב': { to: 'lex.he.chayav' },
    'root:פ–ט–ר': { to: 'lex.he.patur' },
    'root:ק–ב–ע': { to: 'lex.he.kava' },
    'root:ע–ס–ק': { to: 'lex.he.asak' },
    'root:שׂ–כ–ר': { to: 'lex.he.sakhar.reward' },
    'root:ש–כ–ח': { to: 'lex.he.shachach' },
    'root:י–ד–ע': { to: 'lex.he.yada' },
    'root:ב–י–ן': { to: 'lex.he.hevin' },
    'root:ב–נ–ה': { to: 'lex.he.banah' },
    'root:י–ש–ב': { to: 'lex.he.hoshiv' },
    'root:ב–ר–א': { to: 'lex.he.bara' },
    'root:ז–ו–ן': { to: 'lex.he.zan' },
    'root:ב–ר–ך': { to: 'lex.he.barukh' },
    'root:ר–ח–ם': { to: 'lex.he.richem' },
    'root:י–ט–ב': { to: 'lex.he.heitiv' },
    'root:ג–מ–ל': { to: 'lex.he.gamal' },
    'בנין': { to: 'lex.he.binyan' },
    'בריא': { to: 'lex.he.bari' },
    'ברי': { to: 'lex.he.bori' },
    'פרוזדור': { to: 'lex.he.prozdor' },
    'ליטרא': { to: 'lex.he.litra' },
    'הדיוט': { to: 'lex.he.hedyot' },
    'שכר': { migrationType: 'requires-disambiguation', to: ['lex.he.sakhar.reward', 'lex.he.shekhar.drink'] },
    'אף': { migrationType: 'requires-disambiguation', to: ['lex.he.af.also', 'lex.he.af.nose'] }
  };

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.adultCore = {
    roots: ADULT_ROOTS,
    lexemes: ADULT_LEXEMES,
    abbreviations: ADULT_ABBREVIATIONS,
    phrases: ADULT_PHRASES,
    contextRules: ADULT_CONTEXT_RULES,
    migrations: LEGACY_MIGRATIONS,
    mergeBatch: function (batch) {
      if (!batch) return;
      if (batch.roots) Object.assign(ADULT_ROOTS, batch.roots);
      if (batch.lexemes) Object.assign(ADULT_LEXEMES, batch.lexemes);
      if (batch.extraForms) {
        Object.keys(batch.extraForms).forEach((lexId) => {
          const target = ADULT_LEXEMES[lexId];
          if (!target) return;
          target.forms = target.forms || [];
          batch.extraForms[lexId].forEach((f) => target.forms.push(f));
        });
      }
      if (batch.abbreviations) Object.assign(ADULT_ABBREVIATIONS, batch.abbreviations);
      if (batch.phrases) Object.assign(ADULT_PHRASES, batch.phrases);
      if (Array.isArray(batch.contextRules)) batch.contextRules.forEach((r) => ADULT_CONTEXT_RULES.push(r));
      if (batch.migrations) Object.assign(LEGACY_MIGRATIONS, batch.migrations);
    }
  };
})();

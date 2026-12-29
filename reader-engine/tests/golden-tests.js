(function () {
  const { lexical, adultCore, adultImported, core, dict } = window.ReaderEngine;

  const engine = lexical.create({
    profile: 'adult',
    roots: adultCore.roots,
    lexemes: adultCore.lexemes,
    abbreviations: adultCore.abbreviations,
    phrases: adultCore.phrases,
    contextRules: adultCore.contextRules,
    migrations: adultCore.migrations,
    imported: adultImported
  });

  const results = [];
  function assert(cond, msg) {
    if (!cond) throw new Error(msg);
  }
  function test(num, name, fn) {
    try {
      fn();
      results.push({ num, name, pass: true, detail: 'OK' });
    } catch (e) {
      results.push({ num, name, pass: false, detail: e.message || String(e) });
    }
  }

  // 1. שָׂכָר and שֵׁכָר create separate lexemes & cards; unpointed שכר shows both candidates.
  test(1, 'שָׂכָר vs שֵׁכָר separate lexemes; unpointed שכר returns both', () => {
    const r1 = engine.analyzeWord('שָׂכָר');
    const r2 = engine.analyzeWord('שֵׁכָר');
    const r3 = engine.analyzeWord('שכר');
    assert(r1.confidence === 'verified' && r1.candidates[0].targetId === 'lex.he.sakhar.reward', 'Expected שָׂכָר -> lex.he.sakhar.reward, got ' + JSON.stringify(r1));
    assert(r2.confidence === 'verified' && r2.candidates[0].targetId === 'lex.he.shekhar.drink', 'Expected שֵׁכָר -> lex.he.shekhar.drink, got ' + JSON.stringify(r2));
    assert(r1.candidates[0].targetId !== r2.candidates[0].targetId, 'Card IDs must differ');
    const ids = r3.candidates.map((c) => c.targetId);
    assert(r3.confidence === 'multiple' && ids.includes('lex.he.sakhar.reward') && ids.includes('lex.he.shekhar.drink'), 'Unpointed שכר must return both candidates, got ' + JSON.stringify(r3));
  });

  // 2. Pointed homograph missing from LEXEMES does not borrow another homograph's meaning.
  test(2, 'Missing pointed homograph (בָּת / שֶׁכֶר) does not borrow contradicting lexeme', () => {
    // Test a pointed homograph contradicting existing reviewed lexeme בַּת (patach) -> בֹּת (cholam, not in lexicon)
    const r = engine.analyzeWord('בֹּת');
    assert(r.confidence === 'unresolved' && r.candidates.length === 0, 'Pointed בֹּת must NOT match בַּת, got ' + JSON.stringify(r));
    // Also test a custom mini-engine where ONLY שָׂכָר exists and שֵׁכָר is missing
    const mini = lexical.create({
      profile: 'adult',
      lexemes: { 'lex.he.sakhar.reward': adultCore.lexemes['lex.he.sakhar.reward'] },
      imported: { 'imp.000001': { word: 'שכר', gloss: 'reward / wages' } }
    });
    const rMiss = mini.analyzeWord('שֵׁכָר');
    assert(rMiss.confidence === 'unresolved', 'Pointed שֵׁכָר must NOT borrow שָׂכָר or unpointed imported שכר! Got ' + JSON.stringify(rMiss));
  });

  // 3. Talmud Torah 2:6: בִּנְיָן בָּרִיא עַל גַּבֵּי הַנָּהָר
  test(3, 'Talmud Torah 2:6: עַל גַּבֵּי phrase, בִּנְיָן=structure, בָּרִיא=sturdy (root.b-r-a.2)', () => {
    const toks = ['בִּנְיָן', 'בָּרִיא', 'עַל', 'גַּבֵּי', 'הַנָּהָר'];
    const ph = engine.analyzePhrases(toks);
    const hasAlGabei = ph.some((p) => p.phraseId === 'phrase.al-gabei' && p.start === 2 && p.end === 3);
    assert(hasAlGabei, 'Expected phrase.al-gabei on tokens 2..3, got ' + JSON.stringify(ph));

    const ctx = { bookId: 'talmud-torah', chapter: 2, halachahIdx: 5, occurrence: 1 };
    const rBin = engine.analyzeWord('בִּנְיָן', ctx);
    assert(rBin.senseResolution === 'passage-annotated' && rBin.candidates[0].senseId === 'sense.binyan.structure', 'Expected binyan structure sense, got ' + JSON.stringify(rBin));

    const rBari = engine.analyzeWord('בָּרִיא', ctx);
    const tBari = engine.resolveTarget(rBari.candidates[0].targetId, rBari.candidates[0].senseId);
    assert(rBari.candidates[0].targetId === 'lex.he.bari' && rBari.candidates[0].senseId === 'sense.bari.sturdy', 'Expected bari sturdy sense, got ' + JSON.stringify(rBari));
    assert(tBari.root && tBari.root.id === 'root.b-r-a.2' && tBari.root.id !== 'root.b-r-a.1', 'בָּרִיא must link to root.b-r-a.2, never create (root.b-r-a.1)');
  });

  // 4. לִלְמֹד, לְלַמֵּד, and תַּלְמִיד are separate lexemes linked under root.l-m-d.
  test(4, 'לִלְמֹד, לְלַמֵּד, תַּלְמִיד are separate lexemes under root.l-m-d', () => {
    const a = engine.analyzeWord('לִלְמֹד').candidates[0].targetId;
    const b = engine.analyzeWord('לְלַמֵּד').candidates[0].targetId;
    const c = engine.analyzeWord('תַּלְמִיד').candidates[0].targetId;
    assert(a === 'lex.he.lamad.learn' && b === 'lex.he.limmed.teach' && c === 'lex.he.talmid', `Got ${a}, ${b}, ${c}`);
    const members = engine.getRootMembers('root.l-m-d').map((m) => m.id);
    assert(members.includes(a) && members.includes(b) && members.includes(c), 'Auto-built root.l-m-d members missing lexemes: ' + JSON.stringify(members));
  });

  // 5. וּמִתַּלְמִידַי keeps its exact observed form and breaks down וּ + מִ + תַּלְמִידַי.
  test(5, 'וּמִתַּלְמִידַי preserves observed form & decomposes וּ + מִ + תַּלְמִידַי', () => {
    const r = engine.analyzeWord('וּמִתַּלְמִידַי');
    assert(r.observedForm === 'וּמִתַּלְמִידַי', 'Observed form altered!');
    assert(r.analysis === 'clitic-split' && r.confidence === 'estimated', 'Expected clitic-split/estimated, got ' + JSON.stringify(r));
    const c = r.candidates[0];
    assert(c.targetId === 'lex.he.talmid', 'Expected lex.he.talmid, got ' + c.targetId);
    assert(c.clitics.length === 2 && c.clitics[0].letter === 'ו' && c.clitics[1].letter === 'מ', 'Expected clitics ו + מ, got ' + JSON.stringify(c.clitics));
  });

  // 6. לְבִנְיַן, בְּיָד, וְעַל, and 3-letter clitic split בְּגַב resolve cleanly to reviewed lexemes.
  test(6, 'לְבִנְיַן, בְּיָד, וְעַל, and 3-letter clitic split בְּגַב resolve to reviewed lexemes', () => {
    const r1 = engine.analyzeWord('לְבִנְיַן');
    const r2 = engine.analyzeWord('בְּיָד');
    const r3 = engine.analyzeWord('וְעַל');
    const r4 = engine.analyzeWord('בְּגַב');
    assert(r1.confidence === 'verified' && r1.candidates[0].targetId === 'lex.he.binyan', 'לְבִנְיַן failed: ' + JSON.stringify(r1));
    assert(r2.confidence === 'verified' && r2.candidates[0].targetId === 'lex.he.yad', 'בְּיָד failed: ' + JSON.stringify(r2));
    assert(r3.confidence === 'verified' && r3.candidates[0].targetId === 'lex.he.al', 'וְעַל failed: ' + JSON.stringify(r3));
    assert(r4.analysis === 'clitic-split' && r4.candidates[0].targetId === 'lex.he.gav', '3-letter clitic בְּגַב failed: ' + JSON.stringify(r4));
  });

  // 7. הָאָרֶץ (article-shifted vowel) resolves to אֶרֶץ via forms[] at Tier 2 (verified).
  test(7, 'הָאָרֶץ resolves to lex.he.eretz at Tier 2 (verified)', () => {
    const r = engine.analyzeWord('הָאָרֶץ');
    assert(r.confidence === 'verified' && r.analysis === 'verified-form' && r.candidates[0].targetId === 'lex.he.eretz', 'הָאָרֶץ failed: ' + JSON.stringify(r));
  });

  // 8. Unpointed שבת (imported) resolves as Shabbat (Tier 4), never beaten by שֶׁ + בַּת!
  test(8, 'Unpointed שבת resolves as imported Shabbat, never שֶׁ + בַּת', () => {
    const r = engine.analyzeWord('שבת');
    assert(r.analysis === 'imported' && r.confidence === 'imported', 'Expected Tier 4 imported whole word, got ' + JSON.stringify(r));
    const t = engine.resolveTarget(r.candidates[0].targetId);
    assert(t && /shabbat/i.test(t.tooltipGloss), 'Expected Shabbat gloss, got ' + JSON.stringify(t));
  });

  // 9. עַל־פִּי survives normalization (maqaf split before mark stripping).
  test(9, 'עַל־פִּי survives normalization and resolves as maqaf phrase', () => {
    const parts = lexical.splitMaqaf('עַל־פִּי');
    assert(parts.length === 2, 'Maqaf was deleted! Parts: ' + JSON.stringify(parts));
    const r = engine.analyzeWord('עַל־פִּי');
    assert(r.confidence === 'verified' && r.candidates[0].targetId === 'phrase.al-pi', 'עַל־פִּי failed: ' + JSON.stringify(r));
  });

  // 10. Meteg (U+05BD) and invisible joiner (U+034F) match cleanly.
  test(10, 'Meteg (U+05BD) and Sefaria CGJ (U+034F) stripped cleanly', () => {
    const withMetegAndCgj = 'מָ\u05BDקוֹ\u034Fם';
    const r = engine.analyzeWord(withMetegAndCgj);
    assert(r.confidence === 'verified' && r.candidates[0].targetId === 'lex.he.makom', 'Meteg/CGJ failed: ' + JSON.stringify(r));
  });

  // 11. Abbreviations: וְכוּ׳, ה׳, רַשִׁ״י, and לְהָרַמְבַּ״ם
  test(11, 'Abbreviations וְכוּ׳, ה׳, רַשִׁ״י, and לְהָרַמְבַּ״ם resolve via ABBREVIATIONS', () => {
    const a1 = engine.analyzeWord("וְכוּ'");
    const a2 = engine.analyzeWord('ה׳');
    const a3 = engine.analyzeWord('רַשִׁ"י');
    const a4 = engine.analyzeWord('לְהָרַמְבַּ״ם');
    assert(a1.analysis === 'abbreviation' && a1.candidates[0].targetId === 'abbr.vechu', 'וְכוּ\' failed: ' + JSON.stringify(a1));
    assert(a2.analysis === 'abbreviation' && a2.candidates[0].targetId === 'abbr.hashem', 'ה׳ failed: ' + JSON.stringify(a2));
    assert(a3.analysis === 'abbreviation' && a3.candidates[0].targetId === 'abbr.rashi', 'רַשִׁ"י failed: ' + JSON.stringify(a3));
    assert(a4.analysis === 'abbreviation' && a4.candidates[0].targetId === 'abbr.rambam' && a4.candidates[0].clitics.length === 2, 'לְהָרַמְבַּ״ם failed: ' + JSON.stringify(a4));
  });

  // 12. Loanwords פְּרוֹזְדוֹר, לִיטְרָא, הֶדְיוֹט have rootId: null & rich cards.
  test(12, 'Loanwords פְּרוֹזְדוֹר, לִיטְרָא, הֶדְיוֹט have rootId=null and rich cards', () => {
    ['פְּרוֹזְדוֹר', 'לִיטְרָא', 'הֶדְיוֹט'].forEach((w) => {
      const r = engine.analyzeWord(w);
      assert(r.confidence === 'verified', w + ' not verified');
      const t = engine.resolveTarget(r.candidates[0].targetId);
      assert(t.root === null, w + ' must have root === null');
      assert(t.rich && t.rich.core, w + ' missing rich.core');
    });
  });

  // 13. Clicking a word inside בְּהֶבֶל פִּיהֶם exposes BOTH phrase and individual word.
  test(13, 'בְּהֶבֶל פִּיהֶם detects phrase AND resolves בְּהֶבֶל independently', () => {
    const ph = engine.analyzePhrases(['בְּהֶבֶל', 'פִּיהֶם']);
    assert(ph.length === 1 && ph[0].phraseId === 'phrase.behevel-pihem', 'Phrase not detected: ' + JSON.stringify(ph));
    const w = engine.analyzeWord('בְּהֶבֶל', { bookId: 'talmud-torah', chapter: 2, halachahIdx: 0, occurrence: 1 });
    assert(w.candidates[0].targetId === 'lex.he.hevel' && w.candidates[0].senseId === 'sense.hevel.breath', 'Word בְּהֶבֶל failed: ' + JSON.stringify(w));
  });

  // 14. Unknown word returns unresolved with no invented root.
  test(14, 'Unknown word returns unresolved with zero candidates', () => {
    const r = engine.analyzeWord('זְרַנְגָּלָא');
    assert(r.confidence === 'unresolved' && r.candidates.length === 0, 'Expected unresolved, got ' + JSON.stringify(r));
  });

  // 15. Deleted card stays deleted after second device syncs (even with newer offline review!),
  //     and ONLY a newer addedAt resurrects it. Also encounters[] caps at 10.
  test(15, 'Deleted card tombstone beats offline review; only newer addedAt re-adds; encounters capped at 10', () => {
    const delCard = {
      cardId: 'card:lex.he.binyan', id: 'card:lex.he.binyan', type: 'lexeme', targetId: 'lex.he.binyan',
      addedAt: 1000, updatedAt: 2000, deletedAt: 2000,
      srs: { algorithm: 'sm2', repetitions: 1, easeFactor: 2.5, intervalDays: 1, dueAt: 3000, lastReviewedAt: 1500 }
    };
    const offlineReviewedCard = {
      cardId: 'card:lex.he.binyan', id: 'card:lex.he.binyan', type: 'lexeme', targetId: 'lex.he.binyan',
      addedAt: 1000, updatedAt: 5000, deletedAt: null,
      encounters: Array.from({ length: 15 }, (_, i) => ({ form: 'בִּנְיָן', bookId: 'tt', chapter: 1, halachahIdx: i })),
      srs: { algorithm: 'sm2', repetitions: 2, easeFactor: 2.5, intervalDays: 3, dueAt: 9000, lastReviewedAt: 5000 }
    };
    const merged1 = core.mergeTwoProfiles(
      { id: 'p1', name: 'A', adult: { flashcards: [delCard] } },
      { id: 'p1', name: 'A', adult: { flashcards: [offlineReviewedCard] } }
    );
    const mc = merged1.adult.flashcards[0];
    assert(engine.isCardDeleted(mc) === true, 'Offline review MUST NOT resurrect deleted card! Got ' + JSON.stringify(mc));
    assert(mc.encounters.length <= 10, 'Encounters must cap at 10, got ' + mc.encounters.length);

    // Now test deliberate re-add (newer addedAt = 6000 > deletedAt = 2000)
    const reAdded = Object.assign({}, mc, { addedAt: 6000, deletedAt: null });
    const merged2 = core.mergeTwoProfiles(
      { id: 'p1', name: 'A', adult: { flashcards: [delCard] } },
      { id: 'p1', name: 'A', adult: { flashcards: [reAdded] } }
    );
    assert(engine.isCardDeleted(merged2.adult.flashcards[0]) === false, 'Newer addedAt MUST re-add card!');
  });

  // 16. Kids app (hebrew-dict.js) isolated and unaffected by Adult engine.
  test(16, 'Kids dictionary isolated and behaves identically', () => {
    assert(dict && dict.lookupHebrew('אבא') === 'Dad / father', 'Kids lookup broken');
    assert(dict.lookupHebrew('אסור') === 'not allowed', 'Kids dict was mutated by Adult lexicon!');
    const adultAsur = engine.analyzeWord('אסור');
    const tAsur = engine.resolveTarget(adultAsur.candidates[0].targetId);
    assert(/forbidden/i.test(tAsur.tooltipGloss), 'Adult dict was contaminated by Kids gloss! Got ' + JSON.stringify(tAsur));
  });

  // 17. Hebrew vs. Aramaic disambiguation:
  //     - בַּר & מָר return BOTH Hebrew and Aramaic options labeled by language so the reader can decide.
  //     - Aramaic words (מַאי, דִּשְׁמַיָּא, לֵית) resolve as aramaic.
  //     - Aramaic דְּ־ clitic NEVER falsely peels onto a Hebrew lexeme (e.g. דְּבַת must not become דְּ + בַּת!).
  test(17, 'Hebrew vs. Aramaic disambiguation & strict Aramaic דְּ־ clitic guard', () => {
    const rBar = engine.analyzeWord('בַּר');
    const barIds = rBar.candidates.map((c) => c.targetId);
    assert(rBar.confidence === 'multiple' && barIds.includes('lex.he.bar.pure') && barIds.includes('lex.arc.bar.son'),
      'בַּר must return BOTH Hebrew and Aramaic candidates! Got ' + JSON.stringify(rBar));
    assert(engine.resolveTarget('lex.he.bar.pure').language === 'hebrew', 'Expected hebrew language on lex.he.bar.pure');
    assert(engine.resolveTarget('lex.arc.bar.son').language === 'aramaic', 'Expected aramaic language on lex.arc.bar.son');

    const rMar = engine.analyzeWord('מָר');
    const marIds = rMar.candidates.map((c) => c.targetId);
    assert(rMar.confidence === 'multiple' && marIds.includes('lex.he.mar.bitter') && marIds.includes('lex.arc.mar.master'),
      'מָר must return BOTH Hebrew and Aramaic candidates! Got ' + JSON.stringify(rMar));

    const rDish = engine.analyzeWord('דִּשְׁמַיָּא');
    assert(rDish.analysis === 'clitic-split' && rDish.candidates[0].targetId === 'lex.arc.shemaya' && rDish.candidates[0].language === 'aramaic',
      'דִּשְׁמַיָּא must resolve to Aramaic שְׁמַיָּא with דִּ clitic! Got ' + JSON.stringify(rDish));

    const rFakeHebrewD = engine.analyzeWord('דְּבַת');
    assert(rFakeHebrewD.confidence === 'unresolved',
      'Aramaic דְּ־ MUST NEVER peel onto Hebrew lexeme בַּת! Got ' + JSON.stringify(rFakeHebrewD));
  });

  // Render results
  const passed = results.filter((r) => r.pass).length;
  const total = results.length;
  const sum = document.getElementById('summary');
  sum.textContent = `${passed} / ${total} Golden Regression Tests PASSED`;
  sum.className = passed === total ? 'pass' : 'fail';
  document.title = `(${passed}/${total}) Golden Tests`;

  const box = document.getElementById('results');
  results.forEach((r) => {
    const div = document.createElement('div');
    div.className = 'test-row ' + (r.pass ? 'pass' : 'fail');
    div.innerHTML = `<div class="test-title">${r.pass ? '✅' : '❌'} #${r.num}: ${r.name}</div><div class="test-detail">${r.detail}</div>`;
    box.appendChild(div);
  });

  window.__GOLDEN_TEST_RESULTS__ = { passed, total, results };
})();

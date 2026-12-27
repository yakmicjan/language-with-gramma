(function () {
  // Live Cross-Book Source Concordance Indexer
  // Dynamically scans ALL bundled books + cached Sefaria chapters in localStorage
  // so every flashcard automatically shows every source in your library where that word/root appears!
  function strip(s) {
    return (s || '').replace(/[\u0591-\u05C7]/g, '').replace(/[“”"'.,!?;:()\[\]\u05C3—–\u05BE]/g, '').trim();
  }

  function gatherAllPassages() {
    const list = [];
    const lib = window.BM && window.BM.data && window.BM.data.LIBRARY;
    let cache = {};
    try { cache = JSON.parse(localStorage.getItem('bm_sefaria_cache_v2') || '{}') || {}; } catch (e) {}

    if (Array.isArray(lib)) {
      lib.forEach((sefer) => {
        (sefer.books || []).forEach((book) => {
          const uLabel = (book.unit && book.unit.label) || 'הֲלָכָה';
          (book.chapters || []).forEach((chap) => {
            const sections = (chap.halachot && chap.halachot.length)
              ? chap.halachot
              : (cache[`${book.sefariaRef}.${chap.num}`] || null);
            if (!sections) return;
            sections.forEach((sec, secIdx) => {
              if (!sec || !sec.he) return;
              list.push({
                seferId: sefer.id,
                bookId: book.id,
                chapNum: chap.num,
                halIdx: secIdx,
                bookTitle: book.title,
                chapLabel: `פֶּרֶק ${chap.heNum}`,
                unitLabel: `${uLabel} ${sec.num}`,
                he: sec.he
              });
            });
          });
        });
      });
    }
    return list;
  }

  function makeTermSet(word, vf, richCard) {
    const set = new Set();
    const base = strip(word);
    if (base) set.add(base);
    if (vf && Array.isArray(vf.forms)) vf.forms.forEach((f) => set.add(strip(f)));
    if (richCard && Array.isArray(richCard.matchTerms)) richCard.matchTerms.forEach((t) => set.add(strip(t)));
    return set;
  }

  function tokenMatches(tokClean, termSet) {
    if (!tokClean) return false;
    if (termSet.has(tokClean)) return true;
    const prefixes = ['וה', 'וב', 'וכ', 'ול', 'ומ', 'וש', 'שה', 'שב', 'של', 'שמ', 'מה', 'לה', 'בה', 'כה', 'כש', 'ו', 'ה', 'ב', 'ל', 'מ', 'כ', 'ש'];
    for (let i = 0; i < prefixes.length; i++) {
      const p = prefixes[i];
      if (tokClean.startsWith(p) && tokClean.length > p.length + 1) {
        if (termSet.has(tokClean.slice(p.length))) return true;
      }
    }
    return false;
  }

  function snippetAround(tokens, matchIdx) {
    const start = Math.max(0, matchIdx - 3);
    const end = Math.min(tokens.length, matchIdx + 5);
    const pre = start > 0 ? '…' : '';
    const post = end < tokens.length ? '…' : '';
    const out = tokens.slice(start, end).map((t, i) => {
      return (start + i === matchIdx) ? `<mark>${t}</mark>` : t;
    }).join(' ');
    return pre + out + post;
  }

  // Returns up to `maxResults` matching passages across the entire library
  function findSources(word, vf, richCard, maxResults) {
    const limit = maxResults || 6;
    const terms = makeTermSet(word, vf, richCard);
    if (!terms.size) return [];

    const passages = gatherAllPassages();
    const hits = [];
    for (let p = 0; p < passages.length; p++) {
      const item = passages[p];
      const tokens = item.he.split(/\s+/);
      let foundIdx = -1;
      for (let i = 0; i < tokens.length; i++) {
        if (tokenMatches(strip(tokens[i]), terms)) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx >= 0) {
        hits.push({
          seferId: item.seferId,
          bookId: item.bookId,
          chapNum: item.chapNum,
          halIdx: item.halIdx,
          ref: `${item.bookTitle} • ${item.chapLabel}, ${item.unitLabel}`,
          snippetHtml: snippetAround(tokens, foundIdx)
        });
        if (hits.length >= limit) break;
      }
    }
    return hits;
  }

  window.ReaderEngine = window.ReaderEngine || {};
  window.ReaderEngine.sourceIndex = {
    findSources
  };
})();

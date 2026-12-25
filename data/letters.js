(function () {
  const ENGLISH_UPPER = [
    { key: 'A', name: 'A', speakName: 'A', phonics: 'ah / ay', cue: 'Apple', icon: '🍎', pair: 'a' },
    { key: 'B', name: 'B', speakName: 'B', phonics: 'buh', cue: 'Balloon', icon: '🎈', pair: 'b', lookalike: 'bdpq' },
    { key: 'C', name: 'C', speakName: 'C', phonics: 'kuh', cue: 'Cat', icon: '🐱', pair: 'c' },
    { key: 'D', name: 'D', speakName: 'D', phonics: 'duh', cue: 'Dog', icon: '🐶', pair: 'd', lookalike: 'bdpq' },
    { key: 'E', name: 'E', speakName: 'E', phonics: 'eh', cue: 'Elephant', icon: '🐘', pair: 'e' },
    { key: 'F', name: 'F', speakName: 'F', phonics: 'fuh', cue: 'Fish', icon: '🐠', pair: 'f' },
    { key: 'G', name: 'G', speakName: 'G', phonics: 'guh', cue: 'Grapes', icon: '🍇', pair: 'g' },
    { key: 'H', name: 'H', speakName: 'H', phonics: 'huh', cue: 'Hat', icon: '👒', pair: 'h' },
    { key: 'I', name: 'I', speakName: 'I', phonics: 'ih', cue: 'Ice Cream', icon: '🍦', pair: 'i' },
    { key: 'J', name: 'J', speakName: 'J', phonics: 'juh', cue: 'Juice', icon: '🧃', pair: 'j' },
    { key: 'K', name: 'K', speakName: 'K', phonics: 'kuh', cue: 'Kite', icon: '🪁', pair: 'k' },
    { key: 'L', name: 'L', speakName: 'L', phonics: 'luh', cue: 'Lion', icon: '🦁', pair: 'l' },
    { key: 'M', name: 'M', speakName: 'M', phonics: 'muh', cue: 'Moon', icon: '🌙', pair: 'm', lookalike: 'mw' },
    { key: 'N', name: 'N', speakName: 'N', phonics: 'nuh', cue: 'Nest', icon: '🪺', pair: 'n', lookalike: 'nu' },
    { key: 'O', name: 'O', speakName: 'O', phonics: 'oh / ah', cue: 'Orange', icon: '🍊', pair: 'o' },
    { key: 'P', name: 'P', speakName: 'P', phonics: 'puh', cue: 'Penguin', icon: '🐧', pair: 'p', lookalike: 'bdpq' },
    { key: 'Q', name: 'Q', speakName: 'Q', phonics: 'kwuh', cue: 'Queen', icon: '👑', pair: 'q', lookalike: 'bdpq' },
    { key: 'R', name: 'R', speakName: 'R', phonics: 'ruh', cue: 'Rainbow', icon: '🌈', pair: 'r' },
    { key: 'S', name: 'S', speakName: 'S', phonics: 'sss', cue: 'Sun', icon: '☀️', pair: 's' },
    { key: 'T', name: 'T', speakName: 'T', phonics: 'tuh', cue: 'Turtle', icon: '🐢', pair: 't' },
    { key: 'U', name: 'U', speakName: 'U', phonics: 'uh', cue: 'Umbrella', icon: '☂️', pair: 'u', lookalike: 'nu' },
    { key: 'V', name: 'V', speakName: 'V', phonics: 'vuh', cue: 'Violin', icon: '🎻', pair: 'v' },
    { key: 'W', name: 'W', speakName: 'W', phonics: 'wuh', cue: 'Whale', icon: '🐳', pair: 'w', lookalike: 'mw' },
    { key: 'X', name: 'X', speakName: 'X', phonics: 'ks', cue: 'Xylophone', icon: '🎶', pair: 'x' },
    { key: 'Y', name: 'Y', speakName: 'Y', phonics: 'yuh', cue: 'Yarn', icon: '🧶', pair: 'y' },
    { key: 'Z', name: 'Z', speakName: 'Z', phonics: 'zzz', cue: 'Zebra', icon: '🦓', pair: 'z' }
  ];

  const ENGLISH_LETTERS = [];
  ENGLISH_UPPER.forEach((item) => {
    ENGLISH_LETTERS.push({
      id: `en-upper-${item.key}`,
      baseId: `en-${item.key}`,
      char: item.key,
      lang: 'en',
      caseType: 'upper',
      name: `Big ${item.name}`,
      shortName: item.name,
      speakName: item.speakName,
      phonics: item.phonics,
      cue: item.cue,
      icon: item.icon,
      lookalike: item.lookalike || null
    });
  });
  ENGLISH_UPPER.forEach((item) => {
    ENGLISH_LETTERS.push({
      id: `en-lower-${item.pair}`,
      baseId: `en-${item.key}`,
      char: item.pair,
      lang: 'en',
      caseType: 'lower',
      name: `Little ${item.name}`,
      shortName: item.pair,
      speakName: item.speakName,
      phonics: item.phonics,
      cue: item.cue,
      icon: item.icon,
      lookalike: item.lookalike || null
    });
  });

  const HEBREW_REGULAR = [
    { key: 'aleph', char: 'א', name: 'Aleph', speakHe: 'אָלֶף', phonics: 'silent / ah', cue: 'Arieh (Lion)', icon: '🦁' },
    { key: 'bet', char: 'ב', name: 'Bet', speakHe: 'בֵּית', phonics: 'b / v', cue: 'Bayit (House)', icon: '🏠', lookalike: 'bet-kaf' },
    { key: 'gimel', char: 'ג', name: 'Gimel', speakHe: 'גִּימֶל', phonics: 'g', cue: 'Gamal (Camel)', icon: '🐪' },
    { key: 'dalet', char: 'ד', name: 'Dalet', speakHe: 'דָּלֶת', phonics: 'd', cue: 'Dag (Fish)', icon: '🐟', lookalike: 'dalet-resh' },
    { key: 'he', char: 'ה', name: 'He', speakHe: 'הֵא', phonics: 'h', cue: 'Har (Mountain)', icon: '⛰️', lookalike: 'he-chet-tav' },
    { key: 'vav', char: 'ו', name: 'Vav', speakHe: 'וָו', phonics: 'v / o / oo', cue: 'Vered (Rose)', icon: '🌹', lookalike: 'vav-zayin' },
    { key: 'zayin', char: 'ז', name: 'Zayin', speakHe: 'זַיִן', phonics: 'z', cue: 'Zebra', icon: '🦓', lookalike: 'vav-zayin' },
    { key: 'chet', char: 'ח', name: 'Chet', speakHe: 'חֵית', phonics: 'ch (throat)', cue: 'Chatul (Cat)', icon: '🐈', lookalike: 'he-chet-tav' },
    { key: 'tet', char: 'ט', name: 'Tet', speakHe: 'טֵית', phonics: 't', cue: 'Tavas (Peacock)', icon: '🦚' },
    { key: 'yod', char: 'י', name: 'Yod', speakHe: 'יוֹד', phonics: 'y', cue: 'Yareach (Moon)', icon: '🌙' },
    { key: 'kaf', char: 'כ', name: 'Kaf', speakHe: 'כָּף', phonics: 'k / kh', cue: 'Kelev (Dog)', icon: '🐕', lookalike: 'bet-kaf' },
    { key: 'lamed', char: 'ל', name: 'Lamed', speakHe: 'לָמֶד', phonics: 'l', cue: 'Lev (Heart)', icon: '❤️' },
    { key: 'mem', char: 'מ', name: 'Mem', speakHe: 'מֵם', phonics: 'm', cue: 'Mayim (Water)', icon: '💧' },
    { key: 'nun', char: 'נ', name: 'Nun', speakHe: 'נוּן', phonics: 'n', cue: 'Ner (Candle)', icon: '🕯️' },
    { key: 'samech', char: 'ס', name: 'Samech', speakHe: 'סָמֶךְ', phonics: 's', cue: 'Sus (Horse)', icon: '🐴', lookalike: 'samech-memsofit' },
    { key: 'ayin', char: 'ע', name: 'Ayin', speakHe: 'עַיִן', phonics: 'silent / ah', cue: 'Anan (Cloud)', icon: '☁️' },
    { key: 'pe', char: 'פ', name: 'Pe', speakHe: 'פֵּא', phonics: 'p / f', cue: 'Parpar (Butterfly)', icon: '🦋' },
    { key: 'tsadi', char: 'צ', name: 'Tsadi', speakHe: 'צָדִי', phonics: 'ts', cue: 'Tzav (Turtle)', icon: '🐢' },
    { key: 'qof', char: 'ק', name: 'Qof', speakHe: 'קוֹף', phonics: 'k', cue: 'Kof (Monkey)', icon: '🐵' },
    { key: 'resh', char: 'ר', name: 'Resh', speakHe: 'רֵישׁ', phonics: 'r', cue: 'Rakevet (Train)', icon: '🚂', lookalike: 'dalet-resh' },
    { key: 'shin', char: 'ש', name: 'Shin', speakHe: 'שִׁין', phonics: 'sh / s', cue: 'Shemesh (Sun)', icon: '☀️' },
    { key: 'tav', char: 'ת', name: 'Tav', speakHe: 'תָּו', phonics: 't', cue: 'Tut (Strawberry)', icon: '🍓', lookalike: 'he-chet-tav' }
  ];

  const HEBREW_FINALS = [
    { key: 'kaf-sofit', char: 'ך', name: 'Final Kaf', shortName: 'Kaf Sofit', speakHe: 'כָּף סוֹפִית', phonics: 'kh (end)', cue: 'Melech (King)', icon: '👑', baseKey: 'kaf', lookalike: 'dalet-resh' },
    { key: 'mem-sofit', char: 'ם', name: 'Final Mem', shortName: 'Mem Sofit', speakHe: 'מֵם סוֹפִית', phonics: 'm (end)', cue: 'Yam (Sea)', icon: '🌊', baseKey: 'mem', lookalike: 'samech-memsofit' },
    { key: 'nun-sofit', char: 'ן', name: 'Final Nun', shortName: 'Nun Sofit', speakHe: 'נוּן סוֹפִית', phonics: 'n (end)', cue: 'Balon (Balloon)', icon: '🎈', baseKey: 'nun', lookalike: 'vav-zayin' },
    { key: 'pe-sofit', char: 'ף', name: 'Final Pe', shortName: 'Pe Sofit', speakHe: 'פֵּא סוֹפִית', phonics: 'f (end)', cue: 'Kaf / Tof (Drum)', icon: '🥁', baseKey: 'pe' },
    { key: 'tsadi-sofit', char: 'ץ', name: 'Final Tsadi', shortName: 'Tsadi Sofit', speakHe: 'צָדִי סוֹפִית', phonics: 'ts (end)', cue: 'Etz (Tree)', icon: '🌳', baseKey: 'tsadi' }
  ];

  const HEBREW_LETTERS = [];
  HEBREW_REGULAR.forEach((item) => {
    HEBREW_LETTERS.push({
      id: `he-${item.key}`,
      baseId: `he-${item.key}`,
      char: item.char,
      lang: 'he',
      caseType: 'regular',
      name: item.name,
      shortName: item.name,
      speakName: item.name,
      speakHe: item.speakHe,
      phonics: item.phonics,
      cue: item.cue,
      icon: item.icon,
      lookalike: item.lookalike || null
    });
  });
  HEBREW_FINALS.forEach((item) => {
    HEBREW_LETTERS.push({
      id: `he-${item.key}`,
      baseId: `he-${item.baseKey}`,
      char: item.char,
      lang: 'he',
      caseType: 'final',
      name: item.name,
      shortName: item.shortName,
      speakName: item.name,
      speakHe: item.speakHe,
      phonics: item.phonics,
      cue: item.cue,
      icon: item.icon,
      lookalike: item.lookalike || null
    });
  });

  const ALL_LETTERS = [...ENGLISH_LETTERS, ...HEBREW_LETTERS];
  const BY_ID = Object.create(null);
  ALL_LETTERS.forEach((l) => { BY_ID[l.id] = l; });

  const PRESETS = [
    {
      id: 'starter-mix',
      label: 'Starter Mix',
      desc: 'A–D & א–ד',
      mode: 'both',
      enUpper: true,
      enLower: false,
      heFinals: false,
      enSelected: ['A', 'B', 'C', 'D'],
      heSelected: ['aleph', 'bet', 'gimel', 'dalet']
    },
    {
      id: 'tricky-en',
      label: 'Tricky English',
      desc: 'b d p q m w n u',
      mode: 'en',
      enUpper: false,
      enLower: true,
      heFinals: false,
      enSelected: ['B', 'D', 'P', 'Q', 'M', 'W', 'N', 'U'],
      heSelected: ['aleph', 'bet', 'gimel', 'dalet']
    },
    {
      id: 'tricky-he',
      label: 'Tricky Hebrew',
      desc: 'ב כ • ד ר • ה ח ת • ס ם',
      mode: 'he',
      enUpper: true,
      enLower: false,
      heFinals: true,
      enSelected: ['A', 'B', 'C', 'D'],
      heSelected: ['bet', 'kaf', 'dalet', 'resh', 'he', 'chet', 'tav', 'samech', 'mem-sofit']
    },
    {
      id: 'vowels-first',
      label: 'First 6 Each',
      desc: 'A–F & א–ו',
      mode: 'both',
      enUpper: true,
      enLower: false,
      heFinals: false,
      enSelected: ['A', 'B', 'C', 'D', 'E', 'F'],
      heSelected: ['aleph', 'bet', 'gimel', 'dalet', 'he', 'vav']
    },
    {
      id: 'all-en',
      label: 'All English',
      desc: 'A–Z',
      mode: 'en',
      enUpper: true,
      enLower: true,
      heFinals: false,
      enSelected: ENGLISH_UPPER.map((x) => x.key),
      heSelected: ['aleph', 'bet', 'gimel', 'dalet']
    },
    {
      id: 'all-he',
      label: 'All Hebrew',
      desc: 'א–ת + finals',
      mode: 'he',
      enUpper: true,
      enLower: false,
      heFinals: true,
      enSelected: ['A', 'B', 'C', 'D'],
      heSelected: [...HEBREW_REGULAR.map((x) => x.key), ...HEBREW_FINALS.map((x) => x.key)]
    }
  ];

  const STICKERS = [
    { id: 'star-gold', icon: '⭐', name: 'Shiny Star', bg: '#fef08a' },
    { id: 'rainbow', icon: '🌈', name: 'Happy Rainbow', bg: '#dbeafe' },
    { id: 'butterfly', icon: '🦋', name: 'Bubble Butterfly', bg: '#ede9fe' },
    { id: 'unicorn', icon: '🦄', name: 'Sparkle Unicorn', bg: '#fce7f3' },
    { id: 'strawberry', icon: '🍓', name: 'Sweet Tut', bg: '#ffe4e6' },
    { id: 'sun', icon: '☀️', name: 'Sunny Shemesh', bg: '#fef3c7' },
    { id: 'dolphin', icon: '🐬', name: 'Splash Dolphin', bg: '#cffafe' },
    { id: 'flower', icon: '🌸', name: 'Spring Blossom', bg: '#fce7f3' },
    { id: 'crown', icon: '👑', name: 'Letter Crown', bg: '#fef08a' },
    { id: 'lion', icon: '🦁', name: 'Brave Arieh', bg: '#ffedd5' },
    { id: 'balloon', icon: '🎈', name: 'Pop Balloon', bg: '#fee2e2' },
    { id: 'rocket', icon: '🚀', name: 'Super Rocket', bg: '#e0e7ff' },
    { id: 'icecream', icon: '🍦', name: 'Yummy Scoop', bg: '#fef9c3' },
    { id: 'turtle', icon: '🐢', name: 'Friendly Tzav', bg: '#dcfce7' },
    { id: 'heart', icon: '💖', name: 'Big Lev', bg: '#fce7f3' },
    { id: 'moon', icon: '🌙', name: 'Sleepy Yareach', bg: '#e0e7ff' },
    { id: 'panda', icon: '🐼', name: 'Cozy Panda', bg: '#f1f5f9' },
    { id: 'music', icon: '🎵', name: 'Music Note', bg: '#ede9fe' },
    { id: 'cupcake', icon: '🧁', name: 'Party Cupcake', bg: '#ffe4e6' },
    { id: 'trophy', icon: '🏆', name: 'Super Champ', bg: '#fef08a' }
  ];

  const FROG_TREATS = [
    { id: 'treat-strawberry', icon: '🍓', name: 'Juicy Berry', bg: '#ffe4e6' },
    { id: 'treat-watermelon', icon: '🍉', name: 'Melon Slice', bg: '#dcfce7' },
    { id: 'treat-apple', icon: '🍎', name: 'Crispy Apple', bg: '#fee2e2' },
    { id: 'treat-peach', icon: '🍑', name: 'Fuzzy Peach', bg: '#ffedd5' },
    { id: 'treat-cherries', icon: '🍒', name: 'Twin Cherries', bg: '#fce7f3' },
    { id: 'treat-grapes', icon: '🍇', name: 'Sweet Grapes', bg: '#ede9fe' },
    { id: 'treat-pineapple', icon: '🍍', name: 'Sunny Pineapple', bg: '#fef9c3' },
    { id: 'treat-mango', icon: '🥭', name: 'Tropical Mango', bg: '#ffedd5' },
    { id: 'treat-cookie', icon: '🍪', name: 'Choco Cookie', bg: '#fef3c7' },
    { id: 'treat-donut', icon: '🍩', name: 'Sprinkle Donut', bg: '#fce7f3' },
    { id: 'treat-waffle', icon: '🧇', name: 'Golden Waffle', bg: '#fef08a' },
    { id: 'treat-pretzel', icon: '🥨', name: 'Crunchy Pretzel', bg: '#ffedd5' },
    { id: 'treat-pancakes', icon: '🥞', name: 'Honey Pancakes', bg: '#fef3c7' },
    { id: 'treat-popsicle', icon: '🍧', name: 'Snow Cone', bg: '#e0f2fe' },
    { id: 'treat-honey', icon: '🍯', name: 'Golden Honey', bg: '#fef08a' },
    { id: 'treat-cake', icon: '🍰', name: 'Berry Shortcake', bg: '#ffe4e6' }
  ];

  const MEMORY_TOYS = [
    { id: 'toy-teddy', icon: '🧸', name: 'Cuddly Teddy', bg: '#ffedd5' },
    { id: 'toy-ducky', icon: '🐥', name: 'Sunny Chick', bg: '#fef9c3' },
    { id: 'toy-kite', icon: '🪁', name: 'Soaring Kite', bg: '#dbeafe' },
    { id: 'toy-train', icon: '🚂', name: 'Choo-Choo Train', bg: '#fee2e2' },
    { id: 'toy-yoyo', icon: '🪀', name: 'Zippy Yo-Yo', bg: '#dcfce7' },
    { id: 'toy-puzzle', icon: '🧩', name: 'Jigsaw Piece', bg: '#ede9fe' },
    { id: 'toy-drum', icon: '🥁', name: 'Marching Drum', bg: '#ffe4e6' },
    { id: 'toy-carousel', icon: '🎠', name: 'Pony Ride', bg: '#fce7f3' },
    { id: 'toy-robot', icon: '🤖', name: 'Friendly Bot', bg: '#e0f2fe' },
    { id: 'toy-castle', icon: '🏰', name: 'Story Castle', bg: '#ede9fe' },
    { id: 'toy-sailboat', icon: '⛵', name: 'Little Sailboat', bg: '#cffafe' },
    { id: 'toy-paint', icon: '🎨', name: 'Paint Palette', bg: '#fef3c7' },
    { id: 'toy-guitar', icon: '🎸', name: 'Rockin Guitar', bg: '#fee2e2' },
    { id: 'toy-skate', icon: '🛼', name: 'Roller Skate', bg: '#fce7f3' },
    { id: 'toy-wand', icon: '🪄', name: 'Sparkle Wand', bg: '#f3e8ff' },
    { id: 'toy-gift', icon: '🎁', name: 'Surprise Box', bg: '#fef08a' }
  ];

  const FLASHLIGHT_GEMS = [
    { id: 'gem-diamond', icon: '💎', name: 'Sky Diamond', bg: '#cffafe' },
    { id: 'gem-star', icon: '🌟', name: 'Glowing Star', bg: '#fef08a' },
    { id: 'gem-shooting', icon: '🌠', name: 'Shooting Star', bg: '#e0e7ff' },
    { id: 'gem-crescent', icon: '🌙', name: 'Golden Moon', bg: '#fef3c7' },
    { id: 'gem-owl', icon: '🦉', name: 'Wise Night Owl', bg: '#ffedd5' },
    { id: 'gem-lantern', icon: '🏮', name: 'Cozy Lantern', bg: '#fee2e2' },
    { id: 'gem-crystal', icon: '🔮', name: 'Violet Orb', bg: '#f3e8ff' },
    { id: 'gem-firefly', icon: '✨', name: 'Firefly Spark', bg: '#fef9c3' },
    { id: 'gem-key', icon: '🗝️', name: 'Secret Key', bg: '#f1f5f9' },
    { id: 'gem-planet', icon: '🪐', name: 'Ringed Planet', bg: '#ede9fe' },
    { id: 'gem-comet', icon: '☄️', name: 'Bright Comet', bg: '#ffedd5' },
    { id: 'gem-mushroom', icon: '🍄', name: 'Forest Shroom', bg: '#ffe4e6' },
    { id: 'gem-hedgehog', icon: '🦔', name: 'Night Hedgehog', bg: '#fef3c7' },
    { id: 'gem-frog', icon: '🐸', name: 'Peeper Frog', bg: '#dcfce7' },
    { id: 'gem-compass', icon: '🧭', name: 'Gold Compass', bg: '#fef08a' },
    { id: 'gem-medal', icon: '🏅', name: 'Seeker Medal', bg: '#fef9c3' }
  ];

  const PRIZE_COLLECTIONS = {
    bubble: {
      gameId: 'bubble',
      gameTitle: 'Bubble Pop',
      prizeSingular: 'Bubble Sticker',
      prizePlural: 'Bubble Stickers',
      badgeIcon: '⭐',
      accent: '#facc15',
      items: STICKERS
    },
    frog: {
      gameId: 'frog',
      gameTitle: 'Hungry Frog',
      prizeSingular: 'Frog Treat',
      prizePlural: 'Frog Treats',
      badgeIcon: '🍓',
      accent: '#4ade80',
      items: FROG_TREATS
    },
    memory: {
      gameId: 'memory',
      gameTitle: 'Flip & Match',
      prizeSingular: 'Cuddly Toy',
      prizePlural: 'Toy Shelf',
      badgeIcon: '🧸',
      accent: '#c084fc',
      items: MEMORY_TOYS
    },
    flashlight: {
      gameId: 'flashlight',
      gameTitle: 'Flashlight Seek',
      prizeSingular: 'Night Gem',
      prizePlural: 'Night Gems',
      badgeIcon: '💎',
      accent: '#38bdf8',
      items: FLASHLIGHT_GEMS
    }
  };

  const GAMES_CATALOG = [
    {
      id: 'bubble',
      title: 'Bubble Pop',
      tagline: 'Pop floating rainbow bubbles!',
      icon: '🫧',
      prizeIcon: '⭐',
      prizeLabel: 'Stickers',
      themeClass: 'gcard-bubble'
    },
    {
      id: 'frog',
      title: 'Hungry Frog',
      tagline: 'Zap letter snacks with Freddie’s tongue!',
      icon: '🐸',
      prizeIcon: '🍓',
      prizeLabel: 'Treats',
      themeClass: 'gcard-frog'
    },
    {
      id: 'memory',
      title: 'Flip & Match',
      tagline: 'Turn over cards to find matching pairs!',
      icon: '🃏',
      prizeIcon: '🧸',
      prizeLabel: 'Toys',
      themeClass: 'gcard-memory'
    },
    {
      id: 'flashlight',
      title: 'Flashlight Seek',
      tagline: 'Shine your beam in the starry garden!',
      icon: '🔦',
      prizeIcon: '💎',
      prizeLabel: 'Gems',
      themeClass: 'gcard-flashlight'
    }
  ];

  const PRAISE_PHRASES = [
    'Yay! You found it!',
    'Awesome job!',
    'Kol HaKavod!',
    'Super!',
    'You did it!',
    'Way to go!',
    'So smart!',
    'Hooray!'
  ];

  window.LWG = window.LWG || {};
  window.LWG.data = {
    ENGLISH_UPPER,
    ENGLISH_LETTERS,
    HEBREW_REGULAR,
    HEBREW_FINALS,
    HEBREW_LETTERS,
    ALL_LETTERS,
    BY_ID,
    PRESETS,
    STICKERS,
    FROG_TREATS,
    MEMORY_TOYS,
    FLASHLIGHT_GEMS,
    PRIZE_COLLECTIONS,
    GAMES_CATALOG,
    PRAISE_PHRASES
  };
})();

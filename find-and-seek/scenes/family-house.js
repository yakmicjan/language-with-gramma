/* Find & Seek — Scene 2: Family Home (הַבַּיִת)
 * Focused 5-room cutaway illustration (1344x756) where every object is large
 * and easy to click. Roof/chimney/clouds/flowers outside are marked
 * `exploreOnly: true` so the quiz focuses on the 5 rooms inside.
 */
window.FIND_SEEK_SCENES = window.FIND_SEEK_SCENES || [];

window.FIND_SEEK_SCENES.push({
  id: 'family-house',
  worldUnlockStars: 35,
  titleEn: 'Family Home',
  titleHe: 'הַבַּיִת',
  icon: '🏠',
  image: 'scenes/family-house.jpg',
  width: 1344,
  height: 756,
  sections: [
    { id: 'bedroom', labelEn: 'Bedroom', labelHe: 'חֶדֶר שֵׁנָה', icon: '🛏️', cats: ['bedroom'], unlockStars: 0, focus: [22, 44] },
    { id: 'bathroom', labelEn: 'Bathroom', labelHe: 'חֶדֶר אַמְבַּטְיָה', icon: '🛁', cats: ['bathroom'], unlockStars: 10, focus: [50, 44] },
    { id: 'playroom', labelEn: 'Playroom', labelHe: 'חֶדֶר מִשְׂחָקִים', icon: '🧸', cats: ['playroom'], unlockStars: 20, focus: [76, 44] },
    { id: 'kitchen', labelEn: 'Kitchen', labelHe: 'מִטְבָּח', icon: '🍳', cats: ['kitchen'], unlockStars: 34, focus: [29, 78] },
    { id: 'living', labelEn: 'Living & Entry', labelHe: 'סָלוֹן', icon: '🛋️', cats: ['living'], unlockStars: 50, focus: [70, 78] }
  ],
  categories: [
    { id: 'all', labelEn: 'All', labelHe: 'הַכֹּל', icon: '✨' },
    { id: 'bedroom', labelEn: 'Bedroom', labelHe: 'חֶדֶר שֵׁנָה', icon: '🛏️' },
    { id: 'bathroom', labelEn: 'Bathroom', labelHe: 'חֶדֶר אַמְבַּטְיָה', icon: '🛁' },
    { id: 'playroom', labelEn: 'Playroom', labelHe: 'חֶדֶר מִשְׂחָקִים', icon: '🧸' },
    { id: 'kitchen', labelEn: 'Kitchen', labelHe: 'מִטְבָּח', icon: '🍳' },
    { id: 'living', labelEn: 'Living & Entry', labelHe: 'סָלוֹן', icon: '🛋️' },
    { id: 'outside', labelEn: 'Outside', labelHe: 'בַּחוּץ', icon: '🌷' }
  ],
  items: [
    // ---------- UPSTAIRS LEFT: BEDROOM ----------
    { id: 'flower_pic', he: 'תְּמוּנָה', def: 'הַתְּמוּנָה', en: 'Picture', cat: 'bedroom', box: [13.5, 31.2, 3.0, 6.2] },
    { id: 'lamp', he: 'מְנוֹרָה', def: 'הַמְּנוֹרָה', en: 'Lamp', cat: 'bedroom', box: [9.5, 40.5, 3.1, 8.6] },
    { id: 'alarm_clock', he: 'שָׁעוֹן מְעוֹרֵר', def: 'הַשָּׁעוֹן הַמְּעוֹרֵר', en: 'Alarm clock', cat: 'bedroom', box: [12.0, 45.2, 2.2, 4.4] },
    { id: 'nightstand', he: 'שִׁדָּה', def: 'הַשִּׁדָּה', speak: 'שִׁידָּה', speakDef: 'הַשִּׁידָּה', en: 'Nightstand', cat: 'bedroom', box: [9.4, 48.2, 4.8, 7.6] },
    { id: 'pillow', he: 'כָּרִית', def: 'הַכָּרִית', en: 'Pillow', cat: 'bedroom', box: [14.8, 41.2, 4.2, 4.4] },
    { id: 'blanket', he: 'שְׂמִיכָה', def: 'הַשְּׂמִיכָה', en: 'Blanket', cat: 'bedroom', box: [16.5, 44.0, 8.6, 8.0] },
    { id: 'bed', he: 'מִטָּה', def: 'הַמִּטָּה', speak: 'מִיטָּה', speakDef: 'הַמִּיטָּה', en: 'Bed', cat: 'bedroom', box: [13.5, 39.2, 13.6, 15.6] },
    { id: 'slippers', he: 'נַעֲלֵי בַּיִת', def: 'נַעֲלֵי הַבַּיִת', en: 'Slippers', cat: 'bedroom', box: [16.8, 53.5, 4.2, 3.6] },
    { id: 'curtains', he: 'וִילוֹן', def: 'הַוִּילוֹן', en: 'Curtains', cat: 'bedroom', box: [19.4, 29.6, 7.6, 10.6] },
    { id: 'window_bed', he: 'חַלּוֹן', def: 'הַחַלּוֹן', en: 'Window', cat: 'bedroom', box: [21.2, 31.2, 4.2, 8.2] },
    { id: 'mirror_bed', he: 'מַרְאָה', def: 'הַמַּרְאָה', en: 'Mirror', cat: 'bedroom', box: [28.4, 33.0, 3.4, 15.8] },
    { id: 'wardrobe', he: 'אָרוֹן', def: 'הָאָרוֹן', en: 'Wardrobe', cat: 'bedroom', box: [32.2, 30.8, 4.2, 22.8] },
    { id: 'rug_bed', he: 'שָׁטִיחַ', def: 'הַשָּׁטִיחַ', en: 'Rug', cat: 'bedroom', box: [26.8, 51.4, 8.6, 5.4] },
    { id: 'teddy', he: 'דֻּבּוֹן', def: 'הַדֻּבּוֹן', speak: 'דּוּבּוֹן', speakDef: 'הַדּוּבּוֹן', en: 'Teddy bear', cat: 'bedroom', box: [32.0, 46.8, 4.4, 8.2] },

    // ---------- UPSTAIRS CENTER: BATHROOM ----------
    { id: 'shower', he: 'מִקְלַחַת', def: 'הַמִּקְלַחַת', en: 'Shower', cat: 'bathroom', box: [39.6, 29.2, 4.0, 15.8] },
    { id: 'duck', he: 'בַּרְוָז', def: 'הַבַּרְוָז', speak: 'בַּרְווָז', speakDef: 'הַבַּרְווָז', en: 'Rubber duck', cat: 'bathroom', box: [43.0, 40.8, 2.8, 4.8] },
    { id: 'bathtub', he: 'אַמְבַּטְיָה', def: 'הָאַמְבַּטְיָה', en: 'Bathtub', cat: 'bathroom', box: [38.2, 43.2, 9.8, 12.6] },
    { id: 'soap', he: 'סַבּוֹן', def: 'הַסַּבּוֹן', en: 'Soap', cat: 'bathroom', box: [47.2, 35.8, 2.6, 3.2] },
    { id: 'toothbrush', he: 'מִבְרֶשֶׁת שִׁנַּיִם', def: 'מִבְרֶשֶׁת הַשִּׁנַּיִם', speak: 'מִבְרֶשֶׁת שִׁינַּיִם', speakDef: 'מִבְרֶשֶׁת הַשִּׁינַּיִם', en: 'Toothbrush', cat: 'bathroom', box: [51.6, 34.4, 2.2, 5.2] },
    { id: 'sink', he: 'כִּיּוֹר', def: 'הַכִּיּוֹר', en: 'Sink', cat: 'bathroom', box: [48.2, 39.2, 5.8, 13.0] },
    { id: 'towel', he: 'מַגֶּבֶת', def: 'הַמַּגֶּבֶת', en: 'Towel', cat: 'bathroom', box: [54.6, 35.2, 4.2, 6.2] },
    { id: 'toilet', he: 'שֵׁרוּתִים', def: 'הַשֵּׁרוּתִים', speak: 'שֵׁירוּתִים', speakDef: 'הַשֵּׁירוּתִים', en: 'Toilet', cat: 'bathroom', box: [54.8, 41.2, 6.0, 12.8] },
    { id: 'laundry_basket', he: 'סַל כְּבִיסָה', def: 'סַל הַכְּבִיסָה', en: 'Laundry basket', cat: 'bathroom', box: [58.0, 48.0, 4.4, 8.8] },

    // ---------- UPSTAIRS RIGHT: PLAYROOM & STUDY ----------
    { id: 'books', he: 'סְפָרִים', def: 'הַסְּפָרִים', en: 'Books', cat: 'playroom', box: [63.2, 34.2, 5.6, 6.0] },
    { id: 'bookshelf', he: 'סִפְרִיָּה', def: 'הַסִּפְרִיָּה', speak: 'סִפְרִיָּיה', speakDef: 'הַסִּפְרִיָּיה', en: 'Bookshelf', cat: 'playroom', box: [63.2, 39.2, 5.8, 12.8] },
    { id: 'soccer_ball', he: 'כַּדּוּרֶגֶל', def: 'הַכַּדּוּרֶגֶל', en: 'Soccer ball', cat: 'playroom', box: [64.4, 51.4, 3.8, 5.4] },
    { id: 'globe', he: 'גְּלוֹבּוּס', def: 'הַגְּלוֹבּוּס', en: 'Globe', cat: 'playroom', box: [70.6, 36.2, 3.4, 6.6] },
    { id: 'laptop', he: 'מַחְשֵׁב נַיָּד', def: 'הַמַּחְשֵׁב הַנַּיָּד', speak: 'מַחְשֵׁב נַיָּיד', speakDef: 'הַמַּחְשֵׁב הַנַּיָּיד', en: 'Laptop', cat: 'playroom', box: [74.0, 36.8, 4.4, 5.8] },
    { id: 'pencils', he: 'עֶפְרוֹנוֹת', def: 'הָעֶפְרוֹנוֹת', en: 'Pencils', cat: 'playroom', box: [78.4, 36.2, 2.2, 6.2] },
    { id: 'desk_chair', he: 'כִּסֵּא', def: 'הַכִּסֵּא', speak: 'כִּיסֵּא', speakDef: 'הַכִּיסֵּא', en: 'Chair', cat: 'playroom', box: [74.4, 43.2, 3.8, 8.6] },
    { id: 'desk', he: 'שֻׁלְחַן כְּתִיבָה', def: 'שֻׁלְחַן הַכְּתִיבָה', speak: 'שׁוּלְחַן כְּתִיבָה', speakDef: 'שׁוּלְחַן הַכְּתִיבָה', en: 'Desk', cat: 'playroom', box: [70.2, 41.2, 11.4, 10.6] },
    { id: 'mouse', he: 'עַכְבָּר', def: 'הָעַכְבָּר', en: 'Mouse', cat: 'playroom', box: [70.0, 44.2, 5.4, 11.2] },
    { id: 'train', he: 'רַכֶּבֶת', def: 'הָרַכֶּבֶת', en: 'Toy train', cat: 'playroom', box: [73.2, 50.8, 8.6, 5.8] },
    { id: 'backpack', he: 'תִּיק', def: 'הַתִּיק', en: 'Backpack', cat: 'playroom', box: [81.6, 44.8, 3.4, 6.8] },
    { id: 'blocks', he: 'קֻבִּיּוֹת', def: 'הַקֻּבִּיּוֹת', speak: 'קוּבִּיּוֹת', speakDef: 'הַקּוּבִּיּוֹת', en: 'Blocks', cat: 'playroom', box: [82.0, 50.8, 4.4, 6.2] },
    { id: 'window_play', he: 'חַלּוֹן', def: 'הַחַלּוֹן', en: 'Window', cat: 'playroom', box: [84.2, 29.8, 4.6, 13.8] },
    { id: 'guitar', he: 'גִּיטָרָה', def: 'הַגִּיטָרָה', en: 'Guitar', cat: 'playroom', box: [85.8, 40.4, 4.8, 16.4] },

    // ---------- DOWNSTAIRS LEFT: KITCHEN ----------
    { id: 'broom', he: 'מַטְאֲטֵא', def: 'הַמַּטְאֲטֵא', en: 'Broom', cat: 'kitchen', boxes: [[10.0, 82.0, 4.2, 12.2], [9.8, 70.5, 2.0, 12.0]] },
    { id: 'fridge', he: 'מְקָרֵר', def: 'הַמְּקָרֵר', en: 'Fridge', cat: 'kitchen', box: [11.2, 65.5, 8.2, 26.8] },
    { id: 'kettle', he: 'קֻמְקוּם', def: 'הַקֻּמְקוּם', speak: 'קוּמְקוּם', speakDef: 'הַקּוּמְקוּם', en: 'Kettle', cat: 'kitchen', box: [20.6, 70.8, 3.2, 4.6] },
    { id: 'cat', he: 'חָתוּל', def: 'הֶחָתוּל', en: 'Cat', cat: 'kitchen', box: [22.2, 66.4, 7.6, 20.6] },
    { id: 'pot', he: 'סִיר', def: 'הַסִּיר', en: 'Pot', cat: 'kitchen', box: [29.0, 72.2, 3.2, 3.4] },
    { id: 'frying_pan', he: 'מַחֲבַת', def: 'הַמַּחֲבַת', en: 'Frying pan', cat: 'kitchen', box: [31.8, 72.4, 4.3, 3.4] },
    { id: 'spatula', he: 'מָרִית', def: 'הַמָּרִית', en: 'Spatula', cat: 'kitchen', box: [36.2, 70.0, 3.0, 3.6] },
    { id: 'stove', he: 'תַּנּוּר', def: 'הַתַּנּוּר', en: 'Stove & oven', cat: 'kitchen', box: [28.4, 74.2, 6.2, 8.4] },
    { id: 'toaster', he: 'טוֹסְטֶר', def: 'הַטּוֹסְטֶר', en: 'Toaster', cat: 'kitchen', box: [39.6, 71.0, 3.4, 4.6] },
    { id: 'microwave', he: 'מִיקְרוֹגַל', def: 'הַמִּיקְרוֹגַל', en: 'Microwave', cat: 'kitchen', box: [43.7, 70.0, 4.8, 5.2] },
    { id: 'trash_can', he: 'פַּח', def: 'הַפַּח', en: 'Trash can', cat: 'kitchen', box: [46.2, 80.2, 3.2, 7.6] },
    { id: 'fruit_bowl', he: 'קְעָרַת פֵּרוֹת', def: 'קְעָרַת הַפֵּרוֹת', speak: 'קְעָרַת פֵּירוֹת', speakDef: 'קְעָרַת הַפֵּירוֹת', en: 'Fruit bowl', cat: 'kitchen', box: [34.0, 77.4, 4.0, 5.8] },
    { id: 'cup_kitch', he: 'כּוֹס', def: 'הַכּוֹס', en: 'Cup', cat: 'kitchen', box: [38.1, 78.6, 1.5, 3.4] },
    { id: 'plates', he: 'צַלַּחַת', def: 'הַצַּלַּחַת', en: 'Plate', cat: 'kitchen', boxes: [[31.2, 80.8, 3.2, 2.4], [38.9, 80.8, 3.1, 2.5]] },
    { id: 'spoon', he: 'כַּף', def: 'הַכַּף', en: 'Spoon', cat: 'kitchen', box: [36.6, 81.8, 2.2, 2.6] },
    { id: 'knife', he: 'סַכִּין', def: 'הַסַּכִּין', en: 'Knife', cat: 'kitchen', box: [31.1, 83.0, 3.1, 1.6] },
    { id: 'kitchen_table', he: 'שֻׁלְחָן', def: 'הַשֻּׁלְחָן', speak: 'שׁוּלְחָן', speakDef: 'הַשּׁוּלְחָן', en: 'Table', cat: 'kitchen', box: [29.8, 80.2, 13.0, 13.0] },
    { id: 'kitchen_chair', he: 'כִּסֵּא', def: 'הַכִּסֵּא', speak: 'כִּיסֵּא', speakDef: 'הַכִּיסֵּא', en: 'Chair', cat: 'kitchen', boxes: [[27.0, 77.6, 3.8, 14.2], [41.8, 78.8, 3.6, 14.0]] },

    // ---------- DOWNSTAIRS RIGHT: LIVING ROOM & ENTRY ----------
    { id: 'plant', he: 'עָצִיץ', def: 'הָעָצִיץ', en: 'Potted plant', cat: 'living', box: [50.4, 80.2, 3.8, 13.6] },
    { id: 'tv', he: 'טֶלֶוִיזְיָה', def: 'הַטֶּלֶוִיזְיָה', speak: 'טֶלֶווִיזְיָה', speakDef: 'הַטֶּלֶווִיזְיָה', en: 'TV', cat: 'living', box: [51.8, 69.2, 5.6, 14.2] },
    { id: 'floor_lamp', he: 'מְנוֹרָה עוֹמֶדֶת', def: 'הַמְּנוֹרָה הָעוֹמֶדֶת', en: 'Floor lamp', cat: 'living', box: [58.8, 65.2, 3.6, 20.6] },
    { id: 'living_pic', he: 'תְּמוּנָה', def: 'הַתְּמוּנָה', en: 'Picture', cat: 'living', box: [65.2, 62.2, 7.6, 8.8] },
    { id: 'clock', he: 'שָׁעוֹן', def: 'הַשָּׁעוֹן', en: 'Clock', cat: 'living', box: [75.8, 63.2, 3.6, 6.2] },
    { id: 'rabbit', he: 'אַרְנָב', def: 'הָאַרְנָב', en: 'Rabbit', cat: 'living', box: [69.8, 65.8, 5.4, 17.6] },
    { id: 'book_rabbit', he: 'סֵפֶר', def: 'הַסֵּפֶר', en: 'Book', cat: 'living', box: [69.6, 75.8, 3.8, 5.0] },
    { id: 'cushion', he: 'כָּרִית', def: 'הַכָּרִית', en: 'Pillow', cat: 'living', boxes: [[63.8, 74.2, 3.2, 6.2], [66.6, 75.0, 2.8, 5.2]] },
    { id: 'sofa', he: 'סַפָּה', def: 'הַסַּפָּה', en: 'Sofa', cat: 'living', box: [61.6, 73.2, 16.4, 12.2] },
    { id: 'coffee_table', he: 'שֻׁלְחַן קָפֶה', def: 'שֻׁלְחַן הַקָּפֶה', speak: 'שׁוּלְחַן קָפֶה', speakDef: 'שׁוּלְחַן הַקָּפֶה', en: 'Coffee table', cat: 'living', box: [64.2, 83.2, 11.2, 8.2] },
    { id: 'rug_living', he: 'שָׁטִיחַ', def: 'הַשָּׁטִיחַ', en: 'Rug', cat: 'living', box: [59.0, 86.2, 22.0, 7.6] },
    { id: 'umbrella', he: 'מִטְרִיָּה', def: 'הַמִּטְרִיָּה', speak: 'מִטְרִיָּיה', speakDef: 'הַמִּטְרִיָּיה', en: 'Umbrella', cat: 'living', box: [78.4, 72.8, 3.8, 12.8] },
    { id: 'shoes', he: 'נַעֲלַיִם', def: 'הַנַּעֲלַיִם', en: 'Shoes', cat: 'living', box: [81.6, 86.2, 3.6, 4.0] },
    { id: 'door', he: 'דֶּלֶת', def: 'הַדֶּלֶת', en: 'Door', cat: 'living', box: [82.6, 65.2, 5.8, 22.4] },
    { id: 'keys', he: 'מַפְתֵּחוֹת', def: 'הַמַּפְתֵּחוֹת', en: 'Keys', cat: 'living', box: [88.6, 71.2, 2.4, 6.2] },
    { id: 'pet_bowl', he: 'קְעָרָה', def: 'הַקְּעָרָה', en: 'Pet bowl', cat: 'living', box: [85.6, 91.2, 3.2, 3.6] },

    // ---------- OUTSIDE (EXPLORE ONLY — keeps quiz focused on the 5 rooms!) ----------
    { id: 'chimney', he: 'אֲרֻבָּה', def: 'הָאֲרֻבָּה', speak: 'אֲרוּבָּה', speakDef: 'הָאֲרוּבָּה', en: 'Chimney', cat: 'outside', exploreOnly: true, box: [59.4, 4.4, 4.8, 10.2] },
    { id: 'roof', he: 'גַּג', def: 'הַגַּג', en: 'Roof', cat: 'outside', exploreOnly: true, box: [10.0, 9.0, 78.0, 12.6] },
    { id: 'cloud', he: 'עָנָן', def: 'הָעָנָן', en: 'Cloud', cat: 'outside', exploreOnly: true, boxes: [[0.0, 4.2, 9.0, 8.8], [91.5, 9.5, 8.5, 9.2], [93.0, 38.0, 7.0, 8.5]] },
    { id: 'flowers', he: 'פְּרָחִים', def: 'הַפְּרָחִים', en: 'Flowers', cat: 'outside', exploreOnly: true, boxes: [[0.0, 78.0, 7.6, 17.5], [92.4, 78.0, 7.6, 17.5]] }
  ],
  clues: [
    // ---------- SECTION 1: BEDROOM ----------
    { id: 'hc_bed', he: 'מְצָא רָהִיט רַךְ שֶׁיְּשֵׁנִים עָלָיו בַּלַּיְלָה.', en: 'Find a cozy piece of furniture you sleep on at night.', validIds: ['bed'] },
    { id: 'hc_pillow', he: 'מְצָא מַשֶּׁהוּ רַךְ שֶׁמַּנִּיחִים עָלָיו אֶת הָרֹאשׁ.', speakHe: 'מְצָא מַשֶּׁהוּ רַךְ שֶׁמַּנִּיחִים עָלָיו אֶת הָרוֹאשׁ', en: 'Find something soft you rest your head on.', validIds: ['pillow', 'cushion'] },
    { id: 'hc_blanket', he: 'מְצָא מַשֶּׁהוּ שֶׁמִּתְכַּסִּים בּוֹ כְּדֵי שֶׁיִּהְיֶה חַם.', en: 'Find something warm you cover yourself with in bed.', validIds: ['blanket'] },
    { id: 'hc_alarm', he: 'מְצָא מַשֶּׁהוּ שֶׁמְּצַלְצֵל בַּבֹּקֶר כְּדֵי לְהָעִיר אוֹתְךָ.', speakHe: 'מְצָא מַשֶּׁהוּ שֶׁמְּצַלְצֵל בַּבּוֹקֶר כְּדֵי לְהָעִיר אוֹתְךָ', en: 'Find something that rings in the morning to wake you up.', validIds: ['alarm_clock'] },
    { id: 'hc_light', he: 'מְצָא מַשֶּׁהוּ שֶׁמֵּאִיר אֶת הַחֶדֶר כְּשֶׁחָשׁוּךְ.', en: 'Find something that gives light when the room is dark.', validIds: ['lamp', 'floor_lamp'] },
    { id: 'hc_mirror', he: 'מְצָא זְכוּכִית שֶׁרוֹאִים בָּהּ אֶת הַפָּנִים שֶׁלְּךָ.', en: 'Find the glass where you can see your own reflection.', validIds: ['mirror_bed'] },
    { id: 'hc_wardrobe', he: 'מְצָא אָרוֹן גָּבוֹהַּ שֶׁשּׁוֹמְרִים בּוֹ בְּגָדִים.', en: 'Find a tall closet where clothes are kept.', validIds: ['wardrobe'] },
    { id: 'hc_teddy', he: 'מְצָא צַעֲצוּעַ פַּרְוָתִי וְרַךְ בְּצוּרַת דֹּב.', speakHe: 'מְצָא צַעֲצוּעַ פַּרְווָתִי וְרַךְ בְּצוּרַת דּוֹב', en: 'Find a soft cuddly toy shaped like a bear.', validIds: ['teddy'] },
    { id: 'hc_slippers', he: 'מְצָא מַשֶּׁהוּ רַךְ שֶׁנּוֹעֲלִים עַל הָרַגְלַיִם לְיַד הַמִּטָּה.', speakHe: 'מְצָא מַשֶּׁהוּ רַךְ שֶׁנּוֹעֲלִים עַל הָרַגְלַיִם לְיַד הַמִּיטָּה', en: 'Find something cozy you wear on your feet beside the bed.', validIds: ['slippers'] },
    { id: 'hc_window', he: 'מְצָא פֶּתַח בַּקִּיר עִם זְכוּכִית שֶׁרוֹאִים דַּרְכּוֹ הַחוּצָה.', en: 'Find a glass opening in the wall for looking outside.', validIds: ['window_bed', 'window_play', 'curtains'] },

    // ---------- SECTION 2: BATHROOM ----------
    { id: 'hc_bathtub', he: 'מְצָא מָקוֹם גָּדוֹל עִם מַיִם וְקֶצֶף שֶׁמִּתְרַחֲצִים בּוֹ.', en: 'Find where you sit in warm water to take a bath.', validIds: ['bathtub', 'shower'] },
    { id: 'hc_duck', he: 'מְצָא צַעֲצוּעַ צָהֹב שֶׁצָּף בָּאַמְבַּטְיָה.', speakHe: 'מְצָא צַעֲצוּעַ צָהוֹב שֶׁצָּף בָּאַמְבַּטְיָה', en: 'Find a yellow toy floating in the bathtub.', validIds: ['duck'] },
    { id: 'hc_toothbrush', he: 'מְצָא כְּלִי קָטָן שֶׁמְּצַחְצְחִים בּוֹ שִׁנַּיִם.', speakHe: 'מְצָא כְּלִי קָטָן שֶׁמְּצַחְצְחִים בּוֹ שִׁינַּיִם', en: 'Find what you use to brush your teeth.', validIds: ['toothbrush'] },
    { id: 'hc_soap', he: 'מְצָא מַשֶּׁהוּ שֶׁשּׁוֹטְפִים בּוֹ אֶת הַיָּדַיִם עִם מַיִם.', en: 'Find what you rub on your hands to wash them clean.', validIds: ['soap', 'sink'] },
    { id: 'hc_towel', he: 'מְצָא בַּד רַךְ שֶׁמְּנַגְּבִים בּוֹ יָדַיִם אַחֲרֵי מִקְלַחַת.', en: 'Find a soft cloth used to dry off after washing.', validIds: ['towel'] },
    { id: 'hc_laundry', he: 'מְצָא סַל לִבְגָדִים מְלֻכְלָכִים בַּאֲמְבַּטְיָה.', speakHe: 'מְצָא סַל לִבְגָדִים מְלוּכְלָכִים בָּאַמְבַּטְיָה', en: 'Find the basket for dirty clothes in the bathroom.', validIds: ['laundry_basket'] },

    // ---------- SECTION 3: PLAYROOM & STUDY ----------
    { id: 'hc_laptop', he: 'מְצָא מַכְשִׁיר עִם מָסָךְ וּמִקְלֶדֶת עַל שֻׁלְחַן הַכְּתִיבָה.', speakHe: 'מְצָא מַכְשִׁיר עִם מָסָךְ וּמִקְלֶדֶת עַל שׁוּלְחַן הַכְּתִיבָה', en: 'Find a computer with a screen and keyboard on the desk.', validIds: ['laptop'] },
    { id: 'hc_globe', he: 'מְצָא כַּדּוּר עָגֹל שֶׁמַּרְאֶה אֶת כָּל הָעוֹלָם.', speakHe: 'מְצָא כַּדּוּר עָגוֹל שֶׁמַּרְאֶה אֶת כָּל הָעוֹלָם', en: 'Find a round model of Planet Earth.', validIds: ['globe'] },
    { id: 'hc_guitar', he: 'מְצָא כְּלִי נְגִינָה עִם מֵיתָרִים שֶׁמְּנַגְּנִים בּוֹ מוּזִיקָה.', en: 'Find a musical instrument with strings.', validIds: ['guitar'] },
    { id: 'hc_soccer', he: 'מְצָא כַּדּוּר שָׁחֹר וְלָבָן שֶׁבּוֹעֲטִים בָּרֶגֶל.', speakHe: 'מְצָא כַּדּוּר שָׁחוֹר וְלָבָן שֶׁבּוֹעֲטִים בָּרֶגֶל', en: 'Find a black-and-white ball that you kick.', validIds: ['soccer_ball'] },
    { id: 'hc_read', he: 'מְצָא מַשֶּׁהוּ עִם דַּפִּים שֶׁקּוֹרְאִים בּוֹ סִפּוּרִים.', speakHe: 'מְצָא מַשֶּׁהוּ עִם דַּפִּים שֶׁקּוֹרְאִים בּוֹ סִיפּוּרִים', en: 'Find something with pages full of stories to read.', validIds: ['books', 'book_rabbit', 'bookshelf'] },
    { id: 'hc_train', he: 'מְצָא צַעֲצוּעַ עִם גַּלְגַּלִּים שֶׁנּוֹסֵעַ עַל פַּסִּים.', en: 'Find a wooden toy on wheels that rides on tracks.', validIds: ['train'] },
    { id: 'hc_blocks', he: 'מְצָא צַעֲצוּעִים צִבְעוֹנִיִּים שֶׁבּוֹנִים מֵהֶם מִגְדָּל.', en: 'Find colorful toy cubes used for building towers.', validIds: ['blocks'] },
    { id: 'hc_backpack', he: 'מְצָא תִּיק שֶׁלּוֹקְחִים עַל הַגַּב לְבֵית הַסֵּפֶר.', en: 'Find the bag you carry on your back to school.', validIds: ['backpack'] },
    { id: 'hc_pencils', he: 'מְצָא כֵּלִים בְּכוֹס עַל הַשֻּׁלְחָן שֶׁכּוֹתְבִים וּמְצַיְּרִים בָּהֶם.', speakHe: 'מְצָא כֵּלִים בְּכוֹס עַל הַשּׁוּלְחָן שֶׁכּוֹתְבִים וּמְצַיְּירִים בָּהֶם', en: 'Find tools in a cup used for writing and drawing.', validIds: ['pencils'] },

    // ---------- SECTION 4: KITCHEN ----------
    { id: 'hc_kettle', he: 'מְצָא כְּלִי שֶׁמַּרְתִּיחִים בּוֹ מַיִם חַמִּים לְתֵה.', en: 'Find what boils hot water for tea.', validIds: ['kettle'] },
    { id: 'hc_cookware', he: 'מְצָא כְּלִי עַל הַתַּנּוּר שֶׁמְּבַשְּׁלִים אוֹ מְטַגְּנִים בּוֹ.', en: 'Find a pot or pan on top of the stove.', validIds: ['pot', 'frying_pan'] },
    { id: 'hc_knife', he: 'מְצָא כְּלִי עַל הַשֻּׁלְחָן שֶׁחוֹתְכִים בּוֹ אֹכֶל.', speakHe: 'מְצָא כְּלִי עַל הַשּׁוּלְחָן שֶׁחוֹתְכִים בּוֹ אוֹכֶל', en: 'Find the utensil on the table used to cut food.', validIds: ['knife'] },
    { id: 'hc_spoon', he: 'מְצָא כְּלִי עַל הַשֻּׁלְחָן שֶׁאוֹכְלִים בּוֹ מָרָק.', speakHe: 'מְצָא כְּלִי עַל הַשּׁוּלְחָן שֶׁאוֹכְלִים בּוֹ מָרָק', en: 'Find the utensil on the table used to eat soup.', validIds: ['spoon'] },
    { id: 'hc_plate', he: 'מְצָא כְּלִי עָגֹל עַל הַשֻּׁלְחָן שֶׁשָּׂמִים עָלָיו אֹכֶל.', speakHe: 'מְצָא כְּלִי עָגוֹל עַל הַשּׁוּלְחָן שֶׁשָּׂמִים עָלָיו אוֹכֶל', en: 'Find a round dish on the table that holds your meal.', validIds: ['plates'] },
    { id: 'hc_fridge', he: 'מְצָא אָרוֹן גָּדוֹל וְקַר בַּמִּטְבָּח שֶׁשּׁוֹמֵר עַל הָאֹכֶל.', speakHe: 'מְצָא אָרוֹן גָּדוֹל וְקַר בַּמִּטְבָּח שֶׁשּׁוֹמֵר עַל הָאוֹכֶל', en: 'Find the big cold appliance in the kitchen.', validIds: ['fridge'] },
    { id: 'hc_heat_food', he: 'מְצָא מַכְשִׁיר בַּמִּטְבָּח שֶׁמְּחַמְּמִים אוֹ קוֹלִים בּוֹ לֶחֶם וְאֹכֶל.', speakHe: 'מְצָא מַכְשִׁיר בַּמִּטְבָּח שֶׁמְּחַמְּמִים אוֹ קוֹלִים בּוֹ לֶחֶם וְאוֹכֶל', en: 'Find a kitchen appliance that heats food or toasts bread.', validIds: ['toaster', 'microwave', 'stove'] },
    { id: 'hc_broom', he: 'מְצָא כְּלִי בַּמִּטְבָּח שֶׁמְּנַקִּים בּוֹ אֶת הָרִצְפָּה.', en: 'Find the tool in the kitchen used to sweep the floor.', validIds: ['broom'] },
    { id: 'hc_trash', he: 'מְצָא הֵיכָן זוֹרְקִים זֶבֶל בַּמִּטְבָּח.', en: 'Find where you throw away garbage in the kitchen.', validIds: ['trash_can'] },
    { id: 'hc_chair', he: 'מְצָא רָהִיט שֶׁיּוֹשְׁבִים עָלָיו לְיַד שֻׁלְחָן.', speakHe: 'מְצָא רָהִיט שֶׁיּוֹשְׁבִים עָלָיו לְיַד שׁוּלְחָן', en: 'Find a chair you sit on at a table or desk.', validIds: ['kitchen_chair', 'desk_chair'] },

    // ---------- SECTION 5: LIVING ROOM & ENTRY ----------
    { id: 'hc_sofa', he: 'מְצָא רָהִיט רַךְ בַּסָּלוֹן שֶׁהָאַרְנָב יוֹשֵׁב עָלָיו.', en: 'Find the cozy couch in the living room where the rabbit is sitting.', validIds: ['sofa'] },
    { id: 'hc_tv', he: 'מְצָא מָסָךְ גָּדוֹל בַּסָּלוֹן שֶׁצּוֹפִים בּוֹ בִּסְרָטִים.', en: 'Find the big screen in the living room for watching shows.', validIds: ['tv'] },
    { id: 'hc_umbrella', he: 'מְצָא מַשֶּׁהוּ לְיַד הַדֶּלֶת שֶׁשּׁוֹמֵר עָלֶיךָ יָבֵשׁ בַּגֶּשֶׁם.', en: 'Find what keeps you dry in the rain near the front door.', validIds: ['umbrella'] },
    { id: 'hc_keys', he: 'מְצָא מַשֶּׁהוּ מִמַּתֶּכֶת עַל הַקִּיר שֶׁפּוֹתֵחַ אֶת הַדֶּלֶת.', en: 'Find the metal items hanging by the door used to unlock it.', validIds: ['keys'] },
    { id: 'hc_clock', he: 'מְצָא מַשֶּׁהוּ עָגֹל עַל קִיר הַסָּלוֹן שֶׁמַּרְאֶה אֶת הַשָּׁעָה.', speakHe: 'מְצָא מַשֶּׁהוּ עָגוֹל עַל קִיר הַסָּלוֹן שֶׁמַּרְאֶה אֶת הַשָּׁעָה', en: 'Find the round clock on the living room wall.', validIds: ['clock'] },
    { id: 'hc_shoes', he: 'מְצָא מַה שֶּׁנּוֹעֲלִים עַל הָרַגְלַיִם לִפְנֵי שֶׁיּוֹצְאִים הַחוּצָה.', en: 'Find what you put on your feet by the door before going outside.', validIds: ['shoes'] },
    { id: 'hc_door', he: 'מְצָא דַּרְכּוֹ נִכְנָסִים וְיוֹצְאִים מֵהַבַּיִת.', en: 'Find what you open to enter or leave the house.', validIds: ['door'] },
    { id: 'hc_plant', he: 'מְצָא מַשֶּׁהוּ יָרֹק עִם עָלִים שֶׁצּוֹמֵחַ בְּעָצִיץ בַּסָּלוֹן.', speakHe: 'מְצָא מַשֶּׁהוּ יָרוֹק עִם עָלִים שֶׁצּוֹמֵחַ בְּעָצִיץ בַּסָּלוֹן', en: 'Find something green with leaves growing in a pot.', validIds: ['plant'] }
  ]
});

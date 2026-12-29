/* Find & Seek — Scene 1: Neighborhood Grocery Store (מַכּוֹלֶת)
 * Coordinates are percentages [x, y, w, h] of the 2000x1125 scene image.
 * Items with multiple regions use `boxes: [[x,y,w,h], ...]`.
 * Hit-testing always picks the SMALLEST matching region so foreground details
 * (like the cherry on the cake or milk inside the fridge) take priority.
 */
window.FIND_SEEK_SCENES = window.FIND_SEEK_SCENES || [];

window.FIND_SEEK_SCENES.push({
  id: 'grocery-store',
  worldUnlockStars: 0,
  titleEn: 'Grocery Store',
  titleHe: 'הַמַּכּוֹלֶת',
  icon: '🛒',
  image: 'scenes/grocery-store.jpg',
  width: 2000,
  height: 1125,
  sections: [
    { id: 'produce', labelEn: 'Fruits & Veggies', labelHe: 'פֵּרוֹת וִירָקוֹת', icon: '🍎', cats: ['produce'], unlockStars: 0, focus: [14, 65] },
    { id: 'bakery', labelEn: 'Bakery', labelHe: 'מַאֲפִיָּה', icon: '🥐', cats: ['bakery'], unlockStars: 10, focus: [37, 45] },
    { id: 'dairy', labelEn: 'Fridge', labelHe: 'מְקָרֵר', icon: '🥛', cats: ['dairy'], unlockStars: 20, focus: [56, 44] },
    { id: 'pantry', labelEn: 'Pantry Shelves', labelHe: 'מַדָּפִים', icon: '🍯', cats: ['pantry'], unlockStars: 30, focus: [73, 44] },
    { id: 'store', labelEn: 'Characters & Checkout', labelHe: 'חֲנוּת וְחַיּוֹת', icon: '🏪', cats: ['animals', 'store'], unlockStars: 40, focus: [84, 62] }
  ],
  categories: [
    { id: 'all', labelEn: 'All', labelHe: 'הַכֹּל', icon: '✨' },
    { id: 'produce', labelEn: 'Fruits & Veggies', labelHe: 'פֵּרוֹת וִירָקוֹת', icon: '🍎' },
    { id: 'bakery', labelEn: 'Bakery', labelHe: 'מַאֲפִיָּה', icon: '🥐' },
    { id: 'dairy', labelEn: 'Fridge', labelHe: 'מְקָרֵר', icon: '🥛' },
    { id: 'pantry', labelEn: 'Shelves', labelHe: 'מַדָּפִים', icon: '🍯' },
    { id: 'animals', labelEn: 'Characters', labelHe: 'חַיּוֹת', icon: '🐻' },
    { id: 'store', labelEn: 'Store & Outside', labelHe: 'חֲנוּת', icon: '🏪' }
  ],
  items: [
    // ---------- PRODUCE ----------
    { id: 'apple', he: 'תַּפּוּחַ', def: 'הַתַּפּוּחַ', en: 'Apple', cat: 'produce', box: [1.6, 47.6, 4.7, 9.6] },
    { id: 'pear', he: 'אַגָּס', def: 'הָאַגָּס', en: 'Pear', cat: 'produce', box: [6.2, 45.6, 4.1, 10.2] },
    { id: 'banana', he: 'בָּנָנָה', def: 'הַבָּנָנָה', en: 'Banana', cat: 'produce', box: [10.3, 42.6, 6.8, 10.5] },
    { id: 'orange', he: 'תַּפּוּז', def: 'הַתַּפּוּז', en: 'Orange', cat: 'produce', box: [4.8, 56.0, 4.5, 7.6] },
    { id: 'lemon', he: 'לִימוֹן', def: 'הַלִּימוֹן', en: 'Lemon', cat: 'produce', box: [9.4, 55.2, 3.8, 6.2] },
    { id: 'strawberry', he: 'תּוּת', def: 'הַתּוּת', aliases: ['תות', 'תותים', 'תות שדה'], en: 'Strawberry', cat: 'produce', box: [13.2, 53.8, 3.5, 6.2] },
    { id: 'grapes', he: 'עֲנָבִים', def: 'הָעֲנָבִים', en: 'Grapes', cat: 'produce', box: [16.3, 49.5, 4.5, 9.2] },
    { id: 'watermelon', he: 'אֲבַטִּיחַ', def: 'הָאֲבַטִּיחַ', en: 'Watermelon', cat: 'produce', box: [15.5, 60.5, 6.0, 9.0] },
    { id: 'pineapple', he: 'אֲנָנָס', def: 'הָאֲנָנָס', en: 'Pineapple', cat: 'produce', box: [20.7, 54.0, 5.4, 15.6] },
    { id: 'carrot', he: 'גֶּזֶר', def: 'הַגֶּזֶר', en: 'Carrot', cat: 'produce', box: [6.8, 64.5, 7.2, 13.5] },
    { id: 'tomato', he: 'עַגְבָנִיָּה', def: 'הָעַגְבָנִיָּה', speak: 'עַגְבָנִיָּיה', speakDef: 'הָעַגְבָנִיָּיה', en: 'Tomato', cat: 'produce', box: [12.9, 69.2, 4.5, 7.8] },
    { id: 'cucumber', he: 'מְלָפְפוֹן', def: 'הַמְּלָפְפוֹן', en: 'Cucumber', cat: 'produce', box: [13.3, 65.5, 7.6, 6.8] },
    { id: 'lettuce', he: 'חַסָּה', def: 'הַחַסָּה', en: 'Lettuce', cat: 'produce', box: [0.0, 72.2, 6.0, 12.6] },
    { id: 'potato', he: 'תַּפּוּחַ אֲדָמָה', def: 'תַּפּוּחַ הָאֲדָמָה', en: 'Potato', cat: 'produce', box: [0.3, 82.8, 6.1, 10.2] },
    { id: 'onion', he: 'בָּצָל', def: 'הַבָּצָל', en: 'Onion', cat: 'produce', box: [5.6, 84.0, 4.4, 8.2] },
    { id: 'corn', he: 'תִּירָס', def: 'הַתִּירָס', en: 'Corn', cat: 'produce', box: [14.7, 80.5, 7.5, 10.2] },
    { id: 'broccoli', he: 'בְּרוֹקוֹלִי', def: 'הַבְּרוֹקוֹלִי', en: 'Broccoli', cat: 'produce', box: [19.8, 76.2, 5.5, 9.0] },
    { id: 'eggplant', he: 'חָצִיל', def: 'הֶחָצִיל', en: 'Eggplant', cat: 'produce', box: [24.0, 71.8, 4.2, 13.0] },
    { id: 'mushroom', he: 'פִּטְרִיָּה', def: 'הַפִּטְרִיָּה', speak: 'פִּטְרִיָּיה', speakDef: 'הַפִּטְרִיָּיה', en: 'Mushroom', cat: 'produce', box: [27.9, 73.2, 3.6, 7.2] },

    // ---------- BAKERY ----------
    { id: 'bread', he: 'לֶחֶם', def: 'הַלֶּחֶם', en: 'Bread', cat: 'bakery', box: [28.4, 22.0, 6.2, 7.8] },
    { id: 'baguette', he: 'בָּגֶט', def: 'הַבָּגֶט', en: 'Baguette', cat: 'bakery', box: [34.5, 15.2, 5.6, 11.2] },
    { id: 'bagel', he: 'בֵּייגֶל', def: 'הַבֵּייגֶל', en: 'Bagel', cat: 'bakery', box: [39.6, 23.5, 4.1, 6.2] },
    { id: 'croissant', he: 'קְרוּאָסוֹן', def: 'הַקְּרוּאָסוֹן', en: 'Croissant', cat: 'bakery', box: [43.8, 22.8, 4.8, 7.0] },
    { id: 'cherry', he: 'דֻּבְדְּבָן', def: 'הַדֻּבְדְּבָן', speak: 'דּוּבְדְּבָן', speakDef: 'הַדּוּבְדְּבָן', en: 'Cherry', cat: 'bakery', box: [29.5, 43.2, 2.2, 3.8] },
    { id: 'cake', he: 'עוּגָה', def: 'הָעוּגָה', en: 'Cake', cat: 'bakery', box: [27.7, 45.2, 5.6, 8.2] },
    { id: 'cookie', he: 'עוּגִיָּה', def: 'הָעוּגִיָּה', speak: 'עוּגִיָּיה', speakDef: 'הָעוּגִיָּיה', en: 'Cookie', cat: 'bakery', box: [35.2, 48.0, 4.4, 5.0] },
    { id: 'pie', he: 'פַּאי', def: 'הַפַּאי', en: 'Pie', cat: 'bakery', box: [26.2, 55.6, 6.4, 8.6] },
    { id: 'cheese', he: 'גְּבִינָה', def: 'הַגְּבִינָה', en: 'Cheese', cat: 'bakery', box: [33.5, 55.6, 6.2, 8.2] },
    { id: 'eggs', he: 'בֵּיצִים', def: 'הַבֵּיצִים', en: 'Eggs', cat: 'bakery', box: [40.2, 55.2, 7.1, 8.5] },

    // ---------- DAIRY / FRIDGE ----------
    { id: 'milk', he: 'חָלָב', def: 'הֶחָלָב', en: 'Milk', cat: 'dairy', box: [52.4, 25.8, 3.8, 9.8] },
    { id: 'butter', he: 'חֶמְאָה', def: 'הַחֶמְאָה', en: 'Butter', cat: 'dairy', box: [56.5, 29.8, 5.0, 5.4] },
    { id: 'yogurt', he: 'יוֹגוּרְט', def: 'הַיּוֹגוּרְט', en: 'Yogurt', cat: 'dairy', box: [51.5, 39.8, 3.7, 7.6] },
    { id: 'ice_cream', he: 'גְּלִידָה', def: 'הַגְּלִידָה', en: 'Ice cream', cat: 'dairy', box: [56.8, 37.2, 3.8, 9.8] },
    { id: 'juice', he: 'מִיץ', def: 'הַמִּיץ', en: 'Juice', cat: 'dairy', box: [52.5, 48.8, 3.4, 12.0] },
    { id: 'water', he: 'מַיִם', def: 'הַמַּיִם', en: 'Water', cat: 'dairy', box: [57.3, 48.8, 3.4, 12.0] },
    { id: 'fridge', he: 'מְקָרֵר', def: 'הַמְּקָרֵר', en: 'Fridge', cat: 'dairy', box: [50.2, 17.5, 13.4, 53.0] },

    // ---------- PANTRY ----------
    { id: 'honey', he: 'דְּבַשׁ', def: 'הַדְּבַשׁ', en: 'Honey', cat: 'pantry', box: [65.5, 21.8, 4.4, 9.5] },
    { id: 'jam', he: 'רִבָּה', def: 'הָרִבָּה', speak: 'רִיבָּה', speakDef: 'הָרִיבָּה', en: 'Jam', cat: 'pantry', box: [70.9, 22.0, 4.4, 9.2] },
    { id: 'cereal', he: 'דְּגָנִים', def: 'הַדְּגָנִים', en: 'Cereal', cat: 'pantry', box: [75.9, 21.0, 5.1, 10.4] },
    { id: 'flour', he: 'קֶמַח', def: 'הַקֶּמַח', en: 'Flour', cat: 'pantry', box: [65.8, 34.0, 4.8, 10.2] },
    { id: 'sugar', he: 'סֻכָּר', def: 'הַסֻּכָּר', speak: 'סוּכָּר', speakDef: 'הַסּוּכָּר', en: 'Sugar', cat: 'pantry', box: [71.8, 35.8, 4.5, 8.5] },
    { id: 'oil', he: 'שֶׁמֶן זַיִת', def: 'שֶׁמֶן הַזַּיִת', aliases: ['שמן', 'שמן זית'], en: 'Olive oil', cat: 'pantry', box: [77.2, 33.4, 3.2, 11.0] },
    { id: 'pasta', he: 'פַּסְטָה', def: 'הַפַּסְטָה', en: 'Pasta', cat: 'pantry', box: [65.3, 47.4, 4.2, 9.4] },
    { id: 'soup', he: 'מָרָק', def: 'הַמָּרָק', en: 'Soup can', cat: 'pantry', box: [70.8, 48.2, 3.8, 8.6] },
    { id: 'chocolate', he: 'שׁוֹקוֹלָד', def: 'הַשּׁוֹקוֹלָד', en: 'Chocolate', cat: 'pantry', box: [76.5, 47.2, 3.9, 9.6] },
    { id: 'pretzel', he: 'בֵּייגֶלֶה', def: 'הַבֵּייגֶלֶה', en: 'Pretzel', cat: 'pantry', box: [65.2, 59.8, 4.8, 7.6] },

    // ---------- ANIMALS / CHARACTERS ----------
    { id: 'cat', he: 'חָתוּל', def: 'הֶחָתוּל', en: 'Cat', cat: 'animals', box: [38.5, 32.8, 8.8, 15.0] },
    { id: 'bear', he: 'דּוֹב', def: 'הַדּוֹב', en: 'Bear', cat: 'animals', box: [80.6, 40.2, 12.2, 20.0] },
    { id: 'rabbit', he: 'אַרְנָב', def: 'הָאַרְנָב', en: 'Rabbit', cat: 'animals', box: [56.0, 55.8, 10.6, 34.5] },
    { id: 'mouse', he: 'עַכְבָּר', def: 'הָעַכְבָּר', en: 'Mouse', cat: 'animals', box: [32.5, 69.5, 10.2, 24.5] },

    // ---------- STORE & OUTSIDE ----------
    { id: 'balloon', he: 'בָּלוֹן', def: 'הַבָּלוֹן', en: 'Balloon', cat: 'store', box: [85.6, 17.5, 5.3, 12.8] },
    { id: 'clock', he: 'שָׁעוֹן', def: 'הַשָּׁעוֹן', en: 'Clock', cat: 'store', box: [92.2, 19.5, 6.4, 12.0] },
    { id: 'note', he: 'פֶּתֶק', def: 'הַפֶּתֶק', en: 'Note', cat: 'store', box: [89.5, 33.0, 3.3, 5.0] },
    { id: 'plant', he: 'עָצִיץ', def: 'הָעָצִיץ', en: 'Potted plant', cat: 'store', box: [93.4, 36.2, 6.6, 16.0] },
    { id: 'cash_register', he: 'קֻפָּה', def: 'הַקֻּפָּה', speak: 'קוּפָּה', speakDef: 'הַקּוּפָּה', en: 'Cash register', cat: 'store', box: [73.6, 55.2, 7.2, 13.8] },
    { id: 'money', he: 'כֶּסֶף', def: 'הַכֶּסֶף', en: 'Coins', cat: 'store', box: [80.2, 65.2, 3.8, 5.0] },
    { id: 'grocery_bag', he: 'שַׂקִּית', def: 'הַשַּׂקִּית', en: 'Grocery bag', cat: 'store', box: [85.1, 58.2, 6.0, 12.2] },
    { id: 'bell', he: 'פַּעֲמוֹן', def: 'הַפַּעֲמוֹן', en: 'Bell', cat: 'store', box: [90.1, 69.2, 3.5, 6.2] },
    { id: 'scale', he: 'מִשְׁקָל', def: 'הַמִּשְׁקָל', en: 'Scale', cat: 'store', box: [93.2, 59.8, 5.2, 13.8] },
    { id: 'broom', he: 'מַטְאֲטֵא', def: 'הַמַּטְאֲטֵא', en: 'Broom', cat: 'store', boxes: [[91.1, 83.2, 8.3, 16.2], [97.4, 62.0, 2.0, 21.5]] },
    { id: 'basket', he: 'סַל', def: 'הַסַּל', en: 'Basket', cat: 'store', box: [80.2, 80.0, 10.6, 17.5] },
    { id: 'cart', he: 'עֲגָלָה', def: 'הָעֲגָלָה', en: 'Shopping cart', cat: 'store', box: [64.5, 71.5, 14.5, 25.0] },
    { id: 'flags', he: 'דְּגָלִים', def: 'הַדְּגָלִים', en: 'Flags', cat: 'store', boxes: [[17.5, 6.5, 21.0, 9.8], [62.5, 7.0, 21.0, 9.8], [88.5, 6.5, 11.5, 7.2]] },
    { id: 'poster', he: 'תְּמוּנָה', def: 'הַתְּמוּנָה', en: 'Picture', cat: 'store', box: [18.6, 19.5, 7.1, 27.5] },
    { id: 'house', he: 'בַּיִת', def: 'הַבַּיִת', en: 'House', cat: 'store', box: [0.0, 14.8, 7.4, 24.5] },
    { id: 'window', he: 'חַלּוֹן', def: 'הַחַלּוֹן', en: 'Window', cat: 'store', box: [0.2, 24.5, 5.2, 5.2] },
    { id: 'tree', he: 'עֵץ', def: 'הָעֵץ', en: 'Tree', cat: 'store', box: [8.2, 23.0, 5.1, 16.0] },
    { id: 'roof', he: 'גַּג', def: 'הַגַּג', en: 'Roof', cat: 'store', box: [0.0, 14.5, 5.2, 7.8] },
    { id: 'door', he: 'דֶּלֶת', def: 'הַדֶּלֶת', en: 'Door', cat: 'store', box: [2.2, 32.5, 2.2, 6.8] }
  ],
  clues: [
    // ---------- SECTION 1: PRODUCE ----------
    { id: 'gc_lemon', he: 'מְצָא פְּרִי צָהֹב וְחָמוּץ.', speakHe: 'מְצָא פְּרִי צָהוֹב וְחָמוּץ', en: 'Find a yellow, sour fruit.', validIds: ['lemon'] },
    { id: 'gc_banana', he: 'מְצָא פְּרִי צָהֹב וְאָרֹךְ שֶׁמְּקַלְּפִים.', speakHe: 'מְצָא פְּרִי צָהוֹב וְאָרוֹךְ שֶׁמְּקַלְּפִים', en: 'Find a long yellow fruit that you peel.', validIds: ['banana'] },
    { id: 'gc_apple', he: 'מְצָא פְּרִי עָגֹל וְאָדֹם שֶׁגָּדֵל עַל עֵץ.', speakHe: 'מְצָא פְּרִי עָגוֹל וְאָדוֹם שֶׁגָּדֵל עַל עֵץ', en: 'Find a round red fruit that grows on a tree.', validIds: ['apple'] },
    { id: 'gc_strawberry', he: 'מְצָא פְּרִי קָטָן, אָדֹם וּמָתוֹק עִם נְקֻדּוֹת.', speakHe: 'מְצָא פְּרִי קָטָן, אָדוֹם וּמָתוֹק עִם נְקוּדּוֹת', en: 'Find a small, sweet red fruit with tiny seeds.', validIds: ['strawberry'] },
    { id: 'gc_watermelon', he: 'מְצָא פְּרִי גָּדוֹל וְיָרֹק מִבַּחוּץ וְאָדֹם מִבִּפְנִים.', speakHe: 'מְצָא פְּרִי גָּדוֹל וְיָרוֹק מִבַּחוּץ וְאָדוֹם מִבִּפְנִים', en: 'Find a big fruit that is green outside and red inside.', validIds: ['watermelon'] },
    { id: 'gc_grapes', he: 'מְצָא הַרְבֵּה פֵּרוֹת קְטַנִּים וּסְגֻלִּים בְּיַחַד.', speakHe: 'מְצָא הַרְבֵּה פֵּירוֹת קְטַנִּים וּסְגוּלִּים בְּיַחַד', en: 'Find a bunch of small purple fruits growing together.', validIds: ['grapes'] },
    { id: 'gc_pineapple', he: 'מְצָא פְּרִי טְרוֹפִּי גָּדוֹל עִם כֶּתֶר יָרֹק.', speakHe: 'מְצָא פְּרִי טְרוֹפִּי גָּדוֹל עִם כֶּתֶר יָרוֹק', en: 'Find a prickly tropical fruit with a spiky green crown.', validIds: ['pineapple'] },
    { id: 'gc_orange', he: 'מְצָא פְּרִי עָגֹל וְכָתֹם שֶׁעוֹשִׂים מִמֶּנּוּ מִיץ.', speakHe: 'מְצָא פְּרִי עָגוֹל וְכָתוֹם שֶׁעוֹשִׂים מִמֶּנּוּ מִיץ', en: 'Find a round orange fruit used to make juice.', validIds: ['orange'] },
    { id: 'gc_pear', he: 'מְצָא פְּרִי יָרֹק וּמָתוֹק שֶׁרָחָב לְמַטָּה וְצַר לְמַעְלָה.', speakHe: 'מְצָא פְּרִי יָרוֹק וּמָתוֹק שֶׁרָחָב לְמַטָּה וְצַר לְמַעְלָה', en: 'Find a sweet green fruit that is wide at the bottom and narrow on top.', validIds: ['pear'] },
    { id: 'gc_carrot', he: 'מְצָא יֶרֶק כָּתֹם וְאָרֹךְ שֶׁאַרְנָבִים אוֹהֲבִים.', speakHe: 'מְצָא יֶרֶק כָּתוֹם וְאָרוֹךְ שֶׁאַרְנָבִים אוֹהֲבִים', en: 'Find a long orange vegetable that rabbits love.', validIds: ['carrot'] },
    { id: 'gc_green_veg', he: 'מְצָא יֶרֶק יָרֹק שֶׁשָּׂמִים בְּסָלָט.', speakHe: 'מְצָא יֶרֶק יָרוֹק שֶׁשָּׂמִים בְּסָלָט', en: 'Find a green vegetable you put in a salad.', validIds: ['cucumber', 'lettuce', 'broccoli'] },
    { id: 'gc_tomato', he: 'מְצָא יֶרֶק עָגֹל וְאָדֹם לְסָלָט.', speakHe: 'מְצָא יֶרֶק עָגוֹל וְאָדוֹם לְסָלָט', en: 'Find a round red salad vegetable.', validIds: ['tomato'] },
    { id: 'gc_corn', he: 'מְצָא יֶרֶק עִם הַרְבֵּה גַּרְעִינִים צְהֻבִּים.', speakHe: 'מְצָא יֶרֶק עִם הַרְבֵּה גַּרְעִינִים צְהוּבִּים', en: 'Find a vegetable covered in yellow kernels.', validIds: ['corn'] },
    { id: 'gc_eggplant', he: 'מְצָא יֶרֶק סָגֹל וּמַבְרִיק.', speakHe: 'מְצָא יֶרֶק סָגוֹל וּמַבְרִיק', en: 'Find a shiny purple vegetable.', validIds: ['eggplant'] },
    { id: 'gc_potato_onion', he: 'מְצָא יֶרֶק חוּם בַּסַּל שֶׁגָּדֵל בָּאֲדָמָה.', en: 'Find a brown vegetable in the basket that grows underground.', validIds: ['potato', 'onion'] },
    { id: 'gc_mushroom', he: 'מְצָא מַשֶּׁהוּ קָטָן שֶׁנִּרְאֶה כְּמוֹ מִטְרִיָּה.', speakHe: 'מְצָא מַשֶּׁהוּ קָטָן שֶׁנִּרְאֶה כְּמוֹ מִטְרִיָּיה', en: 'Find a small food shaped like a little umbrella.', validIds: ['mushroom'] },

    // ---------- SECTION 2: BAKERY ----------
    { id: 'gc_bread', he: 'מְצָא מַאֲפֶה שֶׁחוֹתְכִים לִפְרוּסוֹת לְכָרִיךְ.', en: 'Find a baked loaf you slice to make a sandwich.', validIds: ['bread', 'baguette'] },
    { id: 'gc_bagel', he: 'מְצָא מַאֲפֶה עָגֹל עִם חוֹר בָּאֶמְצַע.', speakHe: 'מְצָא מַאֲפֶה עָגוֹל עִם חוֹר בָּאֶמְצַע', en: 'Find a round baked bread with a hole in the middle.', validIds: ['bagel'] },
    { id: 'gc_croissant', he: 'מְצָא מַאֲפֶה צָרְפָתִי בְּצוּרַת יָרֵחַ.', en: 'Find a flaky pastry shaped like a crescent moon.', validIds: ['croissant'] },
    { id: 'gc_cake', he: 'מְצָא מַשֶּׁהוּ מָתוֹק לְיוֹם הֻלֶּדֶת עִם דֻּבְדְּבָן לְמַעְלָה.', speakHe: 'מְצָא מַשֶּׁהוּ מָתוֹק לְיוֹם הוּלֶּדֶת עִם דּוּבְדְּבָן לְמַעְלָה', en: 'Find a sweet birthday treat with a cherry on top.', validIds: ['cake', 'cherry'] },
    { id: 'gc_cookie_pie', he: 'מְצָא קִנּוּחַ מָתוֹק וַאֲפוּי בַּתַּצּוּגָה.', speakHe: 'מְצָא קִינוּחַ מָתוֹק וַאֲפוּי בַּתַּצּוּגָה', en: 'Find a sweet baked dessert in the glass case.', validIds: ['cookie', 'pie', 'cake'] },
    { id: 'gc_cheese', he: 'מְצָא אוֹכֶל צָהֹב שֶׁעוֹשִׂים מֵחָלָב וְעַכְבָּרִים אוֹהֲבִים.', speakHe: 'מְצָא אוֹכֶל צָהוֹב שֶׁעוֹשִׂים מֵחָלָב וְעַכְבָּרִים אוֹהֲבִים', en: 'Find a yellow dairy food that mice love.', validIds: ['cheese'] },
    { id: 'gc_eggs', he: 'מְצָא דְּבָרִים שְׁבִירִים בְּקַרְטוֹן שֶׁבָּאִים מִתַּרְנְגֹלֶת.', speakHe: 'מְצָא דְּבָרִים שְׁבִירִים בְּקַרְטוֹן שֶׁבָּאִים מִתַּרְנְגוֹלֶת', en: 'Find fragile things in a carton that come from a hen.', validIds: ['eggs'] },

    // ---------- SECTION 3: DAIRY & FRIDGE ----------
    { id: 'gc_drink', he: 'מְצָא מַשֶּׁהוּ קַר בַּמְּקָרֵר שֶׁשּׁוֹתִים.', en: 'Find something cold in the fridge that you drink.', validIds: ['milk', 'juice', 'water'] },
    { id: 'gc_milk', he: 'מְצָא מַשְׁקֶה לָבָן עִם צִיּוּר שֶׁל פָּרָה.', speakHe: 'מְצָא מַשְׁקֶה לָבָן עִם צִיוּר שֶׁל פָּרָה', en: 'Find a white drink with a picture of a cow.', validIds: ['milk'] },
    { id: 'gc_ice_cream', he: 'מְצָא קִנּוּחַ קָפוּא וּמָתוֹק בְּגָבִיעַ.', speakHe: 'מְצָא קִינוּחַ קָפוּא וּמָתוֹק בְּגָבִיעַ', en: 'Find a sweet frozen treat in a cone.', validIds: ['ice_cream'] },
    { id: 'gc_butter', he: 'מְצָא מַשֶּׁהוּ צָהֹב בַּמְּקָרֵר שֶׁמּוֹרְחִים עַל לֶחֶם.', speakHe: 'מְצָא מַשֶּׁהוּ צָהוֹב בַּמְּקָרֵר שֶׁמּוֹרְחִים עַל לֶחֶם', en: 'Find something yellow in the fridge that you spread on bread.', validIds: ['butter'] },
    { id: 'gc_yogurt', he: 'מְצָא גָּבִיעַ קַר עִם צִיּוּר שֶׁל תּוּת.', speakHe: 'מְצָא גָּבִיעַ קַר עִם צִיוּר שֶׁל תּוּת', en: 'Find a cold dairy cup with a strawberry on it.', validIds: ['yogurt'] },
    { id: 'gc_fridge', he: 'מְצָא אָרוֹן גָּדוֹל וְקַר שֶׁשּׁוֹמֵר עַל הָאֹכֶל טָרִי.', speakHe: 'מְצָא אָרוֹן גָּדוֹל וְקַר שֶׁשּׁוֹמֵר עַל הָאוֹכֶל טָרִי', en: 'Find the tall cold appliance that keeps food fresh.', validIds: ['fridge'] },

    // ---------- SECTION 4: PANTRY SHELVES ----------
    { id: 'gc_honey', he: 'מְצָא מַשֶּׁהוּ מָתוֹק וְזָהֹב שֶׁדְּבוֹרָה עוֹשָׂה.', speakHe: 'מְצָא מַשֶּׁהוּ מָתוֹק וְזָהוֹב שֶׁדְּבוֹרָה עוֹשָׂה', en: 'Find something sweet and golden made by bees.', validIds: ['honey'] },
    { id: 'gc_jam', he: 'מְצָא צִנְצֶנֶת מְתוּקָה מִפֵּרוֹת לִמְרִיחָה עַל לֶחֶם.', speakHe: 'מְצָא צִנְצֶנֶת מְתוּקָה מִפֵּירוֹת לִמְרִיחָה עַל לֶחֶם', en: 'Find a jar of sweet fruit spread.', validIds: ['jam'] },
    { id: 'gc_cereal', he: 'מְצָא קֻפְסָה שֶׁל אֲרוּחַת בֹּקֶר שֶׁאוֹכְלִים עִם חָלָב.', speakHe: 'מְצָא קוּפְסָה שֶׁל אֲרוּחַת בּוֹקֶר שֶׁאוֹכְלִים עִם חָלָב', en: 'Find a breakfast box you eat in a bowl with milk.', validIds: ['cereal'] },
    { id: 'gc_baking', he: 'מְצָא מַשֶּׁהוּ לָבָן שֶׁצָּרִיךְ כְּדֵי לֶאֱפוֹת עוּגָה.', en: 'Find a white ingredient used for baking a cake.', validIds: ['flour', 'sugar'] },
    { id: 'gc_oil', he: 'מְצָא בַּקְבּוּק יָרֹק לְבִשּׁוּל וּלְסָלָט.', speakHe: 'מְצָא בַּקְבּוּק יָרוֹק לְבִישּׁוּל וּלְסָלָט', en: 'Find a green bottle used for cooking and salad.', validIds: ['oil'] },
    { id: 'gc_soup_pasta', he: 'מְצָא אוֹכֶל חַם שֶׁמְּבַשְּׁלִים בְּסִיר לַאֲרוּחָה.', en: 'Find a food on the shelf that you cook in a pot for dinner.', validIds: ['pasta', 'soup'] },
    { id: 'gc_chocolate', he: 'מְצָא מַמְתָּק חוּם וּמָתוֹק.', en: 'Find a sweet brown candy bar.', validIds: ['chocolate'] },
    { id: 'gc_pretzel', he: 'מְצָא חָטִיף מָלוּחַ וְקָלוּעַ עַל הַמַּדָּף הַתַּחְתּוֹן.', en: 'Find a twisted salty snack on the bottom shelf.', validIds: ['pretzel'] },

    // ---------- SECTION 5: CHARACTERS & STORE ----------
    { id: 'gc_rabbit', he: 'מְצָא חַיָּה עִם אָזְנַיִם אֲרֻכּוֹת שֶׁדּוֹחֶפֶת עֲגָלָה.', speakHe: 'מְצָא חַיָּה עִם אוֹזְנַיִם אֲרוּכּוֹת שֶׁדּוֹחֶפֶת עֲגָלָה', en: 'Find an animal with long ears pushing a cart.', validIds: ['rabbit'] },
    { id: 'gc_bear', he: 'מְצָא אֶת הַמּוֹכֵר הַגָּדוֹל שֶׁלּוֹבֵשׁ סִינָר.', en: 'Find the big shopkeeper wearing an apron.', validIds: ['bear'] },
    { id: 'gc_mouse', he: 'מְצָא חַיָּה קְטַנָּה עִם זָנָב אָרֹךְ וְסַל.', speakHe: 'מְצָא חַיָּה קְטַנָּה עִם זָנָב אָרוֹךְ וְסַל', en: 'Find a tiny animal with a long tail holding a basket.', validIds: ['mouse'] },
    { id: 'gc_cat', he: 'מְצָא חַיָּה עִם שָׂפָם מֵאֲחוֹרֵי הַמַּאֲפִיָּה.', en: 'Find a whiskered animal behind the bakery counter.', validIds: ['cat'] },
    { id: 'gc_clock', he: 'מְצָא מַשֶּׁהוּ עַל הַקִּיר שֶׁמַּרְאֶה מָה הַשָּׁעָה.', en: 'Find something on the wall that tells the time.', validIds: ['clock'] },
    { id: 'gc_balloon', he: 'מְצָא מַשֶּׁהוּ אָדֹם שֶׁמְּרַחֵף בָּאֲוִיר עִם חוּט.', speakHe: 'מְצָא מַשֶּׁהוּ אָדוֹם שֶׁמְּרַחֵף בָּאֲווִיר עִם חוּט', en: 'Find something red floating in the air on a string.', validIds: ['balloon'] },
    { id: 'gc_broom', he: 'מְצָא כְּלִי שֶׁמְּנַקִּים בּוֹ אֶת הָרִצְפָּה.', en: 'Find something used to sweep the floor.', validIds: ['broom'] },
    { id: 'gc_pay', he: 'מְצָא מַשֶּׁהוּ שֶׁמִּשְׁתַּמְּשִׁים בּוֹ כְּדֵי לְשַׁלֵּם בַּחֲנוּת.', en: 'Find where you pay with coins at checkout.', validIds: ['cash_register', 'money'] },
    { id: 'gc_carry', he: 'מְצָא מַשֶּׁהוּ שֶׁסּוֹחֲבִים בּוֹ אֶת הַקְּנִיּוֹת.', speakHe: 'מְצָא מַשֶּׁהוּ שֶׁסּוֹחֲבִים בּוֹ אֶת הַקְּנִיוֹת', en: 'Find something used to carry groceries.', validIds: ['cart', 'basket', 'grocery_bag'] },
    { id: 'gc_scale', he: 'מְצָא מַכְשִׁיר שֶׁבּוֹדֵק כַּמָּה הַפֵּרוֹת שׁוֹקְלִים.', speakHe: 'מְצָא מַכְשִׁיר שֶׁבּוֹדֵק כַּמָּה הַפֵּירוֹת שׁוֹקְלִים', en: 'Find the tool that weighs fruits and vegetables.', validIds: ['scale'] }
  ]
});

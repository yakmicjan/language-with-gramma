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
    { id: 'bakery', labelEn: 'Bakery', labelHe: 'מַאֲפִיָּה', icon: '🥐', cats: ['bakery'], unlockStars: 12, focus: [37, 45] },
    { id: 'dairy', labelEn: 'Fridge', labelHe: 'מְקָרֵר', icon: '🥛', cats: ['dairy'], unlockStars: 24, focus: [56, 44] },
    { id: 'pantry', labelEn: 'Pantry Shelves', labelHe: 'מַדָּפִים', icon: '🍯', cats: ['pantry'], unlockStars: 34, focus: [73, 44] },
    { id: 'store', labelEn: 'Characters & Checkout', labelHe: 'חֲנוּת וְחַיּוֹת', icon: '🏪', cats: ['animals', 'store'], unlockStars: 46, focus: [84, 62] }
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
  ]
});

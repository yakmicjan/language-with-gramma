(function () {
  // 50 Accurate, High-Frequency Hebrew Verbs for Kids (with nikudot & plain auto-strip)
  // Carefully checked across Pa'al, Pi'el, Hif'il, and Hitpa'el.
  const VERBS_50 = [
    // --- STARTER 20 (most common everyday & story verbs) ---
    { id: 'v01', level: 1, root: 'א–פ–ה', binyan: 'Pa\'al', meaning: 'to bake', inf: 'לֶאֱפוֹת', pastM: 'אָפָה', pastF: 'אָפְתָה', presentM: 'אוֹפֶה', presentF: 'אוֹפָה', futureM: 'יֹאפֶה', futureF: 'תֹּאפֶה' },
    { id: 'v02', level: 1, root: 'א–כ–ל', binyan: 'Pa\'al', meaning: 'to eat', inf: 'לֶאֱכֹל', pastM: 'אָכַל', pastF: 'אָכְלָה', presentM: 'אוֹכֵל', presentF: 'אוֹכֶלֶת', futureM: 'יֹאכַל', futureF: 'תֹּאכַל' },
    { id: 'v03', level: 1, root: 'ש–ת–ה', binyan: 'Pa\'al', meaning: 'to drink', inf: 'לִשְׁתּוֹת', pastM: 'שָׁתָה', pastF: 'שָׁתְתָה', presentM: 'שׁוֹתֶה', presentF: 'שׁוֹתָה', futureM: 'יִשְׁתֶּה', futureF: 'תִּשְׁתֶּה' },
    { id: 'v04', level: 1, root: 'כ–ת–ב', binyan: 'Pa\'al', meaning: 'to write', inf: 'לִכְתֹּב', pastM: 'כָּתַב', pastF: 'כָּתְבָה', presentM: 'כּוֹתֵב', presentF: 'כּוֹתֶבֶת', futureM: 'יִכְתֹּב', futureF: 'תִּכְתֹּב' },
    { id: 'v05', level: 1, root: 'ק–ר–א', binyan: 'Pa\'al', meaning: 'to read / call', inf: 'לִקְרֹא', pastM: 'קָרָא', pastF: 'קָרְאָה', presentM: 'קוֹרֵא', presentF: 'קוֹרֵאת', futureM: 'יִקְרָא', futureF: 'תִּקְרָא' },
    { id: 'v06', level: 1, root: 'ה–ל–ך', binyan: 'Pa\'al', meaning: 'to walk / go', inf: 'לָלֶכֶת', pastM: 'הָלַךְ', pastF: 'הָלְכָה', presentM: 'הוֹלֵךְ', presentF: 'הוֹלֶכֶת', futureM: 'יֵלֵךְ', futureF: 'תֵּלֵךְ' },
    { id: 'v07', level: 1, root: 'ר–ו–ץ', binyan: 'Pa\'al', meaning: 'to run', inf: 'לָרוּץ', pastM: 'רָץ', pastF: 'רָצָה', presentM: 'רָץ', presentF: 'רָצָה', futureM: 'יָרוּץ', futureF: 'תָּרוּץ' },
    { id: 'v08', level: 1, root: 'ר–א–ה', binyan: 'Pa\'al', meaning: 'to see', inf: 'לִרְאוֹת', pastM: 'רָאָה', pastF: 'רָאֲתָה', presentM: 'רוֹאֶה', presentF: 'רוֹאָה', futureM: 'יִרְאֶה', futureF: 'תִּרְאֶה' },
    { id: 'v09', level: 1, root: 'ש–מ–ע', binyan: 'Pa\'al', meaning: 'to hear / listen', inf: 'לִשְׁמֹעַ', pastM: 'שָׁמַע', pastF: 'שָׁמְעָה', presentM: 'שׁוֹמֵעַ', presentF: 'שׁוֹמַעַת', futureM: 'יִשְׁמַע', futureF: 'תִּשְׁמַע' },
    { id: 'v10', level: 1, root: 'ש–מ–ר', binyan: 'Pa\'al', meaning: 'to guard / keep', inf: 'לִשְׁמֹר', pastM: 'שָׁמַר', pastF: 'שָׁמְרָה', presentM: 'שׁוֹמֵר', presentF: 'שׁוֹמֶרֶת', futureM: 'יִשְׁמֹר', futureF: 'תִּשְׁמֹר' },
    { id: 'v11', level: 1, root: 'נ–ת–ן', binyan: 'Pa\'al', meaning: 'to give', inf: 'לָתֵת', pastM: 'נָתַן', pastF: 'נָתְנָה', presentM: 'נוֹתֵן', presentF: 'נוֹתֶנֶת', futureM: 'יִתֵּן', futureF: 'תִּתֵּן' },
    { id: 'v12', level: 1, root: 'ל–ק–ח', binyan: 'Pa\'al', meaning: 'to take', inf: 'לָקַחַת', pastM: 'לָקַח', pastF: 'לָקְחָה', presentM: 'לוֹקֵחַ', presentF: 'לוֹקַחַת', futureM: 'יִקַּח', futureF: 'תִּקַּח' },
    { id: 'v13', level: 1, root: 'ב–נ–ה', binyan: 'Pa\'al', meaning: 'to build', inf: 'לִבְנוֹת', pastM: 'בָּנָה', pastF: 'בָּנְתָה', presentM: 'בּוֹנֶה', presentF: 'בּוֹנָה', futureM: 'יִבְנֶה', futureF: 'תִּבְנֶה' },
    { id: 'v14', level: 1, root: 'מ–צ–א', binyan: 'Pa\'al', meaning: 'to find', inf: 'לִמְצֹא', pastM: 'מָצָא', pastF: 'מָצְאָה', presentM: 'מוֹצֵא', presentF: 'מוֹצֵאת', futureM: 'יִמְצָא', futureF: 'תִּמְצָא' },
    { id: 'v15', level: 1, root: 'א–ה–ב', binyan: 'Pa\'al', meaning: 'to love', inf: 'לֶאֱהֹב', pastM: 'אָהַב', pastF: 'אָהֲבָה', presentM: 'אוֹהֵב', presentF: 'אוֹהֶבֶת', futureM: 'יֹאהַב', futureF: 'תֹּאהַב' },
    { id: 'v16', level: 1, root: 'ע–שׂ–ה', binyan: 'Pa\'al', meaning: 'to do / make', inf: 'לַעֲשׂוֹת', pastM: 'עָשָׂה', pastF: 'עָשְׂתָה', presentM: 'עוֹשֶׂה', presentF: 'עוֹשָׂה', futureM: 'יַעֲשֶׂה', futureF: 'תַּעֲשֶׂה' },
    { id: 'v17', level: 1, root: 'י–ש–ב', binyan: 'Pa\'al', meaning: 'to sit', inf: 'לָשֶׁבֶת', pastM: 'יָשַׁב', pastF: 'יָשְׁבָה', presentM: 'יוֹשֵׁב', presentF: 'יוֹשֶׁבֶת', futureM: 'יֵשֵׁב', futureF: 'תֵּשֵׁב' },
    { id: 'v18', level: 1, root: 'ד–ב–ר', binyan: 'Pi\'el', meaning: 'to speak / talk', inf: 'לְדַבֵּר', pastM: 'דִּבֵּר', pastF: 'דִּבְּרָה', presentM: 'מְדַבֵּר', presentF: 'מְדַבֶּרֶת', futureM: 'יְדַבֵּר', futureF: 'תְּדַבֵּר' },
    { id: 'v19', level: 1, root: 'שׂ–ח–ק', binyan: 'Pi\'el', meaning: 'to play', inf: 'לְשַׂחֵק', pastM: 'שִׂחֵק', pastF: 'שִׂחֲקָה', presentM: 'מְשַׂחֵק', presentF: 'מְשַׂחֶקֶת', futureM: 'יְשַׂחֵק', futureF: 'תְּשַׂחֵק' },
    { id: 'v20', level: 1, root: 'פ–ל–ל', binyan: 'Hitpa\'el', meaning: 'to pray', inf: 'לְהִתְפַּלֵּל', pastM: 'הִתְפַּלֵּל', pastF: 'הִתְפַּלְּלָה', presentM: 'מִתְפַּלֵּל', presentF: 'מִתְפַּלֶּלֶת', futureM: 'יִתְפַּלֵּל', futureF: 'תִּתְפַּלֵּל' },

    // --- MORE 30 VERBS (expanding to full 50-verb mastery!) ---
    { id: 'v21', level: 2, root: 'צ–ח–ק', binyan: 'Pa\'al', meaning: 'to laugh', inf: 'לִצְחֹק', pastM: 'צָחַק', pastF: 'צָחֲקָה', presentM: 'צוֹחֵק', presentF: 'צוֹחֶקֶת', futureM: 'יִצְחַק', futureF: 'תִּצְחַק' },
    { id: 'v22', level: 2, root: 'ז–ר–ק', binyan: 'Pa\'al', meaning: 'to throw', inf: 'לִזְרֹק', pastM: 'זָרַק', pastF: 'זָרְקָה', presentM: 'זוֹרֵק', presentF: 'זוֹרֶקֶת', futureM: 'יִזְרֹק', futureF: 'תִּזְרֹק' },
    { id: 'v23', level: 2, root: 'ש–ל–ח', binyan: 'Pa\'al', meaning: 'to send', inf: 'לִשְׁלֹחַ', pastM: 'שָׁלַח', pastF: 'שָׁלְחָה', presentM: 'שׁוֹלֵחַ', presentF: 'שׁוֹלַחַת', futureM: 'יִשְׁלַח', futureF: 'תִּשְׁלַח' },
    { id: 'v24', level: 2, root: 'ס–ל–ח', binyan: 'Pa\'al', meaning: 'to forgive', inf: 'לִסְלֹחַ', pastM: 'סָלַח', pastF: 'סָלְחָה', presentM: 'סוֹלֵחַ', presentF: 'סוֹלַחַת', futureM: 'יִסְלַח', futureF: 'תִּסְלַח' },
    { id: 'v25', level: 2, root: 'ל–מ–ד', binyan: 'Pa\'al', meaning: 'to learn / study', inf: 'לִלְמֹד', pastM: 'לָמַד', pastF: 'לָמְדָה', presentM: 'לוֹמֵד', presentF: 'לוֹמֶדֶת', futureM: 'יִלְמַד', futureF: 'תִּלְמַד' },
    { id: 'v26', level: 2, root: 'ע–ז–ר', binyan: 'Pa\'al', meaning: 'to help', inf: 'לַעֲזֹר', pastM: 'עָזַר', pastF: 'עָזְרָה', presentM: 'עוֹזֵר', presentF: 'עוֹזֶרֶת', futureM: 'יַעֲזֹר', futureF: 'תַּעֲזֹר' },
    { id: 'v27', level: 2, root: 'פ–ת–ח', binyan: 'Pa\'al', meaning: 'to open', inf: 'לִפְתֹּחַ', pastM: 'פָּתַח', pastF: 'פָּתְחָה', presentM: 'פּוֹתֵחַ', presentF: 'פּוֹתַחַת', futureM: 'יִפְתַּח', futureF: 'תִּפְתַּח' },
    { id: 'v28', level: 2, root: 'ס–ג–ר', binyan: 'Pa\'al', meaning: 'to close', inf: 'לִסְגֹּר', pastM: 'סָגַר', pastF: 'סָגְרָה', presentM: 'סוֹגֵר', presentF: 'סוֹגֶרֶת', futureM: 'יִסְגֹּר', futureF: 'תִּסְגֹּר' },
    { id: 'v29', level: 2, root: 'ש–א–ל', binyan: 'Pa\'al', meaning: 'to ask', inf: 'לִשְׁאֹל', pastM: 'שָׁאַל', pastF: 'שָׁאֲלָה', presentM: 'שׁוֹאֵל', presentF: 'שׁוֹאֶלֶת', futureM: 'יִשְׁאַל', futureF: 'תִּשְׁאַל' },
    { id: 'v30', level: 2, root: 'ע–נ–ה', binyan: 'Pa\'al', meaning: 'to answer', inf: 'לַעֲנוֹת', pastM: 'עָנָה', pastF: 'עָנְתָה', presentM: 'עוֹנֶה', presentF: 'עוֹנָה', futureM: 'יַעֲנֶה', futureF: 'תַּעֲנֶה' },
    { id: 'v31', level: 2, root: 'ק–נ–ה', binyan: 'Pa\'al', meaning: 'to buy', inf: 'לִקְנוֹת', pastM: 'קָנָה', pastF: 'קָנְתָה', presentM: 'קוֹנֶה', presentF: 'קוֹנָה', futureM: 'יִקְנֶה', futureF: 'תִּקְנֶה' },
    { id: 'v32', level: 2, root: 'ר–ק–ד', binyan: 'Pa\'al', meaning: 'to dance', inf: 'לִרְקֹד', pastM: 'רָקַד', pastF: 'רָקְדָה', presentM: 'רוֹקֵד', presentF: 'רוֹקֶדֶת', futureM: 'יִרְקֹד', futureF: 'תִּרְקֹד' },
    { id: 'v33', level: 2, root: 'ק–פ–ץ', binyan: 'Pa\'al', meaning: 'to jump', inf: 'לִקְפֹּץ', pastM: 'קָפַץ', pastF: 'קָפְצָה', presentM: 'קוֹפֵץ', presentF: 'קוֹפֶצֶת', futureM: 'יִקְפֹּץ', futureF: 'תִּקְפֹּץ' },
    { id: 'v34', level: 2, root: 'ש–ט–ף', binyan: 'Pa\'al', meaning: 'to wash / rinse', inf: 'לִשְׁטֹף', pastM: 'שָׁטַף', pastF: 'שָׁטְפָה', presentM: 'שׁוֹטֵף', presentF: 'שׁוֹטֶפֶת', futureM: 'יִשְׁטֹף', futureF: 'תִּשְׁטֹף' },
    { id: 'v35', level: 2, root: 'ז–כ–ר', binyan: 'Pa\'al', meaning: 'to remember', inf: 'לִזְכֹּר', pastM: 'זָכַר', pastF: 'זָכְרָה', presentM: 'זוֹכֵר', presentF: 'זוֹכֶרֶת', futureM: 'יִזְכֹּר', futureF: 'תִּזְכֹּר' },
    { id: 'v36', level: 2, root: 'ש–כ–ח', binyan: 'Pa\'al', meaning: 'to forget', inf: 'לִשְׁכֹּחַ', pastM: 'שָׁכַח', pastF: 'שָׁכְחָה', presentM: 'שׁוֹכֵחַ', presentF: 'שׁוֹכַחַת', futureM: 'יִשְׁכַּח', futureF: 'תִּשְׁכַּח' },
    { id: 'v37', level: 2, root: 'ש–מ–ח', binyan: 'Pa\'al', meaning: 'to be happy', inf: 'לִשְׂמֹחַ', pastM: 'שָׂמַח', pastF: 'שָׂמְחָה', presentM: 'שָׂמֵחַ', presentF: 'שְׂמֵחָה', futureM: 'יִשְׂמַח', futureF: 'תִּשְׂמַח' },
    { id: 'v38', level: 2, root: 'ח–ז–ר', binyan: 'Pa\'al', meaning: 'to return', inf: 'לַחְזֹר', pastM: 'חָזַר', pastF: 'חָזְרָה', presentM: 'חוֹזֵר', presentF: 'חוֹזֶרֶת', futureM: 'יַחְזֹר', futureF: 'תַּחְזֹר' },
    { id: 'v39', level: 2, root: 'י–ש–ן', binyan: 'Pa\'al', meaning: 'to sleep', inf: 'לִישֹׁן', pastM: 'יָשַׁן', pastF: 'יָשְׁנָה', presentM: 'יָשֵׁן', presentF: 'יְשֵׁנָה', futureM: 'יִישַׁן', futureF: 'תִּישַׁן' },
    { id: 'v40', level: 2, root: 'ח–ב–ק', binyan: 'Pi\'el', meaning: 'to hug', inf: 'לְחַבֵּק', pastM: 'חִבֵּק', pastF: 'חִבְּקָה', presentM: 'מְחַבֵּק', presentF: 'מְחַבֶּקֶת', futureM: 'יְחַבֵּק', futureF: 'תְּחַבֵּק' },
    { id: 'v41', level: 2, root: 'ח–י–ך', binyan: 'Pi\'el', meaning: 'to smile', inf: 'לְחַיֵּךְ', pastM: 'חִיֵּךְ', pastF: 'חִיְּכָה', presentM: 'מְחַיֵּךְ', presentF: 'מְחַיֶּכֶת', futureM: 'יְחַיֵּךְ', futureF: 'תְּחַיֵּךְ' },
    { id: 'v42', level: 2, root: 'ס–פ–ר', binyan: 'Pi\'el', meaning: 'to tell (a story)', inf: 'לְסַפֵּר', pastM: 'סִפֵּר', pastF: 'סִפְּרָה', presentM: 'מְסַפֵּר', presentF: 'מְסַפֶּרֶת', futureM: 'יְסַפֵּר', futureF: 'תְּסַפֵּר' },
    { id: 'v43', level: 2, root: 'ח–פ–שׂ', binyan: 'Pi\'el', meaning: 'to search / look for', inf: 'לְחַפֵּשׂ', pastM: 'חִפֵּשׂ', pastF: 'חִפְּשָׂה', presentM: 'מְחַפֵּשׂ', presentF: 'מְחַפֶּשֶׂת', futureM: 'יְחַפֵּשׂ', futureF: 'תְּחַפֵּשׂ' },
    { id: 'v44', level: 2, root: 'צ–י–ר', binyan: 'Pi\'el', meaning: 'to draw / paint', inf: 'לְצַיֵּר', pastM: 'צִיֵּר', pastF: 'צִיְּרָה', presentM: 'מְצַיֵּר', presentF: 'מְצַיֶּרֶת', futureM: 'יְצַיֵּר', futureF: 'תְּצַיֵּר' },
    { id: 'v45', level: 2, root: 'ב–ש–ל', binyan: 'Pi\'el', meaning: 'to cook', inf: 'לְבַשֵּׁל', pastM: 'בִּשֵּׁל', pastF: 'בִּשְּׁלָה', presentM: 'מְבַשֵּׁל', presentF: 'מְבַשֶּׁלֶת', futureM: 'יְבַשֵּׁל', futureF: 'תְּבַשֵּׁל' },
    { id: 'v46', level: 2, root: 'ב–ק–שׁ', binyan: 'Pi\'el', meaning: 'to ask for / request', inf: 'לְבַקֵּשׁ', pastM: 'בִּקֵּשׁ', pastF: 'בִּקְּשָׁה', presentM: 'מְבַקֵּשׁ', presentF: 'מְבַקֶּשֶׁת', futureM: 'יְבַקֵּשׁ', futureF: 'תְּבַקֵּשׁ' },
    { id: 'v47', level: 2, root: 'ק–ש–ב', binyan: 'Hif\'il', meaning: 'to listen closely', inf: 'לְהַקְשִׁיב', pastM: 'הִקְשִׁיב', pastF: 'הִקְשִׁיבָה', presentM: 'מַקְשִׁיב', presentF: 'מַקְשִׁיבָה', futureM: 'יַקְשִׁיב', futureF: 'תַּקְשִׁיב' },
    { id: 'v48', level: 2, root: 'ס–ב–ר', binyan: 'Hif\'il', meaning: 'to explain', inf: 'לְהַסְבִּיר', pastM: 'הִסְבִּיר', pastF: 'הִסְבִּירָה', presentM: 'מַסְבִּיר', presentF: 'מַסְבִּירָה', futureM: 'יַסְבִּיר', futureF: 'תַּסְבִּיר' },
    { id: 'v49', level: 2, root: 'ל–ב–ש', binyan: 'Hitpa\'el', meaning: 'to get dressed', inf: 'לְהִתְלַבֵּשׁ', pastM: 'הִתְלַבֵּשׁ', pastF: 'הִתְלַבְּשָׁה', presentM: 'מִתְלַבֵּשׁ', presentF: 'מִתְלַבֶּשֶׁת', futureM: 'יִתְלַבֵּשׁ', futureF: 'תִּתְלַבֵּשׁ' },
    { id: 'v50', level: 2, root: 'ק–ל–ח', binyan: 'Hitpa\'el', meaning: 'to take a shower', inf: 'לְהִתְקַלֵּחַ', pastM: 'הִתְקַלֵּחַ', pastF: 'הִתְקַלְּחָה', presentM: 'מִתְקַלֵּחַ', presentF: 'מִתְקַלַּחַת', futureM: 'יִתְקַלֵּחַ', futureF: 'תִּתְקַלֵּחַ' }
  ];

  // 20 Hands-on Prefix Peeler Words (peel off ו / ה / ב / ל / מ / כ / ש!)
  const PREFIX_CHALLENGES = [
    { word: 'וְהַיְּלָדִים', plain: 'והילדים', prefixes: ['ו', 'ה'], stem: 'יְלָדִים', meaning: 'and the children' },
    { word: 'בַּבַּיִת', plain: 'בבית', prefixes: ['ב'], stem: 'בַּיִת', meaning: 'in the house' },
    { word: 'לַגִּנָּה', plain: 'לגינה', prefixes: ['ל'], stem: 'גִּנָּה', meaning: 'to the garden' },
    { word: 'מֵהַתַּנּוּר', plain: 'מהתנור', prefixes: ['מ', 'ה'], stem: 'תַּנּוּר', meaning: 'from the oven' },
    { word: 'וְהַחַיּוֹת', plain: 'והחיות', prefixes: ['ו', 'ה'], stem: 'חַיּוֹת', meaning: 'and the animals' },
    { word: 'שֶׁאָמַר', plain: 'שאמר', prefixes: ['ש'], stem: 'אָמַר', meaning: 'that he said' },
    { word: 'כְּמוֹ', plain: 'כמו', prefixes: ['כ'], stem: 'מוֹ', meaning: 'like / as (prefix כ = like!)' },
    { word: 'בַּשָּׁמַיִם', plain: 'בשמיים', prefixes: ['ב'], stem: 'שָׁמַיִם', meaning: 'in the sky' },
    { word: 'וְסֵפֶר', plain: 'וספר', prefixes: ['ו'], stem: 'סֵפֶר', meaning: 'and a book' },
    { word: 'הַסּוּס', plain: 'הסוס', prefixes: ['ה'], stem: 'סוּס', meaning: 'the horse' },
    { word: 'לַיֶּלֶד', plain: 'לילד', prefixes: ['ל'], stem: 'יֶלֶד', meaning: 'to the boy' },
    { word: 'מִבַּיִת', plain: 'מבית', prefixes: ['מ'], stem: 'בַּיִת', meaning: 'from a house' },
    { word: 'וְהַכֶּלֶב', plain: 'והכלב', prefixes: ['ו', 'ה'], stem: 'כֶּלֶב', meaning: 'and the dog' },
    { word: 'בַּמִּטְבָּח', plain: 'במטבח', prefixes: ['ב'], stem: 'מִטְבָּח', meaning: 'in the kitchen' },
    { word: 'שֶׁהַיֶּלֶד', plain: 'שהילד', prefixes: ['ש', 'ה'], stem: 'יֶלֶד', meaning: 'that the boy' },
    { word: 'וְלַסָּלוֹן', plain: 'ולסלון', prefixes: ['ו', 'ל'], stem: 'סָלוֹן', meaning: 'and to the living room' },
    { word: 'הַמַּיִם', plain: 'המים', prefixes: ['ה'], stem: 'מַיִם', meaning: 'the water' },
    { word: 'לְסָבְתָא', plain: 'לסבתא', prefixes: ['ל'], stem: 'סָבְתָא', meaning: 'to Grandma' },
    { word: 'כְּשֶׁחָזַר', plain: 'כשחזר', prefixes: ['כ', 'ש'], stem: 'חָזַר', meaning: 'when he returned' },
    { word: 'וְשָׁמַר', plain: 'ושמר', prefixes: ['ו'], stem: 'שָׁמַר', meaning: 'and he guarded / kept' }
  ];

  // Clean out the one awkward prefix demo ('כמו') and replace with a crystal-clear real word!
  const cleanIdx = PREFIX_CHALLENGES.findIndex((p) => p.plain === 'כמו');
  if (cleanIdx >= 0) {
    PREFIX_CHALLENGES[cleanIdx] = { word: 'כַּמֶּלֶךְ', plain: 'כמלך', prefixes: ['כ'], stem: 'מֶלֶךְ', meaning: 'like the king' };
  }

  const PREFIX_INFO = [
    { ch: 'ו', label: 'and', color: '#38bdf8' },
    { ch: 'ה', label: 'the', color: '#f59e0b' },
    { ch: 'ב', label: 'in / at', color: '#10b981' },
    { ch: 'ל', label: 'to / for', color: '#8b5cf6' },
    { ch: 'מ', label: 'from', color: '#f43f5e' },
    { ch: 'כ', label: 'like / as', color: '#ec4899' },
    { ch: 'ש', label: 'that / who', color: '#14b8a6' }
  ];

  window.SLAB = window.SLAB || {};
  window.SLAB.data = {
    VERBS_50,
    PREFIX_CHALLENGES,
    PREFIX_INFO
  };
})();

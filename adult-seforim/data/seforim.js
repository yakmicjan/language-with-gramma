(function () {
  // Scalable Multi-Book Library Structure:
  // Sefer (סֵפֶר) -> Hilchot / Section (הִלְכוֹת) -> Chapter (פֶּרֶק)
  // Adding any new Sefer or Hilchot is just adding an object to LIBRARY!

  const CHAPTER_1_HALACHOT = [
    {
      num: 'א',
      he: 'נָשִׁים וַעֲבָדִים וּקְטַנִּים פְּטוּרִים מִתַּלְמוּד תּוֹרָה. אֲבָל קָטָן שֶׁיּוֹדֵעַ לְדַבֵּר אָבִיו חַיָּב לְלַמְּדוֹ תּוֹרָה, שֶׁנֶּאֱמַר: "וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם לְדַבֵּר בָּם". וְאִשָּׁה אֵינָהּ חַיֶּבֶת לְלַמֵּד אֶת בְּנָהּ, שֶׁכָּל הַחַיָּב לִלְמֹד חַיָּב לְלַמֵּד.',
      en: 'Women, servants, and minors are exempt from the obligation of Torah study. However, a minor who knows how to speak — his father is obligated to teach him Torah, as it is said: “And you shall teach them to your children to speak of them.” A woman is not obligated to teach her son, for only one who is obligated to learn is obligated to teach.'
    },
    {
      num: 'ב',
      he: 'כְּשֵׁם שֶׁחַיָּב אָדָם לְלַמֵּד אֶת בְּנוֹ כָּךְ הוּא חַיָּב לְלַמֵּד אֶת בֶּן בְּנוֹ, שֶׁנֶּאֱמַר: "וְהוֹדַעְתָּם לְבָנֶיךָ וְלִבְנֵי בָנֶיךָ". וְלֹא בְּנוֹ וּבֶן בְּנוֹ בִּלְבַד, אֶלָּא מִצְוָה עַל כָּל חָכָם וְחָכָם מִיִּשְׂרָאֵל לְלַמֵּד אֶת כָּל הַתַּלְמִידִים, אַף עַל פִּי שֶׁאֵינָן בָּנָיו, שֶׁנֶּאֱמַר: "וְשִׁנַּנְתָּם לְבָנֶיךָ" — מִפִּי הַשְּׁמוּעָה לָמְדוּ: בָּנֶיךָ אֵלּוּ תַּלְמִידֶיךָ.',
      en: 'Just as a man is obligated to teach his son, so too is he obligated to teach his son’s son, as it is said: “And you shall make them known to your children and your children’s children.” And not only his son and grandson — rather it is a mitzvah upon every Torah scholar in Israel to teach all students, even though they are not his children, as it is said: “And you shall teach them diligently to your children” — by oral tradition we learned: “your children” refers to your students.'
    },
    {
      num: 'ג',
      he: 'חַיָּב אָדָם לִשְׂכֹּר מְלַמֵּד לִבְנוֹ לְלַמְּדוֹ, וְאֵינוֹ חַיָּב לִשְׂכֹּר לְבֶן חֲבֵרוֹ אֶלָּא בְּחִנָּם. מִי שֶׁלֹּא לִמְּדוֹ אָבִיו חַיָּב לְלַמֵּד אֶת עַצְמוֹ כְּשֶׁיַּכִּיר, שֶׁנֶּאֱמַר: "וּלְמַדְתֶּם אֹתָם וּשְׁמַרְתֶּם לַעֲשֹׂתָם". וְכֵן אַתָּה מוֹצֵא בְּכָל מָקוֹם שֶׁהַתַּלְמוּד קוֹדֵם לַמַּעֲשֶׂה, מִפְּנֵי שֶׁהַתַּלְמוּד מֵבִיא לִידֵי מַעֲשֶׂה, וְאֵין הַמַּעֲשֶׂה מֵבִיא לִידֵי תַּלְמוּד.',
      en: 'A man is obligated to hire a teacher for his son to instruct him, whereas he is not obligated to pay to hire one for his friend’s son, only to teach him without charge. One whose father did not teach him is obligated to teach himself once he reaches understanding, as it is said: “And you shall learn them and observe to do them.” Likewise you find everywhere that study precedes action, because study leads to action, whereas action does not lead to study.'
    },
    {
      num: 'ד',
      he: 'הָיָה הוּא רוֹצֶה לִלְמֹד תּוֹרָה וְיֵשׁ לוֹ בֵּן לִלְמֹד תּוֹרָה — הוּא קוֹדֵם לִבְנוֹ. וְאִם הָיָה בְּנוֹ נָבוֹן וּמַשְׂכִּיל לְהָבִין מָה שֶׁיִּלְמֹד יוֹתֵר מִמֶּנּוּ — בְּנוֹ קוֹדֵם. וְאַף עַל פִּי שֶׁבְּנוֹ קוֹדֵם לֹא יְבַטֵּל הוּא מִתַּלְמוּד תּוֹרָה, שֶׁכְּשֵׁם שֶׁמִּצְוָה עָלָיו לְלַמֵּד אֶת בְּנוֹ כָּךְ מִצְוָה עָלָיו לְלַמֵּד אֶת עַצְמוֹ.',
      en: 'If both he wants to study Torah and he has a son who needs to study Torah, he takes precedence over his son. However, if his son is sharper and more capable of understanding what he learns than he is, his son takes precedence. Even when his son takes precedence, he must not neglect his own Torah study, for just as it is a mitzvah to teach his son, so too is it a mitzvah to teach himself.'
    },
    {
      num: 'ה',
      he: 'לְעוֹלָם יִלְמַד אָדָם תּוֹרָה וְאַחַר כָּךְ יִשָּׂא אִשָּׁה, שֶׁאִם נָשָׂא אִשָּׁה תְּחִלָּה אֵין דַּעְתּוֹ פְּנוּיָה לִלְמֹד. וְאִם הָיָה יִצְרוֹ מִתְגַּבֵּר עָלָיו עַד שֶׁלֹּא יִהְיֶה לוֹ לֵב פָּנוּי — יִשָּׂא וְאַחַר כָּךְ יִלְמֹד תּוֹרָה.',
      en: 'A person should always study Torah first and afterwards marry, for if he marries first his mind will not be free to study. Yet if his inclination overcomes him so that his heart is not free to concentrate, he should marry first and afterwards study Torah.'
    },
    {
      num: 'ו',
      he: 'מֵאֵימָתַי אָבִיו חַיָּב לְלַמְּדוֹ תּוֹרָה? מִשֶּׁיַּתְחִיל לְדַבֵּר מְלַמְּדוֹ: "תּוֹרָה צִוָּה לָנוּ מֹשֶׁה" וּ"שְׁמַע יִשְׂרָאֵל". וְאַחַר כָּךְ מְלַמְּדוֹ מְעַט מְעַט פְּסוּקִים פְּסוּקִים עַד שֶׁיִּהְיֶה בֶּן שֵׁשׁ אוֹ בֶּן שֶׁבַע, הַכֹּל לְפִי בֹּרִי הַבֵּן, וּמוֹלִיכוֹ אֵצֶל מְלַמֵּד הַתִּינוֹקוֹת.',
      en: 'From when is a father obligated to teach his son Torah? As soon as he begins to speak, he teaches him “Torah tzivah lanu Moshe” and “Shema Yisrael.” Afterwards he teaches him little by little, verse by verse, until he is six or seven years old — all according to the child’s health — and then brings him to a teacher of young children.'
    },
    {
      num: 'ז',
      he: 'מָקוֹם שֶׁנָּהֲגוּ לְלַמֵּד תּוֹרָה שֶׁבִּכְתָב בְּשָׂכָר — מֻתָּר לְלַמֵּד בְּשָׂכָר. אֲבָל תּוֹרָה שֶׁבְּעַל פֶּה אָסוּר לְלַמְּדָהּ בְּשָׂכָר, שֶׁנֶּאֱמַר: "רְאֵה לִמַּדְתִּי אֶתְכֶם חֻקִּים וּמִשְׁפָּטִים כַּאֲשֶׁר צִוַּנִי ה׳" — מָה אֲנִי בְּחִנָּם לָמַדְתִּי אַף אַתֶּם בְּחִנָּם לָמַדְתֶּם מִמֶּנִּי, וְכֵן כְּשֶׁתְּלַמְּדוּ לַדּוֹרוֹת לַמְּדוּ בְּחִנָּם כְּמוֹ שֶׁלְּמַדְתֶּם מִמֶּנִּי.',
      en: 'In a place where it is customary to teach the Written Torah for pay, it is permitted to teach it for pay. However, it is forbidden to teach the Oral Torah for pay, as it is said: “See, I have taught you statutes and judgments as Hashem commanded me” — just as I learned for free, so too you learned from me for free; and likewise when you teach future generations, teach for free just as you learned from me.'
    },
    {
      num: 'ח',
      he: 'כָּל אִישׁ מִיִּשְׂרָאֵל חַיָּב בְּתַלְמוּד תּוֹרָה, בֵּין עָנִי בֵּין עָשִׁיר, בֵּין שָׁלֵם בְּגוּפוֹ בֵּין בַּעַל יִסּוּרִין, בֵּין בָּחוּר בֵּין שֶׁהָיָה זָקֵן גָּדוֹל שֶׁתָּשַׁשׁ כֹּחוֹ. אֲפִילוּ הָיָה עָנִי הַמִּתְפַּרְנֵס מִן הַצְּדָקָה וּמְחַזֵּר עַל הַפְּתָחִים, וַאֲפִילוּ בַּעַל אִשָּׁה וּבָנִים — חַיָּב לִקְבֹּעַ לוֹ זְמַן לְתַלְמוּד תּוֹרָה בַּיּוֹם וּבַלַּיְלָה, שֶׁנֶּאֱמַר: "וְהָגִיתָ בּוֹ יוֹמָם וָלַיְלָה".',
      en: 'Every Jewish man is obligated in Torah study — whether poor or rich, whether healthy in body or suffering pain, whether young or very old whose strength has weakened. Even a poor person supported by charity who goes from door to door, and even one with a wife and children, is obligated to set fixed times for Torah study by day and by night, as it is said: “And you shall meditate on it day and night.”'
    },
    {
      num: 'ט',
      he: 'גְּדוֹלֵי חַכְמֵי יִשְׂרָאֵל הָיוּ מֵהֶן חוֹטְבֵי עֵצִים וּמֵהֶן שׁוֹאֲבֵי מַיִם וּמֵהֶן סוּמִים, וְאַף עַל פִּי כֵן הָיוּ עוֹסְקִים בְּתַלְמוּד תּוֹרָה בַּיּוֹם וּבַלַּיְלָה, וְהֵם מִכְּלַל מַעְתִּיקֵי הַשְּׁמוּעָה אִישׁ מִפִּי אִישׁ מִפִּי מֹשֶׁה רַבֵּנוּ.',
      en: 'Among the greatest sages of Israel were woodchoppers, water-drawers, and even those who were blind; nevertheless, they engaged in Torah study day and night, and they are among the transmitters of the tradition from person to person all the way from Moshe Rabbeinu.'
    },
    {
      num: 'י',
      he: 'עַד אֵימָתַי חַיָּב לִלְמֹד תּוֹרָה? עַד יוֹם מוֹתוֹ, שֶׁנֶּאֱמַר: "וּפֶן יָסוּרוּ מִלְּבָבְךָ כֹּל יְמֵי חַיֶּיךָ". וְכָל זְמַן שֶׁלֹּא יַעֲסֹק בַּלִּמּוּד הוּא שׁוֹכֵחַ.',
      en: 'Until when is a person obligated to study Torah? Until the day of his death, as it is said: “Lest they depart from your heart all the days of your life.” Whenever a person does not engage in study, he forgets.'
    },
    {
      num: 'יא',
      he: 'וְחַיָּב לְשַׁלֵּשׁ אֶת זְמַן לְמִידָתוֹ: שְׁלִישׁ בְּתוֹרָה שֶׁבִּכְתָב, וּשְׁלִישׁ בְּתוֹרָה שֶׁבְּעַל פֶּה, וּשְׁלִישׁ יָבִין וְיַשְׂכִּיל אַחֲרִית דָּבָר מֵרֵאשִׁיתוֹ וְיוֹצִיא דָּבָר מִדָּבָר וִידַמֶּה דָּבָר לְדָבָר — וְעִנְיָן זֶה הוּא הַנִּקְרָא גְּמָרָא.',
      en: 'A person is obligated to divide his study time into thirds: one third in Written Torah, one third in Oral Torah, and one third to understand and comprehend the end of a matter from its beginning, to deduce one matter from another and compare one matter to another — and this is what is called Gemara.'
    },
    {
      num: 'יב',
      he: 'כֵּיצַד? הָיָה בַּעַל אֻמָּנוּת וְהָיָה עוֹסֵק בִּמְלַאכְתּוֹ שָׁלֹשׁ שָׁעוֹת בַּיּוֹם וּבַתּוֹרָה תֵּשַׁע — אוֹתָן הַתֵּשַׁע קוֹרֵא בְּשָׁלֹשׁ מֵהֶן בְּתוֹרָה שֶׁבִּכְתָב, וּבְשָׁלֹשׁ בְּתוֹרָה שֶׁבְּעַל פֶּה, וּבְשָׁלֹשׁ מִתְבּוֹנֵן בְּדַעְתּוֹ לְהָבִין דָּבָר מִתּוֹךְ דָּבָר. וְכֵן כְּשֶׁיִּגְדַּל בְּחָכְמָה וְלֹא יִהְיֶה צָרִיךְ לִלְמֹד תּוֹרָה שֶׁבִּכְתָב תָּמִיד — יִקְרָא בְּעִתִּים בְּתוֹרָה שֶׁבִּכְתָב וּבְתוֹרָה שֶׁבְּעַל פֶּה כְּדֵי שֶׁלֹּא יִשְׁכַּח, וְיִפְנֶה כָּל יָמָיו לַגְּמָרָא בִּלְבַד.',
      en: 'How so? If one is a craftsman who works at his trade three hours a day and studies Torah nine hours — of those nine, he spends three reading Written Torah, three in Oral Torah, and three reflecting deeply to deduce one matter from another. When he grows in wisdom and no longer needs to study Written Torah constantly, he reads Written and Oral Torah at set times so he will not forget, and devotes all his days to Gemara alone.'
    },
    {
      num: 'יג',
      he: 'אִשָּׁה שֶׁלָּמְדָה תּוֹרָה יֵשׁ לָהּ שָׂכָר, אֲבָל אֵינוֹ כִּשְׂכַר הָאִישׁ, מִפְּנֵי שֶׁלֹּא נִצְטַוָּת. וְכָל הָעוֹשֶׂה דָּבָר שֶׁאֵינוֹ מְצֻוֶּה עָלָיו לַעֲשׂוֹתוֹ אֵין שְׂכָרוֹ כִּשְׂכַר הַמְּצֻוֶּה שֶׁעָשָׂה, אֶלָּא פָּחוֹת מִמֶּנּוּ.',
      en: 'A woman who studies Torah receives a reward, though it is not equal to the reward of a man, because she was not commanded. Anyone who performs a deed that he or she is not commanded to do does not receive a reward equal to one who is commanded and fulfills it, but rather less than it.'
    }
  ];

  // 10-Question Chapter 1 Quiz (100% Vocalized Hebrew — EVERY word hover-translates!)
  const CHAPTER_1_QUIZ = [
    {
      id: 'tt1-q1',
      type: 'mc',
      skill: 'הֲבָנָה',
      prompt: 'לְפִי הֲלָכָה א׳, מִי פָּטוּר מִמִּצְוַת תַּלְמוּד תּוֹרָה?',
      choices: [
        'נָשִׁים, עֲבָדִים וּקְטַנִּים',
        'עֲנִיִּים וּזְקֵנִים בִּלְבַד',
        'חַכְמֵי יִשְׂרָאֵל וּמְלַמְּדִים',
        'בַּעֲלֵי מְלָאכָה'
      ],
      correct: 0,
      refHalachah: 0
    },
    {
      id: 'tt1-q2',
      type: 'mc',
      skill: 'הֲבָנָה',
      prompt: 'מֵאֵימָתַי הָאָב חַיָּב לְלַמֵּד אֶת בְּנוֹ תּוֹרָה?',
      choices: [
        'מִגִּיל שְׁלוֹשׁ עֶשְׂרֵה בִּלְבַד',
        'מִשֶּׁיַּתְחִיל הַקָּטָן לְדַבֵּר',
        'רַק לְאַחַר שֶׁיִּשָּׂא אִשָּׁה',
        'מִשֶּׁיּוֹדֵעַ לִכְתֹּב'
      ],
      correct: 1,
      refHalachah: 5
    },
    {
      id: 'tt1-q3',
      type: 'mc',
      skill: 'הֲבָנָה',
      prompt: 'מָה הַפֵּרוּשׁ שֶׁל "בָּנֶיךָ" בַּפָּסוּק "וְשִׁנַּנְתָּם לְבָנֶיךָ" בַּהֲלָכָה ב׳?',
      choices: [
        'בָּנָיו בִּלְבַד',
        'אֵלּוּ הַתַּלְמִידִים שֶׁל כָּל חָכָם',
        'בְּנֵי הָעִיר בִּלְבַד',
        'אַחָיו שֶׁל הָאָב'
      ],
      correct: 1,
      refHalachah: 1
    },
    {
      id: 'tt1-q4',
      type: 'mc',
      skill: 'הֲבָנָה',
      prompt: 'לָמָּה הַתַּלְמוּד קוֹדֵם לַמַּעֲשֶׂה (הֲלָכָה ג׳)?',
      choices: [
        'כִּי הַתַּלְמוּד קַל יוֹתֵר',
        'מִפְּנֵי שֶׁהַתַּלְמוּד מֵבִיא לִידֵי מַעֲשֶׂה',
        'כִּי הַמַּעֲשֶׂה אֵינוֹ חָשׁוּב',
        'מִפְּנֵי שֶׁלּוֹמְדִים רַק בַּיּוֹם'
      ],
      correct: 1,
      refHalachah: 2
    },
    {
      id: 'tt1-q5',
      type: 'mc',
      skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ הַמִּלָּה "בְּחִנָּם" בַּהֲלָכָה ז׳?',
      choices: [
        'בְּשָׂכָר גָּדוֹל',
        'בְּלִי כֶּסֶף וּבְלִי שָׂכָר',
        'בַּלַּיְלָה בִּלְבַד',
        'בִּמְהִירוּת'
      ],
      correct: 1,
      refHalachah: 6
    },
    {
      id: 'tt1-q6',
      type: 'mc',
      skill: 'הֲבָנָה',
      prompt: 'מָה דִּין לִמּוּד תּוֹרָה שֶׁבְּעַל פֶּה בְּשָׂכָר (הֲלָכָה ז׳)?',
      choices: [
        'מֻתָּר תָּמִיד',
        'אָסוּר לְלַמְּדָהּ בְּשָׂכָר',
        'חַיָּב לְקַבֵּל שָׂכָר',
        'מֻתָּר רַק לִזְקֵנִים'
      ],
      correct: 1,
      refHalachah: 6
    },
    {
      id: 'tt1-q7',
      type: 'mc',
      skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה פֵּרוּשׁ "לְשַׁלֵּשׁ אֶת זְמַן לְמִידָתוֹ" בַּהֲלָכָה יא׳?',
      choices: [
        'לִלְמֹד שָׁלֹשׁ דַּקּוֹת',
        'לְחַלֵּק אֶת הַזְּמַן לִשְׁלֹשָׁה חֲלָקִים שָׁוִים',
        'לִלְמֹד רַק בְּיוֹם שְׁלִישִׁי',
        'לִקְרֹא כָּל הֲלָכָה פַּעֲמַיִם'
      ],
      correct: 1,
      refHalachah: 10
    },
    {
      id: 'tt1-q8',
      type: 'mc',
      skill: 'אוֹצַר מִלִּים',
      prompt: 'מָה הַמַּשְׁמָעוּת שֶׁל "אַף עַל פִּי כֵן" בַּהֲלָכָה ט׳?',
      choices: [
        'בִּגְלַל זֶה',
        'לַמְרוֹת זֹאת (nevertheless)',
        'לִפְנֵי זֶה',
        'רַק אִם'
      ],
      correct: 1,
      refHalachah: 8
    },
    {
      id: 'tt1-q9',
      type: 'tf',
      skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה',
      answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? עָנִי הַמִּתְפַּרְנֵס מִן הַצְּדָקָה פָּטוּר מִלִּקְבֹּעַ זְמַן לְתַלְמוּד תּוֹרָה.',
      refHalachah: 7
    },
    {
      id: 'tt1-q10',
      type: 'tf',
      skill: 'נָכוֹן / לֹא נָכוֹן + הוֹכָחָה',
      answer: false,
      prompt: 'נָכוֹן אוֹ לֹא נָכוֹן? אִשָּׁה שֶׁלָּמְדָה תּוֹרָה אֵין לָהּ שָׂכָר כְּלָל.',
      refHalachah: 12
    }
  ];

  // Scalable Multi-Book Catalog
  const LIBRARY = [
    {
      id: 'sefer-hamada',
      title: 'סֵפֶר הַמַּדָּע',
      subtitle: 'מִשְׁנֵה תּוֹרָה לְהָרַמְבַּ״ם',
      icon: '📜',
      books: [
        {
          id: 'talmud-torah',
          title: 'הִלְכוֹת תַּלְמוּד תּוֹרָה',
          sefariaRef: 'Mishneh_Torah,_Torah_Study',
          desc: 'שִׁבְעָה פְּרָקִים עַל מִצְוַת לִמּוּד תּוֹרָה, כְּבוֹד חֲכָמִים וְדַרְכֵי הַלִּמּוּד.',
          chapters: [
            { num: 1, heNum: 'א׳', title: 'פֶּרֶק א׳ — חוֹבַת הַלִּמּוּד וְהַשִּׁלּוּשׁ', halachot: CHAPTER_1_HALACHOT, quiz: CHAPTER_1_QUIZ },
            { num: 2, heNum: 'ב׳', title: 'פֶּרֶק ב׳ — מְלַמְּדֵי תִּינוֹקוֹת', halachot: null, quiz: null },
            { num: 3, heNum: 'ג׳', title: 'פֶּרֶק ג׳ — כֶּתֶר תּוֹרָה וְיַחַס לְלִמּוּד', halachot: null, quiz: null },
            { num: 4, heNum: 'ד׳', title: 'פֶּרֶק ד׳ — דַּרְכֵי הָרַב וְהַתַּלְמִיד', halachot: null, quiz: null },
            { num: 5, heNum: 'ה׳', title: 'פֶּרֶק ה׳ — כְּבוֹד הָרַב', halachot: null, quiz: null },
            { num: 6, heNum: 'ו׳', title: 'פֶּרֶק ו׳ — כְּבוֹד תַּלְמִידֵי חֲכָמִים', halachot: null, quiz: null },
            { num: 7, heNum: 'ז׳', title: 'פֶּרֶק ז׳ — דִּינֵי נִדּוּי וְחֵרֶם', halachot: null, quiz: null }
          ]
        },
        {
          id: 'yesodei-hatorah',
          title: 'הִלְכוֹת יְסוֹדֵי הַתּוֹרָה',
          sefariaRef: 'Mishneh_Torah,_Foundations_of_the_Torah',
          desc: 'עֲשָׂרָה פְּרָקִים עַל אֱמוּנָה, נְבוּאָה וְקִדּוּשׁ הַשֵּׁם (טְעִינָה מִסְּפַרְיָה).',
          chapters: [
            { num: 1, heNum: 'א׳', title: 'פֶּרֶק א׳ — יְסוֹד הַיְּסוֹדוֹת', halachot: null, quiz: null },
            { num: 2, heNum: 'ב׳', title: 'פֶּרֶק ב׳ — אַהֲבָה וְיִרְאָה', halachot: null, quiz: null }
          ]
        },
        {
          id: 'deot',
          title: 'הִלְכוֹת דֵּעוֹת',
          sefariaRef: 'Mishneh_Torah,_Human_Dispositions',
          desc: 'שִׁבְעָה פְּרָקִים עַל מִדּוֹת טוֹבוֹת, בְּרִיאוּת וְדֶרֶךְ אֶרֶץ (טְעִינָה מִסְּפַרְיָה).',
          chapters: [
            { num: 1, heNum: 'א׳', title: 'פֶּרֶק א׳ — שְׁבִיל הַזָּהָב', halachot: null, quiz: null },
            { num: 2, heNum: 'ב׳', title: 'פֶּרֶק ב׳ — עֲנָוָה וּשְׁתִיקָה', halachot: null, quiz: null }
          ]
        },
        {
          id: 'teshuvah',
          title: 'הִלְכוֹת תְּשׁוּבָה',
          sefariaRef: 'Mishneh_Torah,_Repentance',
          desc: 'עֲשָׂרָה פְּרָקִים עַל תְּשׁוּבָה, בְּחִירָה חָפְשִׁית וְאַהֲבַת הַשֵּׁם (טְעִינָה מִסְּפַרְיָה).',
          chapters: [
            { num: 1, heNum: 'א׳', title: 'פֶּרֶק א׳ — וִדּוּי וּתְשׁוּבָה', halachot: null, quiz: null },
            { num: 2, heNum: 'ב׳', title: 'פֶּרֶק ב׳ — תְּשׁוּבָה גְּמוּרָה', halachot: null, quiz: null }
          ]
        }
      ]
    }
  ];

  // Refined Adult Rewards: Illuminated Beit Midrash Seals & Manuscript Bookplates
  const SEALS = [
    { id: 'seal-gate', icon: '🏛️', heTitle: 'פֶּתַח שַׁעַר', desc: 'סִיּוּם פֶּרֶק רִאשׁוֹן בְּבֵית הַמִּדְרָשׁ' },
    { id: 'seal-mastery', icon: '⚜️', heTitle: 'בָּקִי בַּפֶּרֶק', desc: 'צִיּוּן שֶׁל 90% וָמַעְלָה בַּבֹּחַן' },
    { id: 'seal-lexicon', icon: '🗝️', heTitle: 'אוֹצַר מִלִּים', desc: 'שְׁמִירַת 5 כַּרְטִיסִיּוֹת בַּחֲפִיסָה' },
    { id: 'seal-lexicon-pro', icon: '📜', heTitle: 'בַּעַל לָשׁוֹן', desc: 'שְׁמִירַת 15 כַּרְטִיסִיּוֹת בַּחֲפִיסָה' },
    { id: 'seal-annotator', icon: '✒️', heTitle: 'בַּעַל הֶעָרוֹת', desc: 'כְּתִיבַת הֶעָרָה אִישִׁית בַּלִּמּוּד' },
    { id: 'seal-highlighter', icon: '🕯️', heTitle: 'עִיּוּן וְהַדְגָּשָׁה', desc: 'הַדְגָּשַׁת 3 קְטָעִים חֲשׁוּבִים' },
    { id: 'seal-no-nikud', icon: '📖', heTitle: 'קְרִיאָה בְּלִי נִקּוּד', desc: 'סִיּוּם בֹּחַן כְּשֶׁהַנִּקּוּד כָּבוּי' },
    { id: 'seal-matmid', icon: '🌿', heTitle: 'מַתְמִיד', desc: 'סִיּוּם 3 פְּרָקִים שׁוֹנִים' }
  ];

  window.BM = window.BM || {};
  window.BM.data = {
    LIBRARY,
    SEALS
  };
})();

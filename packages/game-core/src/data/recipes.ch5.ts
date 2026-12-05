// packages/game-core/src/data/recipes.ch5.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH5_RECIPES: RecipeConfig[] = [
  {
    id: 'crab_xiaolongbao',
    chapterId: 'ch5_jiangnan',
    category: 'street_snack',
    name: { zh: '蟹粉小笼包', en: 'Crab Roe Soup Dumplings', pinyin: 'Xièfěn Xiǎolóngbāo' },
    cookware: 'pot_steamer',
    basePrice: 60,
    illustrationAsset: '/assets/dishes/crab-xiaolongbao.svg',
    realPhotoAsset: '/assets/photos/crab-xiaolongbao.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 6, weight: 0.25,
        instruction: { zh: '擀出中间厚边缘薄的筋道小笼皮', en: 'Roll thin wrappers slightly thicker at the center to hold the broth' },
      },
      {
        type: 'chop', mode: 'dice_soft', ingredient: 'crab_roe_aspic', targetCount: 6, weight: 0.2,
        instruction: { zh: '切碎皮冻拌入现拆蟹黄肉馅', en: 'Dice savory pork aspic and fold into fresh crab roe filling' },
      },
      {
        type: 'season',
        availableCondiments: ['black_vinegar', 'soy_sauce', 'sugar', 'salt'],
        baseRequired: ['black_vinegar', 'soy_sauce'],
        idealGrams: [
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 0, maxGrams: 6, stepGrams: 2 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'extra_vinegar',
            required: ['black_vinegar', 'soy_sauce'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'sweet_tooth',
            required: ['black_vinegar', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 6, maxGrams: 12 }],
          },
          {
            modifier: 'savory_lover',
            required: ['soy_sauce', 'salt'],
            forbidden: ['sugar'],
          },
        ],
        instruction: { zh: '调一碟镇江香醋姜丝蘸汁解腻提鲜', en: 'Prepare Zhenjiang black vinegar dipping sauce to balance the rich crab roe' },
        weight: 0.2,
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.2, idealCookSec: [6, 9], weight: 0.35,
        instruction: { zh: '旺火快蒸，让皮冻化作一包金黄蟹汤', en: 'Steam hot and fast so the aspic melts into golden crab broth' },
      },
    ],
    postcard: {
      origin: { zh: '苏州 · 无锡 · 上海南翔', en: 'Suzhou, Wuxi & Nanxiang, Jiangnan' },
      era: { zh: '清同治年间 · 江南点心', en: 'Late Qing Dynasty (1870s)' },
      story: {
        zh: '“轻轻提、慢慢移、先开窗、后喝汤。”金秋蟹肥时，把现拆蟹粉与高汤皮冻锁进十八道细褶，一口鲜掉眉毛。',
        en: '"Lift gently, move slowly, open a window, sip the soup." In autumn crab season, eighteen delicate pleats lock golden crab roe and rich broth inside.',
      },
      history: {
        zh: '江南小笼馒头盛于清末常州、无锡与上海南翔古镇，匠人将熬制凝固的肉皮冻切丁拌入鲜肉与大闸蟹粉，上笼急蒸化为滚烫汤汁，皮薄却提之不破，奠定了苏沪点心精细雅致的标杆。',
        en: 'Flourishing in late-Qing Changzhou, Wuxi, and Nanxiang, Jiangnan pastry chefs folded chilled pork-skin jelly and hand-picked hairy crab roe into paper-thin buns. Steamed over high heat, the jelly melts into scalding broth inside an unbroken wrapper.',
      },
      influence: {
        zh: '小笼包如今已是全球知名度最高的中式点心之一，从姑苏老茶馆到世界各大都市的米其林餐厅，那一口滚烫鲜美的汤汁让无数食客倾倒。',
        en: 'Now one of the world\'s most celebrated Chinese delicacies, xiaolongbao bridges historic Suzhou teahouses and Michelin-starred dining rooms across every continent.',
      },
      flavorNotes: { zh: '皮薄褶细 · 蟹汤丰腴', en: 'Delicate pleated skin · Rich crab-roe broth' },
      homeTips: {
        zh: ['肉皮冻与肉馅比例约 1:1，汤汁才饱满', '面皮边缘擀薄、中心留厚，夹起不漏汤', '一定要配镇江香醋和嫩姜丝，去腥解腻'],
        en: ['Mix pork aspic and filling 1:1 for abundant soup', 'Roll edges thin and keep the center thicker so it lifts intact', 'Always serve with Zhenjiang black vinegar and fine ginger shreds'],
      },
    },
  },
  {
    id: 'dongpo_pork',
    chapterId: 'ch5_jiangnan',
    category: 'famous_dish',
    name: { zh: '文火东坡肉', en: 'Slow-Braised Dongpo Pork', pinyin: 'Wénhuǒ Dōngpō Ròu' },
    cookware: 'pot_steamer',
    basePrice: 82,
    illustrationAsset: '/assets/dishes/dongpo-pork.svg',
    realPhotoAsset: '/assets/photos/dongpo-pork.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'pork_belly_square', targetCount: 5, weight: 0.2,
        instruction: { zh: '将三层五花切作规整方块，草绳十字扎紧', en: 'Cut layered pork belly into neat squares and tie crosswise' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'sugar', 'scallion_cilantro', 'salt'],
        baseRequired: ['soy_sauce', 'sugar'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 10, maxGrams: 18, stepGrams: 2 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'sweet_tooth',
            required: ['soy_sauce', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 16, maxGrams: 22 }],
          },
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce', 'sugar'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'savory_lover',
            required: ['soy_sauce', 'salt'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 4, maxGrams: 8 }],
          },
        ],
        instruction: { zh: '冰糖配生抽老抽与绍兴黄酒，调出红亮浓卤', en: 'Combine rock sugar, soy sauce, and Shaoxing aroma for a ruby-red braise' },
        weight: 0.25,
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.0, idealCookSec: [7, 10], weight: 0.35,
        instruction: { zh: '慢着火、少着水，文火焖至玛瑙红亮、肥而不腻', en: 'Simmer low and slow until agate-red, quivering, and melt-in-mouth' },
      },
      {
        type: 'garnish', mode: 'coat_glaze', ingredient: 'braising_glaze', weight: 0.2,
        instruction: { zh: '反复浇淋收浓的红亮原汁，色如玛瑙', en: 'Spoon reduced ruby glaze over the pork until gleaming like agate' },
      },
    ],
    postcard: {
      origin: { zh: '杭州 · 西湖名菜', en: 'Hangzhou · West Lake Classic' },
      era: { zh: '北宋元丰年间', en: 'Northern Song Dynasty (1080s)' },
      story: {
        zh: '苏东坡治水西湖后以酒焖肉犒劳民工，写下“慢着火，少着水，火候足时它自美”。红亮如玛瑙的方块五花，筷子一触即化。',
        en: 'Poet-statesman Su Dongpo rewarded West Lake laborers with wine-braised pork and penned: "Slow the fire, spare the water; when time is ripe, beauty follows."',
      },
      history: {
        zh: '北宋文豪苏轼谪居黄州时著《猪肉颂》传授慢火焖肉法；后任杭州知州疏浚西湖，百姓感恩送猪与绍兴酒，他命厨师将五花切方、以酒代水加冰糖酱油文火慢焖，分赠全城，由此得名“东坡肉”，成为浙菜镇席名肴。',
        en: 'While exiled in Huangzhou, Su Shi wrote his famed "Ode to Pork" extolling gentle simmering. Later, as governor of Hangzhou dredging West Lake, he braised local pork belly entirely in Shaoxing wine with rock sugar and soy to share with the people—immortalizing Dongpo Pork in Zhejiang cuisine.',
      },
      influence: {
        zh: '东坡肉以文人风雅入馔，成为中式红烧美学的巅峰代表，更东渡日本演化出长崎“东坡煮（角煮）”，至今仍是杭州西湖宴席最具仪式感的一道名菜。',
        en: 'Marrying literati poetry with slow-braising craft, Dongpo Pork represents the pinnacle of Chinese red-braising and even inspired Japan\'s Nagasaki kakuni.',
      },
      flavorNotes: { zh: '玛瑙红亮 · 酒香糯化', en: 'Agate glaze · Wine-braised & melt-tender' },
      homeTips: {
        zh: ['葱姜垫底防糊锅，先皮朝下炖，最后皮朝上收汁', '以绍兴花雕酒为主液，几乎不加水更醇香', '小火慢焖两小时，油脂化开才肥而不腻'],
        en: ['Line the pot with scallion and ginger; braise skin-down first, finish skin-up', 'Use Shaoxing rice wine instead of water for deep fragrance', 'Simmer gently for two hours so fat turns silky and light'],
      },
    },
  },
  {
    id: 'osmanthus_lotus_root',
    chapterId: 'ch5_jiangnan',
    category: 'street_snack',
    name: { zh: '桂花糯米糖藕', en: 'Osmanthus Sticky Rice Lotus Root', pinyin: 'Guìhuā Nuòmǐ Táng\'ǒu' },
    cookware: 'pot_steamer',
    basePrice: 56,
    illustrationAsset: '/assets/dishes/osmanthus-lotus-root.svg',
    realPhotoAsset: '/assets/photos/osmanthus-lotus-root.jpg',
    steps: [
      {
        type: 'chop', mode: 'poke_holes', ingredient: 'lotus_root_rice', targetCount: 6, weight: 0.25,
        instruction: { zh: '将泡好的糯米逐孔塞实进莲藕孔道', en: 'Pack soaked glutinous rice snugly into every lotus root chamber' },
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.05, idealCookSec: [6, 9], weight: 0.4,
        instruction: { zh: '红糖冰糖慢熬入味，直煮到粉糯拉丝', en: 'Simmer slowly in brown and rock sugar syrup until tender and glossy' },
      },
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'candied_lotus_root', targetCount: 6, weight: 0.15,
        instruction: { zh: '斜刀均匀切片，露出一孔孔莹白糯米', en: 'Slice evenly to reveal lacy lotus rings filled with white sticky rice' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'osmanthus_honey', weight: 0.2,
        bonusTapLabel: { zh: '多淋桂花蜜', en: 'Extra osmanthus honey' },
        instruction: { zh: '淋上金黄糖桂花，满室江南秋香', en: 'Drizzle golden osmanthus syrup for pure Jiangnan autumn fragrance' },
      },
    ],
    postcard: {
      origin: { zh: '苏州 · 杭州 · 江南茶食', en: 'Suzhou & Hangzhou · Jiangnan Tea Sweet' },
      era: { zh: '明清江南水乡', en: 'Ming–Qing Jiangnan Water Towns' },
      story: {
        zh: '江南水乡荷塘连绵，金秋新藕塞满糯米，红糖慢煨再淋糖桂花，切开如雕花玉片，清甜软糯不腻口。',
        en: 'From Jiangnan lotus ponds: fresh autumn root stuffed with sticky rice, slow-simmered in caramel syrup and crowned with golden osmanthus.',
      },
      history: {
        zh: '江南素有“荷莲一身宝，秋藕最补人”之说。明清以来，苏杭人家在桂花飘香的八九月，取粉糯九孔老藕塞入太湖糯米，以红枣、红糖文火煨透，切片佐龙井茶，成为江南宴席冷盘与茶食的雅致名点。',
        en: 'Since Ming–Qing times, Suzhou and Hangzhou households harvested starchy autumn lotus roots when osmanthus bloomed, stuffing their nine chambers with Taihu glutinous rice and braising them with red dates and brown sugar to pair with Longjing tea.',
      },
      influence: {
        zh: '桂花糯米糖藕将水乡物产与诗意美学揉入一盘冷碟，成为江南“甜而不齁、雅而不俗”味觉气质的绝佳名片。',
        en: 'Capturing water-town abundance in lacy ruby slices, osmanthus lotus root embodies Jiangnan\'s refined sweetness—fragrant, delicate, and never cloying.',
      },
      flavorNotes: { zh: '粉糯清甜 · 金桂幽香', en: 'Powdery-chewy sweetness · Golden osmanthus' },
      homeTips: {
        zh: ['选两头封口的粉藕，煮出来才绵软不脆', '糯米提前浸泡两小时，塞九分满留膨胀空间', '关火后在糖汁里浸泡过夜，切片更入味'],
        en: ['Choose starchy mature lotus roots sealed at both ends', 'Soak sticky rice 2 hours and fill 90% full to leave room to expand', 'Steep in the syrup overnight for deep color and flavor'],
      },
    },
  },
  {
    id: 'squirrel_mandarin_fish',
    chapterId: 'ch5_jiangnan',
    category: 'famous_dish',
    name: { zh: '松鼠鳜鱼', en: 'Squirrel-Shaped Mandarin Fish', pinyin: 'Sōngshǔ Guìyú' },
    cookware: 'wok',
    basePrice: 88,
    illustrationAsset: '/assets/dishes/squirrel-mandarin-fish.svg',
    realPhotoAsset: '/assets/photos/squirrel-mandarin-fish.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'mandarin_fish', targetCount: 8, weight: 0.25,
        instruction: { zh: '精细剞出菱形牡丹花刀，深及鱼皮却不断皮', en: 'Score intricate diamond cuts deep to the skin without piercing through' },
      },
      {
        type: 'steam', mode: 'deep_fry', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.25, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '拍粉入热油炸至花瓣绽放、昂首翘尾金黄酥脆', en: 'Deep-fry until the scored flesh blooms golden and crisp like a squirrel tail' },
      },
      {
        type: 'season',
        availableCondiments: ['sugar', 'black_vinegar', 'salt', 'soy_sauce'],
        baseRequired: ['sugar', 'black_vinegar'],
        idealGrams: [
          { condiment: 'sugar', minGrams: 12, maxGrams: 20, stepGrams: 2 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'salt', minGrams: 1, maxGrams: 3, stepGrams: 1 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'sweet_tooth',
            required: ['sugar', 'black_vinegar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 18, maxGrams: 26 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['sugar', 'black_vinegar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
        ],
        instruction: { zh: '熬一锅红亮酸甜糖醋卤，酸甜平衡恰到好处', en: 'Simmer a ruby sweet-and-sour sauce balanced between crisp tang and honeyed gloss' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'sweet_sour_glaze', weight: 0.2,
        bonusTapLabel: { zh: '多浇热卤吱吱响', en: 'Extra sizzling glaze' },
        instruction: { zh: '滚烫糖醋汁当桌浇下，“吱吱”作响如松鼠欢鸣', en: 'Pour bubbling glaze tableside so the crisp fish squeaks like a squirrel' },
      },
    ],
    postcard: {
      origin: { zh: '苏州 · 松鹤楼苏帮名菜', en: 'Suzhou · Songhelou Imperial Classic' },
      era: { zh: '清乾隆年间 · 苏帮菜', en: 'Mid-Qing Dynasty (1750s)' },
      story: {
        zh: '乾隆下江南微服至苏州松鹤楼，名厨巧施花刀将鳜鱼炸成松鼠昂首之姿，热卤浇下“吱吱”作响，从此名震天下。',
        en: 'When Emperor Qianlong visited Suzhou\'s Songhelou incognito, chefs carved mandarin fish into a blooming squirrel shape that chirped aloud when hot sweet-sour sauce hit the crust.',
      },
      history: {
        zh: '清乾隆时期苏州观前街名馆松鹤楼首创松鼠鳜鱼。苏帮厨师以精湛刀工将太湖鳜鱼去骨剞花，油炸定型后形如松鼠翘尾，趁热泼上番茄糖醋卤并撒松子青豆，集色、香、味、形、声五绝于一身。',
        en: 'Created at Suzhou\'s historic Songhelou during the Qianlong reign, chefs deboned Taihu mandarin fish and scored it into fine lattices that bloomed in hot oil. Finished with sizzling sweet-and-sour glaze and pine nuts, it united color, aroma, flavor, sculpture, and sound.',
      },
      influence: {
        zh: '作为苏帮菜乃至国宴级的刀工巅峰，松鼠鳜鱼让世界见识了中餐“化鱼为雕、以声入馔”的戏剧美感，是江南宴席当之无愧的镇桌大菜。',
        en: 'A showpiece of Suzhou knife skills and state banquets, Squirrel Mandarin Fish showcases Chinese culinary theater—turning freshwater fish into edible sculpture with an audible sizzle.',
      },
      flavorNotes: { zh: '外酥里嫩 · 酸甜吱响', en: 'Crisp blooming crust · Sizzling sweet-sour' },
      homeTips: {
        zh: ['先直刀再斜刀切菱形花，千万别切破鱼皮', '拍淀粉要抖匀进每一道刀缝，炸出来才开花', '糖醋汁热泼上桌立刻吃，酥脆感最惊艳'],
        en: ['Cross-hatch straight then angled without cutting through the skin', 'Coat every crevice evenly with starch so the cuts bloom in oil', 'Pour hot sauce right before serving for maximum crunch'],
      },
    },
  },
];

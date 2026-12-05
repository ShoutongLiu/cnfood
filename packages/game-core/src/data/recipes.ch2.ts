// packages/game-core/src/data/recipes.ch2.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH2_RECIPES: RecipeConfig[] = [
  {
    id: 'mapo_tofu',
    chapterId: 'ch2_sichuan',
    category: 'famous_dish',
    name: { zh: '麻婆豆腐', en: 'Mapo Tofu', pinyin: 'Mápó Dòufu' },
    cookware: 'wok',
    basePrice: 42,
    illustrationAsset: '/assets/dishes/mapo-tofu.svg',
    realPhotoAsset: '/assets/photos/mapo-tofu.jpg',
    steps: [
      {
        type: 'chop', mode: 'dice_soft', ingredient: 'silken_tofu', targetCount: 6, weight: 0.2,
        instruction: { zh: '轻手把嫩豆腐切成方块，别切碎', en: 'Gently dice the silken tofu — keep the cubes intact' },
      },
      {
        type: 'season',
        availableCondiments: ['pixian_douban', 'sichuan_peppercorn', 'chili_oil', 'garlic_mash', 'salt'],
        baseRequired: ['pixian_douban', 'sichuan_peppercorn'],
        idealGrams: [
          { condiment: 'pixian_douban', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sichuan_peppercorn', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'mild_spicy',
            required: ['pixian_douban'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['pixian_douban', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_numbing',
            required: ['pixian_douban', 'sichuan_peppercorn'],
            minCounts: [{ condiment: 'sichuan_peppercorn', count: 2 }],
            gramOverrides: [{ condiment: 'sichuan_peppercorn', minGrams: 5, maxGrams: 8 }],
          },
        ],
        instruction: { zh: '郫县豆瓣配花椒面，麻辣按需调节', en: 'Pixian doubanjiang with peppercorn — tune the heat and numbness' },
        weight: 0.3,
      },
      {
        type: 'stir_fry', mode: 'gentle_push', targetProgress: 100, durationSec: 12, idealCookSec: [6, 9], weight: 0.35,
        instruction: { zh: '手背般匀速推动锅铲，别让豆腐碎', en: 'Push the spatula slowly and evenly — keep the tofu whole' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'peppercorn_and_scallion', weight: 0.15,
        bonusTapLabel: { zh: '再撒花椒面', en: 'More peppercorn' },
        instruction: { zh: '出锅撒花椒面与葱花', en: 'Finish with peppercorn powder and scallions' },
      },
    ],
    postcard: {
      origin: { zh: '成都 · 万福桥陈麻婆', en: 'Chengdu · Chen Mapo\'s Restaurant' },
      era: { zh: '清同治年间', en: 'Late Qing Dynasty (1862)' },
      story: {
        zh: '清同治年间，成都万福桥边陈氏老板娘以豆腐、牛肉末和豆瓣烧成此菜，因脸有麻点被称作“陈麻婆”，麻、辣、烫、香、酥、嫩、鲜、活是其八字真诀。',
        en: 'In the Qing dynasty, the pockmarked Mrs. Chen of Chengdu simmered tofu, minced beef and doubanjiang into this dish. Its creed: numbing, hot, fresh, tender — eight qualities in one pot.',
      },
      history: {
        zh: '清同治元年（1862年），成都北门外万福桥边的“陈兴盛饭铺”常有挑油脚夫歇脚，老板娘陈刘氏就地取材，将嫩豆腐、牛肉臊子、郫县豆瓣与汉源花椒同烧，烧出红亮滚烫的招牌菜。因其脸上微有麻点，食客亲切唤作“陈麻婆豆腐”，并被清末《锦城竹枝词》咏叹流传。',
        en: 'In 1862 by Chengdu\'s Wanfu Bridge, Mrs. Chen of Chen Xingsheng Eatery cooked fresh tofu, minced beef, Pixian doubanjiang, and Sichuan peppercorns for passing oil porters. Affectionately nicknamed "Pockmarked Mrs. Chen", her bubbling crimson tofu earned praise in late-Qing bamboo-branch ballads and became a Chengdu legend.',
      },
      influence: {
        zh: '作为川菜“麻辣味型”的开山图腾，麻婆豆腐被列入国家级非遗代表性川菜名录，更经由名厨陈建民传入日本并风靡欧美，成为世界认知川菜的首席符号。它以最朴素的豆腐演绎出“八字真诀”，证明了中餐化平凡为神奇的调味高度。',
        en: 'As the foundational icon of Sichuan\'s "mala" (numbing-spicy) profile, Mapo Tofu was popularized in Japan by chef Chen Kenmin and went on to captivate diners worldwide. Turning humble tofu into an eight-dimension symphony of flavor, it embodies the pinnacle of Sichuan seasoning craft.',
      },
      flavorNotes: { zh: '麻辣鲜烫 · 嫩滑酥香', en: 'Numbing-spicy · Silky tofu & crispy beef' },
      homeTips: {
        zh: ['豆腐先用淡盐水焯一下，更不易碎', '豆瓣酱小火炒出红油再下水', '勾芡分三次，推而不炒'],
        en: ['Blanch tofu in salted water so it holds shape', 'Fry doubanjiang on low heat until the oil turns red', 'Thicken in three stages, push rather than stir'],
      },
    },
  },
  {
    id: 'dandan_noodles',
    chapterId: 'ch2_sichuan',
    category: 'street_snack',
    name: { zh: '成都担担面', en: 'Dandan Noodles', pinyin: 'Chéngdū Dàndànmiàn' },
    cookware: 'pot_steamer',
    basePrice: 36,
    illustrationAsset: '/assets/dishes/dandan-noodles.svg',
    realPhotoAsset: '/assets/photos/dandan-noodles.jpg',
    steps: [
      {
        type: 'season',
        availableCondiments: ['chili_oil', 'sesame_paste', 'black_vinegar', 'soy_sauce', 'sichuan_peppercorn'],
        baseRequired: ['chili_oil', 'sesame_paste', 'black_vinegar'],
        idealGrams: [
          { condiment: 'chili_oil', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'sesame_paste', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 15, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'sichuan_peppercorn', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'no_spicy',
            required: ['sesame_paste', 'black_vinegar'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['chili_oil', 'sesame_paste', 'black_vinegar'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['chili_oil', 'sesame_paste', 'black_vinegar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_numbing',
            required: ['chili_oil', 'sesame_paste', 'black_vinegar', 'sichuan_peppercorn'],
            gramOverrides: [{ condiment: 'sichuan_peppercorn', minGrams: 3, maxGrams: 6 }],
          },
        ],
        instruction: { zh: '先在碗底调好红油、芝麻酱与陈醋', en: 'Build the bowl base: chili oil, sesame paste and black vinegar' },
        weight: 0.35,
      },
      {
        type: 'steam', mode: 'boil_noodles', sweetSpot: [45, 75], perfectSpot: [55, 68], cycleSpeed: 1.1, idealCookSec: [5, 8], weight: 0.35,
        instruction: { zh: '面条煮到爽滑弹牙，及时捞起', en: 'Boil noodles until springy and slippery, then lift out' },
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'minced_pork_topping', weight: 0.3,
        bonusTapLabel: { zh: '多舀一勺肉臊', en: 'Extra pork topping' },
        instruction: { zh: '舀一勺酥香肉臊盖在面上', en: 'Ladle crispy minced pork over the noodles' },
      },
    ],
    postcard: {
      origin: { zh: '自贡 · 成都街头', en: 'Zigong · Chengdu Streets' },
      era: { zh: '清道光年间', en: 'Mid-Qing Dynasty (1840s)' },
      story: {
        zh: '清末自贡小贩陈包包挑着扁担走街串巷叫卖，“担担”二字由此而来，一碗红油浓香的小面，装着蜀地的江湖气。',
        en: 'A late-Qing Zigong peddler carried the noodles on a shoulder pole — the "dandan". A bowl of red-oil noodles holds Sichuan\'s street-wise spirit.',
      },
      history: {
        zh: '清道光二十一年（1841年），四川自贡小贩陈包包在扁担一头挂炭炉铜锅，另一头置面条、红油、芽菜与肉臊，走街串巷叫卖，“担担面”由此得名。后来传入成都，在青石板巷与茶馆门口落地生根，发展出“干拌红油、一两一口”的精致市井风味。',
        en: 'In 1841, Zigong vendor Chen Baobao balanced a charcoal-heated copper pot on one end of a shoulder pole and noodles, chili oil, preserved yacai, and crispy pork on the other—giving "dandan" (carrying pole) noodles their name. After reaching Chengdu\'s teahouse lanes, it evolved into a punchy, saucy bowl celebrated across Sichuan.',
      },
      influence: {
        zh: '担担面入选“中国十大名面”，不仅是巴蜀市井文化的缩影，更在海外衍生出日式担担面（Tantanmen）等风靡亚洲的变体。它用一碗小面展示了川菜“复配碗底”的精妙——油辣子、麻酱、陈醋与芽菜交织出层次分明的味觉交响。',
        en: 'Named one of China\'s Top Ten Famous Noodles, Dandan Noodles inspired Japan\'s beloved tantanmen and countless modern noodle bars worldwide. Its layered bowl-base technique—blending chili oil, sesame paste, black vinegar, and savory pork—showcases Sichuan\'s genius for complex seasoning.',
      },
      flavorNotes: { zh: '红油浓香 · 咸鲜微麻', en: 'Fragrant chili oil · Nutty sesame & crispy pork' },
      homeTips: {
        zh: ['红油先备好，香味更浓', '面条煮七分熟，过水后更爽滑', '肉臊小火炒到干香，加芽菜提鲜'],
        en: ['Prepare the chili oil in advance for deeper aroma', 'Cook noodles al dente for a slippery bite', 'Fry the pork slowly until dry and fragrant; add yacai for umami'],
      },
    },
  },
  {
    id: 'kung_pao_chicken',
    chapterId: 'ch2_sichuan',
    category: 'famous_dish',
    name: { zh: '宫保鸡丁', en: 'Kung Pao Chicken', pinyin: 'Gōngbǎo Jīdīng' },
    cookware: 'wok',
    basePrice: 48,
    illustrationAsset: '/assets/dishes/kung-pao-chicken.svg',
    realPhotoAsset: '/assets/photos/kung-pao-chicken.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'chicken_and_sauce', targetCount: 6, weight: 0.2,
        instruction: { zh: '鸡肉切丁，调好碗芡', en: 'Dice the chicken and whisk the sauce' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'black_vinegar', 'sugar', 'chili_oil', 'sichuan_peppercorn', 'salt'],
        baseRequired: ['soy_sauce', 'black_vinegar', 'sugar'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 15, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 6, maxGrams: 12, stepGrams: 2 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'sichuan_peppercorn', minGrams: 0, maxGrams: 3, stepGrams: 1 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'mild_spicy',
            required: ['soy_sauce', 'black_vinegar', 'sugar'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['soy_sauce', 'black_vinegar', 'sugar', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_numbing',
            required: ['soy_sauce', 'black_vinegar', 'sugar', 'sichuan_peppercorn'],
            gramOverrides: [{ condiment: 'sichuan_peppercorn', minGrams: 3, maxGrams: 6 }],
          },
          {
            modifier: 'sweet_tooth',
            required: ['soy_sauce', 'black_vinegar', 'sugar'],
            minCounts: [{ condiment: 'sugar', count: 2 }],
            gramOverrides: [{ condiment: 'sugar', minGrams: 12, maxGrams: 18 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['soy_sauce', 'black_vinegar', 'sugar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
        ],
        instruction: { zh: '调出糖醋微辣的“荔枝味”', en: 'Balance sweet, sour and mild heat — the "lychee flavor"' },
        weight: 0.25,
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, idealCookSec: [5, 8], weight: 0.4,
        instruction: { zh: '猛火颠勺，攒足金色锅气', en: 'Toss the wok over fierce flame to build golden wok hei' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'roasted_peanuts', weight: 0.15,
        bonusTapLabel: { zh: '多放花生', en: 'Extra peanuts' },
        instruction: { zh: '最后撒上酥脆花生米', en: 'Finish with crunchy roasted peanuts' },
      },
    ],
    postcard: {
      origin: { zh: '四川 · 丁宝桢宫保府', en: 'Sichuan · Governor Ding Baozhen\'s Household' },
      era: { zh: '清咸丰光绪年间', en: 'Late Qing Dynasty (1870s)' },
      story: {
        zh: '清代四川总督丁宝桢被封“太子少保”，人称“丁宫保”，他家厨子用鸡丁、花生与干辣椒炒出此菜，糊辣荔枝味风靡全国。',
        en: 'Qing Governor Ding Baozhen, titled "Gongbao", had a cook stir-fry chicken, peanuts and dried chilies — a lychee-flavored classic that conquered China.',
      },
      history: {
        zh: '清代名臣丁宝桢原籍贵州，先后任山东巡抚与四川总督，因治水有功获封“太子少保”，尊称“丁宫保”。他将贵州的辣子鸡与鲁菜爆炒技法带入巴蜀，由府厨改良加入干辣椒、花椒与脆花生，创出“糊辣小荔枝口”的宫保鸡丁，自官府宴席流传至大江南北。',
        en: 'Guizhou-born Qing official Ding Baozhen—honored as "Gongbao" (Palace Guardian) while serving as Governor of Shandong and Sichuan—blended Guizhou spicy chicken with Shandong flash-frying. In Chengdu, his household chefs added dried chilies, peppercorns, and crunchy peanuts to create the iconic sweet-sour-spicy "lychee flavor" that swept across China.',
      },
      influence: {
        zh: '宫保鸡丁是川菜、鲁菜与黔菜交融的经典杰作，也是全球中餐馆点单率最高的名菜之一，甚至曾入选中国航天员太空食谱。它让世界领略到中式急火快炒的“锅气”与酸甜咸辣的黄金平衡。',
        en: 'A brilliant bridge between Sichuan, Shandong, and Guizhou cuisines, Kung Pao Chicken is among the most ordered Chinese dishes on Earth—and has even flown aboard Chinese space missions. It introduces diners everywhere to high-heat wok hei and the golden balance of sweet, tangy, savory, and spicy.',
      },
      flavorNotes: { zh: '糊辣荔枝 · 嫩丁脆花生', en: 'Toasted-chili lychee tang · Tender chicken & peanuts' },
      homeTips: {
        zh: ['鸡丁先上浆，滑油更嫩', '辣椒花椒小火炸香，别炸糊', '碗芡一次倒入，大火快炒'],
        en: ['Marinate chicken so it stays tender', 'Fry chilies and peppercorns gently — don\'t scorch', 'Pour in the sauce at once and toss quickly'],
      },
    },
  },
  {
    id: 'brown_sugar_ciba',
    chapterId: 'ch2_sichuan',
    category: 'street_snack',
    name: { zh: '古法红糖糍粑', en: 'Brown Sugar Ciba', pinyin: 'Gǔfǎ Hóngtáng Cíbā' },
    cookware: 'griddle',
    basePrice: 34,
    illustrationAsset: '/assets/dishes/brown-sugar-ciba.svg',
    realPhotoAsset: '/assets/photos/brown-sugar-ciba.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'glutinous_rice_cake', targetCount: 5, weight: 0.2,
        instruction: { zh: '把糯米团拍扁切成条', en: 'Pat and slice the glutinous rice cake into strips' },
      },
      {
        type: 'steam', mode: 'pan_sear', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.0, idealCookSec: [6, 9], weight: 0.4,
        instruction: { zh: '慢煎到鼓泡金黄', en: 'Pan-sear slowly until puffed and golden' },
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'brown_sugar_syrup', weight: 0.4,
        bonusTapLabel: { zh: '多淋红糖浆', en: 'Extra syrup' },
        instruction: { zh: '筛黄豆粉，淋上浓稠红糖浆', en: 'Dust with soybean flour and pour thick brown sugar syrup' },
      },
    ],
    postcard: {
      origin: { zh: '成都 · 锦里夜市', en: 'Chengdu · Jinli Night Market' },
      era: { zh: '春秋战国 · 巴蜀民俗', en: 'Warring States · Bashu Folk Tradition' },
      story: {
        zh: '糍粑是巴蜀人解辣的甜蜜后盾，热乎乎的糯米裹着黄豆粉与红糖，一口下去外脆内糯。',
        en: 'Ciba is Sichuan\'s sweet relief after fiery meals: hot sticky rice coated in soybean flour and brown sugar, crisp outside and chewy within.',
      },
      history: {
        zh: '巴蜀地区打糍粑的习俗可追溯至先秦农耕祭祀与冬腊年节，古人将蒸熟的糯米置于石臼中木杵捶打成团，寓意团圆丰收。清代以来成都茶馆与火锅席间兴起将糍粑切条慢煎，撒炒香黄豆粉并淋古法甘蔗红糖浆，成就了热辣席间的甜蜜绝配。',
        en: 'Pounding steamed glutinous rice in stone mortars dates back to ancient Bashu harvest rituals and winter festivals symbolizing family unity. In Chengdu\'s teahouses and hotpot halls since the Qing era, cooks sliced the rice cakes into strips, pan-seared them crisp, and finished them with toasted soybean flour and molten cane-sugar syrup.',
      },
      influence: {
        zh: '红糖糍粑是川渝火锅不可或缺的“灵魂解辣搭档”，随着川式火锅风靡全国与海外，这道古法甜点也成为年轻人打卡夜市的必点美味。它保留了巴蜀非遗“打糍粑”的温暖记忆，让火辣川菜多了一抹柔甜余韵。',
        en: 'Indispensable as the sweet cooldown alongside fiery Sichuan hotpot, Brown Sugar Ciba has rode the global wave of hotpot culture into cities worldwide. It preserves the warmth of traditional rice-cake pounding while adding a comforting, caramelized counterpoint to Sichuan heat.',
      },
      flavorNotes: { zh: '外酥内糯 · 焦香红糖韵', en: 'Crisp-chewy rice cake · Toasted soy & molasses' },
      homeTips: {
        zh: ['糯米粉用热水和面更软糯', '平底锅少油慢煎，两面金黄', '红糖加少许水熬到浓稠'],
        en: ['Use hot water for the glutinous flour for a softer dough', 'Pan-fry with little oil on low heat until both sides are golden', 'Simmer brown sugar with a splash of water until thick'],
      },
    },
  },
];

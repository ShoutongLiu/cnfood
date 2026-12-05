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
    steps: [
      {
        type: 'chop', mode: 'dice_soft', ingredient: 'silken_tofu', targetCount: 6, weight: 0.2,
        instruction: { zh: '轻手把嫩豆腐切成方块，别切碎', en: 'Gently dice the silken tofu — keep the cubes intact' },
      },
      {
        type: 'season',
        availableCondiments: ['pixian_douban', 'sichuan_peppercorn', 'chili_oil', 'garlic_mash', 'salt'],
        baseRequired: ['pixian_douban', 'sichuan_peppercorn'],
        modifierRules: [
          { modifier: 'mild_spicy', required: ['pixian_douban'], forbidden: ['chili_oil'] },
          { modifier: 'extra_spicy', required: ['pixian_douban', 'chili_oil'], minCounts: [{ condiment: 'chili_oil', count: 2 }] },
          { modifier: 'extra_numbing', required: ['pixian_douban', 'sichuan_peppercorn'], minCounts: [{ condiment: 'sichuan_peppercorn', count: 2 }] },
        ],
        instruction: { zh: '郫县豆瓣配花椒面，麻辣按需调节', en: 'Pixian doubanjiang with peppercorn — tune the heat and numbness' },
        weight: 0.3,
      },
      {
        type: 'stir_fry', mode: 'gentle_push', targetProgress: 100, durationSec: 12, weight: 0.35,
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
      story: {
        zh: '清同治年间，成都万福桥边陈氏老板娘以豆腐、牛肉末和豆瓣烧成此菜，因脸有麻点被称作“陈麻婆”，麻、辣、烫、香、酥、嫩、鲜、活是其八字真诀。',
        en: 'In the Qing dynasty, the pockmarked Mrs. Chen of Chengdu simmered tofu, minced beef and doubanjiang into this dish. Its creed: numbing, hot, fresh, tender — eight qualities in one pot.',
      },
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
    steps: [
      {
        type: 'season',
        availableCondiments: ['chili_oil', 'sesame_paste', 'black_vinegar', 'soy_sauce', 'sichuan_peppercorn'],
        baseRequired: ['chili_oil', 'sesame_paste', 'black_vinegar'],
        modifierRules: [
          { modifier: 'no_spicy', required: ['sesame_paste', 'black_vinegar'], forbidden: ['chili_oil'] },
          { modifier: 'extra_spicy', required: ['chili_oil', 'sesame_paste', 'black_vinegar'], minCounts: [{ condiment: 'chili_oil', count: 2 }] },
          { modifier: 'extra_vinegar', required: ['chili_oil', 'sesame_paste', 'black_vinegar'], minCounts: [{ condiment: 'black_vinegar', count: 2 }] },
          { modifier: 'extra_numbing', required: ['chili_oil', 'sesame_paste', 'black_vinegar', 'sichuan_peppercorn'] },
        ],
        instruction: { zh: '先在碗底调好红油、芝麻酱与陈醋', en: 'Build the bowl base: chili oil, sesame paste and black vinegar' },
        weight: 0.35,
      },
      {
        type: 'steam', mode: 'boil_noodles', sweetSpot: [45, 75], perfectSpot: [55, 68], cycleSpeed: 1.1, weight: 0.35,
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
      story: {
        zh: '清末自贡小贩陈包包挑着扁担走街串巷叫卖，“担担”二字由此而来，一碗红油浓香的小面，装着蜀地的江湖气。',
        en: 'A late-Qing Zigong peddler carried the noodles on a shoulder pole — the "dandan". A bowl of red-oil noodles holds Sichuan\'s street-wise spirit.',
      },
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
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'chicken_and_sauce', targetCount: 6, weight: 0.2,
        instruction: { zh: '鸡肉切丁，调好碗芡', en: 'Dice the chicken and whisk the sauce' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'black_vinegar', 'sugar', 'chili_oil', 'sichuan_peppercorn', 'salt'],
        baseRequired: ['soy_sauce', 'black_vinegar', 'sugar'],
        modifierRules: [
          { modifier: 'mild_spicy', required: ['soy_sauce', 'black_vinegar', 'sugar'], forbidden: ['chili_oil'] },
          { modifier: 'extra_spicy', required: ['soy_sauce', 'black_vinegar', 'sugar', 'chili_oil'], minCounts: [{ condiment: 'chili_oil', count: 2 }] },
          { modifier: 'extra_numbing', required: ['soy_sauce', 'black_vinegar', 'sugar', 'sichuan_peppercorn'] },
          { modifier: 'sweet_tooth', required: ['soy_sauce', 'black_vinegar', 'sugar'], minCounts: [{ condiment: 'sugar', count: 2 }] },
          { modifier: 'extra_vinegar', required: ['soy_sauce', 'black_vinegar', 'sugar'], minCounts: [{ condiment: 'black_vinegar', count: 2 }] },
        ],
        instruction: { zh: '调出糖醋微辣的“荔枝味”', en: 'Balance sweet, sour and mild heat — the "lychee flavor"' },
        weight: 0.25,
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, weight: 0.4,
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
      story: {
        zh: '清代四川总督丁宝桢被封“太子少保”，人称“丁宫保”，他家厨子用鸡丁、花生与干辣椒炒出此菜，糊辣荔枝味风靡全国。',
        en: 'Qing Governor Ding Baozhen, titled "Gongbao", had a cook stir-fry chicken, peanuts and dried chilies — a lychee-flavored classic that conquered China.',
      },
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
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'glutinous_rice_cake', targetCount: 5, weight: 0.2,
        instruction: { zh: '把糯米团拍扁切成条', en: 'Pat and slice the glutinous rice cake into strips' },
      },
      {
        type: 'steam', mode: 'pan_sear', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.0, weight: 0.4,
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
      story: {
        zh: '糍粑是巴蜀人解辣的甜蜜后盾，热乎乎的糯米裹着黄豆粉与红糖，一口下去外脆内糯。',
        en: 'Ciba is Sichuan\'s sweet relief after fiery meals: hot sticky rice coated in soybean flour and brown sugar, crisp outside and chewy within.',
      },
      homeTips: {
        zh: ['糯米粉用热水和面更软糯', '平底锅少油慢煎，两面金黄', '红糖加少许水熬到浓稠'],
        en: ['Use hot water for the glutinous flour for a softer dough', 'Pan-fry with little oil on low heat until both sides are golden', 'Simmer brown sugar with a splash of water until thick'],
      },
    },
  },
];

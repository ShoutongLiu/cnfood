// packages/game-core/src/data/recipes.ch1.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH1_RECIPES: RecipeConfig[] = [
  {
    id: 'jianbing',
    chapterId: 'ch1_beijing',
    category: 'street_snack',
    name: { zh: '煎饼果子', en: 'Jianbing Crepe', pinyin: 'Jiānbing Guǒzi' },
    cookware: 'griddle',
    basePrice: 22,
    illustrationAsset: '/assets/dishes/jianbing.svg',
    realPhotoAsset: '/assets/photos/jianbing.jpg',
    steps: [
      {
        type: 'spread', mode: 'crepe_circle', targetLoops: 6, weight: 0.35,
        instruction: { zh: '用竹蜻蜓画圈，把面糊摊得又圆又薄', en: 'Swirl the spreader to make a thin, round crepe' },
      },
      {
        type: 'season',
        availableCondiments: ['sweet_bean_sauce', 'chili_oil', 'scallion_cilantro'],
        baseRequired: ['sweet_bean_sauce', 'scallion_cilantro'],
        idealGrams: [
          { condiment: 'sweet_bean_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'no_spicy',
            required: ['sweet_bean_sauce', 'scallion_cilantro'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'mild_spicy',
            required: ['sweet_bean_sauce', 'chili_oil'],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 5, maxGrams: 10 }],
          },
          {
            modifier: 'extra_spicy',
            required: ['sweet_bean_sauce', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['sweet_bean_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_sauce',
            required: ['sweet_bean_sauce'],
            minCounts: [{ condiment: 'sweet_bean_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'sweet_bean_sauce', minGrams: 20, maxGrams: 30 }],
          },
        ],
        instruction: { zh: '按食客口味刷酱、撒葱香', en: 'Brush on sauce and scallions to the guest\'s taste' },
        weight: 0.35,
      },
      {
        type: 'garnish', mode: 'fold_cracker', ingredient: 'crispy_cracker', weight: 0.3,
        instruction: { zh: '放入薄脆，“咔嚓”对折裹紧', en: 'Add the crisp cracker and fold with a satisfying crunch' },
      },
    ],
    postcard: {
      origin: { zh: '天津卫 · 北京胡同早点', en: 'Tianjin & Beijing Hutong Breakfast' },
      era: { zh: '明清市井', en: 'Ming–Qing Street Era' },
      story: {
        zh: '煎饼果子起源于天津卫的绿豆面煎饼，传入北京后成为胡同里最热闹的早点摊，一勺面糊、一个鸡蛋、一块薄脆，就是一座城市的清晨。',
        en: 'Born from Tianjin\'s mung-bean crepes, jianbing became Beijing\'s liveliest hutong breakfast: batter, egg and a crisp cracker make a whole city\'s morning.',
      },
      history: {
        zh: '相传山东煎饼随漕运与商旅传入天津卫后，当地人改用绿豆面现磨成糊，卷入现炸的“果子”（油条）或薄脆“馃箅儿”，再刷上甜面酱与腐乳。清末民初，手推铁板铛的小摊遍布津京街头，三分钟现摊现吃，成了北方码头的晨间绝配。',
        en: 'Brought to Tianjin from Shandong along Grand Canal trade routes, local cooks swapped in freshly stone-milled mung-bean batter and folded in fried dough sticks ("guozi") or crisp crackers with savory sauces. By the late Qing and early Republican eras, mobile griddle carts lined Tianjin and Beijing streets, turning out piping-hot crepes in minutes.',
      },
      influence: {
        zh: '作为北方最具烟火气的“国民早餐”，煎饼果子定义了无数打工人的清晨节奏，并衍生出杂粮、加肠、薄脆等百变流派。近年来它更走出国门，亮相伦敦、纽约与墨尔本的市集餐车，成为中式街头美食的鲜活名片。',
        en: 'As Northern China\'s quintessential morning ritual, jianbing shaped the daily rhythm of city commuters and sparked countless regional twists. In recent decades it has crossed oceans to food trucks and markets in London, New York, and Melbourne as a proud ambassador of Chinese street food.',
      },
      flavorNotes: { zh: '薄脆酥香 · 甜咸酱韵', en: 'Crispy cracker · Savory-sweet glaze' },
      homeTips: {
        zh: ['面糊稀稠要像酸奶，摊开才薄', '铲刀抹匀后立刻打蛋，趁湿铺开', '薄脆最后放，保持“咔嚓”口感'],
        en: ['Batter should be as thin as yogurt for a thin crepe', 'Crack the egg right after spreading and smear it while wet', 'Add the cracker last to keep the crunch'],
      },
    },
  },
  {
    id: 'tomato_egg',
    chapterId: 'ch1_beijing',
    category: 'famous_dish',
    name: { zh: '番茄炒蛋', en: 'Tomato & Egg Stir-Fry', pinyin: 'Fānqié Chǎodàn' },
    cookware: 'wok',
    basePrice: 26,
    illustrationAsset: '/assets/dishes/tomato-egg.svg',
    realPhotoAsset: '/assets/photos/tomato-egg.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'tomato_and_egg', targetCount: 6, weight: 0.2,
        instruction: { zh: '切好番茄，再把蛋液打到起泡', en: 'Slice the tomatoes, then beat the eggs until frothy' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, idealCookSec: [5, 8], weight: 0.4,
        instruction: { zh: '大火快速颠勺，炒出蛋香和番茄红沙', en: 'Toss the wok over high heat for fluffy egg and jammy tomato' },
      },
      {
        type: 'season',
        availableCondiments: ['salt', 'sugar', 'scallion_cilantro'],
        baseRequired: ['salt'],
        idealGrams: [
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'sugar', minGrams: 0, maxGrams: 6, stepGrams: 2 },
          { condiment: 'scallion_cilantro', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'sweet_tooth',
            required: ['salt', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 6, maxGrams: 12 }],
          },
          {
            modifier: 'savory_lover',
            required: ['salt'],
            forbidden: ['sugar'],
          },
          {
            modifier: 'extra_scallion',
            required: ['salt', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 10, maxGrams: 20 }],
          },
        ],
        instruction: { zh: '甜口加糖，咸口只放盐', en: 'Sugar for sweet-lovers, salt only for savory-lovers' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'scallion', weight: 0.15,
        bonusTapLabel: { zh: '多撒葱花', en: 'Extra scallions' },
        instruction: { zh: '撒上葱花，出锅装盘', en: 'Sprinkle scallions and plate up' },
      },
    ],
    postcard: {
      origin: { zh: '中国家常 · 国民第一菜', en: 'Chinese Home Cooking · The Nation\'s No.1 Dish' },
      era: { zh: '民国新派', en: 'Early 20th-Century Republican Era' },
      story: {
        zh: '番茄炒蛋是几乎每个中国人学会的第一道菜，南方人爱加糖提鲜，北方人偏爱咸香，“甜咸之争”至今没有定论。',
        en: 'Tomato and egg is the first dish nearly every Chinese cook learns. Southerners add sugar, northerners prefer it savory — the debate never ends.',
      },
      history: {
        zh: '明代传入中国的番茄最初被称为“狼桃”，多作观赏。直到清末民国时期，上海与广东的海派西餐馆率先将酸甜多汁的番茄与中式滑蛋合炒，在1920至1930年代风靡弄堂餐馆，随后飞入寻常百姓家，成为中西食材融合的典范。',
        en: 'Introduced to China in the Ming dynasty as an ornamental plant, tomatoes only entered everyday cooking in the late Qing and Republican eras. In the 1920s–1930s, Shanghai and Cantonese fusion eateries paired tangy tomatoes with wok-fluffed eggs, creating an instant hit that soon entered households nationwide.',
      },
      influence: {
        zh: '番茄炒蛋被公认为“中国家庭厨艺启蒙第一课”，红黄相间的配色喜庆暖胃，更因南北“加不加糖”的友好争论成为文化暗号。对海外游子而言，一盘热气腾腾的番茄炒蛋，就是最容易复刻的故乡味道。',
        en: 'Revered as the first dish almost every Chinese cook masters, its vibrant red-and-gold colors and playful sweet-versus-savory debate have become a shared cultural touchstone. For Chinese students and diaspora abroad, a steaming plate of tomato and egg remains the ultimate taste of home.',
      },
      flavorNotes: { zh: '酸甜开胃 · 嫩滑出沙', en: 'Tangy-sweet · Silky egg & jammy tomato' },
      homeTips: {
        zh: ['鸡蛋加少许水，炒出来更嫩滑', '先炒蛋盛出，再炒番茄出汁', '最后合炒不超过十秒，锁住汤汁'],
        en: ['Add a splash of water to eggs for tenderness', 'Cook the eggs first, set aside, then cook tomatoes until juicy', 'Combine for under ten seconds to lock in the juices'],
      },
    },
  },
  {
    id: 'tanghulu',
    chapterId: 'ch1_beijing',
    category: 'street_snack',
    name: { zh: '老北京冰糖葫芦', en: 'Candied Hawthorn Skewers', pinyin: 'Lǎo Běijīng Bīngtáng Húlu' },
    cookware: 'pot_steamer',
    basePrice: 25,
    illustrationAsset: '/assets/dishes/tanghulu.svg',
    realPhotoAsset: '/assets/photos/tanghulu.jpg',
    steps: [
      {
        type: 'chop', mode: 'skewer', ingredient: 'hawthorn', targetCount: 5, weight: 0.25,
        instruction: { zh: '把山楂一颗颗串上竹签', en: 'Thread the hawthorn berries onto bamboo sticks' },
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [55, 80], perfectSpot: [64, 72], cycleSpeed: 1.2, idealCookSec: [6, 9], weight: 0.45,
        instruction: { zh: '熬糖到琥珀色，把握好火候别熬焦', en: 'Simmer the sugar to amber — don\'t let it burn' },
      },
      {
        type: 'garnish', mode: 'coat_glaze', ingredient: 'hawthorn_skewer', weight: 0.3,
        instruction: { zh: '旋转裹糖，凝出玻璃般的脆壳', en: 'Twirl through the syrup for a glassy crisp shell' },
      },
    ],
    postcard: {
      origin: { zh: '北京 · 冬日街头', en: 'Beijing · Winter Streets' },
      era: { zh: '南宋宫廷 · 明清市集', en: 'Southern Song Palace · Ming–Qing Markets' },
      story: {
        zh: '相传南宋宫中用冰糖裹山楂为贵妃治病，后来流入民间，成了老北京冬天最亮眼的红色风景。',
        en: 'Legend says candied hawthorn was a palace remedy in the Song dynasty; it spilled into the streets and became Beijing\'s brightest winter treat.',
      },
      history: {
        zh: '据《燕京岁时记》与民间掌故，南宋绍熙年间光宗皇帝的黄贵妃厌食消瘦，江湖郎中以冰糖煎熬红果（山楂）治好了她的病。此法传入民间后，明清京津小贩将山楂串成竹签、蘸裹琥珀糖稀，在冬日庙会上扛着草靶沿街叫卖，因形似葫芦而得名“冰糖葫芦”。',
        en: 'According to Song-era lore, a physician cured Emperor Guangzong\'s concubine of appetite loss with rock-sugar-simmered hawthorns. By the Ming and Qing dynasties, Beijing and Tianjin peddlers threaded the crimson berries onto bamboo skewers dipped in molten amber sugar, carrying straw poles through winter temple fairs and calling them "tanghulu" for their gourd-like silhouette.',
      },
      influence: {
        zh: '冰糖葫芦是北方冬日与春节庙会最具辨识度的味觉图腾，象征红火与团圆，也衍生出草莓、山药豆、糯米夹心等新派口味。如今那一声清脆的咬壳声风靡全球社交媒体与海外夜市，成为中华传统糖艺的流行符号。',
        en: 'An unmistakable emblem of northern winters and Lunar New Year temple fairs, tanghulu symbolizes good fortune and reunion while inspiring modern twists with strawberries, yams, and sticky rice. Today its glassy crackle has captivated night markets and social media audiences worldwide.',
      },
      flavorNotes: { zh: '脆壳酸甜 · 冰爽生津', en: 'Glassy crunch · Tart-sweet hawthorn' },
      homeTips: {
        zh: ['山楂擦干水分，糖壳才不会化', '糖和水 2:1，小火熬到拉丝', '裹糖后立刻放在涂油的盘子上定型'],
        en: ['Dry the hawthorn well so the shell sets', 'Use 2:1 sugar to water and cook until threads form', 'Set the coated skewers on an oiled plate right away'],
      },
    },
  },
  {
    id: 'peking_duck',
    chapterId: 'ch1_beijing',
    category: 'famous_dish',
    name: { zh: '北京片皮烤鸭', en: 'Peking Roast Duck', pinyin: 'Běijīng Piànpí Kǎoyā' },
    cookware: 'pot_steamer',
    basePrice: 38,
    illustrationAsset: '/assets/dishes/peking-duck.svg',
    realPhotoAsset: '/assets/photos/peking-duck.jpg',
    steps: [
      {
        type: 'steam', mode: 'roast_glaze', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.0, idealCookSec: [7, 10], weight: 0.3,
        instruction: { zh: '果木挂炉烤到枣红油亮，及时出炉', en: 'Roast in the fruitwood oven until jujube-red and glossy' },
      },
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'duck', targetCount: 8, weight: 0.3,
        instruction: { zh: '斜刀片出柳叶般的皮肉', en: 'Slice at an angle into willow-leaf pieces' },
      },
      {
        type: 'season',
        availableCondiments: ['sweet_bean_sauce', 'cucumber_julienne', 'scallion_cilantro'],
        baseRequired: ['sweet_bean_sauce', 'cucumber_julienne'],
        idealGrams: [
          { condiment: 'sweet_bean_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'cucumber_julienne', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['sweet_bean_sauce', 'cucumber_julienne'],
            minCounts: [{ condiment: 'sweet_bean_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'sweet_bean_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['sweet_bean_sauce', 'cucumber_julienne', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '备好甜面酱与黄瓜葱丝', en: 'Prepare sweet bean sauce and cucumber-scallion strips' },
        weight: 0.2,
      },
      {
        type: 'garnish', mode: 'roll_wrap', ingredient: 'lotus_pancake', weight: 0.2,
        instruction: { zh: '荷叶饼抹酱，裹上鸭肉和葱丝卷起', en: 'Spread sauce on the pancake, add duck and scallion, roll it up' },
      },
    ],
    postcard: {
      origin: { zh: '北京 · 宫廷名菜', en: 'Beijing · Imperial Cuisine' },
      era: { zh: '明清御膳', en: 'Ming–Qing Imperial Court' },
      story: {
        zh: '烤鸭源于明清宫廷，便宜坊焖炉、全聚德挂炉各擅胜场，片鸭讲究一只一百零八片，皮脆肉嫩是北京的味觉名片。',
        en: 'Peking duck rose from Ming–Qing imperial kitchens. A master carves about 108 slices per bird: crisp skin, tender meat, Beijing\'s culinary calling card.',
      },
      history: {
        zh: '烤鸭前身可溯至南北朝炙鸭与南京“金陵烤鸭”，明永乐年间迁都北京后，宫廷御厨精选北京填鸭并改良炉法。清代以后分化出“便宜坊焖炉”与“全聚德果木挂炉”两大名派，吹皮、挂糖、晾坯与堂前片鸭共同成就了京城食林的巅峰技艺。',
        en: 'Tracing its lineage to Nanjing\'s roasted duck, the dish traveled north when the Yongle Emperor moved the Ming capital to Beijing in the 15th century. Imperial chefs refined it into two legendary schools—Bianyifang\'s closed oven and Quanjude\'s fruitwood hanging oven—perfecting air-dried lacquered skin and ceremonial tableside carving.',
      },
      influence: {
        zh: '从明清御膳到近现代国宴外交，北京烤鸭是享誉全球的“天下第一美味”之一，向世界展现了中餐的仪式感与火候哲学。薄饼卷鸭皮、甜面酱与京葱的吃法，也深深影响了海外高级中餐的宴席呈现。',
        en: 'Rising from imperial banquets to 20th-century state diplomacy, Peking Duck stands as China\'s most celebrated culinary ambassador. Its ritual of rolling crisp skin, sweet bean sauce, and scallions into paper-thin pancakes has shaped global appreciation for Chinese fine dining.',
      },
      flavorNotes: { zh: '枣红酥皮 · 果木脂香', en: 'Jujube-red crisp skin · Fruitwood aroma' },
      homeTips: {
        zh: ['鸭皮先吹干再烤，才能酥脆', '刷麦芽糖水上色，枣红油亮', '趁热片，荷叶饼蒸软后包裹'],
        en: ['Air-dry the skin before roasting for crispness', 'Brush with maltose syrup for a deep red gloss', 'Carve while hot and wrap in steamed pancakes'],
      },
    },
  },
];

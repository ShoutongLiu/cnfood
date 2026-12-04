// packages/game-core/src/data/recipes.ch3.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH3_RECIPES: RecipeConfig[] = [
  {
    id: 'chili_pork_stir_fry',
    chapterId: 'ch3_hunan',
    category: 'famous_dish',
    name: { zh: '农家辣椒炒肉', en: 'Farmhouse Chili Pork', pinyin: 'Nóngjiā Làjiāo Chǎoròu' },
    cookware: 'wok',
    basePrice: 52,
    illustrationAsset: '/assets/dishes/chili-pork-stir-fry.png',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'pork_belly_and_chili', targetCount: 6, weight: 0.2,
        instruction: { zh: '五花肉切薄片，螺丝椒斜切', en: 'Slice pork belly thin and cut the chilies on the bias' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, weight: 0.45,
        instruction: { zh: '猛火煸出虎皮纹，攒足镬气', en: 'Sear on high heat until tiger-skin blistered, build wok hei' },
      },
      {
        type: 'season',
        availableCondiments: ['fermented_black_bean', 'soy_sauce', 'chili_oil', 'garlic_mash', 'red_chopped_chili', 'salt'],
        baseRequired: ['fermented_black_bean', 'soy_sauce'],
        modifierRules: [
          { modifier: 'mild_spicy', required: ['fermented_black_bean', 'soy_sauce'], forbidden: ['chili_oil', 'red_chopped_chili'] },
          { modifier: 'extra_spicy', required: ['fermented_black_bean', 'soy_sauce', 'red_chopped_chili'], minCounts: [{ condiment: 'red_chopped_chili', count: 2 }] },
          { modifier: 'extra_sauce', required: ['fermented_black_bean', 'soy_sauce'], minCounts: [{ condiment: 'soy_sauce', count: 2 }] },
        ],
        instruction: { zh: '浏阳豆豉配酱油，辣度随客', en: 'Liuyang black beans and soy sauce; heat to the guest\'s taste' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'hot_tea_oil', weight: 0.1,
        bonusTapLabel: { zh: '再淋一勺热油', en: 'Extra hot oil' },
        instruction: { zh: '淋一勺滚烫茶油，香气炸开', en: 'Drizzle sizzling tea oil to burst the aroma' },
      },
    ],
    postcard: {
      origin: { zh: '湖南 · 农家小炒', en: 'Hunan · Farmhouse Stir-Fry' },
      story: {
        zh: '辣椒炒肉是湘菜的下饭王者，土猪五花煸出油脂，配上现摘的螺丝椒，一锅香得邻居都来敲门。',
        en: 'Chili pork is Hunan\'s ultimate rice-killer: farm pork belly rendered crisp with fresh chilies — the aroma brings the neighbors knocking.',
      },
      homeTips: {
        zh: ['五花肉先煸出油，再下辣椒', '辣椒要煸出虎皮纹才香', '豆豉与蒜末最后下，提味不焦'],
        en: ['Render pork belly first, then add the chilies', 'Blister chilies until tiger-striped for aroma', 'Add black beans and garlic last to avoid scorching'],
      },
    },
  },
  {
    id: 'stinky_tofu',
    chapterId: 'ch3_hunan',
    category: 'street_snack',
    name: { zh: '长沙火宫殿臭豆腐', en: 'Changsha Stinky Tofu', pinyin: 'Chángshā Huǒgōngdiàn Chòudòufu' },
    cookware: 'pot_steamer',
    basePrice: 40,
    illustrationAsset: '/assets/dishes/stinky-tofu.png',
    steps: [
      {
        type: 'steam', mode: 'deep_fry', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.3, weight: 0.35,
        instruction: { zh: '下油锅炸到酥脆鼓泡', en: 'Deep-fry until crisp and bubbly' },
      },
      {
        type: 'chop', mode: 'poke_holes', ingredient: 'fried_tofu', targetCount: 6, weight: 0.3,
        instruction: { zh: '用筷子逐块戳个小孔', en: 'Poke a hole in each piece with a chopstick' },
      },
      {
        type: 'season',
        availableCondiments: ['garlic_mash', 'soy_sauce', 'red_chopped_chili', 'black_vinegar', 'chili_oil'],
        baseRequired: ['garlic_mash', 'soy_sauce'],
        modifierRules: [
          { modifier: 'no_spicy', required: ['garlic_mash', 'soy_sauce'], forbidden: ['red_chopped_chili', 'chili_oil'] },
          { modifier: 'extra_spicy', required: ['garlic_mash', 'soy_sauce', 'red_chopped_chili'], minCounts: [{ condiment: 'red_chopped_chili', count: 2 }] },
          { modifier: 'extra_vinegar', required: ['garlic_mash', 'soy_sauce', 'black_vinegar'], minCounts: [{ condiment: 'black_vinegar', count: 2 }] },
        ],
        instruction: { zh: '调蒜蓉剁椒鲜汤', en: 'Mix the garlic-chili broth' },
        weight: 0.2,
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'garlic_chili_broth', weight: 0.15,
        bonusTapLabel: { zh: '多灌一勺汤汁', en: 'Extra broth' },
        instruction: { zh: '把滚烫汤汁灌进每个小孔', en: 'Pour the hot broth into every little hole' },
      },
    ],
    postcard: {
      origin: { zh: '长沙 · 火宫殿', en: 'Changsha · Huogongdian Temple' },
      story: {
        zh: '火宫殿的臭豆腐墨黑酥脆，闻着臭吃着香，毛主席也曾慕名而来，是长沙夜宵最响的招牌。',
        en: 'Huogongdian\'s stinky tofu is black, crisp and smells wild but tastes divine — even Chairman Mao visited. It is Changsha\'s loudest midnight signature.',
      },
      homeTips: {
        zh: ['卤水发酵越久越香', '油温七成热，复炸更酥', '戳孔灌汁让每一口都入味'],
        en: ['The longer the brine ferments, the richer the flavor', 'Fry at high-medium heat, then re-fry for extra crispness', 'Poke and pour so every bite is saturated'],
      },
    },
  },
  {
    id: 'tangyou_baba',
    chapterId: 'ch3_hunan',
    category: 'street_snack',
    name: { zh: '桂花糖油粑粑', en: 'Osmanthus Tangyou Baba', pinyin: 'Guìhuā Tángyóu Bābā' },
    cookware: 'wok',
    basePrice: 38,
    illustrationAsset: '/assets/dishes/tangyou-baba.png',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 5, weight: 0.25,
        instruction: { zh: '揉圆糯米团', en: 'Roll the glutinous dough into balls' },
      },
      {
        type: 'stir_fry', mode: 'gentle_push', targetProgress: 100, durationSec: 12, weight: 0.45,
        instruction: { zh: '茶油糖浆里慢推翻滚，挂满红亮包浆', en: 'Gently roll in tea-oil syrup until glossy red' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'osmanthus', weight: 0.3,
        bonusTapLabel: { zh: '多撒桂花', en: 'Extra osmanthus' },
        instruction: { zh: '撒上金桂增香', en: 'Scatter golden osmanthus for fragrance' },
      },
    ],
    postcard: {
      origin: { zh: '长沙 · 老街夜市', en: 'Changsha · Old Street Night Market' },
      story: {
        zh: '糖油粑粑外酥里糯，一口甜到心里，是长沙人从小吃到大的夜宵甜点。',
        en: 'Tangyou baba is crisp outside, chewy inside and sweet to the soul — Changsha\'s lifelong late-night dessert.',
      },
      homeTips: {
        zh: ['糯米粉加温水揉到不粘手', '红糖茶油小火熬化，不要焦', '趁热撒桂花，香气最足'],
        en: ['Knead glutinous flour with warm water until not sticky', 'Melt brown sugar with tea oil on low heat', 'Sprinkle osmanthus while hot for the strongest aroma'],
      },
    },
  },
  {
    id: 'chopped_chili_fish_head',
    chapterId: 'ch3_hunan',
    category: 'famous_dish',
    name: { zh: '双色剁椒鱼头', en: 'Two-Chili Fish Head', pinyin: 'Shuāngsè Duòjiāo Yútóu' },
    cookware: 'pot_steamer',
    basePrice: 65,
    illustrationAsset: '/assets/dishes/chopped-chili-fish-head.png',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'fish_head', targetCount: 6, weight: 0.2,
        instruction: { zh: '精准剖开鱼头，摊平入盘', en: 'Split the fish head precisely and lay it flat' },
      },
      {
        type: 'season',
        availableCondiments: ['red_chopped_chili', 'yellow_chili', 'garlic_mash', 'soy_sauce', 'salt', 'chili_oil'],
        baseRequired: ['red_chopped_chili', 'yellow_chili'],
        modifierRules: [
          { modifier: 'mild_spicy', required: ['yellow_chili'], forbidden: ['red_chopped_chili', 'chili_oil'] },
          { modifier: 'extra_spicy', required: ['red_chopped_chili', 'yellow_chili'], minCounts: [{ condiment: 'red_chopped_chili', count: 2 }] },
        ],
        instruction: { zh: '铺满红剁椒与黄贡椒，鸳鸯双色', en: 'Cover with red and yellow chilies in a yin-yang pattern' },
        weight: 0.3,
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.2, weight: 0.3,
        instruction: { zh: '猛火蒸透，及时揭盖', en: 'Steam on fierce flame and lift the lid on time' },
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'hot_tea_oil', weight: 0.2,
        bonusTapLabel: { zh: '再浇一勺热油', en: 'Extra hot oil' },
        instruction: { zh: '泼上滚烫茶油，“滋啦”激香', en: 'Splash sizzling tea oil — sssizzle!' },
      },
    ],
    postcard: {
      origin: { zh: '湖南 · 湘菜压轴名菜', en: 'Hunan · The Grand Finale' },
      story: {
        zh: '相传清代文人黄宗宪流放湖南，农家以鱼头蒸剁椒招待，鲜辣入味，从此成为湘菜代表。',
        en: 'Legend says a Qing scholar exiled to Hunan was served steamed fish head with chopped chilies; its fresh heat made it Hunan\'s emblem.',
      },
      homeTips: {
        zh: ['鱼头用盐和料酒腌十分钟去腥', '剁椒要铺满，红黄分明', '蒸八分钟后泼热油，鲜味翻倍'],
        en: ['Marinate the fish head with salt and wine for ten minutes', 'Cover fully with red and yellow chilies', 'Steam eight minutes then pour hot oil for double the flavor'],
      },
    },
  },
];

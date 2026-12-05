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
    steps: [
      {
        type: 'spread', mode: 'crepe_circle', targetLoops: 6, weight: 0.35,
        instruction: { zh: '用竹蜻蜓画圈，把面糊摊得又圆又薄', en: 'Swirl the spreader to make a thin, round crepe' },
      },
      {
        type: 'season',
        availableCondiments: ['sweet_bean_sauce', 'chili_oil', 'scallion_cilantro'],
        baseRequired: ['sweet_bean_sauce', 'scallion_cilantro'],
        modifierRules: [
          { modifier: 'no_spicy', required: ['sweet_bean_sauce', 'scallion_cilantro'], forbidden: ['chili_oil'] },
          { modifier: 'mild_spicy', required: ['sweet_bean_sauce', 'chili_oil'] },
          { modifier: 'extra_spicy', required: ['sweet_bean_sauce', 'chili_oil'], minCounts: [{ condiment: 'chili_oil', count: 2 }] },
          { modifier: 'extra_scallion', required: ['sweet_bean_sauce', 'scallion_cilantro'], minCounts: [{ condiment: 'scallion_cilantro', count: 2 }] },
          { modifier: 'extra_sauce', required: ['sweet_bean_sauce'], minCounts: [{ condiment: 'sweet_bean_sauce', count: 2 }] },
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
      story: {
        zh: '煎饼果子起源于天津卫的绿豆面煎饼，传入北京后成为胡同里最热闹的早点摊，一勺面糊、一个鸡蛋、一块薄脆，就是一座城市的清晨。',
        en: 'Born from Tianjin\'s mung-bean crepes, jianbing became Beijing\'s liveliest hutong breakfast: batter, egg and a crisp cracker make a whole city\'s morning.',
      },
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
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'tomato_and_egg', targetCount: 6, weight: 0.2,
        instruction: { zh: '切好番茄，再把蛋液打到起泡', en: 'Slice the tomatoes, then beat the eggs until frothy' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, weight: 0.4,
        instruction: { zh: '大火快速颠勺，炒出蛋香和番茄红沙', en: 'Toss the wok over high heat for fluffy egg and jammy tomato' },
      },
      {
        type: 'season',
        availableCondiments: ['salt', 'sugar', 'scallion_cilantro'],
        baseRequired: ['salt'],
        modifierRules: [
          { modifier: 'sweet_tooth', required: ['salt', 'sugar'] },
          { modifier: 'savory_lover', required: ['salt'], forbidden: ['sugar'] },
          { modifier: 'extra_scallion', required: ['salt', 'scallion_cilantro'], minCounts: [{ condiment: 'scallion_cilantro', count: 2 }] },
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
      story: {
        zh: '番茄炒蛋是几乎每个中国人学会的第一道菜，南方人爱加糖提鲜，北方人偏爱咸香，“甜咸之争”至今没有定论。',
        en: 'Tomato and egg is the first dish nearly every Chinese cook learns. Southerners add sugar, northerners prefer it savory — the debate never ends.',
      },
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
    steps: [
      {
        type: 'chop', mode: 'skewer', ingredient: 'hawthorn', targetCount: 5, weight: 0.25,
        instruction: { zh: '把山楂一颗颗串上竹签', en: 'Thread the hawthorn berries onto bamboo sticks' },
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [55, 80], perfectSpot: [64, 72], cycleSpeed: 1.2, weight: 0.45,
        instruction: { zh: '熬糖到琥珀色，把握好火候别熬焦', en: 'Simmer the sugar to amber — don\'t let it burn' },
      },
      {
        type: 'garnish', mode: 'coat_glaze', ingredient: 'hawthorn_skewer', weight: 0.3,
        instruction: { zh: '旋转裹糖，凝出玻璃般的脆壳', en: 'Twirl through the syrup for a glassy crisp shell' },
      },
    ],
    postcard: {
      origin: { zh: '北京 · 冬日街头', en: 'Beijing · Winter Streets' },
      story: {
        zh: '相传南宋宫中用冰糖裹山楂为贵妃治病，后来流入民间，成了老北京冬天最亮眼的红色风景。',
        en: 'Legend says candied hawthorn was a palace remedy in the Song dynasty; it spilled into the streets and became Beijing\'s brightest winter treat.',
      },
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
    steps: [
      {
        type: 'steam', mode: 'roast_glaze', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.0, weight: 0.3,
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
        modifierRules: [
          { modifier: 'extra_sauce', required: ['sweet_bean_sauce', 'cucumber_julienne'], minCounts: [{ condiment: 'sweet_bean_sauce', count: 2 }] },
          { modifier: 'extra_scallion', required: ['sweet_bean_sauce', 'cucumber_julienne', 'scallion_cilantro'], minCounts: [{ condiment: 'scallion_cilantro', count: 2 }] },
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
      story: {
        zh: '烤鸭源于明清宫廷，便宜坊焖炉、全聚德挂炉各擅胜场，片鸭讲究一只一百零八片，皮脆肉嫩是北京的味觉名片。',
        en: 'Peking duck rose from Ming–Qing imperial kitchens. A master carves about 108 slices per bird: crisp skin, tender meat, Beijing\'s culinary calling card.',
      },
      homeTips: {
        zh: ['鸭皮先吹干再烤，才能酥脆', '刷麦芽糖水上色，枣红油亮', '趁热片，荷叶饼蒸软后包裹'],
        en: ['Air-dry the skin before roasting for crispness', 'Brush with maltose syrup for a deep red gloss', 'Carve while hot and wrap in steamed pancakes'],
      },
    },
  },
];

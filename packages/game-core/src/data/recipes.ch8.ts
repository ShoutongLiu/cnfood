// packages/game-core/src/data/recipes.ch8.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH8_RECIPES: RecipeConfig[] = [
  {
    id: 'grilled_cold_noodles',
    chapterId: 'ch8_northeast',
    category: 'street_snack',
    name: { zh: '街边铁板烤冷面', en: 'Teppan Grilled Cold Noodles', pinyin: 'Jiēbiān Tiěbǎn Kǎolěngmiàn' },
    cookware: 'griddle',
    basePrice: 62,
    illustrationAsset: '/assets/dishes/grilled-cold-noodles.svg',
    realPhotoAsset: '/assets/photos/grilled-cold-noodles.jpg',
    steps: [
      {
        type: 'spread', mode: 'crepe_circle', targetLoops: 5, weight: 0.25,
        instruction: { zh: '在滚烫铁板上铺平冷面片，打蛋划散贴合', en: 'Lay the cold noodle sheet flat on the sizzling griddle and swirl an egg across it' },
      },
      {
        type: 'steam', mode: 'pan_sear', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.25, idealCookSec: [5, 8], weight: 0.25,
        instruction: { zh: '喷少许清水翻面煎至柔韧焦香，火腿肠滋滋作响', en: 'Splash water and flip until chewy with crisp golden edges' },
      },
      {
        type: 'season',
        availableCondiments: ['sweet_bean_sauce', 'chili_oil', 'black_vinegar', 'sugar', 'scallion_cilantro'],
        baseRequired: ['sweet_bean_sauce', 'black_vinegar', 'sugar'],
        idealGrams: [
          { condiment: 'sweet_bean_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 4, maxGrams: 10, stepGrams: 2 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['sweet_bean_sauce', 'black_vinegar'],
            minCounts: [{ condiment: 'sweet_bean_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'sweet_bean_sauce', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['sweet_bean_sauce', 'black_vinegar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_spicy',
            required: ['sweet_bean_sauce', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'no_spicy',
            required: ['sweet_bean_sauce', 'black_vinegar'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_scallion',
            required: ['sweet_bean_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '刷蒜蓉甜酱，撒白糖陈醋、洋葱香菜与辣油', en: 'Brush tangy sweet sauce, add vinegar, sugar, scallions, and chili oil' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'fold_cracker', ingredient: 'sausage_and_noodle_roll', weight: 0.25,
        instruction: { zh: '卷入烤肠与洋葱碎，铁铲“咔咔”切段装盒', en: 'Roll up the grilled sausage and chop cleanly into bite-sized ribbons' },
      },
    ],
    postcard: {
      origin: { zh: '黑龙江密山 · 东北夜市霸主', en: 'Mishan, Heilongjiang · Northeast Night Market King' },
      era: { zh: '1990年代 · 铁板夜市', en: '1990s · Griddle Night Market' },
      story: {
        zh: '零下二十度的东北街头，铁板铲子敲得叮当响，一张冷面打蛋卷烤肠，酸甜微辣热乎乎，是无数人青春放学路的快乐密码。',
        en: 'In sub-zero Northeast evenings, metal spatulas clang over sizzling griddles—folding egg, sausage, and sweet-tangy sauce into chewy noodle sheets.',
      },
      history: {
        zh: '烤冷面诞生于1990年代末黑龙江鸡西密山一所中学门口，摊主灵机一动将原本煮食的朝鲜族冷面改为成片铁板煎烤，再配鸡蛋、烤肠与酸甜蒜蓉酱，迅速席卷东三省并火遍全国夜市。',
        en: 'Invented in the late 1990s outside a high school in Mishan, Heilongjiang, a vendor pressed Korean-style cold noodles into flat sheets on a hot griddle with egg, sausage, and tangy-sweet sauce—sparking a nationwide street-food phenomenon.',
      },
      influence: {
        zh: '从沈阳西塔、哈尔滨师大夜市到全国各大高校小吃街，烤冷面以极致的烟火气与酸甜咸辣平衡，成为当代中国夜市人气最旺的街头小吃之一。',
        en: 'From Harbin and Shenyang night markets to university alleys nationwide, grilled cold noodles reign as one of modern China\'s most addictive street-food staples.',
      },
      flavorNotes: { zh: '酸甜焦香 · 筋道爆汁', en: 'Tangy-sweet glaze · Chewy griddled noodles' },
      homeTips: {
        zh: ['冷面片放铁板后喷一勺温水，软化更筋道', '蒜蓉酱配白糖和陈醋，是正宗东北酸甜魂', '卷好后用铲子斜切成段，每一口都裹满酱汁'],
        en: ['Mist the sheet with warm water on the griddle so it turns pliable', 'Balance sweet bean sauce with sugar and black vinegar for authentic flavor', 'Slice diagonally after rolling so sauce coats every bite'],
      },
    },
  },
  {
    id: 'guobaorou',
    chapterId: 'ch8_northeast',
    category: 'famous_dish',
    name: { zh: '老式锅包肉', en: 'Old-School Guobaorou', pinyin: 'Lǎoshì Guōbāoròu' },
    cookware: 'wok',
    basePrice: 94,
    illustrationAsset: '/assets/dishes/guobaorou.svg',
    realPhotoAsset: '/assets/photos/guobaorou.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'pork_loin_slices', targetCount: 7, weight: 0.2,
        instruction: { zh: '猪里脊切片厚薄均匀，抓裹土豆淀粉浆', en: 'Slice pork tenderloin evenly and coat in glossy potato-starch batter' },
      },
      {
        type: 'steam', mode: 'deep_fry', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.25, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '初炸定型、高油温复炸至金黄酥脆如蝉翼', en: 'Double-fry until puffed, golden-amber, and shatteringly crisp' },
      },
      {
        type: 'season',
        availableCondiments: ['black_vinegar', 'sugar', 'salt', 'soy_sauce', 'scallion_cilantro'],
        baseRequired: ['black_vinegar', 'sugar'],
        idealGrams: [
          { condiment: 'black_vinegar', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 14, maxGrams: 22, stepGrams: 2 },
          { condiment: 'salt', minGrams: 1, maxGrams: 3, stepGrams: 1 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 10, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_vinegar',
            required: ['black_vinegar', 'sugar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'sweet_tooth',
            required: ['black_vinegar', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 20, maxGrams: 28 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['black_vinegar', 'sugar', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '白糖米醋调清亮酸甜汁，烹锅激出微呛醋香', en: 'Whisk bright vinegar-sugar glaze for that signature nose-tingling tang' },
        weight: 0.2,
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 8, idealCookSec: [4, 7], weight: 0.3,
        instruction: { zh: '大火烹汁快翻三下立刻出锅，挂汁不回软', en: 'Toss fiercely in sizzling glaze for seconds so the crust stays crisp' },
      },
    ],
    postcard: {
      origin: { zh: '哈尔滨 · 道台府百年名菜', en: 'Harbin · Daotai Mansion Classic' },
      era: { zh: '清光绪年间 · 滨江膳房', en: 'Late Qing Dynasty (1907)' },
      story: {
        zh: '清末哈尔滨道台府厨神郑兴文为迎合外宾酸甜口味，改良京菜焦溜肉片创出“锅爆肉”。外皮酥到掉渣，酸甜呛香扑鼻。',
        en: 'Created in 1907 at Harbin\'s Daotai Mansion by chef Zheng Xingwen to delight international guests: double-fried pork glazed in a bright, tangy-sweet flash reduction.',
      },
      history: {
        zh: '光绪末年，哈尔滨道台府官厨郑兴文将传统咸鲜焦溜肉片改为糖醋酸甜口，取名“锅爆肉”，后因俄语宾客发音讹传为“锅包肉”。它以土豆淀粉复炸成金黄脆壳，烹入糖醋汁配姜丝葱丝香菜，成为东北菜头牌名肴。',
        en: 'In late-Qing Harbin, mansion chef Zheng Xingwen adapted crispy pork slices into a sweet-and-sour showpiece called "Guobaorou". Coated in potato starch, double-fried golden, and flash-tossed with vinegar, sugar, and ginger-scallion julienne, it became Northeast China\'s proudest culinary icon.',
      },
      influence: {
        zh: '老式哈尔滨糖醋派与辽宁番茄派的友好争论传遍全国，而那一口“咬下去咔嚓作响、微呛酸甜”的惊艳口感，让锅包肉成为海内外食客最爱的东北名菜。',
        en: 'Sparking affectionate regional rivalries between Harbin\'s golden vinegar glaze and Liaoning\'s tomato twist, Guobaorou\'s audible crunch and lively tang win over diners everywhere.',
      },
      flavorNotes: { zh: '琥珀酥壳 · 酸甜呛香', en: 'Amber-crisp crust · Bright tangy-sweet glaze' },
      homeTips: {
        zh: ['必须用东北土豆淀粉泡水沉淀挂糊，外壳才蓬松酥脆', '初炸定型，复炸二十秒逼油才能金黄咔嚓响', '烹汁下锅大火快颠五秒出锅，久炒壳会软'],
        en: ['Use settled potato starch batter for a light, shattering crust', 'Double-fry briefly at high heat to lock in crispness', 'Toss with the glaze for just 5 seconds so the coating never softens'],
      },
    },
  },
  {
    id: 'candied_sweet_potato',
    chapterId: 'ch8_northeast',
    category: 'street_snack',
    name: { zh: '拔丝地瓜', en: 'Candied Sweet Potato', pinyin: 'Básī Dìguā' },
    cookware: 'wok',
    basePrice: 66,
    illustrationAsset: '/assets/dishes/candied-sweet-potato.svg',
    realPhotoAsset: '/assets/photos/candied-sweet-potato.jpg',
    steps: [
      {
        type: 'chop', mode: 'dice_soft', ingredient: 'sweet_potato', targetCount: 6, weight: 0.2,
        instruction: { zh: '红心蜜薯切大小均匀的滚刀块', en: 'Cut honey-sweet potatoes into uniform rolling-cut wedges' },
      },
      {
        type: 'steam', mode: 'deep_fry', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.15, idealCookSec: [6, 9], weight: 0.25,
        instruction: { zh: '油炸至表面微硬金黄、内里绵甜软糯', en: 'Fry until golden-edged outside and honey-soft inside' },
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.2, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '水油熬糖从大泡到香油色，卡准拔丝黄金一秒', en: 'Simmer sugar from frothy bubbles to sesame-oil amber—catch the exact spinning window' },
      },
      {
        type: 'garnish', mode: 'coat_glaze', ingredient: 'spun_sugar_threads', weight: 0.25,
        bonusTapLabel: { zh: '拉出漫天金丝', en: 'Spin golden threads' },
        instruction: { zh: '离火快拌匀裹琥珀糖浆，筷子一夹金丝漫天飞舞', en: 'Toss off-heat in amber caramel so chopsticks pull shimmering golden threads' },
      },
    ],
    postcard: {
      origin: { zh: '鲁菜传入 · 东北宴席压轴甜菜', en: 'Shandong Roots · Northeast Banquet Finale' },
      era: { zh: '明清鲁菜 · 关东年菜', en: 'Ming–Qing Culinary Craft · Guandong Feasts' },
      story: {
        zh: '筷子夹起一块金黄地瓜，金丝能拉出一米多长！蘸一下桌旁凉白开，“咔嚓”咬开冰火两重天的甜蜜，是东北孩子过年最盼的一道菜。',
        en: 'Lift a golden wedge and watch sugar threads stretch a meter long! Dip into cool water for an instant glassy snap—every Northeast kid\'s favorite holiday finale.',
      },
      history: {
        zh: '“拔丝”技艺源自鲁菜甜菜体系，清末随“闯关东”移民浪潮扎根东北。东北黑土地盛产粉甜红薯，厨师以水油混合法精准熬糖至香油色，裹上热炸地瓜并配一碗凉水同上，成就北方团圆宴上的视觉压轴。',
        en: 'Brought north from Shandong during the Chuang Guandong migration, spun-sugar caramelization met rich Northeast sweet potatoes. Chefs perfected water-oil caramel timing and served it with a bowl of cold water to snap the molten glaze crisp.',
      },
      influence: {
        zh: '拔丝地瓜将中式熬糖技艺化作餐桌上的魔术表演，如今仍是海内外中餐宴席最能引爆欢呼的传统热甜点。',
        en: 'Turning sugar craft into tableside magic, Candied Sweet Potato remains one of the most joyful hot desserts at Chinese banquets worldwide.',
      },
      flavorNotes: { zh: '金丝脆壳 · 绵甜烫心', en: 'Spun-sugar crunch · Honeyed molten center' },
      homeTips: {
        zh: ['水油熬糖更易控温，小火不停画圈搅动防焦', '糖色刚变浅琥珀香油色就立刻关火下地瓜', '盘子提前抹一层薄油，旁备凉白开蘸着吃不粘牙'],
        en: ['Use water-and-oil caramelizing and stir constantly on low heat', 'Kill the flame the instant syrup turns pale amber and toss immediately', 'Oil the serving plate and dip pieces in cold water so caramel snaps cleanly'],
      },
    },
  },
  {
    id: 'chicken_mushroom_stew',
    chapterId: 'ch8_northeast',
    category: 'famous_dish',
    name: { zh: '小鸡炖榛蘑', en: 'Chicken & Hazel Mushroom Stew', pinyin: 'Xiǎojī Dùn Zhēnmó' },
    cookware: 'pot_steamer',
    basePrice: 98,
    illustrationAsset: '/assets/dishes/chicken-mushroom-stew.svg',
    realPhotoAsset: '/assets/photos/chicken-mushroom-stew.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'chicken_and_hazel_mushroom', targetCount: 7, weight: 0.2,
        instruction: { zh: '笨鸡斩大块，泡发长白山野生干榛蘑去根洗净', en: 'Chop farm chicken into hearty pieces and prep wild Changbai hazel mushrooms' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '铁锅旺火煸干鸡肉水分，炒出金黄鸡油与焦香', en: 'Sear chicken hard in the iron wok to render golden fat and deep aroma' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'sugar', 'salt', 'scallion_cilantro', 'chili_oil'],
        baseRequired: ['soy_sauce', 'salt'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 2, maxGrams: 8, stepGrams: 2 },
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'scallion_cilantro', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce', 'salt'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'savory_lover',
            required: ['soy_sauce', 'salt'],
            forbidden: ['sugar'],
          },
          {
            modifier: 'extra_scallion',
            required: ['soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'no_spicy',
            required: ['soy_sauce', 'salt'],
            forbidden: ['chili_oil'],
          },
        ],
        instruction: { zh: '东北大酱油配少许糖盐葱段，炖出浓油赤酱山珍味', en: 'Season with rich soy, salt, and scallions for a hearty forest-mushroom stew' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'glass_vermicelli', weight: 0.25,
        bonusTapLabel: { zh: '多加一把土豆粉条', en: 'Extra glass noodles' },
        instruction: { zh: '铺上吸满菌香鸡汤的宽粉条，热气腾腾端上热炕', en: 'Tuck in silky sweet-potato noodles soaked in mushroom-chicken gravy and serve piping hot' },
      },
    ],
    postcard: {
      origin: { zh: '东北 · 长白山林海头牌炖菜', en: 'Northeast China · Changbai Mountain Signature Stew' },
      era: { zh: '明清关东民俗 · 东北四大炖', en: 'Ming–Qing Guandong Tradition' },
      story: {
        zh: '“姑爷领进门，小鸡吓掉魂。”东北待客最高礼遇，散养笨鸡遇上大兴安岭与长白山野生榛蘑，再加一把吸汤宽粉条，满屋鲜香驱散严冬。',
        en: 'Northeast China\'s highest mark of hospitality: free-range chicken slow-stewed with wild Changbai hazel mushrooms and glossy glass noodles—pure warmth against winter snow.',
      },
      history: {
        zh: '东北白山黑水间盛产天然山珍“东北第四宝”野生榛蘑。清代关东农家每逢年节或贵客登门，必在柴火大铁锅中将现宰散养小笨鸡与干榛蘑、东北粉条小火慢炖，成就“东北四大炖”之首。',
        en: 'Harvested from the birch and hazel forests of Changbai and the Greater Khingan Range, wild hazel mushrooms were prized as a Northeast treasure. For centuries, farm families simmered them in giant wood-fired iron woks with free-range chicken and glass noodles to welcome honored guests.',
      },
      influence: {
        zh: '作为东北菜最具人情味的压轴硬菜，小鸡炖榛蘑见证了关东人热情豪爽的待客之道，也为这场横跨中国八大风味产区的烟火之旅画下暖心句点。',
        en: 'As the most heartfelt centerpiece of Northeast cooking, Chicken & Hazel Mushroom Stew captures Guandong hospitality and brings this grand tour across eight Chinese culinary regions to a warm, unforgettable close.',
      },
      flavorNotes: { zh: '野生菌鲜 · 浓汤粉滑', en: 'Wild forest umami · Rich gravy & silky noodles' },
      homeTips: {
        zh: ['干榛蘑温水泡发后，沉淀清澈的蘑菇水过滤倒入锅中更鲜', '笨鸡冷水下锅煸干再加开水炖，汤色才浓香不腥', '土豆粉条最后十分钟下锅，吸饱肉汁又不断条'],
        en: ['Filter and add the clear mushroom soaking liquid for intense forest umami', 'Sear chicken dry before adding boiling water for deep, clean flavor', 'Add glass noodles in the final 10 minutes so they soak up broth without turning mushy'],
      },
    },
  },
];

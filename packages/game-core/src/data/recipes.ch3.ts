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
    illustrationAsset: '/assets/dishes/chili-pork-stir-fry.svg',
    realPhotoAsset: '/assets/photos/chili-pork-stir-fry.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'pork_belly_and_chili', targetCount: 6, weight: 0.2,
        instruction: { zh: '五花肉切薄片，螺丝椒斜切', en: 'Slice pork belly thin and cut the chilies on the bias' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, idealCookSec: [5, 8], weight: 0.45,
        instruction: { zh: '猛火煸出虎皮纹，攒足镬气', en: 'Sear on high heat until tiger-skin blistered, build wok hei' },
      },
      {
        type: 'season',
        availableCondiments: ['fermented_black_bean', 'soy_sauce', 'chili_oil', 'garlic_mash', 'red_chopped_chili', 'salt'],
        baseRequired: ['fermented_black_bean', 'soy_sauce'],
        idealGrams: [
          { condiment: 'fermented_black_bean', minGrams: 10, maxGrams: 15, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'red_chopped_chili', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'mild_spicy',
            required: ['fermented_black_bean', 'soy_sauce'],
            forbidden: ['chili_oil', 'red_chopped_chili'],
          },
          {
            modifier: 'extra_spicy',
            required: ['fermented_black_bean', 'soy_sauce', 'red_chopped_chili'],
            minCounts: [{ condiment: 'red_chopped_chili', count: 2 }],
            gramOverrides: [{ condiment: 'red_chopped_chili', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_sauce',
            required: ['fermented_black_bean', 'soy_sauce'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 20, maxGrams: 30 }],
          },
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
      era: { zh: '明末清初 · 湘地农家', en: 'Late Ming–Qing Hunan Farmhouses' },
      story: {
        zh: '辣椒炒肉是湘菜的下饭王者，土猪五花煸出油脂，配上现摘的螺丝椒，一锅香得邻居都来敲门。',
        en: 'Chili pork is Hunan\'s ultimate rice-killer: farm pork belly rendered crisp with fresh chilies — the aroma brings the neighbors knocking.',
      },
      history: {
        zh: '明末清初辣椒传入湘江流域后，因湖南山湿林茂、驱寒祛湿需求强烈，迅速融入三湘百姓的日常餐桌。农家待客时将宁乡土猪五花切薄片煸香，同樟树港或本地螺丝椒、浏阳豆豉大火猛炒，讲究“肉中有椒香，椒中有肉味”，逐渐定型为湘菜最具代表性的小炒。',
        en: 'After chilies reached the Xiang River basin in the late Ming and early Qing dynasties, Hunan\'s humid climate made the fiery pepper a household essential. Farmhouse cooks rendered local pork belly thin and flash-fried it with fresh green chilies and Liuyang fermented black beans so meat and pepper infused each other—giving birth to Hunan\'s ultimate stir-fry.',
      },
      influence: {
        zh: '辣椒炒肉被誉为“湘菜头牌下饭菜”，甚至曾作为中国湘菜代表登上联合国宴席，并催生出遍布全国的现炒湘菜连锁热潮。它以极简食材与极致猛火镬气，定义了当代中国人对“家常鲜辣”的最高标准。',
        en: 'Crowned Hunan\'s reigning "rice-killer", Farmhouse Chili Pork has even been showcased at United Nations banquets and sparked a nationwide boom in wok-fired Hunan restaurants. Using humble ingredients and fierce wok hei, it defines modern China\'s gold standard for vibrant, savory-spicy home cooking.',
      },
      flavorNotes: { zh: '鲜辣焦香 · 猛火下饭', en: 'Smoky blistered chili · Savory wok hei' },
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
    illustrationAsset: '/assets/dishes/stinky-tofu.svg',
    realPhotoAsset: '/assets/photos/stinky-tofu.jpg',
    steps: [
      {
        type: 'steam', mode: 'deep_fry', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.3, idealCookSec: [6, 9], weight: 0.35,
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
        idealGrams: [
          { condiment: 'garlic_mash', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'red_chopped_chili', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'no_spicy',
            required: ['garlic_mash', 'soy_sauce'],
            forbidden: ['red_chopped_chili', 'chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['garlic_mash', 'soy_sauce', 'red_chopped_chili'],
            minCounts: [{ condiment: 'red_chopped_chili', count: 2 }],
            gramOverrides: [{ condiment: 'red_chopped_chili', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['garlic_mash', 'soy_sauce', 'black_vinegar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 15, maxGrams: 25 }],
          },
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
      era: { zh: '清末民初 · 长沙庙市', en: 'Late Qing–Republican Changsha' },
      story: {
        zh: '火宫殿的臭豆腐墨黑酥脆，闻着臭吃着香，毛主席也曾慕名而来，是长沙夜宵最响的招牌。',
        en: 'Huogongdian\'s stinky tofu is black, crisp and smells wild but tastes divine — even Chairman Mao visited. It is Changsha\'s loudest midnight signature.',
      },
      history: {
        zh: '长沙臭豆腐以清末民初坡子街火宫殿的“姜二爹”一脉最为闻名。匠人用冬笋、香菇、浏阳豆豉与草本经年发酵出墨黑卤水，将嫩豆腐胚浸泡入味，茶油旺火炸至外焦内嫩，再戳孔灌入蒜蓉剁椒鲜汤，成就“黑如墨、香如醇、嫩如酥”的湖湘绝技。',
        en: 'Changsha\'s black stinky tofu rose to fame around the late Qing and early Republican eras at Pozi Street\'s Huogongdian Temple. Artisans fermented bamboo shoots, shiitake, black beans, and herbs into an obsidian brine, deep-frying the soaked tofu in tea oil until crisp before poking holes to pour in hot garlic-chili broth.',
      },
      influence: {
        zh: '“闻起来臭、吃起来香”的强烈反差，让长沙臭豆腐成为中国夜市最具话题度的地标小吃，也是长沙不夜城烟火气的灵魂符号。它的传统卤水发酵工艺已被列入非物质文化遗产，吸引无数海内外食客慕名打卡。',
        en: 'Its unforgettable contrast—pungent to the nose yet deeply savory on the palate—made Changsha Stinky Tofu China\'s most talked-about night-market icon. Preserved as an intangible cultural heritage craft, it anchors Changsha\'s vibrant midnight food scene and draws adventurous food lovers from across the globe.',
      },
      flavorNotes: { zh: '外焦里嫩 · 卤香爆汁', en: 'Obsidian crisp crust · Garlic-chili broth burst' },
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
    illustrationAsset: '/assets/dishes/tangyou-baba.svg',
    realPhotoAsset: '/assets/photos/tangyou-baba.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 5, weight: 0.25,
        instruction: { zh: '揉圆糯米团', en: 'Roll the glutinous dough into balls' },
      },
      {
        type: 'stir_fry', mode: 'gentle_push', targetProgress: 100, durationSec: 12, idealCookSec: [6, 9], weight: 0.45,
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
      era: { zh: '明清湖湘市井', en: 'Ming–Qing Xiang Street Era' },
      story: {
        zh: '糖油粑粑外酥里糯，一口甜到心里，是长沙人从小吃到大的夜宵甜点。',
        en: 'Tangyou baba is crisp outside, chewy inside and sweet to the soul — Changsha\'s lifelong late-night dessert.',
      },
      history: {
        zh: '湖湘盛产稻米与山茶油，明清时期长沙老街小贩便支起大口铁锅，将手揉糯米团浸入茶油与红糖浆中，小火慢推翻滚，待糖色裹成琥珀红亮包浆再撒金桂起锅。从清晨早点到深夜挑灯夜市，一口热乎甜糯陪伴了长沙城数百年烟火岁月。',
        en: 'Blessed with abundant glutinous rice and fragrant camellia tea oil, Ming–Qing street vendors in Changsha set up wide iron woks to simmer hand-rolled rice dough in brown-sugar oil syrup until lacquered crimson and dusted with golden osmanthus. From dawn alleys to lantern-lit night markets, it has comforted generations of locals.',
      },
      influence: {
        zh: '在以辣闻名的湘菜版图中，糖油粑粑是长沙温柔甜蜜的另一面，也是太平老街与坡子街最具人气的传统甜点。如今它更跨界融入新中式茶饮与文创市集，成为年轻人感受湖湘古早味的甜蜜入口。',
        en: 'In a province famed for fiery heat, Tangyou Baba reveals Changsha\'s tender, sweet soul and remains the star treat of Taiping Old Street and Pozi Street. Today it even inspires modern Chinese tea-house desserts, inviting younger generations to savor timeless Xiang craftsmanship.',
      },
      flavorNotes: { zh: '琥珀糖衣 · 桂香软糯', en: 'Amber sugar glaze · Osmanthus & chewy mochi' },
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
    illustrationAsset: '/assets/dishes/chopped-chili-fish-head.svg',
    realPhotoAsset: '/assets/photos/chopped-chili-fish-head.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'fish_head', targetCount: 6, weight: 0.2,
        instruction: { zh: '精准剖开鱼头，摊平入盘', en: 'Split the fish head precisely and lay it flat' },
      },
      {
        type: 'season',
        availableCondiments: ['red_chopped_chili', 'yellow_chili', 'garlic_mash', 'soy_sauce', 'salt', 'chili_oil'],
        baseRequired: ['red_chopped_chili', 'yellow_chili'],
        idealGrams: [
          { condiment: 'red_chopped_chili', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'yellow_chili', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'mild_spicy',
            required: ['yellow_chili'],
            forbidden: ['red_chopped_chili', 'chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['red_chopped_chili', 'yellow_chili'],
            minCounts: [{ condiment: 'red_chopped_chili', count: 2 }],
            gramOverrides: [{ condiment: 'red_chopped_chili', minGrams: 25, maxGrams: 35 }],
          },
        ],
        instruction: { zh: '铺满红剁椒与黄贡椒，鸳鸯双色', en: 'Cover with red and yellow chilies in a yin-yang pattern' },
        weight: 0.3,
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.2, idealCookSec: [7, 10], weight: 0.3,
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
      era: { zh: '清雍正年间', en: 'Mid-Qing Dynasty (1720s)' },
      story: {
        zh: '相传清代文人黄宗宪流放湖南，农家以鱼头蒸剁椒招待，鲜辣入味，从此成为湘菜代表。',
        en: 'Legend says a Qing scholar exiled to Hunan was served steamed fish head with chopped chilies; its fresh heat made it Hunan\'s emblem.',
      },
      history: {
        zh: '相传清雍正年间，文人黄宗宪避难湖南湘潭农家，主人取洞庭水系雄鱼头，厚铺自家坛腌红剁椒猛火清蒸，鲜辣得令他拍案叫绝。后世湘厨更创出红剁椒配衡东黄贡椒的“双色鸳鸯”摆盘，出笼再泼滚烫茶油激香，成就宴席压轴大菜。',
        en: 'Legend holds that during the Qing Yongzheng reign, fugitive scholar Huang Zongxian sheltered at a Xiangtan farmhouse where his host steamed a bighead carp head under a blanket of home-fermented red chilies. Later Hunan chefs elevated it into a festive two-tone masterpiece with golden tribute chilies and a final splash of sizzling tea oil.',
      },
      influence: {
        zh: '双色剁椒鱼头以“鸿运当头”的吉祥寓意和极致的鲜辣碰撞，稳居湘菜宴席头牌，连鱼汤拌面都成为食客津津乐道的经典吃法。它打破了“清蒸必清淡”的传统印象，将湖南坛子剁椒的发酵美学推向全国与世界。',
        en: 'Prized for its auspicious symbolism ("good fortune at the head") and dazzling collision of freshwater sweetness and fermented heat, Two-Chili Fish Head headlines Hunan banquets—right down to tossing noodles in the rich broth. It redefined Chinese steaming by proving steamed fish can be boldly spicy and aromatic.',
      },
      flavorNotes: { zh: '双椒鲜辣 · 鱼肉滑嫩', en: 'Fermented twin chilies · Silky steamed fish' },
      homeTips: {
        zh: ['鱼头用盐和料酒腌十分钟去腥', '剁椒要铺满，红黄分明', '蒸八分钟后泼热油，鲜味翻倍'],
        en: ['Marinate the fish head with salt and wine for ten minutes', 'Cover fully with red and yellow chilies', 'Steam eight minutes then pour hot oil for double the flavor'],
      },
    },
  },
];

// packages/game-core/src/data/recipes.ch7.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH7_RECIPES: RecipeConfig[] = [
  {
    id: 'crossing_bridge_noodles',
    chapterId: 'ch7_yungui',
    category: 'street_snack',
    name: { zh: '云南过桥米线', en: 'Crossing-the-Bridge Rice Noodles', pinyin: 'Yúnnán Guòqiáo Mǐxiàn' },
    cookware: 'pot_steamer',
    basePrice: 64,
    illustrationAsset: '/assets/dishes/crossing-bridge-noodles.svg',
    realPhotoAsset: '/assets/photos/crossing-bridge-noodles.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'pork_fish_chrysanthemum', targetCount: 7, weight: 0.2,
        instruction: { zh: '薄切宣威火腿、嫩里脊与鱼片，备齐十二小碟', en: 'Slice ham, tenderloin, and fish paper-thin for the ceremonial side plates' },
      },
      {
        type: 'steam', mode: 'boil_noodles', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.15, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '滚烫鸡汤覆一层金黄鸡油保温，趁热烫熟荤素', en: 'Simmer golden chicken broth sealed with chicken fat to poach ingredients piping hot' },
      },
      {
        type: 'season',
        availableCondiments: ['salt', 'scallion_cilantro', 'chili_oil', 'black_vinegar', 'soy_sauce'],
        baseRequired: ['salt', 'scallion_cilantro'],
        idealGrams: [
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'scallion_cilantro', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'no_spicy',
            required: ['salt', 'scallion_cilantro'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['salt', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['salt', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['salt', 'black_vinegar'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '少盐吊出老母鸡鲜甜，葱花辣油随心点缀', en: 'Season lightly to let the rich chicken broth shine, adding herbs or chili oil to taste' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'rice_noodles_and_petals', weight: 0.25,
        bonusTapLabel: { zh: '多加一碟鲜配菜', en: 'Extra side toppings' },
        instruction: { zh: '先荤后素再入米线，最后撒上鲜菊花瓣', en: 'Slide in meats first, then greens and rice noodles, finished with chrysanthemum petals' },
      },
    ],
    postcard: {
      origin: { zh: '云南蒙自 · 滇南名食', en: 'Mengzi, Yunnan · Southern Yunnan Classic' },
      era: { zh: '清代滇南 · 百年非遗', en: 'Qing Dynasty · Yunnan Heritage' },
      story: {
        zh: '相传清代蒙自书生在湖心亭苦读，贤妻过桥送饭时发现厚厚鸡油能锁住汤温，遂将荤素与米线现烫现吃，成就一碗温情佳话。',
        en: 'Legend tells of a devoted wife crossing a bridge to bring her scholar husband soup sealed under golden chicken fat—keeping it scalding hot to poach fresh slices tableside.',
      },
      history: {
        zh: '过桥米线发源于云南红河蒙自南湖，距今已有百余年历史，并入选国家级非物质文化遗产。整套吃法讲究“汤滚、油厚、碟丰、现烫”，一碗大陶海碗配十几道云南山珍与鲜花，仪式感十足。',
        en: 'Born beside South Lake in Mengzi over a century ago and honored as national intangible cultural heritage, Crossing-the-Bridge Rice Noodles turn a humble noodle bowl into a dramatic tableside poaching ritual.',
      },
      influence: {
        zh: '从昆明老字号到海内外云南餐馆，过桥米线以“看似平静却滚烫”的鸡油封汤智慧，成为彩云之南最浪漫、最具辨识度的美食名片。',
        en: 'Famous for its deceptively calm, lava-hot broth and colorful parade of side plates, it stands as Yunnan\'s most romantic and recognizable culinary ambassador.',
      },
      flavorNotes: { zh: '金汤醇鲜 · 滑嫩丰盛', en: 'Golden chicken broth · Silky noodles & fresh slices' },
      homeTips: {
        zh: ['老母鸡配筒骨与宣威火腿慢熬三小时，汤色才金黄', '热汤表面浮油千万别撇光，它是天然保温层', '下料口诀：先鹌鹑蛋和生肉片，再放青菜与米线'],
        en: ['Simmer old hen, pork bones, and ham 3 hours for rich golden stock', 'Keep the golden fat layer on top—it traps the scalding heat', 'Add raw meat and quail egg first, then vegetables and noodles'],
      },
    },
  },
  {
    id: 'kaili_sour_soup_fish',
    chapterId: 'ch7_yungui',
    category: 'famous_dish',
    name: { zh: '凯里酸汤鱼', en: 'Kaili Sour Soup Fish', pinyin: 'Kǎilǐ Suāntāng Yú' },
    cookware: 'pot_steamer',
    basePrice: 90,
    illustrationAsset: '/assets/dishes/kaili-sour-soup-fish.svg',
    realPhotoAsset: '/assets/photos/kaili-sour-soup-fish.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'river_fish_fillet', targetCount: 7, weight: 0.2,
        instruction: { zh: '处理稻田鲜鱼切厚块，备齐木姜子与野生小番茄', en: 'Cut fresh river fish into plump pieces with mountain litsea and wild tomatoes' },
      },
      {
        type: 'season',
        availableCondiments: ['red_chopped_chili', 'garlic_mash', 'black_vinegar', 'salt', 'scallion_cilantro', 'chili_oil'],
        baseRequired: ['red_chopped_chili', 'black_vinegar', 'garlic_mash'],
        idealGrams: [
          { condiment: 'red_chopped_chili', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_spicy',
            required: ['red_chopped_chili', 'black_vinegar', 'chili_oil'],
            minCounts: [{ condiment: 'red_chopped_chili', count: 2 }],
            gramOverrides: [{ condiment: 'red_chopped_chili', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['red_chopped_chili', 'black_vinegar', 'garlic_mash'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'mild_spicy',
            required: ['black_vinegar', 'garlic_mash', 'salt'],
            forbidden: ['chili_oil'],
            gramOverrides: [{ condiment: 'red_chopped_chili', minGrams: 5, maxGrams: 10 }],
          },
        ],
        instruction: { zh: '红酸汤配糟辣椒、蒜泥与木姜子，调出苗家山野酸香', en: 'Build the fermented red sour broth with chili, garlic, and tangy spice' },
        weight: 0.3,
      },
      {
        type: 'steam', mode: 'syrup_simmer', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.15, idealCookSec: [7, 10], weight: 0.3,
        instruction: { zh: '红亮酸汤沸腾下鱼，慢煮入味保持鱼肉雪白滑嫩', en: 'Simmer fish gently in bubbling crimson sour broth until snow-white and tender' },
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'litsea_chili_broth', weight: 0.2,
        bonusTapLabel: { zh: '多淋一勺红酸汤', en: 'Extra red sour broth' },
        instruction: { zh: '浇滚烫红酸汤并撒木姜子叶，酸辣开胃直击灵魂', en: 'Ladle steaming sour broth and herbs over the fish for an electric tangy aroma' },
      },
    ],
    postcard: {
      origin: { zh: '贵州凯里 · 黔东南苗寨', en: 'Kaili, Guizhou · Miao Mountain Villages' },
      era: { zh: '明清苗侗发酵古法', en: 'Ming–Qing Miao & Dong Fermentation' },
      story: {
        zh: '“三天不吃酸，走路打蹿蹿。”黔东南群山间，苗家阿婆用野生毛辣果与米汤自然发酵成红酸汤，炖一锅鲜活稻田鱼，酸爽生津。',
        en: '"Three days without sour, your legs wobble." In Guizhou\'s misty hills, wild cherry tomatoes and rice water ferment into vivid red sour soup for fresh river fish.',
      },
      history: {
        zh: '古代贵州山高路远、缺盐少碱，苗侗先民智慧地发展出以自然乳酸发酵为核心的“白酸汤”与“红酸汤”体系。凯里红酸汤以野生小番茄、红辣椒、米酒与木姜子入坛发酵，炖煮稻花鱼鲜香开胃，已成为黔菜头牌。',
        en: 'In salt-scarce mountain valleys, Miao and Dong ancestors mastered wild lactic fermentation, crafting crimson sour soup from tiny wild tomatoes, red chilies, rice wine, and citrusy mountain litsea—now the proud flagship of Guizhou cuisine.',
      },
      influence: {
        zh: '凯里酸汤鱼以其天然发酵的明快酸辣与木姜子的独特山野柠檬香，近年来风靡全国火锅与精致中餐界，让世界领略中国西南发酵美食的无穷魅力。',
        en: 'Driven by natural fermentation and the bright citrus perfume of mountain litsea, Kaili Sour Soup Fish has taken China\'s hotpot and fine-dining scenes by storm.',
      },
      flavorNotes: { zh: '天然红酸 · 木姜鲜辣', en: 'Fermented wild-tomato tang · Citrusy mountain spice' },
      homeTips: {
        zh: ['红酸汤先用猪油小火炒香，再兑高汤煮开', '加几滴木姜子油，瞬间拥有正宗贵州灵魂香', '鱼肉下锅后别频繁翻动，微沸煮六分钟最嫩'],
        en: ['Sauté red sour paste in oil before adding stock to deepen its aroma', 'A few drops of litsea oil unlock authentic Guizhou fragrance', 'Simmer fish gently without stirring too much so fillets stay whole'],
      },
    },
  },
  {
    id: 'rose_flower_cake',
    chapterId: 'ch7_yungui',
    category: 'street_snack',
    name: { zh: '现烤玫瑰鲜花饼', en: 'Fresh-Baked Rose Flower Cake', pinyin: 'Xiànkǎo Méiguī Xiānhuābǐng' },
    cookware: 'griddle',
    basePrice: 58,
    illustrationAsset: '/assets/dishes/rose-flower-cake.svg',
    realPhotoAsset: '/assets/photos/rose-flower-cake.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 6, weight: 0.3,
        instruction: { zh: '水油皮包油酥反复擀卷，开出层层千层酥皮', en: 'Laminate water dough and oil pastry into delicate flaky layers' },
      },
      {
        type: 'season',
        availableCondiments: ['sugar', 'salt', 'sesame_paste'],
        baseRequired: ['sugar'],
        idealGrams: [
          { condiment: 'sugar', minGrams: 12, maxGrams: 20, stepGrams: 2 },
          { condiment: 'salt', minGrams: 0, maxGrams: 2, stepGrams: 1 },
          { condiment: 'sesame_paste', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'sweet_tooth',
            required: ['sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 18, maxGrams: 26 }],
          },
          {
            modifier: 'savory_lover',
            required: ['sugar', 'salt'],
            gramOverrides: [{ condiment: 'salt', minGrams: 1, maxGrams: 3 }],
          },
        ],
        instruction: { zh: '云南重瓣红玫瑰拌蜂蜜冰糖，揉成馥郁花馅', en: 'Fold edible Yunnan crimson rose petals with honey and sugar into fragrant filling' },
        weight: 0.2,
      },
      {
        type: 'steam', mode: 'roast_glaze', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.1, idealCookSec: [6, 9], weight: 0.35,
        instruction: { zh: '文火现烤至饼面微黄鼓起、酥皮层层欲落', en: 'Bake gently until puffed, pale gold, and irresistibly flaky' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'rose_petals', weight: 0.15,
        bonusTapLabel: { zh: '多点玫瑰花瓣', en: 'Extra rose petals' },
        instruction: { zh: '点缀干玫瑰花碎，热烘烘递给食客', en: 'Crown with crimson rose petals and serve warm from the oven' },
      },
    ],
    postcard: {
      origin: { zh: '云南昆明 · 春城宫廷茶点', en: 'Kunming, Yunnan · Spring City Pastry' },
      era: { zh: '清乾隆年间 · 御膳点心', en: 'Qing Dynasty (1700s) · Imperial Pastry' },
      story: {
        zh: '春城昆明四季飞花，清晨带露采下的重瓣红玫瑰揉进蜂蜜，裹入层层滇式酥皮现烤出炉，咬一口满嘴都是云南的春天。',
        en: 'Dewy Yunnan crimson roses picked at dawn, folded with honey into flaky pastry and baked fresh—one warm bite tastes like Kunming\'s eternal spring.',
      },
      history: {
        zh: '鲜花饼起源于清代昆明，相传制饼名师以云南特有的食用重瓣红玫瑰入馅进献乾隆皇帝，获赞后成为宫廷御点。三百年来，每逢四月花季，昆明街头巷尾便飘满现烤鲜花饼的甜蜜花香。',
        en: 'Dating to Qing-era Kunming, master bakers crafted flaky cakes filled with Yunnan\'s fragrant edible roses for Emperor Qianlong. For three centuries, every April bloom fills Kunming lanes with the perfume of warm flower cakes.',
      },
      influence: {
        zh: '作为云南最具代表性的伴手礼与茶点，现烤鲜花饼把“以花入馔”的浪漫风雅带向全国，配一壶普洱熟茶更是绝配。',
        en: 'Yunnan\'s signature edible souvenir, freshly baked rose cakes brought floral pastry craft to tea tables across China—best savored alongside aged Pu\'er tea.',
      },
      flavorNotes: { zh: '千层酥松 · 玫瑰蜜香', en: 'Flaky pastry · Fragrant honeyed rose petals' },
      homeTips: {
        zh: ['食用玫瑰花瓣去蒂，加白糖蜂蜜腌渍两天更香润', '水油皮和油酥软硬一致，擀卷才不破酥', '烤到饼面微金即可，趁热吃酥皮会掉渣'],
        en: ['Macerate edible rose petals with sugar and honey for 2 days', 'Match the softness of water and oil doughs for clean flaky layers', 'Bake just to pale gold and enjoy warm while flakes shatter lightly'],
      },
    },
  },
  {
    id: 'steam_pot_chicken',
    chapterId: 'ch7_yungui',
    category: 'famous_dish',
    name: { zh: '汽锅鸡', en: 'Yunnan Steam-Pot Chicken', pinyin: 'Qìguōjī' },
    cookware: 'pot_steamer',
    basePrice: 92,
    illustrationAsset: '/assets/dishes/steam-pot-chicken.svg',
    realPhotoAsset: '/assets/photos/steam-pot-chicken.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'free_range_chicken', targetCount: 6, weight: 0.2,
        instruction: { zh: '土鸡斩小块洗净，同姜片与三七、菌菇码入紫陶汽锅', en: 'Cut free-range chicken cleanly and arrange in the clay steam pot with ginger and wild mushrooms' },
      },
      {
        type: 'season',
        availableCondiments: ['salt', 'scallion_cilantro', 'soy_sauce', 'chili_oil'],
        baseRequired: ['salt'],
        idealGrams: [
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 10, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'savory_lover',
            required: ['salt'],
            gramOverrides: [{ condiment: 'salt', minGrams: 3, maxGrams: 5 }],
          },
          {
            modifier: 'no_spicy',
            required: ['salt'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_scallion',
            required: ['salt', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '不加一滴水，仅以少许细盐吊出原汁本鲜', en: 'Add zero water—just a whisper of salt to let pure condensed broth shine' },
        weight: 0.2,
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.0, idealCookSec: [7, 10], weight: 0.4,
        instruction: { zh: '蒸汽自紫陶中心烟囱袅袅凝露，化作满锅澄澈原汤', en: 'Steam rises through the central clay chimney, condensing drop by drop into crystal broth' },
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'goji_and_scallion', weight: 0.2,
        bonusTapLabel: { zh: '多撒枸杞葱花', en: 'Extra goji & scallions' },
        instruction: { zh: '开盖撒枸杞与葱花，满室清鲜醇厚', en: 'Lift the clay lid and scatter goji berries and scallions over the golden broth' },
      },
    ],
    postcard: {
      origin: { zh: '云南建水 · 滇菜国宴名肴', en: 'Jianshui, Yunnan · State Banquet Classic' },
      era: { zh: '清乾隆年间 · 建水紫陶', en: 'Qing Dynasty (1700s) · Jianshui Purple Clay' },
      story: {
        zh: '锅里不加一滴水，全靠建水紫陶汽锅中心空管引蒸汽凝成琼浆玉液，鸡肉脱骨软嫩，汤清如茶却鲜入骨髓。',
        en: 'Not a single drop of water goes into the pot: steam rises through a hollow clay chimney and condenses into liquid gold, leaving the chicken tender and broth crystal-clear.',
      },
      history: {
        zh: '清代云南建水陶工杨沥巧造出腹部中空立管的紫陶“汽锅”，置于沸水汤锅之上密封慢蒸。蒸汽入锅遇冷凝结为纯正鸡汁，完整锁住土鸡与云南松茸、三七的本真鲜味，被誉为滇菜之冠。',
        en: 'Qing potter Yang Li of Jianshui invented the hollow-chimney purple-clay steam pot. Perched atop a boiling kettle, rising vapor condenses inside into pure chicken essence infused with Yunnan wild mushrooms—crowning Yunnan cuisine.',
      },
      influence: {
        zh: '汽锅鸡曾屡次登上国宴餐桌，向世界展现了中国古人以器皿智慧成就“大道至简、原汁原味”的极致烹调哲学。',
        en: 'Served repeatedly at state banquets, Steam-Pot Chicken showcases ancient Chinese vessel engineering and the philosophy that purity of technique yields the deepest flavor.',
      },
      flavorNotes: { zh: '凝露原汤 · 鲜甜温润', en: 'Condensed pure broth · Silky mountain chicken' },
      homeTips: {
        zh: ['选一岁左右散养土鸡，肉质紧实且汤鲜不腥', '汽锅与下层汤锅接口用湿布封严，蒸汽才集中', '全程不往汽锅里加水，只靠蒸汽凝汤才醇厚'],
        en: ['Use a mature free-range chicken for deep aroma without gaminess', 'Seal the seam between steam pot and kettle with a damp cloth', 'Never add water inside the steam pot—let pure steam form the broth'],
      },
    },
  },
];

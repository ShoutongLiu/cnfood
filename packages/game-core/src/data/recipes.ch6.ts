// packages/game-core/src/data/recipes.ch6.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH6_RECIPES: RecipeConfig[] = [
  {
    id: 'roujiamo',
    chapterId: 'ch6_northwest',
    category: 'street_snack',
    name: { zh: '腊汁肉夹馍', en: 'Cured-Juice Pork Roujiamo', pinyin: 'Làzhī Ròujiāmó' },
    cookware: 'griddle',
    basePrice: 58,
    illustrationAsset: '/assets/dishes/roujiamo.svg',
    realPhotoAsset: '/assets/photos/roujiamo.jpg',
    steps: [
      {
        type: 'steam', mode: 'pan_sear', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.15, idealCookSec: [6, 9], weight: 0.3,
        instruction: { zh: '铁鏊烙出“铁圈虎背菊花心”的白吉馍', en: 'Griddle the Baiji bun until golden-ringed, crisp outside and pillowy inside' },
      },
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'braised_pork', targetCount: 8, weight: 0.3,
        instruction: { zh: '将陈年腊汁卤肉肥瘦相间剁得松散出香', en: 'Chop fatty-and-lean braised pork finely on the wood block until fragrant' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'chili_oil', 'scallion_cilantro', 'garlic_mash'],
        baseRequired: ['soy_sauce'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 0, maxGrams: 10, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'no_spicy',
            required: ['soy_sauce'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['soy_sauce', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '浇入老汤腊汁，可按口味添油泼辣子', en: 'Ladle rich braising gravy over the pork; add chili oil if desired' },
        weight: 0.2,
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'spiced_pork_fill', weight: 0.2,
        bonusTapLabel: { zh: '再塞一勺肥瘦肉', en: 'Extra pork scoop' },
        instruction: { zh: '横切热馍，满满塞入腊汁肉浇一勺老汤', en: 'Split the hot bun, pack it full of braised pork, and spoon in rich broth' },
      },
    ],
    postcard: {
      origin: { zh: '西安 · 古城三秦套餐', en: 'Xi\'an · Ancient Capital Street Icon' },
      era: { zh: '战国腊肉 · 明清白吉馍', en: 'Warring States Roots · Ming–Qing Xi\'an' },
      story: {
        zh: '“肥肉吃了不腻口，瘦肉无渣满含油。”酥脆现烤白吉馍夹进剁碎的陈年腊汁肉，被食客亲切称作“东方汉堡鼻祖”。',
        en: '"Fatty pork melts without grease, lean meat brims with savory juice." Stuffed inside a crisp Baiji bun, Xi\'an\'s roujiamo is hailed as the world\'s oldest burger.',
      },
      history: {
        zh: '陕西腊汁肉工艺可溯至战国“寒肉”，以二十余味香料老汤代代续炖；明清时期关中人将它夹入现烙现烤、形如“铁圈虎背菊花心”的白吉馍，一碗凉皮配一个肉夹馍加冰峰汽水，成就著名的“三秦套餐”。',
        en: 'Shaanxi\'s spiced braised pork traces back to Warring States "hanrou", simmered in a perpetual master stock of twenty spices. Paired with fire-griddled Baiji flatbreads in Ming–Qing Xi\'an, it anchored the beloved "Sanqin Trio" street meal.',
      },
      influence: {
        zh: '肉夹馍不仅代表了关中碳水的豪爽与扎实，更随着陕西非遗技艺走向全球美食街与快餐舞台，被誉为跨越两千年的“中国汉堡”。',
        en: 'Embodying the hearty wheat culture of Guanzhong, roujiamo has stepped onto global food halls as China\'s two-thousand-year-old artisan burger.',
      },
      flavorNotes: { zh: '馍酥脆香 · 腊汁醇厚', en: 'Crisp griddled bun · Rich spiced pork juice' },
      homeTips: {
        zh: ['选带皮前腿或五花，肥瘦三七开最香', '热馍一定要刚出炉现切，才不会塌软', '剁肉时边剁边浇一勺热卤汤，肉碎更润'],
        en: ['Use 30% fat to 70% lean pork for juicy richness', 'Slice the bun piping hot right off the griddle so it stays crisp', 'Spoon hot braising broth over the meat while chopping'],
      },
    },
  },
  {
    id: 'lanzhou_beef_noodles',
    chapterId: 'ch6_northwest',
    category: 'famous_dish',
    name: { zh: '兰州牛肉拉面', en: 'Lanzhou Beef Noodles', pinyin: 'Lánzhōu Niúròu Lāmiàn' },
    cookware: 'pot_steamer',
    basePrice: 66,
    illustrationAsset: '/assets/dishes/lanzhou-beef-noodles.svg',
    realPhotoAsset: '/assets/photos/lanzhou-beef-noodles.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 6, weight: 0.25,
        instruction: { zh: '溜条扯拉面团，拉出劲道顺滑的二细面', en: 'Stretch and fold the dough repeatedly into springy hand-pulled strands' },
      },
      {
        type: 'steam', mode: 'boil_noodles', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.2, idealCookSec: [5, 8], weight: 0.3,
        instruction: { zh: '滚水下锅快速煮熟，捞出保持麦香劲道', en: 'Boil briefly in roaring water and lift while springy and wheat-sweet' },
      },
      {
        type: 'season',
        availableCondiments: ['chili_oil', 'scallion_cilantro', 'black_vinegar', 'salt', 'garlic_mash'],
        baseRequired: ['salt', 'scallion_cilantro'],
        idealGrams: [
          { condiment: 'chili_oil', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'garlic_mash', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'no_spicy',
            required: ['salt', 'scallion_cilantro'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_spicy',
            required: ['salt', 'scallion_cilantro', 'chili_oil'],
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
        instruction: { zh: '兑清亮牛骨汤，点红油辣子与蒜苗香菜', en: 'Ladle clear beef broth and crown with crimson chili oil, garlic chives, and cilantro' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'beef_radish_slices', weight: 0.2,
        bonusTapLabel: { zh: '加一勺牛肉片', en: 'Extra beef slices' },
        instruction: { zh: '码上薄切卤牛肉与白萝卜片，凑齐一清二白三红四绿五黄', en: 'Top with thin braised beef and tender radish for the classic five-color harmony' },
      },
    ],
    postcard: {
      origin: { zh: '兰州 · 黄河岸边清晨第一碗', en: 'Lanzhou · Yellow River Morning Bowl' },
      era: { zh: '清嘉庆至民国 · 丝路拉面', en: 'Qing Dynasty–Early 20th Century' },
      story: {
        zh: '“一清二白三红四绿五黄”——清汤、白萝卜、红辣油、绿蒜苗香菜、黄亮拉面，是黄河岸边兰州人每天醒来的仪式。',
        en: '"One clear, two white, three red, four green, five yellow": clear broth, radish, crimson chili oil, herbs, and golden hand-pulled noodles—Lanzhou\'s daily dawn ritual.',
      },
      history: {
        zh: '兰州牛肉面源自清代河南怀庆府清汤牛肉面，经东乡族厨师马六七引入兰州，民国初年由马保子改良定型为“热锅子面”，确立了蓬灰和面、现点现拉与牛骨香料清汤的标准体系。',
        en: 'Evolving from Qing-era beef soup noodles brought to Lanzhou by chef Ma Liuqi, the dish was perfected in the early 1900s by Ma Baozi, who codified alkaline hand-pulling, clear spiced bone broth, and the iconic five-color presentation.',
      },
      influence: {
        zh: '从毛细、二细到大宽、韭叶，兰州牛肉拉面以叹为观止的拉面绝技开遍全国与世界各大城市，成为丝绸之路饮食交融最鲜活的现代名片。',
        en: 'Offering widths from hair-thin to belt-wide pulled live to order, Lanzhou beef noodles have spread across China and the world as a living masterpiece of Silk Road culinary craft.',
      },
      flavorNotes: { zh: '清汤醇鲜 · 辣香劲道', en: 'Clear spiced broth · Springy wheat & chili oil' },
      homeTips: {
        zh: ['高筋面粉加少许盐和食用碱，醒透才好拉不断', '牛骨与白萝卜小火慢熬，撇净浮油汤才清', '辣油用菜籽油分次泼香，红亮香而不燥'],
        en: ['Knead high-gluten flour with salt and a pinch of alkali, then rest well', 'Simmer beef bones and radish gently, skimming foam for crystal broth', 'Infuse chili oil in stages so it stays fragrant and ruby-red'],
      },
    },
  },
  {
    id: 'biangbiang_noodles',
    chapterId: 'ch6_northwest',
    category: 'street_snack',
    name: { zh: '油泼 Biangbiang 面', en: 'Oil-Splashed Biangbiang Noodles', pinyin: 'Yóupō Biángbiáng Miàn' },
    cookware: 'wok',
    basePrice: 60,
    illustrationAsset: '/assets/dishes/biangbiang-noodles.svg',
    realPhotoAsset: '/assets/photos/biangbiang-noodles.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 6, weight: 0.25,
        instruction: { zh: '将油醒面剂扯成宽如裤带的 Biangbiang 面', en: 'Slap and stretch oiled dough strips into wide belt-like noodles' },
      },
      {
        type: 'steam', mode: 'boil_noodles', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.25, idealCookSec: [5, 8], weight: 0.25,
        instruction: { zh: '宽汤旺火煮至边缘透亮、中心筋道', en: 'Boil in ample water until edges turn silky while the core stays chewy' },
      },
      {
        type: 'season',
        availableCondiments: ['chili_oil', 'garlic_mash', 'black_vinegar', 'soy_sauce', 'scallion_cilantro', 'salt'],
        baseRequired: ['garlic_mash', 'black_vinegar', 'soy_sauce'],
        idealGrams: [
          { condiment: 'chili_oil', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'garlic_mash', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'black_vinegar', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'salt', minGrams: 1, maxGrams: 3, stepGrams: 1 },
        ],
        modifierRules: [
          {
            modifier: 'extra_spicy',
            required: ['garlic_mash', 'black_vinegar', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'extra_vinegar',
            required: ['garlic_mash', 'black_vinegar', 'soy_sauce'],
            minCounts: [{ condiment: 'black_vinegar', count: 2 }],
            gramOverrides: [{ condiment: 'black_vinegar', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'no_spicy',
            required: ['garlic_mash', 'black_vinegar', 'soy_sauce'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_scallion',
            required: ['garlic_mash', 'soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '面顶堆起秦椒粉、蒜末与葱花，醋酱打底', en: 'Mound chili, minced garlic, and scallions atop the noodles with soy and vinegar below' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'sizzling_rapeseed_oil', weight: 0.25,
        bonusTapLabel: { zh: '再泼一勺滚油', en: 'Extra sizzling oil' },
        instruction: { zh: '滚烫菜籽油当头浇下，“滋啦”一声香彻半条街', en: 'Splash smoking-hot rapeseed oil directly onto the garlic and chili—sizzle!' },
      },
    ],
    postcard: {
      origin: { zh: '西安 · 关中十怪裤带面', en: 'Xi\'an · Guanzhong Belt Noodles' },
      era: { zh: '明清关中市井', en: 'Ming–Qing Guanzhong Plains' },
      story: {
        zh: '“面条像裤带”，扯面摔打案板发出“biang biang”声响。滚油一泼，蒜香、辣香与陈醋香瞬间炸裂，一口豪迈直冲天灵盖。',
        en: '"Noodles like leather belts," named for the rhythmic slap on the wooden board. One ladle of smoking oil over garlic and chili erupts in unforgettable aroma.',
      },
      history: {
        zh: '关中八百里秦川盛产优质冬小麦，农忙时百姓图省事直接将醒好的面剂拉成宽厚长条入锅，浇上秦椒与热油便是顶饱一餐。民间还为其造出了五十余画的传奇汉字“𰻞”，口诀代代相传。',
        en: 'Born on the fertile wheat plains of Guanzhong, farmers slapped rested dough into hearty belt-wide ribbons for quick, filling meals, crowning them with Shaanxi chili and hot oil—and even inventing a legendary 58-stroke folk character for its name.',
      },
      influence: {
        zh: '凭借震撼视觉的宽面、传奇汉字与“滋啦”泼油的极致感官体验，油泼 Biangbiang 面如今在伦敦、纽约与东京的面馆大排长龙，成为西北面食出海的头号明星。',
        en: 'Famed for its belt-wide ribbons, mythical character, and dramatic sizzling oil finish, Biangbiang noodles draw queues from Xi\'an to London and New York as Northwest China\'s breakout star.',
      },
      flavorNotes: { zh: '宽韧弹牙 · 蒜辣醋香', en: 'Chewy belt noodles · Sizzled garlic, chili & vinegar' },
      homeTips: {
        zh: ['面剂刷油盖保鲜膜醒一小时，拉扯才不断', '粗细辣椒粉搭配蒜末葱花，层次最丰富', '菜籽油烧到微冒青烟立刻泼下，趁热拌匀'],
        en: ['Coat dough pieces in oil and rest 1 hour for effortless stretching', 'Stack coarse chili, garlic, and scallion so hot oil blooms every layer', 'Heat rapeseed oil until barely smoking, splash immediately, and toss'],
      },
    },
  },
  {
    id: 'big_plate_chicken',
    chapterId: 'ch6_northwest',
    category: 'famous_dish',
    name: { zh: '大盘鸡', en: 'Big Plate Chicken', pinyin: 'Dàpánjī' },
    cookware: 'wok',
    basePrice: 86,
    illustrationAsset: '/assets/dishes/big-plate-chicken.svg',
    realPhotoAsset: '/assets/photos/big-plate-chicken.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_and_beat', ingredient: 'chicken_potato_pepper', targetCount: 8, weight: 0.2,
        instruction: { zh: '斩切土鸡块，土豆切滚刀、青红椒切菱片', en: 'Chop chicken into hearty chunks with rolling-cut potatoes and bell peppers' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 11, idealCookSec: [6, 9], weight: 0.35,
        instruction: { zh: '炒糖色裹满鸡块，大火翻炒激出辛香', en: 'Caramelize sugar onto the chicken and toss fiercely with spices' },
      },
      {
        type: 'season',
        availableCondiments: ['pixian_douban', 'soy_sauce', 'sugar', 'chili_oil', 'sichuan_peppercorn', 'garlic_mash'],
        baseRequired: ['pixian_douban', 'soy_sauce', 'sugar'],
        idealGrams: [
          { condiment: 'pixian_douban', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 6, maxGrams: 12, stepGrams: 2 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 15, stepGrams: 5 },
          { condiment: 'sichuan_peppercorn', minGrams: 0, maxGrams: 8, stepGrams: 2 },
          { condiment: 'garlic_mash', minGrams: 5, maxGrams: 15, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_spicy',
            required: ['pixian_douban', 'soy_sauce', 'chili_oil'],
            minCounts: [{ condiment: 'chili_oil', count: 2 }],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'mild_spicy',
            required: ['pixian_douban', 'soy_sauce', 'sugar'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'extra_numbing',
            required: ['pixian_douban', 'sichuan_peppercorn'],
            minCounts: [{ condiment: 'sichuan_peppercorn', count: 2 }],
            gramOverrides: [{ condiment: 'sichuan_peppercorn', minGrams: 6, maxGrams: 10 }],
          },
          {
            modifier: 'extra_sauce',
            required: ['pixian_douban', 'soy_sauce'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
        ],
        instruction: { zh: '豆瓣酱、酱油与糖色齐下，焖出红亮浓汁', en: 'Layer bean paste, soy, and sugar for a rich mahogany braising gravy' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'scoop_topping', ingredient: 'wide_belt_noodles', weight: 0.2,
        bonusTapLabel: { zh: '加一份皮带面垫底', en: 'Extra belt noodles' },
        instruction: { zh: '大盘盛满鸡肉土豆，拌入吸汁皮带面', en: 'Pile onto a grand platter and tuck in wide belt noodles to soak up the sauce' },
      },
    ],
    postcard: {
      origin: { zh: '新疆沙湾 · 丝路公路名菜', en: 'Shawan, Xinjiang · Silk Road Highway Classic' },
      era: { zh: '1980年代 · 312国道', en: '1980s · Highway 312 Legend' },
      story: {
        zh: '诞生于新疆沙湾公路驿站的豪爽大菜，红亮微辣的土鸡与沙糯土豆堆成小山，最后拌进宽宽的皮带面，一盘够全桌欢呼。',
        en: 'Born at a highway stop in Shawan, Xinjiang: glossy spiced chicken and fluffy potatoes piled high over wide belt noodles—built for sharing around a lively table.',
      },
      history: {
        zh: '上世纪八十年代末，新疆沙湾县312国道旁的小饭馆为给南来北往的长途卡车司机端出实惠热菜，将整只土鸡配本地土豆、干辣椒与香料大火焖煮，用搪瓷大盘盛装再加皮带面，迅速沿丝绸之路风靡全国。',
        en: 'In the late 1980s along Highway 312 in Shawan, a roadside cook served long-haul truckers a whole braised chicken with local potatoes, dried chilies, and spices on a giant enamel platter—later adding wide noodles to mop up the rich gravy.',
      },
      influence: {
        zh: '大盘鸡融合了川湘辣香、西北豪气与新疆香料，短短几十年便晋升为当代国民聚餐名菜，“先吃鸡肉土豆，再拌皮带面”成为无数人难忘的欢聚记忆。',
        en: 'Fusing Sichuan chili, Xinjiang spices, and Northwest generosity, Big Plate Chicken became a modern national banquet favorite where everyone races for the gravy-soaked noodles at the bottom.',
      },
      flavorNotes: { zh: '辣香浓郁 · 薯糯面滑', en: 'Spiced mahogany gravy · Fluffy potato & belt noodles' },
      homeTips: {
        zh: ['冰糖小火炒到枣红起泡，立刻下鸡块上色', '倒入一罐啤酒替代清水焖煮，鸡肉更嫩香', '土豆最后十五分钟下锅，软糯起沙不碎烂'],
        en: ['Caramelize rock sugar to deep amber before tossing in chicken', 'Braise with beer instead of plain water for tender aromatic meat', 'Add potatoes in the final 15 minutes so they turn creamy without dissolving'],
      },
    },
  },
];

// packages/game-core/src/data/recipes.ch4.ts
import type { RecipeConfig } from '../schemas/recipe.schema';

export const CH4_RECIPES: RecipeConfig[] = [
  {
    id: 'har_gow',
    chapterId: 'ch4_canton',
    category: 'street_snack',
    name: { zh: '水晶虾饺', en: 'Crystal Shrimp Dumplings', pinyin: 'Shuǐjīng Xiājiǎo' },
    cookware: 'pot_steamer',
    basePrice: 54,
    illustrationAsset: '/assets/dishes/har-gow.svg',
    realPhotoAsset: '/assets/photos/har-gow.jpg',
    steps: [
      {
        type: 'spread', mode: 'roll_dough', targetLoops: 5, weight: 0.25,
        instruction: { zh: '将澄面揉拍成薄透如蝉翼的饺皮', en: 'Press wheat-starch dough into paper-thin translucent wrappers' },
      },
      {
        type: 'chop', mode: 'dice_soft', ingredient: 'shrimp_bamboo_shoot', targetCount: 6, weight: 0.2,
        instruction: { zh: '鲜虾轻拍切丁，拌入爽脆笋粒', en: 'Lightly smash and dice fresh shrimp with crisp bamboo shoots' },
      },
      {
        type: 'season',
        availableCondiments: ['salt', 'sugar', 'soy_sauce', 'chili_oil'],
        baseRequired: ['salt', 'sugar'],
        idealGrams: [
          { condiment: 'salt', minGrams: 2, maxGrams: 4, stepGrams: 1 },
          { condiment: 'sugar', minGrams: 2, maxGrams: 6, stepGrams: 2 },
          { condiment: 'soy_sauce', minGrams: 0, maxGrams: 10, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'savory_lover',
            required: ['salt', 'soy_sauce'],
            forbidden: ['sugar'],
          },
          {
            modifier: 'no_spicy',
            required: ['salt', 'sugar'],
            forbidden: ['chili_oil'],
          },
          {
            modifier: 'mild_spicy',
            required: ['salt', 'sugar', 'chili_oil'],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 5, maxGrams: 10 }],
          },
        ],
        instruction: { zh: '少盐微糖提鲜，蘸料随食客心意', en: 'Season lightly with salt and sugar; dip to the guest\'s taste' },
        weight: 0.2,
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [52, 78], perfectSpot: [61, 70], cycleSpeed: 1.15, idealCookSec: [6, 9], weight: 0.35,
        instruction: { zh: '猛火入竹笼蒸至晶莹剔透、虾红隐现', en: 'Steam fiercely in bamboo until crystal-clear with pink shrimp glowing inside' },
      },
    ],
    postcard: {
      origin: { zh: '广州 · 伍村与西关茶楼', en: 'Guangzhou · Wucun & Xiguan Teahouses' },
      era: { zh: '民国初年 · 广府早茶', en: 'Early 20th Century · Cantonese Dim Sum' },
      story: {
        zh: '“一盅两件”的广府早茶，虾饺稳坐四大天王头把交椅。十二道弯梳褶子裹住弹牙鲜虾，蒸熟后白里透红，是检验点心师傅功力的试金石。',
        en: 'Crown jewel of Cantonese "one pot, two dishes" morning tea. Twelve crescent pleats cradle bouncy shrimp behind a translucent skin—the ultimate test of a dim sum chef.',
      },
      history: {
        zh: '水晶虾饺发源于上世纪二三十年代广州郊外伍村河畔的小茶居，掌柜就地取材以鲜活河虾配猪肉、笋丁入馅。后来西关茶楼名厨改用澄面与生粉烫制饺皮，蒸出半透明如水晶的质感，并定型出“弯梳十三褶”的经典造型。',
        en: 'Born in the 1920s–30s at a riverside teahouse in Wucun outside Guangzhou, har gow began with fresh river shrimp, pork, and bamboo shoots. Xiguan dim sum masters later perfected scalded wheat-starch wrappers that turn glassy when steamed, folding them into iconic thirteen-pleat crescents.',
      },
      influence: {
        zh: '作为广式点心“四大天王”之首，水晶虾饺随粤籍华侨传遍香港、旧金山、伦敦与悉尼的唐人街茶楼，成为全球食客认识“Dim Sum”早茶文化的第一口鲜甜记忆。',
        en: 'Leading the "Four Heavenly Kings" of Cantonese dim sum, har gow traveled with Cantonese diaspora to Hong Kong, San Francisco, London, and Sydney, becoming the world\'s signature first bite of yum cha culture.',
      },
      flavorNotes: { zh: '皮薄晶莹 · 虾肉爽弹', en: 'Translucent wrapper · Snappy sweet shrimp' },
      homeTips: {
        zh: ['澄面配少量玉米淀粉，用滚水烫面才透亮', '虾仁轻拍不断丝，口感比剁碎更弹牙', '水开大火蒸六分钟，久蒸外皮易塌'],
        en: ['Scald wheat starch and a touch of cornstarch with boiling water for clarity', 'Lightly smash shrimp rather than mincing for a snappy bite', 'Steam over roaring boil for 6 minutes—oversteaming softens the pleats'],
      },
    },
  },
  {
    id: 'beef_ho_fun',
    chapterId: 'ch4_canton',
    category: 'famous_dish',
    name: { zh: '干炒牛河', en: 'Dry-Fried Beef Ho Fun', pinyin: 'Gānchǎo Niúhé' },
    cookware: 'wok',
    basePrice: 68,
    illustrationAsset: '/assets/dishes/beef-ho-fun.svg',
    realPhotoAsset: '/assets/photos/beef-ho-fun.jpg',
    steps: [
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'beef_and_chives', targetCount: 6, weight: 0.2,
        instruction: { zh: '逆纹薄切嫩牛肉，韭黄银芽齐备', en: 'Slice beef thinly against the grain with yellow chives and bean sprouts' },
      },
      {
        type: 'stir_fry', mode: 'wok_toss', targetProgress: 100, durationSec: 10, idealCookSec: [5, 8], weight: 0.45,
        instruction: { zh: '猛火快抛铁镬，炒出干爽不腻的“镬气”', en: 'Toss hard over blazing heat for dry, smoky wok hei without broken noodles' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'sugar', 'salt', 'scallion_cilantro', 'chili_oil'],
        baseRequired: ['soy_sauce', 'scallion_cilantro'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 0, maxGrams: 6, stepGrams: 2 },
          { condiment: 'salt', minGrams: 0, maxGrams: 3, stepGrams: 1 },
          { condiment: 'scallion_cilantro', minGrams: 10, maxGrams: 20, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 20, maxGrams: 30 }],
          },
          {
            modifier: 'mild_spicy',
            required: ['soy_sauce', 'chili_oil'],
            gramOverrides: [{ condiment: 'chili_oil', minGrams: 5, maxGrams: 10 }],
          },
          {
            modifier: 'no_spicy',
            required: ['soy_sauce', 'scallion_cilantro'],
            forbidden: ['chili_oil'],
          },
        ],
        instruction: { zh: '生抽老抽沿锅边淋入上色，葱段提香', en: 'Splash soy along the hot wok rim for mahogany sheen and toss with scallions' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'sprinkle', ingredient: 'toasted_sesame', weight: 0.1,
        bonusTapLabel: { zh: '多撒白芝麻', en: 'Extra sesame' },
        instruction: { zh: '撒熟白芝麻，干爽油亮立刻出锅', en: 'Dust with toasted white sesame and plate piping hot' },
      },
    ],
    postcard: {
      origin: { zh: '广州 · 沙河镇与大排档', en: 'Guangzhou · Shahe & Dai Pai Dong' },
      era: { zh: '清末民国 · 广府镬气', en: 'Late Qing–Republican Era' },
      story: {
        zh: '粤菜行内考厨师，头一道就是干炒牛河：河粉不断不糊、盘底不见残油、每根都均匀挂上焦糖酱色，这才是真镬气。',
        en: 'In Cantonese kitchens, dry-fried beef ho fun is the chef\'s entrance exam: unbroken ribbons, zero oil pooled at the bottom, and smoky soy caramel on every strand.',
      },
      history: {
        zh: '沙河粉始于清代广州白云山麓的沙河镇，相传以山泉磨米蒸成薄韧粉皮。抗战前后的广州夜市大排档，厨师为省芡汁发明了旺火猛抛的“干炒”法，配嫩牛肉、银芽与韭黄，一举成为岭南夜宵的镇店绝活。',
        en: 'Shahe rice noodles originated in Qing-era Shahe village at the foot of Baiyun Mountain, stone-milled with spring water. In 1930s–40s Guangzhou street stalls, chefs skipped wet starch gravy and invented blazing dry-tossing with beef, sprouts, and yellow chives—creating a Canton night-market legend.',
      },
      influence: {
        zh: '干炒牛河不仅是港粤茶餐厅与大排档的点单常青树，更让“Wok Hei（镬气）”一词走进全球美食词典，成为海外中餐馆衡量中式猛火炒功的黄金标尺。',
        en: 'A perennial star of Cantonese cha chaan tengs and dai pai dongs, beef ho fun popularized the term "wok hei" in global gastronomy and remains the benchmark of high-heat Chinese stir-frying worldwide.',
      },
      flavorNotes: { zh: '焦香镬气 · 河粉爽滑', en: 'Smoky wok hei · Silky seared rice noodles' },
      homeTips: {
        zh: ['河粉先抖散，全程少用铲翻、多靠晃锅', '酱油从热锅边淋入，激出焦糖酱香', '豆芽和韭黄最后十秒下锅，保持脆嫩'],
        en: ['Loosen rice noodles first and toss rather than stir so they stay whole', 'Pour soy sauce down the scorching wok rim for smoky caramel aroma', 'Add sprouts and chives in the final ten seconds to keep them crisp'],
      },
    },
  },
  {
    id: 'rice_noodle_roll',
    chapterId: 'ch4_canton',
    category: 'street_snack',
    name: { zh: '广式布拉肠粉', en: 'Cantonese Rice Noodle Rolls', pinyin: 'Guǎngshì Bùlā Chángfěn' },
    cookware: 'griddle',
    basePrice: 52,
    illustrationAsset: '/assets/dishes/rice-noodle-roll.svg',
    realPhotoAsset: '/assets/photos/rice-noodle-roll.jpg',
    steps: [
      {
        type: 'spread', mode: 'crepe_circle', targetLoops: 5, weight: 0.3,
        instruction: { zh: '将陈米浆均匀淋在蒸布上铺成薄层', en: 'Pour aged-rice batter evenly onto the steaming cloth in a silky sheet' },
      },
      {
        type: 'steam', mode: 'high_steam', sweetSpot: [50, 78], perfectSpot: [60, 70], cycleSpeed: 1.2, idealCookSec: [5, 8], weight: 0.3,
        instruction: { zh: '猛火蒸至粉皮鼓泡，趁热拉起', en: 'Steam on high until the sheet billows with bubbles, then lift hot' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'sugar', 'scallion_cilantro', 'chili_oil'],
        baseRequired: ['soy_sauce', 'sugar'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 4, maxGrams: 8, stepGrams: 2 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce', 'sugar'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'sweet_tooth',
            required: ['soy_sauce', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 8, maxGrams: 14 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
          {
            modifier: 'no_spicy',
            required: ['soy_sauce', 'sugar'],
            forbidden: ['chili_oil'],
          },
        ],
        instruction: { zh: '浇上微甜秘制豉油与葱花', en: 'Spoon on sweet-savory seasoned soy sauce and scallions' },
        weight: 0.2,
      },
      {
        type: 'garnish', mode: 'roll_wrap', ingredient: 'rice_roll', weight: 0.2,
        instruction: { zh: '轻刮卷起如白玉，淋油出碟', en: 'Scrape and roll into glossy jade ribbons' },
      },
    ],
    postcard: {
      origin: { zh: '广州 · 西关老街早点', en: 'Guangzhou · Xiguan Morning Stalls' },
      era: { zh: '清末民初 · 岭南米食', en: 'Late Qing–Republican Lingnan' },
      story: {
        zh: '西关清晨的蒸汽从骑楼飘出，一勺石磨米浆铺在棉布上，三十秒拉出一碟白如雪、薄如纸、滑如丝的布拉肠粉。',
        en: 'Morning steam curls out from Xiguan arcades: one ladle of stone-milled rice batter over cotton cloth turns in thirty seconds into snow-white, silk-smooth rolls.',
      },
      history: {
        zh: '肠粉源自广东罗定与广州西关一带的传统蒸米皮，20世纪三四十年代广州老字号首创棉布抽屉蒸法——“布拉肠”，因棉布透气吸走多余水汽，粉皮尤为爽韧柔滑，卷入叉烧、鲜虾或牛肉再淋甜豉油，风靡珠三角。',
        en: 'Descended from traditional steamed rice sheets of Luoding and Xiguan, cloth-pulled cheung fun was perfected in 1930s–40s Guangzhou. Breathable cotton wicks excess moisture so the noodle stays gossamer yet springy, folded around shrimp, beef, or char siu and bathed in sweet soy.',
      },
      influence: {
        zh: '从西关街巷五元一碟的铁皮摊，到星级粤菜酒楼的招牌早茶，布拉肠粉承载了岭南人一天的温柔开端，也是粤港饮食文化中最具亲和力的国民米食。',
        en: 'From humble neighborhood stalls to grand Cantonese tea palaces, cloth-steamed rice rolls mark the gentle start of every Lingnan morning and stand as one of Cantonese cuisine\'s most beloved comfort foods.',
      },
      flavorNotes: { zh: '米香爽滑 · 甜豉油鲜', en: 'Silky rice aroma · Sweet seasoned soy' },
      homeTips: {
        zh: ['粘米粉加少许澄面与粟粉，粉皮柔韧不断', '蒸盘刷薄油，米浆只铺薄薄一层', '豉油加冰糖、葱姜煮开过滤，鲜甜不死咸'],
        en: ['Blend rice flour with a pinch of wheat and corn starch for elasticity', 'Brush the tray lightly and pour a paper-thin layer of batter', 'Simmer soy sauce with rock sugar and scallion-ginger for a sweet glaze'],
      },
    },
  },
  {
    id: 'char_siu_claypot',
    chapterId: 'ch4_canton',
    category: 'famous_dish',
    name: { zh: '蜜汁叉烧煲仔饭', en: 'Char Siu Clay Pot Rice', pinyin: 'Mìzhī Chāshāo Bāozǎifàn' },
    cookware: 'pot_steamer',
    basePrice: 74,
    illustrationAsset: '/assets/dishes/char-siu-claypot.svg',
    realPhotoAsset: '/assets/photos/char-siu-claypot.jpg',
    steps: [
      {
        type: 'steam', mode: 'roast_glaze', sweetSpot: [52, 78], perfectSpot: [62, 71], cycleSpeed: 1.1, idealCookSec: [7, 10], weight: 0.35,
        instruction: { zh: '瓦煲转火焖出金黄焦香锅巴，切忌糊底', en: 'Rotate the clay pot over flame for golden crispy rice crust without scorching' },
      },
      {
        type: 'chop', mode: 'slice_precision', ingredient: 'char_siu_pork', targetCount: 6, weight: 0.2,
        instruction: { zh: '厚切油润蜜汁叉烧，整齐码满米面', en: 'Slice glistening honey char siu thick and fan across the rice' },
      },
      {
        type: 'season',
        availableCondiments: ['soy_sauce', 'sugar', 'scallion_cilantro', 'chili_oil'],
        baseRequired: ['soy_sauce', 'sugar'],
        idealGrams: [
          { condiment: 'soy_sauce', minGrams: 15, maxGrams: 25, stepGrams: 5 },
          { condiment: 'sugar', minGrams: 4, maxGrams: 10, stepGrams: 2 },
          { condiment: 'scallion_cilantro', minGrams: 5, maxGrams: 15, stepGrams: 5 },
          { condiment: 'chili_oil', minGrams: 0, maxGrams: 10, stepGrams: 5 },
        ],
        modifierRules: [
          {
            modifier: 'extra_sauce',
            required: ['soy_sauce', 'sugar'],
            minCounts: [{ condiment: 'soy_sauce', count: 2 }],
            gramOverrides: [{ condiment: 'soy_sauce', minGrams: 25, maxGrams: 35 }],
          },
          {
            modifier: 'sweet_tooth',
            required: ['soy_sauce', 'sugar'],
            gramOverrides: [{ condiment: 'sugar', minGrams: 10, maxGrams: 16 }],
          },
          {
            modifier: 'extra_scallion',
            required: ['soy_sauce', 'scallion_cilantro'],
            minCounts: [{ condiment: 'scallion_cilantro', count: 2 }],
            gramOverrides: [{ condiment: 'scallion_cilantro', minGrams: 15, maxGrams: 25 }],
          },
        ],
        instruction: { zh: '沿煲边浇入秘制甜豉油，焖出“滋啦”声', en: 'Pour seasoned sweet soy around the sizzling clay rim' },
        weight: 0.25,
      },
      {
        type: 'garnish', mode: 'pour_hot', ingredient: 'claypot_soy_glaze', weight: 0.2,
        bonusTapLabel: { zh: '多淋一圈豉油', en: 'Extra soy drizzle' },
        instruction: { zh: '揭盖淋豉油拌开锅巴，肉香米香四溢', en: 'Lift the lid, drizzle glaze, and toss the crackling golden crust' },
      },
    ],
    postcard: {
      origin: { zh: '广州 · 骑楼夜宵砂煲', en: 'Guangzhou · Arcade Clay-Pot Nights' },
      era: { zh: '清末广府市井', en: 'Late Qing Cantonese Street Era' },
      story: {
        zh: '秋风起，砂煲响。丝苗米吸满叉烧蜜汁与猪油，揭盖沿煲边淋一圈滚烫甜豉油，“滋啦”一声里，底部的焦黄锅巴才是老广的心头好。',
        en: 'When autumn winds blow, clay pots sing. Slender rice drinks in honeyed char siu juices; one sizzling ring of sweet soy reveals the crackling golden crust locals treasure most.',
      },
      history: {
        zh: '瓦煲焖饭古称“御黄王母饭”，岭南匠人善用透气保温的粗陶瓦煲，以丝苗米慢火生焖，待水汽收干即铺上广式蜜汁叉烧或腊味，利用余温让肉脂渗入米粒，再斜转煲身烤出脆而不焦的“饭焦”。',
        en: 'Rooted in ancient clay-pot rice traditions, Cantonese cooks harnessed porous earthenware to cook slender Simiao rice from raw over charcoal, topping it with honey-glazed char siu just as the water recedes so rich drippings perfume every grain above a crisp scorched base.',
      },
      influence: {
        zh: '煲仔饭将粤式烧腊与米饭艺术融为一体，每逢秋冬便成为广深港街头排队最长的暖胃风景，也启发了海内外无数砂锅焖饭与焦香锅巴料理。',
        en: 'Uniting Cantonese roast-meat mastery with earthenware rice craft, clay pot rice draws the longest autumn queues across Guangzhou and Hong Kong and inspires sizzling rice bowls worldwide.',
      },
      flavorNotes: { zh: '蜜汁焦香 · 锅巴酥脆', en: 'Honeyed char siu · Crackling golden crust' },
      homeTips: {
        zh: ['丝苗米提前浸泡三十分钟，受热更均匀', '煲底抹一层薄油，锅巴金黄不粘底', '豉油最后沿滚烫煲壁淋入，焖一分钟再拌'],
        en: ['Soak slender rice 30 minutes so grains cook evenly', 'Oil the pot base lightly for a golden, non-stick crust', 'Pour soy down the hot pot wall and rest 1 minute before mixing'],
      },
    },
  },
];

// packages/game-core/src/data/levels.ts
import type { LevelConfig } from '../schemas/level.schema';

export const LEVELS: LevelConfig[] = [
  // ───────────── 第一章：京津胡同 · 皇城烟火 ─────────────
  {
    levelId: 1,
    chapterId: 'ch1_beijing',
    title: { zh: '胡同口的第一张煎饼', en: 'First Crepe at the Hutong Gate' },
    subtitle: { zh: '清晨六点，餐车开张，摊一张香喷喷的煎饼果子', en: '6 a.m., the cart opens — spread your first jianbing' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'jianbing',
        dialogue: { zh: '小伙子，来套煎饼果子！遛完鸟就馋这一口儿。', en: 'One jianbing, kid! After walking my birds, this is all I crave.' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'jianbing',
        modifier: 'extra_scallion',
        dialogue: { zh: '你好！听说这是北京早餐之王？葱花香菜多多的，谢谢！', en: 'Ni hao! The king of Beijing breakfast, right? Loads of scallion and cilantro, please!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'jianbing',
        modifier: 'no_spicy',
        dialogue: { zh: '阿姨…啊不，老板！一会儿要考试，千万别放辣！', en: 'Boss! I have an exam soon — absolutely no chili, please!' },
      },
    ],
    firstClearCoins: 50,
  },
  {
    levelId: 2,
    chapterId: 'ch1_beijing',
    title: { zh: '甜咸之争', en: 'The Sweet-vs-Savory Showdown' },
    subtitle: { zh: '国民第一菜番茄炒蛋登场，甜党咸党吵翻天', en: 'Tomato & egg arrives — sweet and savory camps collide' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'tomato_egg',
        dialogue: { zh: '想妈妈做的味道了，来一份番茄炒蛋盖饭！', en: 'Missing mom’s cooking — one tomato & egg over rice!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'tomato_egg',
        modifier: 'sweet_tooth',
        dialogue: { zh: '我听说可以放糖？Sugar in eggs? 我要试试甜口的！', en: 'Sugar in eggs? Sounds wild — I want the sweet version!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'tomato_egg',
        modifier: 'savory_lover',
        dialogue: { zh: '番茄炒蛋放糖？胡闹！给我只搁盐，咸口儿的！', en: 'Sugar? Nonsense! Salt only — savory, the proper way!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'jianbing',
        modifier: 'extra_sauce',
        dialogue: { zh: '家人们看好了！老板，甜面酱给我刷厚厚的，镜头要拍拉丝！', en: 'Fam, watch this! Boss, slather on the sweet bean sauce — camera’s rolling!' },
      },
    ],
    firstClearCoins: 70,
  },
  {
    levelId: 3,
    chapterId: 'ch1_beijing',
    title: { zh: '琥珀糖壳脆生生', en: 'Glass-Crisp Amber Candy' },
    subtitle: { zh: '熬一锅冰糖液，裹出咔嚓作响的冰糖葫芦', en: 'Simmer rock-sugar syrup for crackling tanghulu' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'tanghulu',
        dialogue: { zh: '冰糖葫芦！小时候逛庙会必买，酸酸甜甜就是我~', en: 'Tanghulu! A must at every temple fair when I was little!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'tanghulu',
        modifier: 'crispy_glaze',
        dialogue: { zh: '我要那种一咬“咔嚓”的玻璃脆壳，ASMR 素材就靠你了！', en: 'I need that glass-crisp “crack” — my ASMR clip depends on you!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'tomato_egg',
        modifier: 'high_wok_hei',
        dialogue: { zh: '火给我开大点儿！炒菜没锅气，那叫炖菜。', en: 'Crank the fire! Stir-fry without wok hei is just stew.' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'jianbing',
        modifier: 'mild_spicy',
        dialogue: { zh: '昨天的煎饼太好吃了！今天我想挑战一点点辣，a little bit!', en: 'Yesterday’s jianbing was amazing! Today, a little bit of chili, please!' },
      },
    ],
    firstClearCoins: 100,
  },
  {
    levelId: 4,
    chapterId: 'ch1_beijing',
    title: { zh: '挂炉烤鸭压轴场', en: 'Peking Duck Grand Finale' },
    subtitle: { zh: '枣红出炉、片出柳叶片，卷起京城的排面', en: 'Roast it ruby-red, slice it thin, roll up the capital’s pride' },
    orders: [
      {
        customerId: 'backpacker_leo',
        recipeId: 'peking_duck',
        dialogue: { zh: '来北京不吃烤鸭等于没来！教我怎么卷饼好吗？', en: 'You haven’t been to Beijing without Peking duck! Teach me to roll it?' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'peking_duck',
        modifier: 'extra_sauce',
        dialogue: { zh: '甜面酱多抹点儿，鸭皮蘸酱才叫享受。', en: 'More sweet bean sauce — crispy skin dipped in sauce is pure bliss.' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'peking_duck',
        modifier: 'crispy_glaze',
        dialogue: { zh: '鸭皮要烤到油亮酥脆，给我一个封面级的特写！', en: 'Roast the skin glossy and crisp — I need a thumbnail-worthy close-up!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'tanghulu',
        modifier: 'crispy_glaze',
        dialogue: { zh: '饭后来串糖葫芦解腻，糖壳要脆脆的哦！', en: 'A tanghulu to cut the grease — make the shell extra crispy!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'tomato_egg',
        modifier: 'extra_scallion',
        dialogue: { zh: '我从长沙来打卡北方家常菜，葱花多撒点更香！', en: 'Visiting from Changsha for northern home cooking — extra scallions!' },
      },
    ],
    firstClearCoins: 120,
  },

  // ───────────── 第二章：巴蜀百味 · 锦官夜市 ─────────────
  {
    levelId: 5,
    chapterId: 'ch2_sichuan',
    title: { zh: '麻辣烫嘴的豆腐', en: 'Tofu That Tingles' },
    subtitle: { zh: '郫县豆瓣配汉源花椒，慢推锅铲不碎豆腐', en: 'Pixian bean paste, Hanyuan peppercorn — push gently, keep tofu whole' },
    orders: [
      {
        customerId: 'spicy_duoduo',
        recipeId: 'mapo_tofu',
        dialogue: { zh: '巴适得板！来份麻婆豆腐，配三碗米饭！', en: 'Bashi! One mapo tofu and three bowls of rice!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'mapo_tofu',
        modifier: 'extra_numbing',
        dialogue: { zh: '花椒再多抓一把，我要麻到嘴巴打颤颤！', en: 'Another fistful of peppercorn — I want my lips buzzing!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'mapo_tofu',
        modifier: 'mild_spicy',
        dialogue: { zh: '我的舌头还是新手……微辣，拜托拜托！', en: 'My tongue is still a rookie… mild, please, I beg you!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'peking_duck',
        modifier: 'extra_scallion',
        dialogue: { zh: '跟着孙子来成都旅游，还是想念北京烤鸭，葱丝多来点儿！', en: 'Touring Chengdu with my grandson, but I miss Peking duck — extra scallion!' },
      },
    ],
    firstClearCoins: 150,
  },
  {
    levelId: 6,
    chapterId: 'ch2_sichuan',
    title: { zh: '一碗担担面的江湖', en: 'The Dandan Noodle Code' },
    subtitle: { zh: '先调红油麻酱碗底，再盖酥香肉臊', en: 'Build the chili-sesame base, then crown it with crispy pork' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'dandan_noodles',
        dialogue: { zh: '夜自习下课饿扁了，二两担担面！', en: 'Starving after night study — two liang of dandan noodles!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'dandan_noodles',
        modifier: 'extra_vinegar',
        dialogue: { zh: '醋多放点，酸香开胃，吃面才够劲！', en: 'Extra vinegar — that tangy kick is what makes noodles sing!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'dandan_noodles',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '肉臊给我堆成小山！这一镜要拍出满满诚意！', en: 'Pile the pork topping into a mountain — this shot needs to scream generosity!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'mapo_tofu',
        modifier: 'extra_spicy',
        dialogue: { zh: '麻婆豆腐特辣！红油不够我可要掀摊子咯~', en: 'Mapo tofu, extra hot! Skimp on chili oil and I’ll flip the table~' },
      },
    ],
    firstClearCoins: 170,
  },
  {
    levelId: 7,
    chapterId: 'ch2_sichuan',
    title: { zh: '猛火颠勺宫保鸡', en: 'Wok-Tossed Kung Pao' },
    subtitle: { zh: '糖醋微辣荔枝口，猛火颠出金色祥云锅气', en: 'Lychee-style sweet-sour heat — toss high for golden wok hei' },
    orders: [
      {
        customerId: 'backpacker_leo',
        recipeId: 'kung_pao_chicken',
        dialogue: { zh: '在伦敦吃过 Kung Pao，今天要尝正宗的！', en: 'Had Kung Pao in London — today I want the real thing!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'kung_pao_chicken',
        modifier: 'high_wok_hei',
        dialogue: { zh: '宫保鸡丁就讲究个锅气，火候不到可不成！', en: 'Kung Pao lives and dies by wok hei — don’t you dare go easy on the fire!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'kung_pao_chicken',
        modifier: 'sweet_tooth',
        dialogue: { zh: '我是甜口星人，糖多一点点嘛~', en: 'I’m from Planet Sweet Tooth — a little more sugar, pretty please~' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'dandan_noodles',
        modifier: 'no_spicy',
        dialogue: { zh: '昨晚辣到失眠……担担面能不放辣吗？', en: 'The chili kept me up all night… can I get dandan with no spice?' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'mapo_tofu',
        modifier: 'extra_numbing',
        dialogue: { zh: '再来一份麻婆，麻度拉满，这才叫成都夜宵！', en: 'Another mapo, max numbing — that’s a proper Chengdu midnight snack!' },
      },
    ],
    firstClearCoins: 200,
  },
  {
    levelId: 8,
    chapterId: 'ch2_sichuan',
    title: { zh: '解辣神器红糖糍粑', en: 'Brown-Sugar Ciba to the Rescue' },
    subtitle: { zh: '糯米条煎至鼓泡金黄，淋上浓稠红糖浆', en: 'Sear rice cakes golden and puffy, drench in brown-sugar syrup' },
    orders: [
      {
        customerId: 'backpacker_leo',
        recipeId: 'brown_sugar_ciba',
        dialogue: { zh: '救命，嘴巴着火了！听说红糖糍粑能灭火？', en: 'Help, my mouth is on fire! I heard brown-sugar ciba puts it out?' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'brown_sugar_ciba',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '红糖浆和黄豆粉都多多的，甜到心里去！', en: 'Extra syrup and soybean powder — sweetness straight to the heart!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'brown_sugar_ciba',
        modifier: 'crispy_glaze',
        dialogue: { zh: '外壳要煎得金黄酥脆，咬下去“咔滋”一声那种！', en: 'Sear the shell golden and crisp — I want that audible crunch!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'kung_pao_chicken',
        modifier: 'mild_spicy',
        dialogue: { zh: '宫保鸡丁来个微辣，我要细品糖醋的层次。', en: 'Kung Pao, mild — I want to taste every layer of sweet and sour.' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'dandan_noodles',
        modifier: 'extra_numbing',
        dialogue: { zh: '担担面加花椒面儿，麻香才是灵魂！', en: 'Dandan with ground peppercorn — the numbing aroma is its soul!' },
      },
    ],
    firstClearCoins: 220,
  },

  // ───────────── 第三章：潇湘火辣 · 星城夜宵 ─────────────
  {
    levelId: 9,
    chapterId: 'ch3_hunan',
    title: { zh: '下饭王辣椒炒肉', en: 'The Rice-Killer Chili Pork' },
    subtitle: { zh: '螺丝椒煸出虎皮纹，浏阳豆豉猛火攒镬气', en: 'Blister the peppers, add Liuyang black beans, roar the wok' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'chili_pork_stir_fry',
        dialogue: { zh: '欢迎来长沙！先上一份辣椒炒肉，饭要多！', en: 'Welcome to Changsha! Chili pork first — and lots of rice!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'chili_pork_stir_fry',
        modifier: 'high_wok_hei',
        dialogue: { zh: '湘菜也得有锅气，火苗子窜起来我才信你！', en: 'Hunan food needs wok hei too — show me those flames!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'chili_pork_stir_fry',
        modifier: 'extra_spicy',
        dialogue: { zh: '川妹子来踢馆咯！剁椒加倍，看谁更辣！', en: 'A Sichuan girl crashing your kitchen! Double chili — let’s see who’s hotter!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'brown_sugar_ciba',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '先备一份红糖糍粑，等会儿肯定要解辣！', en: 'Prepping a brown-sugar ciba — I’ll definitely need it to cool down!' },
      },
    ],
    firstClearCoins: 260,
  },
  {
    levelId: 10,
    chapterId: 'ch3_hunan',
    title: { zh: '闻着臭吃着香', en: 'Smells Wild, Tastes Divine' },
    subtitle: { zh: '墨黑臭豆腐炸至鼓泡，逐个戳孔灌蒜蓉剁椒汤', en: 'Fry it puffy, poke every hole, flood with garlic-chili broth' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'stinky_tofu',
        dialogue: { zh: '火宫殿的臭豆腐，长沙人从小吃到大！', en: 'Huogongdian stinky tofu — every Changsha kid grows up on it!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'stinky_tofu',
        modifier: 'extra_vinegar',
        dialogue: { zh: '老铁们，挑战闻臭吃香！醋多加点帮我壮胆！', en: 'Challenge time: smell it, eat it! Extra vinegar for courage!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'stinky_tofu',
        modifier: 'no_spicy',
        dialogue: { zh: '这个味道…好特别！先不要辣，让我一步一步来。', en: 'That smell… so unique! No chili yet — one step at a time.' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'chili_pork_stir_fry',
        modifier: 'mild_spicy',
        dialogue: { zh: '辣椒炒肉我也想吃，微辣就好，嘴已经肿了……', en: 'I want chili pork too — mild, please, my lips are already swollen…' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'kung_pao_chicken',
        modifier: 'extra_vinegar',
        dialogue: { zh: '想家了，来份宫保鸡丁，醋多点更开胃！', en: 'Homesick — one Kung Pao, extra vinegar to wake up my appetite!' },
      },
    ],
    firstClearCoins: 290,
  },
  {
    levelId: 11,
    chapterId: 'ch3_hunan',
    title: { zh: '桂花香里糖油粑粑', en: 'Osmanthus-Scented Tangyou Baba' },
    subtitle: { zh: '揉圆糯米团，糖浆慢推挂满红亮包浆', en: 'Roll rice dough, push gently till a glossy caramel coat forms' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'tangyou_baba',
        dialogue: { zh: '街口那家糖油粑粑排长队，你能做得更好吗？', en: 'The corner stall has a huge line for tangyou baba — can you beat it?' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'tangyou_baba',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '桂花多撒一点，香香甜甜才是幸福的味道！', en: 'Extra osmanthus — fragrant and sweet is what happiness tastes like!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'tangyou_baba',
        dialogue: { zh: '牙口不好，就爱这软糯的，给我来几个。', en: 'My teeth aren’t what they were — soft and chewy suits me fine.' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'stinky_tofu',
        modifier: 'extra_spicy',
        dialogue: { zh: '臭豆腐加满剁椒！湘辣川辣今天一决高下！', en: 'Stinky tofu loaded with chili! Hunan heat vs Sichuan heat — tonight we settle it!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'chili_pork_stir_fry',
        modifier: 'extra_sauce',
        dialogue: { zh: '酱油多点上色，红亮亮的才好看又下饭！', en: 'More soy for that glossy color — looks great, eats even better!' },
      },
    ],
    firstClearCoins: 320,
  },
  {
    levelId: 12,
    chapterId: 'ch3_hunan',
    title: { zh: '双色剁椒鱼头压轴', en: 'Two-Color Chili Fish Head Finale' },
    subtitle: { zh: '红黄双椒鸳鸯铺，猛火蒸透泼热油“滋啦”激香', en: 'Red & yellow chili, fierce steam, then a sizzling hot-oil splash' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'chopped_chili_fish_head',
        dialogue: { zh: '湘菜压轴就是它！鱼头吃完，汤汁还要拌面！', en: 'The crown of Hunan cuisine! And save the juices for noodles!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'chopped_chili_fish_head',
        modifier: 'extra_spicy',
        dialogue: { zh: '红剁椒铺满满！辣到冒汗才算服气！', en: 'Cover it in red chili! I won’t bow until I’m sweating!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'chopped_chili_fish_head',
        modifier: 'mild_spicy',
        dialogue: { zh: '最后一站啦！我要只放黄贡椒的温柔版，记录这次旅行。', en: 'Final stop! The gentle yellow-chili-only version to remember this trip.' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'chopped_chili_fish_head',
        modifier: 'crispy_glaze',
        dialogue: { zh: '火候卡在完美那一秒，鱼肉嫩到筷子一碰就散！', en: 'Nail the steam to the perfect second — fish so tender it falls apart!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'chili_pork_stir_fry',
        modifier: 'high_wok_hei',
        dialogue: { zh: '吃了一圈，最后再来盘有锅气的辣椒炒肉送行！', en: 'After the whole tour, send me off with a fiery wok-hei chili pork!' },
      },
    ],
    firstClearCoins: 380,
  },
];

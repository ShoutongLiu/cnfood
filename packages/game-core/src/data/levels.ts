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

  // ───────────── 第四章：岭南早茶 · 西关骑楼 ─────────────
  {
    levelId: 13,
    chapterId: 'ch4_canton',
    title: { zh: '西关早茶第一笼', en: 'First Bamboo Basket in Xiguan' },
    subtitle: { zh: '澄面擀出蝉翼皮，猛火蒸透晶莹水晶虾饺', en: 'Press translucent wrappers and steam glistening har gow' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'har_gow',
        dialogue: { zh: '早啊老板！来一笼水晶虾饺，配壶普洱最舒坦。', en: 'Morning, boss! One basket of har gow with Pu\'er tea is pure comfort.' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'har_gow',
        modifier: 'no_spicy',
        dialogue: { zh: '终于逃离湖南的辣啦！虾饺原味清鲜，不要辣哦！', en: 'Finally survived Hunan heat! Keep the har gow pure and spice-free!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'har_gow',
        modifier: 'savory_lover',
        dialogue: { zh: '我偏爱咸鲜口，不用加糖，点一点豉油就好~', en: 'I prefer it savory — skip the sugar and just add a touch of soy~' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'har_gow',
        modifier: 'mild_spicy',
        dialogue: { zh: '广式早茶真雅致！给我配一丢丢辣油蘸着吃吧！', en: 'Dim sum is so refined! Just a tiny drop of chili oil on the side, please!' },
      },
    ],
    firstClearCoins: 410,
  },
  {
    levelId: 14,
    chapterId: 'ch4_canton',
    title: { zh: '猛火铁镬干炒牛河', en: 'Blazing Wok Beef Ho Fun' },
    subtitle: { zh: '河粉不断不腻油，铁镬猛抛炒出广府真镬气', en: 'Keep every ribbon unbroken and toss hard for authentic wok hei' },
    orders: [
      {
        customerId: 'vlogger_jay',
        recipeId: 'beef_ho_fun',
        dialogue: { zh: '老铁们！今天考考老板的粤菜基本功——干炒牛河！', en: 'Fam! Putting the chef\'s Cantonese wok skills to the test — beef ho fun!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'beef_ho_fun',
        modifier: 'high_wok_hei',
        dialogue: { zh: '牛河没有镬气就白炒了，猛火给我抛起来！', en: 'Beef ho fun without wok hei is pointless — crank the fire and toss!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'beef_ho_fun',
        modifier: 'extra_sauce',
        dialogue: { zh: '老抽生抽多淋一点，河粉酱色浓浓的才诱人！', en: 'Extra soy sauce — I love my rice noodles deeply glazed!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'har_gow',
        modifier: 'no_spicy',
        dialogue: { zh: '再来一笼水晶虾饺打包带走，还是原味不辣！', en: 'One more basket of har gow to go — mild and pure again!' },
      },
    ],
    firstClearCoins: 440,
  },
  {
    levelId: 15,
    chapterId: 'ch4_canton',
    title: { zh: '骑楼清晨布拉肠', en: 'Dawn Cloth-Steamed Rice Rolls' },
    subtitle: { zh: '石磨米浆铺棉布，三十秒拉出丝滑广式肠粉', en: 'Pour rice batter on cotton cloth and pull silky rolls in thirty seconds' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'rice_noodle_roll',
        dialogue: { zh: '隔着骑楼就闻到米香啦，来碟热乎乎的布拉肠粉！', en: 'Smelled the rice steam down the arcade — one plate of fresh rice rolls!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'rice_noodle_roll',
        modifier: 'sweet_tooth',
        dialogue: { zh: '广式甜豉油太神奇了！帮我调得更甜润一点好吗？', en: 'Cantonese sweet soy is magic! Make the glaze a little sweeter, please!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'rice_noodle_roll',
        modifier: 'extra_scallion',
        dialogue: { zh: '葱花多撒点，白玉肠粉配翠绿葱花，镜头绝美！', en: 'Extra scallions — jade green on snow-white rolls looks unreal on camera!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'beef_ho_fun',
        modifier: 'mild_spicy',
        dialogue: { zh: '入乡随俗吃干炒牛河，不过得给我加点微辣才过瘾！', en: 'Going local with beef ho fun, but give me a gentle kick of chili!' },
      },
    ],
    firstClearCoins: 470,
  },
  {
    levelId: 16,
    chapterId: 'ch4_canton',
    title: { zh: '砂煲锅巴压轴香', en: 'Sizzling Clay Pot Finale' },
    subtitle: { zh: '瓦煲焖出金黄饭焦，蜜汁叉烧淋豉油滋啦作响', en: 'Roast golden crust in earthenware and sizzle sweet soy over char siu' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'char_siu_claypot',
        dialogue: { zh: '天凉就馋这口煲仔饭！叉烧要肥瘦相间的！', en: 'Cool weather calls for clay pot rice — give me juicy char siu!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'char_siu_claypot',
        modifier: 'crispy_glaze',
        dialogue: { zh: '锅底一定要烤出金黄脆锅巴，我要录铲锅巴的声音！', en: 'I need that golden crispy crust at the bottom for my sound clip!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'char_siu_claypot',
        modifier: 'extra_sauce',
        dialogue: { zh: '秘制甜豉油多淋一圈，让每粒丝苗米都吸满汤汁！', en: 'Extra ring of sweet soy so every grain of rice drinks it up!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'beef_ho_fun',
        modifier: 'extra_scallion',
        dialogue: { zh: '临走前再来份干炒牛河，多放葱段才够香！', en: 'One last beef ho fun before we leave — extra scallions!' },
      },
    ],
    firstClearCoins: 520,
  },

  // ───────────── 第五章：江南烟雨 · 姑苏水巷 ─────────────
  {
    levelId: 17,
    chapterId: 'ch5_jiangnan',
    title: { zh: '烟雨姑苏蟹粉笼', en: 'Misty Suzhou Crab-Roe Basket' },
    subtitle: { zh: '十八道细褶锁住金黄蟹汤，先开窗后喝汤', en: 'Eighteen pleats lock in golden crab broth — sip before you bite' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'crab_xiaolongbao',
        dialogue: { zh: '来江南怎么能不吃蟹粉小笼包！我要小心别烫到嘴~', en: 'Can\'t visit Jiangnan without crab xiaolongbao! I\'ll sip carefully~' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'crab_xiaolongbao',
        modifier: 'extra_vinegar',
        dialogue: { zh: '镇江香醋多倒点！酸香配蟹粉，解腻又提鲜！', en: 'Pour extra Zhenjiang black vinegar — tang lifts the rich crab roe!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'crab_xiaolongbao',
        modifier: 'sweet_tooth',
        dialogue: { zh: '听说江南口味偏甜？来一份微甜鲜美的苏式小笼！', en: 'I heard Jiangnan loves a hint of sweetness — make mine Suzhou-sweet!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'har_gow',
        modifier: 'savory_lover',
        dialogue: { zh: '一路南下吃点心，还是惦记广式咸鲜水晶虾饺。', en: 'Traveling through dim sum country, still craving savory har gow.' },
      },
    ],
    firstClearCoins: 550,
  },
  {
    levelId: 18,
    chapterId: 'ch5_jiangnan',
    title: { zh: '西湖文火东坡肉', en: 'West Lake Slow-Braised Dongpo Pork' },
    subtitle: { zh: '慢着火少着水，玛瑙红亮、肥而不腻', en: 'Low flame, rich Shaoxing glaze — agate-red and melt-in-mouth' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'dongpo_pork',
        dialogue: { zh: '苏东坡传下来的名菜！火候一定要焖到入口即化。', en: 'Su Dongpo\'s own masterpiece! Braise it until it melts on the tongue.' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'dongpo_pork',
        modifier: 'extra_sauce',
        dialogue: { zh: '浓油赤酱多浇两勺，拍出那种颤巍巍的玛瑙光泽！', en: 'Extra ruby braising glaze — I want that glossy, jiggling close-up!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'dongpo_pork',
        modifier: 'sweet_tooth',
        dialogue: { zh: '冰糖多放一点点，甜滋滋的东坡肉配米饭绝了！', en: 'A bit more rock sugar — sweet Dongpo pork over rice is heaven!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'crab_xiaolongbao',
        modifier: 'savory_lover',
        dialogue: { zh: '再配一笼咸鲜口的蟹粉小笼，今天太满足了！', en: 'Pair it with savory crab soup dumplings — what a feast!' },
      },
    ],
    firstClearCoins: 580,
  },
  {
    levelId: 19,
    chapterId: 'ch5_jiangnan',
    title: { zh: '荷塘秋韵糖桂花', en: 'Autumn Lotus & Osmanthus Honey' },
    subtitle: { zh: '九孔老藕塞满糯米，红糖煨透淋上金黄桂花蜜', en: 'Stuff lotus chambers with sticky rice, simmer in syrup, drizzle osmanthus' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'osmanthus_lotus_root',
        dialogue: { zh: '桂花开啦！来一盘糯叽叽的桂花糖藕配龙井茶~', en: 'Osmanthus is in bloom! One plate of chewy sweet lotus root with tea~' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'osmanthus_lotus_root',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '糖桂花给我多淋点，拉丝切片配金桂，颜值满分！', en: 'Drench it in golden osmanthus honey — pure visual perfection!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'osmanthus_lotus_root',
        modifier: 'crispy_glaze',
        dialogue: { zh: '莲藕里竟然塞了米饭？熬出浓稠拉丝的焦糖外壳吧！', en: 'Sticky rice stuffed inside lotus root? Simmer that syrup extra glossy!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'dongpo_pork',
        modifier: 'savory_lover',
        dialogue: { zh: '甜菜给年轻人吃，给我来块少糖醇咸的东坡肉。', en: 'Save the sweets for the kids — bring me savory, less-sweet Dongpo pork.' },
      },
    ],
    firstClearCoins: 610,
  },
  {
    levelId: 20,
    chapterId: 'ch5_jiangnan',
    title: { zh: '姑苏名肴松鼠鳜鱼', en: 'Suzhou Showpiece: Squirrel Fish' },
    subtitle: { zh: '牡丹花刀炸至开花，滚烫糖醋汁淋下吱吱欢鸣', en: 'Score delicate petals, fry golden, and pour sizzling sweet-sour glaze' },
    orders: [
      {
        customerId: 'backpacker_leo',
        recipeId: 'squirrel_mandarin_fish',
        dialogue: { zh: '天呐，这条鱼真的像松鼠！我要看你当桌浇汁！', en: 'Whoa, this fish looks like a blooming squirrel! Pour the sauce live!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'squirrel_mandarin_fish',
        modifier: 'crispy_glaze',
        dialogue: { zh: '鱼皮花刀一定要炸到金黄酥脆，热卤一泼声音最炸！', en: 'Fry those scored petals extra crisp so the hot glaze sizzles loud!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'squirrel_mandarin_fish',
        modifier: 'extra_vinegar',
        dialogue: { zh: '糖醋汁里多加点香醋，酸甜爽口吃一整条都不腻！', en: 'Add extra black vinegar to the glaze — tangy and bright to the last bite!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'osmanthus_lotus_root',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '告别江南前再来一盘桂花糖藕，桂花蜜多多的！', en: 'One last osmanthus lotus root before leaving Jiangnan — extra honey!' },
      },
    ],
    firstClearCoins: 660,
  },

  // ───────────── 第六章：秦陇麦香 · 长安碳水 ─────────────
  {
    levelId: 21,
    chapterId: 'ch6_northwest',
    title: { zh: '长安城下肉夹馍', en: 'Roujiamo Under Chang\'an Walls' },
    subtitle: { zh: '白吉馍烙出铁圈虎背，满满塞进陈年腊汁肉', en: 'Griddle crisp Baiji buns and stuff them high with braised pork' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'roujiamo',
        dialogue: { zh: '到了西安就得碳水管饱！来个肥瘦相间的腊汁肉夹馍！', en: 'In Xi\'an we feast on wheat and pork! One classic roujiamo!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'roujiamo',
        modifier: 'no_spicy',
        dialogue: { zh: '中国汉堡鼻祖！先来个不辣的原味腊汁版本！', en: 'The original Chinese burger! No chili for my first bite, please!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'roujiamo',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '老板手别抖，卤肉给我塞成爆馅巨无霸！', en: 'Don\'t hold back, boss — stuff that bun till it overflows!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'roujiamo',
        modifier: 'extra_spicy',
        dialogue: { zh: '油泼辣子给我多加两勺，香辣肉夹馍才带劲！', en: 'Two extra spoons of chili oil — spicy roujiamo hits different!' },
      },
    ],
    firstClearCoins: 690,
  },
  {
    levelId: 22,
    chapterId: 'ch6_northwest',
    title: { zh: '黄河晨雾一碗面', en: 'Morning Mist Beef Noodles' },
    subtitle: { zh: '一清二白三红四绿五黄，现拉二细筋道入魂', en: 'Five-color harmony — hand-pulled noodles in crystal spiced beef broth' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'lanzhou_beef_noodles',
        dialogue: { zh: '早上七点排大队也要吃！来碗二细，汤要清亮！', en: 'Worth the 7 a.m. queue! One bowl of medium-thin noodles, clear broth!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'lanzhou_beef_noodles',
        modifier: 'extra_scallion',
        dialogue: { zh: '蒜苗香菜多抓一把，热汤一冲那个鲜味儿！', en: 'Extra garlic chives and cilantro — the hot broth unlocks their aroma!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'lanzhou_beef_noodles',
        modifier: 'extra_spicy',
        dialogue: { zh: '西北辣子香而不燥，给我多泼两勺红油！', en: 'Northwest chili oil is pure fragrance — double ladle of crimson oil!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'roujiamo',
        modifier: 'extra_sauce',
        dialogue: { zh: '吃面再配个肉夹馍，老汤腊汁多浇点更香润！', en: 'A roujiamo on the side — spoon in extra rich braising juice!' },
      },
    ],
    firstClearCoins: 720,
  },
  {
    levelId: 23,
    chapterId: 'ch6_northwest',
    title: { zh: '裤带宽面滋啦响', en: 'Sizzling Belt-Wide Biangbiang' },
    subtitle: { zh: '手扯宽面堆蒜末秦椒，滚烫菜籽油当头浇香', en: 'Stretch belt-wide noodles and splash smoking oil over garlic and chili' },
    orders: [
      {
        customerId: 'vlogger_jay',
        recipeId: 'biangbiang_noodles',
        dialogue: { zh: '话筒凑近了！我要录下油泼 Biangbiang 面“滋啦”那一声！', en: 'Mic is ready! Give me that glorious sizzle on Biangbiang noodles!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'biangbiang_noodles',
        modifier: 'extra_vinegar',
        dialogue: { zh: '山西陈醋多来点，宽面挂满蒜香酸辣最过瘾！', en: 'Extra aged vinegar — wide ribbons coated in tangy garlic heat!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'biangbiang_noodles',
        modifier: 'no_spicy',
        dialogue: { zh: '这个字我画了十分钟！面条帮我做蒜香醋香、不要辣的！', en: 'Spent ten minutes drawing that character! Garlic and vinegar only — no chili!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'lanzhou_beef_noodles',
        modifier: 'extra_vinegar',
        dialogue: { zh: '我还是爱喝汤，牛肉面里多点几滴醋开胃。', en: 'I still prefer soup — beef noodles with an extra splash of vinegar.' },
      },
    ],
    firstClearCoins: 760,
  },
  {
    levelId: 24,
    chapterId: 'ch6_northwest',
    title: { zh: '丝路豪情大盘鸡', en: 'Silk Road Big Plate Chicken' },
    subtitle: { zh: '红亮土鸡配沙糯土豆，压轴拌进宽皮带面', en: 'Glossy spiced chicken, fluffy potatoes, and gravy-soaked belt noodles' },
    orders: [
      {
        customerId: 'spicy_duoduo',
        recipeId: 'big_plate_chicken',
        dialogue: { zh: '大盘鸡端上来！鸡肉土豆配皮带面，全桌抢着吃！', en: 'Bring out the Big Plate Chicken! Chicken, potatoes, and wide noodles!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'big_plate_chicken',
        modifier: 'high_wok_hei',
        dialogue: { zh: '炒糖色煸鸡块得用猛火，炒出焦香才正宗！', en: 'Caramelize and sear the chicken over fierce flame for real depth!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'big_plate_chicken',
        modifier: 'extra_numbing',
        dialogue: { zh: '再加一把花椒粒，麻香配大盘鸡才叫丝路风味！', en: 'Add extra peppercorn — numbing spice elevates Big Plate Chicken!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'biangbiang_noodles',
        modifier: 'extra_spicy',
        dialogue: { zh: '再来碗特辣油泼面收尾，碳水快乐直接拉满！', en: 'Finish with extra-spicy Biangbiang noodles — peak carb joy!' },
      },
    ],
    firstClearCoins: 810,
  },

  // ───────────── 第七章：云贵山野 · 彩云市集 ─────────────
  {
    levelId: 25,
    chapterId: 'ch7_yungui',
    title: { zh: '彩云之南过桥碗', en: 'Crossing-the-Bridge Golden Bowl' },
    subtitle: { zh: '金黄鸡油封住滚烫高汤，现烫荤素撒鲜菊', en: 'Golden fat seals scalding chicken stock for tableside poaching' },
    orders: [
      {
        customerId: 'backpacker_leo',
        recipeId: 'crossing_bridge_noodles',
        dialogue: { zh: '哇，十几只小碟子围着大碗！这汤居然不冒烟却这么烫？', en: 'Whoa, a dozen tiny plates around a giant bowl! No steam, yet piping hot?' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'crossing_bridge_noodles',
        modifier: 'no_spicy',
        dialogue: { zh: '我要原汁原味的老母鸡汤，别放辣，慢慢烫肉片~', en: 'Pure golden chicken broth, no chili — let me poach every slice slowly~' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'crossing_bridge_noodles',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '配菜和菊花瓣给我码满全桌，拍出云南仪式感！', en: 'Load up the side plates and chrysanthemum petals for full Yunnan flair!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'crossing_bridge_noodles',
        modifier: 'extra_spicy',
        dialogue: { zh: '鲜汤配云南糊辣椒才够味，辣油多加点！', en: 'Rich broth with extra chili oil wakes up every taste bud!' },
      },
    ],
    firstClearCoins: 840,
  },
  {
    levelId: 26,
    chapterId: 'ch7_yungui',
    title: { zh: '黔东南苗家红酸汤', en: 'Miao Village Red Sour Soup' },
    subtitle: { zh: '野生毛辣果自然发酵，木姜子激出山野酸辣', en: 'Wild-fermented red tomato broth and mountain spice for tender river fish' },
    orders: [
      {
        customerId: 'foodie_xiang',
        recipeId: 'kaili_sour_soup_fish',
        dialogue: { zh: '三天不吃酸走路打蹿蹿！快上凯里红酸汤鱼！', en: 'Can\'t go three days without sour! Bring on Kaili Sour Soup Fish!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'kaili_sour_soup_fish',
        modifier: 'extra_spicy',
        dialogue: { zh: '糟辣椒和辣油都加倍！酸辣直冲天灵盖才爽！', en: 'Double the fermented chili and chili oil — electric sour heat!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'kaili_sour_soup_fish',
        modifier: 'mild_spicy',
        dialogue: { zh: '木姜子的柠檬香好迷人！辣度温柔一点让我多喝两碗汤！', en: 'That wild citrus aroma is amazing! Keep the spice gentle so I can drink the soup!' },
      },
      {
        customerId: 'grandpa_zhang',
        recipeId: 'crossing_bridge_noodles',
        modifier: 'extra_scallion',
        dialogue: { zh: '给我来碗过桥米线暖暖胃，多撒点葱花香菜。', en: 'Warm me up with Crossing-the-Bridge noodles — extra scallions and cilantro.' },
      },
    ],
    firstClearCoins: 880,
  },
  {
    levelId: 27,
    chapterId: 'ch7_yungui',
    title: { zh: '春城现烤玫瑰香', en: 'Spring City Fresh Rose Cakes' },
    subtitle: { zh: '重瓣红玫瑰揉进蜂蜜，千层酥皮文火现烤出炉', en: 'Honeyed crimson rose petals baked inside shatteringly flaky pastry' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'rose_flower_cake',
        dialogue: { zh: '刚出炉的鲜花饼香哭了！我要热乎乎咬一口掉渣的那种！', en: 'Freshly baked rose cake smells heavenly! Hand me one straight from the oven!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'rose_flower_cake',
        modifier: 'crispy_glaze',
        dialogue: { zh: '酥皮烤到微金鼓泡，掰开瞬间花瓣满溢，必须特写！', en: 'Bake that flaky crust pale gold and puffed — I need the break-open shot!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'rose_flower_cake',
        modifier: 'sweet_tooth',
        dialogue: { zh: '把玫瑰花做成甜点太浪漫了，蜂蜜糖馅多一点点！', en: 'Eating roses in pastry is so romantic — extra honeyed sweetness, please!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'kaili_sour_soup_fish',
        modifier: 'extra_vinegar',
        dialogue: { zh: '吃完甜饼再炫一锅加酸版凯里酸汤鱼，痛快！', en: 'Follow the sweet cake with extra-tangy Kaili Sour Soup Fish!' },
      },
    ],
    firstClearCoins: 920,
  },
  {
    levelId: 28,
    chapterId: 'ch7_yungui',
    title: { zh: '建水紫陶凝露鸡', en: 'Jianshui Clay Steam-Pot Chicken' },
    subtitle: { zh: '不加一滴水全凭蒸汽凝汤，清鲜温润滇菜之冠', en: 'Zero water added — pure rising steam condenses into golden mountain broth' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'steam_pot_chicken',
        dialogue: { zh: '不加一滴水靠蒸汽凝汤，这老祖宗的紫陶手艺真绝！', en: 'Pure steam condensed in purple clay with zero water — brilliant craft!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'steam_pot_chicken',
        modifier: 'no_spicy',
        dialogue: { zh: '纯粹的鸡汤与山菌鲜味，千万别放辣，我要细品原汤！', en: 'Pure chicken and wild mushroom essence — no spice, just crystal broth!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'steam_pot_chicken',
        modifier: 'extra_scallion',
        dialogue: { zh: '揭盖多撒点葱花枸杞，喝完浑身都暖洋洋的~', en: 'Extra scallions and goji when you lift the lid — so warm and cozy~' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'rose_flower_cake',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '再带一盒玫瑰鲜花饼当伴手礼，花瓣撒得美美的！', en: 'Pack a box of rose cakes as souvenirs — extra petals on top!' },
      },
    ],
    firstClearCoins: 980,
  },

  // ───────────── 第八章：关东热炕 · 东北夜市 ─────────────
  {
    levelId: 29,
    chapterId: 'ch8_northeast',
    title: { zh: '冰城铁板烤冷面', en: 'Ice-City Teppan Cold Noodles' },
    subtitle: { zh: '铁铲叮当响翻煎冷面，刷蒜蓉甜酱卷烤肠', en: 'Clang the spatula on the sizzling griddle, glaze tangy-sweet, roll with sausage' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'grilled_cold_noodles',
        dialogue: { zh: '哈尔滨夜市太热闹啦！来份酸甜烤冷面加蛋加肠！', en: 'Harbin\'s night market is electric! One grilled cold noodle with egg and sausage!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'grilled_cold_noodles',
        modifier: 'extra_sauce',
        dialogue: { zh: '灵魂蒜蓉甜酱多刷两层，趁热切段镜头怼脸拍！', en: 'Double layer of tangy sweet sauce — chop it hot right for the camera!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'grilled_cold_noodles',
        modifier: 'extra_spicy',
        dialogue: { zh: '零下二十度就得吃特辣烤冷面，辣油给我刷满！', en: 'Sub-zero nights demand extra-spicy cold noodles — brush on the heat!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'grilled_cold_noodles',
        modifier: 'no_spicy',
        dialogue: { zh: '烤“冷”面居然是热乎乎的？来份酸甜不辣的尝鲜！', en: 'Grilled "cold" noodles served piping hot? Sweet and tangy, no chili!' },
      },
    ],
    firstClearCoins: 1020,
  },
  {
    levelId: 30,
    chapterId: 'ch8_northeast',
    title: { zh: '道台府老式锅包肉', en: 'Harbin Old-School Guobaorou' },
    subtitle: { zh: '土豆淀粉复炸金黄酥脆，猛火烹汁酸甜微呛', en: 'Double-fry potato-starch pork crisp and flash-toss in bright vinegar glaze' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'guobaorou',
        dialogue: { zh: '老式哈尔滨锅包肉不能放番茄酱，得是清亮糖醋口！', en: 'True Harbin guobaorou uses golden vinegar and sugar — bright and crisp!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'guobaorou',
        modifier: 'extra_vinegar',
        dialogue: { zh: '烹锅那股微呛醋香最上头，米醋多来点！', en: 'That nose-tingling vinegar steam is the best part — extra vinegar!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'guobaorou',
        modifier: 'high_wok_hei',
        dialogue: { zh: '大火快颠挂汁不回软，我要拍出咬下去“咔嚓”响！', en: 'Flash-toss over roaring fire so every bite shatters crisp!' },
      },
      {
        customerId: 'student_xiaoman',
        recipeId: 'guobaorou',
        modifier: 'sweet_tooth',
        dialogue: { zh: '我是甜口星人，锅包肉多放点白糖，琥珀脆壳太绝了！', en: 'Sweet tooth reporting in — a touch more sugar on that amber crust!' },
      },
    ],
    firstClearCoins: 1060,
  },
  {
    levelId: 31,
    chapterId: 'ch8_northeast',
    title: { zh: '金丝漫天拔丝地瓜', en: 'Golden-Thread Candied Sweet Potato' },
    subtitle: { zh: '熬出香油琥珀糖稀，筷子拉出一米璀璨金丝', en: 'Catch the amber caramel window and spin meter-long golden threads' },
    orders: [
      {
        customerId: 'student_xiaoman',
        recipeId: 'candied_sweet_potato',
        dialogue: { zh: '拔丝地瓜来啦！我要蘸凉白开听那一声清脆的“咔嚓”！', en: 'Candied sweet potato! Ready to dip in cool water for that glassy snap!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'candied_sweet_potato',
        modifier: 'crispy_glaze',
        dialogue: { zh: '糖浆熬到香油色刚刚好，我要拉出漫天金丝做封面！', en: 'Nail the amber syrup timing so I can pull golden threads for my thumbnail!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'candied_sweet_potato',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '像糖艺魔术一样！帮我多裹一层晶莹金丝！', en: 'It\'s like edible sugar magic! Spin extra shimmering threads for me!' },
      },
      {
        customerId: 'foodie_xiang',
        recipeId: 'grilled_cold_noodles',
        modifier: 'extra_vinegar',
        dialogue: { zh: '再来一份多醋烤冷面，酸甜热乎逛东北夜市！', en: 'Pair it with extra-vinegar grilled cold noodles for the full market vibe!' },
      },
    ],
    firstClearCoins: 1100,
  },
  {
    levelId: 32,
    chapterId: 'ch8_northeast',
    title: { zh: '关东暖炕终章大炖', en: 'Grand Finale: Forest Mushroom Stew' },
    subtitle: { zh: '笨鸡配长白山野生榛蘑与宽粉条，致敬八大风味万里行', en: 'Farm chicken, wild Changbai hazel mushrooms, and glass noodles — a warm finale to all eight regions' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'chicken_mushroom_stew',
        dialogue: { zh: '一路从北京胡同吃到长白山下，压轴就得是这锅小鸡炖榛蘑！', en: 'From Beijing hutongs to Changbai snow — crown the journey with chicken & hazel mushrooms!' },
      },
      {
        customerId: 'backpacker_leo',
        recipeId: 'chicken_mushroom_stew',
        modifier: 'extra_rich_topping',
        dialogue: { zh: '三十二道中华味道太难忘了！粉条多加一把，干杯！', en: 'Thirty-two unforgettable flavors across China! Extra glass noodles — cheers!' },
      },
      {
        customerId: 'vlogger_jay',
        recipeId: 'chicken_mushroom_stew',
        modifier: 'extra_sauce',
        dialogue: { zh: '浓油赤酱收官大片！汤汁拌米饭我能吃三大碗！', en: 'Rich glossy gravy for the season finale — I could eat three bowls of rice with this!' },
      },
      {
        customerId: 'spicy_duoduo',
        recipeId: 'guobaorou',
        modifier: 'extra_scallion',
        dialogue: { zh: '再配一盘老式锅包肉，葱丝香菜多撒点，祝我们江湖再见！', en: 'One more plate of old-school guobaorou with extra scallions — until our next feast!' },
      },
    ],
    firstClearCoins: 1200,
  },
];

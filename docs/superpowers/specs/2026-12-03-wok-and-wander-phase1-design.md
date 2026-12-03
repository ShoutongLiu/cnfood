# 《寻味小馆 / Wok & Wander》多章节架构与首期（京·川·湘三章）设计规范

> **状态**：已扩展多菜系与地方小吃版图，待最终审阅  
> **日期**：2026-12-03  
> **关联蓝图**：`/Volumes/selfmedia/download/Wok_and_Wander_游戏策划与技术方案.md`  
> **目标范围**：8 大地域章节总版图架构一步到位（每章 2 道经典名菜 + 2 道地道小吃 = 32 道中华美食蓝图）；首轮直接完整实装 **前 3 章（京津胡同 + 巴蜀川菜 + 潇湘湘菜，共 12 关、12 道可玩菜谱）**，第 4~8 章预留完整章节元数据与解锁卡位。

---

## 1. 设计目标与范围边界（Scope）

### 1.1 核心体验目标
1. **黄金前 30 秒零教程破冰**：首次打开网页（无本地存档）跳过冗长菜单，直接进入第 1 章第 1 关北京胡同餐车接待首位食客，30 秒内摊出第一张煎饼果子并盖下国潮印章。
2. **「名菜硬菜 + 街头小吃」双线烟火气**：每章固定 **4 道菜谱（2 道地域代表名菜 + 2 道灵魂街头小吃）**，通过 6 大参数化 `Canvas 2D` 微操组件还原摊煎饼、片烤鸭、麻婆豆腐“轻推防碎”、宫保鸡丁“猛火颠勺攒锅气”、长沙臭豆腐“戳孔灌汤汁”、剁椒鱼头“滚油激香”等标志性手感。
3. **8 大地域版图一步到位，前 3 章完整可玩**：底层 Schema、章节路由、风味护照与存档结构原生支持多章节扩展；首轮交付 **京津、川渝、湖湘** 3 座城市共 12 关完整内容，同时在地图与风味护照中展示 **粤、苏浙、西北、云贵、东北** 5 大后续待开放篇章。

### 1.2 本期交付范围与后续迭代边界
- **本期完整实装（In Scope）**：
  - `pnpm` Monorepo 底座（`packages/game-core`、`apps/web` Next.js App Router、`apps/api` NestJS 契约包预留）。
  - 9:16 竖屏餐车街机视口（移动端全屏沉浸，PC 端居中画框 + 两侧随当前章节切换主题氛围色的国潮装饰背景）。
  - **前 3 大章节完整实装（共 12 关 / 12 道菜谱）**：
    - 第一章：**京津胡同 · 皇城烟火**（煎饼果子、番茄炒蛋、老北京冰糖葫芦、北京片皮烤鸭）
    - 第二章：**巴蜀百味 · 锦官夜市**（麻婆豆腐、成都担担面、宫保鸡丁、红糖糍粑）
    - 第三章：**潇湘火辣 · 星城夜宵**（农家辣椒炒肉、长沙臭豆腐、桂花糖油粑粑、双色剁椒鱼头）
  - **第 4~8 章版图预留注册（`CHAPTER_REGISTRY`）**：岭南早茶（粤）、江南烟雨（苏浙）、秦陇麦香（西北）、云贵山野（滇黔）、关东热炕（东北），在选关地图中展示章节主题与代表菜名预告。
  - 6 位跨地域食客角色、双语趣味点单与口味解码词条、动态权重评分引擎、S/A/B 国潮盖章与 F 级“暗黑料理”免费重做分支。
  - 中华风味护照（按章节分页浏览印章、双语文化典故明信片与 3 步家庭复刻贴士）、Web Audio 实时合成 ASMR 音效与五声音阶反馈、右上角 `中 / EN` 实时切换、异步 `GameDataRepository` 本地持久化。
- **延后至后续迭代（Out of Scope）**：
  - 第 4~8 章共 20 道菜的具体微操关卡实装、餐车升级装饰商店（`ShopModal`）、每日神秘食客榜单、Canvas 海报导出、NestJS 远端 PostgreSQL API 实装。

---

## 2. 中华寻味 8 大地域章节总版图（2 名菜 + 2 小吃 / 章）

| 章节序号与 ID | 章节名称与城市 | 代表风味 | 2 道经典名菜 | 2 道地道小吃 | 实装状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ch.1 `ch1_beijing`** | **京津胡同 · 皇城烟火**（北京/天津） | 京鲁与北方家常 | 番茄炒蛋、北京片皮烤鸭 | 煎饼果子、老北京冰糖葫芦 | **本期完整实装（第 1–4 关）** |
| **Ch.2 `ch2_sichuan`** | **巴蜀百味 · 锦官夜市**（成都） | 川菜与巴蜀小吃 | 麻婆豆腐、宫保鸡丁 | 成都担担面、古法红糖糍粑 | **本期完整实装（第 5–8 关）** |
| **Ch.3 `ch3_hunan`** | **潇湘火辣 · 星城夜宵**（长沙） | 湘菜与星城小吃 | 农家辣椒炒肉、双色剁椒鱼头 | 长沙火宫殿臭豆腐、桂花糖油粑粑 | **本期完整实装（第 9–12 关）** |
| **Ch.4 `ch4_canton`** | **岭南早茶 · 西关骑楼**（广州） | 粤菜与广式茶点 | 干炒牛河、蜜汁叉烧煲仔饭 | 水晶虾饺、广式布拉肠粉 | 版图预留（Phase 2） |
| **Ch.5 `ch5_jiangnan`** | **江南烟雨 · 姑苏水巷**（苏州/杭州） | 苏浙菜与江南点心 | 松鼠鳜鱼、文火东坡肉 | 蟹粉小笼包、桂花糯米糖藕 | 版图预留（Phase 2） |
| **Ch.6 `ch6_northwest`** | **秦陇麦香 · 长安碳水**（西安/兰州） | 西北面食与小吃 | 兰州牛肉拉面、大盘鸡 | 油泼 Biangbiang 面、腊汁肉夹馍 | 版图预留（Phase 2） |
| **Ch.7 `ch7_yungui`** | **云贵山野 · 彩云市集**（昆明/凯里） | 滇黔酸辣与山野 | 凯里酸汤鱼、汽锅鸡 | 云南过桥米线、现烤玫瑰鲜花饼 | 版图预留（Phase 2） |
| **Ch.8 `ch8_northeast`** | **关东热炕 · 东北夜市**（哈尔滨/沈阳） | 东北菜与铁板夜市 | 老式锅包肉、小鸡炖榛蘑 | 街边铁板烤冷面、拔丝地瓜 | 版图预留（Phase 2） |

---

## 3. Monorepo 工程架构与模块职责

```text
chinese-food-game/
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── docs/
│   └── superpowers/specs/
│       └── 2026-12-03-wok-and-wander-phase1-design.md
├── packages/
│   └── game-core/                        # @repo/game-core：零 UI 依赖的共享领域核心包
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── index.ts
│           ├── schemas/
│           │   ├── common.schema.ts      # 语言、章节枚举、调味品枚举与订单口味词条
│           │   ├── chapter.schema.ts     # ChapterMetaSchema（支持已开放与预告态章节）
│           │   ├── recipe.schema.ts      # 6 类参数化微操步骤判别联合类型与 RecipeConfig
│           │   ├── level.schema.ts       # 食客原型、订单槽位与 LevelConfig
│           │   └── save.schema.ts        # PlayerSave、关卡星级记录、风味护照进度与结算 DTO
│           ├── engine/
│           │   ├── scoring.ts            # 动态权重评分、口味词条校验、评级与金币纯函数
│           │   └── progression.ts        # 跨章节关卡解锁、章节星级门槛、首通幂等奖励
│           └── data/
│               ├── chapters.ts           # 8 大地域章节完整注册表（CHAPTER_REGISTRY）
│               ├── customers.ts          # 6 位中外/地方食客角色与双语台词模板
│               ├── recipes.ch1.ts        # 第一章：京津胡同 4 道菜谱
│               ├── recipes.ch2.ts        # 第二章：巴蜀川菜 4 道菜谱
│               ├── recipes.ch3.ts        # 第三章：潇湘湘菜 4 道菜谱
│               ├── levels.ts             # 第 1~12 关完整关卡编排
│               └── ui-dictionary.ts      # 界面通用文案、调料名、词条名中英双语词典
└── apps/
    ├── web/                              # Next.js (App Router) 游戏前端应用
    │   ├── package.json                  # 依赖 "@repo/game-core": "workspace:*"
    │   ├── next.config.ts
    │   ├── public/
    │   │   └── assets/                   # AI 生成的 3 城橱窗背景、6 位食客立绘、12 道成品菜插画
    │   └── src/
    │       ├── app/
    │       │   ├── layout.tsx            # RSC：国潮配色变量、字体加载、SEO Metadata
    │       │   ├── globals.css           # Tailwind CSS 与印章/蒸汽/祥云动效样式
    │       │   └── page.tsx              # RSC：服务端静态壳挂载客户端游戏主视口
    │       ├── components/
    │       │   ├── shell/
    │       │   │   ├── ArcadeFrame.tsx   # PC 9:16 居中街机餐车画框 + 随章节变色的国潮外框
    │       │   │   └── TopHudBar.tsx     # 顶栏：当前城市徽标、金币、星数、地图、护照、静音、中/EN
    │       │   ├── stage/
    │       │   │   ├── GameStage.tsx     # 核心游戏主舞台（串联橱窗与操作台）
    │       │   │   ├── WindowStage.tsx   # 上方 40%：地域街景橱窗、食客入场、双语点单气泡与高亮词条
    │       │   │   └── KitchenBoard.tsx  # 下方 60%：步骤进度条 + 6 类参数化微操调度器
    │       │   ├── minigames/
    │       │   │   ├── SpreadGame.tsx    # 画圈摊煎饼 / 揉搓糯米团子 (Canvas 2D)
    │       │   │   ├── ChopGame.tsx      # 切配打蛋 / 串山楂 / 片烤鸭花刀 / 切嫩豆腐 / 臭豆腐戳孔 (Canvas 2D)
    │       │   │   ├── StirFryGame.tsx   # 猛火颠勺攒锅气 / 轻推防碎与慢推挂糖浆 (Canvas 2D)
    │       │   │   ├── SteamSimmerGame.tsx # 熬糖 / 挂炉烤鸭 / 煮面 / 慢煎糍粑 / 油炸臭豆腐 / 清蒸揭盖 (Canvas 2D)
    │       │   │   ├── SeasonGame.tsx    # 京·川·湘多地域调料架精准投料交互
    │       │   │   └── GarnishGame.tsx   # 薄脆折叠 / 卷烤鸭饼 / 裹糖壳 / 撒料 / 舀肉臊 / 灌汤与泼滚油 (Canvas 2D)
    │       │   └── modals/
    │       │       ├── DishResultCard.tsx # 单菜品质盖章结算卡（含暗黑料理当场重做）
    │       │       ├── LevelClearModal.tsx # 整关星级、新菜谱明信片解锁与下一关引导弹窗
    │       │       ├── PassportModal.tsx # 8 章分页「中华风味护照」与双语复刻明信片
    │       │       └── ChapterMapModal.tsx # 8 大地域章节寻味地图与 12 关选关面板
    │       ├── audio/
    │       │   └── synthAudio.ts         # Web Audio API 烟火 ASMR 与中国五声音阶合成器
    │       ├── services/
    │       │   ├── repository.ts         # GameDataRepository 异步接口契约
    │       │   └── localRepository.ts    # LocalStorage 实现（Zod 校验 + 内存态自动降级）
    │       └── store/
    │           └── useGameStore.ts       # Zustand 状态机：驱动跨章节选关与单局 5 步状态流转
    └── api/                              # 预留 NestJS 后端包（依赖 "@repo/game-core": "workspace:*"）
        ├── package.json
        └── src/
            └── contracts.ts              # 预留云端存档同步与关卡结算校验契约
```

---

## 4. 核心数据模型与 Schema 规范（`@repo/game-core`）

### 4.1 章节、调味品与订单词条枚举（`common.schema.ts`）
```ts
// packages/game-core/src/schemas/common.schema.ts
import { z } from 'zod';

export const LanguageSchema = z.enum(['zh', 'en']);
export type Language = z.infer<typeof LanguageSchema>;

export const LocalizedTextSchema = z.object({
  zh: z.string(),
  en: z.string(),
  pinyin: z.string().optional(),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const ChapterIdSchema = z.enum([
  'ch1_beijing',
  'ch2_sichuan',
  'ch3_hunan',
  'ch4_canton',
  'ch5_jiangnan',
  'ch6_northwest',
  'ch7_yungui',
  'ch8_northeast',
]);
export type ChapterId = z.infer<typeof ChapterIdSchema>;

export const PlayableRecipeIdSchema = z.enum([
  // Ch.1 京津胡同
  'jianbing',
  'tomato_egg',
  'tanghulu',
  'peking_duck',
  // Ch.2 巴蜀百味
  'mapo_tofu',
  'dandan_noodles',
  'kung_pao_chicken',
  'brown_sugar_ciba',
  // Ch.3 潇湘火辣
  'chili_pork_stir_fry',
  'stinky_tofu',
  'tangyou_baba',
  'chopped_chili_fish_head',
]);
export type PlayableRecipeId = z.infer<typeof PlayableRecipeIdSchema>;

export const CondimentIdSchema = z.enum([
  'sweet_bean_sauce',   // 甜面酱
  'chili_oil',          // 油泼红油/辣酱
  'scallion_cilantro',  // 葱花香菜
  'cucumber_julienne',  // 黄瓜葱丝
  'salt',               // 精盐
  'sugar',              // 白砂糖
  'pixian_douban',      // 郫县豆瓣酱
  'sichuan_peppercorn', // 汉源花椒面
  'sesame_paste',       // 浓香芝麻酱
  'black_vinegar',      // 陈醋/香醋
  'soy_sauce',          // 酱油
  'fermented_black_bean', // 浏阳豆豉
  'garlic_mash',        // 拍蒜/蒜水
  'red_chopped_chili',  // 红剁椒
  'yellow_chili',       // 黄贡椒
]);
export type CondimentId = z.infer<typeof CondimentIdSchema>;

export const OrderModifierSchema = z.enum([
  'no_spicy',             // 不加辣
  'mild_spicy',           // 微辣
  'extra_spicy',          // 重辣过瘾
  'extra_numbing',        // 加麻多花椒
  'extra_scallion',       // 多葱香
  'sweet_tooth',          // 甜口党（加糖）
  'savory_lover',         // 咸口党（只放盐）
  'extra_vinegar',        // 多醋酸香
  'extra_sauce',          // 酱香浓郁
  'high_wok_hei',         // 猛火锅气足
  'crispy_glaze',         // 极致火候/薄脆糖壳
  'extra_rich_topping',   // 多撒料/多淋浆（白芝麻/黄豆粉/桂花/红糖）
]);
export type OrderModifier = z.infer<typeof OrderModifierSchema>;
```

### 4.2 6 类参数化微操步骤联合 Schema（`recipe.schema.ts`）
```ts
// packages/game-core/src/schemas/recipe.schema.ts
import { z } from 'zod';
import {
  ChapterIdSchema,
  CondimentIdSchema,
  LocalizedTextSchema,
  OrderModifierSchema,
  PlayableRecipeIdSchema,
} from './common.schema';

export const RecipeStepSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('spread'),
    mode: z.enum(['crepe_circle', 'roll_dough']),
    targetLoops: z.number().int().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('chop'),
    mode: z.enum(['slice_and_beat', 'skewer', 'slice_precision', 'dice_soft', 'poke_holes']),
    ingredient: z.string(),
    targetCount: z.number().int().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('stir_fry'),
    mode: z.enum(['wok_toss', 'gentle_push']),
    targetProgress: z.number().positive(),
    durationSec: z.number().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('steam'),
    mode: z.enum(['syrup_simmer', 'roast_glaze', 'boil_noodles', 'pan_sear', 'deep_fry', 'high_steam']),
    sweetSpot: z.tuple([z.number(), z.number()]),
    perfectSpot: z.tuple([z.number(), z.number()]),
    cycleSpeed: z.number().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('season'),
    availableCondiments: z.array(CondimentIdSchema),
    baseRequired: z.array(CondimentIdSchema),
    modifierRules: z
      .array(
        z.object({
          modifier: OrderModifierSchema,
          required: z.array(CondimentIdSchema),
          forbidden: z.array(CondimentIdSchema).optional(),
          minCounts: z
            .array(z.object({ condiment: CondimentIdSchema, count: z.number().int().positive() }))
            .optional(),
        }),
      )
      .optional(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('garnish'),
    mode: z.enum(['fold_cracker', 'roll_wrap', 'coat_glaze', 'sprinkle', 'scoop_topping', 'pour_hot']),
    ingredient: z.string(),
    bonusTapLabel: LocalizedTextSchema.optional(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
]);

export const DishCategorySchema = z.enum(['famous_dish', 'street_snack']);

export const RecipeConfigSchema = z.object({
  id: PlayableRecipeIdSchema,
  chapterId: ChapterIdSchema,
  category: DishCategorySchema,
  name: LocalizedTextSchema,
  cookware: z.enum(['griddle', 'wok', 'pot_steamer']),
  basePrice: z.number().int().positive(),
  illustrationAsset: z.string(),
  steps: z.array(RecipeStepSchema).min(3),
  postcard: z.object({
    origin: LocalizedTextSchema,
    story: LocalizedTextSchema,
    homeTips: z.object({
      zh: z.tuple([z.string(), z.string(), z.string()]),
      en: z.tuple([z.string(), z.string(), z.string()]),
    }),
  }),
});
export type RecipeConfig = z.infer<typeof RecipeConfigSchema>;
```

---

## 5. 前 3 章 12 道实装菜谱与微操亮点明细

### 第一章：京津胡同 · 皇城烟火（第 1–4 关，初始解锁）
| 关卡 | 品类 | 菜品 | 基础价 | 微操步骤组合（权重和 = 1.0） | 核心微操与文化亮点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **第 1 关** | 小吃 | **煎饼果子** (`jianbing`) | 22 | `spread[crepe_circle]`(0.35) → `season`(0.35) → `garnish[fold_cracker]`(0.30) | 竹蜻蜓画圈摊面糊，放入薄脆“咔嚓”对折 |
| **第 2 关** | 名菜 | **番茄炒蛋** (`tomato_egg`) | 26 | `chop[slice_and_beat]`(0.20) → `stir_fry[wok_toss]`(0.40) → `season`(0.25) → `garnish[sprinkle]`(0.15) | 国民学厨第一菜，回应食客“甜口加糖 vs 咸口只放盐” |
| **第 3 关** | 小吃 | **老北京冰糖葫芦** (`tanghulu`) | 25 | `chop[skewer]`(0.25) → `steam[syrup_simmer]`(0.45) → `garnish[coat_glaze]`(0.30) | 竹签串山楂，熬琥珀糖液旋转裹出玻璃脆壳 |
| **第 4 关** | 名菜 | **北京片皮烤鸭** (`peking_duck`) | 38 | `steam[roast_glaze]`(0.30) → `chop[slice_precision]`(0.30) → `season`(0.20) → `garnish[roll_wrap]`(0.20) | 果木挂炉枣红出炉，斜片柳叶鸭，荷叶饼抹酱裹葱丝卷起 |

### 第二章：巴蜀百味 · 锦官夜市（第 5–8 关，累计 6 颗星或通关第 4 关解锁）
| 关卡 | 品类 | 菜品 | 基础价 | 微操步骤组合（权重和 = 1.0） | 核心微操与文化亮点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **第 5 关** | 名菜 | **麻婆豆腐** (`mapo_tofu`) | 42 | `chop[dice_soft]`(0.20) → `season`(0.30) → `stir_fry[gentle_push]`(0.35) → `garnish[sprinkle]`(0.15) | 郫县豆瓣红油配汉源花椒，**手背匀速慢推锅铲防豆腐碎** |
| **第 6 关** | 小吃 | **成都担担面** (`dandan_noodles`) | 36 | `season`(0.35) → `steam[boil_noodles]`(0.35) → `garnish[scoop_topping]`(0.30) | 先调红油麻酱陈醋复合碗底，爽滑捞面盖酥香肉臊 |
| **第 7 关** | 名菜 | **宫保鸡丁** (`kung_pao_chicken`) | 48 | `chop[slice_and_beat]`(0.20) → `season`(0.25) → `stir_fry[wok_toss]`(0.40) → `garnish[sprinkle]`(0.15) | 调糖醋微辣“小荔枝口”，猛火颠勺触发金色祥云“锅气”最后放花生 |
| **第 8 关** | 小吃 | **古法红糖糍粑** (`brown_sugar_ciba`) | 34 | `chop[slice_and_beat]`(0.20) → `steam[pan_sear]`(0.40) → `garnish[pour_hot]`(0.40) | 解辣神器：糯米条煎至鼓泡金黄，筛黄豆粉淋浓稠红糖浆 |

### 第三章：潇湘火辣 · 星城夜宵（第 9–12 关，累计 14 颗星或通关第 8 关解锁）
| 关卡 | 品类 | 菜品 | 基础价 | 微操步骤组合（权重和 = 1.0） | 核心微操与文化亮点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **第 9 关** | 名菜 | **农家辣椒炒肉** (`chili_pork_stir_fry`) | 52 | `chop[slice_and_beat]`(0.20) → `stir_fry[wok_toss]`(0.45) → `season`(0.25) → `garnish[pour_hot]`(0.10) | 湘菜下饭王：螺丝椒煸虎皮纹配土猪五花、浏阳豆豉猛火攒镬气 |
| **第 10 关** | 小吃 | **长沙火宫殿臭豆腐** (`stinky_tofu`) | 40 | `steam[deep_fry]`(0.35) → `chop[poke_holes]`(0.30) → `season`(0.20) → `garnish[pour_hot]`(0.15) | 墨黑臭豆腐炸至酥脆鼓泡，**筷子逐个戳孔灌入蒜蓉剁椒鲜汤** |
| **第 11 关** | 小吃 | **桂花糖油粑粑** (`tangyou_baba`) | 38 | `spread[roll_dough]`(0.25) → `stir_fry[gentle_push]`(0.45) → `garnish[sprinkle]`(0.30) | 揉圆糯米团，茶油糖浆慢推翻滚挂满红亮包浆，撒金桂增香 |
| **第 12 关** | 名菜 | **双色剁椒鱼头** (`chopped_chili_fish_head`) | 65 | `chop[slice_precision]`(0.20) → `season`(0.30) → `steam[high_steam]`(0.30) → `garnish[pour_hot]`(0.20) | 湘菜压轴大菜：铺红剁椒与黄贡椒双色鸳鸯，猛火蒸透后**泼滚烫茶油“滋啦”激香** |

---

## 6. 动态评分、章节解锁与经济平衡规则

1. **单道菜评分（0–100）**：
   - 各微操步骤输出 `[0, 100]` 表现分，按 `steps[].weight` 加权求和四舍五入。
   - **特殊手法差异化判定**：`stir_fry` 在 `wok_toss` 模式下鼓励高频快速晃动攒满锅气；在 `gentle_push` 模式（麻婆豆腐/糖油粑粑）下检测拖动角速度，保持匀速温和推动得高分，剧烈乱晃触发“豆腐碎裂/糖浆飞溅”提示并扣减美观分。
   - **口味词条命中（`modifierMatched`）**：
     - 调味词条（`no_spicy`、`mild_spicy`、`extra_spicy`、`extra_numbing`、`sweet_tooth`、`savory_lover`、`extra_vinegar`、`extra_sauce`、`extra_scallion`）：完全匹配目标调料且无禁忌调料即命中；误放禁忌调料该步封顶 `25` 分。
     - 火候/加料词条（`high_wok_hei` 要求锅气 `>= 90`；`crispy_glaze` 要求指针命中核心 `perfectSpot`；`extra_rich_topping` 要求收尾额外点击加料按钮满 2 次）：达标即命中。
2. **评级、金币与重做机制**：
   - `S` (`90–100`, `1.35x`) / `A` (`75–89`, `1.10x`) / `B` (`50–74`, `1.00x`) 正常点亮该菜品「中华风味护照」明信片。
   - `F` (`< 50`, `0.50x`) 触发趣味“暗黑料理”彩蛋，支持 **【当场免费重做本单】** 或 **【收下安慰金接待下一位】**。
   - `单单金币 = Math.floor(basePrice * gradeMultiplier) + (modifierMatched ? 15 : 0)`。
3. **关卡星级与章节推进**：
   - 整关平均分 `>= 90` 得 **3 星**、`>= 78` 得 **2 星**、`>= 60` 得 **1 星**（解锁下一关）。
   - 通关第 4 关自动解锁第二章（巴蜀百味），通关第 8 关自动解锁第三章（潇湘火辣）；玩家也可随时通过顶栏【寻味地图】在已解锁关卡间自由重玩刷 S 级与全三星。

---

## 7. 视觉体系、AI 国潮美术清单与合成音效

### 7.1 随章节流转的国潮主题氛围
保持核心五色基底（宣纸暖米 `#FBF5E9`、朱砂红 `#D94E3B`、琉璃青 `#2E7D73`、鎏金黄 `#E8A838`、墨黑 `#23201E`），外画框装饰随章节微调情绪色：
- **京津胡同**：宫墙朱红与暖金灯笼
- **巴蜀夜市**：翠竹青与红油赤金
- **潇湘夜宵**：夜市霓虹暖橙与剁椒绯红

### 7.2 AI 国潮插画资产清单（共 21 张核心美术图）
通过并行 `image-generator` 统一以“现代国潮扁平插画风、墨线勾勒、暖调高食欲感”生成并输出至 `apps/web/public/assets/`：
- **3 张城市橱窗街景**（`bg/ch1-beijing.png` 胡同飞檐夜市、`bg/ch2-sichuan.png` 成都宽窄巷子竹影红灯、`bg/ch3-hunan.png` 长沙太平街烟火夜宵牌坊）。
- **6 位跨地域食客半身像**（`grandpa-zhang` 胡同大爷、`backpacker-leo` 外国背包客、`student-xiaoman` 元气学生、`spicy-duoduo` 川渝辣妹子、`foodie-xiang` 长沙夜宵老饕、`vlogger-jay` 美食探店博主）。
- **12 张成品菜风味明信片插画**（对应前 3 章全部 12 道名菜与小吃的高食欲特写插画）。

### 7.3 Web Audio API 烟火音效矩阵（`synthAudio.ts`）
纯代码合成零加载阻塞音效：木案板切菜/串签声、臭豆腐戳孔“噗嗤”酥脆声、热油下锅/泼滚油“滋啦”粉红噪音包络、铁锅猛火颠勺金属声、锅气爆发中国五声音阶琶音、熬糖气泡与玻璃糖壳“咔嚓”结晶声、国潮印章砸落鼓点。

---

## 8. 异常兜底与质量验证矩阵

1. **存储与无痕模式容错**：`LocalRepository` 使用 `@repo/game-core` 的 `PlayerSaveSchema.safeParse` 做读写校验与版本兜底；`localStorage` 不可用时无缝切换内存态存档。
2. **自动化单元测试（`packages/game-core` - Vitest）**：
   - 遍历断言全部 12 道实装菜谱的 `steps` 权重之和误差 `< 1e-6`，断言 8 大章节元数据与 12 关订单引用的 `recipeId`、`customerId` 100% 合法闭合。
   - 覆盖 `wok_toss` 与 `gentle_push` 评分曲线、京川湘各类口味词条命中与禁忌调料惩罚、首通奖励幂等性与总星数聚合准确性。
3. **生产构建与浏览器实机验收**：
   - `pnpm -r typecheck` 与 `pnpm --filter web build` 零报错。
   - 内置浏览器实机验证：黄金前 30 秒开火体验、跨京/川/湘三章微操组件交互、8 章寻味地图与风味护照分页浏览、`中/EN` 实时双语切换。

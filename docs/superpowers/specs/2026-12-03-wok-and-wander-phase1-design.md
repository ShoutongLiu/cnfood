# 《寻味小馆 / Wok & Wander》Phase 1 架构与详细设计规范

> **状态**：已对齐待审阅  
> **日期**：2026-12-03  
> **关联蓝图**：`/Volumes/selfmedia/download/Wok_and_Wander_游戏策划与技术方案.md`  
> **目标范围**：Phase 1 精品垂直切片（pnpm Monorepo 工程底座 + 第一章「北京胡同 · 街头烟火」3 关 3 道经典菜完整闭环 + AI 国潮插画 + Web Audio 合成 ASMR 音效 + 中英双语切换 + 中华风味护照本地存档）

---

## 1. 设计目标与范围边界（Scope）

### 1.1 核心体验目标
1. **黄金前 30 秒零教程破冰**：首次打开网页（无本地存档）跳过标题菜单与规则弹窗，直接进入第 1 关胡同餐车窗口接待首位食客，30 秒内完成第一份煎饼果子并触发国潮盖章结算。
2. **直觉化中餐微操与烟火气**：通过原生 `Canvas 2D` 60fps 指针交互与 `Web Audio API` 实时合成音效，还原画圈摊煎饼、铁锅猛火颠勺攒“锅气（Wok Hei）”、冰糖葫芦熬糖裹壳的声画爽感。
3. **端到端类型安全与平滑云端演进**：采用 `pnpm` Workspaces Monorepo 架构，将全部 Schema、动态评分公式与关卡配表沉淀在 `@repo/game-core`，前端经由全异步 `GameDataRepository` 读写数据，后续接入 `apps/api`（NestJS）无需改动任何 UI 与微操代码。

### 1.2 Phase 1 交付范围与延后项
- **本期包含（In Scope）**：
  - `pnpm` Monorepo 初始化（`packages/game-core`、`apps/web` Next.js App Router、`apps/api` NestJS 骨架预留）。
  - 9:16 竖屏餐车街机视口（移动端全屏沉浸，PC 端居中画框 + 两侧宣纸国潮装饰背景）。
  - 第一章「北京胡同 · 街头烟火」3 个关卡、3 道菜谱（煎饼果子、番茄炒蛋、冰糖葫芦）、4 位中外食客角色与双语趣味点单池。
  - 6 个参数化标准微操组件（`spread`、`chop`、`stir_fry`、`steam`、`season`、`garnish`）。
  - 动态权重评分引擎、S/A/B 国潮印章结算卡、低于 50 分“暗黑料理”彩蛋（支持当场免费重做本单）、关卡星级结算。
  - 中华风味护照弹窗（菜品印章收集、双语饮食典故明信片、3 步家庭复刻贴士）、章节选关抽屉、右上角 `中 / EN` 实时无刷新切换、静音开关。
- **延后至后续迭代（Out of Scope for Phase 1）**：
  - 第二至四章（巴蜀、岭南“一盅两件”双层蒸笼、江南共 9 道菜）。
  - 厨具等级数值购买与餐车外观商店（`ShopModal`）。
  - 每日神秘食客挑战、节气限定菜单、Canvas 离屏分享长图导出、NestJS + PostgreSQL 远端数据库同步实装。

---

## 2. Monorepo 工程架构与模块职责

```text
chinese-food-game/
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── docs/
│   └── superpowers/specs/
│       └── 2026-12-03-wok-and-wander-phase1-design.md
├── packages/
│   └── game-core/                        # @repo/game-core：零框架依赖的共享领域核心包
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── index.ts
│           ├── schemas/
│           │   ├── common.schema.ts      # 语言、五味标签、订单词条枚举与 Zod 定义
│           │   ├── recipe.schema.ts      # 6 类微操步骤判别联合类型与 RecipeConfig
│           │   ├── level.schema.ts       # 食客原型、订单槽位与 LevelConfig
│           │   └── save.schema.ts        # PlayerSave、单关记录、结算请求/响应 DTO
│           ├── engine/
│           │   ├── scoring.ts            # 动态权重评分、口味词条校验、评级与金币计算纯函数
│           │   └── progression.ts        # 关卡星级判定、首通奖励幂等结算、总星数聚合
│           └── data/
│               ├── recipes.ch1.ts        # 第一章 3 道菜谱完整配置
│               ├── customers.ch1.ts      # 4 类食客原型与双语点单/评价台词库
│               ├── levels.ch1.ts         # 第 1~3 关关卡配置
│               └── ui-dictionary.ts      # 界面通用文案中英双语词典
└── apps/
    ├── web/                              # Next.js (App Router) 游戏前端应用
    │   ├── package.json                  # 依赖 "@repo/game-core": "workspace:*"
    │   ├── next.config.ts
    │   ├── public/
    │   │   └── assets/                   # AI 生成的国潮背景、食客半身像、成品菜插画
    │   └── src/
    │       ├── app/
    │       │   ├── layout.tsx            # RSC：国潮配色 CSS 变量、字体加载、SEO Metadata
    │       │   ├── globals.css           # Tailwind CSS 与国潮印章/纸纹动画工具类
    │       │   └── page.tsx              # RSC：服务端外壳挂载客户端游戏主视口
    │       ├── components/
    │       │   ├── shell/
    │       │   │   ├── ArcadeFrame.tsx   # PC 9:16 居中街机餐车画框 + 移动端 100dvh 适配容器
    │       │   │   └── TopHudBar.tsx     # 顶栏：金币、总星数、选关入口、护照入口、音效与中/EN切换
    │       │   ├── stage/
    │       │   │   ├── GameStage.tsx     # 核心游戏主舞台（串联橱窗区与操作台）
    │       │   │   ├── WindowStage.tsx   # 上方 40%：胡同夜市橱窗、食客进出场、双语点单气泡
    │       │   │   └── KitchenBoard.tsx  # 下方 60%：步骤进度指示器 + 当前微操组件调度器
    │       │   ├── minigames/
    │       │   │   ├── SpreadGame.tsx    # 平底铁铛画圈摊煎饼 + 磕蛋摊匀 (Canvas 2D)
    │       │   │   ├── ChopGame.tsx      # 滑动切配食材 / 连点打蛋 / 竹签串山楂 (Canvas 2D)
    │       │   │   ├── StirFryGame.tsx   # 铁锅翻炒抛物线 + 猛火攒“锅气 WOK HEI” (Canvas 2D)
    │       │   │   ├── SteamSimmerGame.tsx # 熬糖/蒸煮指针绿区精准控温 (Canvas 2D)
    │       │   │   ├── SeasonGame.tsx    # 五味调料瓶点击投料（响应甜咸/辣度/多葱需求）
    │       │   │   └── GarnishGame.tsx   # 放薄脆折叠 / 撒葱花 / 旋转裹糖壳点睛 (Canvas 2D)
    │       │   └── modals/
    │       │       ├── DishResultCard.tsx # 单单品质盖章结算卡（含暗黑料理免费重做分支）
    │       │       ├── LevelClearModal.tsx # 整关星级与首通奖励结算弹窗
    │       │       ├── PassportModal.tsx # 中华风味护照与明信片详情（含 3 步家庭复刻）
    │       │       └── LevelSelectDrawer.tsx # 第一章关卡选择与老玩家待营业主面板
    │       ├── audio/
    │       │   └── synthAudio.ts         # Web Audio API 烟火 ASMR 与中国五声音阶合成器
    │       ├── services/
    │       │   ├── repository.ts         # GameDataRepository 异步接口契约
    │       │   └── localRepository.ts    # LocalStorage 实现（Zod 校验 + 内存态自动降级）
    │       └── store/
    │           └── useGameStore.ts       # Zustand 状态机：驱动单局 5 步状态流转与双语偏好
    └── api/                              # 预留 NestJS 后端包（共享 "@repo/game-core": "workspace:*"）
        ├── package.json
        └── src/
            └── contracts.ts              # 预留结算与存档同步 DTO 引用契约
```

### RSC 与 Client Components 边界原则
- `apps/web/src/app/layout.tsx` 与 `apps/web/src/app/page.tsx` 严格保持 **React Server Components (RSC)**，负责注入主题样式、视口配置与页面元信息。
- 仅交互式舞台入口 `GameStage.tsx` 及其子交互树使用 `"use client"`，避免非必要的客户端水合开销。

---

## 3. 核心数据模型与 Schema 规范（`@repo/game-core`）

### 3.1 多语言与订单口味词条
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

export const OrderModifierSchema = z.enum([
  'mild_spicy',     // 微辣
  'no_spicy',       // 不加辣
  'extra_scallion', // 多葱
  'sweet_tooth',    // 甜口党（加糖）
  'savory_lover',   // 咸口党（只放盐）
  'high_wok_hei',   // 锅气足（锅气槽 >= 90）
  'extra_sesame',   // 多撒白芝麻
  'crispy_glaze',   // 薄脆玻璃糖壳（熬糖命中核心高精准区）
]);
export type OrderModifier = z.infer<typeof OrderModifierSchema>;
```

### 3.2 6 类参数化微操步骤与菜谱配置（`RecipeConfig`）
每道菜由 3~4 个步骤组成，所有步骤的 `weight` 之和必须严格等于 `1.0`：

```ts
// packages/game-core/src/schemas/recipe.schema.ts
import { z } from 'zod';
import { LocalizedTextSchema, OrderModifierSchema } from './common.schema';

export const CondimentIdSchema = z.enum([
  'sweet_bean_sauce', // 甜面酱
  'chili_sauce',      // 油泼辣子
  'scallion_cilantro',// 葱花香菜
  'salt',             // 精盐
  'sugar',            // 白砂糖
  'white_sesame',     // 熟白芝麻
]);
export type CondimentId = z.infer<typeof CondimentIdSchema>;

export const RecipeStepSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('spread'),
    mode: z.literal('crepe_circle'),
    targetLoops: z.number().int().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('chop'),
    mode: z.enum(['slice_and_beat', 'skewer']),
    ingredient: z.string(),
    targetCount: z.number().int().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('stir_fry'),
    mode: z.literal('wok_toss'),
    wokHeiTarget: z.number().positive(),
    durationSec: z.number().positive(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('steam'),
    mode: z.literal('syrup_simmer'),
    sweetSpot: z.tuple([z.number(), z.number()]), // 最佳绿区 [0.62, 0.82]
    perfectSpot: z.tuple([z.number(), z.number()]), // 高精准琥珀区 [0.68, 0.76]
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
    mode: z.enum(['fold_cracker', 'sprinkle_scallion', 'coat_glaze']),
    ingredient: z.string(),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
]);

export const RecipeConfigSchema = z.object({
  id: z.enum(['jianbing', 'tomato_egg', 'tanghulu']),
  chapterId: z.literal('ch1_beijing'),
  name: LocalizedTextSchema,
  cookware: z.enum(['griddle', 'wok', 'syrup_pot']),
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

### 3.3 玩家存档结构（`PlayerSave`）
修复原蓝图缺少单关独立记录的问题，保证总星数不可重复刷取、首通奖励严格幂等：

```ts
// packages/game-core/src/schemas/save.schema.ts
import { z } from 'zod';
import { LanguageSchema } from './common.schema';

export const DishGradeSchema = z.enum(['S', 'A', 'B', 'F']);
export type DishGrade = z.infer<typeof DishGradeSchema>;

export const LevelRecordSchema = z.object({
  cleared: z.boolean(),
  bestStars: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  bestAvgScore: z.number().min(0).max(100),
  firstClearClaimed: z.boolean(),
});

export const PassportEntrySchema = z.object({
  unlocked: z.boolean(),
  bestGrade: DishGradeSchema,
  bestScore: z.number().min(0).max(100),
  cookedCount: z.number().int().nonnegative(),
});

export const PlayerSaveSchema = z.object({
  version: z.literal(1),
  lang: LanguageSchema,
  muted: z.boolean(),
  coins: z.number().int().nonnegative(),
  stars: z.number().int().nonnegative(), // 恒等于各关 bestStars 之和
  unlockedLevelId: z.number().int().min(1),
  levels: z.record(z.string(), LevelRecordSchema),
  passport: z.record(z.string(), PassportEntrySchema),
  updatedAt: z.string(),
});
export type PlayerSave = z.infer<typeof PlayerSaveSchema>;
```

### 3.4 关卡配置与异步仓储契约（`level.schema.ts` & `repository.ts`）
```ts
// packages/game-core/src/schemas/level.schema.ts
import { z } from 'zod';
import { LocalizedTextSchema, OrderModifierSchema } from './common.schema';

export const CustomerArchetypeIdSchema = z.enum([
  'grandpa_zhang',
  'backpacker_leo',
  'student_xiaoman',
  'vlogger_jay',
]);

export const LevelOrderSlotSchema = z.object({
  customerId: CustomerArchetypeIdSchema,
  recipeId: z.enum(['jianbing', 'tomato_egg', 'tanghulu']),
  modifier: OrderModifierSchema.optional(),
  dialogue: LocalizedTextSchema,
});

export const LevelConfigSchema = z.object({
  levelId: z.number().int().positive(),
  chapterId: z.literal('ch1_beijing'),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  orders: z.array(LevelOrderSlotSchema).min(3),
  firstClearCoins: z.number().int().nonnegative(),
});
export type LevelConfig = z.infer<typeof LevelConfigSchema>;
```

```ts
// apps/web/src/services/repository.ts
import type { DishGrade, PlayerSave } from '@repo/game-core';

export interface LevelSettlementPayload {
  levelId: number;
  orders: Array<{
    recipeId: 'jianbing' | 'tomato_egg' | 'tanghulu';
    score: number;
    grade: DishGrade;
    modifierMatched: boolean;
    earnedCoins: number;
  }>;
}

export interface GameDataRepository {
  loadSave(): Promise<PlayerSave>;
  savePreferences(prefs: Pick<PlayerSave, 'lang' | 'muted'>): Promise<PlayerSave>;
  recordDishCooked(entry: {
    recipeId: 'jianbing' | 'tomato_egg' | 'tanghulu';
    score: number;
    grade: DishGrade;
    earnedCoins: number;
  }): Promise<PlayerSave>;
  settleLevel(payload: LevelSettlementPayload): Promise<{
    save: PlayerSave;
    avgScore: number;
    earnedStars: 0 | 1 | 2 | 3;
    firstClearBonusCoins: number;
  }>;
  resetSave(): Promise<PlayerSave>;
}
```

---

## 4. 动态权重评分与经济平衡引擎

### 4.1 单道菜评分计算（满分 100）
1. **步骤基础表现分（`0–100`）**：
   - `spread`：根据画圈覆盖完整度与磕蛋摊平度输出 `60–100`（自动轨道吸附保底不低于 60 分，手抖友好）。
   - `chop`：根据切配/串签完成进度与节奏匀称度输出 `65–100`。
   - `stir_fry`：根据颠勺累计锅气值（`0–100`）映射得分；若食客携带 `high_wok_hei`，锅气值 `>= 90` 视为命中特殊需求。
   - `steam`（熬糖控温）：指针停在 `perfectSpot` 得 `100` 分，停在 `sweetSpot` 绿区得 `85–95` 分，偏离绿区按距离衰减至 `25–75` 分；若食客携带 `crispy_glaze`，必须停在 `perfectSpot` 才视为命中特殊需求。
   - `season`：对比玩家投入的调料计数与目标配比（基础要求或 `modifierRules[modifier]` 覆盖要求）：
     - 完全命中所有必选调料且无禁忌调料、满足最小次数（如 `extra_scallion` 点击葱花 `>= 2` 次）：`100` 分，且标记对应口味词条命中。
     - 漏放必选调料：每缺一项扣 `35` 分。
     - 误放禁忌调料（如 `no_spicy` 放了辣酱、`savory_lover` 放了白糖）：步骤得分封顶 `25` 分，口味词条判定为未命中。
   - `garnish`：完成薄脆折叠、撒葱花或糖衣旋转裹壳即得 `85–100` 仪式感高分；若食客携带 `extra_sesame`，撒芝麻满 2 次得 `100` 分并命中词条。
2. **加权总分与评级**：
   - `score = Math.round(sum(stepScore_i * stepWeight_i))`
   - 评级区间：
     - `S`（`90–100`）：倍率 `1.35x`，鎏金印章「绝妙 · Authentic」，首次或更高评级更新风味护照。
     - `A`（`75–89`）：倍率 `1.10x`，朱砂红印章「美味 · Delicious」，点亮风味护照。
     - `B`（`50–74`）：倍率 `1.00x`，琉璃青印章「不错 · Tasty」，点亮风味护照并给出改进提示。
     - `F`（`< 50`）：倍率 `0.50x`，墨黑趣味印章「暗黑料理 · Oops!」，不点亮护照，弹出 **【当场免费重做本单】** 与 **【收下安慰金下一位】** 双选项。
3. **金币与关卡星级公式**：
   - `earnedCoins = Math.floor(recipe.basePrice * gradeMultiplier) + (modifierMatched ? 15 : 0)`
   - 整关所有订单完成后计算平均分 `avgScore`：
     - `avgScore >= 90` → **3 星**
     - `avgScore >= 78` → **2 星**
     - `avgScore >= 60` → **1 星**（解锁下一关，若首次通关额外发放 `firstClearCoins`）
     - `avgScore < 60` → **0 星**（保留单菜已得金币，提示再次挑战冲击星级）

---

## 5. 第一章「北京胡同 · 街头烟火」内容规格

### 5.1 3 道经典菜谱配表设计
| 菜品 ID | 名称 | 基础价 | 微操步骤与权重 (`sum = 1.0`) | 支持口味词条 |
| :--- | :--- | :--- | :--- | :--- |
| `jianbing` | 煎饼果子 / *Jianbing* | 22 金币 | ① `spread[crepe_circle]` (0.35)<br>② `season` 甜面酱/辣酱/葱花 (0.35)<br>③ `garnish[fold_cracker]` 放薄脆折叠 (0.30) | `mild_spicy`、`no_spicy`、`extra_scallion` |
| `tomato_egg` | 番茄炒蛋 / *Tomato & Egg Stir-Fry* | 28 金币 | ① `chop[slice_and_beat]` 切番茄打蛋 (0.20)<br>② `stir_fry[wok_toss]` 猛火合炒攒锅气 (0.40)<br>③ `season` 盐/糖调味 (0.25)<br>④ `garnish[sprinkle_scallion]` 撒葱花 (0.15) | `sweet_tooth`、`savory_lover`、`high_wok_hei` |
| `tanghulu` | 冰糖葫芦 / *Tanghulu* | 25 金币 | ① `chop[skewer]` 竹签串红果 (0.25)<br>② `steam[syrup_simmer]` 熬琥珀冰糖温控 (0.45)<br>③ `garnish[coat_glaze]` 裹糖壳撒白芝麻 (0.30) | `crispy_glaze`、`extra_sesame` |

### 5.2 4 位中外食客原型（`customers.ch1.ts`）
1. **胡同张大爷（Hutong Grandpa Zhang）**：地道老北京常客，偏爱咸口番茄炒蛋、多葱煎饼果子，说话接地气京味儿十足。
2. **背包客里奥（Backpacker Leo）**：第一次来中国的海外旅行者，好奇心强但不太能吃辣（常点 `no_spicy` 煎饼果子或 `crispy_glaze` 冰糖葫芦）。
3. **放学馋嘴学生林小满（Student Xiaoman）**：甜口番茄炒蛋忠实拥护者（`sweet_tooth`）与多芝麻糖葫芦爱好者。
4. **探店博主阿杰（Food Vlogger Jay）**：追求极致猛火烟火气（`high_wok_hei`）与微辣重口（`mild_spicy`）。

### 5.3 3 个递进关卡节奏
- **第 1 关《胡同晨光 · Morning in the Hutong》**：3 位食客，全煎饼果子订单（第 1 单无复杂限制保送爽感，第 2~3 单引入 `no_spicy` 与 `extra_scallion`），首通奖励 `+50 金币`，解锁第 2 关与顶栏【风味护照 / 选关】入口。
- **第 2 关《家常甜咸战 · Sweet vs. Savory》**：4 位食客，解锁番茄炒蛋（混搭煎饼果子），重点体验铁锅颠勺触发金色祥云“锅气 WOK HEI!”与南北甜咸党调味对决，首通奖励 `+70 金币`。
- **第 3 关《冬夜糖雪球 · Winter Sugar Glaze》**：5 位食客，解锁冰糖葫芦，三道菜随机轮换组合出单，考核精准熬糖控温与多品类切换，首通奖励 `+100 金币`（集齐第一章全部 3 张风味明信片点亮“北京胡同满贯”徽章）。

---

## 6. 现代国潮视觉、9:16 视口与 AI 美术清单

### 6.1 色彩与排版规范
- **宣纸暖米** `#FBF5E9`（主底色）、**朱砂红** `#D94E3B`（主按钮/印章/重点标签）、**琉璃青** `#2E7D73`（餐车窗框/次级徽章）、**鎏金黄** `#E8A838`（锅气祥云火焰/S 级高光）、**墨黑** `#23201E`（描边与正文）。
- **双语同屏角标**：菜名、印章与锅气特效统一采用主语言大字 + 副语言精致副标（例如中文态显示 `番茄炒蛋 · Tomato & Egg`，英文态显示 `Tomato & Egg · 番茄炒蛋`；锅气满槽弹出 `锅气 WOK HEI!`）。

### 6.2 9:16 一屏双区布局
- **外框容器（`ArcadeFrame`）**：移动端占满 `100dvh × 100vw`；桌面端居中固定比例 `height: min(92dvh, 860px); aspect-ratio: 9 / 16`，外围渲染深墨色胡同砖瓦纹理与朱红灯笼微光氛围背景。
- **上方 40%（`WindowStage`）**：顶部悬浮半透明国潮状态栏（金币、总星数、护照图标、选关图标、静音按钮、`中/EN` 切换）；中部为胡同夜市背景、食客角色弹性入场立绘、双语点单气泡（口味词条以醒目朱砂红/琉璃青胶囊高亮）。
- **下方 60%（`KitchenBoard`）**：顶部显示当前菜名与步骤进度圆点（如 `1/3 摊饼 → 2/3 刷酱 → 3/3 薄脆折叠`），中央为自适应高清 DPI 的 `Canvas 2D` 厨具微操区，底部显示简短直觉操作提示与提交按钮。

### 6.3 AI 国潮插画资产清单（共 8 张静态核心图）
由内置 `image-generator` 统一以“现代国潮扁平插画风、粗细墨线描边、暖米与朱砂琉璃配色、高食欲感”生成并存放于 `apps/web/public/assets/`：
1. `bg/beijing-hutong-window.png`：北京胡同黄昏夜市餐车窗外街景（飞檐、红灯笼、暖黄烟火光晕）。
2. `customers/grandpa-zhang.png`：胡同张大爷半身像（慈祥笑容、中式盘扣马甲）。
3. `customers/backpacker-leo.png`：外国青年背包客半身像（背旅行包、期待眼神）。
4. `customers/student-xiaoman.png`：国潮校服围巾女孩半身像（元气馋嘴表情）。
5. `customers/vlogger-jay.png`：戴潮流眼镜手持相机的美食博主半身像。
6. `dishes/jianbing-card.png`：对半切开露出酥脆薄脆、油亮酱汁与葱花的煎饼果子特写插画。
7. `dishes/tomato-egg-card.png`：青花瓷盘盛装、红亮浓汁包裹金黄滑蛋与翠绿葱花的番茄炒蛋特写插画。
8. `dishes/tanghulu-card.png`：晶莹琥珀糖壳反光、点缀白芝麻的冰糖葫芦特写插画。

---

## 7. Web Audio API 程序化音效合成系统（`synthAudio.ts`）

零外部 MP3 阻塞加载，通过 `AudioContext` 实时合成 6 类高辨识度音效：
1. **`playChop()`**：三角波瞬态下降音高（`260Hz → 90Hz`，`45ms`）叠加短促带通白噪音，还原木案板“笃笃”切菜与竹签穿刺声。
2. **`playSizzle(intensity)`**：粉红噪音通过动态调制低通滤波器（`800Hz–3200Hz`），模拟面糊上铁铛、食材下热油锅的“滋啦”爆香声。
3. **`playWokToss()` & `playWokHeiBurst()`**：颠勺时触发铁锅金属泛音短脉冲 + 火焰低频滤波轰鸣；锅气满槽瞬间奏响中国五声音阶上行清脆泛音琶音（`C5 - D5 - E5 - G5 - A5 - C6`）。
4. **`playBubbleTick()` & `playSugarCrack()`**：熬糖指针移动时触发轻柔气泡正弦短音；裹糖衣完成触发双脉冲高频清脆“咔嚓”玻璃糖壳结晶声。
5. **`playCondimentPop()`**：投料时按次数逐级微升音高的轻快水滴木鱼音。
6. **`playStampSeal(grade)`**：结算印章砸落时的低频鼓点冲击（`95Hz → 38Hz`）配合对应评级的五声音阶和弦（S 级明亮宫调大三度共鸣，F 级滑稽下行滑音）。

**音频解锁机制**：在根容器绑定一次性 `pointerdown` / `keydown` 监听器，若 `audioCtx.state === 'suspended'` 立即同步调用 `audioCtx.resume()`，彻底规避 iOS Safari / Chrome 自动播放限制。

---

## 8. 异常兜底与质量验证策略

### 8.1 边界与异常容错
- **首次进入 vs 二次访问状态流转**：`LocalRepository.loadSave()` 检查是否存在历史通关记录（`levels['1']?.cleared`）。若未通关第 1 关，直接启动第 1 关第 1 位食客点单（零弹窗开火）；若已通关第 1 关，二次打开网页进入餐车待营业态并展开选关面板，玩家也可一键继续下一关。
- **存储异常降级**：若隐私模式禁用 `localStorage`、JSON 损坏或 Zod Schema 校验不通过，`LocalRepository` 自动回退至内存态默认存档并捕获所有 `DOMException`，保证游戏全程可玩不崩溃。
- **Canvas 高分屏与尺寸自适应**：所有微操 Canvas 监听 `ResizeObserver` 并乘算 `window.devicePixelRatio`（上限设为 `2` 兼顾移动端发热与清晰度），窗口缩放或横竖屏切换不拉伸变形。
- **Pointer Capture 防断触**：画圈摊饼、颠勺拖动与裹糖衣均使用 `setPointerCapture(e.pointerId)`，手指或鼠标短暂滑出画布边缘也不会中断手势。

### 8.2 验证矩阵
1. **领域层单元测试（`packages/game-core` - Vitest）**：
   - 校验全部 3 道菜 `steps` 权重总和严格等于 `1.0`。
   - 验证动态评分函数：S/A/B/F 边界分数、口味词条命中奖励（`+15` 金币）、禁忌调料误放扣分、甜咸党冲突用例。
   - 验证关卡结算纯函数：星级平均分阈值（`60 / 78 / 90`）、重复刷关总 `stars` 不膨胀、首通金币仅发放一次。
2. **构建与类型安全检查**：
   - `pnpm -r typecheck` 与 `pnpm --filter web build` 零错误通过。
3. **浏览器真实交互端到端验收**：
   - 启动本地开发服务器，在内置浏览器验证：首次打开直达第 1 关开火、完成煎饼果子/番茄炒蛋/冰糖葫芦微操全流程、右上角 `中/EN` 实时切换无闪烁、点亮并查看中华风味护照双语明信片、刷新页面验证本地存档恢复。

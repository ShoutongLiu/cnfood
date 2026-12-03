# 《寻味小馆 / Wok & Wander》首期多章节实现计划 (Implementation Plan)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 基于 `pnpm` Monorepo 构建中英双语国潮美食网页小游戏《寻味小馆 / Wok & Wander》，一次性搭建 8 大地域章节总版图架构，并完整实装前 3 章（京津胡同、巴蜀川菜、潇湘湘菜）共 12 关、12 道「名菜+小吃」60fps 微操闭环、AI 国潮美术、Web Audio 合成音效与中华风味护照存档体系。

**Architecture:** 采用 `pnpm` Workspaces 分层架构：`packages/game-core` 承载零 UI 依赖的 Zod 数据契约、动态权重评分纯函数、跨章节推进引擎及全部菜谱/关卡静态数据；`apps/web` 基于 Next.js App Router 构建，外壳保持 RSC，交互区采用 React/Tailwind UI 层 + 原生 `Canvas 2D` 微操画布 + `Zustand` 单局状态机 + 全异步 `GameDataRepository` 本地适配器；`apps/api` 预留消费同一 `@repo/game-core` 包的后端契约。

**Tech Stack:** pnpm Workspaces, TypeScript 5, Zod 3.24, Vitest 3, Next.js 15 (App Router), React 19, Tailwind CSS 4, Zustand 5, Lucide React, Canvas 2D + Pointer Events API, Web Audio API.

## Global Constraints

- **内部包协议**：`apps/web` 与 `apps/api` 引用共享核心包必须声明 `"@repo/game-core": "workspace:*"`。
- **依赖安装规范**：所有依赖安装命令必须在仓库根目录使用 `pnpm add <pkg> -F <workspace>` 过滤语法，禁止切换子目录执行安装。
- **RSC / Client 边界**：`apps/web/src/app/layout.tsx` 与 `apps/web/src/app/page.tsx` 严禁添加 `"use client"`；仅交互组件树声明 `"use client"`。
- **Git 二进制调用**：当前 macOS 沙箱环境下统一使用 `/Library/Developer/CommandLineTools/usr/bin/git` 执行版本提交。
- **色彩与视口铁律**：主配色锁定宣纸暖米 `#FBF5E9`、朱砂红 `#D94E3B`、琉璃青 `#2E7D73`、鎏金黄 `#E8A838`、墨黑 `#23201E`；主视口采用 9:16 竖屏街机餐车画框（上 40% 橱窗 + 下 60% 操作台）。
- **数值铁律**：每道实装菜谱的 `steps[].weight` 之和误差必须 `< 1e-6`；关卡星级按整关平均分 `60 / 78 / 90` 映射 `1 / 2 / 3` 星；`PlayerSave.stars` 恒等于各关 `bestStars` 之和。

---

### Task 1: Monorepo 底座与 `@repo/game-core` 核心 Schema 及评分推进引擎（TDD）

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `tsconfig.base.json`
- Create: `.gitignore`
- Create: `packages/game-core/package.json`
- Create: `packages/game-core/tsconfig.json`
- Create: `packages/game-core/vitest.config.ts`
- Create: `packages/game-core/src/schemas/common.schema.ts`
- Create: `packages/game-core/src/schemas/chapter.schema.ts`
- Create: `packages/game-core/src/schemas/recipe.schema.ts`
- Create: `packages/game-core/src/schemas/level.schema.ts`
- Create: `packages/game-core/src/schemas/save.schema.ts`
- Create: `packages/game-core/src/engine/scoring.ts`
- Create: `packages/game-core/src/engine/progression.ts`
- Create: `packages/game-core/src/__tests__/engine.test.ts`
- Create: `apps/api/package.json`
- Create: `apps/api/tsconfig.json`
- Create: `apps/api/src/contracts.ts`

**Interfaces:**
- Consumes: 无（根工程起始任务）
- Produces:
  - Schemas & Types: `Language`, `LocalizedText`, `ChapterId`, `PlayableRecipeId`, `CondimentId`, `OrderModifier`, `ChapterMeta`, `RecipeStep`, `RecipeConfig`, `CustomerArchetype`, `LevelOrderSlot`, `LevelConfig`, `DishGrade`, `PlayerSave`
  - Engine Functions:
    - `evaluateSeasonStep(step: Extract<RecipeStep, { type: 'season' }>, addedCounts: Partial<Record<CondimentId, number>>, modifier?: OrderModifier): { stepScore: number; modifierMatched: boolean }`
    - `calculateDishOutcome(params: { recipe: RecipeConfig; stepScores: number[]; modifier?: OrderModifier; modifierMatchedFromStep?: boolean }): { totalScore: number; grade: DishGrade; modifierMatched: boolean; earnedCoins: number }`
    - `calculateLevelStars(avgScore: number): 0 | 1 | 2 | 3`
    - `createInitialSave(lang?: Language): PlayerSave`
    - `applyDishToSave(save: PlayerSave, entry: { recipeId: PlayableRecipeId; score: number; grade: DishGrade; earnedCoins: number }): PlayerSave`
    - `applyLevelSettlement(save: PlayerSave, params: { level: LevelConfig; orderScores: number[]; totalPlayableLevels: number }): { save: PlayerSave; avgScore: number; earnedStars: 0 | 1 | 2 | 3; firstClearBonusCoins: number }`

- [ ] **Step 1: 创建 Monorepo 根配置、`packages/game-core` 与 `apps/api` 包声明并安装依赖**

```json
// package.json
{
  "name": "wok-and-wander-monorepo",
  "private": true,
  "packageManager": "pnpm@10.33.2",
  "scripts": {
    "dev": "pnpm --filter web dev",
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "typecheck": "pnpm -r typecheck"
  }
}
```

```yaml
# pnpm-workspace.yaml
packages:
  - "packages/*"
  - "apps/*"
```

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noUncheckedIndexedAccess": false
  }
}
```

```gitignore
# .gitignore
node_modules/
.next/
dist/
coverage/
*.tsbuildinfo
.DS_Store
```

```json
// packages/game-core/package.json
{
  "name": "@repo/game-core",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "exports": {
    ".": "./src/index.ts"
  },
  "scripts": {
    "test": "vitest run",
    "typecheck": "tsc --noEmit",
    "build": "tsc --noEmit"
  }
}
```

```json
// packages/game-core/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "noEmit": true
  },
  "include": ["src/**/*.ts"]
}
```

```ts
// packages/game-core/vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
  },
});
```

```json
// apps/api/package.json
{
  "name": "api",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "dependencies": {
    "@repo/game-core": "workspace:*"
  },
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "tsc --noEmit",
    "test": "node -e \"console.log('api contract ok')\""
  }
}
```

```json
// apps/api/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "noEmit": true
  },
  "include": ["src/**/*.ts"]
}
```

Run:
```bash
pnpm add zod@^3.24.2 -F @repo/game-core && pnpm add -D typescript@^5.8.2 vitest@^3.0.8 @types/node@^22.13.9 -F @repo/game-core && pnpm add -D typescript@^5.8.2 -F api
```

- [ ] **Step 2: 编写 `@repo/game-core` 评分与关卡推进的失败单元测试**

```ts
// packages/game-core/src/__tests__/engine.test.ts
import { describe, expect, it } from 'vitest';
import {
  calculateDishOutcome,
  calculateLevelStars,
  evaluateSeasonStep,
} from '../engine/scoring';
import {
  applyDishToSave,
  applyLevelSettlement,
  createInitialSave,
} from '../engine/progression';
import type { LevelConfig } from '../schemas/level.schema';
import type { RecipeConfig } from '../schemas/recipe.schema';

const mockTomatoEgg: RecipeConfig = {
  id: 'tomato_egg',
  chapterId: 'ch1_beijing',
  category: 'famous_dish',
  name: { zh: '番茄炒蛋', en: 'Tomato & Egg Stir-Fry', pinyin: 'Fanqie Chaodan' },
  cookware: 'wok',
  basePrice: 26,
  illustrationAsset: '/assets/dishes/tomato-egg.png',
  steps: [
    {
      type: 'chop',
      mode: 'slice_and_beat',
      ingredient: 'tomato_and_egg',
      targetCount: 6,
      instruction: { zh: '切番茄并打散蛋液', en: 'Slice tomatoes & beat eggs' },
      weight: 0.2,
    },
    {
      type: 'stir_fry',
      mode: 'wok_toss',
      targetProgress: 100,
      durationSec: 10,
      instruction: { zh: '猛火翻炒出沙', en: 'Stir-fry over high heat' },
      weight: 0.4,
    },
    {
      type: 'season',
      availableCondiments: ['salt', 'sugar', 'scallion_cilantro'],
      baseRequired: ['salt'],
      modifierRules: [
        { modifier: 'sweet_tooth', required: ['salt', 'sugar'] },
        { modifier: 'savory_lover', required: ['salt'], forbidden: ['sugar'] },
      ],
      instruction: { zh: '按食客口味调味', en: 'Season to guest preference' },
      weight: 0.25,
    },
    {
      type: 'garnish',
      mode: 'sprinkle',
      ingredient: 'scallion',
      instruction: { zh: '撒葱花装盘', en: 'Sprinkle scallions' },
      weight: 0.15,
    },
  ],
  postcard: {
    origin: { zh: '国民家常菜', en: 'Home-Style Classic' },
    story: { zh: '甜咸皆宜的国民第一菜。', en: 'Beloved sweet-or-savory classic.' },
    homeTips: {
      zh: ['鸡蛋加少许水更滑嫩', '番茄炒出红沙汁', '出锅前合炒锁汁'],
      en: ['Whisk water into eggs', 'Cook tomatoes until jammy', 'Toss together briefly'],
    },
  },
};

describe('scoring engine', () => {
  it('rewards sweet_tooth when both salt and sugar are added, and penalizes savory_lover if sugar is added', () => {
    const seasonStep = mockTomatoEgg.steps[2];
    if (seasonStep.type !== 'season') throw new Error('Expected season step');

    const sweetOk = evaluateSeasonStep(seasonStep, { salt: 1, sugar: 1 }, 'sweet_tooth');
    expect(sweetOk).toEqual({ stepScore: 100, modifierMatched: true });

    const savoryViolated = evaluateSeasonStep(seasonStep, { salt: 1, sugar: 1 }, 'savory_lover');
    expect(savoryViolated.stepScore).toBeLessThanOrEqual(25);
    expect(savoryViolated.modifierMatched).toBe(false);
  });

  it('computes S grade coins with modifier tip and F grade comfort coins without tip', () => {
    const sOutcome = calculateDishOutcome({
      recipe: mockTomatoEgg,
      stepScores: [95, 95, 100, 95],
      modifier: 'sweet_tooth',
      modifierMatchedFromStep: true,
    });
    expect(sOutcome.totalScore).toBe(96);
    expect(sOutcome.grade).toBe('S');
    expect(sOutcome.modifierMatched).toBe(true);
    // floor(26 * 1.35) + 15 = 35 + 15 = 50
    expect(sOutcome.earnedCoins).toBe(50);

    const fOutcome = calculateDishOutcome({
      recipe: mockTomatoEgg,
      stepScores: [40, 30, 25, 40],
      modifier: 'savory_lover',
      modifierMatchedFromStep: false,
    });
    expect(fOutcome.totalScore).toBe(32);
    expect(fOutcome.grade).toBe('F');
    expect(fOutcome.earnedCoins).toBe(13);
  });

  it('maps level average score to 0-3 stars accurately', () => {
    expect(calculateLevelStars(59.9)).toBe(0);
    expect(calculateLevelStars(60)).toBe(1);
    expect(calculateLevelStars(78)).toBe(2);
    expect(calculateLevelStars(90)).toBe(3);
  });
});

describe('progression engine', () => {
  const mockLevel1: LevelConfig = {
    levelId: 1,
    chapterId: 'ch1_beijing',
    title: { zh: '胡同晨光', en: 'Hutong Morning' },
    subtitle: { zh: '第一单煎饼', en: 'First Jianbing' },
    orders: [
      {
        customerId: 'grandpa_zhang',
        recipeId: 'tomato_egg',
        dialogue: { zh: '来盘番茄炒蛋！', en: 'Tomato and egg please!' },
      },
    ],
    firstClearCoins: 50,
  };

  it('unlocks passport only on non-F grades and keeps total stars non-inflating across replays', () => {
    let save = createInitialSave('zh');
    save = applyDishToSave(save, { recipeId: 'tomato_egg', score: 35, grade: 'F', earnedCoins: 13 });
    expect(save.passport.tomato_egg?.unlocked).toBeFalsy();

    save = applyDishToSave(save, { recipeId: 'tomato_egg', score: 84, grade: 'A', earnedCoins: 28 });
    expect(save.passport.tomato_egg).toEqual({
      unlocked: true,
      bestGrade: 'A',
      bestScore: 84,
      cookedCount: 1,
    });

    const firstClear = applyLevelSettlement(save, {
      level: mockLevel1,
      orderScores: [80, 82, 84],
      totalPlayableLevels: 12,
    });
    expect(firstClear.earnedStars).toBe(2);
    expect(firstClear.firstClearBonusCoins).toBe(50);
    expect(firstClear.save.stars).toBe(2);
    expect(firstClear.save.unlockedLevelId).toBe(2);

    // Replay same level with 3 stars: total stars becomes 3 (not 2 + 3 = 5), and firstClearBonusCoins is 0
    const replay = applyLevelSettlement(firstClear.save, {
      level: mockLevel1,
      orderScores: [92, 95, 94],
      totalPlayableLevels: 12,
    });
    expect(replay.earnedStars).toBe(3);
    expect(replay.firstClearBonusCoins).toBe(0);
    expect(replay.save.stars).toBe(3);
  });
});
```

- [ ] **Step 3: 运行单元测试验证失败（Red）**

Run: `pnpm --filter @repo/game-core test`
Expected: FAIL（提示 `../engine/scoring` 与 `../engine/progression` 不存在）

- [ ] **Step 4: 实现全部 Schema、评分引擎、推进引擎及 `apps/api` 契约文件**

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
  'jianbing',
  'tomato_egg',
  'tanghulu',
  'peking_duck',
  'mapo_tofu',
  'dandan_noodles',
  'kung_pao_chicken',
  'brown_sugar_ciba',
  'chili_pork_stir_fry',
  'stinky_tofu',
  'tangyou_baba',
  'chopped_chili_fish_head',
]);
export type PlayableRecipeId = z.infer<typeof PlayableRecipeIdSchema>;

export const CondimentIdSchema = z.enum([
  'sweet_bean_sauce',
  'chili_oil',
  'scallion_cilantro',
  'cucumber_julienne',
  'salt',
  'sugar',
  'pixian_douban',
  'sichuan_peppercorn',
  'sesame_paste',
  'black_vinegar',
  'soy_sauce',
  'fermented_black_bean',
  'garlic_mash',
  'red_chopped_chili',
  'yellow_chili',
]);
export type CondimentId = z.infer<typeof CondimentIdSchema>;

export const OrderModifierSchema = z.enum([
  'no_spicy',
  'mild_spicy',
  'extra_spicy',
  'extra_numbing',
  'extra_scallion',
  'sweet_tooth',
  'savory_lover',
  'extra_vinegar',
  'extra_sauce',
  'high_wok_hei',
  'crispy_glaze',
  'extra_rich_topping',
]);
export type OrderModifier = z.infer<typeof OrderModifierSchema>;
```

```ts
// packages/game-core/src/schemas/chapter.schema.ts
import { z } from 'zod';
import { ChapterIdSchema, LocalizedTextSchema } from './common.schema';

export const ChapterMetaSchema = z.object({
  id: ChapterIdSchema,
  order: z.number().int().min(1).max(8),
  playable: z.boolean(),
  title: LocalizedTextSchema,
  city: LocalizedTextSchema,
  cuisineTag: LocalizedTextSchema,
  accentColor: z.string(),
  windowBgAsset: z.string().optional(),
  unlockLevelId: z.number().int().positive().optional(),
  previewDishes: z.array(LocalizedTextSchema).length(4),
});
export type ChapterMeta = z.infer<typeof ChapterMetaSchema>;
```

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
    availableCondiments: z.array(CondimentIdSchema).min(2),
    baseRequired: z.array(CondimentIdSchema).min(1),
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
export type RecipeStep = z.infer<typeof RecipeStepSchema>;

export const DishCategorySchema = z.enum(['famous_dish', 'street_snack']);
export type DishCategory = z.infer<typeof DishCategorySchema>;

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

```ts
// packages/game-core/src/schemas/level.schema.ts
import { z } from 'zod';
import {
  ChapterIdSchema,
  LocalizedTextSchema,
  OrderModifierSchema,
  PlayableRecipeIdSchema,
} from './common.schema';

export const CustomerArchetypeIdSchema = z.enum([
  'grandpa_zhang',
  'backpacker_leo',
  'student_xiaoman',
  'spicy_duoduo',
  'foodie_xiang',
  'vlogger_jay',
]);
export type CustomerArchetypeId = z.infer<typeof CustomerArchetypeIdSchema>;

export const CustomerArchetypeSchema = z.object({
  id: CustomerArchetypeIdSchema,
  name: LocalizedTextSchema,
  title: LocalizedTextSchema,
  avatarAsset: z.string(),
  reactions: z.object({
    S: LocalizedTextSchema,
    A: LocalizedTextSchema,
    B: LocalizedTextSchema,
    F: LocalizedTextSchema,
  }),
});
export type CustomerArchetype = z.infer<typeof CustomerArchetypeSchema>;

export const LevelOrderSlotSchema = z.object({
  customerId: CustomerArchetypeIdSchema,
  recipeId: PlayableRecipeIdSchema,
  modifier: OrderModifierSchema.optional(),
  dialogue: LocalizedTextSchema,
});
export type LevelOrderSlot = z.infer<typeof LevelOrderSlotSchema>;

export const LevelConfigSchema = z.object({
  levelId: z.number().int().min(1).max(12),
  chapterId: ChapterIdSchema,
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  orders: z.array(LevelOrderSlotSchema).min(3),
  firstClearCoins: z.number().int().nonnegative(),
});
export type LevelConfig = z.infer<typeof LevelConfigSchema>;
```

```ts
// packages/game-core/src/schemas/save.schema.ts
import { z } from 'zod';
import { LanguageSchema, PlayableRecipeIdSchema } from './common.schema';

export const DishGradeSchema = z.enum(['S', 'A', 'B', 'F']);
export type DishGrade = z.infer<typeof DishGradeSchema>;

export const LevelRecordSchema = z.object({
  cleared: z.boolean(),
  bestStars: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  bestAvgScore: z.number().min(0).max(100),
  firstClearClaimed: z.boolean(),
});
export type LevelRecord = z.infer<typeof LevelRecordSchema>;

export const PassportEntrySchema = z.object({
  unlocked: z.boolean(),
  bestGrade: DishGradeSchema,
  bestScore: z.number().min(0).max(100),
  cookedCount: z.number().int().nonnegative(),
});
export type PassportEntry = z.infer<typeof PassportEntrySchema>;

export const PlayerSaveSchema = z.object({
  version: z.literal(1),
  lang: LanguageSchema,
  muted: z.boolean(),
  coins: z.number().int().nonnegative(),
  stars: z.number().int().nonnegative(),
  unlockedLevelId: z.number().int().min(1),
  levels: z.record(z.string(), LevelRecordSchema),
  passport: z.record(z.string(), PassportEntrySchema),
  updatedAt: z.string(),
});
export type PlayerSave = z.infer<typeof PlayerSaveSchema>;

export const SubmitLevelDtoSchema = z.object({
  levelId: z.number().int().min(1),
  orders: z.array(
    z.object({
      recipeId: PlayableRecipeIdSchema,
      score: z.number().min(0).max(100),
      grade: DishGradeSchema,
      modifierMatched: z.boolean(),
      earnedCoins: z.number().int().nonnegative(),
    }),
  ),
});
export type SubmitLevelDto = z.infer<typeof SubmitLevelDtoSchema>;
```

```ts
// packages/game-core/src/engine/scoring.ts
import type { CondimentId, OrderModifier } from '../schemas/common.schema';
import type { RecipeConfig, RecipeStep } from '../schemas/recipe.schema';
import type { DishGrade } from '../schemas/save.schema';

const GRADE_MULTIPLIERS: Record<DishGrade, number> = {
  S: 1.35,
  A: 1.1,
  B: 1.0,
  F: 0.5,
};

export const MODIFIER_TIP_COINS = 15;

export function evaluateSeasonStep(
  step: Extract<RecipeStep, { type: 'season' }>,
  addedCounts: Partial<Record<CondimentId, number>>,
  modifier?: OrderModifier,
): { stepScore: number; modifierMatched: boolean } {
  const matchedRule = modifier
    ? step.modifierRules?.find((r) => r.modifier === modifier)
    : undefined;

  const required = matchedRule ? matchedRule.required : step.baseRequired;
  const forbidden = matchedRule?.forbidden ?? [];
  const minCounts = matchedRule?.minCounts ?? [];

  for (const bad of forbidden) {
    if ((addedCounts[bad] ?? 0) > 0) {
      return { stepScore: 25, modifierMatched: false };
    }
  }

  let score = 100;
  let allRequiredMet = true;

  for (const req of required) {
    if ((addedCounts[req] ?? 0) < 1) {
      score -= 35;
      allRequiredMet = false;
    }
  }

  for (const mc of minCounts) {
    if ((addedCounts[mc.condiment] ?? 0) < mc.count) {
      score -= 20;
      allRequiredMet = false;
    }
  }

  const clampedScore = Math.max(15, Math.min(100, score));
  return {
    stepScore: clampedScore,
    modifierMatched: Boolean(matchedRule) && allRequiredMet,
  };
}

export function mapScoreToGrade(score: number): DishGrade {
  if (score >= 90) return 'S';
  if (score >= 75) return 'A';
  if (score >= 50) return 'B';
  return 'F';
}

export function calculateDishOutcome(params: {
  recipe: RecipeConfig;
  stepScores: number[];
  modifier?: OrderModifier;
  modifierMatchedFromStep?: boolean;
}): {
  totalScore: number;
  grade: DishGrade;
  modifierMatched: boolean;
  earnedCoins: number;
} {
  const { recipe, stepScores, modifier, modifierMatchedFromStep = false } = params;
  const weightedSum = recipe.steps.reduce((acc, step, idx) => {
    const raw = stepScores[idx] ?? 0;
    const bounded = Math.max(0, Math.min(100, raw));
    return acc + bounded * step.weight;
  }, 0);

  const totalScore = Math.max(0, Math.min(100, Math.round(weightedSum)));
  const grade = mapScoreToGrade(totalScore);
  const modifierMatched = Boolean(modifier) && grade !== 'F' && modifierMatchedFromStep;
  const baseCoins = Math.floor(recipe.basePrice * GRADE_MULTIPLIERS[grade]);
  const earnedCoins = baseCoins + (modifierMatched ? MODIFIER_TIP_COINS : 0);

  return {
    totalScore,
    grade,
    modifierMatched,
    earnedCoins,
  };
}

export function calculateLevelStars(avgScore: number): 0 | 1 | 2 | 3 {
  if (avgScore >= 90) return 3;
  if (avgScore >= 78) return 2;
  if (avgScore >= 60) return 1;
  return 0;
}
```

```ts
// packages/game-core/src/engine/progression.ts
import type { Language, PlayableRecipeId } from '../schemas/common.schema';
import type { LevelConfig } from '../schemas/level.schema';
import type { DishGrade, PlayerSave } from '../schemas/save.schema';
import { calculateLevelStars } from './scoring';

const GRADE_RANK: Record<DishGrade, number> = { F: 0, B: 1, A: 2, S: 3 };

export function createInitialSave(lang: Language = 'zh'): PlayerSave {
  return {
    version: 1,
    lang,
    muted: false,
    coins: 0,
    stars: 0,
    unlockedLevelId: 1,
    levels: {},
    passport: {},
    updatedAt: new Date().toISOString(),
  };
}

export function applyDishToSave(
  save: PlayerSave,
  entry: {
    recipeId: PlayableRecipeId;
    score: number;
    grade: DishGrade;
    earnedCoins: number;
  },
): PlayerSave {
  const nextCoins = save.coins + entry.earnedCoins;
  const nextPassport = { ...save.passport };

  if (entry.grade !== 'F') {
    const prev = nextPassport[entry.recipeId];
    const bestGrade =
      prev && GRADE_RANK[prev.bestGrade] >= GRADE_RANK[entry.grade]
        ? prev.bestGrade
        : entry.grade;
    const bestScore = prev ? Math.max(prev.bestScore, entry.score) : entry.score;
    const cookedCount = (prev?.cookedCount ?? 0) + 1;

    nextPassport[entry.recipeId] = {
      unlocked: true,
      bestGrade,
      bestScore,
      cookedCount,
    };
  }

  return {
    ...save,
    coins: nextCoins,
    passport: nextPassport,
    updatedAt: new Date().toISOString(),
  };
}

export function applyLevelSettlement(
  save: PlayerSave,
  params: {
    level: LevelConfig;
    orderScores: number[];
    totalPlayableLevels: number;
  },
): {
  save: PlayerSave;
  avgScore: number;
  earnedStars: 0 | 1 | 2 | 3;
  firstClearBonusCoins: number;
} {
  const { level, orderScores, totalPlayableLevels } = params;
  const avgScore =
    orderScores.length > 0
      ? Math.round((orderScores.reduce((a, b) => a + b, 0) / orderScores.length) * 10) / 10
      : 0;

  const earnedStars = calculateLevelStars(avgScore);
  const key = String(level.levelId);
  const prevRecord = save.levels[key];
  const clearedNow = earnedStars >= 1;

  const firstClearBonusCoins =
    clearedNow && !prevRecord?.firstClearClaimed ? level.firstClearCoins : 0;

  const bestStars = Math.max(prevRecord?.bestStars ?? 0, earnedStars) as 0 | 1 | 2 | 3;
  const bestAvgScore = Math.max(prevRecord?.bestAvgScore ?? 0, avgScore);

  const nextLevels = {
    ...save.levels,
    [key]: {
      cleared: Boolean(prevRecord?.cleared || clearedNow),
      bestStars,
      bestAvgScore,
      firstClearClaimed: Boolean(prevRecord?.firstClearClaimed || clearedNow),
    },
  };

  const totalStars = Object.values(nextLevels).reduce((sum, rec) => sum + rec.bestStars, 0);
  const nextUnlockedLevelId = clearedNow
    ? Math.min(totalPlayableLevels, Math.max(save.unlockedLevelId, level.levelId + 1))
    : save.unlockedLevelId;

  return {
    save: {
      ...save,
      coins: save.coins + firstClearBonusCoins,
      stars: totalStars,
      unlockedLevelId: nextUnlockedLevelId,
      levels: nextLevels,
      updatedAt: new Date().toISOString(),
    },
    avgScore,
    earnedStars,
    firstClearBonusCoins,
  };
}
```

```ts
// packages/game-core/src/index.ts
export * from './schemas/common.schema';
export * from './schemas/chapter.schema';
export * from './schemas/recipe.schema';
export * from './schemas/level.schema';
export * from './schemas/save.schema';
export * from './engine/scoring';
export * from './engine/progression';
```

```ts
// apps/api/src/contracts.ts
import type { PlayerSave, SubmitLevelDto } from '@repo/game-core';

export interface SyncSaveResponseDto {
  save: PlayerSave;
  syncedAt: string;
}

export interface SubmitLevelResponseDto {
  request: SubmitLevelDto;
  verifiedStars: 0 | 1 | 2 | 3;
  bonusCoins: number;
}
```

- [ ] **Step 5: 运行测试与类型检查确认全部通过（Green）并提交**

Run: `pnpm --filter @repo/game-core test && pnpm -r typecheck`
Expected: PASS（`engine.test.ts` 全部用例通过，`game-core` 与 `api` 类型检查零错误）

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add .
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(game-core): scaffold pnpm monorepo and implement schemas, scoring, and progression engine"
```

---

### Task 2: 8 大地域章节总表、前 3 章（京·川·湘）12 道菜谱、12 关编排与双语词典（TDD）

**Files:**
- Create: `packages/game-core/src/data/chapters.ts`
- Create: `packages/game-core/src/data/customers.ts`
- Create: `packages/game-core/src/data/recipes.ch1.ts`
- Create: `packages/game-core/src/data/recipes.ch2.ts`
- Create: `packages/game-core/src/data/recipes.ch3.ts`
- Create: `packages/game-core/src/data/levels.ts`
- Create: `packages/game-core/src/data/ui-dictionary.ts`
- Modify: `packages/game-core/src/index.ts`
- Create: `packages/game-core/src/__tests__/data-integrity.test.ts`

**Interfaces:**
- Consumes: Task 1 中的全部 Zod Schema 与类型定义
- Produces:
  - `CHAPTER_REGISTRY: ChapterMeta[]`（8 章：前 3 章 `playable: true`，第 4–8 章 `playable: false` 预告）
  - `CUSTOMERS: Record<CustomerArchetypeId, CustomerArchetype>`（6 位中外/地域特色食客）
  - `PLAYABLE_RECIPES: Record<PlayableRecipeId, RecipeConfig>` 及 `PLAYABLE_RECIPE_LIST: RecipeConfig[]`（12 道菜：每章 2 名菜 + 2 小吃）
  - `LEVELS: LevelConfig[]`（第 1–12 关完整订单流）
  - `CONDIMENT_META: Record<CondimentId, { label: LocalizedText; color: string; emoji: string }>`
  - `MODIFIER_META: Record<OrderModifier, { label: LocalizedText; badgeColor: 'red' | 'teal' | 'gold' }>`
  - `UI_TEXT` 双语界面词典与辅助函数 `t(text: LocalizedText, lang: Language): string`

- [ ] **Step 1: 编写配表完整性与权重闭合单元测试（Red）**

```ts
// packages/game-core/src/__tests__/data-integrity.test.ts
import { describe, expect, it } from 'vitest';
import {
  ChapterMetaSchema,
  CondimentIdSchema,
  CustomerArchetypeSchema,
  LevelConfigSchema,
  OrderModifierSchema,
  RecipeConfigSchema,
} from '../index';
import { CHAPTER_REGISTRY } from '../data/chapters';
import { CUSTOMERS } from '../data/customers';
import { LEVELS } from '../data/levels';
import { CH1_RECIPES } from '../data/recipes.ch1';
import { CH2_RECIPES } from '../data/recipes.ch2';
import { CH3_RECIPES } from '../data/recipes.ch3';
import { CONDIMENT_META, MODIFIER_META } from '../data/ui-dictionary';

const ALL_RECIPES = [...CH1_RECIPES, ...CH2_RECIPES, ...CH3_RECIPES];

describe('game-core static data integrity', () => {
  it('registers all 8 regional chapters with 3 playable and 5 upcoming chapters', () => {
    expect(CHAPTER_REGISTRY).toHaveLength(8);
    for (const ch of CHAPTER_REGISTRY) {
      expect(() => ChapterMetaSchema.parse(ch)).not.toThrow();
    }
    expect(CHAPTER_REGISTRY.filter((c) => c.playable)).toHaveLength(3);
  });

  it('validates all 12 recipes (2 famous_dish + 2 street_snack per playable chapter) and step weights sum to 1.0', () => {
    expect(ALL_RECIPES).toHaveLength(12);
    for (const chId of ['ch1_beijing', 'ch2_sichuan', 'ch3_hunan'] as const) {
      const chRecipes = ALL_RECIPES.filter((r) => r.chapterId === chId);
      expect(chRecipes).toHaveLength(4);
      expect(chRecipes.filter((r) => r.category === 'famous_dish')).toHaveLength(2);
      expect(chRecipes.filter((r) => r.category === 'street_snack')).toHaveLength(2);
    }

    for (const recipe of ALL_RECIPES) {
      expect(() => RecipeConfigSchema.parse(recipe)).not.toThrow();
      const weightSum = recipe.steps.reduce((sum, s) => sum + s.weight, 0);
      expect(Math.abs(weightSum - 1)).toBeLessThan(1e-6);
    }
  });

  it('validates all 6 customers, 12 levels, and ensures every condiment and modifier has bilingual metadata', () => {
    expect(Object.keys(CUSTOMERS)).toHaveLength(6);
    for (const c of Object.values(CUSTOMERS)) {
      expect(() => CustomerArchetypeSchema.parse(c)).not.toThrow();
    }

    expect(LEVELS).toHaveLength(12);
    const recipeIds = new Set(ALL_RECIPES.map((r) => r.id));
    for (const lvl of LEVELS) {
      expect(() => LevelConfigSchema.parse(lvl)).not.toThrow();
      for (const order of lvl.orders) {
        expect(recipeIds.has(order.recipeId)).toBe(true);
        expect(CUSTOMERS[order.customerId]).toBeDefined();
      }
    }

    for (const cond of CondimentIdSchema.options) {
      expect(CONDIMENT_META[cond].label.zh.length).toBeGreaterThan(0);
      expect(CONDIMENT_META[cond].label.en.length).toBeGreaterThan(0);
    }
    for (const mod of OrderModifierSchema.options) {
      expect(MODIFIER_META[mod].label.zh.length).toBeGreaterThan(0);
      expect(MODIFIER_META[mod].label.en.length).toBeGreaterThan(0);
    }
  });
});
```

- [ ] **Step 2: 运行测试确认失败（Red）**

Run: `pnpm --filter @repo/game-core test`
Expected: FAIL（提示 `../data/chapters` 等模块未找到）

- [ ] **Step 3: 实现 8 大地域章节表、6 位食客、京·川·湘 12 道菜谱、12 关编排与双语词典**

创建以下数据模块并完整录入规范第 2 节与第 5 节定义的全部内容：
- `packages/game-core/src/data/chapters.ts`：定义 `ch1_beijing`（`#D94E3B`, `/assets/bg/ch1-beijing.png`）、`ch2_sichuan`（`#2E7D73`, `/assets/bg/ch2-sichuan.png`, `unlockLevelId: 5`）、`ch3_hunan`（`#C83E2B`, `/assets/bg/ch3-hunan.png`, `unlockLevelId: 9`）及第 4~8 章（粤、苏浙、西北、云贵、东北，`playable: false`，附 4 道预告代表菜双语名称）。
- `packages/game-core/src/data/customers.ts`：录入 `grandpa_zhang`、`backpacker_leo`、`student_xiaoman`、`spicy_duoduo`、`foodie_xiang`、`vlogger_jay` 共 6 位食客的中英名称、头衔、立绘路径 `/assets/customers/<kebab-id>.png` 以及 S/A/B/F 四档地道口吻双语短评。
- `packages/game-core/src/data/recipes.ch1.ts`：录入 `jianbing`（小吃）、`tomato_egg`（名菜）、`tanghulu`（小吃）、`peking_duck`（名菜），含精确步骤模式、调味规则、插画路径 `/assets/dishes/<kebab-id>.png` 与双语风味明信片（含 3 步家庭复刻贴士）。
- `packages/game-core/src/data/recipes.ch2.ts`：录入 `mapo_tofu`（名菜，`gentle_push`）、`dandan_noodles`（小吃）、`kung_pao_chicken`（名菜，`wok_toss`）、`brown_sugar_ciba`（小吃）。
- `packages/game-core/src/data/recipes.ch3.ts`：录入 `chili_pork_stir_fry`（名菜）、`stinky_tofu`（小吃，`poke_holes`）、`tangyou_baba`（小吃，`gentle_push`）、`chopped_chili_fish_head`（名菜，`high_steam` + `pour_hot`）。
- `packages/game-core/src/data/levels.ts`：编排第 1–12 关（每章 4 关，第 1 关 3 单无门槛破冰，后续每关 3–5 单循序渐进组合新菜与旧菜复盘，配置生动双语点单台词与 `modifier`）。
- `packages/game-core/src/data/ui-dictionary.ts`：提供 `CONDIMENT_META`、`MODIFIER_META`、`UI_TEXT` 与 `t(text, lang)`，并在 `packages/game-core/src/index.ts` 中统一导出 `CHAPTER_REGISTRY`、`CUSTOMERS`、`PLAYABLE_RECIPES`、`PLAYABLE_RECIPE_LIST`、`LEVELS`、`CONDIMENT_META`、`MODIFIER_META`、`UI_TEXT`、`t`。

- [ ] **Step 4: 运行 `@repo/game-core` 全量测试与类型检查并提交（Green）**

Run: `pnpm --filter @repo/game-core test && pnpm -r typecheck`
Expected: PASS（`engine.test.ts` 与 `data-integrity.test.ts` 全部通过）

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add packages/game-core
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(game-core): add 8-chapter map registry, 12 Beijing/Sichuan/Hunan recipes, 12 levels, and bilingual dictionary"
```

---

### Task 3: Next.js (`apps/web`) 初始化、异步 `LocalRepository` 与 `Zustand` 游戏状态机（TDD）

**Files:**
- Create: `apps/web/package.json`
- Create: `apps/web/tsconfig.json`
- Create: `apps/web/next.config.ts`
- Create: `apps/web/postcss.config.mjs`
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/src/services/repository.ts`
- Create: `apps/web/src/services/localRepository.ts`
- Create: `apps/web/src/store/useGameStore.ts`
- Create: `apps/web/src/__tests__/store-and-repo.test.ts`

**Interfaces:**
- Consumes: `@repo/game-core` 导出的 Schema、评分/推进纯函数与静态数据集
- Produces:
  - `GameDataRepository` 接口与 `createLocalRepository(storage?: Storage): GameDataRepository`
  - `useGameStore` Zustand Hook，暴露状态：
    - `hydrated: boolean`, `save: PlayerSave`
    - `phase: 'cooking' | 'dish_result' | 'level_clear'`
    - `activeModal: 'none' | 'map' | 'passport'`
    - `currentLevelId: number`, `currentOrderIndex: number`, `currentStepIndex: number`
    - `stepScores: number[]`, `currentModifierMatched: boolean`
    - `lastDishOutcome: { recipeId: PlayableRecipeId; totalScore: number; grade: DishGrade; modifierMatched: boolean; earnedCoins: number } | null`
    - `levelOrderScores: number[]`
    - `lastLevelSummary: { avgScore: number; earnedStars: 0 | 1 | 2 | 3; firstClearBonusCoins: number } | null`
  - Actions:
    - `initGame(): Promise<void>`（首次未通关第 1 关直接进入第 1 关第 1 单开火；已通关老玩家加载最新已解锁关卡并默认打开或可随时切换地图）
    - `startLevel(levelId: number): void`
    - `completeCurrentStep(result: { stepScore: number; modifierMatched?: boolean }): Promise<void>`
    - `retryCurrentOrder(): void`（F 级暗黑料理当场重做当前食客订单，不推进 `currentOrderIndex`）
    - `nextOrderOrSettleLevel(): Promise<void>`
    - `toggleLanguage(): Promise<void>`
    - `toggleMute(): Promise<void>`
    - `setActiveModal(modal: 'none' | 'map' | 'passport'): void`

- [ ] **Step 1: 创建 `apps/web` 工程配置并安装 Next.js、React、Tailwind、Zustand 与测试依赖**

```json
// apps/web/package.json
{
  "name": "web",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@repo/game-core": "workspace:*"
  },
  "scripts": {
    "dev": "next dev --port 3000",
    "build": "next build",
    "start": "next start --port 3000",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  }
}
```

```json
// apps/web/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "preserve",
    "noEmit": true,
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "src/**/*.ts", "src/**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

```ts
// apps/web/next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@repo/game-core'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

```js
// apps/web/postcss.config.mjs
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
export default config;
```

```ts
// apps/web/vitest.config.ts
import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
  },
});
```

Run:
```bash
pnpm add next@^15.2.0 react@^19.0.0 react-dom@^19.0.0 zustand@^5.0.3 lucide-react@^0.477.0 -F web && pnpm add -D typescript@^5.8.2 @types/node@^22.13.9 @types/react@^19.0.10 @types/react-dom@^19.0.4 tailwindcss@^4.0.9 @tailwindcss/postcss@^4.0.9 vitest@^3.0.8 -F web
```

- [ ] **Step 2: 编写 `LocalRepository` 与 `useGameStore` 失败单元测试（Red）**

```ts
// apps/web/src/__tests__/store-and-repo.test.ts
import { describe, expect, it } from 'vitest';
import { createLocalRepository } from '../services/localRepository';
import { createGameStore } from '../store/useGameStore';

function createMemoryStorage(broken = false): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    key: (i: number) => Array.from(map.keys())[i] ?? null,
    getItem: (k: string) => {
      if (broken) throw new Error('Quota/Privacy blocked');
      return map.get(k) ?? null;
    },
    setItem: (k: string, v: string) => {
      if (broken) throw new Error('Quota/Privacy blocked');
      map.set(k, v);
    },
    removeItem: (k: string) => map.delete(k),
  };
}

describe('LocalRepository & GameStore', () => {
  it('gracefully falls back to in-memory save when storage throws or holds corrupted JSON', async () => {
    const brokenRepo = createLocalRepository(createMemoryStorage(true));
    const save = await brokenRepo.loadSave();
    expect(save.version).toBe(1);
    expect(save.unlockedLevelId).toBe(1);

    const mem = createMemoryStorage(false);
    mem.setItem('wok_and_wander_save_v1', '{not-valid-json');
    const corruptRepo = createLocalRepository(mem);
    const recovered = await corruptRepo.loadSave();
    expect(recovered.coins).toBe(0);
  });

  it('drops brand-new player straight into Level 1 Order 1 and supports F-grade free retry', async () => {
    const repo = createLocalRepository(createMemoryStorage(false));
    const store = createGameStore(repo);

    await store.getState().initGame();
    expect(store.getState().currentLevelId).toBe(1);
    expect(store.getState().currentOrderIndex).toBe(0);
    expect(store.getState().activeModal).toBe('none');
    expect(store.getState().phase).toBe('cooking');

    // Level 1 Order 1 is jianbing (3 steps): intentionally score < 50 -> F grade
    await store.getState().completeCurrentStep({ stepScore: 30 });
    await store.getState().completeCurrentStep({ stepScore: 25 });
    await store.getState().completeCurrentStep({ stepScore: 30 });

    expect(store.getState().phase).toBe('dish_result');
    expect(store.getState().lastDishOutcome?.grade).toBe('F');

    // Retry current order without advancing order index
    store.getState().retryCurrentOrder();
    expect(store.getState().phase).toBe('cooking');
    expect(store.getState().currentOrderIndex).toBe(0);
    expect(store.getState().currentStepIndex).toBe(0);
  });
});
```

- [ ] **Step 3: 运行测试确认失败（Red）**

Run: `pnpm --filter web test`
Expected: FAIL（`localRepository` 与 `useGameStore` 尚未创建）

- [ ] **Step 4: 实现 `repository.ts`、`localRepository.ts` 与 `useGameStore.ts`**

```ts
// apps/web/src/services/repository.ts
import type { DishGrade, PlayableRecipeId, PlayerSave } from '@repo/game-core';

export interface GameDataRepository {
  loadSave(): Promise<PlayerSave>;
  savePreferences(prefs: Partial<Pick<PlayerSave, 'lang' | 'muted'>>): Promise<PlayerSave>;
  recordDishCooked(entry: {
    recipeId: PlayableRecipeId;
    score: number;
    grade: DishGrade;
    earnedCoins: number;
  }): Promise<PlayerSave>;
  settleLevel(params: {
    levelId: number;
    orderScores: number[];
  }): Promise<{
    save: PlayerSave;
    avgScore: number;
    earnedStars: 0 | 1 | 2 | 3;
    firstClearBonusCoins: number;
  }>;
  resetSave(): Promise<PlayerSave>;
}
```

```ts
// apps/web/src/services/localRepository.ts
import {
  LEVELS,
  PlayerSaveSchema,
  applyDishToSave,
  applyLevelSettlement,
  createInitialSave,
  type PlayerSave,
} from '@repo/game-core';
import type { GameDataRepository } from './repository';

const STORAGE_KEY = 'wok_and_wander_save_v1';

export function createLocalRepository(customStorage?: Storage): GameDataRepository {
  let memoryFallback: PlayerSave = createInitialSave('zh');

  const getStorage = (): Storage | null => {
    if (customStorage) return customStorage;
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    return null;
  };

  const persist = (save: PlayerSave): PlayerSave => {
    memoryFallback = save;
    const storage = getStorage();
    if (storage) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(save));
      } catch {
        // Keep memoryFallback when storage quota or privacy mode blocks write
      }
    }
    return save;
  };

  const readCurrent = (): PlayerSave => {
    const storage = getStorage();
    if (!storage) return memoryFallback;
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return persist(memoryFallback);
      const parsed = PlayerSaveSchema.safeParse(JSON.parse(raw));
      if (!parsed.success) return persist(createInitialSave('zh'));
      memoryFallback = parsed.data;
      return parsed.data;
    } catch {
      return memoryFallback;
    }
  };

  return {
    async loadSave() {
      return readCurrent();
    },
    async savePreferences(prefs) {
      const current = readCurrent();
      return persist({
        ...current,
        ...prefs,
        updatedAt: new Date().toISOString(),
      });
    },
    async recordDishCooked(entry) {
      const current = readCurrent();
      return persist(applyDishToSave(current, entry));
    },
    async settleLevel({ levelId, orderScores }) {
      const current = readCurrent();
      const level = LEVELS.find((l) => l.levelId === levelId) ?? LEVELS[0];
      const result = applyLevelSettlement(current, {
        level,
        orderScores,
        totalPlayableLevels: LEVELS.length,
      });
      persist(result.save);
      return result;
    },
    async resetSave() {
      return persist(createInitialSave(memoryFallback.lang));
    },
  };
}

export const localRepository = createLocalRepository();
```

```ts
// apps/web/src/store/useGameStore.ts
import {
  LEVELS,
  PLAYABLE_RECIPES,
  calculateDishOutcome,
  createInitialSave,
  type DishGrade,
  type PlayableRecipeId,
  type PlayerSave,
} from '@repo/game-core';
import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand';
import { localRepository } from '../services/localRepository';
import type { GameDataRepository } from '../services/repository';

export interface DishOutcomeState {
  recipeId: PlayableRecipeId;
  totalScore: number;
  grade: DishGrade;
  modifierMatched: boolean;
  earnedCoins: number;
}

export interface GameStoreState {
  hydrated: boolean;
  save: PlayerSave;
  phase: 'cooking' | 'dish_result' | 'level_clear';
  activeModal: 'none' | 'map' | 'passport';
  currentLevelId: number;
  currentOrderIndex: number;
  currentStepIndex: number;
  stepScores: number[];
  currentModifierMatched: boolean;
  lastDishOutcome: DishOutcomeState | null;
  levelOrderScores: number[];
  lastLevelSummary: {
    avgScore: number;
    earnedStars: 0 | 1 | 2 | 3;
    firstClearBonusCoins: number;
  } | null;
  initGame: () => Promise<void>;
  startLevel: (levelId: number) => void;
  completeCurrentStep: (result: { stepScore: number; modifierMatched?: boolean }) => Promise<void>;
  retryCurrentOrder: () => void;
  nextOrderOrSettleLevel: () => Promise<void>;
  toggleLanguage: () => Promise<void>;
  toggleMute: () => Promise<void>;
  setActiveModal: (modal: 'none' | 'map' | 'passport') => void;
}

export function createGameStore(repo: GameDataRepository = localRepository) {
  return createStore<GameStoreState>((set, get) => ({
    hydrated: false,
    save: createInitialSave('zh'),
    phase: 'cooking',
    activeModal: 'none',
    currentLevelId: 1,
    currentOrderIndex: 0,
    currentStepIndex: 0,
    stepScores: [],
    currentModifierMatched: false,
    lastDishOutcome: null,
    levelOrderScores: [],
    lastLevelSummary: null,

    async initGame() {
      const save = await repo.loadSave();
      const firstLevelCleared = Boolean(save.levels['1']?.cleared);
      set({
        hydrated: true,
        save,
        currentLevelId: save.unlockedLevelId,
        currentOrderIndex: 0,
        currentStepIndex: 0,
        stepScores: [],
        currentModifierMatched: false,
        phase: 'cooking',
        // 黄金前 30 秒：未通关第 1 关的新玩家零弹窗直接进第 1 关接单；老玩家打开寻味地图自主选关或继续
        activeModal: firstLevelCleared ? 'map' : 'none',
      });
    },

    startLevel(levelId) {
      set({
        currentLevelId: levelId,
        currentOrderIndex: 0,
        currentStepIndex: 0,
        stepScores: [],
        currentModifierMatched: false,
        lastDishOutcome: null,
        levelOrderScores: [],
        lastLevelSummary: null,
        phase: 'cooking',
        activeModal: 'none',
      });
    },

    async completeCurrentStep({ stepScore, modifierMatched }) {
      const state = get();
      const level = LEVELS.find((l) => l.levelId === state.currentLevelId) ?? LEVELS[0];
      const order = level.orders[state.currentOrderIndex] ?? level.orders[0];
      const recipe = PLAYABLE_RECIPES[order.recipeId];

      const nextScores = [...state.stepScores, stepScore];
      const nextMatched = state.currentModifierMatched || Boolean(modifierMatched);

      if (state.currentStepIndex + 1 < recipe.steps.length) {
        set({
          currentStepIndex: state.currentStepIndex + 1,
          stepScores: nextScores,
          currentModifierMatched: nextMatched,
        });
        return;
      }

      const outcome = calculateDishOutcome({
        recipe,
        stepScores: nextScores,
        modifier: order.modifier,
        modifierMatchedFromStep: nextMatched,
      });

      // F 级先展示结果卡供玩家决定“免费重做”还是“收下安慰金下一单”，不立即落盘扣名额
      if (outcome.grade === 'F') {
        set({
          phase: 'dish_result',
          stepScores: nextScores,
          currentModifierMatched: nextMatched,
          lastDishOutcome: { recipeId: recipe.id, ...outcome },
        });
        return;
      }

      const updatedSave = await repo.recordDishCooked({
        recipeId: recipe.id,
        score: outcome.totalScore,
        grade: outcome.grade,
        earnedCoins: outcome.earnedCoins,
      });

      set({
        save: updatedSave,
        phase: 'dish_result',
        stepScores: nextScores,
        currentModifierMatched: nextMatched,
        lastDishOutcome: { recipeId: recipe.id, ...outcome },
      });
    },

    retryCurrentOrder() {
      set({
        phase: 'cooking',
        currentStepIndex: 0,
        stepScores: [],
        currentModifierMatched: false,
        lastDishOutcome: null,
      });
    },

    async nextOrderOrSettleLevel() {
      const state = get();
      const level = LEVELS.find((l) => l.levelId === state.currentLevelId) ?? LEVELS[0];
      const last = state.lastDishOutcome;

      let latestSave = state.save;
      if (last?.grade === 'F') {
        latestSave = await repo.recordDishCooked({
          recipeId: last.recipeId,
          score: last.totalScore,
          grade: 'F',
          earnedCoins: last.earnedCoins,
        });
      }

      const updatedOrderScores = [...state.levelOrderScores, last?.totalScore ?? 0];

      if (state.currentOrderIndex + 1 < level.orders.length) {
        set({
          save: latestSave,
          phase: 'cooking',
          currentOrderIndex: state.currentOrderIndex + 1,
          currentStepIndex: 0,
          stepScores: [],
          currentModifierMatched: false,
          lastDishOutcome: null,
          levelOrderScores: updatedOrderScores,
        });
        return;
      }

      const summary = await repo.settleLevel({
        levelId: level.levelId,
        orderScores: updatedOrderScores,
      });

      set({
        save: summary.save,
        phase: 'level_clear',
        levelOrderScores: updatedOrderScores,
        lastLevelSummary: {
          avgScore: summary.avgScore,
          earnedStars: summary.earnedStars,
          firstClearBonusCoins: summary.firstClearBonusCoins,
        },
      });
    },

    async toggleLanguage() {
      const nextLang = get().save.lang === 'zh' ? 'en' : 'zh';
      const save = await repo.savePreferences({ lang: nextLang });
      set({ save });
    },

    async toggleMute() {
      const nextMuted = !get().save.muted;
      const save = await repo.savePreferences({ muted: nextMuted });
      set({ save });
    },

    setActiveModal(modal) {
      set({ activeModal: modal });
    },
  }));
}

export const gameStore = createGameStore();
export function useGameStore<T>(selector: (state: GameStoreState) => T): T {
  return useStore(gameStore, selector);
}
```

- [ ] **Step 5: 运行测试与类型校验确认通过并提交（Green）**

Run: `pnpm --filter web test && pnpm -r typecheck`
Expected: PASS

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add apps/web package.json pnpm-lock.yaml
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(web): initialize Next.js app, async LocalRepository, and Zustand game state machine"
```

---

### Task 4: Web Audio API 程序化烟火 ASMR 与五声音阶音效引擎（TDD）

**Files:**
- Create: `apps/web/src/audio/synthAudio.ts`
- Create: `apps/web/src/__tests__/synthAudio.test.ts`

**Interfaces:**
- Consumes: `@repo/game-core` 中的 `DishGrade`
- Produces:
  - `soundEngine` 单例，包含：
    - `setMuted(muted: boolean): void`
    - `unlock(): void`
    - `playChop(): void`
    - `playPokeCrisp(): void`
    - `playSizzle(durationSec?: number): void`
    - `playWokToss(): void`
    - `playWokHeiBurst(): void`
    - `playBubbleTick(): void`
    - `playSugarCrack(): void`
    - `playCondimentPop(pitchStep?: number): void`
    - `playStampSeal(grade: DishGrade): void`

- [ ] **Step 1: 编写无头 SSR 环境与静音开关安全调用单元测试（Red）**

```ts
// apps/web/src/__tests__/synthAudio.test.ts
import { describe, expect, it } from 'vitest';
import { soundEngine } from '../audio/synthAudio';

describe('soundEngine SSR & mute safety', () => {
  it('never throws in Node/SSR environment where AudioContext is absent', () => {
    expect(() => {
      soundEngine.unlock();
      soundEngine.setMuted(false);
      soundEngine.playChop();
      soundEngine.playPokeCrisp();
      soundEngine.playSizzle(0.15);
      soundEngine.playWokToss();
      soundEngine.playWokHeiBurst();
      soundEngine.playBubbleTick();
      soundEngine.playSugarCrack();
      soundEngine.playCondimentPop(2);
      soundEngine.playStampSeal('S');
      soundEngine.playStampSeal('F');
      soundEngine.setMuted(true);
      soundEngine.playChop();
    }).not.toThrow();
  });
});
```

- [ ] **Step 2: 运行测试确认失败（Red）**

Run: `pnpm --filter web test`
Expected: FAIL（`../audio/synthAudio` 不存在）

- [ ] **Step 3: 实现 `synthAudio.ts` 程序化烟火音效与五声音阶合成器**

```ts
// apps/web/src/audio/synthAudio.ts
import type { DishGrade } from '@repo/game-core';

class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureCtx();
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.18,
    delay = 0,
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  private playNoise(duration: number, bandpassHz: number, gainPeak = 0.12): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.85 * b0 + white * 0.15;
      data[i] = b0;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = bandpassHz;
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    const t0 = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t0);
  }

  playChop(): void {
    this.playTone(250, 88, 0.055, 'triangle', 0.22);
    this.playNoise(0.04, 1600, 0.08);
  }

  playPokeCrisp(): void {
    this.playNoise(0.065, 2800, 0.16);
    this.playTone(620, 210, 0.05, 'sine', 0.14);
  }

  playSizzle(durationSec = 0.24): void {
    this.playNoise(durationSec, 2200, 0.13);
  }

  playWokToss(): void {
    this.playTone(180, 95, 0.09, 'sawtooth', 0.1);
    this.playNoise(0.11, 1400, 0.12);
  }

  playWokHeiBurst(): void {
    // 宫商角徵羽 C5-D5-E5-G5-A5-C6 五声音阶上行祥云音效
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    pentatonic.forEach((hz, i) => {
      this.playTone(hz, hz * 1.01, 0.18, 'sine', 0.14, i * 0.045);
    });
    this.playNoise(0.28, 1900, 0.12);
  }

  playBubbleTick(): void {
    this.playTone(420, 660, 0.05, 'sine', 0.09);
  }

  playSugarCrack(): void {
    this.playTone(1320, 880, 0.045, 'triangle', 0.16, 0);
    this.playTone(1760, 1180, 0.05, 'triangle', 0.16, 0.055);
  }

  playCondimentPop(pitchStep = 0): void {
    const base = 392 * Math.pow(1.08, pitchStep % 6);
    this.playTone(base, base * 1.35, 0.075, 'sine', 0.15);
  }

  playStampSeal(grade: DishGrade): void {
    this.playTone(96, 38, 0.18, 'sine', 0.28, 0);
    if (grade === 'F') {
      this.playTone(310, 155, 0.32, 'sawtooth', 0.12, 0.08);
      return;
    }
    const chord =
      grade === 'S'
        ? [523.25, 659.25, 783.99, 1046.5]
        : grade === 'A'
          ? [523.25, 659.25, 783.99]
          : [440, 587.33];
    chord.forEach((hz, idx) => {
      this.playTone(hz, hz, 0.28, 'triangle', 0.12, 0.06 + idx * 0.035);
    });
  }
}

export const soundEngine = new SynthAudioEngine();
```

- [ ] **Step 4: 运行测试并提交（Green）**

Run: `pnpm --filter web test && pnpm --filter web typecheck`
Expected: PASS

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add apps/web/src/audio apps/web/src/__tests__/synthAudio.test.ts
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(web): add procedural Web Audio ASMR and pentatonic sound engine"
```

---

### Task 5: AI 现代国潮扁平插画资产批量生产与完整性校验（TDD 资产清单验证）

**Files:**
- Create: `apps/web/public/assets/bg/ch1-beijing.png`
- Create: `apps/web/public/assets/bg/ch2-sichuan.png`
- Create: `apps/web/public/assets/bg/ch3-hunan.png`
- Create: `apps/web/public/assets/customers/grandpa-zhang.png`
- Create: `apps/web/public/assets/customers/backpacker-leo.png`
- Create: `apps/web/public/assets/customers/student-xiaoman.png`
- Create: `apps/web/public/assets/customers/spicy-duoduo.png`
- Create: `apps/web/public/assets/customers/foodie-xiang.png`
- Create: `apps/web/public/assets/customers/vlogger-jay.png`
- Create: `apps/web/public/assets/dishes/jianbing.png`
- Create: `apps/web/public/assets/dishes/tomato-egg.png`
- Create: `apps/web/public/assets/dishes/tanghulu.png`
- Create: `apps/web/public/assets/dishes/peking-duck.png`
- Create: `apps/web/public/assets/dishes/mapo-tofu.png`
- Create: `apps/web/public/assets/dishes/dandan-noodles.png`
- Create: `apps/web/public/assets/dishes/kung-pao-chicken.png`
- Create: `apps/web/public/assets/dishes/brown-sugar-ciba.png`
- Create: `apps/web/public/assets/dishes/chili-pork-stir-fry.png`
- Create: `apps/web/public/assets/dishes/stinky-tofu.png`
- Create: `apps/web/public/assets/dishes/tangyou-baba.png`
- Create: `apps/web/public/assets/dishes/chopped-chili-fish-head.png`
- Create: `apps/web/src/__tests__/assets-manifest.test.ts`

**Interfaces:**
- Consumes: `@repo/game-core` 中的 `CHAPTER_REGISTRY`、`CUSTOMERS`、`PLAYABLE_RECIPE_LIST`
- Produces: `apps/web/public/assets/` 下 21 张统一现代国潮扁平插画文件，路径与配表字段 `windowBgAsset`、`avatarAsset`、`illustrationAsset` 100% 精确匹配

- [ ] **Step 1: 编写静态插画文件存在性与非空体积断言测试（Red）**

```ts
// apps/web/src/__tests__/assets-manifest.test.ts
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHAPTER_REGISTRY, CUSTOMERS, PLAYABLE_RECIPE_LIST } from '@repo/game-core';

const PUBLIC_DIR = path.resolve(__dirname, '../../public');

describe('public Guochao illustration assets manifest', () => {
  it('contains non-empty PNG files for all playable chapter backgrounds, customers, and dishes', () => {
    const expectedWebPaths: string[] = [
      ...CHAPTER_REGISTRY.filter((c) => c.playable && c.windowBgAsset).map((c) => c.windowBgAsset!),
      ...Object.values(CUSTOMERS).map((c) => c.avatarAsset),
      ...PLAYABLE_RECIPE_LIST.map((r) => r.illustrationAsset),
    ];

    expect(expectedWebPaths).toHaveLength(21);

    for (const relWebPath of expectedWebPaths) {
      const diskPath = path.join(PUBLIC_DIR, relWebPath.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Missing asset: ${relWebPath}`).toBe(true);
      const stat = fs.statSync(diskPath);
      expect(stat.size).toBeGreaterThan(1024);
    }
  });
});
```

- [ ] **Step 2: 运行测试确认失败（Red）**

Run: `pnpm --filter web test`
Expected: FAIL（`Missing asset: /assets/bg/ch1-beijing.png`）

- [ ] **Step 3: 并行调用 `image-generator` 生成全部 21 张现代国潮扁平插画并归档至 `apps/web/public/assets/`**

统一视觉锚点 Prompt 前缀：
`Modern Chinese Guochao flat vector illustration, clean ink-black outlines (#23201E), warm xuan-paper cream (#FBF5E9), cinnabar red (#D94E3B), glaze teal (#2E7D73), golden yellow (#E8A838), ultra appetizing glossy highlights, NO text or watermarks:`
- 3 张街景背景（16:10 宽幅橱窗构图）：北京胡同红墙飞檐黄昏灯笼夜市、成都宽窄巷子翠竹红灯川味夜市、长沙太平街霓虹牌坊夜宵摊。
- 6 张食客半身立绘（居中暖米纯色干净背景，胸口以上生动表情）：胡同张大爷、外国背包客里奥、学生林小满、川渝辣妹朵朵、长沙老饕湘哥、美食博主阿杰。
- 12 张美食特写插画（俯视 45° 高食欲青花瓷/竹盘/纸袋盛装）：煎饼果子、番茄炒蛋、老北京冰糖葫芦、北京片皮烤鸭、麻婆豆腐、成都担担面、宫保鸡丁、古法红糖糍粑、农家辣椒炒肉、长沙臭豆腐、桂花糖油粑粑、双色剁椒鱼头。

将生成的图片拷贝至对应 `apps/web/public/assets/{bg,customers,dishes}/` 文件路径。

- [ ] **Step 4: 运行资产清单测试确认 21 张图片全部就位并提交（Green）**

Run: `pnpm --filter web test`
Expected: PASS（`assets-manifest.test.ts` 通过）

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add apps/web/public/assets apps/web/src/__tests__/assets-manifest.test.ts
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(web): generate and verify 21 Guochao background, customer, and dish illustrations"
```

---

### Task 6: 6 大参数化烹饪微操组件实现（`Canvas 2D` + `Pointer Events`）

**Files:**
- Create: `apps/web/src/components/minigames/types.ts`
- Create: `apps/web/src/components/minigames/useCanvasResize.ts`
- Create: `apps/web/src/components/minigames/SpreadGame.tsx`
- Create: `apps/web/src/components/minigames/ChopGame.tsx`
- Create: `apps/web/src/components/minigames/StirFryGame.tsx`
- Create: `apps/web/src/components/minigames/SteamSimmerGame.tsx`
- Create: `apps/web/src/components/minigames/SeasonGame.tsx`
- Create: `apps/web/src/components/minigames/GarnishGame.tsx`

**Interfaces:**
- Consumes:
  - `@repo/game-core`: `RecipeStep`, `Language`, `OrderModifier`, `CONDIMENT_META`, `MODIFIER_META`, `evaluateSeasonStep`, `t`
  - `apps/web/src/audio/synthAudio.ts`: `soundEngine`
- Produces:
  - 统一微操回调契约 `MinigameCompletePayload = { stepScore: number; modifierMatched?: boolean }`
  - 6 个 `"use client"` 微操组件：`SpreadGame`, `ChopGame`, `StirFryGame`, `SteamSimmerGame`, `SeasonGame`, `GarnishGame`

- [ ] **Step 1: 创建微操通用接口定义与高分屏自适应 `useCanvasResize` Hook**

```ts
// apps/web/src/components/minigames/types.ts
import type { Language, OrderModifier, RecipeStep } from '@repo/game-core';

export interface MinigameCompletePayload {
  stepScore: number;
  modifierMatched?: boolean;
}

export interface MinigameProps<T extends RecipeStep['type']> {
  step: Extract<RecipeStep, { type: T }>;
  lang: Language;
  modifier?: OrderModifier;
  onComplete: (payload: MinigameCompletePayload) => void;
}
```

```ts
// apps/web/src/components/minigames/useCanvasResize.ts
'use client';

import { useEffect, useState, type RefObject } from 'react';

export function useCanvasResize(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const [size, setSize] = useState({ width: 340, height: 240 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const parent = canvas.parentElement;

    const sync = () => {
      const rect = parent.getBoundingClientRect();
      const w = Math.max(260, Math.floor(rect.width));
      const h = Math.max(200, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      setSize({ width: w, height: h });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [canvasRef]);

  return size;
}
```

- [ ] **Step 2: 实现 `SpreadGame.tsx`（画圈摊煎饼 / 揉搓糖油粑粑糯米团）与 `ChopGame.tsx`（切配打蛋 / 串山楂 / 片烤鸭 / 切嫩豆腐 / 臭豆腐戳孔）**

交互与视觉要点：
- `SpreadGame.tsx`（`"use client"`）：
  - 在 `Canvas 2D` 渲染平底铁铛（`crepe_circle`）或木案板糯米粉团（`roll_dough`）及虚线圆形引导轨道。
  - 监听 `onPointerDown`（调用 `setPointerCapture` 与 `soundEngine.unlock()`）与 `onPointerMove`，累计圆心角变化量 `totalRadians`；每转满 `Math.PI / 2` 播放 `soundEngine.playSizzle(0.14)`，面糊半径随进度平滑扩散并浮现金黄蛋液与葱花颗粒。
  - 达到 `step.targetLoops * 2 * Math.PI` 时自动以 `92–100` 分完成，同时提供底部“提前定型”保底按钮防止卡关。
- `ChopGame.tsx`（`"use client"`）：
  - 支持 5 种视觉模式：
    - `slice_and_beat` / `slice_precision` / `dice_soft`：渲染食材（红番茄/烤鸭/嫩白豆腐）与动态切割虚线，支持划动切割或点击落刀，每次触发几何刀光动画 + `soundEngine.playChop()`。
    - `skewer`：竹签自下而上串起红亮山楂球。
    - `poke_holes`（长沙臭豆腐专属）：油炸鼓泡墨黑臭豆腐块排列盘中，点击每块正中用竹签戳出吸汁凹孔，触发酥皮碎屑粒子与 `soundEngine.playPokeCrisp()`。
  - 完成 `step.targetCount` 次操作后根据节奏均匀度结算 `85–100` 分自动过步。

- [ ] **Step 3: 实现 `StirFryGame.tsx`（猛火颠勺攒锅气 vs 轻推防碎）、`SteamSimmerGame.tsx`（精准控温绿区）与 `SeasonGame.tsx` / `GarnishGame.tsx`**

交互与视觉要点：
- `StirFryGame.tsx`（`"use client"`）：
  - 同时支持**按住铁锅手柄上下/左右滑动**与**键盘空格连击**。
  - `mode === 'wok_toss'`（番茄炒蛋、宫保鸡丁、辣椒炒肉）：快速晃动使锅内彩色食材块沿抛物线腾空跃起，底部升腾金色祥云火焰并快速积攒 `锅气槽 (0–100)`；满 90 时弹出双语鎏金印章 `锅气 WOK HEI!` 并播放 `soundEngine.playWokHeiBurst()`；若订单 `modifier === 'high_wok_hei'` 且锅气 `>= 90`，返回 `modifierMatched: true`。
  - `mode === 'gentle_push'`（麻婆豆腐、桂花糖油粑粑）：实时测量指针移动速度，温和匀速推动时绿灯涨进度并保持 95+ 嫩滑高分；若剧烈甩动过猛则闪烁“轻推防碎！”提示并每次微扣 3 分（最低保底 55 分）。
- `SteamSimmerGame.tsx`（`"use client"`）：
  - 绘制国潮圆弧温度/火候表盘（含浅绿 `sweetSpot` 与鎏金核心 `perfectSpot` 扇区），中央按 `step.mode` 渲染琥珀熬糖冒泡、果木挂炉烤鸭、沸水竹篓煮面、平底煎糍粑、滚油炸臭豆腐或竹蒸笼双色鱼头蒸汽动画。
  - 指针随 `requestAnimationFrame` 往返摆动，经过气泡点播放 `soundEngine.playBubbleTick()`；玩家点击【关火 / 揭盖】瞬间锁定位置：命中 `perfectSpot` 得 `100` 分（若 `modifier === 'crispy_glaze'` 则标记 `modifierMatched: true`），命中 `sweetSpot` 得 `88` 分，偏离区按距离线性衰减至 `35–75` 分。
- `SeasonGame.tsx`（`"use client"`）：
  - 顶部醒目展示当前食客口味提示卡（若带 `modifier` 则高亮对应胶囊标签，如 `甜口党 · Sweet Tooth` 或 `不加辣 · No Spicy`），网格排布 `step.availableCondiments` 国潮青花调料罐，点击罐体弹出 `+1` 飘字并调用 `soundEngine.playCondimentPop(totalClicks)`，支持【清空重调】与【确认下料】，提交时直接调用 `@repo/game-core` 的 `evaluateSeasonStep(step, counts, modifier)` 输出精确得分与词条命中态。
- `GarnishGame.tsx`（`"use client"`）：
  - 主区为 `Canvas 2D` 收尾仪式感画布：支持拖动划过食材完成放薄脆折叠（`fold_cracker`）、卷荷叶烤鸭饼（`roll_wrap`）、山楂串裹琥珀糖壳（`coat_glaze`，播放 `playSugarCrack()`）、撒葱花/花生/桂花（`sprinkle`）、舀肉臊（`scoop_topping`）、以及灌臭豆腐蒜蓉辣汤 / 泼滚烫茶油激香（`pour_hot`，伴随油光粒子与 `playSizzle(0.35)`）。
  - 若 `step.bonusTapLabel` 存在或 `modifier === 'extra_rich_topping'`，提供【多加一份料】加料按钮，点击满 2 次返回 `modifierMatched: true` 与 `100` 分。

- [ ] **Step 4: 运行全量类型校验与测试并提交**

Run: `pnpm --filter web typecheck && pnpm --filter web test`
Expected: PASS（零 TypeScript 报错）

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add apps/web/src/components/minigames
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(web): implement 6 parameterized Canvas 2D and Guochao seasoning cooking minigames"
```

---

### Task 7: 9:16 国潮街机视口、一屏双区主舞台与弹窗体系（结算印章卡、8 章寻味地图、中华风味护照）

**Files:**
- Create: `apps/web/src/app/globals.css`
- Create: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/app/page.tsx`
- Create: `apps/web/src/components/shell/ArcadeFrame.tsx`
- Create: `apps/web/src/components/shell/TopHudBar.tsx`
- Create: `apps/web/src/components/stage/WindowStage.tsx`
- Create: `apps/web/src/components/stage/KitchenBoard.tsx`
- Create: `apps/web/src/components/stage/GameStage.tsx`
- Create: `apps/web/src/components/modals/DishResultCard.tsx`
- Create: `apps/web/src/components/modals/LevelClearModal.tsx`
- Create: `apps/web/src/components/modals/ChapterMapModal.tsx`
- Create: `apps/web/src/components/modals/PassportModal.tsx`

**Interfaces:**
- Consumes:
  - `@repo/game-core` 静态配表与双语词典
  - `useGameStore` 状态与动作
  - Task 4 `soundEngine`、Task 5 静态插画资源、Task 6 六大微操组件
- Produces:
  - 完整可玩的 Next.js App Router 网页应用（`layout.tsx` 与 `page.tsx` 保持纯净 RSC，`GameStage.tsx` 作为客户端根舞台）

- [ ] **Step 1: 编写国潮全局样式 `globals.css` 与 RSC 入口 `layout.tsx` / `page.tsx`**

```css
/* apps/web/src/app/globals.css */
@import "tailwindcss";

:root {
  --bg-xuan: #FBF5E9;
  --red-cinnabar: #D94E3B;
  --teal-glaze: #2E7D73;
  --gold-wok: #E8A838;
  --ink-black: #23201E;
}

body {
  background-color: #1A1615;
  color: var(--ink-black);
  overscroll-behavior: none;
  user-select: none;
  -webkit-user-select: none;
}

@keyframes stamp-slam {
  0% { transform: scale(2.3) rotate(-14deg); opacity: 0; }
  70% { transform: scale(0.92) rotate(-6deg); opacity: 1; }
  100% { transform: scale(1) rotate(-6deg); opacity: 1; }
}

.animate-stamp {
  animation: stamp-slam 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
```

```tsx
// apps/web/src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '寻味小馆 · Wok & Wander | 中华美食国潮网页小游戏',
  description:
    '一屏烟火气！在胡同、宽窄巷子与星城夜市亲手烹制12道中国经典名菜与街头小吃，点亮你的中华风味护照。',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
```

```tsx
// apps/web/src/app/page.tsx
import { GameStage } from '@/components/stage/GameStage';

export default function HomePage() {
  return <GameStage />;
}
```

- [ ] **Step 2: 实现 `ArcadeFrame.tsx`、`TopHudBar.tsx`、上方 40% `WindowStage.tsx` 与下方 60% `KitchenBoard.tsx`**

关键布局与体验规范：
- `ArcadeFrame.tsx`（`"use client"`）：PC 端外围渲染宣纸暗纹、章节地域牌匾与红灯笼柔光背景，中央锁定 `h-[100dvh] w-full sm:h-[min(94dvh,860px)] sm:w-auto sm:aspect-[9/16]` 的国潮木框圆角餐车视口（墨黑粗描边 + 宣纸底色 `#FBF5E9`）。
- `TopHudBar.tsx`（`"use client"`）：展示当前章节城市角标、金币胶囊、总星数徽章、【寻味地图】按钮、【风味护照】按钮（带已点亮数量角标）、静音开关，以及常驻右上角的 `中 / EN` 一键无刷新双语切换开关。
- `WindowStage.tsx`（`"use client"`，占视口上方 `40%`）：
  - 底层铺设当前章节街景插画（`ch1-beijing.png` / `ch2-sichuan.png` / `ch3-hunan.png`），叠加以暖色窗棂遮罩与顾客进度条（如 `第 2/4 位食客`）。
  - 左侧展示当前食客半身立绘，右侧弹出宣纸对话气泡：显示中英点单台词、所点菜品双语名称（主语言 + 副语言角标）以及高亮口味词条胶囊（如朱砂红 `重辣 · Extra Spicy`、鎏金 `锅气足 · High Wok Hei`）。
- `KitchenBoard.tsx`（`"use client"`，占视口下方 `60%`）：
  - 顶部为当前菜品名称（附 `名菜 / 小吃` 印记）与步骤胶囊进度指示器（例如 `① 切配 → ② 翻炒 → ③ 调味 → ④ 点睛`），主体区域按 `step.type` 动态挂载对应微操组件（使用 `${currentLevelId}-${currentOrderIndex}-${currentStepIndex}` 作为 `key` 确保切步干净重置画布状态）。

- [ ] **Step 3: 实现四大核心弹层与 `GameStage.tsx` 整合装配**

- `DishResultCard.tsx`（`"use client"`）：挂载时自动调用 `soundEngine.playStampSeal(outcome.grade)`；展示成品菜高食欲插画、国潮印章砸落动效（`S 绝妙 / A 美味 / B 不错 / F 暗黑料理`）、食客双语反馈台词、金币与特殊口味小费（`+15`）明细；若首次解锁该菜则展示“已收入中华风味护照！”闪光横幅；若为 `F` 级则并列展示 **【当场免费重做本单】** 与 **【收下安慰金接待下一位】**。
- `LevelClearModal.tsx`（`"use client"`）：展示本关平均分、点亮的 1–3 颗鎏金星级、首通额外奖励金币，以及【下一关】、【查看风味护照】、【返回寻味地图】按钮。
- `ChapterMapModal.tsx`（`"use client"`）：展示 **8 大地域章节总版图**；前 3 章（京津胡同、巴蜀百味、潇湘火辣）展开 1–12 关选关卡片（显示解锁态、历史最高星级与代表菜名），第 4–8 章（粤、苏浙、西北、云贵、东北）展示地域风味标签与 4 道预告名菜/小吃卡片（标注 `敬请期待 · Coming Soon`）。
- `PassportModal.tsx`（`"use client"`）：支持按章节筛选浏览 12 道菜品明信片网格；已解锁菜品显示彩色国潮插画与最佳评级印章，点击展开明信片背面——呈现中英双语饮食文化故事与 **“3 步家庭复刻小贴士（3-Step Home Recipe）”**。
- `GameStage.tsx`（`"use client"`）：在 `useEffect` 中执行 `initGame()` 并将 `save.muted` 同步至 `soundEngine.setMuted`，在首次指针交互时解锁音频，无闪烁串联整个一屏双区舞台与弹层。

- [ ] **Step 4: 运行类型检查与测试确认零错误并提交**

Run: `pnpm -r typecheck && pnpm -r test`
Expected: PASS

Commit:
```bash
/Library/Developer/CommandLineTools/usr/bin/git add apps/web/src
/Library/Developer/CommandLineTools/usr/bin/git commit -m "feat(web): assemble 9:16 Guochao arcade stage, dish seal card, 8-chapter map, and Flavor Passport"
```

---

### Task 8: 生产构建校验与浏览器端到端实机交互验收

**Files:**
- Modify: 按实机验收反馈微调样式或边界细节（若零缺陷则无需额外改动）

**Interfaces:**
- Consumes: 全部前序任务产物
- Produces: 通过全套单元测试、类型检查、Next.js 生产构建与真实浏览器端到端交互验证的可交付版本

- [ ] **Step 1: 执行 Monorepo 全量单元测试、类型检查与 Next.js 生产构建**

Run:
```bash
pnpm -r test && pnpm -r typecheck && pnpm --filter web build
```
Expected:
- `@repo/game-core` 与 `web` 所有 Vitest 测试套件 100% PASS
- `typecheck` 零报错
- `next build` 成功编译，验证 `app/page.tsx` 正常构建且静态/动态资源无缺失

- [ ] **Step 2: 启动本地开发服务器并委派 `browser` 子代理执行实机端到端验收**

1. 使用 `run_command`（`IsDaemon: true`）在 `http://localhost:3000` 启动 `pnpm --filter web dev`。
2. 立即委派 `browser` 子代理访问 `http://localhost:3000` 并逐项验证以下完成条件：
   - **黄金前 30 秒验证**：首次打开页面无弹窗阻挡，直接处于第 1 章第 1 关（北京胡同 · 煎饼果子）点单与摊饼界面，截图留存。
   - **完整烹饪与盖章闭环**：依次完成摊饼（`SpreadGame`）、刷酱调味（`SeasonGame`）、薄脆折叠（`GarnishGame`），弹出国潮印章结算卡并正常增加金币、点亮风味明信片。
   - **中英双语实时切换**：点击右上角 `中 / EN` 按钮，界面标题、食客点单气泡、步骤指引实时切换为英文且无需刷新页面。
   - **8 章寻味地图与风味护照检查**：打开【寻味地图】验证京津、巴蜀、潇湘三章共 12 关及粤/苏浙/西北/云贵/东北预留章节正常渲染；打开【风味护照】点击已解锁的煎饼果子查看双语典故与 3 步家庭复刻贴士。
   - **控制台零异常**：确认页面无未捕获运行时报错或 404 图片资源裂图。

- [ ] **Step 3: 停止后台开发服务并提交最终定版（若有微调）**

确保工作区 `git status` 干净，所有验证通过后向用户交付完整成果报告。

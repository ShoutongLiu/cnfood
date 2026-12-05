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
  illustrationAsset: '/assets/dishes/tomato-egg.svg',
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
    era: { zh: '民国新派', en: 'Republican Era' },
    story: { zh: '甜咸皆宜的国民第一菜。', en: 'Beloved sweet-or-savory classic.' },
    history: {
      zh: '民国时期海派西餐馆率先将番茄与滑蛋合炒，迅速风靡全国餐桌。',
      en: 'Republican-era Shanghai eateries first paired tangy tomatoes with fluffy eggs before it swept homes nationwide.',
    },
    influence: {
      zh: '作为国人厨艺启蒙第一菜，红黄配色承载着浓浓的家的味道。',
      en: 'As the first dish most Chinese cooks learn, its red-and-gold colors carry the warmth of home.',
    },
    flavorNotes: { zh: '酸甜开胃 · 嫩滑出沙', en: 'Tangy-sweet · Silky egg' },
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

// packages/game-core/src/__tests__/data-integrity.test.ts
import { describe, expect, it } from 'vitest';
import {
  ChapterMetaSchema,
  CondimentIdSchema,
  CustomerArchetypeSchema,
  LevelConfigSchema,
  OrderModifierSchema,
  RecipeConfigSchema,
  applyLevelSettlement,
  createInitialSave,
  PLAYABLE_RECIPES,
  PLAYABLE_RECIPE_LIST,
  PlayableRecipeIdSchema,
  t,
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

      expect(recipe.realPhotoAsset, `${recipe.id}.realPhotoAsset`).toMatch(/^\/assets\/photos\/[a-z0-9-]+\.jpg$/);

      for (const step of recipe.steps) {
        if (step.type === 'stir_fry' || step.type === 'steam') {
          expect(step.idealCookSec[0], `${recipe.id} idealCookSec`).toBeLessThan(step.idealCookSec[1]);
        }
        if (step.type === 'season') {
          expect(step.idealGrams.length, `${recipe.id} idealGrams`).toBeGreaterThanOrEqual(step.availableCondiments.length);
          const avail = new Set(step.availableCondiments);
          for (const g of step.idealGrams) {
            expect(avail.has(g.condiment), `${recipe.id} idealGrams condiment ${g.condiment}`).toBe(true);
            expect(g.minGrams).toBeLessThanOrEqual(g.maxGrams);
            expect(g.stepGrams).toBeGreaterThan(0);
          }
          for (const rule of step.modifierRules ?? []) {
            for (const ov of rule.gramOverrides ?? []) {
              expect(avail.has(ov.condiment), `${recipe.id} gramOverrides condiment ${ov.condiment}`).toBe(true);
              expect(ov.minGrams).toBeLessThanOrEqual(ov.maxGrams);
            }
          }
        }
      }

      for (const field of ['era', 'history', 'influence', 'flavorNotes'] as const) {
        expect(recipe.postcard[field].zh.trim().length, `${recipe.id}.postcard.${field}.zh`).toBeGreaterThan(0);
        expect(recipe.postcard[field].en.trim().length, `${recipe.id}.postcard.${field}.en`).toBeGreaterThan(0);
      }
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

  it('level orders only use modifiers each recipe can honor, with satisfiable season rules', () => {
    const SEASON_MODS = [
      'no_spicy', 'mild_spicy', 'extra_spicy', 'extra_numbing', 'sweet_tooth',
      'savory_lover', 'extra_vinegar', 'extra_sauce', 'extra_scallion',
    ];
    const byId = new Map(ALL_RECIPES.map((r) => [r.id, r]));
    for (const lvl of LEVELS) {
      expect(lvl.orders.length).toBeGreaterThanOrEqual(3);
      expect(lvl.orders.length).toBeLessThanOrEqual(5);
      for (const order of lvl.orders) {
        const recipe = byId.get(order.recipeId)!;
        const mod = order.modifier;
        if (!mod) continue;
        if (SEASON_MODS.includes(mod)) {
          const season = recipe.steps.find((s) => s.type === 'season');
          expect(season, `${recipe.id} needs season for ${mod}`).toBeDefined();
          if (season?.type !== 'season') continue;
          const rule = season.modifierRules?.find((r) => r.modifier === mod);
          expect(rule, `${recipe.id} lacks rule for ${mod}`).toBeDefined();
          const avail = new Set(season.availableCondiments);
          for (const c of [...rule!.required, ...(rule!.forbidden ?? []), ...(rule!.minCounts ?? []).map((m) => m.condiment)]) {
            expect(avail.has(c)).toBe(true);
          }
          for (const c of rule!.required) expect(rule!.forbidden ?? []).not.toContain(c);
        } else if (mod === 'high_wok_hei') {
          expect(recipe.steps.some((s) => s.type === 'stir_fry' && s.mode === 'wok_toss')).toBe(true);
        } else if (mod === 'crispy_glaze') {
          expect(recipe.steps.some((s) => s.type === 'steam'), `${recipe.id} needs steam for crispy_glaze`).toBe(true);
        } else if (mod === 'extra_rich_topping') {
          expect(recipe.steps.some((s) => s.type === 'garnish'), `${recipe.id} needs garnish`).toBe(true);
        }
      }
    }
    expect(LEVELS[0].orders).toHaveLength(3);
    expect(LEVELS[0].orders.every((o) => o.recipeId === 'jianbing')).toBe(true);
    expect(LEVELS[0].orders[0].modifier).toBeUndefined();
  });

  it('orders levels 1-12 by chapter, introduces each new dish in its spec level, and scales first-clear coins', () => {
    const chapterOf = (id: number) => (id <= 4 ? 'ch1_beijing' : id <= 8 ? 'ch2_sichuan' : 'ch3_hunan');
    const specOrder = [
      'jianbing', 'tomato_egg', 'tanghulu', 'peking_duck',
      'mapo_tofu', 'dandan_noodles', 'kung_pao_chicken', 'brown_sugar_ciba',
      'chili_pork_stir_fry', 'stinky_tofu', 'tangyou_baba', 'chopped_chili_fish_head',
    ];
    LEVELS.forEach((lvl, i) => {
      expect(lvl.levelId).toBe(i + 1);
      expect(lvl.chapterId).toBe(chapterOf(lvl.levelId));
      const newDish = specOrder[i];
      expect(lvl.orders[0].recipeId).toBe(newDish);
      const allowed = new Set(specOrder.slice(0, i + 1));
      for (const o of lvl.orders) expect(allowed.has(o.recipeId)).toBe(true);
      if (i > 0) expect(lvl.firstClearCoins).toBeGreaterThan(LEVELS[i - 1].firstClearCoins);
    });
    expect(LEVELS.slice(0, 3).map((l) => l.firstClearCoins)).toEqual([50, 70, 100]);
  });

  it('exposes PLAYABLE_RECIPES keyed by every playable recipe id', () => {
    expect(PLAYABLE_RECIPE_LIST).toHaveLength(12);
    for (const id of PlayableRecipeIdSchema.options) {
      expect(PLAYABLE_RECIPES[id].id).toBe(id);
    }
    expect(t({ zh: '你好', en: 'Hello' }, 'en')).toBe('Hello');
    expect(t({ zh: '你好', en: 'Hello' }, 'zh')).toBe('你好');
  });
});

describe('carry-over fixes', () => {
  it('rejects a recipe whose step weights do not sum to 1', () => {
    const bad = { ...CH1_RECIPES[0], steps: CH1_RECIPES[0].steps.map((s) => ({ ...s, weight: s.weight * 0.9 })) };
    expect(RecipeConfigSchema.safeParse(bad).success).toBe(false);
  });

  it('computes stars from the unrounded average (77.96 -> 1 star)', () => {
    const r = applyLevelSettlement(createInitialSave('zh'), {
      level: LEVELS[0],
      orderScores: [77.96],
      totalPlayableLevels: 12,
    });
    expect(r.avgScore).toBe(78);
    expect(r.earnedStars).toBe(1);
  });
});

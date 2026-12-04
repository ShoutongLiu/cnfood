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
  const baseCoins = Math.floor((recipe.basePrice * Math.round(GRADE_MULTIPLIERS[grade] * 100)) / 100);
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

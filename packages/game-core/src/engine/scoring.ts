// packages/game-core/src/engine/scoring.ts
import type { CondimentId, LocalizedText, OrderModifier } from '../schemas/common.schema';
import type { RecipeConfig, RecipeStep } from '../schemas/recipe.schema';
import type { DishGrade } from '../schemas/save.schema';

export interface CookingFeedbackItem {
  kind: 'timing' | 'seasoning';
  label: LocalizedText;
  actualText: string;
  targetText: string;
  status: 'perfect' | 'too_low' | 'too_high' | 'forbidden';
  tip: LocalizedText;
}

const GRADE_MULTIPLIERS: Record<DishGrade, number> = {
  S: 1.35,
  A: 1.1,
  B: 1.0,
  F: 0.5,
};

export const MODIFIER_TIP_COINS = 15;

export function evaluateCookTiming(params: {
  actualSec: number;
  idealCookSec: [number, number];
  stepLabel: LocalizedText;
  strictCenterForModifier?: boolean;
}): {
  timingScore: number;
  perfectCenterHit: boolean;
  feedback: CookingFeedbackItem;
} {
  const { actualSec, idealCookSec, stepLabel } = params;
  const [minSec, maxSec] = idealCookSec;
  const actualRounded = Math.max(0, Math.round(actualSec * 10) / 10);
  const actualStr = actualRounded.toFixed(1);
  const minStr = minSec.toFixed(1);
  const maxStr = maxSec.toFixed(1);
  const actualText = `${actualStr}s`;
  const targetText = `${minStr}–${maxStr}s`;

  const span = Math.max(0.5, maxSec - minSec);
  const center = (minSec + maxSec) / 2;
  const innerHalf = span * 0.3; // inner 60% of [minSec, maxSec]
  const perfectCenterHit =
    actualRounded >= center - innerHalf && actualRounded <= center + innerHalf;

  if (actualRounded >= minSec && actualRounded <= maxSec) {
    return {
      timingScore: 100,
      perfectCenterHit,
      feedback: {
        kind: 'timing',
        label: stepLabel,
        actualText,
        targetText,
        status: 'perfect',
        tip: {
          zh: `火候精准！${actualStr}s 恰在完美区间 ${minStr}–${maxStr}s 内。`,
          en: `Spot-on heat! ${actualStr}s lands right in the ${minStr}–${maxStr}s sweet spot.`,
        },
      },
    };
  }

  if (actualRounded < minSec) {
    const diff = Math.round((minSec - actualRounded) * 10) / 10;
    const diffStr = diff.toFixed(1);
    // Smooth decay from 88 down to 30
    const timingScore = Math.round(Math.max(30, Math.min(88, 88 - diff * 12)));
    return {
      timingScore,
      perfectCenterHit: false,
      feedback: {
        kind: 'timing',
        label: stepLabel,
        actualText,
        targetText,
        status: 'too_low',
        tip: {
          zh: `出锅偏早 ${diffStr}s（当前 ${actualStr}s，标准 ${minStr}–${maxStr}s），下次多烹一会儿更入味熟透。`,
          en: `Taken off ${diffStr}s too early (${actualStr}s vs ${minStr}–${maxStr}s). Cook a bit longer for full aroma.`,
        },
      },
    };
  }

  const diff = Math.round((actualRounded - maxSec) * 10) / 10;
  const diffStr = diff.toFixed(1);
  // Smooth decay from 88 down to 20
  const timingScore = Math.round(Math.max(20, Math.min(88, 88 - diff * 13)));
  return {
    timingScore,
    perfectCenterHit: false,
    feedback: {
      kind: 'timing',
      label: stepLabel,
      actualText,
      targetText,
      status: 'too_high',
      tip: {
        zh: `火候偏老超时 ${diffStr}s（当前 ${actualStr}s，标准 ${minStr}–${maxStr}s），下次提前出锅更嫩滑不焦。`,
        en: `Overcooked by ${diffStr}s (${actualStr}s vs ${minStr}–${maxStr}s). Pull off heat sooner to stay tender.`,
      },
    },
  };
}

export function evaluateSeasoningGrams(
  step: Extract<RecipeStep, { type: 'season' }>,
  addedGrams: Partial<Record<CondimentId, number>>,
  condimentLabels: Record<CondimentId, LocalizedText>,
  modifier?: OrderModifier,
): {
  stepScore: number;
  modifierMatched: boolean;
  feedbacks: CookingFeedbackItem[];
} {
  const matchedRule = modifier
    ? step.modifierRules?.find((r) => r.modifier === modifier)
    : undefined;

  const forbiddenSet = new Set<CondimentId>(matchedRule?.forbidden ?? []);
  const rangeMap = new Map<CondimentId, { minGrams: number; maxGrams: number; stepGrams: number }>();

  for (const item of step.idealGrams) {
    rangeMap.set(item.condiment, {
      minGrams: item.minGrams,
      maxGrams: item.maxGrams,
      stepGrams: item.stepGrams,
    });
  }

  for (const ov of matchedRule?.gramOverrides ?? []) {
    const existing = rangeMap.get(ov.condiment);
    rangeMap.set(ov.condiment, {
      minGrams: ov.minGrams,
      maxGrams: ov.maxGrams,
      stepGrams: existing?.stepGrams ?? 5,
    });
  }

  for (const bad of forbiddenSet) {
    const existing = rangeMap.get(bad);
    rangeMap.set(bad, {
      minGrams: 0,
      maxGrams: 0,
      stepGrams: existing?.stepGrams ?? 5,
    });
  }

  let score = 100;
  let forbiddenViolated = false;
  let allTargetsPerfect = true;
  const feedbacks: CookingFeedbackItem[] = [];

  for (const condiment of step.availableCondiments) {
    const actual = Math.max(0, Math.round(addedGrams[condiment] ?? 0));
    const range = rangeMap.get(condiment) ?? { minGrams: 0, maxGrams: 10, stepGrams: 5 };
    const { minGrams, maxGrams, stepGrams } = range;
    const label = condimentLabels[condiment];
    const actualText = `${actual}g`;
    const targetText = minGrams === maxGrams ? `${minGrams}g` : `${minGrams}–${maxGrams}g`;

    if (forbiddenSet.has(condiment) && actual > 0) {
      forbiddenViolated = true;
      allTargetsPerfect = false;
      feedbacks.push({
        kind: 'seasoning',
        label,
        actualText,
        targetText: '0g',
        status: 'forbidden',
        tip: {
          zh: `食客要求忌口，误放了 ${actual}g ${label.zh}，下次请保持 0g。`,
          en: `Guest requested no ${label.en}, but ${actual}g was added. Keep it at 0g next time.`,
        },
      });
      continue;
    }

    if (actual >= minGrams && actual <= maxGrams) {
      if (minGrams > 0 || actual > 0) {
        feedbacks.push({
          kind: 'seasoning',
          label,
          actualText,
          targetText,
          status: 'perfect',
          tip: {
            zh: `${label.zh}用量精准（${actual}g，标准 ${targetText}）！`,
            en: `Spot-on ${label.en} (${actual}g vs ${targetText})!`,
          },
        });
      }
      continue;
    }

    allTargetsPerfect = false;

    if (actual < minGrams) {
      const shortBy = minGrams - actual;
      const units = Math.max(1, shortBy / Math.max(1, stepGrams));
      const penalty = actual === 0 ? Math.min(35, 18 + units * 7) : Math.min(28, units * 9);
      score -= penalty;
      feedbacks.push({
        kind: 'seasoning',
        label,
        actualText,
        targetText,
        status: 'too_low',
        tip: {
          zh: `${label.zh}偏少（放了 ${actual}g，标准 ${targetText}），下次建议多加 ${shortBy}g。`,
          en: `${label.en} is too light (${actual}g vs ${targetText}). Add ${shortBy}g more next time.`,
        },
      });
    } else {
      const overBy = actual - maxGrams;
      const units = Math.max(1, overBy / Math.max(1, stepGrams));
      const penalty = Math.min(28, units * 8);
      score -= penalty;
      feedbacks.push({
        kind: 'seasoning',
        label,
        actualText,
        targetText,
        status: 'too_high',
        tip: {
          zh: `${label.zh}偏重（放了 ${actual}g，标准 ${targetText}），下次少放 ${overBy}g 更平衡。`,
          en: `${label.en} is too heavy (${actual}g vs ${targetText}). Use ${overBy}g less for better balance.`,
        },
      });
    }
  }

  let stepScore = Math.max(15, Math.min(100, Math.round(score)));
  if (forbiddenViolated) {
    stepScore = Math.min(25, stepScore);
  }

  // Check if modifier-specific condiments met their overridden/required targets
  let modifierMatched = false;
  if (matchedRule && !forbiddenViolated) {
    const modCondiments = new Set<CondimentId>([
      ...matchedRule.required,
      ...(matchedRule.gramOverrides ?? []).map((g) => g.condiment),
    ]);
    modifierMatched = [...modCondiments].every((c) => {
      const actual = Math.max(0, Math.round(addedGrams[c] ?? 0));
      const r = rangeMap.get(c);
      if (!r) return actual > 0;
      return actual >= r.minGrams && actual <= r.maxGrams;
    });
    if (allTargetsPerfect) {
      modifierMatched = true;
    }
  }

  return {
    stepScore,
    modifierMatched,
    feedbacks,
  };
}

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

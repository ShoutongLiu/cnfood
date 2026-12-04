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
  const rawAvg =
    orderScores.length > 0 ? orderScores.reduce((a, b) => a + b, 0) / orderScores.length : 0;
  const avgScore = Math.round(rawAvg * 10) / 10;

  const earnedStars = calculateLevelStars(rawAvg);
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

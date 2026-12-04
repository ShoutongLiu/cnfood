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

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

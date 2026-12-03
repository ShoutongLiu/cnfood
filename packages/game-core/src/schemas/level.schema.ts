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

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

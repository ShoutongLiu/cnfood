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
    idealCookSec: z.tuple([z.number().positive(), z.number().positive()]),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('steam'),
    mode: z.enum(['syrup_simmer', 'roast_glaze', 'boil_noodles', 'pan_sear', 'deep_fry', 'high_steam']),
    sweetSpot: z.tuple([z.number(), z.number()]),
    perfectSpot: z.tuple([z.number(), z.number()]),
    cycleSpeed: z.number().positive(),
    idealCookSec: z.tuple([z.number().positive(), z.number().positive()]),
    instruction: LocalizedTextSchema,
    weight: z.number().positive(),
  }),
  z.object({
    type: z.literal('season'),
    availableCondiments: z.array(CondimentIdSchema).min(2),
    baseRequired: z.array(CondimentIdSchema).min(1),
    idealGrams: z.array(
      z.object({
        condiment: CondimentIdSchema,
        minGrams: z.number().nonnegative(),
        maxGrams: z.number().nonnegative(),
        stepGrams: z.number().positive(),
      }),
    ),
    modifierRules: z
      .array(
        z.object({
          modifier: OrderModifierSchema,
          required: z.array(CondimentIdSchema),
          forbidden: z.array(CondimentIdSchema).optional(),
          minCounts: z
            .array(z.object({ condiment: CondimentIdSchema, count: z.number().int().positive() }))
            .optional(),
          gramOverrides: z
            .array(
              z.object({
                condiment: CondimentIdSchema,
                minGrams: z.number().nonnegative(),
                maxGrams: z.number().nonnegative(),
              }),
            )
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
  realPhotoAsset: z.string(),
  steps: z.array(RecipeStepSchema).min(3),
  postcard: z.object({
    origin: LocalizedTextSchema,
    era: LocalizedTextSchema,
    story: LocalizedTextSchema,
    history: LocalizedTextSchema,
    influence: LocalizedTextSchema,
    flavorNotes: LocalizedTextSchema,
    homeTips: z.object({
      zh: z.tuple([z.string(), z.string(), z.string()]),
      en: z.tuple([z.string(), z.string(), z.string()]),
    }),
  }),
}).superRefine((recipe, ctx) => {
  const sum = recipe.steps.reduce((acc, s) => acc + s.weight, 0);
  if (Math.abs(sum - 1) >= 1e-6) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['steps'],
      message: `step weights must sum to 1.0, got ${sum}`,
    });
  }
});
export type RecipeConfig = z.infer<typeof RecipeConfigSchema>;

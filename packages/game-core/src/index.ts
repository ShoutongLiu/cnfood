// packages/game-core/src/index.ts
import type { PlayableRecipeId } from './schemas/common.schema';
import type { RecipeConfig } from './schemas/recipe.schema';
import { CH1_RECIPES } from './data/recipes.ch1';
import { CH2_RECIPES } from './data/recipes.ch2';
import { CH3_RECIPES } from './data/recipes.ch3';

export * from './schemas/common.schema';
export * from './schemas/chapter.schema';
export * from './schemas/recipe.schema';
export * from './schemas/level.schema';
export * from './schemas/save.schema';
export * from './engine/scoring';
export * from './engine/progression';
export { CHAPTER_REGISTRY } from './data/chapters';
export { CUSTOMERS } from './data/customers';
export { LEVELS } from './data/levels';
export { CONDIMENT_META, MODIFIER_META, UI_TEXT, t } from './data/ui-dictionary';
export { CH1_RECIPES, CH2_RECIPES, CH3_RECIPES };

export const PLAYABLE_RECIPE_LIST: RecipeConfig[] = [...CH1_RECIPES, ...CH2_RECIPES, ...CH3_RECIPES];

export const PLAYABLE_RECIPES = Object.fromEntries(
  PLAYABLE_RECIPE_LIST.map((r) => [r.id, r]),
) as Record<PlayableRecipeId, RecipeConfig>;

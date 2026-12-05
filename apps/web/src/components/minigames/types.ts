// apps/web/src/components/minigames/types.ts
import type {
  CookingFeedbackItem,
  Language,
  OrderModifier,
  PlayableRecipeId,
  RecipeStep,
} from '@repo/game-core';

export interface MinigameCompletePayload {
  stepScore: number;
  modifierMatched?: boolean;
  feedbacks?: CookingFeedbackItem[];
}

export interface MinigameProps<T extends RecipeStep['type']> {
  step: Extract<RecipeStep, { type: T }>;
  lang: Language;
  recipeId?: PlayableRecipeId;
  modifier?: OrderModifier;
  onComplete: (payload: MinigameCompletePayload) => void;
}

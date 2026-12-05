// apps/web/src/store/useGameStore.ts
import {
  LEVELS,
  PLAYABLE_RECIPES,
  calculateDishOutcome,
  createInitialSave,
  type CookingFeedbackItem,
  type DishGrade,
  type PlayableRecipeId,
  type PlayerSave,
} from '@repo/game-core';
import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand';
import { localRepository } from '../services/localRepository';
import type { GameDataRepository } from '../services/repository';

export interface DishOutcomeState {
  recipeId: PlayableRecipeId;
  totalScore: number;
  grade: DishGrade;
  modifierMatched: boolean;
  earnedCoins: number;
  feedbacks: CookingFeedbackItem[];
}

export interface GameStoreState {
  hydrated: boolean;
  save: PlayerSave;
  phase: 'cooking' | 'dish_result' | 'level_clear';
  activeModal: 'none' | 'map' | 'passport';
  currentLevelId: number;
  currentOrderIndex: number;
  currentStepIndex: number;
  stepScores: number[];
  stepFeedbacks: CookingFeedbackItem[];
  currentModifierMatched: boolean;
  lastDishOutcome: DishOutcomeState | null;
  levelOrderScores: number[];
  lastLevelSummary: {
    avgScore: number;
    earnedStars: 0 | 1 | 2 | 3;
    firstClearBonusCoins: number;
  } | null;
  initGame: () => Promise<void>;
  startLevel: (levelId: number) => void;
  completeCurrentStep: (result: {
    stepScore: number;
    modifierMatched?: boolean;
    feedbacks?: CookingFeedbackItem[];
  }) => Promise<void>;
  retryCurrentOrder: () => void;
  nextOrderOrSettleLevel: () => Promise<void>;
  toggleLanguage: () => Promise<void>;
  toggleMute: () => Promise<void>;
  setActiveModal: (modal: 'none' | 'map' | 'passport') => void;
}

export function createGameStore(repo: GameDataRepository = localRepository) {
  let isTransitioning = false;

  return createStore<GameStoreState>((set, get) => ({
    hydrated: false,
    save: createInitialSave('zh'),
    phase: 'cooking',
    activeModal: 'none',
    currentLevelId: 1,
    currentOrderIndex: 0,
    currentStepIndex: 0,
    stepScores: [],
    stepFeedbacks: [],
    currentModifierMatched: false,
    lastDishOutcome: null,
    levelOrderScores: [],
    lastLevelSummary: null,

    async initGame() {
      const save = await repo.loadSave();
      const firstLevelCleared = Boolean(save.levels['1']?.cleared);
      set({
        hydrated: true,
        save,
        currentLevelId: save.unlockedLevelId,
        currentOrderIndex: 0,
        currentStepIndex: 0,
        stepScores: [],
        stepFeedbacks: [],
        currentModifierMatched: false,
        lastDishOutcome: null,
        levelOrderScores: [],
        lastLevelSummary: null,
        phase: 'cooking',
        // 黄金前 30 秒：未通关第 1 关的新玩家零弹窗直接进第 1 关接单；老玩家打开寻味地图自主选关或继续
        activeModal: firstLevelCleared ? 'map' : 'none',
      });
    },

    startLevel(levelId) {
      set({
        currentLevelId: levelId,
        currentOrderIndex: 0,
        currentStepIndex: 0,
        stepScores: [],
        stepFeedbacks: [],
        currentModifierMatched: false,
        lastDishOutcome: null,
        levelOrderScores: [],
        lastLevelSummary: null,
        phase: 'cooking',
        activeModal: 'none',
      });
    },

    async completeCurrentStep({ stepScore, modifierMatched, feedbacks }) {
      const state = get();
      if (isTransitioning || state.phase !== 'cooking') return;

      const level = LEVELS.find((l) => l.levelId === state.currentLevelId) ?? LEVELS[0];
      const order = level.orders[state.currentOrderIndex] ?? level.orders[0];
      const recipe = PLAYABLE_RECIPES[order.recipeId];

      const nextScores = [...state.stepScores, stepScore];
      const nextFeedbacks = feedbacks?.length
        ? [...state.stepFeedbacks, ...feedbacks]
        : state.stepFeedbacks;
      const nextMatched = state.currentModifierMatched || Boolean(modifierMatched);

      if (state.currentStepIndex + 1 < recipe.steps.length) {
        set({
          currentStepIndex: state.currentStepIndex + 1,
          stepScores: nextScores,
          stepFeedbacks: nextFeedbacks,
          currentModifierMatched: nextMatched,
        });
        return;
      }

      isTransitioning = true;
      try {
        const outcome = calculateDishOutcome({
          recipe,
          stepScores: nextScores,
          modifier: order.modifier,
          modifierMatchedFromStep: nextMatched,
        });

        // F 级先展示结果卡供玩家决定“免费重做”还是“收下安慰金下一单”，不立即落盘扣名额
        if (outcome.grade === 'F') {
          set({
            phase: 'dish_result',
            stepScores: nextScores,
            stepFeedbacks: nextFeedbacks,
            currentModifierMatched: nextMatched,
            lastDishOutcome: { recipeId: recipe.id, ...outcome, feedbacks: nextFeedbacks },
          });
          return;
        }

        const updatedSave = await repo.recordDishCooked({
          recipeId: recipe.id,
          score: outcome.totalScore,
          grade: outcome.grade,
          earnedCoins: outcome.earnedCoins,
        });

        set({
          save: updatedSave,
          phase: 'dish_result',
          stepScores: nextScores,
          stepFeedbacks: nextFeedbacks,
          currentModifierMatched: nextMatched,
          lastDishOutcome: { recipeId: recipe.id, ...outcome, feedbacks: nextFeedbacks },
        });
      } finally {
        isTransitioning = false;
      }
    },

    retryCurrentOrder() {
      if (get().phase !== 'dish_result' || get().lastDishOutcome?.grade !== 'F') return;
      set({
        phase: 'cooking',
        currentStepIndex: 0,
        stepScores: [],
        stepFeedbacks: [],
        currentModifierMatched: false,
        lastDishOutcome: null,
      });
    },

    async nextOrderOrSettleLevel() {
      const state = get();
      if (isTransitioning || state.phase !== 'dish_result' || !state.lastDishOutcome) return;

      isTransitioning = true;
      try {
        const level = LEVELS.find((l) => l.levelId === state.currentLevelId) ?? LEVELS[0];
        const last = state.lastDishOutcome;

        let latestSave = state.save;
        if (last.grade === 'F') {
          latestSave = await repo.recordDishCooked({
            recipeId: last.recipeId,
            score: last.totalScore,
            grade: 'F',
            earnedCoins: last.earnedCoins,
          });
        }

        const updatedOrderScores = [...state.levelOrderScores, last.totalScore];

        if (state.currentOrderIndex + 1 < level.orders.length) {
          set({
            save: latestSave,
            phase: 'cooking',
            currentOrderIndex: state.currentOrderIndex + 1,
            currentStepIndex: 0,
            stepScores: [],
            stepFeedbacks: [],
            currentModifierMatched: false,
            lastDishOutcome: null,
            levelOrderScores: updatedOrderScores,
          });
          return;
        }

        const summary = await repo.settleLevel({
          levelId: level.levelId,
          orderScores: updatedOrderScores,
        });

        set({
          save: summary.save,
          phase: 'level_clear',
          stepFeedbacks: [],
          lastDishOutcome: null,
          levelOrderScores: updatedOrderScores,
          lastLevelSummary: {
            avgScore: summary.avgScore,
            earnedStars: summary.earnedStars,
            firstClearBonusCoins: summary.firstClearBonusCoins,
          },
        });
      } finally {
        isTransitioning = false;
      }
    },

    async toggleLanguage() {
      const nextLang = get().save.lang === 'zh' ? 'en' : 'zh';
      const save = await repo.savePreferences({ lang: nextLang });
      set({ save });
    },

    async toggleMute() {
      const nextMuted = !get().save.muted;
      const save = await repo.savePreferences({ muted: nextMuted });
      set({ save });
    },

    setActiveModal(modal) {
      set({ activeModal: modal });
    },
  }));
}

export const gameStore = createGameStore();
export function useGameStore<T>(selector: (state: GameStoreState) => T): T {
  return useStore(gameStore, selector);
}

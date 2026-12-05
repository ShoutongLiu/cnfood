// apps/web/src/components/stage/GameStage.tsx
'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  CHAPTER_REGISTRY,
  CUSTOMERS,
  LEVELS,
  PLAYABLE_RECIPES,
  PLAYABLE_RECIPE_LIST,
  type DishGrade,
  type PassportEntry,
} from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import { ChapterMapModal } from '@/components/modals/ChapterMapModal';
import { DishResultCard } from '@/components/modals/DishResultCard';
import { LevelClearModal } from '@/components/modals/LevelClearModal';
import { PassportModal } from '@/components/modals/PassportModal';
import { ArcadeFrame } from '@/components/shell/ArcadeFrame';
import { TopHudBar } from '@/components/shell/TopHudBar';
import { KitchenBoard } from '@/components/stage/KitchenBoard';
import { WindowStage } from '@/components/stage/WindowStage';
import { useGameStore } from '@/store/useGameStore';

const GRADE_RANK: Record<DishGrade, number> = { F: 0, B: 1, A: 2, S: 3 };

export function GameStage() {
  const hydrated = useGameStore((s) => s.hydrated);
  const save = useGameStore((s) => s.save);
  const phase = useGameStore((s) => s.phase);
  const activeModal = useGameStore((s) => s.activeModal);
  const currentLevelId = useGameStore((s) => s.currentLevelId);
  const currentOrderIndex = useGameStore((s) => s.currentOrderIndex);
  const currentStepIndex = useGameStore((s) => s.currentStepIndex);
  const lastDishOutcome = useGameStore((s) => s.lastDishOutcome);
  const lastLevelSummary = useGameStore((s) => s.lastLevelSummary);

  const initGame = useGameStore((s) => s.initGame);
  const startLevel = useGameStore((s) => s.startLevel);
  const completeCurrentStep = useGameStore((s) => s.completeCurrentStep);
  const retryCurrentOrder = useGameStore((s) => s.retryCurrentOrder);
  const nextOrderOrSettleLevel = useGameStore((s) => s.nextOrderOrSettleLevel);
  const toggleLanguage = useGameStore((s) => s.toggleLanguage);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  // State snapshot of passport entry captured right before completing the final step of a dish
  const [preDishSnapshot, setPreDishSnapshot] = useState<PassportEntry | undefined>(undefined);
  // Incremented on explicit level start or order retry to guarantee clean canvas remount
  const [runNonce, setRunNonce] = useState(0);

  useEffect(() => {
    void initGame();
  }, [initGame]);

  useEffect(() => {
    soundEngine.setMuted(save.muted);
  }, [save.muted]);

  const handleFirstInteract = useCallback(() => {
    soundEngine.unlock();
  }, []);

  const level = LEVELS.find((l) => l.levelId === currentLevelId) ?? LEVELS[0];
  const chapter =
    CHAPTER_REGISTRY.find((c) => c.id === level.chapterId) ?? CHAPTER_REGISTRY[0];
  const order = level.orders[currentOrderIndex] ?? level.orders[0];
  const recipe = PLAYABLE_RECIPES[order.recipeId];
  const customer = CUSTOMERS[order.customerId];

  const handleStartLevel = useCallback(
    (levelId: number) => {
      setRunNonce((n) => n + 1);
      startLevel(levelId);
    },
    [startLevel],
  );

  const handleRetryOrder = useCallback(() => {
    setRunNonce((n) => n + 1);
    retryCurrentOrder();
  }, [retryCurrentOrder]);

  const handleStepComplete = useCallback(
    (payload: { stepScore: number; modifierMatched?: boolean }) => {
      if (currentStepIndex + 1 >= recipe.steps.length) {
        setPreDishSnapshot(save.passport[recipe.id]);
      }
      void completeCurrentStep(payload);
    },
    [completeCurrentStep, currentStepIndex, recipe.id, recipe.steps.length, save.passport],
  );

  const passportCount = PLAYABLE_RECIPE_LIST.filter(
    (r) => save.passport[r.id]?.unlocked,
  ).length;

  const isNewPassportStamp =
    Boolean(lastDishOutcome) &&
    lastDishOutcome?.grade !== 'F' &&
    !preDishSnapshot?.unlocked;

  const isUpgradedGrade =
    Boolean(lastDishOutcome) &&
    lastDishOutcome?.grade !== 'F' &&
    Boolean(preDishSnapshot?.unlocked) &&
    GRADE_RANK[lastDishOutcome!.grade] > GRADE_RANK[preDishSnapshot!.bestGrade];

  return (
    <ArcadeFrame chapter={chapter} lang={save.lang} onFirstInteract={handleFirstInteract}>
      {!hydrated ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-[#23201E] bg-[#D94E3B] font-guochao text-2xl font-black text-[#FBF5E9] shadow-[4px_4px_0_#23201E]">
            寻味
          </div>
          <div className="font-guochao text-lg font-black text-[#23201E]">
            寻味小馆 · Wok &amp; Wander
          </div>
          <p className="text-xs font-bold text-[#23201E]/60">
            正在生火起灶… / Heating up the wok…
          </p>
        </div>
      ) : (
        <>
          <TopHudBar
            chapter={chapter}
            levelId={level.levelId}
            coins={save.coins}
            stars={save.stars}
            passportCount={passportCount}
            passportTotal={PLAYABLE_RECIPE_LIST.length}
            lang={save.lang}
            muted={save.muted}
            onOpenMap={() => setActiveModal('map')}
            onOpenPassport={() => setActiveModal('passport')}
            onToggleMute={() => void toggleMute()}
            onToggleLanguage={() => void toggleLanguage()}
          />

          {/* Main Dual-Zone Stage (scrolls vertically on short screens so bottom buttons are always reachable) */}
          <div className="guochao-scroll flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain">
            <WindowStage
              chapter={chapter}
              level={level}
              order={order}
              orderIndex={currentOrderIndex}
              recipe={recipe}
              customer={customer}
              lang={save.lang}
            />

            <KitchenBoard
              runNonce={runNonce}
              levelId={level.levelId}
              orderIndex={currentOrderIndex}
              stepIndex={currentStepIndex}
              recipe={recipe}
              modifier={order.modifier}
              lang={save.lang}
              onStepComplete={handleStepComplete}
            />
          </div>

          {/* Overlays inside 9:16 ArcadeFrame */}
          {phase === 'dish_result' && lastDishOutcome && (
            <DishResultCard
              outcome={lastDishOutcome}
              recipe={PLAYABLE_RECIPES[lastDishOutcome.recipeId]}
              customer={customer}
              modifier={order.modifier}
              lang={save.lang}
              isLastOrder={currentOrderIndex + 1 >= level.orders.length}
              isNewPassportStamp={isNewPassportStamp}
              isUpgradedGrade={isUpgradedGrade}
              onRetry={handleRetryOrder}
              onNext={() => void nextOrderOrSettleLevel()}
            />
          )}

          {phase === 'level_clear' && lastLevelSummary && (
            <LevelClearModal
              chapter={chapter}
              level={level}
              summary={lastLevelSummary}
              lang={save.lang}
              hasNextLevel={level.levelId < LEVELS.length}
              onNextLevel={() => handleStartLevel(level.levelId + 1)}
              onRetryLevel={() => handleStartLevel(level.levelId)}
              onOpenPassport={() => setActiveModal('passport')}
              onOpenMap={() => setActiveModal('map')}
            />
          )}

          {activeModal === 'map' && (
            <ChapterMapModal
              save={save}
              currentLevelId={level.levelId}
              lang={save.lang}
              onSelectLevel={handleStartLevel}
              onClose={() => setActiveModal('none')}
            />
          )}

          {activeModal === 'passport' && (
            <PassportModal
              save={save}
              lang={save.lang}
              onClose={() => setActiveModal('none')}
            />
          )}
        </>
      )}
    </ArcadeFrame>
  );
}

// apps/web/src/components/stage/KitchenBoard.tsx
'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Check, ChevronRight, Flame, ScrollText, Utensils } from 'lucide-react';
import type { Language, OrderModifier, RecipeConfig, RecipeStep } from '@repo/game-core';
import { t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import { FoodLoreSheet } from '@/components/modals/FoodLoreSheet';
import { ChopGame } from '@/components/minigames/ChopGame';
import { GarnishGame } from '@/components/minigames/GarnishGame';
import { SeasonGame } from '@/components/minigames/SeasonGame';
import { SpreadGame } from '@/components/minigames/SpreadGame';
import { SteamSimmerGame } from '@/components/minigames/SteamSimmerGame';
import { StirFryGame } from '@/components/minigames/StirFryGame';
import type { MinigameCompletePayload } from '@/components/minigames/types';

interface KitchenBoardProps {
  runNonce: number;
  levelId: number;
  orderIndex: number;
  stepIndex: number;
  recipe: RecipeConfig;
  modifier?: OrderModifier;
  lang: Language;
  onStepComplete: (payload: MinigameCompletePayload) => void;
}

const STEP_TYPE_LABEL: Record<RecipeStep['type'], { zh: string; en: string }> = {
  spread: { zh: '摊揉', en: 'Spread' },
  chop: { zh: '切配', en: 'Prep' },
  stir_fry: { zh: '翻炒', en: 'Stir-Fry' },
  steam: { zh: '火候', en: 'Heat' },
  season: { zh: '调味', en: 'Season' },
  garnish: { zh: '点睛', en: 'Finish' },
};

const COOKWARE_LABEL: Record<RecipeConfig['cookware'], { zh: string; en: string }> = {
  griddle: { zh: '铁板铛', en: 'Griddle' },
  wok: { zh: '大铁锅', en: 'Wok' },
  pot_steamer: { zh: '焖蒸锅', en: 'Pot / Steamer' },
};

export function KitchenBoard({
  runNonce,
  levelId,
  orderIndex,
  stepIndex,
  recipe,
  modifier,
  lang,
  onStepComplete,
}: KitchenBoardProps) {
  const [loreOpen, setLoreOpen] = useState(false);

  useEffect(() => {
    setLoreOpen(false);
  }, [levelId, orderIndex]);

  const step = recipe.steps[stepIndex] ?? recipe.steps[0];
  const stepKey = `${runNonce}-${levelId}-${orderIndex}-${stepIndex}`;
  const isFamous = recipe.category === 'famous_dish';

  return (
    <section className="flex h-[60%] min-h-0 flex-col overflow-hidden bg-xuan-paper px-2.5 pt-2 pb-2.5">
      {/* Top kitchen bar: dish badge + lore button + cookware + teaser ribbon + step progress pills */}
      <div className="mb-1.5 flex shrink-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              className={`shrink-0 rounded-md border border-[#23201E] px-1.5 py-0.5 text-[10px] font-black text-[#FBF5E9] ${
                isFamous ? 'bg-[#D94E3B]' : 'bg-[#2E7D73]'
              }`}
            >
              {isFamous
                ? lang === 'zh'
                  ? '名菜'
                  : 'Classic'
                : lang === 'zh'
                  ? '小吃'
                  : 'Snack'}
            </span>
            <h2 className="font-guochao truncate text-sm font-black text-[#23201E]">
              {t(recipe.name, lang)}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                setLoreOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FFF3C4] px-2 py-0.5 text-[10px] font-black text-[#23201E] shadow-[1.5px_1.5px_0_#23201E] transition-transform hover:bg-[#FFE89A] active:translate-y-0.5"
              aria-label={lang === 'zh' ? '查看美食典故' : 'View dish lore'}
            >
              <BookOpen className="h-3 w-3 text-[#D94E3B]" />
              <span>{lang === 'zh' ? '典故' : 'Lore'}</span>
            </button>

            <div className="flex shrink-0 items-center gap-1 rounded-full border border-[#23201E]/40 bg-[#FFF8E7] px-2 py-0.5 text-[10px] font-bold text-[#23201E]/80">
              {recipe.cookware === 'wok' ? (
                <Flame className="h-3 w-3 text-[#D94E3B]" />
              ) : (
                <Utensils className="h-3 w-3 text-[#2E7D73]" />
              )}
              <span>{COOKWARE_LABEL[recipe.cookware][lang]}</span>
            </div>
          </div>
        </div>

        {/* Sleek 1-line clickable cultural teaser ribbon */}
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            setLoreOpen(true);
          }}
          className="flex w-full items-center gap-1.5 rounded-lg border border-[#23201E]/25 bg-[#FFF8E7]/90 px-2 py-0.5 text-left text-[10px] text-[#23201E]/85 transition-colors hover:border-[#23201E]/60 hover:bg-[#FFF3C4]"
        >
          <ScrollText className="h-3 w-3 shrink-0 text-[#D94E3B]" />
          <span className="shrink-0 rounded bg-[#D94E3B]/15 px-1 font-black text-[#D94E3B]">
            {t(recipe.postcard.era, lang)}
          </span>
          <span className="min-w-0 flex-1 truncate font-medium">
            {t(recipe.postcard.history, lang)}
          </span>
          <span className="inline-flex shrink-0 items-center font-black text-[#2E7D73]">
            {lang === 'zh' ? '详情' : 'More'}
            <ChevronRight className="h-3 w-3" />
          </span>
        </button>

        {/* Step progress pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {recipe.steps.map((s, idx) => {
            const done = idx < stepIndex;
            const active = idx === stepIndex;
            return (
              <div
                key={`${s.type}-${idx}`}
                className={`flex flex-1 items-center justify-center gap-1 rounded-lg border-2 px-1.5 py-0.5 text-[10px] font-black transition-all ${
                  done
                    ? 'border-[#23201E] bg-[#2E7D73] text-[#FBF5E9]'
                    : active
                      ? 'border-[#23201E] bg-[#E8A838] text-[#23201E] shadow-[2px_2px_0_#23201E]'
                      : 'border-[#23201E]/30 bg-[#FBF5E9] text-[#23201E]/50'
                }`}
              >
                {done ? (
                  <Check className="h-3 w-3 shrink-0" />
                ) : (
                  <span className="shrink-0 tabular-nums">{idx + 1}.</span>
                )}
                <span className="truncate">{STEP_TYPE_LABEL[s.type][lang]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Minigame Host */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {step.type === 'spread' && (
          <SpreadGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            onComplete={onStepComplete}
          />
        )}
        {step.type === 'chop' && (
          <ChopGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            onComplete={onStepComplete}
          />
        )}
        {step.type === 'stir_fry' && (
          <StirFryGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            modifier={modifier}
            onComplete={onStepComplete}
          />
        )}
        {step.type === 'steam' && (
          <SteamSimmerGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            modifier={modifier}
            onComplete={onStepComplete}
          />
        )}
        {step.type === 'season' && (
          <SeasonGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            modifier={modifier}
            onComplete={onStepComplete}
          />
        )}
        {step.type === 'garnish' && (
          <GarnishGame
            key={stepKey}
            step={step}
            lang={lang}
            recipeId={recipe.id}
            modifier={modifier}
            onComplete={onStepComplete}
          />
        )}
      </div>
      {/* Overlay sibling: Food Lore Sheet (does not unmount active minigame) */}
      {loreOpen && (
        <FoodLoreSheet recipe={recipe} lang={lang} onClose={() => setLoreOpen(false)} />
      )}
    </section>
  );
}

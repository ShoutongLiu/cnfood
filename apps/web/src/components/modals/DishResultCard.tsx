// apps/web/src/components/modals/DishResultCard.tsx
'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Coins, RotateCcw, Sparkles } from 'lucide-react';
import type {
  CustomerArchetype,
  DishGrade,
  Language,
  OrderModifier,
  RecipeConfig,
} from '@repo/game-core';
import { MODIFIER_META, MODIFIER_TIP_COINS, UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import type { DishOutcomeState } from '@/store/useGameStore';

interface DishResultCardProps {
  outcome: DishOutcomeState;
  recipe: RecipeConfig;
  customer: CustomerArchetype;
  modifier?: OrderModifier;
  lang: Language;
  isLastOrder: boolean;
  isNewPassportStamp: boolean;
  isUpgradedGrade: boolean;
  onRetry: () => void;
  onNext: () => void;
}

const GRADE_STYLE: Record<
  DishGrade,
  {
    zh: string;
    en: string;
    border: string;
    bg: string;
    text: string;
  }
> = {
  S: {
    zh: '绝妙',
    en: 'MASTER',
    border: 'border-[#D94E3B]',
    bg: 'bg-[#D94E3B]/10',
    text: 'text-[#D94E3B]',
  },
  A: {
    zh: '美味',
    en: 'TASTY',
    border: 'border-[#E8A838]',
    bg: 'bg-[#E8A838]/15',
    text: 'text-[#B47714]',
  },
  B: {
    zh: '不错',
    en: 'GOOD',
    border: 'border-[#2E7D73]',
    bg: 'bg-[#2E7D73]/12',
    text: 'text-[#2E7D73]',
  },
  F: {
    zh: '暗黑料理',
    en: 'BURNT!',
    border: 'border-[#23201E]',
    bg: 'bg-[#23201E]/10',
    text: 'text-[#23201E]',
  },
};

export function DishResultCard({
  outcome,
  recipe,
  customer,
  modifier,
  lang,
  isLastOrder,
  isNewPassportStamp,
  isUpgradedGrade,
  onRetry,
  onNext,
}: DishResultCardProps) {
  const playedSealRef = useRef(false);

  useEffect(() => {
    if (playedSealRef.current) return;
    playedSealRef.current = true;
    soundEngine.playStampSeal(outcome.grade);
  }, [outcome.grade]);

  const style = GRADE_STYLE[outcome.grade];
  const secondaryLang: Language = lang === 'zh' ? 'en' : 'zh';
  const basePayout = outcome.modifierMatched
    ? outcome.earnedCoins - MODIFIER_TIP_COINS
    : outcome.earnedCoins;
  const modifierMeta = modifier ? MODIFIER_META[modifier] : null;
  const isFail = outcome.grade === 'F';

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#23201E]/65 p-3 backdrop-blur-[2px]">
      <div className="guochao-scroll animate-pop-in relative max-h-full w-full overflow-y-auto rounded-2xl border-[3px] border-[#23201E] bg-[#FBF5E9] p-4 shadow-[6px_6px_0_#23201E]">
        {/* New Passport Stamp / Upgraded Banner */}
        {!isFail && (isNewPassportStamp || isUpgradedGrade) && (
          <div className="mb-3 flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-gradient-to-r from-[#E8A838] via-[#F7CA63] to-[#E8A838] px-3 py-1.5 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#D94E3B]" />
            <span>
              {isNewPassportStamp
                ? lang === 'zh'
                  ? '新印章！已收入中华风味护照！'
                  : 'New Stamp! Added to Your Flavor Passport!'
                : lang === 'zh'
                  ? '厨艺精进！风味护照最佳评级已刷新！'
                  : 'New Best Grade! Flavor Passport Upgraded!'}
            </span>
          </div>
        )}

        {/* Dish Illustration + Animated Seal Stamp */}
        <div className="relative flex flex-col items-center rounded-xl border-2 border-[#23201E] bg-[#FFF8E7] px-3 py-3">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <img
              src={recipe.illustrationAsset}
              alt={t(recipe.name, lang)}
              className={`h-full w-full object-contain drop-shadow-[0_4px_0_rgba(35,32,30,0.25)] ${
                isFail ? 'grayscale contrast-125 brightness-75' : ''
              }`}
            />

            {/* Guochao Vermilion / Ink Seal Stamp */}
            <div
              className={`animate-stamp absolute -top-2 -right-5 flex h-20 w-20 flex-col items-center justify-center rounded-xl border-[3px] ${style.border} ${style.bg} ${style.text} backdrop-blur-[1px]`}
            >
              <span className="font-guochao text-3xl font-black leading-none">{outcome.grade}</span>
              <span className="mt-0.5 text-[10px] font-black tracking-wider">
                {style[lang]}
              </span>
            </div>
          </div>

          <div className="mt-1.5 text-center">
            <h3 className="font-guochao text-lg font-black text-[#23201E]">
              {t(recipe.name, lang)}
            </h3>
            <p className="text-[11px] font-semibold text-[#23201E]/65">
              {t(recipe.name, secondaryLang)}
              {lang === 'en' && recipe.name.pinyin ? ` · ${recipe.name.pinyin}` : ''}
            </p>
          </div>

          {/* Score Pill */}
          <div className="mt-2 rounded-full border-2 border-[#23201E] bg-[#23201E] px-3 py-0.5 text-xs font-black text-[#E8A838] tabular-nums">
            {lang === 'zh' ? `综合评分 ${outcome.totalScore} / 100` : `Score ${outcome.totalScore} / 100`}
          </div>
        </div>

        {/* Customer Reaction */}
        <div className="mt-3 flex items-center gap-2.5 rounded-xl border-2 border-[#23201E] bg-white/80 p-2.5 shadow-[2px_2px_0_#23201E]">
          <img
            src={customer.avatarAsset}
            alt={t(customer.name, lang)}
            className="h-12 w-12 shrink-0 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] object-contain"
          />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-black text-[#23201E]">
              {t(customer.name, lang)}
            </div>
            <p className="mt-0.5 text-xs font-medium leading-snug text-[#23201E]/85">
              “{t(customer.reactions[outcome.grade], lang)}”
            </p>
          </div>
        </div>

        {/* Coin & Tip Breakdown */}
        <div className="mt-3 space-y-1.5 rounded-xl border-2 border-[#23201E]/80 bg-[#FFF8E7] p-2.5 text-xs">
          <div className="flex items-center justify-between font-bold text-[#23201E]/80">
            <span>
              {isFail
                ? lang === 'zh'
                  ? '辛苦安慰金'
                  : 'Consolation Coins'
                : lang === 'zh'
                  ? '菜品基础收入'
                  : 'Dish Payout'}
            </span>
            <span className="flex items-center gap-1 font-black text-[#23201E] tabular-nums">
              <Coins className="h-3.5 w-3.5 text-[#E8A838]" />+{basePayout}
            </span>
          </div>

          {modifierMeta && (
            <div className="flex items-center justify-between font-bold">
              <span className="text-[#23201E]/80">
                {t(UI_TEXT.result.modifierTip, lang)} ({t(modifierMeta.label, lang)})
              </span>
              {outcome.modifierMatched ? (
                <span className="rounded-full bg-[#2E7D73] px-2 py-0.5 text-[11px] font-black text-[#FBF5E9] tabular-nums">
                  +{MODIFIER_TIP_COINS}
                </span>
              ) : (
                <span className="text-[11px] font-bold text-[#23201E]/45">
                  {lang === 'zh' ? '未达标 +0' : 'Missed +0'}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-dashed border-[#23201E]/30 pt-1.5 text-sm font-black text-[#23201E]">
            <span>{t(UI_TEXT.result.earnedCoins, lang)}</span>
            <span className="flex items-center gap-1 text-[#D94E3B] tabular-nums">
              <Coins className="h-4 w-4 text-[#E8A838]" />+{outcome.earnedCoins}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-col gap-2">
          {isFail ? (
            <>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  onRetry();
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[3px_3px_0_#23201E] transition-transform active:translate-y-0.5"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  {lang === 'zh' ? '当场免费重做本单' : 'Free Retry This Order'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  onNext();
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-4 py-2 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E] transition-transform hover:bg-[#FFF3D6] active:translate-y-0.5"
              >
                <span>
                  {isLastOrder
                    ? lang === 'zh'
                      ? '收下安慰金并结算本关'
                      : 'Accept Coins & Settle Level'
                    : lang === 'zh'
                      ? '收下安慰金接待下一位'
                      : 'Accept Coins & Next Guest'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                onNext();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#2E7D73] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[3px_3px_0_#23201E] transition-transform active:translate-y-0.5"
            >
              <span>
                {isLastOrder
                  ? lang === 'zh'
                    ? '结算本关成绩'
                    : 'Finish & Settle Level'
                  : lang === 'zh'
                    ? '接待下一位食客'
                    : 'Serve Next Guest'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

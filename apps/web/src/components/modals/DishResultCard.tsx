// apps/web/src/components/modals/DishResultCard.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  Coins,
  Globe2,
  History,
  Lightbulb,
  MapPin,
  Palette,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  CookingFeedbackItem,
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
    bg: 'bg-[#FBF5E9]/95',
    text: 'text-[#D94E3B]',
  },
  A: {
    zh: '美味',
    en: 'TASTY',
    border: 'border-[#E8A838]',
    bg: 'bg-[#FBF5E9]/95',
    text: 'text-[#B47714]',
  },
  B: {
    zh: '不错',
    en: 'GOOD',
    border: 'border-[#2E7D73]',
    bg: 'bg-[#FBF5E9]/95',
    text: 'text-[#2E7D73]',
  },
  F: {
    zh: '暗黑料理',
    en: 'BURNT!',
    border: 'border-[#23201E]',
    bg: 'bg-[#FBF5E9]/95',
    text: 'text-[#23201E]',
  },
};

function getStatusChip(item: CookingFeedbackItem, lang: Language) {
  if (item.status === 'perfect') {
    return {
      text: lang === 'zh' ? '✓ 完美' : '✓ Perfect',
      cls: 'bg-[#2E7D73] text-[#FBF5E9]',
    };
  }
  if (item.status === 'too_low') {
    return {
      text:
        item.kind === 'timing'
          ? lang === 'zh'
            ? '↑ 偏早'
            : '↑ Early'
          : lang === 'zh'
            ? '↑ 偏少'
            : '↑ Light',
      cls: 'bg-[#E8A838] text-[#23201E]',
    };
  }
  if (item.status === 'too_high') {
    return {
      text:
        item.kind === 'timing'
          ? lang === 'zh'
            ? '↓ 偏老'
            : '↓ Over'
          : lang === 'zh'
            ? '↓ 偏重'
            : '↓ Heavy',
      cls: 'bg-[#D94E3B] text-[#FBF5E9]',
    };
  }
  return {
    text: lang === 'zh' ? '✕ 忌口' : '✕ Avoid',
    cls: 'bg-[#7F1D1D] text-[#FBF5E9]',
  };
}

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
  const [viewMode, setViewMode] = useState<'photo' | 'art'>('photo');
  const [photoFailed, setPhotoFailed] = useState(false);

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

  const feedbacks = outcome.feedbacks ?? [];
  const improvementTips = feedbacks.filter((f) => f.status !== 'perfect');
  const allPerfect = feedbacks.length > 0 && improvementTips.length === 0;
  const showingPhoto = viewMode === 'photo' && !photoFailed;

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#23201E]/65 p-3 backdrop-blur-[2px]">
      <div className="animate-pop-in relative flex max-h-full w-full flex-col overflow-hidden rounded-2xl border-[3px] border-[#23201E] bg-[#FBF5E9] shadow-[6px_6px_0_#23201E]">
        {/* Scrollable Result Content */}
        <div className="guochao-scroll min-h-0 flex-1 overflow-y-auto p-4 pb-3">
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

        {/* Real Dish Photo / Guochao Art Polaroid Frame + Seal Stamp */}
        <div className="relative flex flex-col items-center rounded-xl border-2 border-[#23201E] bg-[#FFF8E7] px-3 pt-3 pb-3">
          {/* Photo / Art Toggle Pill */}
          <div className="mb-2 flex w-full items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E]/60 bg-[#FBF5E9] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
              {showingPhoto ? (
                <>
                  <Camera className="h-3 w-3 text-[#D94E3B]" />
                  <span>{lang === 'zh' ? '真实菜品实拍' : 'Real Dish Photo'}</span>
                </>
              ) : (
                <>
                  <Palette className="h-3 w-3 text-[#2E7D73]" />
                  <span>{lang === 'zh' ? '国潮手绘插画' : 'Guochao Art'}</span>
                </>
              )}
            </span>

            {!photoFailed && (
              <div className="inline-flex rounded-full border-2 border-[#23201E] bg-[#FBF5E9] p-0.5 text-[10px] font-black">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`rounded-full px-2 py-0.5 transition-colors ${
                    viewMode === 'photo'
                      ? 'bg-[#23201E] text-[#E8A838]'
                      : 'text-[#23201E]/70 hover:text-[#23201E]'
                  }`}
                >
                  {lang === 'zh' ? '实拍图' : 'Photo'}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('art')}
                  className={`rounded-full px-2 py-0.5 transition-colors ${
                    viewMode === 'art'
                      ? 'bg-[#23201E] text-[#E8A838]'
                      : 'text-[#23201E]/70 hover:text-[#23201E]'
                  }`}
                >
                  {lang === 'zh' ? '国潮画' : 'Art'}
                </button>
              </div>
            )}
          </div>

          {/* Framed Dish Visual */}
          <div className="relative w-full max-w-[260px]">
            <div className="overflow-hidden rounded-xl border-[2.5px] border-[#23201E] bg-[#FFFDF7] p-1.5 shadow-[3px_3px_0_#23201E]">
              <div className="relative h-36 w-full overflow-hidden rounded-lg bg-[#F5ECDA]">
                {showingPhoto ? (
                  <img
                    src={recipe.realPhotoAsset}
                    alt={t(recipe.name, lang)}
                    onError={() => setPhotoFailed(true)}
                    className={`h-full w-full object-cover ${
                      isFail ? 'grayscale contrast-125 brightness-75' : ''
                    }`}
                  />
                ) : (
                  <img
                    src={recipe.illustrationAsset}
                    alt={t(recipe.name, lang)}
                    className={`h-full w-full object-contain p-2 drop-shadow-[0_4px_0_rgba(35,32,30,0.25)] ${
                      isFail ? 'grayscale contrast-125 brightness-75' : ''
                    }`}
                  />
                )}
              </div>
            </div>

            {/* Guochao Vermilion / Ink Seal Stamp */}
            <div
              className={`animate-stamp absolute -top-2.5 -right-3 flex h-18 w-18 flex-col items-center justify-center rounded-xl border-[3px] shadow-[2px_2px_0_#23201E] ${style.border} ${style.bg} ${style.text}`}
            >
              <span className="font-guochao text-3xl font-black leading-none">{outcome.grade}</span>
              <span className="mt-0.5 text-[9.5px] font-black tracking-wider">
                {style[lang]}
              </span>
            </div>
          </div>

          <div className="mt-2 text-center">
            <h3 className="font-guochao text-lg font-black text-[#23201E]">
              {t(recipe.name, lang)}
            </h3>
            <p className="text-[11px] font-semibold text-[#23201E]/65">
              {t(recipe.name, secondaryLang)}
              {lang === 'en' && recipe.name.pinyin ? ` · ${recipe.name.pinyin}` : ''}
            </p>
          </div>

          {/* Score Pill */}
          <div className="mt-1.5 rounded-full border-2 border-[#23201E] bg-[#23201E] px-3 py-0.5 text-xs font-black text-[#E8A838] tabular-nums">
            {lang === 'zh' ? `综合评分 ${outcome.totalScore} / 100` : `Score ${outcome.totalScore} / 100`}
          </div>
        </div>

        {/* Perfect Taste Comparison & Improvement Advice Panel */}
        {feedbacks.length > 0 && (
          <div className="mt-3 rounded-xl border-2 border-[#23201E] bg-[#FFFDF7] p-3 shadow-[2px_2px_0_#23201E]">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-black text-[#23201E]">
                <Award className="h-4 w-4 text-[#D94E3B]" />
                <span>
                  {lang === 'zh' ? '味觉标准对比与改进建议' : 'Taste Benchmark & Tips'}
                </span>
              </div>
              <span className="text-[10px] font-bold text-[#23201E]/55">
                {lang === 'zh' ? '实测 vs 完美标准' : 'Actual vs Ideal'}
              </span>
            </div>

            <div className="space-y-1.5">
              {feedbacks.map((item, idx) => {
                const chip = getStatusChip(item, lang);
                return (
                  <div
                    key={`${item.kind}-${idx}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#23201E]/25 bg-[#FBF5E9] px-2.5 py-1.5 text-[11px]"
                  >
                    <span className="font-black text-[#23201E]">{t(item.label, lang)}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#23201E]/85 tabular-nums">
                        <strong className="text-[#23201E]">{item.actualText}</strong>
                        <span className="mx-1 text-[#23201E]/40">/</span>
                        <span className="text-[#2E7D73]">{item.targetText}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full border border-[#23201E] px-2 py-0.5 text-[9.5px] font-black ${chip.cls}`}
                      >
                        {chip.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Concrete Improvement Advice or Golden Praise */}
            {allPerfect ? (
              <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border-2 border-[#23201E] bg-[#FFF3C4] px-2.5 py-2 text-[11px] font-black text-[#23201E]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#D94E3B]" />
                <span>
                  {lang === 'zh'
                    ? '火候与克重全部命中黄金标准，大厨级出品！'
                    : 'Every timing and gram ratio nailed the gold standard — master-chef execution!'}
                </span>
              </div>
            ) : (
              <div className="mt-2.5 rounded-lg border border-dashed border-[#23201E]/40 bg-[#FFF8E7] p-2.5">
                <div className="mb-1 flex items-center gap-1 text-[10.5px] font-black text-[#B47714]">
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{lang === 'zh' ? '改进建议' : 'How to Improve'}</span>
                </div>
                <ul className="space-y-1 text-[11px] leading-snug font-medium text-[#23201E]/90">
                  {improvementTips.map((item, idx) => (
                    <li key={`tip-${idx}`} className="flex items-start gap-1.5">
                      <span className="mt-0.5 text-[#D94E3B]">•</span>
                      <span>{t(item.tip, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Customer Reaction */}
        <div className="mt-3 flex items-center gap-2.5 rounded-xl border-2 border-[#23201E] bg-white/80 p-2.5 shadow-[2px_2px_0_#23201E]">
          <img
            src={customer.avatarAsset}
            alt={t(customer.name, lang)}
            className="h-11 w-11 shrink-0 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] object-contain"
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

        {/* Post-Dish Culinary Science & Culture Card */}
        <div className="mt-3 rounded-xl border-2 border-[#23201E] bg-[#FFFBF0] p-3 shadow-[2px_2px_0_#23201E]">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-black text-[#2E7D73]">
            <BookOpen className="h-4 w-4" />
            <span>{lang === 'zh' ? '美食科普 · 文化档案' : 'Culinary Heritage'}</span>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[10px] font-black">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-[#23201E]">
              <History className="h-3 w-3 text-[#2E7D73]" />
              {t(recipe.postcard.era, lang)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-[#23201E]">
              <MapPin className="h-3 w-3 text-[#D94E3B]" />
              {t(recipe.postcard.origin, lang)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E]/60 bg-[#FFF3C4] px-2 py-0.5 text-[#23201E]">
              <Sparkles className="h-3 w-3 text-[#D94E3B]" />
              {t(recipe.postcard.flavorNotes, lang)}
            </span>
          </div>

          <div className="mt-2 space-y-2 border-t border-dashed border-[#23201E]/25 pt-2 text-[11px] leading-relaxed text-[#23201E]/90">
            <div>
              <div className="mb-0.5 flex items-center gap-1 text-[10.5px] font-black text-[#D94E3B]">
                <History className="h-3 w-3" />
                <span>{lang === 'zh' ? '历史渊源' : 'History'}</span>
              </div>
              <p className="font-medium">{t(recipe.postcard.history, lang)}</p>
            </div>
            <div>
              <div className="mb-0.5 flex items-center gap-1 text-[10.5px] font-black text-[#2E7D73]">
                <Globe2 className="h-3 w-3" />
                <span>{lang === 'zh' ? '文化影响' : 'Cultural Influence'}</span>
              </div>
              <p className="font-medium">{t(recipe.postcard.influence, lang)}</p>
            </div>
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

        </div>

        {/* Fixed Bottom Action Footer */}
        <div className="shrink-0 flex flex-col gap-2 border-t-2 border-[#23201E]/15 bg-[#FBF5E9] px-4 py-3 shadow-[0_-4px_12px_rgba(35,32,30,0.08)]">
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

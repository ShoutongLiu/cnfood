// apps/web/src/components/stage/WindowStage.tsx
'use client';

import type {
  ChapterMeta,
  CustomerArchetype,
  Language,
  LevelConfig,
  LevelOrderSlot,
  RecipeConfig,
} from '@repo/game-core';
import { MODIFIER_META, t } from '@repo/game-core';

interface WindowStageProps {
  chapter: ChapterMeta;
  level: LevelConfig;
  order: LevelOrderSlot;
  orderIndex: number;
  recipe: RecipeConfig;
  customer: CustomerArchetype;
  lang: Language;
}

const MODIFIER_BADGE_STYLES: Record<'red' | 'teal' | 'gold', string> = {
  red: 'bg-[#D94E3B] text-[#FBF5E9] border-[#23201E]',
  teal: 'bg-[#2E7D73] text-[#FBF5E9] border-[#23201E]',
  gold: 'bg-[#E8A838] text-[#23201E] border-[#23201E]',
};

export function WindowStage({
  chapter,
  level,
  order,
  orderIndex,
  recipe,
  customer,
  lang,
}: WindowStageProps) {
  const totalOrders = level.orders.length;
  const secondaryLang: Language = lang === 'zh' ? 'en' : 'zh';
  const modifierMeta = order.modifier ? MODIFIER_META[order.modifier] : null;

  return (
    <section className="relative flex h-[38%] min-h-[200px] shrink-0 flex-col justify-between overflow-hidden border-b-2 border-[#23201E] bg-[#2B1F1B]">
      {/* Regional street backdrop */}
      {chapter.windowBgAsset && (
        <img
          src={chapter.windowBgAsset}
          alt={t(chapter.title, lang)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Warm wooden stall eave & vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#23201E]/55 via-transparent to-[#23201E]/60"
      />

      {/* Top stall signboard & order progress bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-2.5 pt-2">
        <div className="flex min-w-0 items-center gap-1.5 rounded-lg border-2 border-[#23201E] bg-[#FBF5E9]/95 px-2 py-0.5 shadow-[2px_2px_0_#23201E]">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: chapter.accentColor }}
          />
          <span className="font-guochao truncate text-[11px] font-black text-[#23201E]">
            {lang === 'zh'
              ? `第${level.levelId}关 · ${level.title.zh}`
              : `Lv.${level.levelId} · ${level.title.en}`}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-lg border-2 border-[#23201E] bg-[#23201E]/90 px-2 py-0.5 text-[10px] font-bold text-[#FBF5E9]">
          <span>
            {lang === 'zh'
              ? `第 ${orderIndex + 1}/${totalOrders} 位食客`
              : `Guest ${orderIndex + 1}/${totalOrders}`}
          </span>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: totalOrders }).map((_, idx) => (
              <span
                key={idx}
                className={`h-2 w-2 rounded-full border border-[#FBF5E9]/70 transition-colors ${
                  idx < orderIndex
                    ? 'bg-[#2E7D73]'
                    : idx === orderIndex
                      ? 'bg-[#E8A838]'
                      : 'bg-[#FBF5E9]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Window Counter: Left Customer Portrait + Right Xuan-Paper Speech Bubble */}
      <div className="relative z-10 flex min-h-0 flex-1 items-end gap-2 px-2.5 pt-1 pb-2">
        {/* Customer Portrait */}
        <div
          key={`${level.levelId}-${orderIndex}-${customer.id}`}
          className="animate-pop-in relative flex w-[34%] max-w-[136px] shrink-0 flex-col items-center self-end"
        >
          <div className="relative h-28 w-28 sm:h-32 sm:w-32">
            <img
              src={customer.avatarAsset}
              alt={t(customer.name, lang)}
              className="h-full w-full object-contain drop-shadow-[0_4px_0_rgba(35,32,30,0.65)]"
            />
          </div>
          <div className="-mt-2 max-w-full rounded-full border-2 border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-center shadow-[2px_2px_0_#23201E]">
            <div className="truncate text-[11px] font-black leading-tight text-[#23201E]">
              {t(customer.name, lang)}
            </div>
            <div className="truncate text-[9px] font-semibold leading-tight text-[#23201E]/70">
              {t(customer.title, lang)}
            </div>
          </div>
        </div>

        {/* Xuan-Paper Order Dialogue Bubble */}
        <div
          key={`bubble-${level.levelId}-${orderIndex}`}
          className="animate-pop-in relative mb-1 flex min-w-0 flex-1 flex-col gap-1.5 rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9]/95 p-2.5 shadow-[3px_3px_0_#23201E]"
        >
          {/* Speech bubble pointer */}
          <span
            aria-hidden="true"
            className="absolute bottom-5 -left-2 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-[#23201E] bg-[#FBF5E9]"
          />

          {/* Ordered Dish Header (Bilingual + Pinyin) */}
          <div className="flex items-start justify-between gap-1.5 border-b border-dashed border-[#23201E]/25 pb-1">
            <div className="min-w-0">
              <div className="font-guochao truncate text-sm font-black leading-tight text-[#23201E]">
                {t(recipe.name, lang)}
              </div>
              <div className="truncate text-[10px] font-semibold text-[#23201E]/65">
                {t(recipe.name, secondaryLang)}
                {lang === 'en' && recipe.name.pinyin ? ` · ${recipe.name.pinyin}` : ''}
              </div>
            </div>

            {modifierMeta && (
              <span
                className={`shrink-0 rounded-full border-2 px-2 py-0.5 text-[10px] font-black shadow-[1px_1px_0_#23201E] ${
                  MODIFIER_BADGE_STYLES[modifierMeta.badgeColor]
                }`}
              >
                {t(modifierMeta.label, lang)}
              </span>
            )}
          </div>

          {/* Customer Bilingual Dialogue */}
          <p className="line-clamp-3 text-[11.5px] font-medium leading-snug text-[#23201E]/90">
            “{t(order.dialogue, lang)}”
          </p>
        </div>
      </div>

      {/* Wooden stall counter sill */}
      <div
        aria-hidden="true"
        className="relative z-10 h-2 shrink-0 border-t-2 border-[#23201E] bg-gradient-to-r from-[#8C5327] via-[#A96834] to-[#8C5327]"
      />
    </section>
  );
}

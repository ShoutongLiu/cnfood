// apps/web/src/components/modals/FoodLoreSheet.tsx
'use client';

import { BookOpen, Globe2, History, MapPin, ScrollText, Sparkles, X } from 'lucide-react';
import type { Language, RecipeConfig } from '@repo/game-core';
import { CHAPTER_REGISTRY, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';

interface FoodLoreSheetProps {
  recipe: RecipeConfig;
  lang: Language;
  onClose: () => void;
}

export function FoodLoreSheet({ recipe, lang, onClose }: FoodLoreSheetProps) {
  const secondaryLang: Language = lang === 'zh' ? 'en' : 'zh';
  const chapter = CHAPTER_REGISTRY.find((c) => c.id === recipe.chapterId);
  const accentColor = chapter?.accentColor ?? '#D94E3B';

  return (
    <div
      className="absolute inset-0 z-35 flex flex-col bg-[#23201E]/60 p-2.5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'zh' ? `${t(recipe.name, lang)} · 美食典故` : `${t(recipe.name, lang)} · Food Lore`}
    >
      <div className="animate-pop-in flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-[3px] border-[#23201E] bg-xuan-paper shadow-[4px_4px_0_#23201E]">
        {/* Scroll Top Header */}
        <div className="flex shrink-0 items-center justify-between border-b-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#23201E] text-[#FBF5E9] shadow-[2px_2px_0_#23201E]"
              style={{ backgroundColor: accentColor }}
            >
              <ScrollText className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <div className="font-guochao text-sm font-black text-[#23201E]">
                {lang === 'zh' ? '食味典故录' : 'Culinary Lore Scroll'}
              </div>
              <div className="text-[10px] font-bold text-[#23201E]/60">
                {lang === 'zh' ? '历史渊源 · 文化影响' : 'History & Cultural Influence'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              onClose();
            }}
            aria-label={lang === 'zh' ? '关闭典故' : 'Close lore'}
            className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#23201E] bg-[#FFF8E7] text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="guochao-scroll min-h-0 flex-1 overflow-y-auto p-3">
          {/* Hero Dish Banner */}
          <div
            className="flex flex-col items-center rounded-2xl border-2 border-[#23201E] px-3.5 py-3 text-center shadow-[3px_3px_0_#23201E]"
            style={{
              background: `linear-gradient(180deg, ${accentColor}22 0%, #FFFDF7 100%)`,
            }}
          >
            <div className="h-24 w-24">
              <img
                src={recipe.illustrationAsset}
                alt={t(recipe.name, lang)}
                className="h-full w-full object-contain drop-shadow-[0_4px_0_rgba(35,32,30,0.22)]"
              />
            </div>

            <h3 className="font-guochao mt-1.5 text-lg font-black text-[#23201E]">
              {t(recipe.name, lang)}
            </h3>
            <p className="text-[11px] font-semibold text-[#23201E]/70">
              {t(recipe.name, secondaryLang)}
              {recipe.name.pinyin ? ` · ${recipe.name.pinyin}` : ''}
            </p>

            {/* Era + Origin Badges */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-black">
              <span
                className="inline-flex items-center gap-1 rounded-full border border-[#23201E] px-2 py-0.5 text-[#FBF5E9]"
                style={{ backgroundColor: accentColor }}
              >
                <History className="h-3 w-3" />
                {t(recipe.postcard.era, lang)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-[#23201E]">
                <MapPin className="h-3 w-3 text-[#D94E3B]" />
                {t(recipe.postcard.origin, lang)}
              </span>
            </div>

            {/* Flavor Notes Pill */}
            <div className="mt-2 inline-flex items-center gap-1 rounded-lg border border-[#23201E]/70 bg-[#FFF3C4] px-2.5 py-0.5 text-[10.5px] font-black text-[#23201E]">
              <Sparkles className="h-3 w-3 text-[#D94E3B]" />
              <span>{t(recipe.postcard.flavorNotes, lang)}</span>
            </div>
          </div>

          {/* Historical Origin */}
          <section className="mt-3 rounded-xl border-2 border-[#23201E] bg-[#FFFDF7] p-3 shadow-[2px_2px_0_#23201E]">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black tracking-wider text-[#D94E3B] uppercase">
              <History className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '历史渊源' : 'Historical Origin'}</span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-[#23201E]/90">
              {t(recipe.postcard.history, lang)}
            </p>
          </section>

          {/* Cultural Influence */}
          <section className="mt-2.5 rounded-xl border-2 border-[#23201E] bg-[#FFF8E7] p-3 shadow-[2px_2px_0_#23201E]">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black tracking-wider text-[#2E7D73] uppercase">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '文化影响' : 'Cultural Influence'}</span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-[#23201E]/90">
              {t(recipe.postcard.influence, lang)}
            </p>
          </section>

          {/* Quick Story */}
          <section className="mt-2.5 rounded-xl border-2 border-dashed border-[#23201E]/45 bg-[#FBF5E9] p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black tracking-wider text-[#23201E]/75 uppercase">
              <BookOpen className="h-3.5 w-3.5 text-[#E8A838]" />
              <span>{lang === 'zh' ? '食客故事' : 'Quick Story'}</span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-[#23201E]/85">
              {t(recipe.postcard.story, lang)}
            </p>
          </section>
        </div>

        {/* Sticky Footer Close CTA */}
        <div className="shrink-0 border-t-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              onClose();
            }}
            className="w-full rounded-xl border-2 border-[#23201E] bg-[#E8A838] py-2 font-guochao text-sm font-black text-[#23201E] shadow-[3px_3px_0_#23201E] transition-transform active:translate-y-0.5"
          >
            {lang === 'zh' ? '继续烹饪' : 'Back to Cooking'}
          </button>
        </div>
      </div>
    </div>
  );
}

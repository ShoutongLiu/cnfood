// apps/web/src/components/modals/PassportModal.tsx
'use client';

import { useState } from 'react';
import { ArrowLeft, BookOpen, Camera, ChefHat, Globe2, History, Lock, MapPin, Sparkles, X } from 'lucide-react';
import type { ChapterId, Language, PlayableRecipeId, PlayerSave } from '@repo/game-core';
import { CHAPTER_REGISTRY, PLAYABLE_RECIPES, PLAYABLE_RECIPE_LIST, UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';

interface PassportModalProps {
  save: PlayerSave;
  lang: Language;
  onClose: () => void;
}

type ChapterFilter = 'all' | ChapterId;

const FILTER_TABS: { id: ChapterFilter; zh: string; en: string }[] = [
  {
    id: 'all',
    zh: `全部 (${PLAYABLE_RECIPE_LIST.length})`,
    en: `All (${PLAYABLE_RECIPE_LIST.length})`,
  },
  ...CHAPTER_REGISTRY.map((ch) => ({
    id: ch.id as ChapterFilter,
    zh: ch.city.zh,
    en: ch.city.en,
  })),
];

export function PassportModal({ save, lang, onClose }: PassportModalProps) {
  const [filter, setFilter] = useState<ChapterFilter>('all');
  const [selectedRecipeId, setSelectedRecipeId] = useState<PlayableRecipeId | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [detailViewMode, setDetailViewMode] = useState<'photo' | 'art'>('photo');

  const unlockedCount = PLAYABLE_RECIPE_LIST.filter((r) => save.passport[r.id]?.unlocked).length;
  const filteredRecipes =
    filter === 'all'
      ? PLAYABLE_RECIPE_LIST
      : PLAYABLE_RECIPE_LIST.filter((r) => r.chapterId === filter);

  const selectedRecipe = selectedRecipeId ? PLAYABLE_RECIPES[selectedRecipeId] : null;
  const selectedEntry = selectedRecipeId ? save.passport[selectedRecipeId] : undefined;
  const selectedChapter = selectedRecipe
    ? CHAPTER_REGISTRY.find((c) => c.id === selectedRecipe.chapterId)
    : undefined;

  const secondaryLang: Language = lang === 'zh' ? 'en' : 'zh';

  const getChapterColor = (chapterId: ChapterId): string => {
    return CHAPTER_REGISTRY.find((c) => c.id === chapterId)?.accentColor ?? '#D94E3B';
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-xuan-paper">
      {/* Sticky Header */}
      <div className="flex shrink-0 items-center justify-between border-b-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#23201E] bg-[#2E7D73] text-[#FBF5E9] shadow-[2px_2px_0_#23201E]">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-guochao text-base font-black leading-tight text-[#23201E]">
              {t(UI_TEXT.passport.title, lang)}
            </h2>
            <p className="text-[10px] font-bold text-[#23201E]/65">
              {t(UI_TEXT.passport.collected, lang)
                .replace('{n}', String(unlockedCount))
                .replace('{total}', String(PLAYABLE_RECIPE_LIST.length))}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onClose();
          }}
          aria-label={t(UI_TEXT.buttons.close, lang)}
          className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Expanded Postcard Back Detail View */}
      {selectedRecipe && selectedEntry?.unlocked ? (
        <div className="guochao-scroll flex-1 overflow-y-auto p-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              setSelectedRecipeId(null);
            }}
            className="mb-3 inline-flex items-center gap-1 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-2.5 py-1 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t(UI_TEXT.buttons.back, lang)}</span>
          </button>

          <article className="animate-pop-in overflow-hidden rounded-2xl border-[3px] border-[#23201E] bg-[#FFFDF7] shadow-[4px_4px_0_#23201E]">
            {/* Postcard Top Hero with Real Dish Photo + Toggle */}
            <div
              className="relative flex flex-col items-center border-b-2 border-[#23201E] px-4 py-4"
              style={{
                background: `linear-gradient(180deg, ${getChapterColor(selectedRecipe.chapterId)}20 0%, #FFF8E7 100%)`,
              }}
            >
              {!failedPhotos[selectedRecipe.id] && (
                <div className="mb-2 flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E]/60 bg-[#FBF5E9] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
                    <Camera className="h-3 w-3 text-[#D94E3B]" />
                    <span>{lang === 'zh' ? '风味实拍明信片' : 'Real Dish Postcard'}</span>
                  </span>
                  <div className="inline-flex rounded-full border-2 border-[#23201E] bg-[#FBF5E9] p-0.5 text-[10px] font-black">
                    <button
                      type="button"
                      onClick={() => setDetailViewMode('photo')}
                      className={`rounded-full px-2 py-0.5 ${
                        detailViewMode === 'photo'
                          ? 'bg-[#23201E] text-[#E8A838]'
                          : 'text-[#23201E]/70'
                      }`}
                    >
                      {lang === 'zh' ? '实拍图' : 'Photo'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailViewMode('art')}
                      className={`rounded-full px-2 py-0.5 ${
                        detailViewMode === 'art'
                          ? 'bg-[#23201E] text-[#E8A838]'
                          : 'text-[#23201E]/70'
                      }`}
                    >
                      {lang === 'zh' ? '国潮画' : 'Art'}
                    </button>
                  </div>
                </div>
              )}

              <div className="relative w-full max-w-[260px]">
                <div className="overflow-hidden rounded-xl border-2 border-[#23201E] bg-[#FFFDF7] p-1.5 shadow-[3px_3px_0_#23201E]">
                  <div className="h-36 w-full overflow-hidden rounded-lg bg-[#F5ECDA]">
                    {detailViewMode === 'photo' && !failedPhotos[selectedRecipe.id] ? (
                      <img
                        src={selectedRecipe.realPhotoAsset}
                        alt={t(selectedRecipe.name, lang)}
                        onError={() =>
                          setFailedPhotos((prev) => ({ ...prev, [selectedRecipe.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={selectedRecipe.illustrationAsset}
                        alt={t(selectedRecipe.name, lang)}
                        className="h-full w-full object-contain p-2 drop-shadow-[0_4px_0_rgba(35,32,30,0.25)]"
                      />
                    )}
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 flex h-12 w-12 -rotate-6 flex-col items-center justify-center rounded-lg border-2 border-[#D94E3B] bg-[#FBF5E9]/95 text-[#D94E3B] shadow-[2px_2px_0_#23201E]">
                  <span className="font-guochao text-xl font-black leading-none">
                    {selectedEntry.bestGrade}
                  </span>
                  <span className="text-[8px] font-black">{selectedEntry.bestScore}</span>
                </div>
              </div>

              <h3 className="font-guochao mt-2 text-xl font-black text-[#23201E]">
                {t(selectedRecipe.name, lang)}
              </h3>
              <p className="text-xs font-semibold text-[#23201E]/70">
                {t(selectedRecipe.name, secondaryLang)}
                {selectedRecipe.name.pinyin ? ` · ${selectedRecipe.name.pinyin}` : ''}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-black">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-[#23201E]">
                  <History className="h-3 w-3 text-[#2E7D73]" />
                  {t(selectedRecipe.postcard.era, lang)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#23201E] bg-[#FBF5E9] px-2 py-0.5 text-[#23201E]">
                  <MapPin className="h-3 w-3 text-[#D94E3B]" />
                  {t(selectedRecipe.postcard.origin, lang)}
                </span>
                {selectedChapter && (
                  <span
                    className="rounded-full border border-[#23201E] px-2 py-0.5 text-[#FBF5E9]"
                    style={{ backgroundColor: selectedChapter.accentColor }}
                  >
                    {t(selectedChapter.cuisineTag, lang)}
                  </span>
                )}
                <span className="rounded-full border border-[#23201E] bg-[#FFF3C4] px-2 py-0.5 text-[#23201E] tabular-nums">
                  {t(UI_TEXT.passport.cookedCount, lang)}: {selectedEntry.cookedCount}
                </span>
              </div>

              <div className="mt-2 inline-flex items-center gap-1 rounded-lg border border-[#23201E]/60 bg-[#FFF3C4] px-2.5 py-0.5 text-[10.5px] font-black text-[#23201E]">
                <Sparkles className="h-3 w-3 text-[#D94E3B]" />
                <span>{t(selectedRecipe.postcard.flavorNotes, lang)}</span>
              </div>
            </div>

            {/* Historical Origin */}
            <div className="border-b-2 border-dashed border-[#23201E]/25 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black tracking-wider text-[#D94E3B] uppercase">
                <History className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '历史渊源' : 'HISTORICAL ORIGIN'}</span>
              </div>
              <p className="text-xs leading-relaxed font-medium text-[#23201E]/90">
                {t(selectedRecipe.postcard.history, lang)}
              </p>
            </div>

            {/* Cultural Influence */}
            <div className="border-b-2 border-dashed border-[#23201E]/25 bg-[#FFFBF0] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black tracking-wider text-[#2E7D73] uppercase">
                <Globe2 className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '文化影响' : 'CULTURAL INFLUENCE'}</span>
              </div>
              <p className="text-xs leading-relaxed font-medium text-[#23201E]/90">
                {t(selectedRecipe.postcard.influence, lang)}
              </p>
            </div>

            {/* Cultural Story */}
            <div className="border-b-2 border-dashed border-[#23201E]/25 p-3.5">
              <div className="mb-1 text-[11px] font-black tracking-wider text-[#D94E3B] uppercase">
                {lang === 'zh' ? '风味故事' : 'CULINARY STORY'}
              </div>
              <p className="text-xs leading-relaxed font-medium text-[#23201E]/90">
                {t(selectedRecipe.postcard.story, lang)}
              </p>
            </div>

            {/* 3-Step Home Recipe */}
            <div className="bg-[#FFF8E7] p-3.5">
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-black text-[#2E7D73]">
                <ChefHat className="h-4 w-4" />
                <span>{t(UI_TEXT.passport.homeTips, lang)}</span>
              </div>

              <ol className="space-y-2">
                {selectedRecipe.postcard.homeTips[lang].map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border-2 border-[#23201E]/80 bg-[#FBF5E9] p-2.5 shadow-[2px_2px_0_#23201E]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#23201E] bg-[#E8A838] text-[11px] font-black text-[#23201E]">
                      {idx + 1}
                    </span>
                    <span className="text-xs leading-snug font-semibold text-[#23201E]">
                      {tip}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      ) : (
        <>
          {/* Chapter Filter Tabs (horizontally scrollable across all 8 chapters) */}
          <div className="guochao-scroll flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[#23201E]/20 bg-[#FFF8E7] px-3 py-2">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    setFilter(tab.id);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-lg border-2 px-2.5 py-1 text-[11px] font-black transition-all ${
                    active
                      ? 'border-[#23201E] bg-[#23201E] text-[#E8A838] shadow-[2px_2px_0_#E8A838]'
                      : 'border-[#23201E]/35 bg-[#FBF5E9] text-[#23201E]/80 hover:bg-white'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>

          {/* 32 Dish Postcard Grid */}
          <div className="guochao-scroll flex-1 overflow-y-auto p-3">
            <div className="grid grid-cols-2 gap-2.5">
              {filteredRecipes.map((recipe) => {
                const entry = save.passport[recipe.id];
                const unlocked = Boolean(entry?.unlocked);
                const accent = getChapterColor(recipe.chapterId);

                return (
                  <button
                    key={recipe.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      soundEngine.unlock();
                      setSelectedRecipeId(recipe.id);
                    }}
                    className={`relative flex flex-col items-center rounded-2xl border-2 p-2.5 text-center transition-transform ${
                      unlocked
                        ? 'border-[#23201E] bg-[#FFFDF7] shadow-[3px_3px_0_#23201E] hover:-translate-y-0.5 active:translate-y-0.5'
                        : 'cursor-not-allowed border-dashed border-[#23201E]/35 bg-[#23201E]/5'
                    }`}
                  >
                    {/* Best Grade Seal or Lock Badge */}
                    {unlocked && entry ? (
                      <span className="absolute top-2 right-2 flex h-7 w-7 -rotate-6 items-center justify-center rounded-md border-2 border-[#D94E3B] bg-[#FBF5E9] font-guochao text-sm font-black text-[#D94E3B]">
                        {entry.bestGrade}
                      </span>
                    ) : (
                      <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#23201E]/30 bg-[#FBF5E9] text-[#23201E]/45">
                        <Lock className="h-3 w-3" />
                      </span>
                    )}

                    {/* Dish Illustration */}
                    <div className="flex h-20 w-20 items-center justify-center">
                      <img
                        src={recipe.illustrationAsset}
                        alt={t(recipe.name, lang)}
                        className={`h-full w-full object-contain ${
                          unlocked
                            ? 'drop-shadow-[0_3px_0_rgba(35,32,30,0.2)]'
                            : 'opacity-30 grayscale contrast-150 brightness-50'
                        }`}
                      />
                    </div>

                    {/* Dish Name */}
                    <div className="mt-1.5 w-full">
                      <div className="font-guochao truncate text-xs font-black text-[#23201E]">
                        {t(recipe.name, lang)}
                      </div>
                      <div className="truncate text-[10px] font-semibold text-[#23201E]/60">
                        {t(recipe.name, secondaryLang)}
                      </div>
                    </div>

                    {/* Footer Hint */}
                    <div className="mt-2 w-full">
                      {unlocked ? (
                        <span
                          className="inline-block rounded-full px-2 py-0.5 text-[9.5px] font-black text-[#FBF5E9]"
                          style={{ backgroundColor: accent }}
                        >
                          {lang === 'zh' ? '点击翻看复刻贴士' : 'Tap for Home Recipe'}
                        </span>
                      ) : (
                        <span className="inline-block rounded-full border border-[#23201E]/25 bg-[#FBF5E9] px-2 py-0.5 text-[9.5px] font-bold text-[#23201E]/55">
                          {t(UI_TEXT.passport.lockedDish, lang)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

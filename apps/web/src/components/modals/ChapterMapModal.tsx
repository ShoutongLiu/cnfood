// apps/web/src/components/modals/ChapterMapModal.tsx
'use client';

import { useState } from 'react';
import { Lock, Map as MapIcon, Play, Sparkles, Star, Unlock, X } from 'lucide-react';
import type { Language, PlayerSave } from '@repo/game-core';
import { CHAPTER_REGISTRY, LEVELS, PLAYABLE_RECIPES, UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';

interface ChapterMapModalProps {
  save: PlayerSave;
  currentLevelId: number;
  lang: Language;
  onSelectLevel: (levelId: number) => void;
  onClose: () => void;
}

export function ChapterMapModal({
  save,
  currentLevelId,
  lang,
  onSelectLevel,
  onClose,
}: ChapterMapModalProps) {
  const [freePlayAll, setFreePlayAll] = useState(true);
  const totalPossibleStars = LEVELS.length * 3;
  const playableChapterCount = CHAPTER_REGISTRY.filter((c) => c.playable).length;

  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-xuan-paper">
      {/* Sticky Header */}
      <div className="flex shrink-0 flex-col gap-2 border-b-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#23201E] bg-[#D94E3B] text-[#FBF5E9] shadow-[2px_2px_0_#23201E]">
              <MapIcon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-guochao truncate text-base font-black leading-tight text-[#23201E]">
                {t(UI_TEXT.map.title, lang)}
              </h2>
              <p className="truncate text-[10px] font-bold text-[#23201E]/65">
                {lang === 'zh'
                  ? `${playableChapterCount} 大中华地域寻味版图 · 全 ${LEVELS.length} 关已开张`
                  : `${playableChapterCount} Regional Culinary Chapters · ${LEVELS.length} Playable Levels`}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] px-2 py-0.5 text-xs font-black text-[#23201E] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#E8A838] text-[#23201E]" />
              <span>
                {save.stars}/{totalPossibleStars}
              </span>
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
        </div>

        {/* Free Play All 32 Toggle */}
        <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E]/85 bg-[#FFF8E7] px-2.5 py-1.5">
          <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-black text-[#23201E]">
            {freePlayAll ? (
              <Unlock className="h-3.5 w-3.5 shrink-0 text-[#2E7D73]" />
            ) : (
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#D94E3B]" />
            )}
            <span className="truncate">
              {lang === 'zh' ? '自由畅玩全 32 关' : 'Free Play All 32'}
            </span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={freePlayAll}
            onClick={() => {
              soundEngine.unlock();
              setFreePlayAll((prev) => !prev);
            }}
            className={`shrink-0 rounded-full border-2 border-[#23201E] px-2.5 py-0.5 text-[10px] font-black transition-colors active:translate-y-0.5 ${
              freePlayAll
                ? 'bg-[#2E7D73] text-[#FBF5E9] shadow-[1.5px_1.5px_0_#23201E]'
                : 'bg-[#EDE0C8] text-[#23201E]'
            }`}
          >
            {freePlayAll
              ? lang === 'zh'
                ? '已开启 · 全解锁'
                : 'ON · All Open'
              : lang === 'zh'
                ? '已关闭 · 循序闯关'
                : 'OFF · Progressive'}
          </button>
        </div>
      </div>

      {/* Scrollable 8-Chapter List */}
      <div className="guochao-scroll flex-1 space-y-4 overflow-y-auto p-3">
        {CHAPTER_REGISTRY.map((chapter) => {
          const chapterLevels = LEVELS.filter((l) => l.chapterId === chapter.id);
          const chapterStars = chapterLevels.reduce(
            (sum, lvl) => sum + (save.levels[String(lvl.levelId)]?.bestStars ?? 0),
            0,
          );
          const chapterMaxStars = chapterLevels.length * 3;

          if (chapter.playable) {
            return (
              <section
                key={chapter.id}
                className="overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FFFDF7] shadow-[3px_3px_0_#23201E]"
              >
                {/* Chapter Banner */}
                <div
                  className="relative flex items-center justify-between gap-2 border-b-2 border-[#23201E] px-3 py-2 text-[#FBF5E9]"
                  style={{ backgroundColor: chapter.accentColor }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold opacity-95">
                      <span className="rounded bg-[#23201E]/30 px-1.5 py-0.5 font-black">
                        {lang === 'zh' ? `第 ${chapter.order} 章` : `CH.${chapter.order}`}
                      </span>
                      <span className="rounded-full border border-[#FBF5E9]/60 bg-[#23201E]/20 px-1.5 py-0.5 font-black">
                        {t(chapter.city, lang)}
                      </span>
                      <span className="truncate opacity-90">{t(chapter.cuisineTag, lang)}</span>
                    </div>
                    <h3 className="font-guochao mt-0.5 truncate text-sm font-black">
                      {t(chapter.title, lang)}
                    </h3>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FBF5E9]/75 bg-[#23201E]/30 px-2 py-0.5 text-[10px] font-black tabular-nums">
                      {chapterStars} / {chapterMaxStars} ★
                    </span>
                    <span className="text-[9px] font-black tracking-wide opacity-90">
                      {lang === 'zh' ? '已开张' : 'OPEN'}
                    </span>
                  </div>
                </div>

                {/* 4 Levels Grid */}
                <div className="grid grid-cols-1 gap-2 p-2.5 sm:grid-cols-2">
                  {chapterLevels.map((lvl) => {
                    const isChapterEntry = lvl.levelId % 4 === 1;
                    const prevCleared = Boolean(save.levels[String(lvl.levelId - 1)]?.cleared);
                    const unlocked =
                      freePlayAll ||
                      isChapterEntry ||
                      lvl.levelId <= save.unlockedLevelId ||
                      prevCleared;
                    const record = save.levels[String(lvl.levelId)];
                    const bestStars = record?.bestStars ?? 0;
                    const isCurrent = lvl.levelId === currentLevelId;

                    // Deduplicate dish names for this level
                    const uniqueRecipeIds = Array.from(
                      new Set(lvl.orders.map((o) => o.recipeId)),
                    );
                    const dishSummary = uniqueRecipeIds
                      .map((id) => t(PLAYABLE_RECIPES[id].name, lang))
                      .join(' · ');

                    return (
                      <button
                        key={lvl.levelId}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => {
                          soundEngine.unlock();
                          onSelectLevel(lvl.levelId);
                        }}
                        className={`flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition-transform ${
                          unlocked
                            ? isCurrent
                              ? 'border-[#23201E] bg-[#FFF3C4] shadow-[2px_2px_0_#23201E] active:translate-y-0.5'
                              : 'border-[#23201E] bg-[#FBF5E9] shadow-[2px_2px_0_#23201E] hover:bg-[#FFF8E7] active:translate-y-0.5'
                            : 'cursor-not-allowed border-[#23201E]/30 bg-[#23201E]/5 opacity-70'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-black ${
                              unlocked
                                ? 'border-[#23201E] bg-[#23201E] text-[#E8A838]'
                                : 'border-[#23201E]/30 bg-[#23201E]/15 text-[#23201E]/60'
                            }`}
                          >
                            {lang === 'zh' ? `第 ${lvl.levelId} 关` : `Lv.${lvl.levelId}`}
                          </span>

                          {unlocked ? (
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`h-3.5 w-3.5 ${
                                    s <= bestStars
                                      ? 'fill-[#E8A838] text-[#23201E]'
                                      : 'fill-transparent text-[#23201E]/30'
                                  }`}
                                />
                              ))}
                            </div>
                          ) : (
                            <Lock className="h-3.5 w-3.5 text-[#23201E]/45" />
                          )}
                        </div>

                        <div className="mt-1.5">
                          <div className="font-guochao text-xs font-black leading-snug text-[#23201E]">
                            {t(lvl.title, lang)}
                          </div>
                          <div className="mt-0.5 truncate text-[10px] font-semibold text-[#23201E]/65">
                            {dishSummary}
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          {unlocked ? (
                            <span
                              className="inline-flex items-center gap-1 rounded-full border border-[#23201E] px-2 py-0.5 text-[10px] font-black text-[#FBF5E9]"
                              style={{ backgroundColor: chapter.accentColor }}
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />
                              {t(UI_TEXT.map.play, lang)}
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-[#23201E]/55">
                              {t(UI_TEXT.map.unlockHint, lang).replace(
                                '{n}',
                                String(lvl.levelId - 1),
                              )}
                            </span>
                          )}

                          {record?.cleared && (
                            <span className="text-[10px] font-black text-[#2E7D73] tabular-nums">
                              {record.bestAvgScore}pt
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          }

          // Chapters 4-8: Coming Soon Regional Preview
          return (
            <section
              key={chapter.id}
              className="overflow-hidden rounded-2xl border-2 border-dashed border-[#23201E]/55 bg-[#FBF5E9]/85"
            >
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#23201E]/30 px-3 py-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#23201E]/70">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full border border-[#23201E]"
                      style={{ backgroundColor: chapter.accentColor }}
                    />
                    <span>
                      {lang === 'zh' ? `第 ${chapter.order} 章` : `CHAPTER ${chapter.order}`}
                    </span>
                    <span>·</span>
                    <span>{t(chapter.city, lang)}</span>
                    <span>·</span>
                    <span>{t(chapter.cuisineTag, lang)}</span>
                  </div>
                  <h3 className="font-guochao mt-0.5 truncate text-sm font-black text-[#23201E]">
                    {t(chapter.title, lang)}
                  </h3>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] px-2 py-0.5 text-[10px] font-black text-[#D94E3B] shadow-[1px_1px_0_#23201E]">
                  <Sparkles className="h-3 w-3" />
                  {t(UI_TEXT.map.comingSoon, lang)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-2.5">
                {chapter.previewDishes.map((dish, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#23201E]/25 bg-white/70 px-2 py-1.5"
                  >
                    <div className="font-guochao truncate text-[11px] font-black text-[#23201E]">
                      {t(dish, lang)}
                    </div>
                    <div className="truncate text-[9.5px] font-semibold text-[#23201E]/55">
                      {lang === 'zh' ? dish.en : dish.zh}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

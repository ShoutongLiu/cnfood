// apps/web/src/components/modals/LevelClearModal.tsx
'use client';

import { ArrowRight, BookOpen, Coins, Map as MapIcon, RotateCcw, Star } from 'lucide-react';
import type { ChapterMeta, Language, LevelConfig } from '@repo/game-core';
import { UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';

interface LevelClearModalProps {
  chapter: ChapterMeta;
  level: LevelConfig;
  summary: {
    avgScore: number;
    earnedStars: 0 | 1 | 2 | 3;
    firstClearBonusCoins: number;
  };
  lang: Language;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onRetryLevel: () => void;
  onOpenPassport: () => void;
  onOpenMap: () => void;
}

export function LevelClearModal({
  chapter,
  level,
  summary,
  lang,
  hasNextLevel,
  onNextLevel,
  onRetryLevel,
  onOpenPassport,
  onOpenMap,
}: LevelClearModalProps) {
  const passed = summary.earnedStars > 0;

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#23201E]/70 p-3 backdrop-blur-[2px]">
      <div className="guochao-scroll animate-pop-in relative max-h-full w-full overflow-y-auto rounded-2xl border-[3px] border-[#23201E] bg-[#FBF5E9] p-4 shadow-[6px_6px_0_#23201E]">
        {/* Ribbon Header */}
        <div
          className="rounded-xl border-2 border-[#23201E] px-3 py-2 text-center text-[#FBF5E9] shadow-[2px_2px_0_#23201E]"
          style={{ backgroundColor: passed ? chapter.accentColor : '#23201E' }}
        >
          <div className="text-[10px] font-bold tracking-widest uppercase opacity-90">
            {t(chapter.title, lang)}
          </div>
          <h3 className="font-guochao mt-0.5 text-xl font-black">
            {passed ? t(UI_TEXT.result.title, lang) : t(UI_TEXT.result.failed, lang)}
          </h3>
          <div className="mt-0.5 text-xs font-semibold opacity-90">
            {lang === 'zh'
              ? `第 ${level.levelId} 关 · ${level.title.zh}`
              : `Level ${level.levelId} · ${level.title.en}`}
          </div>
        </div>

        {/* 3 Golden Stars */}
        <div className="my-4 flex items-center justify-center gap-3">
          {[1, 2, 3].map((idx) => {
            const lit = idx <= summary.earnedStars;
            return (
              <div
                key={idx}
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#23201E] transition-transform ${
                  lit
                    ? 'scale-105 bg-[#FFF3C4] shadow-[3px_3px_0_#23201E]'
                    : 'bg-[#23201E]/5 opacity-55'
                } ${idx === 2 ? '-translate-y-1.5' : ''}`}
              >
                <Star
                  className={`h-8 w-8 ${
                    lit
                      ? 'fill-[#E8A838] text-[#23201E]'
                      : 'fill-transparent text-[#23201E]/40'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Stats Panel */}
        <div className="space-y-2 rounded-xl border-2 border-[#23201E] bg-[#FFF8E7] p-3">
          <div className="flex items-center justify-between text-sm font-bold text-[#23201E]">
            <span>{t(UI_TEXT.result.avgScore, lang)}</span>
            <span className="rounded-lg border border-[#23201E] bg-[#23201E] px-2.5 py-0.5 text-sm font-black text-[#E8A838] tabular-nums">
              {summary.avgScore} / 100
            </span>
          </div>

          {summary.firstClearBonusCoins > 0 && (
            <div className="flex items-center justify-between border-t border-dashed border-[#23201E]/25 pt-2 text-sm font-black text-[#D94E3B]">
              <span>{t(UI_TEXT.result.firstClearBonus, lang)}</span>
              <span className="flex items-center gap-1 tabular-nums">
                <Coins className="h-4 w-4 text-[#E8A838]" />+{summary.firstClearBonusCoins}
              </span>
            </div>
          )}

          {!passed && (
            <p className="border-t border-dashed border-[#23201E]/25 pt-2 text-xs font-semibold text-[#D94E3B]">
              {lang === 'zh'
                ? '平均分达到 60 分即可点亮星级并解锁下一关，再来一次吧！'
                : 'Reach an average score of 60 to earn a star and unlock the next level!'}
            </p>
          )}
        </div>

        {/* Primary & Secondary Actions */}
        <div className="mt-4 flex flex-col gap-2">
          {passed && hasNextLevel ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                onNextLevel();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[3px_3px_0_#23201E] transition-transform active:translate-y-0.5"
            >
              <span>{t(UI_TEXT.buttons.next, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                onRetryLevel();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[3px_3px_0_#23201E] transition-transform active:translate-y-0.5"
            >
              <RotateCcw className="h-4 w-4" />
              <span>
                {passed
                  ? lang === 'zh'
                    ? '重温本关冲三星'
                    : 'Replay for 3 Stars'
                  : t(UI_TEXT.buttons.retry, lang)}
              </span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                onOpenPassport();
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#2E7D73] px-3 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] transition-transform active:translate-y-0.5"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{t(UI_TEXT.passport.title, lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                onOpenMap();
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E] transition-transform hover:bg-[#FFF3D6] active:translate-y-0.5"
            >
              <MapIcon className="h-3.5 w-3.5 text-[#D94E3B]" />
              <span>{t(UI_TEXT.map.title, lang)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

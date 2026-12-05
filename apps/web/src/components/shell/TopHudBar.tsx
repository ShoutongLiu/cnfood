// apps/web/src/components/shell/TopHudBar.tsx
'use client';

import { BookOpen, Coins, Map as MapIcon, Star, Volume2, VolumeX } from 'lucide-react';
import type { ChapterMeta, Language } from '@repo/game-core';
import { UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';

interface TopHudBarProps {
  chapter: ChapterMeta;
  levelId: number;
  coins: number;
  stars: number;
  passportCount: number;
  passportTotal: number;
  lang: Language;
  muted: boolean;
  onOpenMap: () => void;
  onOpenPassport: () => void;
  onToggleMute: () => void;
  onToggleLanguage: () => void;
}

export function TopHudBar({
  chapter,
  levelId,
  coins,
  stars,
  passportCount,
  passportTotal,
  lang,
  muted,
  onOpenMap,
  onOpenPassport,
  onToggleMute,
  onToggleLanguage,
}: TopHudBarProps) {
  return (
    <header className="z-20 flex shrink-0 items-center justify-between gap-1 border-b-2 border-[#23201E] bg-[#FBF5E9] px-2 py-1.5">
      {/* Left: Chapter badge + Coins + Stars */}
      <div className="flex min-w-0 flex-1 items-center gap-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onOpenMap();
          }}
          title={t(UI_TEXT.map.title, lang)}
          className="flex min-w-0 shrink items-center gap-1 rounded-lg border-2 border-[#23201E] px-1.5 py-0.5 text-[10.5px] font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] transition-transform active:translate-y-0.5"
          style={{ backgroundColor: chapter.accentColor }}
        >
          <span className="max-w-[74px] truncate">{t(chapter.city, lang)}</span>
          <span className="shrink-0 rounded bg-[#23201E]/25 px-1 text-[9.5px]">L{levelId}</span>
        </button>

        <div
          className="flex shrink-0 items-center gap-0.5 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] px-1.5 py-0.5 text-[10.5px] font-black text-[#23201E]"
          title={t(UI_TEXT.hud.coins, lang)}
        >
          <Coins className="h-3 w-3 shrink-0 text-[#E8A838]" />
          <span className="tabular-nums">{coins}</span>
        </div>

        <div
          className="flex shrink-0 items-center gap-0.5 rounded-full border-2 border-[#23201E] bg-[#FFF8E7] px-1.5 py-0.5 text-[10.5px] font-black text-[#23201E]"
          title={t(UI_TEXT.hud.stars, lang)}
        >
          <Star className="h-3 w-3 shrink-0 fill-[#E8A838] text-[#23201E]" />
          <span className="tabular-nums">{stars}</span>
        </div>
      </div>

      {/* Right: Map, Passport, Mute, Language */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onOpenMap();
          }}
          aria-label={t(UI_TEXT.map.title, lang)}
          title={t(UI_TEXT.map.title, lang)}
          className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] text-[#23201E] shadow-[2px_2px_0_#23201E] transition-transform hover:bg-[#FFF3D6] active:translate-y-0.5"
        >
          <MapIcon className="h-3.5 w-3.5 text-[#D94E3B]" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onOpenPassport();
          }}
          aria-label={t(UI_TEXT.passport.title, lang)}
          title={t(UI_TEXT.passport.title, lang)}
          className="relative flex h-7 items-center gap-1 rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] px-1.5 text-[10.5px] font-black text-[#23201E] shadow-[2px_2px_0_#23201E] transition-transform hover:bg-[#FFF3D6] active:translate-y-0.5"
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#2E7D73]" />
          <span className="rounded bg-[#2E7D73] px-1 text-[9.5px] font-black text-[#FBF5E9] tabular-nums">
            {passportCount}/{passportTotal}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (muted) {
              soundEngine.setMuted(false);
              soundEngine.unlock();
            }
            onToggleMute();
          }}
          aria-label={muted ? t(UI_TEXT.hud.unmute, lang) : t(UI_TEXT.hud.mute, lang)}
          title={muted ? t(UI_TEXT.hud.unmute, lang) : t(UI_TEXT.hud.mute, lang)}
          className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] text-[#23201E] shadow-[2px_2px_0_#23201E] transition-transform hover:bg-[#FFF3D6] active:translate-y-0.5"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#D94E3B]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#2E7D73]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onToggleLanguage();
          }}
          aria-label="Toggle Language"
          className="flex h-7 items-center justify-center rounded-lg border-2 border-[#23201E] bg-[#23201E] px-1.5 text-[10.5px] font-black tracking-wide text-[#FBF5E9] shadow-[2px_2px_0_#E8A838] transition-transform active:translate-y-0.5"
        >
          {lang === 'zh' ? 'EN' : '中'}
        </button>
      </div>
    </header>
  );
}

// apps/web/src/components/shell/ArcadeFrame.tsx
'use client';

import type { ChapterMeta, Language } from '@repo/game-core';
import { UI_TEXT, t } from '@repo/game-core';

interface ArcadeFrameProps {
  chapter: ChapterMeta;
  lang: Language;
  onFirstInteract?: () => void;
  children: React.ReactNode;
}

export function ArcadeFrame({ chapter, lang, onFirstInteract, children }: ArcadeFrameProps) {
  return (
    <div
      onPointerDownCapture={onFirstInteract}
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#1A1615] bg-arcade-lattice sm:p-4"
    >
      {/* Dynamic chapter ambient lantern glow (desktop) */}
      <div
        aria-hidden="true"
        className="animate-lantern pointer-events-none fixed inset-0 hidden transition-colors duration-700 sm:block"
        style={{
          background: `radial-gradient(circle at 22% 28%, ${chapter.accentColor}38, transparent 42%), radial-gradient(circle at 78% 72%, ${chapter.accentColor}2E, transparent 45%)`,
        }}
      />

      {/* Left desktop plaque: brand title */}
      <aside
        aria-hidden="true"
        className="pointer-events-none mr-6 hidden w-44 flex-col items-end gap-3 text-right lg:flex"
      >
        <div className="rounded-2xl border-2 border-[#E8A838]/70 bg-[#23201E]/90 px-4 py-3 text-[#FBF5E9] shadow-[4px_4px_0_#0F0D0C]">
          <div className="mb-1 flex items-center justify-end gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border border-[#FBF5E9]/70"
              style={{ backgroundColor: chapter.accentColor }}
            />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#E8A838] uppercase">
              {lang === 'zh' ? '国潮美食街机' : 'GUOCHAO ARCADE'}
            </span>
          </div>
          <h1 className="font-guochao text-2xl font-black tracking-wider text-[#FBF5E9]">
            {UI_TEXT.gameTitle.zh}
          </h1>
          <p className="text-xs font-bold tracking-widest text-[#E8A838]">
            {UI_TEXT.gameTitle.en}
          </p>
        </div>
        <p className="max-w-[168px] text-[11px] leading-relaxed text-[#FBF5E9]/60">
          {lang === 'zh'
            ? '一屏烟火气，亲手颠勺、切配、调味，点亮中华风味护照。'
            : 'Cook 12 iconic Chinese dishes & street snacks by hand to stamp your Flavor Passport.'}
        </p>
      </aside>

      {/* Main 9:16 Guochao Arcade Viewport */}
      <main className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-xuan-paper sm:h-[min(94dvh,860px)] sm:w-auto sm:aspect-[9/16] sm:rounded-[28px] sm:border-[3px] sm:border-[#23201E] sm:shadow-[0_24px_60px_rgba(0,0,0,0.7),0_0_0_4px_#E8A838]">
        {/* Decorative Guochao corner accents on desktop frame */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 z-50 hidden h-3 w-3 rounded-tl-md border-t-2 border-l-2 border-[#E8A838] sm:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-1.5 z-50 hidden h-3 w-3 rounded-tr-md border-t-2 border-r-2 border-[#E8A838] sm:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 z-50 hidden h-3 w-3 rounded-bl-md border-b-2 border-l-2 border-[#E8A838] sm:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 bottom-1.5 z-50 hidden h-3 w-3 rounded-br-md border-r-2 border-b-2 border-[#E8A838] sm:block"
        />

        {children}
      </main>

      {/* Right desktop plaque: active chapter regional banner */}
      <aside
        aria-hidden="true"
        className="pointer-events-none ml-6 hidden w-44 flex-col items-start gap-3 lg:flex"
      >
        <div
          className="w-full rounded-2xl border-2 bg-[#23201E]/90 px-4 py-3 text-[#FBF5E9] shadow-[4px_4px_0_#0F0D0C] transition-colors duration-500"
          style={{ borderColor: chapter.accentColor }}
        >
          <span
            className="inline-block rounded-full px-2 py-0.5 text-[10px] font-black text-[#FBF5E9]"
            style={{ backgroundColor: chapter.accentColor }}
          >
            {lang === 'zh' ? `第 ${chapter.order} 章` : `CHAPTER ${chapter.order}`}
          </span>
          <div className="font-guochao mt-1.5 text-base font-black leading-snug text-[#FBF5E9]">
            {t(chapter.title, lang)}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#E8A838]">
            {t(chapter.city, lang)} · {t(chapter.cuisineTag, lang)}
          </div>
        </div>
      </aside>
    </div>
  );
}

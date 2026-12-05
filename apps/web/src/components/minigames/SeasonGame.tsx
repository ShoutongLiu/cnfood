// apps/web/src/components/minigames/SeasonGame.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CONDIMENT_META,
  MODIFIER_META,
  evaluateSeasonStep,
  t,
  type CondimentId,
} from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import { CondimentIcon } from './CondimentIcon';
import type { MinigameProps } from './types';

interface FloatPop {
  id: number;
  condiment: CondimentId;
}

export function SeasonGame({ step, lang, modifier, onComplete }: MinigameProps<'season'>) {
  const completedRef = useRef(false);
  const popSeqRef = useRef(0);
  const totalClicksRef = useRef(0);
  const popTimersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = popTimersRef.current;
    return () => {
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
      timers.clear();
    };
  }, []);

  const [counts, setCounts] = useState<Partial<Record<CondimentId, number>>>({});
  const [pops, setPops] = useState<FloatPop[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleAddCondiment = (condiment: CondimentId) => {
    if (completedRef.current) return;
    soundEngine.unlock();
    const clickNum = totalClicksRef.current;
    totalClicksRef.current += 1;
    soundEngine.playCondimentPop(clickNum);

    setCounts((prev) => ({
      ...prev,
      [condiment]: (prev[condiment] ?? 0) + 1,
    }));

    const popId = ++popSeqRef.current;
    setPops((prev) => [...prev, { id: popId, condiment }]);
    const timerId = window.setTimeout(() => {
      popTimersRef.current.delete(timerId);
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 550);
    popTimersRef.current.add(timerId);
  };

  const handleReset = () => {
    if (completedRef.current) return;
    soundEngine.unlock();
    setCounts({});
    totalClicksRef.current = 0;
  };

  const handleConfirm = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setSubmitted(true);
    soundEngine.unlock();
    soundEngine.playSizzle(0.22);

    const result = evaluateSeasonStep(step, counts, modifier);
    onComplete({
      stepScore: result.stepScore,
      modifierMatched: result.modifierMatched,
    });
  };

  const totalAdded = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0);
  const modMeta = modifier ? MODIFIER_META[modifier] : null;
  const modBadgeClass =
    modMeta?.badgeColor === 'red'
      ? 'bg-[#D94E3B] text-[#FBF5E9]'
      : modMeta?.badgeColor === 'gold'
        ? 'bg-[#E8A838] text-[#23201E]'
        : 'bg-[#2E7D73] text-[#FBF5E9]';

  const gridCols =
    step.availableCondiments.length <= 3
      ? 'grid-cols-3'
      : step.availableCondiments.length === 4
        ? 'grid-cols-2'
        : 'grid-cols-3';

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      {/* Guest taste hint card */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        {modMeta && (
          <span
            className={`shrink-0 rounded-full border-2 border-[#23201E] px-2.5 py-0.5 text-[11px] font-black shadow-[1px_1px_0_#23201E] ${modBadgeClass}`}
          >
            {lang === 'zh' ? '客人口味：' : 'Guest: '}
            {t(modMeta.label, lang)}
          </span>
        )}
      </div>

      {/* Guochao porcelain condiment rack */}
      <div className="flex-1 overflow-y-auto rounded-2xl border-2 border-[#23201E] bg-[#F3E8D2] p-2.5 shadow-[3px_3px_0_#23201E]">
        <div className={`grid ${gridCols} gap-2`}>
          {step.availableCondiments.map((condiment) => {
            const meta = CONDIMENT_META[condiment];
            const count = counts[condiment] ?? 0;
            const activePops = pops.filter((p) => p.condiment === condiment);

            return (
              <button
                key={condiment}
                type="button"
                disabled={submitted}
                onClick={() => handleAddCondiment(condiment)}
                className={`relative flex flex-col items-center justify-between rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] p-2 transition-transform active:scale-95 ${
                  count > 0 ? 'ring-2 ring-[#E8A838]' : ''
                }`}
              >
                {/* Porcelain lid */}
                <div className="h-1.5 w-8 rounded-t-full border-2 border-[#23201E] bg-[#2E7D73]" />
                {/* Jar body with bespoke Guochao condiment illustration */}
                <div
                  className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#23201E] bg-[#FFFDF7]"
                  style={{ boxShadow: `inset 0 0 0 3px ${meta.color}45` }}
                >
                  <CondimentIcon condiment={condiment} className="h-8 w-8" />
                </div>
                <span className="mt-1.5 text-center text-[11px] font-black leading-tight text-[#23201E]">
                  {t(meta.label, lang)}
                </span>

                {/* Count badge */}
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-[#23201E] bg-[#D94E3B] px-1 text-[11px] font-black text-[#FBF5E9]">
                    ×{count}
                  </span>
                )}

                {/* Floating +1 indicator */}
                {activePops.map((p) => (
                  <span
                    key={p.id}
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 animate-bounce rounded-full border border-[#23201E] bg-[#E8A838] px-1.5 py-0.5 text-[10px] font-black text-[#23201E]"
                  >
                    +1
                  </span>
                ))}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={submitted || totalAdded === 0}
          onClick={handleReset}
          className="rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2 text-xs font-bold text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5 disabled:opacity-50"
        >
          {lang === 'zh' ? '清空重调' : 'Reset'}
        </button>
        <button
          type="button"
          disabled={submitted}
          onClick={handleConfirm}
          className="flex-1 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5 disabled:opacity-60"
        >
          {lang === 'zh' ? `确认下料 (${totalAdded})` : `Confirm Seasoning (${totalAdded})`}
        </button>
      </div>
    </div>
  );
}

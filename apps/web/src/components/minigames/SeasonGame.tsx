// apps/web/src/components/minigames/SeasonGame.tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Minus, Plus, Scale } from 'lucide-react';
import {
  CONDIMENT_META,
  MODIFIER_META,
  evaluateSeasoningGrams,
  t,
  type CondimentId,
  type LocalizedText,
} from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import { CondimentIcon } from './CondimentIcon';
import type { MinigameProps } from './types';

interface FloatPop {
  id: number;
  condiment: CondimentId;
  deltaText: string;
}

const MAX_GRAMS = 50;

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

  const [grams, setGrams] = useState<Partial<Record<CondimentId, number>>>({});
  const [pops, setPops] = useState<FloatPop[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const stepGramMap = useMemo(() => {
    const map = new Map<CondimentId, number>();
    for (const item of step.idealGrams) {
      map.set(item.condiment, item.stepGrams);
    }
    return map;
  }, [step.idealGrams]);

  const adjustGrams = (condiment: CondimentId, direction: 1 | -1) => {
    if (completedRef.current) return;
    soundEngine.unlock();
    const stepG = stepGramMap.get(condiment) ?? 5;
    const current = grams[condiment] ?? 0;
    const next = Math.max(0, Math.min(MAX_GRAMS, current + direction * stepG));
    if (next === current) return;

    const clickNum = totalClicksRef.current;
    totalClicksRef.current += 1;
    soundEngine.playCondimentPop(direction > 0 ? clickNum : Math.max(0, clickNum - 2));

    setGrams((prev) => ({
      ...prev,
      [condiment]: next,
    }));

    const popId = ++popSeqRef.current;
    const deltaText = direction > 0 ? `+${stepG}g` : `-${stepG}g`;
    setPops((prev) => [...prev, { id: popId, condiment, deltaText }]);
    const timerId = window.setTimeout(() => {
      popTimersRef.current.delete(timerId);
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 520);
    popTimersRef.current.add(timerId);
  };

  const handleReset = () => {
    if (completedRef.current) return;
    soundEngine.unlock();
    setGrams({});
    totalClicksRef.current = 0;
  };

  const handleConfirm = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setSubmitted(true);
    soundEngine.unlock();
    soundEngine.playSizzle(0.22);

    const condimentLabels = Object.fromEntries(
      Object.entries(CONDIMENT_META).map(([k, v]) => [k, v.label]),
    ) as Record<CondimentId, LocalizedText>;

    const result = evaluateSeasoningGrams(step, grams, condimentLabels, modifier);
    onComplete({
      stepScore: result.stepScore,
      modifierMatched: result.modifierMatched,
      feedbacks: result.feedbacks,
    });
  };

  const totalGrams = Object.values(grams).reduce((sum, g) => sum + (g ?? 0), 0);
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
      {/* Guest taste hint + Total grams badge */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        <div className="flex items-center gap-1.5">
          {modMeta && (
            <span
              className={`shrink-0 rounded-full border-2 border-[#23201E] px-2 py-0.5 text-[10.5px] font-black shadow-[1px_1px_0_#23201E] ${modBadgeClass}`}
            >
              {lang === 'zh' ? '客人口味：' : 'Guest: '}
              {t(modMeta.label, lang)}
            </span>
          )}
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-[#23201E] bg-[#FFF3C4] px-2 py-0.5 text-[10.5px] font-black text-[#23201E] tabular-nums">
            <Scale className="h-3 w-3 text-[#2E7D73]" />
            {totalGrams}g
          </span>
        </div>
      </div>

      {/* Guochao porcelain condiment rack with exact gram controls */}
      <div className="flex-1 overflow-y-auto rounded-2xl border-2 border-[#23201E] bg-[#F3E8D2] p-2.5 shadow-[3px_3px_0_#23201E]">
        <div className={`grid ${gridCols} gap-2`}>
          {step.availableCondiments.map((condiment) => {
            const meta = CONDIMENT_META[condiment];
            const amount = grams[condiment] ?? 0;
            const stepG = stepGramMap.get(condiment) ?? 5;
            const activePops = pops.filter((p) => p.condiment === condiment);

            return (
              <div
                key={condiment}
                className={`relative flex flex-col items-center justify-between rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] p-2 transition-all ${
                  amount > 0 ? 'ring-2 ring-[#E8A838]' : ''
                }`}
              >
                {/* Tappable jar area adds +stepGrams */}
                <button
                  type="button"
                  disabled={submitted || amount >= MAX_GRAMS}
                  onClick={() => adjustGrams(condiment, 1)}
                  className="flex w-full flex-col items-center active:scale-95 disabled:opacity-70"
                >
                  <div className="h-1.5 w-8 rounded-t-full border-2 border-[#23201E] bg-[#2E7D73]" />
                  <div
                    className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#23201E] bg-[#FFFDF7]"
                    style={{ boxShadow: `inset 0 0 0 3px ${meta.color}45` }}
                  >
                    <CondimentIcon condiment={condiment} className="h-7 w-7" />
                  </div>
                  <span className="mt-1 text-center text-[10.5px] font-black leading-tight text-[#23201E]">
                    {t(meta.label, lang)}
                  </span>
                </button>

                {/* Crisp - / Xg / + stepper */}
                <div className="mt-1.5 flex w-full items-center justify-between gap-1 rounded-lg border border-[#23201E]/40 bg-[#FFF8E7] px-1 py-0.5">
                  <button
                    type="button"
                    aria-label={`Decrease ${meta.label.en}`}
                    disabled={submitted || amount <= 0}
                    onClick={() => adjustGrams(condiment, -1)}
                    className="flex h-5 w-5 items-center justify-center rounded border border-[#23201E] bg-[#FBF5E9] text-[#23201E] active:translate-y-0.5 disabled:opacity-35"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span
                    className={`text-[11px] font-black tabular-nums ${
                      amount > 0 ? 'text-[#D94E3B]' : 'text-[#23201E]/55'
                    }`}
                  >
                    {amount}g
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${meta.label.en}`}
                    disabled={submitted || amount >= MAX_GRAMS}
                    onClick={() => adjustGrams(condiment, 1)}
                    className="flex h-5 w-5 items-center justify-center rounded border border-[#23201E] bg-[#E8A838] text-[#23201E] active:translate-y-0.5 disabled:opacity-35"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                {/* Step increment micro-hint */}
                <span className="mt-0.5 text-[9px] font-bold text-[#23201E]/50">
                  ±{stepG}g
                </span>

                {/* Floating +Xg / -Xg indicator */}
                {activePops.map((p) => (
                  <span
                    key={p.id}
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 animate-bounce rounded-full border border-[#23201E] bg-[#E8A838] px-1.5 py-0.5 text-[10px] font-black text-[#23201E]"
                  >
                    {p.deltaText}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={submitted || totalGrams === 0}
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
          {lang === 'zh' ? `确认下料 (${totalGrams}g)` : `Confirm Seasoning (${totalGrams}g)`}
        </button>
      </div>
    </div>
  );
}

// apps/web/src/components/minigames/SteamSimmerGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MODIFIER_META, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import {
  drawFishHead,
  drawHawthorn,
  drawNoodleBundle,
  drawRiceCakeBar,
  drawRoastDuck,
  drawStinkyTofu,
} from './ingredientArt';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

export function SteamSimmerGame({ step, lang, modifier, onComplete }: MinigameProps<'steam'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const phaseRef = useRef(0);
  const needleValueRef = useRef(50);
  const lastTickTsRef = useRef(0);
  const completeTimerRef = useRef<number | null>(null);

  const [lockedResult, setLockedResult] = useState<{
    score: number;
    label: string;
    perfect: boolean;
  } | null>(null);

  const lockHeat = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    soundEngine.unlock();

    const val = needleValueRef.current;
    const [pMin, pMax] = step.perfectSpot;
    const [sMin, sMax] = step.sweetSpot;

    let stepScore: number;
    let perfect = false;
    let label: string;

    if (val >= pMin && val <= pMax) {
      stepScore = 100;
      perfect = true;
      label = lang === 'zh' ? '火候绝佳！100分' : 'Perfect Heat! 100';
      soundEngine.playWokHeiBurst();
    } else if (val >= sMin && val <= sMax) {
      stepScore = 88;
      label = lang === 'zh' ? '恰到好处！88分' : 'Sweet Spot! 88';
      soundEngine.playCondimentPop(4);
    } else {
      const dist = val < sMin ? sMin - val : val - sMax;
      const decayed = 75 - dist * 0.95;
      stepScore = Math.round(Math.max(35, Math.min(75, decayed)));
      label =
        val < sMin
          ? lang === 'zh'
            ? `火候稍欠 (${stepScore}分)`
            : `Underdone (${stepScore})`
          : lang === 'zh'
            ? `火候偏老 (${stepScore}分)`
            : `Overcooked (${stepScore})`;
      soundEngine.playSizzle(0.2);
    }

    const modifierMatched =
      modifier === 'crispy_glaze' ? perfect : undefined;

    setLockedResult({ score: stepScore, label, perfect });

    completeTimerRef.current = window.setTimeout(() => {
      onComplete({ stepScore, modifierMatched });
    }, 420);
  }, [lang, modifier, onComplete, step.perfectSpot, step.sweetSpot]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        lockHeat();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lockHeat]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const valueToAngle = (v: number) => Math.PI + (Math.max(0, Math.min(100, v)) / 100) * Math.PI;

    const render = (ts: number) => {
      const dt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
      lastTs = ts;

      if (!completedRef.current) {
        phaseRef.current += dt * step.cycleSpeed * 2.1;
        const val = 50 + 50 * Math.sin(phaseRef.current);
        needleValueRef.current = val;

        if (ts - lastTickTsRef.current > 460) {
          lastTickTsRef.current = ts;
          soundEngine.playBubbleTick();
        }
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const { width, height } = size;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#FBF5E9';
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2;
        const gaugeCy = height * 0.62;
        const gaugeR = Math.min(width * 0.39, height * 0.52);

        // Outer gauge base arc
        ctx.beginPath();
        ctx.arc(cx, gaugeCy, gaugeR, Math.PI, Math.PI * 2);
        ctx.strokeStyle = '#E5D8C0';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Sweet spot arc (teal-green)
        ctx.beginPath();
        ctx.arc(
          cx,
          gaugeCy,
          gaugeR,
          valueToAngle(step.sweetSpot[0]),
          valueToAngle(step.sweetSpot[1]),
        );
        ctx.strokeStyle = '#2E7D73';
        ctx.lineWidth = 20;
        ctx.lineCap = 'butt';
        ctx.stroke();

        // Perfect spot arc (gilded gold)
        ctx.beginPath();
        ctx.arc(
          cx,
          gaugeCy,
          gaugeR,
          valueToAngle(step.perfectSpot[0]),
          valueToAngle(step.perfectSpot[1]),
        );
        ctx.strokeStyle = '#E8A838';
        ctx.lineWidth = 22;
        ctx.stroke();

        // Ink outline border around dial
        ctx.beginPath();
        ctx.arc(cx, gaugeCy, gaugeR + 11, Math.PI, Math.PI * 2);
        ctx.strokeStyle = '#23201E';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, gaugeCy, gaugeR - 11, Math.PI, Math.PI * 2);
        ctx.stroke();

        // Central cookware animation by mode with realistic dish ingredients
        const potY = gaugeCy + 16;
        const bob = Math.sin(ts / 220) * 2.5;
        ctx.save();
        if (step.mode === 'high_steam') {
          // Woven bamboo steamer base
          ctx.beginPath();
          ctx.roundRect(cx - 52, potY - 12, 104, 28, 8);
          ctx.fillStyle = '#D9B071';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Bamboo weave rim line
          ctx.beginPath();
          ctx.moveTo(cx - 50, potY + 2);
          ctx.lineTo(cx + 50, potY + 2);
          ctx.strokeStyle = '#9C7338';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Twin-chili steamed fish head inside steamer
          drawFishHead(ctx, cx, potY - 18 + bob * 0.4, 70, 34, true, 3);

          // Billowing steam clouds
          for (let i = 0; i < 3; i++) {
            const sx = cx - 26 + i * 26;
            const sy = potY - 38 - ((ts / 28 + i * 18) % 26);
            ctx.beginPath();
            ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.82)';
            ctx.fill();
          }
        } else if (step.mode === 'roast_glaze') {
          // Fruitwood brick roast oven arch
          ctx.beginPath();
          ctx.arc(cx, potY + 6, 44, Math.PI, Math.PI * 2);
          ctx.closePath();
          ctx.fillStyle = '#B84A39';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Warm glowing oven interior
          ctx.beginPath();
          ctx.arc(cx, potY + 4, 34, Math.PI, Math.PI * 2);
          ctx.closePath();
          ctx.fillStyle = '#4A1F16';
          ctx.fill();

          // Realistic lacquered whole Peking roast duck
          drawRoastDuck(ctx, cx, potY - 10 + bob * 0.45, 52, 30, false);
        } else {
          // Pot / wok / griddle with bubbling liquid & real cooking ingredients
          const liquidColor =
            step.mode === 'syrup_simmer'
              ? '#D9822B'
              : step.mode === 'boil_noodles'
                ? '#F4E4C1'
                : step.mode === 'deep_fry'
                  ? '#E8A838'
                  : '#544C47';
          ctx.beginPath();
          ctx.roundRect(cx - 52, potY - 14, 104, 30, 14);
          ctx.fillStyle = '#3A3431';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.ellipse(cx, potY - 12, 46, 12, 0, 0, Math.PI * 2);
          ctx.fillStyle = liquidColor;
          ctx.fill();
          ctx.stroke();

          if (step.mode === 'boil_noodles') {
            drawNoodleBundle(ctx, cx, potY - 14 + bob * 0.55, 20);
          } else if (step.mode === 'pan_sear') {
            drawRiceCakeBar(ctx, cx - 22, potY - 13 + bob * 0.25, 22, 11, true);
            drawRiceCakeBar(ctx, cx, potY - 15 - bob * 0.25, 22, 11, true);
            drawRiceCakeBar(ctx, cx + 22, potY - 12 + bob * 0.25, 22, 11, true);
          } else if (step.mode === 'deep_fry') {
            drawStinkyTofu(ctx, cx - 22, potY - 13 + bob * 0.35, 16, false, false);
            drawStinkyTofu(ctx, cx, potY - 15 - bob * 0.35, 16, false, false);
            drawStinkyTofu(ctx, cx + 22, potY - 12 + bob * 0.35, 16, false, false);
          } else if (step.mode === 'syrup_simmer') {
            // Skewer dipping hawthorn berries into bubbling amber syrup
            ctx.beginPath();
            ctx.moveTo(cx - 32, potY - 22 + bob * 0.4);
            ctx.lineTo(cx + 32, potY - 14 + bob * 0.4);
            ctx.strokeStyle = '#D6A45A';
            ctx.lineWidth = 3.5;
            ctx.lineCap = 'round';
            ctx.stroke();
            drawHawthorn(ctx, cx - 14, potY - 20 + bob * 0.4, 8, true);
            drawHawthorn(ctx, cx + 4, potY - 17.5 + bob * 0.4, 8, true);
            drawHawthorn(ctx, cx + 20, potY - 15.5 + bob * 0.4, 8, true);
          }

          // Rising bubbles
          for (let i = 0; i < 5; i++) {
            const bx = cx - 28 + i * 14;
            const by = potY - 18 - ((ts / 35 + i * 11) % 16);
            ctx.beginPath();
            ctx.arc(bx, by, 3 + (i % 2), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 250, 235, 0.85)';
            ctx.fill();
            ctx.lineWidth = 1.4;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();
          }
        }
        ctx.restore();

        // Oscillating needle
        const needleAngle = valueToAngle(needleValueRef.current);
        const nx = cx + Math.cos(needleAngle) * (gaugeR + 4);
        const ny = gaugeCy + Math.sin(needleAngle) * (gaugeR + 4);
        ctx.beginPath();
        ctx.moveTo(cx, gaugeCy);
        ctx.lineTo(nx, ny);
        ctx.strokeStyle = '#D94E3B';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Needle hub
        ctx.beginPath();
        ctx.arc(cx, gaugeCy, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#23201E';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, gaugeCy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#E8A838';
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [size, step.cycleSpeed, step.mode, step.perfectSpot, step.sweetSpot]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        {modifier === 'crispy_glaze' && (
          <span className="shrink-0 rounded-full border-2 border-[#23201E] bg-[#E8A838] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
            {t(MODIFIER_META.crispy_glaze.label, lang)}
          </span>
        )}
      </div>

      <div className="relative flex-1 min-h-[200px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-pointer"
          onPointerDown={() => lockHeat()}
        />
        {lockedResult && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#23201E]/15">
            <div
              className={`rounded-xl border-2 border-[#23201E] px-4 py-1.5 text-sm font-black shadow-[3px_3px_0_#23201E] ${
                lockedResult.perfect
                  ? 'bg-[#E8A838] text-[#23201E]'
                  : 'bg-[#FBF5E9] text-[#23201E]'
              }`}
            >
              {lockedResult.label}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={lockHeat}
        disabled={lockedResult !== null}
        className="w-full rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5 disabled:opacity-60"
      >
        {step.mode === 'high_steam'
          ? lang === 'zh'
            ? '揭盖出锅！'
            : 'Lift Lid!'
          : lang === 'zh'
            ? '精准关火！'
            : 'Stop Heat!'}
      </button>
    </div>
  );
}

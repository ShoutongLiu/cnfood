// apps/web/src/components/minigames/SteamSimmerGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Flame, Timer } from 'lucide-react';
import { MODIFIER_META, evaluateCookTiming, t, type LocalizedText } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import {
  drawBaijiBun,
  drawCharSiuSlice,
  drawChickenCube,
  drawDongpoPork,
  drawFishHead,
  drawGuobaorouSlice,
  drawHawthorn,
  drawLotusRootSlice,
  drawMandarinFish,
  drawNoodleBundle,
  drawPleatedDumpling,
  drawRiceCakeBar,
  drawRoastDuck,
  drawRosePastry,
  drawStinkyTofu,
  drawSweetPotatoChunk,
  drawWideNoodles,
} from './ingredientArt';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

const STEAM_STEP_LABELS: Record<
  MinigameProps<'steam'>['step']['mode'],
  LocalizedText
> = {
  syrup_simmer: { zh: '熬糖火候', en: 'Syrup Simmer' },
  roast_glaze: { zh: '挂炉烤制', en: 'Oven Roasting' },
  boil_noodles: { zh: '煮面时间', en: 'Noodle Boiling' },
  pan_sear: { zh: '慢煎火候', en: 'Pan Searing' },
  deep_fry: { zh: '油炸火候', en: 'Deep Frying' },
  high_steam: { zh: '猛火清蒸', en: 'High-Heat Steaming' },
};

export function SteamSimmerGame({ step, lang, recipeId, modifier, onComplete }: MinigameProps<'steam'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const startTsRef = useRef<number | null>(null);
  const elapsedSecRef = useRef(0);
  const lastTimerUiRef = useRef(-1);
  const lastTickTsRef = useRef(0);
  const completeTimerRef = useRef<number | null>(null);

  const [elapsedSec, setElapsedSec] = useState(0);
  const [lockedResult, setLockedResult] = useState<{
    score: number;
    label: string;
    perfect: boolean;
  } | null>(null);

  const [minIdealSec, maxIdealSec] = step.idealCookSec;

  const stopHeat = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    soundEngine.unlock();

    const actualSec = elapsedSecRef.current;
    const timingRes = evaluateCookTiming({
      actualSec,
      idealCookSec: step.idealCookSec,
      stepLabel: STEAM_STEP_LABELS[step.mode],
      strictCenterForModifier: modifier === 'crispy_glaze',
    });

    const isPerfect = timingRes.feedback.status === 'perfect';
    let label: string;
    if (isPerfect) {
      label =
        lang === 'zh'
          ? `火候绝佳！${actualSec.toFixed(1)}s`
          : `Perfect Heat! ${actualSec.toFixed(1)}s`;
      soundEngine.playWokHeiBurst();
    } else if (timingRes.feedback.status === 'too_low') {
      label =
        lang === 'zh'
          ? `出锅偏早 · ${actualSec.toFixed(1)}s`
          : `Underdone · ${actualSec.toFixed(1)}s`;
      soundEngine.playSizzle(0.2);
    } else {
      label =
        lang === 'zh'
          ? `火候偏老 · ${actualSec.toFixed(1)}s`
          : `Overcooked · ${actualSec.toFixed(1)}s`;
      soundEngine.playSizzle(0.24);
    }

    const modifierMatched =
      modifier === 'crispy_glaze' ? timingRes.perfectCenterHit : undefined;

    setLockedResult({ score: timingRes.timingScore, label, perfect: isPerfect });

    completeTimerRef.current = window.setTimeout(() => {
      onComplete({
        stepScore: timingRes.timingScore,
        modifierMatched,
        feedbacks: [timingRes.feedback],
      });
    }, 420);
  }, [lang, modifier, onComplete, step.idealCookSec, step.mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        stopHeat();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stopHeat]);

  useEffect(() => {
    let rafId = 0;

    const render = (ts: number) => {
      if (startTsRef.current === null) {
        startTsRef.current = ts;
      }

      if (!completedRef.current) {
        const sec = Math.max(0, (ts - startTsRef.current) / 1000);
        elapsedSecRef.current = sec;
        const tenth = Math.floor(sec * 10);
        if (tenth !== lastTimerUiRef.current) {
          lastTimerUiRef.current = tenth;
          setElapsedSec(tenth / 10);
        }

        const bubbleInterval = sec > maxIdealSec ? 260 : sec >= minIdealSec ? 340 : 480;
        if (ts - lastTickTsRef.current > bubbleInterval) {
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

        const sec = elapsedSecRef.current;
        const midIdeal = (minIdealSec + maxIdealSec) / 2;
        const doneness = Math.max(0, Math.min(1.6, sec / Math.max(1, midIdeal)));
        const isAromatic = sec >= minIdealSec * 0.8 && sec <= maxIdealSec + 0.6;
        const isOverdone = sec > maxIdealSec + 0.6;

        const cx = width / 2;
        const potY = height * 0.6;
        const bobSpeed = isOverdone ? 130 : isAromatic ? 175 : 240;
        const bob = Math.sin(ts / bobSpeed) * (isAromatic ? 3.2 : 2.2);

        // Warm stove heat halo underneath cookware
        const haloRadius = Math.min(width * 0.36, 120);
        const haloGrad = ctx.createRadialGradient(cx, potY + 12, 12, cx, potY + 12, haloRadius);
        if (isOverdone) {
          haloGrad.addColorStop(0, 'rgba(217, 78, 59, 0.38)');
          haloGrad.addColorStop(1, 'rgba(217, 78, 59, 0)');
        } else if (isAromatic) {
          haloGrad.addColorStop(0, 'rgba(232, 168, 56, 0.42)');
          haloGrad.addColorStop(1, 'rgba(232, 168, 56, 0)');
        } else {
          haloGrad.addColorStop(0, 'rgba(232, 168, 56, 0.18)');
          haloGrad.addColorStop(1, 'rgba(232, 168, 56, 0)');
        }
        ctx.fillStyle = haloGrad;
        ctx.fillRect(0, 0, width, height);

        // Decorative circular Guochao backdrop ring
        ctx.beginPath();
        ctx.arc(cx, potY - 6, Math.min(width * 0.32, height * 0.42), 0, Math.PI * 2);
        ctx.fillStyle = isOverdone ? '#F5DFD6' : isAromatic ? '#FFF3D1' : '#F3E8D2';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();

        ctx.save();
        if (step.mode === 'high_steam') {
          // Woven bamboo steamer base
          ctx.beginPath();
          ctx.roundRect(cx - 58, potY - 8, 116, 32, 9);
          ctx.fillStyle = '#D9B071';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(cx - 56, potY + 8);
          ctx.lineTo(cx + 56, potY + 8);
          ctx.strokeStyle = '#9C7338';
          ctx.lineWidth = 2;
          ctx.stroke();

          if (recipeId === 'har_gow') {
            drawPleatedDumpling(ctx, cx - 26, potY - 14 + bob * 0.4, 15, 'har_gow');
            drawPleatedDumpling(ctx, cx, potY - 18 + bob * 0.4, 15, 'har_gow');
            drawPleatedDumpling(ctx, cx + 26, potY - 14 + bob * 0.4, 15, 'har_gow');
          } else if (recipeId === 'crab_xiaolongbao') {
            drawPleatedDumpling(ctx, cx - 26, potY - 14 + bob * 0.4, 15, 'xiaolongbao');
            drawPleatedDumpling(ctx, cx, potY - 18 + bob * 0.4, 15, 'xiaolongbao');
            drawPleatedDumpling(ctx, cx + 26, potY - 14 + bob * 0.4, 15, 'xiaolongbao');
          } else if (recipeId === 'rice_noodle_roll') {
            drawWideNoodles(ctx, cx, potY - 15 + bob * 0.4, 76, 32, 'rice_roll');
          } else if (recipeId === 'steam_pot_chicken') {
            drawChickenCube(ctx, cx - 20, potY - 15 + bob * 0.4, 20);
            drawChickenCube(ctx, cx + 4, potY - 18 + bob * 0.4, 20);
            drawChickenCube(ctx, cx + 24, potY - 14 + bob * 0.4, 18);
          } else {
            drawFishHead(ctx, cx, potY - 16 + bob * 0.4, 78, 38, true, 3);
          }

          // Steam intensifies as time climbs
          const steamCount = isOverdone ? 6 : isAromatic ? 5 : 3;
          for (let i = 0; i < steamCount; i++) {
            const sx = cx - 34 + (i * 68) / Math.max(1, steamCount - 1);
            const sy = potY - 38 - ((ts / (isAromatic ? 20 : 30) + i * 16) % 34);
            ctx.beginPath();
            ctx.arc(sx, sy, isAromatic ? 10 : 8, 0, Math.PI * 2);
            ctx.fillStyle = isOverdone ? 'rgba(95, 86, 80, 0.55)' : 'rgba(255,255,255,0.85)';
            ctx.fill();
          }
        } else if (step.mode === 'roast_glaze') {
          // Fruitwood brick roast oven arch
          ctx.beginPath();
          ctx.arc(cx, potY + 14, 54, Math.PI, Math.PI * 2);
          ctx.closePath();
          ctx.fillStyle = '#B84A39';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, potY + 12, 42, Math.PI, Math.PI * 2);
          ctx.closePath();
          ctx.fillStyle = isOverdone ? '#2D0F0A' : '#4A1F16';
          ctx.fill();

          if (recipeId === 'char_siu_claypot') {
            drawCharSiuSlice(ctx, cx - 16, potY - 8 + bob * 0.45, 36, 18);
            drawCharSiuSlice(ctx, cx + 16, potY - 4 + bob * 0.45, 36, 18);
          } else if (recipeId === 'rose_flower_cake') {
            const baked = isAromatic || isOverdone;
            drawRosePastry(ctx, cx - 22, potY - 6 + bob * 0.4, 14, baked);
            drawRosePastry(ctx, cx, potY - 10 + bob * 0.4, 15, baked);
            drawRosePastry(ctx, cx + 22, potY - 6 + bob * 0.4, 14, baked);
          } else {
            drawRoastDuck(ctx, cx, potY - 6 + bob * 0.45, 62, 34, false);
          }

          // Skin browning overlay: pale raw -> glossy jujube-red -> dark char
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(cx, potY - 6 + bob * 0.45, 29, 15, 0, 0, Math.PI * 2);
          if (doneness < 0.7) {
            ctx.fillStyle = `rgba(250, 224, 185, ${(0.7 - doneness) * 0.7})`;
            ctx.fill();
          } else if (isOverdone) {
            ctx.fillStyle = `rgba(30, 16, 10, ${Math.min(0.65, (sec - maxIdealSec) * 0.14)})`;
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(217, 78, 59, 0.22)';
            ctx.fill();
          }
          ctx.restore();
        } else {
          // Pot / wok / griddle with evolving liquid color & intensifying bubbles
          const liquidColor =
            step.mode === 'syrup_simmer'
              ? isOverdone
                ? '#5C260B'
                : isAromatic
                  ? '#C86D1F'
                  : '#E8B86D'
              : step.mode === 'boil_noodles'
                ? '#F4E4C1'
                : step.mode === 'deep_fry'
                  ? isOverdone
                    ? '#A86214'
                    : '#E8A838'
                  : '#544C47';

          ctx.beginPath();
          ctx.roundRect(cx - 58, potY - 12, 116, 34, 15);
          ctx.fillStyle = '#3A3431';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.ellipse(cx, potY - 10, 52, 14, 0, 0, Math.PI * 2);
          ctx.fillStyle = liquidColor;
          ctx.fill();
          ctx.stroke();

          if (step.mode === 'boil_noodles') {
            if (recipeId === 'biangbiang_noodles') {
              drawWideNoodles(ctx, cx, potY - 12 + bob * 0.55, 66, 26, 'belt');
            } else {
              drawNoodleBundle(ctx, cx, potY - 12 + bob * 0.55, 22);
            }
          } else if (step.mode === 'pan_sear') {
            const golden = doneness >= 0.65;
            if (recipeId === 'grilled_cold_noodles') {
              drawWideNoodles(ctx, cx, potY - 12 + bob * 0.25, 70, 26, 'cold_noodle');
            } else if (recipeId === 'roujiamo') {
              drawBaijiBun(ctx, cx - 22, potY - 11 + bob * 0.25, 13, golden);
              drawBaijiBun(ctx, cx + 2, potY - 13 - bob * 0.25, 13, golden);
              drawBaijiBun(ctx, cx + 24, potY - 10 + bob * 0.25, 13, golden);
            } else {
              drawRiceCakeBar(ctx, cx - 24, potY - 11 + bob * 0.25, 24, 12, golden);
              drawRiceCakeBar(ctx, cx, potY - 13 - bob * 0.25, 24, 12, golden);
              drawRiceCakeBar(ctx, cx + 24, potY - 10 + bob * 0.25, 24, 12, golden);
            }
          } else if (step.mode === 'deep_fry') {
            if (recipeId === 'squirrel_mandarin_fish') {
              drawMandarinFish(ctx, cx, potY - 12 + bob * 0.35, 76, 30, 'squirrel', 4);
            } else if (recipeId === 'guobaorou') {
              drawGuobaorouSlice(ctx, cx - 22, potY - 11 + bob * 0.35, 26, 15, isAromatic);
              drawGuobaorouSlice(ctx, cx + 2, potY - 14 - bob * 0.35, 26, 15, isAromatic);
              drawGuobaorouSlice(ctx, cx + 24, potY - 10 + bob * 0.35, 26, 15, isAromatic);
            } else if (recipeId === 'candied_sweet_potato') {
              drawSweetPotatoChunk(ctx, cx - 22, potY - 11 + bob * 0.35, 19, false);
              drawSweetPotatoChunk(ctx, cx, potY - 14 - bob * 0.35, 20, false);
              drawSweetPotatoChunk(ctx, cx + 22, potY - 10 + bob * 0.35, 19, false);
            } else {
              drawStinkyTofu(ctx, cx - 24, potY - 11 + bob * 0.35, 18, false, false);
              drawStinkyTofu(ctx, cx, potY - 13 - bob * 0.35, 18, false, false);
              drawStinkyTofu(ctx, cx + 24, potY - 10 + bob * 0.35, 18, false, false);
            }
          } else if (step.mode === 'syrup_simmer') {
            if (recipeId === 'dongpo_pork') {
              drawDongpoPork(ctx, cx - 20, potY - 12 + bob * 0.35, 24, true);
              drawDongpoPork(ctx, cx + 18, potY - 11 - bob * 0.35, 24, true);
            } else if (recipeId === 'osmanthus_lotus_root') {
              drawLotusRootSlice(ctx, cx - 22, potY - 12 + bob * 0.35, 14, true, true);
              drawLotusRootSlice(ctx, cx + 2, potY - 14 - bob * 0.35, 14, true, true);
              drawLotusRootSlice(ctx, cx + 24, potY - 11 + bob * 0.35, 14, true, true);
            } else if (recipeId === 'kaili_sour_soup_fish') {
              drawMandarinFish(ctx, cx, potY - 12 + bob * 0.35, 74, 28, 'sour_soup', 3);
            } else if (recipeId === 'candied_sweet_potato') {
              drawSweetPotatoChunk(ctx, cx - 22, potY - 12 + bob * 0.35, 19, isAromatic || isOverdone);
              drawSweetPotatoChunk(ctx, cx + 2, potY - 14 - bob * 0.35, 20, isAromatic || isOverdone);
              drawSweetPotatoChunk(ctx, cx + 24, potY - 11 + bob * 0.35, 19, isAromatic || isOverdone);
            } else {
              ctx.beginPath();
              ctx.moveTo(cx - 34, potY - 22 + bob * 0.4);
              ctx.lineTo(cx + 34, potY - 14 + bob * 0.4);
              ctx.strokeStyle = '#D6A45A';
              ctx.lineWidth = 3.5;
              ctx.lineCap = 'round';
              ctx.stroke();
              drawHawthorn(ctx, cx - 15, potY - 20 + bob * 0.4, 8.5, isAromatic || isOverdone);
              drawHawthorn(ctx, cx + 4, potY - 17.5 + bob * 0.4, 8.5, isAromatic || isOverdone);
              drawHawthorn(ctx, cx + 21, potY - 15.5 + bob * 0.4, 8.5, isAromatic || isOverdone);
            }
          }

          if (isOverdone) {
            ctx.beginPath();
            ctx.ellipse(cx, potY - 10, 48, 12, 0, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(35, 24, 18, ${Math.min(0.5, (sec - maxIdealSec) * 0.1)})`;
            ctx.fill();
          }

          // Rising bubbles / smoke intensify over time
          const bubbleCount = isOverdone ? 7 : isAromatic ? 6 : 4;
          for (let i = 0; i < bubbleCount; i++) {
            const bx = cx - 34 + (i * 68) / Math.max(1, bubbleCount - 1);
            const by = potY - 18 - ((ts / (isAromatic ? 24 : 38) + i * 11) % 24);
            ctx.beginPath();
            ctx.arc(bx, by, 3.2 + (i % 2) * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = isOverdone
              ? 'rgba(70, 62, 58, 0.72)'
              : 'rgba(255, 250, 235, 0.88)';
            ctx.fill();
            ctx.lineWidth = 1.4;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [maxIdealSec, minIdealSec, recipeId, size, step.mode]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  // Subtle sensory heat cue (no exact target seconds revealed!)
  const sensoryCue =
    elapsedSec < minIdealSec * 0.78
      ? {
          zh: '升温中…',
          en: 'Heating…',
          cls: 'bg-[#EDE0C8] text-[#23201E]',
        }
      : elapsedSec <= maxIdealSec + 0.6
        ? {
            zh: '香气四溢',
            en: 'Aromatic',
            cls: 'bg-[#E8A838] text-[#23201E]',
          }
        : {
            zh: '火候渐老！',
            en: 'Getting Overdone!',
            cls: 'bg-[#D94E3B] text-[#FBF5E9]',
          };

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      {/* Header instruction */}
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        {modifier === 'crispy_glaze' && (
          <span className="shrink-0 rounded-full border-2 border-[#23201E] bg-[#E8A838] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
            {t(MODIFIER_META.crispy_glaze.label, lang)}
          </span>
        )}
      </div>

      {/* Live Stopwatch & Sensory Cue Bar */}
      <div className="flex items-center justify-between rounded-xl border-2 border-[#23201E] bg-[#FFF8E7] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <div className="flex items-center gap-2">
          <Timer className="h-4 w-4 text-[#D94E3B]" />
          <span className="font-guochao text-base font-black text-[#23201E] tabular-nums">
            {elapsedSec.toFixed(1)}s
          </span>
          <span className="text-[10px] font-bold text-[#23201E]/60">
            {lang === 'zh' ? '凭眼力与直觉停火' : 'Judge by sight & aroma'}
          </span>
        </div>
        <span
          className={`rounded-full border-2 border-[#23201E] px-2.5 py-0.5 text-[10px] font-black ${sensoryCue.cls}`}
        >
          {sensoryCue[lang]}
        </span>
      </div>

      {/* Canvas Stage */}
      <div className="relative flex-1 min-h-[185px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-pointer"
          onPointerDown={() => stopHeat()}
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

      {/* Stop Heat CTA */}
      <button
        type="button"
        onClick={stopHeat}
        disabled={lockedResult !== null}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2.5 text-sm font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5 disabled:opacity-60"
      >
        <Flame className="h-4 w-4" />
        <span>
          {step.mode === 'high_steam'
            ? lang === 'zh'
              ? '停火揭盖出锅！'
              : 'Stop Heat & Lift Lid!'
            : lang === 'zh'
              ? '停火出锅！'
              : 'Stop Heat!'}
        </span>
      </button>
    </div>
  );
}

// apps/web/src/components/minigames/StirFryGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MODIFIER_META, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import {
  drawChickenCube,
  drawDriedChili,
  drawPeanut,
  drawPorkBellySlice,
  drawScallionRing,
  drawScrambledEgg,
  drawScrewChili,
  drawTangyouBaba,
  drawTofuCube,
  drawTomato,
} from './ingredientArt';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

type WokIngredientKind =
  | 'tomato_slice'
  | 'scrambled_egg'
  | 'scallion'
  | 'chicken'
  | 'dried_chili'
  | 'peanut'
  | 'pork_belly'
  | 'screw_chili'
  | 'black_bean'
  | 'tofu'
  | 'tangyou_baba';

interface WokPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  kind: WokIngredientKind;
}

interface FlamePuff {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
}

export function StirFryGame({ step, lang, recipeId, modifier, onComplete }: MinigameProps<'stir_fry'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const progressRef = useRef(0);
  const wokHeiRef = useRef(0);
  const lastWokHeiUiRef = useRef(0);
  const maxWokHeiRef = useRef(0);
  const wokHeiBurstFiredRef = useRef(false);
  const neatnessRef = useRef(100);
  const wokOffsetRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number; ts: number } | null>(null);
  const lastRoughPenaltyTsRef = useRef(0);
  const lastSoundTsRef = useRef(0);
  const piecesRef = useRef<WokPiece[]>([]);
  const flamesRef = useRef<FlamePuff[]>([]);
  const completeTimerRef = useRef<number | null>(null);
  const warningTimerRef = useRef<number | null>(null);

  const [progressPct, setProgressPct] = useState(0);
  const [wokHei, setWokHei] = useState(0);
  const [wokHeiStamp, setWokHeiStamp] = useState(false);
  const [gentleWarning, setGentleWarning] = useState(false);
  const [neatness, setNeatness] = useState(100);

  const isWokToss = step.mode === 'wok_toss';

  // Initialize realistic dish ingredients inside wok
  useEffect(() => {
    const items: WokPiece[] = [];
    const getKinds = (): WokIngredientKind[] => {
      if (recipeId === 'kung_pao_chicken') {
        return ['chicken', 'chicken', 'dried_chili', 'peanut', 'chicken', 'scallion'];
      }
      if (recipeId === 'chili_pork_stir_fry') {
        return ['pork_belly', 'screw_chili', 'pork_belly', 'screw_chili', 'black_bean', 'pork_belly'];
      }
      if (recipeId === 'tangyou_baba') {
        return ['tangyou_baba'];
      }
      if (recipeId === 'mapo_tofu' || !isWokToss) {
        return ['tofu'];
      }
      // Default wok_toss: tomato_egg
      return ['tomato_slice', 'scrambled_egg', 'scrambled_egg', 'tomato_slice', 'scallion'];
    };

    const kinds = getKinds();
    const count = recipeId === 'tangyou_baba' ? 7 : isWokToss ? 12 : 10;
    for (let i = 0; i < count; i++) {
      const kind = kinds[i % kinds.length] ?? 'tofu';
      items.push({
        x: (Math.random() - 0.5) * 96,
        y: (Math.random() - 0.5) * 18,
        vx: 0,
        vy: 0,
        rot: Math.random() * Math.PI * 2,
        vrot: 0,
        size: recipeId === 'tangyou_baba' ? 14 : isWokToss ? 11 + (i % 3) * 2.5 : 14,
        kind,
      });
    }
    piecesRef.current = items;
  }, [isWokToss, recipeId]);

  const finishStep = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    let stepScore: number;
    let modifierMatched: boolean | undefined;

    if (isWokToss) {
      stepScore = Math.round(Math.min(100, 78 + (maxWokHeiRef.current / 100) * 22));
      if (modifier === 'high_wok_hei') {
        modifierMatched = maxWokHeiRef.current >= 90;
      }
    } else {
      stepScore = Math.max(55, Math.min(100, Math.round(neatnessRef.current)));
    }

    completeTimerRef.current = window.setTimeout(() => {
      onComplete({ stepScore, modifierMatched });
    }, 320);
  }, [isWokToss, modifier, onComplete]);

  const spawnFlameBurst = useCallback((cx: number, cy: number, intensity = 1) => {
    const colors = ['#D94E3B', '#E8A838', '#FFE082'];
    const count = Math.max(2, Math.round(5 * intensity));
    for (let i = 0; i < count; i++) {
      flamesRef.current.push({
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + 36,
        vy: -(1.4 + Math.random() * 2.2),
        life: 0,
        maxLife: 20 + Math.random() * 14,
        radius: 6 + Math.random() * 8,
        color: colors[i % colors.length] ?? '#E8A838',
      });
    }
  }, []);

  const applyTossImpulse = useCallback(
    (power = 1) => {
      if (completedRef.current) return;
      const now = performance.now();

      if (isWokToss) {
        if (now - lastSoundTsRef.current > 110) {
          soundEngine.playWokToss();
          lastSoundTsRef.current = now;
        }
        wokOffsetRef.current = {
          x: (Math.random() - 0.5) * 14 * power,
          y: -14 * power,
        };
        for (const p of piecesRef.current) {
          p.vy = -(4.5 + Math.random() * 4.5) * Math.min(1.4, power);
          p.vx = (Math.random() - 0.5) * 3.6;
          p.vrot = (Math.random() - 0.5) * 0.28;
        }
        spawnFlameBurst(size.width / 2, size.height * 0.56, power);

        progressRef.current = Math.min(step.targetProgress, progressRef.current + 9.5 * power);
        wokHeiRef.current = Math.min(100, wokHeiRef.current + 12.5 * power);
        maxWokHeiRef.current = Math.max(maxWokHeiRef.current, wokHeiRef.current);

        if (wokHeiRef.current >= 90 && !wokHeiBurstFiredRef.current) {
          wokHeiBurstFiredRef.current = true;
          setWokHeiStamp(true);
          soundEngine.playWokHeiBurst();
        }

        setWokHei(Math.round(wokHeiRef.current));
        setProgressPct(Math.round((progressRef.current / step.targetProgress) * 100));

        if (progressRef.current >= step.targetProgress) {
          finishStep();
        }
      } else {
        // Gentle push mode (via button or Spacebar)
        if (now - lastSoundTsRef.current > 180) {
          soundEngine.playSizzle(0.14);
          lastSoundTsRef.current = now;
        }
        wokOffsetRef.current = { x: 6, y: 0 };
        for (const p of piecesRef.current) {
          p.vx = (Math.random() - 0.5) * 1.1;
          p.vy = -0.6;
        }
        progressRef.current = Math.min(step.targetProgress, progressRef.current + 11);
        setProgressPct(Math.round((progressRef.current / step.targetProgress) * 100));
        if (progressRef.current >= step.targetProgress) {
          finishStep();
        }
      }
    },
    [finishStep, isWokToss, size.height, size.width, spawnFlameBurst, step.targetProgress],
  );

  // Spacebar support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        soundEngine.unlock();
        applyTossImpulse(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyTossImpulse]);

  // 60fps Canvas loop
  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const { width, height } = size;
        const cx = width / 2;
        const cy = height * 0.58;
        const wokRx = Math.min(width * 0.34, 126);
        const wokRy = 42;

        // Smoothly relax wok offset & decay wokHei gently
        wokOffsetRef.current.x *= 0.82;
        wokOffsetRef.current.y *= 0.82;
        if (isWokToss && !completedRef.current && wokHeiRef.current > 0) {
          wokHeiRef.current = Math.max(0, wokHeiRef.current - 0.12);
          const rounded = Math.round(wokHeiRef.current);
          if (rounded !== lastWokHeiUiRef.current) {
            lastWokHeiUiRef.current = rounded;
            setWokHei(rounded);
          }
        }

        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#FBF5E9';
        ctx.fillRect(0, 0, width, height);

        // Auspicious flame clouds underneath wok
        const nextFlames: FlamePuff[] = [];
        for (const f of flamesRef.current) {
          f.y += f.vy;
          f.life += 1;
          if (f.life < f.maxLife) {
            const alpha = 1 - f.life / f.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha * 0.9;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius * (0.7 + 0.5 * alpha), 0, Math.PI * 2);
            ctx.fillStyle = f.color;
            ctx.fill();
            ctx.restore();
            nextFlames.push(f);
          }
        }
        flamesRef.current = nextFlames;

        // Stove burner ring
        ctx.beginPath();
        ctx.ellipse(cx, cy + 44, wokRx * 0.65, 11, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#23201E';
        ctx.fill();

        const wx = cx + wokOffsetRef.current.x;
        const wy = cy + wokOffsetRef.current.y;

        // Wooden wok handle (right side)
        ctx.save();
        ctx.translate(wx + wokRx - 8, wy - 6);
        ctx.rotate(-0.18);
        ctx.beginPath();
        ctx.roundRect(0, -8, 56, 16, 8);
        ctx.fillStyle = '#B87333';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();
        ctx.restore();

        // Cast-iron wok bowl
        ctx.beginPath();
        ctx.ellipse(wx, wy + 12, wokRx, wokRy, 0, 0, Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#332E2C';
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();

        // Wok inner rim & sauce base
        ctx.beginPath();
        ctx.ellipse(wx, wy + 8, wokRx, wokRy * 0.45, 0, 0, Math.PI * 2);
        ctx.fillStyle = isWokToss
          ? '#4A433F'
          : recipeId === 'tangyou_baba'
            ? '#8B3A14'
            : '#A93226';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();

        const cookProgress = Math.min(1, progressRef.current / step.targetProgress);
        const isBlistered = cookProgress > 0.35 || wokHeiRef.current > 35;

        // Update & draw flying / gliding realistic ingredient pieces
        for (const p of piecesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += isWokToss ? 0.34 : 0.14;
          p.rot += p.vrot;

          // Keep pieces inside wok bounds
          const maxX = wokRx * 0.68;
          if (p.x < -maxX) {
            p.x = -maxX;
            p.vx *= -0.6;
          } else if (p.x > maxX) {
            p.x = maxX;
            p.vx *= -0.6;
          }
          if (p.y > 10) {
            p.y = 10;
            p.vy = 0;
            p.vx *= 0.72;
            p.vrot *= 0.6;
          }

          ctx.save();
          ctx.translate(wx + p.x, wy + p.y);
          ctx.rotate(p.rot);
          switch (p.kind) {
            case 'tomato_slice':
              drawTomato(ctx, 0, 0, p.size * 0.85, true);
              break;
            case 'scrambled_egg':
              drawScrambledEgg(ctx, 0, 0, p.size * 0.92);
              break;
            case 'scallion':
              drawScallionRing(ctx, 0, 0, p.size * 0.46);
              break;
            case 'chicken':
              drawChickenCube(ctx, 0, 0, p.size * 1.15);
              break;
            case 'dried_chili':
              drawDriedChili(ctx, 0, 0, p.size * 1.5);
              break;
            case 'peanut':
              drawPeanut(ctx, 0, 0, p.size * 0.56);
              break;
            case 'pork_belly':
              drawPorkBellySlice(ctx, 0, 0, p.size * 1.65, p.size * 0.95, true);
              break;
            case 'screw_chili':
              drawScrewChili(ctx, 0, 0, p.size * 1.8, isBlistered);
              break;
            case 'black_bean':
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size * 0.4, p.size * 0.28, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#231D1B';
              ctx.fill();
              ctx.strokeStyle = '#23201E';
              ctx.lineWidth = 1.5;
              ctx.stroke();
              break;
            case 'tangyou_baba':
              drawTangyouBaba(ctx, 0, 0, p.size, cookProgress);
              break;
            case 'tofu':
            default:
              drawTofuCube(ctx, 0, 0, p.size * 1.15, true);
              break;
          }
          ctx.restore();
        }

        // Front lip highlight of wok
        ctx.beginPath();
        ctx.ellipse(wx, wy + 8, wokRx, wokRy * 0.45, 0, 0.08 * Math.PI, 0.92 * Math.PI);
        ctx.strokeStyle = '#23201E';
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isWokToss, recipeId, size, step.targetProgress]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
      if (warningTimerRef.current !== null) {
        window.clearTimeout(warningTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic capture failures
    }
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY, ts: performance.now() };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || completedRef.current) return;
    const now = performance.now();
    const prev = lastPointerRef.current;
    if (!prev) {
      lastPointerRef.current = { x: e.clientX, y: e.clientY, ts: now };
      return;
    }

    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    const dist = Math.hypot(dx, dy);
    const dtSec = Math.max(0.016, (now - prev.ts) / 1000);
    const speed = dist / dtSec;

    if (dist < 10) return;
    lastPointerRef.current = { x: e.clientX, y: e.clientY, ts: now };

    if (isWokToss) {
      const power = Math.min(1.4, Math.max(0.55, dist / 34));
      applyTossImpulse(power);
    } else {
      // Gentle push mode: check speed
      wokOffsetRef.current = {
        x: Math.max(-14, Math.min(14, dx * 0.35)),
        y: Math.max(-6, Math.min(6, dy * 0.25)),
      };

      if (speed > 780) {
        if (now - lastRoughPenaltyTsRef.current > 360) {
          lastRoughPenaltyTsRef.current = now;
          neatnessRef.current = Math.max(55, neatnessRef.current - 3);
          setNeatness(neatnessRef.current);
          setGentleWarning(true);
          if (warningTimerRef.current !== null) {
            window.clearTimeout(warningTimerRef.current);
          }
          warningTimerRef.current = window.setTimeout(() => {
            warningTimerRef.current = null;
            setGentleWarning(false);
          }, 650);
          for (const p of piecesRef.current) {
            p.vy = -(2.4 + Math.random() * 2);
            p.vx = (Math.random() - 0.5) * 4;
          }
        }
      } else {
        if (now - lastSoundTsRef.current > 240) {
          soundEngine.playSizzle(0.12);
          lastSoundTsRef.current = now;
        }
        progressRef.current = Math.min(step.targetProgress, progressRef.current + dist * 0.14);
        setProgressPct(Math.round((progressRef.current / step.targetProgress) * 100));
        for (const p of piecesRef.current) {
          p.vx += dx * 0.025;
        }
        if (progressRef.current >= step.targetProgress) {
          finishStep();
        }
      }
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    lastPointerRef.current = null;
  };

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      {/* Header instruction & meter */}
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        {modifier === 'high_wok_hei' && (
          <span className="shrink-0 rounded-full border-2 border-[#23201E] bg-[#E8A838] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
            {t(MODIFIER_META.high_wok_hei.label, lang)}
          </span>
        )}
      </div>

      {/* Meters bar */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] px-2 py-1">
          <div className="flex justify-between text-[10px] font-black text-[#23201E]">
            <span>{lang === 'zh' ? '火候进度' : 'Progress'}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full border border-[#23201E] bg-[#EDE0C8]">
            <div
              className="h-full bg-[#2E7D73] transition-all duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {isWokToss ? (
          <div className="rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] px-2 py-1">
            <div className="flex justify-between text-[10px] font-black text-[#23201E]">
              <span>{lang === 'zh' ? '锅气槽' : 'Wok Hei'}</span>
              <span className={wokHei >= 90 ? 'text-[#D94E3B]' : ''}>{wokHei}/100</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full border border-[#23201E] bg-[#EDE0C8]">
              <div
                className="h-full bg-gradient-to-r from-[#E8A838] to-[#D94E3B] transition-all duration-75"
                style={{ width: `${wokHei}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="rounded-lg border-2 border-[#23201E] bg-[#FBF5E9] px-2 py-1">
            <div className="flex justify-between text-[10px] font-black text-[#23201E]">
              <span>{lang === 'zh' ? '完整度' : 'Intactness'}</span>
              <span className={neatness < 80 ? 'text-[#D94E3B]' : 'text-[#2E7D73]'}>
                {neatness}%
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full border border-[#23201E] bg-[#EDE0C8]">
              <div
                className="h-full bg-[#2E7D73] transition-all duration-75"
                style={{ width: `${neatness}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Canvas stage */}
      <div className="relative flex-1 min-h-[180px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />

        {wokHeiStamp && isWokToss && (
          <div className="pointer-events-none absolute top-2 right-2 rotate-[-8deg] rounded-xl border-2 border-[#23201E] bg-[#E8A838] px-3 py-1 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E]">
            锅气 WOK HEI!
          </div>
        )}

        {gentleWarning && !isWokToss && (
          <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-3 py-1 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E]">
            {lang === 'zh' ? '轻推防碎！' : 'Push gently!'}
          </div>
        )}
      </div>

      {/* Bottom tactile fallback button */}
      <button
        type="button"
        onClick={() => {
          soundEngine.unlock();
          applyTossImpulse(1);
        }}
        className="w-full rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
      >
        {isWokToss
          ? lang === 'zh'
            ? '猛火颠勺（拖动锅身 / 空格键）'
            : 'Toss Wok (Drag / Space)'
          : lang === 'zh'
            ? '匀速轻推（慢滑锅身 / 空格键）'
            : 'Gentle Push (Slide Slowly / Space)'}
      </button>
    </div>
  );
}

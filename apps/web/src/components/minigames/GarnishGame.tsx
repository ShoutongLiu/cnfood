// apps/web/src/components/minigames/GarnishGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MODIFIER_META, UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

interface GarnishParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function GarnishGame({ step, lang, modifier, onComplete }: MinigameProps<'garnish'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const draggingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const progressRef = useRef(0);
  const bonusTapsRef = useRef(0);
  const lastSoundTsRef = useRef(0);
  const particlesRef = useRef<GarnishParticle[]>([]);
  const completeTimerRef = useRef<number | null>(null);

  const [progressPct, setProgressPct] = useState(0);
  const [bonusTaps, setBonusTaps] = useState(0);
  const [doneBanner, setDoneBanner] = useState(false);

  const hasBonusButton = Boolean(step.bonusTapLabel) || modifier === 'extra_rich_topping';

  const getParticleColors = useCallback(() => {
    if (step.mode === 'pour_hot') {
      if (step.ingredient.includes('brown_sugar')) return ['#6E2C12', '#9C421C', '#E8A838'];
      if (step.ingredient.includes('broth')) return ['#C62828', '#E8A838', '#FFF3D6'];
      return ['#E8A838', '#FFD54F', '#FFF8E1'];
    }
    if (step.mode === 'coat_glaze') return ['#F5B041', '#FFE082', '#FFFFFF'];
    if (step.ingredient.includes('osmanthus')) return ['#E8A838', '#F7C948', '#D9822B'];
    if (step.ingredient.includes('peanut')) return ['#D4A059', '#B67B34', '#F3D49A'];
    if (step.mode === 'scoop_topping') return ['#8B3A26', '#C25B3A', '#4CAF50'];
    return ['#2E7D73', '#4CAF50', '#E8A838'];
  }, [step.ingredient, step.mode]);

  const spawnBurst = useCallback(
    (x: number, y: number, count = 10) => {
      const colors = getParticleColors();
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.8 + Math.random() * 2.4;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y + (Math.random() - 0.5) * 16,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.2,
          life: 0,
          maxLife: 28 + Math.random() * 18,
          size: 3 + Math.random() * 3.5,
          color: colors[i % colors.length] ?? '#E8A838',
        });
      }
    },
    [getParticleColors],
  );

  const playModeSound = useCallback(() => {
    const now = performance.now();
    if (now - lastSoundTsRef.current < 160) return;
    lastSoundTsRef.current = now;

    if (step.mode === 'pour_hot') {
      soundEngine.playSizzle(0.35);
    } else if (step.mode === 'coat_glaze') {
      soundEngine.playSugarCrack();
    } else if (step.mode === 'fold_cracker') {
      soundEngine.playPokeCrisp();
    } else {
      soundEngine.playCondimentPop(Math.floor(progressRef.current / 20));
    }
  }, [step.mode]);

  const finishStep = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setDoneBanner(true);

    const matchedExtra = bonusTapsRef.current >= 2;
    const stepScore = matchedExtra ? 100 : Math.min(98, Math.max(88, Math.round(92 + bonusTapsRef.current * 4)));
    const modifierMatched =
      modifier === 'extra_rich_topping' || Boolean(step.bonusTapLabel)
        ? matchedExtra
        : undefined;

    completeTimerRef.current = window.setTimeout(() => {
      onComplete({ stepScore, modifierMatched });
    }, 300);
  }, [modifier, onComplete, step.bonusTapLabel]);

  const advanceProgress = useCallback(
    (deltaPct: number, fxX?: number, fxY?: number) => {
      if (completedRef.current) return;
      progressRef.current = Math.min(100, progressRef.current + deltaPct);
      const rounded = Math.round(progressRef.current);
      setProgressPct(rounded);
      playModeSound();
      spawnBurst(fxX ?? size.width / 2, fxY ?? size.height / 2, 8);

      if (progressRef.current >= 100) {
        if (!hasBonusButton || bonusTapsRef.current >= 2) {
          finishStep();
        }
      }
    },
    [finishStep, hasBonusButton, playModeSound, size.height, size.width, spawnBurst],
  );

  const handleBonusTap = () => {
    if (completedRef.current) return;
    soundEngine.unlock();
    bonusTapsRef.current += 1;
    setBonusTaps(bonusTapsRef.current);
    soundEngine.playCondimentPop(bonusTapsRef.current + 2);
    spawnBurst(size.width / 2, size.height * 0.48, 14);

    if (progressRef.current < 100) {
      progressRef.current = Math.min(100, progressRef.current + 25);
      setProgressPct(Math.round(progressRef.current));
    }

    if (progressRef.current >= 100 && bonusTapsRef.current >= 2) {
      finishStep();
    }
  };

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const { width, height } = size;
        const cx = width / 2;
        const cy = height / 2;
        const p = progressRef.current / 100;

        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#FBF5E9';
        ctx.fillRect(0, 0, width, height);

        // Decorative Guochao serving plate
        const plateR = Math.min(width, height) * 0.39;
        ctx.beginPath();
        ctx.arc(cx, cy, plateR + 8, 0, Math.PI * 2);
        ctx.fillStyle = '#2E7D73';
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, plateR - 2, 0, Math.PI * 2);
        ctx.fillStyle = '#FBF5E9';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#23201E';
        ctx.stroke();

        if (step.mode === 'fold_cracker') {
          // Jianbing crepe + crispy golden cracker folding inward
          ctx.beginPath();
          ctx.arc(cx, cy, plateR * 0.82, 0, Math.PI * 2);
          ctx.fillStyle = '#E8B75D';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Crispy cracker in center
          ctx.beginPath();
          ctx.roundRect(cx - 28, cy - 34, 56, 68, 6);
          ctx.fillStyle = '#D9822B';
          ctx.fill();
          ctx.stroke();

          // Left & right folded flaps closing with p
          const flapW = plateR * 0.65 * p;
          if (flapW > 2) {
            ctx.fillStyle = '#F0C770';
            ctx.beginPath();
            ctx.roundRect(cx - plateR * 0.72, cy - 42, flapW, 84, 10);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.roundRect(cx + plateR * 0.72 - flapW, cy - 42, flapW, 84, 10);
            ctx.fill();
            ctx.stroke();
          }
        } else if (step.mode === 'roll_wrap') {
          // Lotus pancake rolling around Peking duck slices
          const wrapW = plateR * (1.3 - 0.55 * p);
          ctx.beginPath();
          ctx.roundRect(cx - wrapW / 2, cy - 36, wrapW, 72, 24);
          ctx.fillStyle = '#FFF7E6';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Duck + cucumber + scallion peeking out
          ctx.fillStyle = '#9E391E';
          ctx.fillRect(cx - 18, cy - 22, 36, 18);
          ctx.fillStyle = '#4CAF50';
          ctx.fillRect(cx - 14, cy + 2, 28, 8);
        } else if (step.mode === 'coat_glaze') {
          // Hawthorn skewer getting glassy amber coat
          ctx.beginPath();
          ctx.roundRect(cx - plateR * 0.7, cy - 4, plateR * 1.4, 8, 4);
          ctx.fillStyle = '#D6A45A';
          ctx.fill();
          ctx.strokeStyle = '#23201E';
          ctx.lineWidth = 2;
          ctx.stroke();

          for (let i = -2; i <= 2; i++) {
            const bx = cx + i * 26;
            ctx.beginPath();
            ctx.arc(bx, cy, 14, 0, Math.PI * 2);
            ctx.fillStyle = '#D94E3B';
            ctx.fill();
            ctx.stroke();

            if (p > 0.1) {
              ctx.beginPath();
              ctx.arc(bx, cy, 15.5, 0, Math.PI * 2 * p);
              ctx.strokeStyle = 'rgba(255, 224, 130, 0.9)';
              ctx.lineWidth = 4;
              ctx.stroke();
            }
          }
        } else {
          // Dish base for sprinkle / scoop_topping / pour_hot
          const dishColor =
            step.mode === 'scoop_topping'
              ? '#F4D89A'
              : step.ingredient.includes('osmanthus')
                ? '#C86D3B'
                : step.ingredient.includes('broth')
                  ? '#2B2726'
                  : '#D94E3B';
          ctx.beginPath();
          ctx.arc(cx, cy, plateR * 0.72, 0, Math.PI * 2);
          ctx.fillStyle = dishColor;
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Glossy oil / syrup / topping sheen growing with p
          if (p > 0.05) {
            ctx.save();
            ctx.globalAlpha = 0.25 + p * 0.55;
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.62 * p, 0, Math.PI * 2);
            ctx.fillStyle =
              step.mode === 'pour_hot'
                ? step.ingredient.includes('brown_sugar')
                  ? '#6E2C12'
                  : '#E8A838'
                : '#7A3122';
            ctx.fill();
            ctx.restore();
          }

          // Garnish dots settled on dish
          const settledCount = Math.floor(p * 26) + bonusTapsRef.current * 10;
          const colors = getParticleColors();
          for (let i = 0; i < settledCount; i++) {
            const a = i * 2.39996;
            const r = plateR * 0.58 * Math.sqrt((i + 1) / (settledCount + 2));
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = colors[i % colors.length] ?? '#E8A838';
            ctx.fill();
          }
        }

        // Animated particles
        const nextParticles: GarnishParticle[] = [];
        for (const pt of particlesRef.current) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.14;
          pt.life += 1;
          if (pt.life < pt.maxLife) {
            ctx.save();
            ctx.globalAlpha = 1 - pt.life / pt.maxLife;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fillStyle = pt.color;
            ctx.fill();
            ctx.restore();
            nextParticles.push(pt);
          }
        }
        particlesRef.current = nextParticles;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [getParticleColors, size, step.ingredient, step.mode]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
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
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lastPosRef.current = { x, y };
    advanceProgress(16, x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || completedRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (lastPosRef.current) {
      const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
      if (dist >= 12) {
        lastPosRef.current = { x, y };
        advanceProgress(dist * 0.28, x, y);
      }
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    lastPosRef.current = null;
  };

  const bonusLabel = step.bonusTapLabel
    ? t(step.bonusTapLabel, lang)
    : t(UI_TEXT.buttons.addTopping, lang);

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        <div className="flex shrink-0 items-center gap-1.5">
          {modifier === 'extra_rich_topping' && (
            <span className="rounded-full border-2 border-[#23201E] bg-[#E8A838] px-2 py-0.5 text-[10px] font-black text-[#23201E]">
              {t(MODIFIER_META.extra_rich_topping.label, lang)}
            </span>
          )}
          <span className="rounded-full border-2 border-[#23201E] bg-[#2E7D73] px-2 py-0.5 text-xs font-black text-[#FBF5E9]">
            {progressPct}%
          </span>
        </div>
      </div>

      {/* Canvas stage */}
      <div className="relative flex-1 min-h-[200px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-pointer"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
        {doneBanner && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#23201E]/15">
            <div className="rounded-xl border-2 border-[#23201E] bg-[#E8A838] px-4 py-1.5 text-sm font-black text-[#23201E] shadow-[3px_3px_0_#23201E]">
              {lang === 'zh' ? '香气扑鼻，准备出锅！' : 'Aromatic & Plated!'}
            </div>
          </div>
        )}
      </div>

      {/* Bottom action buttons */}
      <div className="flex items-center gap-2">
        {progressPct < 100 ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              advanceProgress(28);
            }}
            className="flex-1 rounded-xl border-2 border-[#23201E] bg-[#2E7D73] px-3 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
          >
            {lang === 'zh' ? '滑动 / 点击完成收尾' : 'Swipe / Tap to Finish'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              finishStep();
            }}
            className="flex-1 rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-3 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
          >
            {lang === 'zh' ? '完成装盘' : 'Plate & Serve'}
          </button>
        )}

        {hasBonusButton && (
          <button
            type="button"
            onClick={handleBonusTap}
            className="rounded-xl border-2 border-[#23201E] bg-[#E8A838] px-3 py-2 text-xs font-black text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
          >
            {bonusLabel} ({bonusTaps}/2)
          </button>
        )}
      </div>
    </div>
  );
}

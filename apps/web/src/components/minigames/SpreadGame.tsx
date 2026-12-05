// apps/web/src/components/minigames/SpreadGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
}

export function SpreadGame({ step, lang, onComplete }: MinigameProps<'spread'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const draggingRef = useRef(false);
  const holdingAutoRef = useRef(false);
  const lastAngleRef = useRef<number | null>(null);
  const currentAngleRef = useRef(0);
  const totalRadiansRef = useRef(0);
  const lastSizzleStepRef = useRef(0);
  const lastDirectionRef = useRef(0);
  const reversalsRef = useRef(0);
  const particlesRef = useRef<SparkParticle[]>([]);
  const completeTimerRef = useRef<number | null>(null);

  const [progressPct, setProgressPct] = useState(0);
  const [doneBanner, setDoneBanner] = useState(false);

  const targetRadians = step.targetLoops * Math.PI * 2;
  const isCrepe = step.mode === 'crepe_circle';

  const triggerComplete = useCallback(
    (early = false) => {
      if (completedRef.current) return;
      completedRef.current = true;
      const ratio = Math.min(1, totalRadiansRef.current / targetRadians);
      let score: number;
      if (early && ratio < 1) {
        score = Math.round(55 + ratio * 37);
      } else {
        const penalty = Math.min(8, reversalsRef.current * 2);
        score = Math.max(92, Math.min(100, 100 - penalty));
      }
      setDoneBanner(true);
      soundEngine.playSizzle(0.26);
      completeTimerRef.current = window.setTimeout(() => {
        onComplete({ stepScore: score });
      }, 280);
    },
    [onComplete, targetRadians],
  );

  const spawnParticles = useCallback(
    (cx: number, cy: number, radius: number, angle: number) => {
      const px = cx + Math.cos(angle) * radius;
      const py = cy + Math.sin(angle) * radius;
      const colors = isCrepe
        ? ['#FFF8E1', '#F7C948', '#52A868']
        : ['#FFFDF7', '#F2E5CE', '#E8A838'];
      for (let i = 0; i < 4; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.6 + Math.random() * 1.4;
        particlesRef.current.push({
          x: px + (Math.random() - 0.5) * 10,
          y: py + (Math.random() - 0.5) * 10,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.7,
          life: 1,
          maxLife: 24 + Math.random() * 14,
          radius: 2.5 + Math.random() * 2.5,
          color: colors[i % colors.length] ?? '#FFF8E1',
        });
      }
    },
    [isCrepe],
  );

  const advanceRadians = useCallback(
    (deltaAbs: number, dir: number, cx: number, cy: number, trackR: number) => {
      if (completedRef.current || deltaAbs <= 0) return;
      if (dir !== 0 && lastDirectionRef.current !== 0 && dir !== lastDirectionRef.current) {
        reversalsRef.current += 1;
      }
      if (dir !== 0) {
        lastDirectionRef.current = dir;
      }

      totalRadiansRef.current = Math.min(targetRadians, totalRadiansRef.current + deltaAbs);
      const sizzleStep = Math.floor(totalRadiansRef.current / (Math.PI / 2));
      if (sizzleStep > lastSizzleStepRef.current) {
        lastSizzleStepRef.current = sizzleStep;
        soundEngine.playSizzle(0.14);
        spawnParticles(cx, cy, trackR * 0.72, currentAngleRef.current);
      }

      const pct = Math.min(100, Math.round((totalRadiansRef.current / targetRadians) * 100));
      setProgressPct(pct);

      if (totalRadiansRef.current >= targetRadians) {
        triggerComplete(false);
      }
    },
    [spawnParticles, targetRadians, triggerComplete],
  );

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const render = (ts: number) => {
      const dt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
      lastTs = ts;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const { width, height } = size;
        const cx = width / 2;
        const cy = height / 2;
        const maxR = Math.min(width, height) * 0.41;

        if (holdingAutoRef.current && !completedRef.current) {
          const stepRad = dt * 5.8;
          currentAngleRef.current += stepRad;
          advanceRadians(stepRad, 1, cx, cy, maxR);
        }

        // Background xuan paper
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#FBF5E9';
        ctx.fillRect(0, 0, width, height);

        const progress = Math.min(1, totalRadiansRef.current / targetRadians);

        if (isCrepe) {
          // Cast-iron griddle base
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, maxR + 12, 0, Math.PI * 2);
          ctx.fillStyle = '#3C3633';
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, maxR + 3, 0, Math.PI * 2);
          ctx.fillStyle = '#4B4440';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#6A615B';
          ctx.stroke();

          // Crepe batter expanding smoothly
          const batterR = maxR * (0.24 + 0.72 * progress);
          ctx.beginPath();
          ctx.arc(cx, cy, batterR, 0, Math.PI * 2);
          ctx.fillStyle = progress > 0.72 ? '#E8B75D' : '#F3D68F';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#B87D32';
          ctx.stroke();

          // Golden egg swirl after 35%
          if (progress > 0.35) {
            const eggAlpha = Math.min(1, (progress - 0.35) / 0.35);
            ctx.save();
            ctx.globalAlpha = eggAlpha * 0.85;
            ctx.beginPath();
            ctx.arc(cx, cy, batterR * 0.74, 0, Math.PI * 2);
            ctx.fillStyle = '#F5B935';
            ctx.fill();
            ctx.restore();
          }

          // Scallion specks after 60%
          if (progress > 0.6) {
            const count = Math.floor((progress - 0.6) * 45);
            for (let i = 0; i < count; i++) {
              const a = i * 2.39996;
              const r = batterR * 0.68 * Math.sqrt((i + 1) / (count + 2));
              ctx.save();
              ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
              ctx.rotate(a);
              ctx.fillStyle = '#2E7D73';
              ctx.fillRect(-4, -1.8, 8, 3.6);
              ctx.restore();
            }
          }

          // Dashed circular guide track
          ctx.save();
          ctx.setLineDash([7, 6]);
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * 0.74, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(251, 245, 233, 0.72)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();

          // Progress arc
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * 0.74, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
          ctx.strokeStyle = '#E8A838';
          ctx.lineWidth = 4;
          ctx.stroke();

          // Bamboo T-spreader (竹蜻蜓)
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(currentAngleRef.current);
          ctx.fillStyle = '#D9A660';
          ctx.strokeStyle = '#23201E';
          ctx.lineWidth = 2.5;
          // Spreader bar
          ctx.beginPath();
          ctx.roundRect(4, -5, maxR * 0.84, 10, 4);
          ctx.fill();
          ctx.stroke();
          // Handle stem
          ctx.beginPath();
          ctx.roundRect(maxR * 0.42, -26, 9, 26, 4);
          ctx.fill();
          ctx.stroke();
          // Handle knob
          ctx.beginPath();
          ctx.arc(maxR * 0.465, -26, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#D94E3B';
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          ctx.restore();
        } else {
          // Wooden board for glutinous rice dough (糖油粑粑)
          const bw = width * 0.88;
          const bh = height * 0.86;
          const bx = (width - bw) / 2;
          const by = (height - bh) / 2;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, 18);
          ctx.fillStyle = '#DFBA87';
          ctx.fill();
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Subtle wood grain
          ctx.strokeStyle = 'rgba(139, 94, 52, 0.2)';
          ctx.lineWidth = 2;
          for (let i = 1; i <= 4; i++) {
            const gy = by + (bh * i) / 5;
            ctx.beginPath();
            ctx.moveTo(bx + 12, gy);
            ctx.lineTo(bx + bw - 12, gy);
            ctx.stroke();
          }

          // Flour dusting circle
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * 0.92, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 252, 245, 0.55)';
          ctx.fill();

          // Guide track
          ctx.save();
          ctx.setLineDash([7, 6]);
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = '#8B5E34';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();

          // Progress arc
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * 0.68, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
          ctx.strokeStyle = '#D94E3B';
          ctx.lineWidth = 4;
          ctx.stroke();

          // Glutinous dough balls forming smoothly
          const ballCount = 5;
          for (let i = 0; i < ballCount; i++) {
            const angle = currentAngleRef.current * 0.6 + (i * Math.PI * 2) / ballCount;
            const orbit = maxR * (0.18 + 0.34 * progress);
            const dx = cx + Math.cos(angle) * orbit;
            const dy = cy + Math.sin(angle) * orbit;
            const roundness = 0.72 + 0.28 * progress;
            const rx = 20;
            const ry = 20 * roundness;

            ctx.save();
            ctx.translate(dx, dy);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
            ctx.fillStyle = '#FFF9EE';
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();
            // Highlight
            ctx.beginPath();
            ctx.arc(-5, -5, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fill();
            ctx.restore();
          }

          // Rolling hand indicator on track
          const hx = cx + Math.cos(currentAngleRef.current) * maxR * 0.68;
          const hy = cy + Math.sin(currentAngleRef.current) * maxR * 0.68;
          ctx.beginPath();
          ctx.arc(hx, hy, 11, 0, Math.PI * 2);
          ctx.fillStyle = '#E8A838';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();
          ctx.restore();
        }

        // Particles
        const nextParticles: SparkParticle[] = [];
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;
          if (p.life < p.maxLife) {
            const alpha = 1 - p.life / p.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            ctx.restore();
            nextParticles.push(p);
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
  }, [advanceRadians, isCrepe, size, targetRadians]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const getPointerAngle = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    return Math.atan2(y, x);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture failures
    }
    draggingRef.current = true;
    const angle = getPointerAngle(e);
    lastAngleRef.current = angle;
    currentAngleRef.current = angle;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || completedRef.current) return;
    const angle = getPointerAngle(e);
    if (lastAngleRef.current !== null) {
      let delta = angle - lastAngleRef.current;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      currentAngleRef.current = angle;
      const cx = size.width / 2;
      const cy = size.height / 2;
      const maxR = Math.min(size.width, size.height) * 0.41;
      if (Math.abs(delta) > 0.02) {
        advanceRadians(Math.abs(delta), delta > 0 ? 1 : -1, cx, cy, maxR);
      }
    }
    lastAngleRef.current = angle;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    lastAngleRef.current = null;
  };

  const handleTapSpin = () => {
    soundEngine.unlock();
    if (completedRef.current) return;
    const stepRad = Math.PI * 1.1;
    currentAngleRef.current += stepRad;
    const cx = size.width / 2;
    const cy = size.height / 2;
    const maxR = Math.min(size.width, size.height) * 0.41;
    advanceRadians(stepRad, 1, cx, cy, maxR);
  };

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      {/* Header instruction & progress */}
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        <span className="shrink-0 rounded-full border-2 border-[#23201E] bg-[#E8A838] px-2.5 py-0.5 text-xs font-black text-[#23201E]">
          {progressPct}%
        </span>
      </div>

      {/* Canvas stage */}
      <div className="relative flex-1 min-h-[210px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
        {doneBanner && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#23201E]/15">
            <div className="rounded-xl border-2 border-[#23201E] bg-[#E8A838] px-4 py-1.5 text-sm font-black text-[#23201E] shadow-[3px_3px_0_#23201E]">
              {lang === 'zh' ? '摊匀定型！' : 'Perfectly Spread!'}
            </div>
          </div>
        )}
      </div>

      {/* Bottom controls: accessible hold/tap spin + early finish */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onPointerDown={() => {
            soundEngine.unlock();
            holdingAutoRef.current = true;
          }}
          onPointerUp={() => {
            holdingAutoRef.current = false;
          }}
          onPointerCancel={() => {
            holdingAutoRef.current = false;
          }}
          onPointerLeave={() => {
            holdingAutoRef.current = false;
          }}
          onClick={handleTapSpin}
          className="flex-1 rounded-xl border-2 border-[#23201E] bg-[#2E7D73] px-3 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
        >
          {isCrepe
            ? lang === 'zh'
              ? '按住 / 点按画圈摊平'
              : 'Hold / Tap to Swirl'
            : lang === 'zh'
              ? '按住 / 点按揉圆面团'
              : 'Hold / Tap to Roll'}
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            triggerComplete(true);
          }}
          className="rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-2 text-xs font-bold text-[#23201E] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
        >
          {lang === 'zh' ? '提前定型' : 'Finish Early'}
        </button>
      </div>
    </div>
  );
}

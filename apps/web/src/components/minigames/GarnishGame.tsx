// apps/web/src/components/minigames/GarnishGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MODIFIER_META, UI_TEXT, t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import {
  drawBaocuiCracker,
  drawBaijiBun,
  drawCharSiuSlice,
  drawChickenCube,
  drawCrepeBatter,
  drawDongpoPork,
  drawDriedChili,
  drawFishHead,
  drawHawthorn,
  drawHazelMushroom,
  drawLotusRootSlice,
  drawMandarinFish,
  drawNoodleBundle,
  drawOsmanthusPetal,
  drawPeanut,
  drawPorkBellySlice,
  drawRiceCakeBar,
  drawRoastDuck,
  drawRosePastry,
  drawScallionRing,
  drawScrambledEgg,
  drawScrewChili,
  drawStinkyTofu,
  drawSweetPotatoChunk,
  drawTangyouBaba,
  drawTofuCube,
  drawTomato,
  drawWideNoodles,
} from './ingredientArt';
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

export function GarnishGame({ step, lang, recipeId, modifier, onComplete }: MinigameProps<'garnish'>) {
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
      modifier === 'extra_rich_topping' ? matchedExtra : undefined;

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
          if (recipeId === 'grilled_cold_noodles') {
            // Northeast Grilled Cold Noodles folding around sausage strip
            drawWideNoodles(ctx, cx, cy, plateR * 1.35, plateR * 0.92, 'cold_noodle');
            const flapW = plateR * 0.58 * p;
            if (flapW > 2) {
              ctx.fillStyle = '#EAB24A';
              ctx.strokeStyle = '#23201E';
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.roundRect(cx - plateR * 0.68, cy - 38, flapW, 76, 8);
              ctx.fill();
              ctx.stroke();
              ctx.beginPath();
              ctx.roundRect(cx + plateR * 0.68 - flapW, cy - 38, flapW, 76, 8);
              ctx.fill();
              ctx.stroke();
            }
          } else {
            // Realistic mung-bean jianbing crepe + wavy golden fried 薄脆 cracker folding inward
            drawCrepeBatter(ctx, cx, cy, plateR * 0.82, 1);
            drawBaocuiCracker(ctx, cx, cy, 58, 70);

            // Left & right folded crepe flaps closing with p
            const flapW = plateR * 0.65 * p;
            if (flapW > 2) {
              ctx.fillStyle = '#EBC16B';
              ctx.strokeStyle = '#23201E';
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.roundRect(cx - plateR * 0.72, cy - 42, flapW, 84, 10);
              ctx.fill();
              ctx.stroke();

              ctx.beginPath();
              ctx.roundRect(cx + plateR * 0.72 - flapW, cy - 42, flapW, 84, 10);
              ctx.fill();
              ctx.stroke();
            }
          }
        } else if (step.mode === 'roll_wrap') {
          if (recipeId === 'rice_noodle_roll') {
            // Cantonese Cheung Fun translucent rice roll tubes + glossy soy drizzle
            drawWideNoodles(ctx, cx, cy, plateR * (1.36 - 0.16 * p), plateR * 0.84, 'rice_roll');
            if (p > 0.1) {
              ctx.save();
              ctx.strokeStyle = 'rgba(92, 42, 18, 0.78)';
              ctx.lineWidth = 4 + p * 2.5;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(cx - plateR * 0.48, cy - 18);
              ctx.bezierCurveTo(cx - 10, cy + 8, cx + 14, cy - 22, cx + plateR * 0.48, cy + 16);
              ctx.stroke();
              ctx.restore();
            }
          } else {
            // Lotus pancake rolling around layered Peking duck slices, cucumber & scallion
            const wrapW = plateR * (1.35 - 0.55 * p);
            ctx.beginPath();
            ctx.roundRect(cx - wrapW / 2, cy - 38, wrapW, 76, 26);
            ctx.fillStyle = '#FFF9EC';
            ctx.fill();
            ctx.lineWidth = 2.8;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();

            // Glossy sweet bean sauce smear
            ctx.beginPath();
            ctx.ellipse(cx, cy, wrapW * 0.24, 18, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(93, 38, 20, 0.75)';
            ctx.fill();

            // Layered willow-leaf roast duck slices
            drawRoastDuck(ctx, cx - 10, cy - 10, 30, 18, true);
            drawRoastDuck(ctx, cx + 10, cy + 4, 30, 18, true);

            // Crisp julienned cucumber & scallion strips peeking out
            ctx.fillStyle = '#4CAF50';
            ctx.strokeStyle = '#23201E';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(cx - 18, cy + 12, 34, 6, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#EBF7D8';
            ctx.beginPath();
            ctx.roundRect(cx - 12, cy + 18, 28, 5, 2.5);
            ctx.fill();
            ctx.stroke();
          }
        } else if (step.mode === 'coat_glaze') {
          if (recipeId === 'dongpo_pork') {
            // Hangzhou Dongpo Pork square getting mahogany braising lacquer glaze
            drawDongpoPork(ctx, cx, cy, plateR * 0.92, true);
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.25 + p * 0.4;
              ctx.beginPath();
              ctx.arc(cx, cy, plateR * 0.52 * p, 0, Math.PI * 2);
              ctx.fillStyle = '#C86D1F';
              ctx.fill();
              ctx.restore();
            }
          } else if (recipeId === 'candied_sweet_potato') {
            // Candied Sweet Potato chunks with golden spun-sugar threads
            const chunks = [
              [-24, -14],
              [22, -16],
              [-16, 18],
              [22, 16],
              [0, 0],
            ] as const;
            for (const [ox, oy] of chunks) {
              drawSweetPotatoChunk(ctx, cx + ox, cy + oy, 24, p > 0.2);
            }
            if (p > 0.15) {
              ctx.save();
              ctx.strokeStyle = 'rgba(248, 198, 92, 0.85)';
              ctx.lineWidth = 1.6;
              for (let i = 0; i < Math.floor(p * 10); i++) {
                ctx.beginPath();
                ctx.moveTo(cx - 36 + i * 7, cy - 28);
                ctx.quadraticCurveTo(cx, cy + (i % 2 === 0 ? -10 : 12), cx + 36 - i * 5, cy + 28);
                ctx.stroke();
              }
              ctx.restore();
            }
          } else {
            // Bamboo hawthorn skewer getting glassy amber sugar coat
            ctx.beginPath();
            ctx.roundRect(cx - plateR * 0.76, cy - 3.5, plateR * 1.52, 7, 3.5);
            ctx.fillStyle = '#D6A45A';
            ctx.fill();
            ctx.strokeStyle = '#23201E';
            ctx.lineWidth = 2;
            ctx.stroke();

            for (let i = -2; i <= 2; i++) {
              const bx = cx + i * 26;
              const berryGlazed = p > 0.2 + (i + 2) * 0.14;
              drawHawthorn(ctx, bx, cy, 13.5, berryGlazed);
            }
          }
        } else {
          // Authentic dish base for sprinkle / scoop_topping / pour_hot
          const settledCount = Math.floor(p * 18) + bonusTapsRef.current * 6;

          if (recipeId === 'beef_ho_fun') {
            drawWideNoodles(ctx, cx, cy, plateR * 1.25, plateR * 0.82, 'ho_fun');
            drawPorkBellySlice(ctx, cx - 22, cy - 12, 26, 14, true);
            drawPorkBellySlice(ctx, cx + 20, cy + 12, 26, 14, true);
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.52 * Math.sqrt((i + 1) / (settledCount + 2));
              ctx.beginPath();
              ctx.ellipse(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 2.8, 1.5, a, 0, Math.PI * 2);
              ctx.fillStyle = '#FFF3D1';
              ctx.fill();
            }
          } else if (recipeId === 'char_siu_claypot') {
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.74, 0, Math.PI * 2);
            ctx.fillStyle = '#FFF9EC';
            ctx.fill();
            drawCharSiuSlice(ctx, cx - 20, cy - 16, 32, 16);
            drawCharSiuSlice(ctx, cx + 18, cy - 12, 32, 16);
            drawCharSiuSlice(ctx, cx - 16, cy + 16, 32, 16);
            drawCharSiuSlice(ctx, cx + 20, cy + 14, 32, 16);
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.24 + p * 0.35;
              ctx.beginPath();
              ctx.arc(cx, cy, plateR * 0.62 * p, 0, Math.PI * 2);
              ctx.fillStyle = '#7A2D10';
              ctx.fill();
              ctx.restore();
            }
          } else if (recipeId === 'osmanthus_lotus_root') {
            const slices = [
              [-24, -18],
              [22, -16],
              [-20, 18],
              [24, 18],
            ] as const;
            for (const [ox, oy] of slices) {
              drawLotusRootSlice(ctx, cx + ox, cy + oy, 20, true, true);
            }
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.56 * Math.sqrt((i + 1) / (settledCount + 2));
              drawOsmanthusPetal(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 5.2);
            }
          } else if (recipeId === 'squirrel_mandarin_fish') {
            drawMandarinFish(ctx, cx, cy, plateR * 1.42, plateR * 0.84, 'squirrel', 4);
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.24 + p * 0.38;
              ctx.beginPath();
              ctx.ellipse(cx, cy, plateR * 0.64 * p, plateR * 0.38 * p, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#D93B2B';
              ctx.fill();
              ctx.restore();
            }
          } else if (recipeId === 'kaili_sour_soup_fish') {
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.76, 0, Math.PI * 2);
            ctx.fillStyle = '#D93B2B';
            ctx.fill();
            drawMandarinFish(ctx, cx, cy, plateR * 1.24, plateR * 0.68, 'sour_soup', 3);
            for (let i = 0; i < Math.floor(settledCount * 0.6); i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.5 * Math.sqrt((i + 1) / (settledCount + 2));
              drawScallionRing(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.4);
            }
          } else if (recipeId === 'rose_flower_cake') {
            drawRosePastry(ctx, cx - 24, cy - 12, 20, true);
            drawRosePastry(ctx, cx + 22, cy - 10, 20, true);
            drawRosePastry(ctx, cx, cy + 20, 20, true);
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.56 * Math.sqrt((i + 1) / (settledCount + 2));
              ctx.beginPath();
              ctx.ellipse(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.5, 2.6, a, 0, Math.PI * 2);
              ctx.fillStyle = '#C9384F';
              ctx.fill();
            }
          } else if (recipeId === 'steam_pot_chicken') {
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.74, 0, Math.PI * 2);
            ctx.fillStyle = '#F2C97D';
            ctx.fill();
            drawChickenCube(ctx, cx - 20, cy - 12, 22);
            drawChickenCube(ctx, cx + 18, cy - 10, 22);
            drawChickenCube(ctx, cx, cy + 16, 22);
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.52 * Math.sqrt((i + 1) / (settledCount + 2));
              const gx = cx + Math.cos(a) * dist;
              const gy = cy + Math.sin(a) * dist;
              if (i % 2 === 0) {
                ctx.beginPath();
                ctx.ellipse(gx, gy, 4.2, 2.4, a, 0, Math.PI * 2);
                ctx.fillStyle = '#D93223';
                ctx.fill();
              } else {
                drawScallionRing(ctx, gx, gy, 4.2);
              }
            }
          } else if (recipeId === 'biangbiang_noodles') {
            drawWideNoodles(ctx, cx, cy, plateR * 1.28, plateR * 0.84, 'belt');
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.28 + p * 0.4;
              ctx.beginPath();
              ctx.arc(cx, cy, plateR * 0.58 * p, 0, Math.PI * 2);
              ctx.fillStyle = '#D93B2B';
              ctx.fill();
              ctx.restore();
            }
            for (let i = 0; i < Math.floor(settledCount * 0.55); i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.48 * Math.sqrt((i + 1) / (settledCount + 2));
              drawScallionRing(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.2);
            }
          } else if (recipeId === 'big_plate_chicken') {
            drawWideNoodles(ctx, cx, cy + 12, plateR * 1.2, plateR * 0.6, 'belt');
            drawChickenCube(ctx, cx - 22, cy - 16, 22);
            drawChickenCube(ctx, cx + 18, cy - 16, 22);
            drawSweetPotatoChunk(ctx, cx, cy - 4, 22, false);
            drawScrewChili(ctx, cx - 18, cy + 14, 28, true);
          } else if (recipeId === 'chicken_mushroom_stew') {
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.74, 0, Math.PI * 2);
            ctx.fillStyle = '#9C5C2E';
            ctx.fill();
            drawChickenCube(ctx, cx - 22, cy - 12, 22);
            drawChickenCube(ctx, cx + 20, cy + 10, 22);
            drawHazelMushroom(ctx, cx + 16, cy - 16, 15);
            drawHazelMushroom(ctx, cx - 16, cy + 16, 15);
            if (p > 0.1) {
              drawWideNoodles(ctx, cx, cy, plateR * 0.95 * p, plateR * 0.48 * p, 'belt');
            }
          } else if (recipeId === 'roujiamo') {
            drawBaijiBun(ctx, cx, cy, plateR * 0.66, true, true);
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.42 * Math.sqrt((i + 1) / (settledCount + 2));
              drawPorkBellySlice(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 16, 9, true);
            }
          } else if (
            recipeId === 'lanzhou_beef_noodles' ||
            recipeId === 'crossing_bridge_noodles' ||
            step.mode === 'scoop_topping' ||
            recipeId === 'dandan_noodles'
          ) {
            // Dandan noodles: crimson sesame-chili broth + wavy golden alkaline noodles
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.76, 0, Math.PI * 2);
            ctx.fillStyle = '#B83222';
            ctx.fill();
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();

            drawNoodleBundle(ctx, cx, cy, plateR * 0.56);

            // Crispy minced pork topping & scallion rings settling on top
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.42 * Math.sqrt((i + 1) / (settledCount + 2));
              const gx = cx + Math.cos(a) * dist;
              const gy = cy + Math.sin(a) * dist;
              if (i % 4 === 0) {
                drawScallionRing(ctx, gx, gy, 4.5);
              } else {
                ctx.beginPath();
                ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
                ctx.fillStyle = i % 2 === 0 ? '#7A3122' : '#A64B2A';
                ctx.fill();
                ctx.strokeStyle = '#23201E';
                ctx.lineWidth = 1.2;
                ctx.stroke();
              }
            }
          } else if (step.ingredient.includes('brown_sugar') || recipeId === 'brown_sugar_ciba') {
            // Brown Sugar Ciba: 4 golden seared rice cake bars + soybean flour + dark brown sugar syrup ribbons
            const bars = [
              [-22, -20, -0.08],
              [22, -16, 0.08],
              [-20, 18, 0.06],
              [22, 20, -0.06],
            ] as const;
            for (const [ox, oy, rot] of bars) {
              ctx.save();
              ctx.translate(cx + ox, cy + oy);
              ctx.rotate(rot);
              drawRiceCakeBar(ctx, 0, 0, 44, 20, true);
              ctx.restore();
            }
            // Glossy dark brown sugar syrup ribbons growing with p
            if (p > 0.08) {
              ctx.save();
              ctx.strokeStyle = '#5C1E09';
              ctx.lineWidth = 5 + p * 3;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(cx - 38, cy - 18);
              ctx.bezierCurveTo(cx - 10, cy - 32, cx + 10, cy + 4, cx + 38, cy - 10);
              ctx.stroke();
              if (p > 0.45) {
                ctx.beginPath();
                ctx.moveTo(cx - 36, cy + 12);
                ctx.bezierCurveTo(cx - 8, cy + 28, cx + 14, cy - 4, cx + 36, cy + 20);
                ctx.stroke();
              }
              ctx.restore();
            }
          } else if (step.ingredient.includes('broth') || recipeId === 'stinky_tofu') {
            // Changsha Stinky Tofu: 4 puffy black squares filling with crimson chili-garlic broth
            const slots = [
              [-24, -22],
              [24, -22],
              [-24, 22],
              [24, 22],
            ] as const;
            const isSauced = p > 0.22;
            for (const [ox, oy] of slots) {
              drawStinkyTofu(ctx, cx + ox, cy + oy, 38, true, isSauced);
            }
          } else if (step.ingredient.includes('osmanthus') || recipeId === 'tangyou_baba') {
            // Tangyou Baba: glossy amber glazed rice cakes in syrup + golden 4-petal osmanthus blossoms
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.72, 0, Math.PI * 2);
            ctx.fillStyle = '#7A2D10';
            ctx.fill();
            const balls = [
              [0, 0],
              [-26, -16],
              [26, -16],
              [-24, 20],
              [24, 20],
            ] as const;
            for (const [ox, oy] of balls) {
              drawTangyouBaba(ctx, cx + ox, cy + oy, 17, 0.8);
            }
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.56 * Math.sqrt((i + 1) / (settledCount + 2));
              drawOsmanthusPetal(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 5.2);
            }
          } else if (step.ingredient.includes('peanut') || recipeId === 'kung_pao_chicken') {
            // Kung Pao Chicken: caramelized chicken cubes + dried chilies + shower of roasted peanuts
            const pieces = [
              [-26, -16],
              [4, -22],
              [28, -8],
              [-20, 14],
              [12, 18],
              [-2, -2],
            ] as const;
            for (const [ox, oy] of pieces) {
              drawChickenCube(ctx, cx + ox, cy + oy, 20);
            }
            drawDriedChili(ctx, cx - 22, cy - 2, 26);
            drawDriedChili(ctx, cx + 22, cy + 8, 26);
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.54 * Math.sqrt((i + 1) / (settledCount + 2));
              ctx.save();
              ctx.translate(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist);
              ctx.rotate(a);
              drawPeanut(ctx, 0, 0, 6.2);
              ctx.restore();
            }
          } else if (recipeId === 'chopped_chili_fish_head') {
            // Twin-chili steamed fish head getting sizzling golden tea oil & scallion rings
            drawFishHead(ctx, cx, cy, plateR * 1.42, plateR * 0.88, true, 3);
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.22 + p * 0.35;
              ctx.beginPath();
              ctx.ellipse(cx, cy, plateR * 0.65 * p, plateR * 0.38 * p, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#F7C948';
              ctx.fill();
              ctx.restore();
            }
            for (let i = 0; i < Math.floor(settledCount * 0.6); i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.45 * Math.sqrt((i + 1) / (settledCount + 2));
              drawScallionRing(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.5);
            }
          } else if (recipeId === 'chili_pork_stir_fry') {
            // Farmhouse Chili Pork: 3-layer pork belly slices + blistered screw chilies + sizzling tea oil
            const porkSlots = [
              [-24, -14, -0.25],
              [18, -18, 0.2],
              [-16, 18, 0.15],
              [22, 14, -0.18],
            ] as const;
            for (const [ox, oy, rot] of porkSlots) {
              ctx.save();
              ctx.translate(cx + ox, cy + oy);
              ctx.rotate(rot);
              drawPorkBellySlice(ctx, 0, 0, 32, 18, true);
              ctx.restore();
            }
            drawScrewChili(ctx, cx - 6, cy - 4, 34, true);
            drawScrewChili(ctx, cx + 12, cy + 4, 32, true);
            if (p > 0.1) {
              ctx.save();
              ctx.globalAlpha = 0.2 + p * 0.38;
              ctx.beginPath();
              ctx.arc(cx, cy, plateR * 0.6 * p, 0, Math.PI * 2);
              ctx.fillStyle = '#F5C451';
              ctx.fill();
              ctx.restore();
            }
          } else if (step.ingredient.includes('peppercorn') || recipeId === 'mapo_tofu') {
            // Mapo Tofu: glossy crimson sauce + braised tofu cubes + peppercorn powder & scallion rings
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.74, 0, Math.PI * 2);
            ctx.fillStyle = '#A9281D';
            ctx.fill();
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();

            const tofuSlots = [
              [-22, -18],
              [12, -22],
              [24, 2],
              [-18, 16],
              [8, 18],
              [-2, -2],
            ] as const;
            for (const [ox, oy] of tofuSlots) {
              drawTofuCube(ctx, cx + ox, cy + oy, 22, true);
            }
            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.56 * Math.sqrt((i + 1) / (settledCount + 2));
              const gx = cx + Math.cos(a) * dist;
              const gy = cy + Math.sin(a) * dist;
              if (i % 3 === 0) {
                drawScallionRing(ctx, gx, gy, 4.5);
              } else {
                ctx.beginPath();
                ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
                ctx.fillStyle = '#5C1E14';
                ctx.fill();
              }
            }
          } else {
            // Tomato & Egg (default sprinkle): sliced juicy tomatoes + fluffy golden scrambled eggs + scallion rings
            ctx.beginPath();
            ctx.arc(cx, cy, plateR * 0.72, 0, Math.PI * 2);
            ctx.fillStyle = '#F28B6B';
            ctx.fill();
            drawTomato(ctx, cx - 22, cy - 12, 17, true);
            drawTomato(ctx, cx + 20, cy + 14, 16, true);
            drawTomato(ctx, cx + 16, cy - 18, 15, true);
            drawScrambledEgg(ctx, cx + 2, cy + 2, 19);
            drawScrambledEgg(ctx, cx - 18, cy + 16, 17);
            drawScrambledEgg(ctx, cx - 2, cy - 22, 16);

            for (let i = 0; i < settledCount; i++) {
              const a = i * 2.39996;
              const dist = plateR * 0.56 * Math.sqrt((i + 1) / (settledCount + 2));
              drawScallionRing(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.6);
            }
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
  }, [getParticleColors, recipeId, size, step.ingredient, step.mode]);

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

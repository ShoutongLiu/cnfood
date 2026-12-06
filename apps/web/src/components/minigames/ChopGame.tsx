// apps/web/src/components/minigames/ChopGame.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '@repo/game-core';
import { soundEngine } from '@/audio/synthAudio';
import {
  drawBraisedPorkChunk,
  drawCharSiuSlice,
  drawChickenCube,
  drawDongpoPork,
  drawDriedChili,
  drawEgg,
  drawFishHead,
  drawGuobaorouSlice,
  drawHawthorn,
  drawHazelMushroom,
  drawLotusRootSlice,
  drawMandarinFish,
  drawPeanut,
  drawPorkBellySlice,
  drawRiceCakeBar,
  drawRoastDuck,
  drawScrewChili,
  drawStinkyTofu,
  drawSweetPotatoChunk,
  drawTofuCube,
  drawTomato,
} from './ingredientArt';
import type { MinigameProps } from './types';
import { useCanvasResize } from './useCanvasResize';

interface SlashEffect {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
}

interface CrumbParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function ChopGame({ step, lang, recipeId, onComplete }: MinigameProps<'chop'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = useCanvasResize(canvasRef);

  const completedRef = useRef(false);
  const countRef = useRef(0);
  const pokedSlotsRef = useRef<boolean[]>(Array.from({ length: step.targetCount }, () => false));
  const timestampsRef = useRef<number[]>([]);
  const slashesRef = useRef<SlashEffect[]>([]);
  const crumbsRef = useRef<CrumbParticle[]>([]);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedThisDragRef = useRef(false);
  const completeTimerRef = useRef<number | null>(null);

  const [count, setCount] = useState(0);
  const [doneBanner, setDoneBanner] = useState(false);

  const getTofuSlotCenter = useCallback(
    (index: number, width: number, height: number) => {
      const cols = Math.min(3, Math.max(2, Math.ceil(step.targetCount / 2)));
      const rows = Math.ceil(step.targetCount / cols);
      const col = index % cols;
      const row = Math.floor(index / cols);
      const padX = width * 0.16;
      const padY = height * 0.22;
      const cellW = (width - padX * 2) / cols;
      const cellH = (height - padY * 2) / rows;
      return {
        x: padX + cellW * (col + 0.5),
        y: padY + cellH * (row + 0.5),
        boxSize: Math.min(cellW, cellH) * 0.66,
      };
    },
    [step.targetCount],
  );

  const spawnCrumbs = useCallback((x: number, y: number, color: string, amount = 8) => {
    for (let i = 0; i < amount; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.2 + Math.random() * 2.8;
      crumbsRef.current.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.2,
        life: 0,
        maxLife: 22 + Math.random() * 14,
        size: 2.5 + Math.random() * 3.5,
        color,
      });
    }
  }, []);

  const finishIfReady = useCallback(() => {
    if (completedRef.current || countRef.current < step.targetCount) return;
    completedRef.current = true;
    setDoneBanner(true);

    // Compute rhythm uniformity score (85 - 100)
    const times = timestampsRef.current;
    let score = 96;
    if (times.length >= 3) {
      const intervals: number[] = [];
      for (let i = 1; i < times.length; i++) {
        intervals.push(times[i]! - times[i - 1]!);
      }
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const variance =
        intervals.reduce((acc, v) => acc + Math.abs(v - avg), 0) / intervals.length;
      const ratio = avg > 0 ? variance / avg : 0;
      score = Math.round(Math.max(85, Math.min(100, 100 - ratio * 18)));
    }

    completeTimerRef.current = window.setTimeout(() => {
      onComplete({ stepScore: score });
    }, 280);
  }, [onComplete, step.targetCount]);

  const performAction = useCallback(
    (tapX?: number, tapY?: number) => {
      if (completedRef.current || countRef.current >= step.targetCount) return;
      const { width, height } = size;

      if (step.mode === 'poke_holes') {
        let targetIdx = -1;
        if (tapX !== undefined && tapY !== undefined) {
          let bestDist = Infinity;
          for (let i = 0; i < step.targetCount; i++) {
            if (pokedSlotsRef.current[i]) continue;
            const slot = getTofuSlotCenter(i, width, height);
            const d = Math.hypot(tapX - slot.x, tapY - slot.y);
            if (d < slot.boxSize * 0.85 && d < bestDist) {
              bestDist = d;
              targetIdx = i;
            }
          }
        }
        if (targetIdx === -1) {
          targetIdx = pokedSlotsRef.current.findIndex((done) => !done);
        }
        if (targetIdx === -1) return;

        pokedSlotsRef.current[targetIdx] = true;
        countRef.current += 1;
        timestampsRef.current.push(performance.now());
        setCount(countRef.current);

        const slot = getTofuSlotCenter(targetIdx, width, height);
        soundEngine.playPokeCrisp();
        spawnCrumbs(slot.x, slot.y, '#C88D44', 10);
        spawnCrumbs(slot.x, slot.y, '#2B2726', 6);
        finishIfReady();
        return;
      }

      const idx = countRef.current;
      countRef.current += 1;
      timestampsRef.current.push(performance.now());
      setCount(countRef.current);

      if (step.mode === 'skewer') {
        soundEngine.playPokeCrisp();
        const y = height * 0.78 - (idx / Math.max(1, step.targetCount - 1)) * height * 0.54;
        spawnCrumbs(width / 2, y, '#D94E3B', 8);
      } else {
        soundEngine.playChop();
        const frac = (idx + 1) / (step.targetCount + 1);
        const lineX = width * (0.2 + frac * 0.6);
        slashesRef.current.push({
          x1: lineX - 18,
          y1: height * 0.16,
          x2: lineX + 18,
          y2: height * 0.84,
          life: 0,
          maxLife: 16,
        });
        const crumbColor =
          step.mode === 'dice_soft'
            ? '#FFFDF9'
            : step.ingredient.includes('tomato')
              ? '#E04B3A'
              : step.ingredient.includes('duck')
                ? '#A44224'
                : '#F2C97D';
        spawnCrumbs(lineX, height / 2, crumbColor, 8);
      }

      finishIfReady();
    },
    [finishIfReady, getTofuSlotCenter, size, spawnCrumbs, step.ingredient, step.mode, step.targetCount],
  );

  useEffect(() => {
    let rafId = 0;

    const render = (ts: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const { width, height } = size;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#FBF5E9';
        ctx.fillRect(0, 0, width, height);

        const pulse = 0.5 + 0.5 * Math.sin(ts / 220);

        if (step.mode === 'poke_holes') {
          // Street-food kraft/celadon tray
          ctx.beginPath();
          ctx.roundRect(width * 0.08, height * 0.1, width * 0.84, height * 0.8, 18);
          ctx.fillStyle = '#2E7D73';
          ctx.fill();
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          ctx.beginPath();
          ctx.roundRect(width * 0.11, height * 0.14, width * 0.78, height * 0.72, 12);
          ctx.fillStyle = '#F3E7D2';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          for (let i = 0; i < step.targetCount; i++) {
            const { x, y, boxSize } = getTofuSlotCenter(i, width, height);
            const poked = pokedSlotsRef.current[i];

            ctx.save();
            if (recipeId === 'osmanthus_lotus_root' || step.ingredient.includes('lotus')) {
              drawLotusRootSlice(ctx, x, y, boxSize * 0.5, false, poked);
            } else {
              // Realistic puffy charcoal-black Changsha stinky tofu square
              drawStinkyTofu(ctx, x, y, boxSize, poked, false);
            }

            if (!poked) {
              // Pulsing golden target ring
              ctx.beginPath();
              ctx.arc(x, y, boxSize * (0.22 + pulse * 0.08), 0, Math.PI * 2);
              ctx.strokeStyle = '#E8A838';
              ctx.lineWidth = 2.5;
              ctx.stroke();
            }
            ctx.restore();
          }
        } else if (step.mode === 'skewer') {
          // Bamboo skewer background panel
          ctx.beginPath();
          ctx.roundRect(width * 0.14, height * 0.08, width * 0.72, height * 0.84, 18);
          ctx.fillStyle = '#F4E8D1';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Bamboo stick rising from bottom
          const stickTop = height * 0.86 - (countRef.current / step.targetCount) * height * 0.68;
          ctx.beginPath();
          ctx.roundRect(width / 2 - 4, stickTop, 8, height * 0.9 - stickTop, 4);
          ctx.fillStyle = '#D6A45A';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Realistic crimson hawthorn berries
          for (let i = 0; i < step.targetCount; i++) {
            const by = height * 0.76 - (i / Math.max(1, step.targetCount - 1)) * height * 0.52;
            const skewered = i < countRef.current;
            const isNext = i === countRef.current;
            const bx = skewered ? width / 2 : width / 2 + (i % 2 === 0 ? -42 : 42);

            drawHawthorn(ctx, bx, by, 18, false);

            if (isNext) {
              ctx.beginPath();
              ctx.arc(bx, by, 23 + pulse * 4, 0, Math.PI * 2);
              ctx.strokeStyle = '#E8A838';
              ctx.lineWidth = 2.5;
              ctx.stroke();
            }
          }
        } else {
          // Chopping board
          const bx = width * 0.08;
          const by = height * 0.12;
          const bw = width * 0.84;
          const bh = height * 0.76;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, 16);
          ctx.fillStyle = step.mode === 'dice_soft' ? '#D4E4DF' : '#E2BE8F';
          ctx.fill();
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = '#23201E';
          ctx.stroke();

          // Subtle wood grain on wooden cutting board
          if (step.mode !== 'dice_soft') {
            ctx.strokeStyle = 'rgba(139, 94, 52, 0.18)';
            ctx.lineWidth = 1.6;
            for (let g = 1; g <= 3; g++) {
              const gy = by + (bh * g) / 4;
              ctx.beginPath();
              ctx.moveTo(bx + 14, gy);
              ctx.lineTo(bx + bw - 14, gy);
              ctx.stroke();
            }
          }

          const ix = width * 0.16;
          const iw = width * 0.68;
          const iy = height * 0.24;
          const ih = height * 0.52;
          const cy = height * 0.5;
          const doneCuts = countRef.current;

          if (step.ingredient.includes('tomato')) {
            // 3 plump tomatoes on left/center + ceramic egg bowl on right
            const tomatoR = Math.min(24, ih * 0.27);
            for (let i = 0; i < 3; i++) {
              const tx = ix + iw * (0.14 + i * 0.22);
              const ty = cy + (i % 2 === 0 ? -8 : 10);
              const sliced = doneCuts > i;
              drawTomato(ctx, tx, ty, tomatoR, sliced);
            }

            // Ceramic egg whisking bowl on right
            const bowlX = ix + iw * 0.84;
            const bowlR = Math.min(34, ih * 0.42);
            ctx.beginPath();
            ctx.arc(bowlX, cy, bowlR, 0, Math.PI * 2);
            ctx.fillStyle = '#FBF5E9';
            ctx.fill();
            ctx.lineWidth = 2.6;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();

            if (doneCuts >= 5) {
              // Frothy golden beaten egg liquid
              ctx.beginPath();
              ctx.arc(bowlX, cy, bowlR * 0.78, 0, Math.PI * 2);
              ctx.fillStyle = '#F7C23C';
              ctx.fill();
              ctx.fillStyle = 'rgba(255, 250, 220, 0.8)';
              ctx.beginPath();
              ctx.arc(bowlX - 8, cy - 6, 4, 0, Math.PI * 2);
              ctx.arc(bowlX + 7, cy + 5, 3, 0, Math.PI * 2);
              ctx.arc(bowlX + 4, cy - 9, 2.5, 0, Math.PI * 2);
              ctx.fill();
            } else {
              drawEgg(ctx, bowlX, cy, bowlR * 0.55, doneCuts >= 4);
            }
          } else if (step.ingredient.includes('duck')) {
            // Carved layered willow-leaf duck slices fanned on left + whole roast duck on right
            const duckX = ix + iw * 0.68;
            drawRoastDuck(ctx, duckX, cy, iw * 0.48, ih * 0.82, false);

            const sliceCount = Math.min(doneCuts, step.targetCount);
            for (let i = 0; i < sliceCount; i++) {
              const row = i % 2;
              const col = Math.floor(i / 2);
              const sx = ix + iw * 0.1 + col * 19;
              const sy = cy - 16 + row * 30;
              ctx.save();
              ctx.translate(sx, sy);
              ctx.rotate(-0.22);
              drawRoastDuck(ctx, 0, 0, 26, 17, true);
              ctx.restore();
            }
          } else if (recipeId === 'squirrel_mandarin_fish' || step.ingredient.includes('mandarin_fish')) {
            // Squirrel-shaped Mandarin fish getting crisscross diamond score cuts
            drawMandarinFish(ctx, width / 2, cy, iw * 0.88, ih * 0.92, 'squirrel', doneCuts);
          } else if (recipeId === 'kaili_sour_soup_fish' || step.ingredient.includes('river_fish')) {
            // Tender river fish fillet getting clean diagonal slices
            drawMandarinFish(ctx, width / 2, cy, iw * 0.88, ih * 0.86, 'sour_soup', doneCuts);
          } else if (step.ingredient.includes('fish')) {
            // Authentic bighead carp fish head getting diagonal score cuts
            drawFishHead(ctx, width / 2, cy, iw * 0.88, ih * 1.05, false, doneCuts);
          } else if (recipeId === 'candied_sweet_potato' || step.ingredient.includes('sweet_potato')) {
            // Hob-cut golden sweet potato chunks separating cleanly
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const chunkSize = Math.min(34, segW * 0.94);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawSweetPotatoChunk(ctx, sx, cy, chunkSize, false);
            }
          } else if (recipeId === 'osmanthus_lotus_root' || step.ingredient.includes('lotus')) {
            // Candied stuffed lotus root slices separating neatly
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const r = Math.min(24, segW * 0.52);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawLotusRootSlice(ctx, sx, cy, r, true, true);
            }
          } else if (recipeId === 'dongpo_pork' || step.ingredient.includes('pork_belly_square')) {
            // Square grass-tied Hangzhou Dongpo pork blocks
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const sq = Math.min(38, segW * 0.9);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawDongpoPork(ctx, sx, cy, sq, false);
            }
          } else if (recipeId === 'char_siu_claypot' || step.ingredient.includes('char_siu')) {
            // Honey-lacquered ruby Cantonese Char Siu slices
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const sliceW = Math.max(20, segW - 4);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawCharSiuSlice(ctx, sx, cy, sliceW, ih * 0.64);
            }
          } else if (recipeId === 'guobaorou' || step.ingredient.includes('pork_loin')) {
            // Thin crispy-ready pork loin slices for Guobaorou
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const sliceW = Math.max(22, segW - 3);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawGuobaorouSlice(ctx, sx, cy, sliceW, ih * 0.58, false);
            }
          } else if (recipeId === 'chicken_mushroom_stew' || step.ingredient.includes('mushroom')) {
            // Free-range chicken cubes + Northeast hazel mushrooms
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const cubeSize = Math.min(26, segW * 0.88);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -5 - (doneCuts - i) * 1.1 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawChickenCube(ctx, sx, cy - 16, cubeSize);
              drawHazelMushroom(ctx, sx, cy + 18, Math.min(14, cubeSize * 0.55));
            }
          } else if (recipeId === 'big_plate_chicken' || step.ingredient.includes('potato')) {
            // Big Plate Chicken: chicken chunks + golden potato chunks + green peppers
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const cubeSize = Math.min(26, segW * 0.88);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -5 - (doneCuts - i) * 1.1 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawChickenCube(ctx, sx, cy - 16, cubeSize);
              drawSweetPotatoChunk(ctx, sx, cy + 16, cubeSize, false);
            }
          } else if (step.mode === 'dice_soft') {
            // Silky ivory tofu / shrimp-bamboo / crab-roe cubes separating neatly on celadon board
            const pieces = step.targetCount + 1;
            const cubeSize = Math.min(34, (iw / pieces) * 0.92);
            const segW = iw / pieces;
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawTofuCube(ctx, sx, cy - cubeSize * 0.48, cubeSize, recipeId === 'crab_xiaolongbao');
              drawTofuCube(ctx, sx, cy + cubeSize * 0.48, cubeSize, recipeId === 'har_gow');
            }
          } else if (step.ingredient.includes('chicken')) {
            // Chicken cubes separating + dried chilies & peanuts on side
            const pieces = step.targetCount + 1;
            const segW = (iw * 0.78) / pieces;
            const cubeSize = Math.min(26, segW * 0.88);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -5 - (doneCuts - i) * 1.1 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawChickenCube(ctx, sx, cy - 14, cubeSize);
              drawChickenCube(ctx, sx, cy + 16, cubeSize);
            }
            // Side dried chilies & roasted peanuts
            drawDriedChili(ctx, ix + iw * 0.89, cy - 16, 26);
            drawPeanut(ctx, ix + iw * 0.86, cy + 14, 8);
            drawPeanut(ctx, ix + iw * 0.94, cy + 20, 7.5);
          } else if (step.ingredient.includes('rice_cake')) {
            // Puffed ivory glutinous rice cake bars
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const barW = Math.max(18, segW - 5);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.3 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawRiceCakeBar(ctx, sx, cy, barW, ih * 0.78, false);
            }
          } else if (step.ingredient.includes('braised_pork') || step.ingredient.includes('spiced_pork')) {
            // Dark soy-braised cured pork (腊汁肉) minced loosely on the block
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const cubeSize = Math.min(30, segW * 0.9);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.2 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawBraisedPorkChunk(ctx, sx, cy, cubeSize);
            }
          } else if (step.ingredient.includes('pork')) {
            // 3-layer pork belly slices on top + curved emerald Hunan screw chilies below
            const pieces = step.targetCount + 1;
            const segW = iw / pieces;
            const sliceW = Math.max(20, segW - 4);
            for (let i = 0; i < pieces; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -5 - (doneCuts - i) * 1.1 : 0;
              const sx = ix + segW * (i + 0.5) + offset;
              drawPorkBellySlice(ctx, sx, cy - ih * 0.22, sliceW, ih * 0.36, false);
            }
            for (let j = 0; j < 3; j++) {
              const cxChili = ix + iw * (0.2 + j * 0.3);
              ctx.save();
              ctx.translate(cxChili, cy + ih * 0.26);
              ctx.rotate((j - 1) * 0.14);
              drawScrewChili(ctx, 0, 0, iw * 0.24, false);
              ctx.restore();
            }
          } else {
            // Generic fallback
            const slices = step.targetCount + 1;
            const segW = iw / slices;
            for (let i = 0; i < slices; i++) {
              const separated = i < doneCuts;
              const offset = separated ? -6 - (doneCuts - i) * 1.5 : 0;
              const sx = ix + i * segW + offset;
              ctx.beginPath();
              ctx.roundRect(sx + 1, iy, segW - 2, ih, 8);
              ctx.fillStyle = '#D94E3B';
              ctx.fill();
              ctx.lineWidth = 2.5;
              ctx.strokeStyle = '#23201E';
              ctx.stroke();
            }
          }

          // Active dashed cut line for the next cut
          if (doneCuts < step.targetCount) {
            const frac = (doneCuts + 1) / (step.targetCount + 1);
            const cutX = ix + frac * iw;
            ctx.save();
            ctx.setLineDash([6, 5]);
            ctx.beginPath();
            ctx.moveTo(cutX, iy - 12);
            ctx.lineTo(cutX, iy + ih + 12);
            ctx.strokeStyle = '#D94E3B';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();

            // Pulsing cut marker dot
            ctx.beginPath();
            ctx.arc(cutX, iy - 14, 5 + pulse * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#E8A838';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#23201E';
            ctx.stroke();
          }
        }

        // Blade slash flashes
        const nextSlashes: SlashEffect[] = [];
        for (const s of slashesRef.current) {
          s.life += 1;
          if (s.life < s.maxLife) {
            const alpha = 1 - s.life / s.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(s.x1, s.y1);
            ctx.lineTo(s.x2, s.y2);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 6 * alpha;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.strokeStyle = '#E8A838';
            ctx.lineWidth = 2.5 * alpha;
            ctx.stroke();
            ctx.restore();
            nextSlashes.push(s);
          }
        }
        slashesRef.current = nextSlashes;

        // Crumb particles
        const nextCrumbs: CrumbParticle[] = [];
        for (const c of crumbsRef.current) {
          c.x += c.vx;
          c.y += c.vy;
          c.vy += 0.16;
          c.life += 1;
          if (c.life < c.maxLife) {
            ctx.save();
            ctx.globalAlpha = 1 - c.life / c.maxLife;
            ctx.fillStyle = c.color;
            ctx.fillRect(c.x - c.size / 2, c.y - c.size / 2, c.size, c.size);
            ctx.restore();
            nextCrumbs.push(c);
          }
        }
        crumbsRef.current = nextCrumbs;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [getTofuSlotCenter, recipeId, size, step.ingredient, step.mode, step.targetCount]);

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
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    swipeStartRef.current = { x, y };
    swipedThisDragRef.current = false;

    if (step.mode === 'poke_holes') {
      performAction(x, y);
      swipedThisDragRef.current = true;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!swipeStartRef.current || swipedThisDragRef.current || completedRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(x - swipeStartRef.current.x, y - swipeStartRef.current.y);
    if (dist >= 28) {
      swipedThisDragRef.current = true;
      performAction(x, y);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (swipeStartRef.current && !swipedThisDragRef.current && !completedRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      performAction(e.clientX - rect.left, e.clientY - rect.top);
    }
    swipeStartRef.current = null;
    swipedThisDragRef.current = false;
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    swipedThisDragRef.current = false;
  };

  const actionLabel =
    step.mode === 'poke_holes'
      ? lang === 'zh'
        ? '竹签戳孔'
        : 'Poke Hole'
      : step.mode === 'skewer'
        ? lang === 'zh'
          ? '串上一颗'
          : 'Thread Berry'
        : lang === 'zh'
          ? '干脆落刀'
          : 'Chop / Slice';

  return (
    <div className="flex h-full w-full flex-col gap-2 select-none">
      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#23201E] bg-[#FBF5E9] px-3 py-1.5 shadow-[2px_2px_0_#23201E]">
        <p className="text-xs font-bold text-[#23201E] leading-snug">{t(step.instruction, lang)}</p>
        <span className="shrink-0 rounded-full border-2 border-[#23201E] bg-[#D94E3B] px-2.5 py-0.5 text-xs font-black text-[#FBF5E9]">
          {count} / {step.targetCount}
        </span>
      </div>

      <div className="relative flex-1 min-h-[210px] w-full overflow-hidden rounded-2xl border-2 border-[#23201E] bg-[#FBF5E9] shadow-[3px_3px_0_#23201E]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        />
        {doneBanner && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#23201E]/15">
            <div className="rounded-xl border-2 border-[#23201E] bg-[#E8A838] px-4 py-1.5 text-sm font-black text-[#23201E] shadow-[3px_3px_0_#23201E]">
              {lang === 'zh' ? '刀工利落！' : 'Clean Cut!'}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          soundEngine.unlock();
          performAction();
        }}
        className="w-full rounded-xl border-2 border-[#23201E] bg-[#D94E3B] px-4 py-2 text-xs font-black text-[#FBF5E9] shadow-[2px_2px_0_#23201E] active:translate-y-0.5"
      >
        {actionLabel} ({count}/{step.targetCount})
      </button>
    </div>
  );
}

// apps/web/src/components/minigames/useCanvasResize.ts
'use client';

import { useEffect, useState, type RefObject } from 'react';

export function useCanvasResize(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const [size, setSize] = useState({ width: 340, height: 240 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const parent = canvas.parentElement;

    const sync = () => {
      const rect = parent.getBoundingClientRect();
      const w = Math.max(260, Math.floor(rect.width));
      const h = Math.max(200, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      setSize({ width: w, height: h });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [canvasRef]);

  return size;
}

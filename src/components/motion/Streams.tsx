'use client';

import { useCanvas } from './useCanvas';

const LINES = 42;

/** Flowing lines with data points riding along them. They bend toward the pointer. */
export function Streams({ className, color = '255,255,255' }: { className?: string; color?: string }) {
  const ref = useCanvas(() => {
    let px = -999;
    let py = 0;
    let pull = 0;
    return ({ context, width: w, height: h, time, pointer, still }) => {
      const t = still ? 8 : time;
      if (pointer) {
        if (px === -999) { px = pointer.x; py = pointer.y; }
        px += (pointer.x - px) * .12;
        py += (pointer.y - py) * .12;
      }
      pull += ((pointer && !still ? 1 : 0) - pull) * .06;
      const size = Math.max(w, 900);
      const y = (x: number, i: number) => {
        const u = i / (LINES - 1) - .5;
        const s = x / size;
        const middle = h * (.52 + .17 * Math.sin(s * 4.6 + t * .38) + .09 * Math.sin(s * 9.5 - t * .27));
        const spread = h * (.34 + .24 * Math.sin(s * 3.1 - t * .3 + 1.4));
        const base = middle + u * spread * 2 * Math.cos(s * 5.2 + t * .34 + u * 1.5);
        const near = Math.exp(-((x - px) ** 2) / 26000) * pull;
        return base + (py - base) * near * .55;
      };
      context.lineWidth = 1;
      for (let i = 0; i < LINES; i++) {
        context.beginPath();
        for (let x = 0; x <= w + 12; x += 12) context.lineTo(x, y(x, i));
        context.strokeStyle = `rgba(${color},${i % 7 === 0 ? .42 : .15})`;
        context.stroke();
      }
      context.fillStyle = `rgb(${color})`;
      for (let i = 0; i < LINES; i += 7) {
        for (let k = 0; k < 2; k++) {
          const x = ((t * (46 + i * 1.4) + i * 211 + k * w * .55) % (w + 60)) - 30;
          context.beginPath();
          context.arc(x, y(x, i), 4, 0, Math.PI * 2);
          context.fill();
        }
      }
    };
  });
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

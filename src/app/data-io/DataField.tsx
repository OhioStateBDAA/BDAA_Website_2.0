'use client';

import { useEffect, useRef } from 'react';
import styles from './data-io.module.css';

const COUNT = 240;
const HOLD = 5200;
const MOVE = 1800;
const noise = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };

// The same dots rearrange into a scatter plot, a bar chart and a trend line.
const layouts: ((i: number) => [number, number])[] = [
  i => { const x = noise(i); return [x, .82 - x * .55 + (noise(i + 500) - .5) * .42]; },
  i => {
    const bar = i % 12;
    const height = [.3, .45, .38, .6, .52, .7, .58, .82, .66, .9, .78, 1][bar];
    return [(bar + .5) / 12 + ((Math.floor(i / 12) % 2) - .5) * .022, .94 - (Math.floor(i / 24) / 9) * height * .8];
  },
  i => { const x = i / COUNT; return [x, .55 - Math.sin(x * 9) * .16 - x * .22 + (noise(i) - .5) * .03]; },
];

export function DataField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;
    const paint = (time: number) => {
      frame = 0;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, w, h);
      const still = reduce.matches;
      const clock = still ? 0 : time;
      const index = Math.floor(clock / (HOLD + MOVE));
      const from = layouts[index % layouts.length];
      const to = layouts[(index + 1) % layouts.length];
      const progress = Math.max(0, (clock % (HOLD + MOVE)) - HOLD) / MOVE;
      // Keep the chart clear of the copy: right side on desktop, lower part on phones.
      const wide = w > 820;
      const left = wide ? w * .48 : w * .05;
      const width = wide ? w * .48 : w * .9;
      const top = wide ? h * .16 : h * .62;
      const height = wide ? h * .76 : h * .36;
      for (let i = 0; i < COUNT; i++) {
        const local = Math.max(0, Math.min(1, progress * 1.5 - noise(i + 90) * .5));
        const ease = local * local * (3 - 2 * local);
        const [ax, ay] = from(i);
        const [bx, by] = to(i);
        const drift = still ? 0 : Math.sin(time / 1400 + i) * 2;
        context.beginPath();
        context.arc(left + (ax + (bx - ax) * ease) * width, top + (ay + (by - ay) * ease) * height + drift, i % 9 ? 3 : 4.5, 0, Math.PI * 2);
        context.fillStyle = i % 9 ? '#ffffff66' : '#FFDF9C';
        context.fill();
      }
      if (!still && visible && !document.hidden) queue();
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(queue);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) queue(); });
    resize.observe(canvas);
    seen.observe(canvas);
    document.addEventListener('visibilitychange', queue);
    reduce.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', queue);
      reduce.removeEventListener('change', queue);
    };
  }, []);
  return <canvas ref={ref} className={styles.field} aria-hidden="true" />;
}

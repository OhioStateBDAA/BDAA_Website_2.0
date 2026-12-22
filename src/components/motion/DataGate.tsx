'use client';

import { useCanvas } from './useCanvas';

const GLYPHS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '?', 'NaN', '%', '$', ',', 'null', '#', '-'];
const COLORS = ['#FFC653', '#BFD1FF', '#FF7A6B', '#FFFFFF'];
export const INPUT = '#B3132B';
export const OUTPUT = '#2A0A12';
const SHAPES = [
  (c: number) => .25 + .75 * c,
  (c: number) => Math.exp(-((c - .5) ** 2) / .05),
  (c: number) => .35 + .3 * Math.sin(c * 11) + .3 * c,
  (c: number) => Math.exp(-((c - .25) ** 2) / .015) * .8 + Math.exp(-((c - .75) ** 2) / .012),
];

interface Bit { state: 'in' | 'fly' | 'rest'; x: number; y: number; vx: number; vy: number; glyph: string; size: number; column: number; row: number; life: number; seed: number }

/**
 * Data I/O in one picture: messy characters stream in on the left, cross the slash,
 * and leave as tidy blocks that stack into a chart. The chart changes shape as it runs.
 */
export function DataGate({ className, slash = .5, slashSelector, chart = .5 }: {
  className?: string;
  /** Where the slash crosses the middle, from 0 to 1. */
  slash?: number;
  /** Center the slash on this element when it exists. */
  slashSelector?: string;
  /** Height of the chart as a share of the canvas. */
  chart?: number;
}) {
  const ref = useCanvas(() => {
    const bits: Bit[] = [];
    let columns: number[] = [];
    let intro = 0;
    const spawn = (bit: Partial<Bit>, w: number, h: number, anywhere = false): Bit => Object.assign(bit, {
      state: 'in', x: anywhere ? Math.random() * w * .5 : -30 - Math.random() * 120, y: Math.random() * h,
      vx: 70 + Math.random() * 130, vy: 0, glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      size: 13 + Math.random() * 15, column: 0, row: 0, life: 0, seed: Math.random() * 9,
    }) as Bit;
    return ({ context, width: w, height: h, time, delta, pointer, still }) => {
      const narrow = w < 720;
      const lean = narrow ? .17 : .36;
      const cell = narrow ? 13 : Math.max(15, Math.min(24, w / 64));
      const pitch = cell + 3;
      let middle = w * (narrow ? .84 : slash);
      const target = slashSelector ? context.canvas.parentElement?.querySelector(slashSelector) : null;
      let centerY = h / 2;
      if (target) {
        const box = target.getBoundingClientRect();
        const frame = context.canvas.getBoundingClientRect();
        middle = box.left + box.width / 2 - frame.left;
        centerY = box.top + box.height / 2 - frame.top;
      }
      // Keep characters faint behind copy marked data-quiet, so it stays readable.
      const own = context.canvas.getBoundingClientRect();
      const quiet = Array.from(context.canvas.parentElement?.querySelectorAll('[data-quiet]') ?? [], element => {
        const box = element.getBoundingClientRect();
        return { left: box.left - own.left - 34, right: box.right - own.left + 14, top: box.top - own.top - 14, bottom: box.bottom - own.top + 14 };
      });
      intro = still ? 1 : Math.min(1, intro + delta / 1.1);
      const swing = (1 - intro) ** 3;
      const edge = (y: number) => middle + (centerY - y) * lean + swing * (w + h);
      context.fillStyle = INPUT;
      context.fillRect(0, 0, w, h);
      context.fillStyle = OUTPUT;
      context.beginPath();
      context.moveTo(edge(0), 0); context.lineTo(w + 1, 0); context.lineTo(w + 1, h); context.lineTo(edge(h), h);
      context.fill();

      // The chart fills whatever floor is left between the slash and the right edge.
      const rows = Math.max(3, Math.floor((h * (narrow ? Math.min(chart, .5) : chart)) / pitch));
      const left = edge(h - rows * pitch * .5) + swing * -(w + h) + pitch * 1.5;
      const count = Math.max(4, Math.floor((w - left - pitch * .5) / pitch));
      if (columns.length !== count) { columns = Array(count).fill(0); bits.length = 0; }
      const shape = SHAPES[Math.floor(time / 9) % SHAPES.length];
      const want = columns.map((_, c) => Math.max(1, Math.round(shape(c / Math.max(1, count - 1)) * rows)));
      const total = still ? 0 : Math.min(620, Math.round(count * rows * .62) + (narrow ? 60 : 130));
      while (bits.length < total) bits.push(spawn({}, w, h, bits.length < total * .4));

      const place = (bit: Bit) => ({ x: left + bit.column * pitch, y: h - (bit.row + 1) * pitch - 6 });
      if (still) {
        want.forEach((height, c) => { for (let r = 0; r < height; r++) {
          context.fillStyle = COLORS[c % COLORS.length];
          context.fillRect(left + c * pitch, h - (r + 1) * pitch - 6, cell, cell);
        } });
      }
      context.textBaseline = 'middle';
      const stacks = columns.map(() => [] as Bit[]);
      for (const bit of bits) if (bit.state !== 'in') stacks[bit.column]?.push(bit);
      stacks.forEach((stack, c) => {
        stack.sort((a, b) => a.row - b.row);
        // Drop the bottom block when a column is too tall for the new shape.
        if (stack.length > want[c] && stack[0].state === 'rest' && Math.random() < delta * 9) spawn(stack.shift()!, w, h);
        stack.forEach((bit, r) => { bit.row = r; });
        columns[c] = stack.length;
      });
      for (const bit of bits) {
        if (bit.state === 'in') {
          bit.y += (Math.sin(time * 1.3 + bit.seed * 7) * 16 + bit.vy) * delta;
          bit.vy *= .95;
          bit.x += bit.vx * delta;
          if (pointer) {
            const dx = bit.x - pointer.x;
            const dy = bit.y - pointer.y;
            const near = dx * dx + dy * dy;
            if (near < 17000) bit.vy += (dy >= 0 ? 1 : -1) * (17000 - near) * .0032;
          }
          if (Math.random() < delta * .8) bit.glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          if (bit.x > edge(bit.y)) {
            let best = -1;
            let gap = 0;
            const from = Math.floor(Math.random() * count);
            for (let k = 0; k < count; k++) {
              const c = (from + k) % count;
              if (want[c] - columns[c] > gap) { gap = want[c] - columns[c]; best = c; }
            }
            if (best < 0) { spawn(bit, w, h); continue; }
            bit.state = 'fly'; bit.column = best; bit.row = columns[best]++; bit.vx = 120; bit.vy = -60;
          } else {
            context.font = `600 ${bit.size}px ui-monospace, Menlo, monospace`;
            const covered = quiet.some(box => bit.x > box.left && bit.x < box.right && bit.y > box.top && bit.y < box.bottom);
            context.fillStyle = `rgba(255,225,220,${covered ? .1 : .35 + (bit.seed % 1) * .5})`;
            context.fillText(bit.glyph, bit.x, bit.y);
            continue;
          }
        }
        const goal = place(bit);
        if (bit.state === 'fly') {
          bit.vx += ((goal.x - bit.x) * 26 - bit.vx * 7.5) * delta;
          bit.vy += ((goal.y - bit.y) * 26 - bit.vy * 7.5) * delta;
          bit.x += bit.vx * delta; bit.y += bit.vy * delta;
          if (Math.abs(goal.x - bit.x) + Math.abs(goal.y - bit.y) < 1.5) bit.state = 'rest';
        } else {
          bit.x = goal.x; bit.y += (goal.y - bit.y) * Math.min(1, delta * 10);
        }
        context.fillStyle = COLORS[bit.column % COLORS.length];
        context.fillRect(bit.x, bit.y, cell, cell);
      }
      // The gate itself.
      context.strokeStyle = '#fff';
      context.lineWidth = narrow ? 7 : 12;
      context.beginPath();
      context.moveTo(edge(-20), -20); context.lineTo(edge(h + 20), h + 20);
      context.stroke();
    };
  });
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

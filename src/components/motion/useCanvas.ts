import { useEffect, useRef } from 'react';

export interface Frame {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Seconds since the first frame. */
  time: number;
  /** Seconds since the last frame, capped so a paused tab does not jump. */
  delta: number;
  /** Pointer position inside the canvas, or null when it is elsewhere. */
  pointer: { x: number; y: number } | null;
  /** True when the visitor asked for reduced motion: one still frame is drawn. */
  still: boolean;
}

/** Runs `draw` every frame while the canvas is on screen. */
export function useCanvas(create: () => (frame: Frame) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const factory = useRef(create);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const draw = factory.current();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let time = 0;
    let visible = true;
    let pointer: Frame['pointer'] = null;
    const paint = (now: number) => {
      frame = 0;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 1 / 60;
      previous = now;
      time += delta;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      draw({ context, width, height, time, delta, pointer, still: reduce.matches });
      if (!reduce.matches && visible && !document.hidden) queue();
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const wake = () => { previous = 0; queue(); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      pointer = x >= 0 && y >= 0 && x <= box.width && y <= box.height ? { x, y } : null;
    };
    const resize = new ResizeObserver(queue);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
    resize.observe(canvas);
    seen.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', wake);
    reduce.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', wake);
      reduce.removeEventListener('change', wake);
    };
  }, []);
  return ref;
}

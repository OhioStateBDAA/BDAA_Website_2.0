import { useEffect, useRef } from 'react';
import styles from './events.module.css';

export function Flow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('2d');
    if (!context) return;
    const page = canvas.parentElement!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let pointer = 0;
    function paint() {
      frame = 0;
      if (!context) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, w, h);
      const scroll = reduce.matches ? 0 : window.scrollY;
      const bounds = canvas.getBoundingClientRect();
      const items = page.querySelectorAll<HTMLElement>('[data-event-row]');
      const rects = Array.from(items, item => item.getBoundingClientRect());
      const rail = rects[0] ? rects[0].left - bounds.left + 84 : w * .8;
      const start = rects[0] ? rects[0].top - bounds.top : Infinity;
      const end = rects.length ? rects[rects.length - 1].bottom - bounds.top : Infinity;
      const focus = innerHeight * .44;
      items.forEach((item,i) => {
        const fill = reduce.matches ? 0 : Math.min(rects[i].height, Math.max(0,focus - rects[i].top));
        item.style.setProperty('--fill', fill + 'px');
        item.toggleAttribute('data-current', fill > 0 && fill < rects[i].height);
      });
      function x(y: number, i: number) {
        const t = y / h * 6 - scroll * .002;
        const mix = Math.max(0, Math.min(1, (y-start+250)/250, (end-y+250)/250));
        const wave = w*(.79+.15*Math.sin(t)+.055*Math.sin(1.6*t)+i*.009*(1+.7*Math.cos(t))) + (reduce.matches ? 0 : pointer);
        return wave*(1-mix)+(rail+i*1.3)*mix;
      }
      for (let i=-18;i<=18;i++) {
        context.beginPath();
        for (let y=0;y<=h+4;y+=4) context.lineTo(x(y,i),y);
        context.strokeStyle = i%6 ? '#b000201c' : '#b0002044';
        context.stroke();
        if (i%6 === 0) {
          const y = (scroll*.65+(i+18)*91+42)%(h+50)-25;
          context.beginPath();
          context.arc(x(y,i),y,3,0,Math.PI*2);
          context.fillStyle = '#b00020';
          context.fill();
        }
      }
    }
    function queue() { if (!frame) frame = requestAnimationFrame(paint); }
    function move(e: PointerEvent) {
      if (reduce.matches || e.pointerType !== 'mouse') return;
      pointer = (e.clientX-innerWidth/2)*.055;
      queue();
    }
    const observer = new ResizeObserver(queue);
    observer.observe(page);
    observer.observe(canvas);
    window.addEventListener('scroll',queue,{passive:true});
    page.addEventListener('pointermove',move);
    reduce.addEventListener('change',queue);
    queue();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',queue);
      page.removeEventListener('pointermove',move);
      reduce.removeEventListener('change',queue);
    };
  }, []);
  return <canvas ref={ref} className={styles.flow} aria-hidden="true"/>;
}

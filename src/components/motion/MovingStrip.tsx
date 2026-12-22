'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import styles from './motion.module.css';

interface MovingStripProps {
  children: ReactNode;
  /** Pixels per second. Negative runs left to right. */
  speed?: number;
  gap?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * An endless strip. It never stops for hover, and it speeds up a little while the page scrolls.
 * Movement is set from script on purpose, so no stylesheet rule can pause it.
 */
export function MovingStrip({ children, speed = 45, gap = 16, className = '', style }: MovingStripProps) {
  const belt = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = belt.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element) return;
    let frame = 0;
    let previous = 0;
    let offset = 0;
    let boost = 0;
    let scroll = window.scrollY;
    let visible = true;
    const step = (now: number) => {
      frame = 0;
      if (reduce.matches) { element.style.transform = ''; return; }
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now;
      const target = Math.min(Math.abs(window.scrollY - scroll) * 14, 420);
      scroll = window.scrollY;
      boost += (target - boost) * Math.min(1, delta * 5);
      const width = (element.firstElementChild as HTMLElement).offsetWidth;
      if (width) {
        offset = (((offset + (speed + Math.sign(speed) * boost) * delta) % width) + width) % width;
        element.style.transform = `translate3d(${-offset}px,0,0)`;
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(step);
    };
    const wake = () => { previous = 0; scroll = window.scrollY; if (!frame) frame = requestAnimationFrame(step); };
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
    seen.observe(element.parentElement!);
    document.addEventListener('visibilitychange', wake);
    reduce.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      document.removeEventListener('visibilitychange', wake);
      reduce.removeEventListener('change', wake);
    };
  }, [speed]);
  return (
    <div className={`${styles.strip} ${className}`} style={style}>
      <div ref={belt} className={styles.belt}>
        {[0, 1].map(copy => (
          <div key={copy} className={styles.group} style={{ gap, paddingRight: gap }} aria-hidden={copy === 1 || undefined} inert={copy === 1}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

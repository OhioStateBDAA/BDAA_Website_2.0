'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Container } from '@/components/layout/Container';
import { TrackScene } from '@/components/motion/TrackScene';
import { tracks } from '@/data/tracks';
import styles from './projects.module.css';

export function Journey() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [beat, setBeat] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const track = tracks[selected];

  // Links such as /projects#machine-learning open that track.
  useEffect(() => {
    const open = () => {
      const index = tracks.findIndex(item => `#${item.id}` === window.location.hash);
      if (index < 0) return;
      setSelected(index);
      top.current?.scrollIntoView();
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  useEffect(() => {
    const items = list.current;
    if (!items) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setStep(Number((entry.target as HTMLElement).dataset.index));
    }, { rootMargin: '-54% 0px -44% 0px' });
    items.querySelectorAll('li').forEach(item => observer.observe(item));
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = items.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight * .55 - box.top) / box.height));
      if (line.current) line.current.style.transform = `scaleY(${progress})`;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); };
  }, [selected]);

  // The four previews at the top play on their own until you scroll past them.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { if ((top.current?.getBoundingClientRect().top ?? 0) > 0) setBeat(value => value + 1); }, 2400);
    return () => clearInterval(timer);
  }, []);

  const choose = (index: number, jump = false) => {
    setSelected(index);
    setStep(0);
    window.history.replaceState(null, '', `#${tracks[index].id}`);
    const place = top.current?.getBoundingClientRect().top ?? 0;
    if (jump || place < -40) top.current?.scrollIntoView();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (selected + move + tracks.length) % tracks.length;
    choose(next);
    document.getElementById(`tab-${tracks[next].id}`)?.focus();
  };

  return (
    <>
    <Container>
      <div className={styles.tiles}>
        {tracks.map((item, i) => (
          <button key={item.id} type="button" onClick={() => choose(i, true)}>
            <TrackScene track={item.id} scene={(beat + i) % 4} />
            <strong>{item.name}</strong>
            <span>{item.short}</span>
          </button>
        ))}
      </div>
    </Container>
    <div ref={top} className={styles.journey}>
      <div className={styles.bar}>
        <Container>
          <div className={styles.tabs} role="tablist" aria-label="Project tracks" onKeyDown={onKeyDown}>
            {tracks.map((item, i) => (
              <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-controls="track-panel"
                aria-selected={i === selected} tabIndex={i === selected ? 0 : -1} onClick={() => choose(i)}>{item.name}</button>
            ))}
          </div>
        </Container>
      </div>
      <Container>
        <section role="tabpanel" id="track-panel" aria-labelledby={`tab-${track.id}`}>
          <div className={styles.intro}>
            <h2>{track.short}</h2>
            <dl>
              <div><dt>Level</dt><dd>{track.level}</dd></div>
              {track.team && <div><dt>Who you work with</dt><dd>{track.team}</dd></div>}
              <div><dt>What you use</dt><dd>{track.tools}</dd></div>
              <div><dt>What you leave with</dt><dd>{track.finish}</dd></div>
            </dl>
          </div>
          <div className={styles.path}>
            <div className={styles.sticky}><TrackScene track={track.id} scene={track.steps[step].scene} /></div>
            <ol ref={list} key={track.id}>
              <span ref={line} className={styles.line} aria-hidden="true" />
              {track.steps.map((item, i) => (
                <li key={item.title} data-index={i} data-on={i <= step} data-now={i === step}>
                  <span className={styles.when}>{item.when}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.handIn && <p className={styles.handIn}><strong>You hand in</strong> {item.handIn}</p>}
                </li>
              ))}
            </ol>
          </div>
          <p className={styles.source}>Based on the Fall 2026 workshops. The plan changes a little each semester.</p>
        </section>
      </Container>
    </div>
    </>
  );
}

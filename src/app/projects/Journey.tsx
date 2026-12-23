'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { tracks } from '@/data/tracks';
import styles from './projects.module.css';

export function Journey() {
  const [selected, setSelected] = useState(0);
  const top = useRef<HTMLDivElement>(null);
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

  const choose = (index: number, jump = false) => {
    setSelected(index);
    window.history.replaceState(null, '', `#${tracks[index].id}`);
    if (jump) top.current?.scrollIntoView();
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
            <strong>{item.name}</strong>
            <ArrowRight aria-hidden="true" />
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
        <section role="tabpanel" id="track-panel" aria-labelledby={`tab-${track.id}`} className={styles.panel}>
          <div>
            <h2>{track.short}</h2>
            <p>{track.summary}</p>
            <dl>
              {track.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
          <div className={styles.photo}>
            <Image key={track.photo.src} src={track.photo.src} alt={track.photo.alt} fill sizes="(max-width: 899px) 92vw, 600px" />
          </div>
        </section>
      </Container>
    </div>
    </>
  );
}

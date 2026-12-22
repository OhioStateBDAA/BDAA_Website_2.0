'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Container } from '../layout/Container';
import { TrackScene } from '../motion/TrackScene';
import { tracks } from '@/data/tracks';
import styles from './home.module.css';

export function TracksSection() {
  const [active, setActive] = useState(0);
  const [scene, setScene] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setScene(value => (value + 1) % 4), 2600);
    return () => clearInterval(timer);
  }, [active]);
  const show = (index: number) => { if (index !== active) { setActive(index); setScene(0); } };
  return (
    <section className={styles.tracks}>
      <Container>
        <h2 className={styles.title}>Four tracks. One finished project.</h2>
        <div className={styles.trackGrid}>
          <ul>
            {tracks.map((track, i) => (
              <li key={track.id} data-on={i === active}>
                <Link href={`/projects#${track.id}`} onPointerEnter={() => show(i)} onFocus={() => show(i)}>
                  <strong>{track.name}</strong>
                  <span><span>{track.short}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.sceneBox}><TrackScene track={tracks[active].id} scene={scene} /></div>
        </div>
      </Container>
    </section>
  );
}

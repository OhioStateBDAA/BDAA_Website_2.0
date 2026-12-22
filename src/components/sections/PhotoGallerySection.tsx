'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Container } from '../layout/Container';
import styles from './home.module.css';

// Three columns that drift at different speeds while the page scrolls.
const columns = [
  { drift: -70, photos: [
    { src: '/img/gallery/photo-1.jpg', width: 3612, height: 5418, alt: 'BDAA officers together on campus' },
    { src: '/img/gallery/photo-2.jpg', width: 4671, height: 3114, alt: 'BDAA officers goofing around in a group photo' },
  ] },
  { drift: 70, photos: [
    { src: '/img/gallery/photo-3.jpg', width: 6000, height: 4000, alt: 'BDAA members working together' },
    { src: '/img/gallery/photo-4.jpg', width: 6000, height: 4000, alt: 'Members after the Bank of America tech talk' },
    { src: '/img/gallery/photo-5.jpg', width: 5712, height: 4284, alt: 'Members around a table of food at an event' },
  ] },
  { drift: -120, photos: [
    { src: '/img/gallery/photo-6.jpg', width: 1994, height: 1324, alt: 'A member talking with a Bank of America representative' },
    { src: '/img/gallery/photo-7.jpg', width: 2048, height: 1365, alt: "BDAA receiving Ohio State's Student Organization Excellence Award" },
    { src: '/img/gallery/photo-8.jpg', width: 6000, height: 4000, alt: 'The BDAA table at the involvement fair' },
  ] },
];

export function PhotoGallerySection() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = grid.current;
    const wide = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    if (!element) return;
    let frame = 0;
    const place = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (box.top + box.height / 2 - innerHeight / 2) / innerHeight));
      Array.from(element.children).forEach((column, i) => {
        (column as HTMLElement).style.transform = wide.matches ? `translate3d(0,${progress * columns[i].drift}px,0)` : '';
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(place); };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);
  return (
    <section className={styles.gallery} id="photo-gallery">
      <Container>
        <h2 className={styles.title}>This is what it looks like</h2>
        <div ref={grid} className={styles.columns}>
          {columns.map((column, i) => (
            <div key={i}>
              {column.photos.map(photo => <Image key={photo.src} {...photo} alt={photo.alt} sizes="(max-width: 767px) 92vw, 400px" />)}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Container } from '../layout/Container';
import styles from './home.module.css';

// Three columns that drift at different speeds while the page scrolls.
const columns = [
  { drift: -40, photos: [
    { src: '/img/2026/gala-winners.jpg', width: 1800, height: 1200, alt: 'Spring 2026 Research Gala winners holding their certificates' },
    { src: '/img/2026/data-io-members.jpg', width: 1000, height: 1500, alt: 'Two students smiling at their laptops at Data I/O' },
  ] },
  { drift: 40, photos: [
    { src: '/img/2026/leadership-award.jpg', width: 1800, height: 1200, alt: 'BDAA officers with the 2026 Outstanding Student Organization Program Award' },
    { src: '/img/2026/guest-speaker.jpg', width: 1800, height: 879, alt: 'Members with a guest speaker after a meeting' },
    { src: '/img/2026/gala-visitors.jpg', width: 1500, height: 1010, alt: 'Visitors reading project posters at the Research Gala' },
  ] },
  { drift: -70, photos: [
    { src: '/img/2026/general-meeting.jpg', width: 1800, height: 871, alt: 'A full room at a general meeting' },
    { src: '/img/2026/social.jpg', width: 1800, height: 864, alt: 'Members getting ice cream together' },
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
        <h2 className={styles.title}>Photo Gallery</h2>
        <div ref={grid} className={styles.columns}>
          {columns.map((column, i) => (
            <div key={i}>
              {column.photos.map(photo => <Image key={photo.src} {...photo} alt={photo.alt} sizes="(max-width: 767px) 46vw, 400px" />)}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

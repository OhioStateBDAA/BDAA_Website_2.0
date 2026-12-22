'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../layout/Container';
import styles from './home.module.css';

const parts = [
  { title: 'Hear from the people doing it', text: 'Tech talks with engineers, analysts and data scientists. Ask them anything.', image: '/img/activities/tech-talks.jpg', alt: 'A guest speaker presenting to BDAA members' },
  { title: 'Build a project that’s yours', text: 'Pick a track, join the weekly workshops, and make something you can put on a resume.', image: '/img/gallery/photo-3.jpg', alt: 'Three BDAA members working together around a laptop', href: '/projects', link: 'Explore the tracks' },
  { title: 'Show it at the Research Gala', text: 'Every semester ends with posters, live demos, judges and awards.', image: '/img/activities/project-series.jpg', alt: 'Project posters at the Research Gala' },
  { title: 'Spend a day hacking', text: 'Data I/O gives your team one day, one dataset and a room full of people doing the same.', image: '/img/activities/hackathons.jpg', alt: 'A hand holding a Data I/O sticker with the BDAA mascot', href: '/data-io', link: 'See Data I/O' },
  { title: 'Meet who’s hiring', text: 'Talk with companies that recruit data and tech students at the career fair.', image: '/img/activities/career-fair.jpg', alt: 'BDAA members at the career fair' },
  { title: 'Make friends doing it', text: 'Food, socials and study nights. You don’t need to know anyone before you show up.', image: '/img/activities/social-events.jpg', alt: 'BDAA members eating together before a meeting' },
];

export function YearSection() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
    }, { rootMargin: '-49% 0px -49% 0px' });
    list.current?.querySelectorAll('li').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return (
    <section className={styles.year}>
      <Container>
        <div className={styles.yearGrid}>
          <div className={styles.frame}>
            {parts.map((part, i) => (
              <div key={part.title} className={styles.shot} data-on={i <= active} style={{ zIndex: i }}>
                <Image src={part.image} alt="" fill sizes="(max-width: 899px) 1px, 600px" />
              </div>
            ))}
          </div>
          <ol ref={list} className={styles.parts}>
            {parts.map((part, i) => (
              <li key={part.title} data-index={i} data-on={i === active}>
                <div className={styles.inlineShot}><Image src={part.image} alt={part.alt} fill sizes="(max-width: 899px) 92vw, 1px" /></div>
                <h2>{part.title}</h2>
                <p>{part.text}</p>
                {part.href && <Link href={part.href}>{part.link}</Link>}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

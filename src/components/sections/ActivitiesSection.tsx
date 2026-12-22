'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../layout/Container';
import styles from './home.module.css';

// A short menu. The details live on each linked page.
const activities = [
  { title: 'Project series', text: 'Choose a track and build a data project over a semester.', href: '/projects', image: '/img/gallery/photo-3.jpg' },
  { title: 'Data I/O', text: 'Our annual one-day hackathon, for teams of one to four.', href: '/data-io', image: '/img/activities/hackathons.jpg' },
  { title: 'Tech talks', text: 'Hear from professionals working in data and ask questions.', href: '/events', image: '/img/activities/tech-talks.jpg' },
  { title: 'Career fair', text: 'Meet companies hiring data and tech students.', href: '/events', image: '/img/activities/career-fair.jpg' },
  { title: 'Social events', text: 'Food, games and time to meet other members.', href: '/events', image: '/img/activities/social-events.jpg' },
];

export function ActivitiesSection() {
  const [active, setActive] = useState(0);
  return (
    <section className={styles.activities} id="activities">
      <Container>
        <h2 className={styles.title}>Activities</h2>
        <div className={styles.activityGrid}>
          <ul>
            {activities.map((item, i) => (
              <li key={item.title} data-on={i === active}>
                <Link href={item.href} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.frame} aria-hidden="true">
            {activities.map((item, i) => (
              <div key={item.title} className={styles.shot} data-on={i === active}>
                <Image src={item.image} alt="" fill sizes="(max-width: 899px) 1px, 620px" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

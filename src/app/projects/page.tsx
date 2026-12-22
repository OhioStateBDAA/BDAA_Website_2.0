'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Archivo } from 'next/font/google';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { notionHub, projectTracks } from '@/data/events';
import { socialLinks } from '@/data/socialLinks';
import { ClusterLab, NextWordLab, PriorityLab, TrendLab } from './TrackLabs';
import styles from './projects.module.css';

const display = Archivo({ subsets: ['latin'], weight: ['800'] });

const labs: Record<string, { Lab: () => React.JSX.Element; tryIt: string; why: string }> = {
  'data-science-analytics': {
    Lab: TrendLab,
    tryIt: 'Click the chart to add points and watch the line move.',
    why: 'This is linear regression. Add an outlier to see how much one bad row can change the answer.',
  },
  'prod-development': {
    Lab: PriorityLab,
    tryIt: 'Move the sliders to decide what a team should build first.',
    why: 'Product teams compare impact with effort before they write any code.',
  },
  'machine-learning': {
    Lab: ClusterLab,
    tryIt: 'Run a few rounds and watch the centers find the groups.',
    why: 'This is k-means clustering. Click the chart to add your own points, then run it again.',
  },
  'foundations-ai': {
    Lab: NextWordLab,
    tryIt: 'Pick the next word, one at a time.',
    why: 'Language models also predict what comes next. This tiny one only counts word pairs in the text you give it.',
  },
};

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const track = projectTracks[selected];
  const { Lab, tryIt, why } = labs[track.id];

  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (selected + move + projectTracks.length) % projectTracks.length;
    setSelected(next);
    document.getElementById(`tab-${projectTracks[next].id}`)?.focus();
  };

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-bd-background">
      <Navbar />
      <Container>
        <section className={styles.hero}>
          <h1 className={display.className}>Pick a track. Build something real.</h1>
          <p>The project series runs all semester and ends at the Research Gala. Try a small piece of each track here.</p>
        </section>

        <div className={styles.tabs} role="tablist" aria-label="Project tracks" onKeyDown={onKeyDown}>
          {projectTracks.map((item, i) => (
            <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-controls="track-panel"
              aria-selected={i === selected} tabIndex={i === selected ? 0 : -1} onClick={() => setSelected(i)}>
              {item.name}
            </button>
          ))}
        </div>

        <section className={styles.panel} role="tabpanel" id="track-panel" aria-labelledby={`tab-${track.id}`}>
          <div className={styles.about}>
            <h2>{track.name}</h2>
            <p>{track.description}</p>
            <p className={styles.try}>{tryIt}</p>
            <p>{why}</p>
          </div>
          <div className={styles.lab}><Lab key={track.id} /></div>
        </section>

        <section className={styles.cta}>
          <div>
            <h2>See what past teams built</h2>
            <p>Lecture slides, materials and student projects are in the Project Hub.</p>
          </div>
          <div>
            <a href={notionHub.url} target="_blank" rel="noopener noreferrer">Open the Project Hub</a>
            <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>
          </div>
        </section>
      </Container>
    </main>
  );
}

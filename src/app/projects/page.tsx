import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { notionHub } from '@/data/events';
import { socialLinks } from '@/data/socialLinks';
import { Journey } from './Journey';
import styles from './projects.module.css';

export const metadata: Metadata = {
  title: 'Project tracks | BDAA',
  description: 'Four BDAA project tracks: Data Science, Machine Learning, Product Development and Foundations of AI.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-clip bg-white">
      <PageHero title="Find your track" text="Four ways to spend a semester at BDAA. Learn it in workshops, build it with help, and present it at the Research Gala." />
      <Journey />
      <section className={styles.gala}>
        <Image src="/img/activities/project-series.jpg" alt="Students presenting project posters at the Research Gala" fill sizes="100vw" />
        <Container>
          <div>
            <h2>It all ends at the Research Gala</h2>
            <p>Posters, live demos and awards, in front of alumni, professionals and friends.</p>
            <div className={styles.actions}>
              <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>
              <a href={notionHub.url} target="_blank" rel="noopener noreferrer">See past work and slides</a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

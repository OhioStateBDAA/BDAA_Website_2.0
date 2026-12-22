import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { Streams } from '@/components/motion/Streams';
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
      <div className={styles.hero}>
        <Streams className={styles.streams} color="163,25,31" />
        <Navbar />
        <Container>
          <div className={styles.heroCopy}>
            <h1><span>Show up with nothing. </span><span>Leave with a project.</span></h1>
            <p>Every week you either learn something in a workshop or build with your track. At the end of the semester, you present at the Research Gala.</p>
          </div>
        </Container>
      </div>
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

import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { notionHub, regularMeetings } from '@/data/events';
import { socialLinks } from '@/data/socialLinks';
import { applicationUrl } from '@/data/tracks';
import { Journey } from './Journey';
import styles from './projects.module.css';

export const metadata: Metadata = {
  title: 'Project tracks',
  description: 'Four BDAA project tracks: Data Science, Machine Learning, Product Development and Foundations of AI.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-clip bg-white">
      <PageHero still title="Project series" text="Four semester-long tracks. Learn in weekly workshops, build a project with help from TAs and present it at the Research Gala." />
      <Journey />
      <section className={styles.join} id="join">
        <Container>
          <h2>How to join</h2>
          <dl>
            <div>
              <dt>Apply</dt>
              <dd>{applicationUrl
                ? <>Applications are open. <a href={applicationUrl} target="_blank" rel="noopener noreferrer">Apply now</a></>
                : <>Choose one track on a short application. Spring applications are not open yet. <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a> for updates.</>}</dd>
            </div>
            <div><dt>Attend</dt><dd>Workshops are {regularMeetings.projectSeries.day}s at {regularMeetings.projectSeries.time} during the semester. Presenting at the gala requires attending the workshops.</dd></div>
            <div><dt>Experience</dt><dd>All levels can apply. Each track above lists its level and tools.</dd></div>
          </dl>
        </Container>
      </section>
      <section className={styles.gala}>
        <Image src="/img/2026/gala-winners.jpg" alt="The spring 2026 Research Gala winners holding their certificates" fill sizes="100vw" />
        <Container>
          <div>
            <h2>Research Gala</h2>
            <p>Members present their projects with posters and live demos at the end of the semester.</p>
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

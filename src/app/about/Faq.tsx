import type { ReactNode } from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { regularMeetings } from '@/data/events';
import { socialLinks } from '@/data/socialLinks';
import styles from './about.module.css';

const { general, projectSeries } = regularMeetings;
const GroupMe = ({ children }: { children: ReactNode }) => <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">{children}</a>;

const questions: [string, ReactNode][] = [
  ['Who can join?', 'Any Ohio State student, in any major and any year. You don’t need experience with data or coding.'],
  ['How do I join?', <>Join the <GroupMe>GroupMe</GroupMe> and come to a general meeting.</>],
  ['When are meetings?', <>During the semester, general meetings are {general.day}s at {general.time} and project series workshops are {projectSeries.day}s at {projectSeries.time}. Talks, socials and other events are on the <Link href="/events">events page</Link>.</>],
  ['How do I join a project track?', <>Compare the four tracks and see how to apply on the <Link href="/projects#join">projects page</Link>.</>],
  ['What is Data I/O?', <>Our annual one-day data hackathon, for teams of one to four. There is a beginner track. <Link href="/data-io">Read about Data I/O</Link>.</>],
  ['How can my company work with BDAA?', <>Companies give tech talks, sponsor events and provide datasets. <Link href="/partners">See how to partner with us</Link>.</>],
];

export function Faq() {
  return (
    <Container>
      <section className={styles.faq} id="faq">
        <div>
          <h2>FAQ</h2>
          <p>Have another question? Email <a href="mailto:ohiostatebdaa@gmail.com">ohiostatebdaa@gmail.com</a>.</p>
        </div>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
    </Container>
  );
}

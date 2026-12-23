import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { DataGate } from '@/components/motion/DataGate';
import { MovingStrip } from '@/components/motion/MovingStrip';
import { socialLinks } from '@/data/socialLinks';
import { eventDateKey, formatEventDate } from '@/lib/eventDates';
import { fetchEventsFromAirtable } from '@/services/airtable';
import { SignupForm } from './SignupForm';
import styles from './data-io.module.css';

// Set NEXT_PUBLIC_DATA_IO_TALLY_URL (for example https://tally.so/r/abc123) to open signups.
// Until then visitors are pointed to the GroupMe. The form prototype is at /data-io?preview=1#signup.
const tallyId = process.env.NEXT_PUBLIC_DATA_IO_TALLY_URL?.match(/^https:\/\/tally\.so\/(?:r|embed)\/(\w+)/)?.[1];
const YEAR = '2027';

// The date, time and room come from the "Data I/O" row in the Airtable events table.
export const revalidate = 900;
async function getDetails() {
  const event = await fetchEventsFromAirtable()
    .then(events => events.find(item => item.title.trim() === 'Data I/O' && eventDateKey(item.date)?.startsWith(YEAR)))
    .catch(() => undefined);
  if (!event) return { when: `Spring ${YEAR}. Date to be announced.`, where: 'Ohio State, Columbus campus' };
  return {
    when: formatEventDate(event.date) + (event.time ? `, ${event.time.replace(/ /g, '\u00a0')}` : ''),
    where: event.location || 'Ohio State, Columbus campus',
  };
}

export const metadata: Metadata = {
  title: 'Data I/O 2027',
  description: 'Data I/O is BDAA’s one-day data hackathon at Ohio State, for teams of one to four.',
};

const links = [['about', 'About'], ['tracks', 'Tracks'], ['schedule', 'Schedule'], ['prizes', 'Prizes'], ['sponsors', 'Sponsors'], ['faq', 'FAQ']];

const lastYear = [
  { time: '9 AM', title: 'Check-in', text: 'Breakfast and team check-in.' },
  { time: 'All day', title: 'Project time', text: 'Teams analyze their dataset and build a project.' },
  { time: '7 PM', title: 'Presentations', text: 'Teams present their findings to the judges.' },
  { time: '9 PM', title: 'Awards', text: 'Winners are announced.' },
];

const prizes = [
  { name: '1st', text: 'Best overall' }, { name: '2nd', text: 'Runner-up' }, { name: '3rd', text: 'Third place' },
  { name: 'Best visualization', text: 'The clearest and most effective charts' }, { name: 'Best insights', text: 'The most useful findings from the data' },
];

const getQuestions = (when: string) => [
  ['Do I need a team?', 'No. Sign up alone and we’ll help you find one before the event. Teams have one to four people.'],
  ['Do I need hackathon experience?', 'No. The beginner track focuses on exploring and presenting data and does not require advanced modeling.'],
  ['What do teams make?', 'Each team analyzes a real dataset and presents its findings. Projects can be a dashboard, a model or a set of charts.'],
  ['When is it?', `${when.replace(/\.$/, '')}. Join the GroupMe for updates.`],
];

export default async function DataIOPage() {
  const { when, where } = await getDetails();
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.hero}>
        <DataGate className={styles.canvas} slashSelector="[data-slash]" chart={.46} />
        <nav className={styles.nav} aria-label="Data I/O">
          <Link href="/" className={styles.logo}><Image src="/BDAALogo.png" alt="BDAA home" width={110} height={44} /></Link>
          <div>{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        </nav>
        <div className={styles.poster}>
          <h1 aria-label="Data I/O"><span>Data</span><span className={styles.io} aria-hidden="true">I<i data-slash="" /><b>O</b></span></h1>
          <div className={styles.pitch} data-quiet="">
            <p>Ohio State’s annual data hackathon, hosted by BDAA.</p>
            <p className={styles.date}>{when}</p>
            <div className={styles.actions}>
              {tallyId ? <a href="#signup">Sign up</a> : <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>}
              <a href="#sponsors">Become a sponsor</a>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className={styles.about}>
        <Container>
          <p>A one-day event where student teams analyze a real dataset and present their findings to judges.</p>
          <dl className={styles.facts}>
            <div><dt>When</dt><dd>{when}</dd></div>
            <div><dt>Where</dt><dd>{where}</dd></div>
            <div><dt>Teams</dt><dd>One to four students. You can sign up alone.</dd></div>
            <div><dt>Experience</dt><dd>Beginner and advanced tracks</dd></div>
          </dl>
          <p className={styles.recap}>Data I/O 2026 had more than 270 registrations and 45 projects. <a href="https://medium.com/@ohiostatebdaa/data-i-o-2026-celebrating-innovation-in-data-science-df8f05951b97" target="_blank" rel="noopener noreferrer">Read the recap</a></p>
        </Container>
        <MovingStrip speed={60} gap={16} className={styles.photos}>
          {[
            ['/img/2026/data-io-kickoff.jpg', 'A full room at the start of Data I/O 2026'],
            ['/img/2026/data-io-team.jpg', 'A team studying a map of campus on their laptops'],
            ['/img/2026/data-io-winners.jpg', 'Data I/O 2026 winners holding their certificates'],
            ['/img/gallery/photo-3.jpg', 'Three students working around a laptop'],
            ['/img/activities/hackathons.jpg', 'A hand holding a Data I/O sticker'],
            ['/img/gallery/photo-5.jpg', 'Students getting breakfast before Data I/O 2026'],
          ].map(([src, alt]) => <Image key={src} src={src} alt={alt} width={1200} height={800} sizes="560px" />)}
        </MovingStrip>
      </section>

      <section id="tracks" className={styles.tracks}>
        <h2 className="sr-only">Tracks</h2>
        <article>
          <h3>Beginner</h3>
          <p>Explore a dataset, build charts and explain what you found. No machine learning experience needed.</p>
          <p className={styles.past}><strong>Last year:</strong> housing prices across New York City</p>
        </article>
        <article>
          <h3>Advanced</h3>
          <p>Combine datasets, build a model and support your recommendation with clear methods.</p>
          <p className={styles.past}><strong>Last year:</strong> how weather drives a building’s energy use</p>
        </article>
      </section>

      <section id="schedule" className={styles.schedule}>
        <Container>
          <h2>Schedule</h2>
          <ol>
            {lastYear.map(item => (
              <li key={item.time}><span>{item.time}</span><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ol>
          <p className={styles.small}>This is the 2026 schedule. The 2027 schedule will be posted closer to the event.</p>
        </Container>
      </section>

      <section id="prizes" className={styles.prizes}>
        <Container>
          <h2>Prizes</h2>
          <ul>{prizes.map(prize => <li key={prize.name}><strong>{prize.name}</strong><span>{prize.text}</span></li>)}</ul>
        </Container>
      </section>

      <section id="sponsors" className={styles.sponsors}>
        <Container>
          <h2>Sponsor Data I/O</h2>
          <p>Sponsors can provide a challenge, mentor teams, judge projects and meet students. The 2027 sponsors will be listed here.</p>
          <a href="mailto:ohiostatebdaa@gmail.com?subject=Data%20I%2FO%202027%20sponsorship">Contact us about sponsoring</a>
        </Container>
      </section>

      <section id="faq" className={styles.faq}>
        <Container>
          <h2>FAQ</h2>
          <div>{getQuestions(when).map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </Container>
      </section>

      <section id="signup" className={styles.signup}>
        <Container>
          {tallyId ? (
            <div className={styles.form}>
              <iframe className={styles.tally} src={`https://tally.so/embed/${tallyId}?alignLeft=1&hideTitle=1&transparentBackground=1`} title="Data I/O signup form" />
              <p>Form not loading? <a href={`https://tally.so/r/${tallyId}`} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.</p>
            </div>
          ) : <SignupForm groupMe={socialLinks.groupMe} />}
        </Container>
      </section>
    </main>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { DataGate } from '@/components/motion/DataGate';
import { MovingStrip } from '@/components/motion/MovingStrip';
import { socialLinks } from '@/data/socialLinks';
import { Scoring } from './Scoring';
import { SignupForm } from './SignupForm';
import styles from './data-io.module.css';

// Set NEXT_PUBLIC_DATA_IO_TALLY_URL (for example https://tally.so/r/abc123) to open signups.
// Until then visitors are pointed to the GroupMe. The form prototype is at /data-io?preview=1#signup.
const tallyId = process.env.NEXT_PUBLIC_DATA_IO_TALLY_URL?.match(/^https:\/\/tally\.so\/(?:r|embed)\/(\w+)/)?.[1];
const DATE = 'Spring 2027. Date coming soon.';

export const metadata: Metadata = {
  title: 'Data I/O 2027 | BDAA',
  description: 'Data I/O is BDAA’s one-day data hackathon at Ohio State, for teams of one to four.',
};

const links = [['about', 'About'], ['tracks', 'Tracks'], ['schedule', 'Schedule'], ['prizes', 'Prizes'], ['sponsors', 'Sponsors'], ['faq', 'FAQ']];

const lastYear = [
  { time: '9 AM', title: 'Doors open', text: 'Check in, eat breakfast, find your team.' },
  { time: 'All day', title: 'Hack', text: 'Dig into your dataset and build.' },
  { time: '7 PM', title: 'Show the judges', text: 'Present what you found.' },
  { time: '9 PM', title: 'Awards', text: 'Winners, photos, sleep.' },
];

const prizes = [
  { name: '1st', text: 'Best overall' }, { name: '2nd', text: 'Runner-up' }, { name: '3rd', text: 'Third place' },
  { name: 'Best visualization', text: 'The clearest, most striking chart' }, { name: 'Best insights', text: 'The takeaway nobody else saw' },
];

const questions = [
  ['Do I need a team?', 'No. Sign up alone and we’ll help you find one before the event. Teams have one to four people.'],
  ['I’ve never done a hackathon. Can I come?', 'Yes. The beginner track is about exploring data and telling its story, not advanced modeling.'],
  ['What do we actually make?', 'You get a real dataset, find something worth saying, and present it. That could be a dashboard, a model or a really good set of charts.'],
  ['When is it?', 'We’re still setting the date for spring 2027. Join the GroupMe and you’ll hear first.'],
];

export default function DataIOPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.hero}>
        <DataGate className={styles.canvas} slashSelector="[data-slash]" chart={.46} />
        <nav className={styles.nav} aria-label="Data I/O">
          <Link href="/" className={styles.logo}><Image src="/BDAALogo.png" alt="BDAA home" width={110} height={44} /></Link>
          <div>{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        </nav>
        <div className={styles.poster}>
          <h1 aria-label="Data I/O"><span>Data</span><span className={styles.io} aria-hidden="true">I<i data-slash="" />O</span></h1>
          <div className={styles.pitch} data-quiet="">
            <p>Ohio State’s data hackathon. Bring in a mess. Walk out with an answer.</p>
            <p className={styles.date}>{DATE}</p>
            <div className={styles.actions}>
              {tallyId ? <a href="#signup">Sign up</a> : <a href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Get told when signups open</a>}
              <a href="#sponsors">Sponsor it</a>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className={styles.about}>
        <Container>
          <p>One day. One dataset. <br />A team of up to four. <br />Find something true and make people care about it.</p>
        </Container>
        <MovingStrip speed={60} gap={16} className={styles.photos}>
          {[
            ['/img/events/dataio.JPG', 'A full room of students working at Data I/O 2025'],
            ['/img/activities/hackathons.jpg', 'A hand holding a Data I/O sticker'],
            ['/img/gallery/photo-3.jpg', 'Three students working around a laptop'],
            ['/img/gallery/photo-5.jpg', 'Students gathered around tables of food'],
            ['/img/activities/social-events.jpg', 'Students smiling with laptops open'],
          ].map(([src, alt]) => <Image key={src} src={src} alt={alt} width={1200} height={800} sizes="560px" />)}
        </MovingStrip>
      </section>

      <section id="tracks" className={styles.tracks}>
        <h2 className="sr-only">Tracks</h2>
        <article>
          <h3>Beginner</h3>
          <p>Explore the data. Chart it. Tell us what’s going on. You don’t need to know machine learning.</p>
          <p className={styles.past}><strong>Last year:</strong> housing prices across New York City</p>
        </article>
        <article>
          <h3>Advanced</h3>
          <p>Combine datasets, build a model, and back up your recommendation with solid method.</p>
          <p className={styles.past}><strong>Last year:</strong> how weather drives a building’s energy use</p>
        </article>
      </section>

      <section id="schedule" className={styles.schedule}>
        <Container>
          <h2>How the day goes</h2>
          <ol>
            {lastYear.map(item => (
              <li key={item.time}><span>{item.time}</span><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ol>
          <p className={styles.small}>This is the 2026 schedule. We’ll post 2027 once the date is set.</p>
        </Container>
      </section>

      <section id="prizes" className={styles.prizes}>
        <Container>
          <h2>Five ways to win</h2>
          <ul>{prizes.map(prize => <li key={prize.name}><strong>{prize.name}</strong><span>{prize.text}</span></li>)}</ul>
          <Scoring />
        </Container>
      </section>

      <section id="sponsors" className={styles.sponsors}>
        <Container>
          <h2>Put your data in front of Ohio State</h2>
          <p>Sponsors bring a challenge, mentor teams, judge, and meet students before anyone else does. The 2027 lineup is coming soon.</p>
          <a href="mailto:info@bdaa-osu.edu?subject=Data%20I%2FO%202027%20sponsorship">Talk to us about sponsoring</a>
        </Container>
      </section>

      <section id="faq" className={styles.faq}>
        <Container>
          <h2>Questions</h2>
          <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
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

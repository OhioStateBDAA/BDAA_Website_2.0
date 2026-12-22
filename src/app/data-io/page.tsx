import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { DataField } from './DataField';
import { SignupForm } from './SignupForm';
import styles from './data-io.module.css';

const display = Archivo({ subsets: ['latin'], weight: ['800'] });

// Set NEXT_PUBLIC_DATA_IO_TALLY_URL (for example https://tally.so/r/abc123) to open signups.
// Until then the page shows a prototype form that saves nothing.
const tallyId = process.env.NEXT_PUBLIC_DATA_IO_TALLY_URL?.match(/^https:\/\/tally\.so\/(?:r|embed)\/(\w+)/)?.[1];

export const metadata: Metadata = {
  title: 'Data I/O | BDAA',
  robots: tallyId ? undefined : { index: false, follow: false },
};

export default function DataIOPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-bd-background">
      {!tallyId && <p className={styles.prototype}>Prototype. Signups are not open, and nothing you enter is saved or sent.</p>}
      <div className={styles.hero}>
        <DataField />
        <Navbar />
        <Container>
          <div className={styles.heroCopy}>
            <h1 className={display.className}>Data I/O</h1>
            <p>One day, one dataset, and a team of up to four. Find something worth saying and show it to the judges.</p>
            <a href="#signup">Sign up</a>
            <p className={styles.when}>2027 date and location coming soon</p>
          </div>
        </Container>
      </div>
      <Container>
        <div className={styles.body}>
          <section className={styles.facts} aria-label="About the event">
            <h2>What to know</h2>
            <dl>
              <div><dt>No team yet?</dt><dd>Sign up alone and we&apos;ll help you find one.</dd></div>
              <div><dt>New to data?</dt><dd>The beginner track is about exploring data and telling its story.</dd></div>
              <div><dt>Done this before?</dt><dd>The advanced track goes further into modeling and method.</dd></div>
              <div><dt>How it&apos;s judged</dt><dd>Exploration, analysis, insight, visuals, technical work, creativity and presentation.</dd></div>
            </dl>
          </section>
          {tallyId ? (
            <section className={styles.form} id="signup">
              <iframe className={styles.tally} src={`https://tally.so/embed/${tallyId}?alignLeft=1&hideTitle=1&transparentBackground=1`} title="Data I/O signup form" />
              <p>Form not loading? <a href={`https://tally.so/r/${tallyId}`} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.</p>
            </section>
          ) : <SignupForm />}
        </div>
      </Container>
    </main>
  );
}

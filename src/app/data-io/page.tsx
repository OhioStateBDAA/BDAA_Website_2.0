import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { DataField } from './DataField';
import { SignupForm } from './SignupForm';
import styles from './data-io.module.css';

const display = Archivo({ subsets: ['latin'], weight: ['800'] });

// Prototype: keep it out of search and unlinked until the E-Board approves it.
export const metadata: Metadata = { title: 'Data I/O signup (prototype) | BDAA', robots: { index: false, follow: false } };

export default function DataIOPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-bd-background">
      <p className={styles.prototype}>Prototype. Signups are not open, and nothing you enter is saved or sent.</p>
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
          <SignupForm />
        </div>
      </Container>
    </main>
  );
}

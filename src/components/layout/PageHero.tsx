import type { ReactNode } from 'react';
import { Streams } from '../motion/Streams';
import { Container } from './Container';
import { Navbar } from './Navbar';
import styles from './page-hero.module.css';

/** The opening of every inside page: big heading over the moving lines. `still` leaves the lines out. */
export function PageHero({ title, text, still, children }: { title: string; text?: string; still?: boolean; children?: ReactNode }) {
  return (
    <div className={styles.hero}>
      {!still && <Streams className={styles.streams} color="179,19,43" />}
      <Navbar />
      <Container>
        <div className={styles.copy}>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
          {children}
        </div>
      </Container>
    </div>
  );
}

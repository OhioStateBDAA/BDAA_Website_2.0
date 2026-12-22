import Link from 'next/link';
import { Container } from '../layout/Container';
import { MascotGuide } from '../mascot/MascotGuide';
import { DataGate } from '../motion/DataGate';
import editorial from './HomeEditorial.module.css';
import styles from './home.module.css';

export function DataIOFeature() {
  return (
    <section aria-labelledby="data-io-title" id="data-io" className={styles.dataio}>
      <Container>
        <div className={editorial.runway} data-mascot-lane>
          <div className={editorial.dock}><MascotGuide /></div>
        </div>
      </Container>
      <div className={styles.gate}>
        <DataGate className={styles.gateCanvas} slash={.56} chart={.72} />
        <Container>
          <div className={styles.gateCopy}>
            <h2 id="data-io-title">Data I/O</h2>
            <p data-quiet="">Messy data in. Something worth showing out. BDAA’s one-day hackathon, for teams of one to four.</p>
            <Link className={styles.solid} href="/data-io">See the hackathon</Link>
          </div>
        </Container>
      </div>
    </section>
  );
}

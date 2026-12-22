'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container } from '../layout/Container';
import { MascotGuide } from '../mascot/MascotGuide';
import { MovingStrip } from '../motion/MovingStrip';
import { companies } from '@/data/companies';
import editorial from './HomeEditorial.module.css';
import styles from './home.module.css';

function Company({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.company}>
      {!failed && <Image src={logo} alt="" width={44} height={44} unoptimized onError={() => setFailed(true)} />}
      <span>{name}</span>
    </div>
  );
}

const half = Math.ceil(companies.length / 2);

export function AlumniSection() {
  return (
    <>
    <Container>
      <div className={`${editorial.runway} ${styles.lane}`} data-mascot-lane>
        <div className={editorial.dock}><MascotGuide /></div>
      </div>
    </Container>
    <section className={styles.alumni} id="alumni">
      <Container><h2 className={styles.title}>Where our alumni work</h2></Container>
      <MovingStrip speed={42} gap={14}>{companies.slice(0, half).map(c => <Company key={c.name} {...c} />)}</MovingStrip>
      <MovingStrip speed={-42} gap={14}>{companies.slice(half).map(c => <Company key={c.name} {...c} />)}</MovingStrip>
    </section>
    </>
  );
}

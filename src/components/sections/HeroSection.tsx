import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../layout/Container';
import { AnimatedTagline } from '../ui/AnimatedTagline';
import { MovingStrip } from '../motion/MovingStrip';
import { Streams } from '../motion/Streams';
import { socialLinks } from '../../data/socialLinks';
import heroImage from '../../../public/group-photo.jpg';
import guysImage from '../../../public/img/group-guys.jpg';
import girlsImage from '../../../public/img/group-girls.jpg';
import fairImage from '../../../public/img/gallery/photo-8.jpg';
import styles from './home.module.css';

const photos = [
  { src: '/img/2026/workshop.jpg', alt: 'A BDAA workshop in a full lecture hall' },
  { src: '/img/2026/data-io-winners.jpg', alt: 'Data I/O 2026 winners holding their certificates' },
  { src: heroImage, alt: 'BDAA officers together on campus' },
  { src: '/img/2026/gala-winners.jpg', alt: 'Spring 2026 Research Gala winners' },
  { src: '/img/2026/data-io-team.jpg', alt: 'A team working on laptops at Data I/O' },
  { src: guysImage, alt: 'BDAA officers at a campus gathering' },
  { src: '/img/2026/leadership-award.jpg', alt: 'BDAA officers with an Ohio State Student Life Leadership Award' },
  { src: girlsImage, alt: 'BDAA officers at an organization event' },
  { src: fairImage, alt: 'The BDAA table at the involvement fair' },
];

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <Streams className={styles.streams} />
      <Container size="contained">
        <div className={styles.heroCopy}>
          <h1><AnimatedTagline highlightClassName="" /></h1>
          <p>Big Data and Analytics Association. 900+ members learning, building and presenting real data projects.</p>
          <div className={styles.actions}>
            <a className={styles.solid} href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>
            <Link className={styles.ghost} href="/projects">See the project tracks</Link>
          </div>
        </div>
      </Container>
      <MovingStrip className={styles.photos} speed={55} gap={16}>
        {photos.map((photo, i) => (
          <Image key={photo.alt} src={photo.src} width={typeof photo.src === 'string' ? 1800 : undefined} height={typeof photo.src === 'string' ? 1200 : undefined} alt={photo.alt} sizes="520px" loading={i < 3 ? 'eager' : 'lazy'} />
        ))}
      </MovingStrip>
    </section>
  );
}

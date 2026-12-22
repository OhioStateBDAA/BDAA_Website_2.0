import Image from 'next/image';
import { regularMeetings } from '@/data/events';
import { socialLinks } from '@/data/socialLinks';
import { Container } from '../layout/Container';
import styles from './home.module.css';

export function SocialFeedSection() {
  const { day, time } = regularMeetings.general;
  return (
    <section className={styles.community}>
      <Image src="/img/community/IceCreamSocial.jpeg" alt="BDAA members at the community ice cream social" fill sizes="100vw" />
      <Container>
        <div className={styles.communityCopy}>
          <h2>Join our community</h2>
          <p>General meetings are {day}s at {time}. Any major, any year, no experience needed.</p>
          <div className={styles.actions}>
            <a className={styles.solid} href={socialLinks.groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>
            <a className={styles.ghost} href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">Follow us on Instagram</a>
          </div>
        </div>
      </Container>
    </section>
  );
}

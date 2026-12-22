import Image from 'next/image'
import { MovingStrip } from '../motion/MovingStrip'
import styles from './home.module.css'

interface Sponsor {
  id: string
  name: string
  logo: string
  website?: string
}

const SPONSORS: Sponsor[] = [
  { 
    id: 'accenture', 
    name: 'Accenture', 
    logo: '/sponsors/logos/accenture.png',
    website: 'https://www.accenture.com'
  },
  { 
    id: 'aws', 
    name: 'Amazon Web Services', 
    logo: '/sponsors/logos/aws-color.svg',
    website: 'https://aws.amazon.com'
  },
  { 
    id: 'ernst-young', 
    name: 'Ernst & Young', 
    logo: '/sponsors/logos/ernst-young.svg',
    website: 'https://www.ey.com'
  },
  { 
    id: 'fifth-third-bank', 
    name: 'Fifth Third Bank', 
    logo: '/sponsors/logos/fifth-third-bank.svg',
    website: 'https://www.53.com'
  },
  { 
    id: 'honda', 
    name: 'Honda', 
    logo: '/sponsors/logos/honda.png',
    website: 'https://www.honda.com'
  },
  { 
    id: 'osu', 
    name: 'The Ohio State University', 
    logo: '/sponsors/logos/osulogo.png',
    website: 'https://www.osu.edu'
  },
]

// Repeated so the strip is wider than any screen.
const strip = [...SPONSORS, ...SPONSORS]

export function SponsorsCarousel() {
  return (
    <section className={styles.sponsors} aria-labelledby="sponsors-title">
      <h2 id="sponsors-title">Our sponsors and partners</h2>
      <MovingStrip speed={38} gap={72}>
        {strip.map((sponsor, i) => (
          <a key={i} href={sponsor.website} target="_blank" rel="noopener noreferrer"
            aria-hidden={i >= SPONSORS.length || undefined} tabIndex={i >= SPONSORS.length ? -1 : undefined}>
            <Image src={sponsor.logo} alt={sponsor.name} fill sizes="160px" />
          </a>
        ))}
      </MovingStrip>
    </section>
  )
}

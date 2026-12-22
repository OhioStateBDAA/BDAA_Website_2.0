import { siteUrl } from '@/data/site';
import styles from './calendar-links.module.css';

const feed = `${siteUrl.replace(/^https?/, 'webcal')}/calendar.ics`;

export const addToCalendarUrl = (eventId: string) => `/calendar.ics?event=${encodeURIComponent(eventId)}`;

/** Subscribing keeps a personal calendar in sync when events are added or moved in Airtable. */
export function CalendarLinks() {
  return (
    <p className={styles.links}>
      Get every event in your calendar:{' '}
      <a href={`https://calendar.google.com/calendar/r?cid=${encodeURIComponent(feed)}`} target="_blank" rel="noopener noreferrer">Google</a>
      {' '}or <a href={feed}>Apple and Outlook</a>
    </p>
  );
}

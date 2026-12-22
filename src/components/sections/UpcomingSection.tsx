'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { regularMeetings } from '@/data/events';
import { eventDateKey, formatEventDate } from '@/lib/eventDates';
import { prepareEvents } from '@/lib/eventList';
import type { Event } from '@/types/events';
import { CalendarLinks, addToCalendarUrl } from '../events/CalendarLinks';
import { Container } from '../layout/Container';
import styles from './home.module.css';

const SHOWN = 3;

function EventRow({ event }: { event: Event }) {
  const day = eventDateKey(event.date);
  const details = [day && new Date(day).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }), event.time, event.location];
  return (
    <li className={styles.event}>
      {day ? (
        <time dateTime={day} aria-label={formatEventDate(event.date)}>
          {new Date(day).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}
          <strong>{Number(day.slice(-2))}</strong>
        </time>
      ) : <span className={styles.tba}>Date TBA</span>}
      <div>
        <h3>{event.title}</h3>
        {day && <p>{details.filter(Boolean).join(', ')}</p>}
      </div>
      {day && <a href={addToCalendarUrl(event.id)} aria-label={`Add ${event.title} to calendar`}>Add to calendar</a>}
    </li>
  );
}

export function UpcomingSection() {
  const [events, setEvents] = useState<Event[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/events', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error(); return response.json(); })
      .then((all: Event[]) => {
        const { upcoming, undated } = prepareEvents(all, new Date());
        setEvents([...upcoming, ...undated].slice(0, SHOWN));
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  const { general, projectSeries } = regularMeetings;
  return (
    <section className={styles.upcoming} id="upcoming">
      <Container>
        <div className={styles.upcomingGrid}>
          <div>
            <h2 className={styles.title}>Upcoming events</h2>
            <div className={styles.meetings}>
              <h3>Weekly during the semester</h3>
              <dl>
                <div><dt>General meeting</dt><dd>{general.day}s, {general.time}</dd></div>
                <div><dt>Project series</dt><dd>{projectSeries.day}s, {projectSeries.time}</dd></div>
              </dl>
            </div>
            <Link className={styles.more} href="/events">See all events</Link>
          </div>
          <div className={styles.eventList}>
            {failed && <p className={styles.eventNote}>Events couldn’t load. Try the events page or check the GroupMe.</p>}
            {!failed && !events && <p className={styles.eventNote} role="status">Loading events…</p>}
            {events?.length === 0 && <p className={styles.eventNote}>No events are scheduled right now. Join the GroupMe for updates.</p>}
            {!!events?.length && <><ul>{events.map(event => <EventRow key={event.id} event={event} />)}</ul><CalendarLinks /></>}
          </div>
        </div>
      </Container>
    </section>
  );
}

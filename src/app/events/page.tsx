'use client'

import React, { useState, useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { regularMeetings, projectTracks, notionHub } from '@/data/events';
import { Event } from '@/types/events';

import { Archivo } from 'next/font/google';
import { ArrowDownRight, ArrowLeft, ArrowRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { groupEvents, eventDateKey, formatEventDate } from '@/lib/eventDates';
import { Flow } from './Flow';
import styles from './events.module.css';

const display = Archivo({ subsets: ['latin'], weight: ['800'] });

// Airtable also maps unknown types to "meeting". Preserve one-off events.
function isWeekly(event: Event) {
  return event.type === 'meeting' &&
    /^(?:bdaa\s+)?(?:weekly\s+)?(?:general(?: body)?|project(?: series)?) meetings?$/i.test(event.title.trim());
}

function TimelineItem({ event }: { event: Event }) {
  const day = eventDateKey(event.date);
  const registration = event.registrationLink?.trim();
  return (
    <article data-event-row="" className={styles.item}>
      <div className={styles.date}>
        {day ? <time dateTime={day} aria-label={formatEventDate(event.date)}>
          <strong>{day.slice(-2)}</strong>
          {new Date(day).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })} {day.slice(0,4)}
        </time> : 'TBA'}
      </div>
      <div className={styles.info}>
        <span className={styles.label}>{event.type.replace('-', ' ')}</span>
        <h3>{event.title}</h3>
        <p>{[event.time, event.location].filter(Boolean).join(' · ')}</p>
        {event.description && <details>
          <summary>Event details</summary>
          <p>{event.description}</p>
        </details>}
        {registration && /^https?:\/\//i.test(registration) &&
          <a href={registration} target="_blank" rel="noopener noreferrer">Register ↗</a>}
      </div>
    </article>
  );
}

function Archive({ events }: { events: Event[] }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false });
  const [enabled, setEnabled] = useState([false, false]);
  useEffect(() => {
    if (!api) return;
    const sync = () => setEnabled([api.canScrollPrev(), api.canScrollNext()]);
    sync();
    api.on('select', sync).on('reInit', sync);
    return () => { api.off('select', sync).off('reInit', sync); };
  }, [api]);
  return (
    <section className={styles.archive} aria-label="Past events">
      <div className={styles.controls}>
        <h2>Past events</h2>
        <button aria-label="Previous past event" disabled={!enabled[0]}
          onClick={() => api?.scrollPrev(window.matchMedia('(prefers-reduced-motion: reduce)').matches)}><ArrowLeft size={19}/></button>
        <button aria-label="Next past event" disabled={!enabled[1]}
          onClick={() => api?.scrollNext(window.matchMedia('(prefers-reduced-motion: reduce)').matches)}><ArrowRight size={19}/></button>
      </div>
      <div ref={ref} className={styles.viewport}>
        <div className={styles.track}>
          {events.map(event => <article key={event.id}>
            <span className={styles.label}>{formatEventDate(event.date)}</span>
            <h3>{event.title}</h3>
            <p>{event.type.replace('-', ' ')}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState<ReturnType<typeof groupEvents>>({
    upcoming: [], past: [], undated: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadEvents = async () => {
      try {
        const response = await fetch('/api/events', { signal: controller.signal });
        if (!response.ok) throw new Error('Unable to load events. Please try again.');
        const airtableEvents: Event[] = await response.json();
        if (!Array.isArray(airtableEvents)) throw new Error('Invalid events response');
        if (!controller.signal.aborted) setEvents(groupEvents(airtableEvents.filter(event => !isWeekly(event)), new Date()));
      } catch {
        if (!controller.signal.aborted) setError('Unable to load events. Please try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void loadEvents();
    return () => controller.abort();
  }, [attempt]);

  const retry = () => {
    setLoading(true);
    setError(null);
    setAttempt(value => value + 1);
  };

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-white text-black">
      <Navbar />
      <div className={styles.page}>
        <Flow />
        <Container>
          <section className={styles.hero}>
            <span className={styles.label}>BDAA / Events</span>
            <h1 className={display.className}>What’s<br/>coming <u>up.</u></h1>
            <p>Workshops, conversations, and connections for Ohio State’s data community.</p>
            <a href="#weekly">See what’s next <ArrowDownRight size={18}/></a>
          </section>
          <section className={styles.weekly} id="weekly">
            <h2>Weekly meetings</h2>
            <div>
              <article><h3>General meeting</h3>{regularMeetings.general.day}s at {regularMeetings.general.time}</article>
              <article><h3>Project meeting</h3>{regularMeetings.projectSeries.day}s at {regularMeetings.projectSeries.time}</article>
            </div>
          </section>
          <section className={styles.schedule}>
            <h2>Special events</h2>
            <div>
              {loading && <p role="status">Loading events…</p>}
              {error && <p role="alert">{error} <button onClick={retry}>Retry</button></p>}
              {!loading && !error && <>
                {!events.upcoming.length && <p>No upcoming events scheduled.</p>}
                {events.upcoming.map(event => <TimelineItem key={event.id} event={event}/>)}
                {!!events.undated.length && <h3>Dates to be announced</h3>}
                {events.undated.map(event => <TimelineItem key={event.id} event={event}/>)}
              </>}
            </div>
          </section>
          {!!events.past.length && <Archive events={events.past}/>}
          <details className={styles.resources}>
            <summary>Project series archive</summary>
            {projectTracks.map(track => <article key={track.id}>
              <h3>{track.name}</h3><p>{track.description}</p>
            </article>)}
            <a href={notionHub.url}>{notionHub.title} ↗</a>
          </details>
        </Container>
      </div>
    </main>
  );
}

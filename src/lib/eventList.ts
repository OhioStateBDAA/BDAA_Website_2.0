import type { Event } from '@/types/events';
import { groupEvents } from './eventDates';

export type GroupedEvents = ReturnType<typeof groupEvents>;

// Airtable also maps unknown types to "meeting". Preserve one-off events.
function isWeekly(event: Event) {
  return event.type === 'meeting' &&
    /^(?:bdaa\s+)?(?:weekly\s+)?(?:general(?: body)?|project(?: series)?) meetings?$/i.test(event.title.trim());
}

/** One-off events. Weekly meetings are listed separately. */
export function publicEvents(events: Event[]): Event[] {
  return events.filter(event => !isWeekly(event));
}

export function prepareEvents(events: Event[], now: Date): GroupedEvents {
  return groupEvents(publicEvents(events), now);
}

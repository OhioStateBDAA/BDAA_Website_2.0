import type { Event } from '@/types/events';
import { eventDateKey } from './eventDates';

const campus = 'America/New_York';

/** Every clock time in a value such as "7:30 PM" or "9 AM - 5 PM", in minutes after midnight. */
export function clockTimes(value: string): number[] {
  return [...value.matchAll(/\b(1[0-2]|0?[1-9])(?::([0-5]\d))?\s*([ap])\.?m\b/gi)]
    .map(([, hour, minute, half]) => (Number(hour) % 12 + (half.toLowerCase() === 'p' ? 12 : 0)) * 60 + Number(minute ?? 0));
}

/** A campus wall-clock time as the UTC instant it falls on, including across DST. */
export function campusInstant(day: string, minutes: number): Date {
  const wall = Date.parse(`${day}T00:00:00Z`) + minutes * 60000;
  const offsetAt = (instant: number) => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: campus, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(new Date(instant)).map(part => [part.type, Number(part.value)]));
    return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute) - instant;
  };
  const guess = wall - offsetAt(wall);
  return new Date(wall - offsetAt(guess));
}

const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '');
const escape = (text: string) => text.trim().replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');

// Lines may be at most 75 bytes; longer ones continue after a line break and a space.
function fold(line: string): string {
  const out: string[] = [];
  let current = '';
  let size = 0;
  for (const char of line) {
    const bytes = new TextEncoder().encode(char).length;
    if (size + bytes > 74) { out.push(current); current = ' '; size = 1; }
    current += char;
    size += bytes;
  }
  return [...out, current].join('\r\n');
}

/** An iCalendar file. Events without a valid date are left out; events without a time are all-day. */
export function buildCalendar(events: Event[], siteUrl: string, now: Date): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BDAA//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:BDAA events', `X-WR-TIMEZONE:${campus}`, 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H'];
  for (const event of events) {
    const day = eventDateKey(event.date);
    if (!day) continue;
    const [start, end] = clockTimes(event.time);
    lines.push('BEGIN:VEVENT', `UID:${event.id}@bdaaosu.org`, `DTSTAMP:${stamp(now)}`);
    if (start === undefined) lines.push(`DTSTART;VALUE=DATE:${day.replace(/-/g, '')}`);
    else {
      lines.push(`DTSTART:${stamp(campusInstant(day, start))}`);
      // Airtable usually has only a start time. Assume an hour, except for hackathons and competitions.
      const finish = end !== undefined && end > start ? end : event.type === 'competition' ? null : start + 60;
      if (finish) lines.push(`DTEND:${stamp(campusInstant(day, finish))}`);
    }
    lines.push(`SUMMARY:${escape(event.title)}`);
    if (event.location.trim()) lines.push(`LOCATION:${escape(event.location)}`);
    if (event.description.trim()) lines.push(`DESCRIPTION:${escape(event.description)}`);
    lines.push(`URL:${siteUrl}/events`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

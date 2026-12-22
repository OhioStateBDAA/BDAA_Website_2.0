import { siteUrl } from '@/data/site';
import { buildCalendar } from '@/lib/calendar';
import { eventDateKey } from '@/lib/eventDates';
import { publicEvents } from '@/lib/eventList';
import { fetchEventsFromAirtable } from '@/services/airtable';

// /calendar.ics is the full calendar people subscribe to. /calendar.ics?event=ID is one event.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('event');
  try {
    let events = publicEvents(await fetchEventsFromAirtable());
    if (id) {
      events = events.filter(event => event.id === id && eventDateKey(event.date));
      if (!events.length) return new Response('Event not found.', { status: 404 });
    }
    return new Response(buildCalendar(events, siteUrl, new Date()), {
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `${id ? 'attachment' : 'inline'}; filename="bdaa-${id ? 'event' : 'events'}.ics"`,
        'Cache-Control': 'public, max-age=0, s-maxage=900, stale-while-revalidate=3600',
      },
    });
  } catch {
    return new Response('The calendar is unavailable. Please try again later.', { status: 503 });
  }
}

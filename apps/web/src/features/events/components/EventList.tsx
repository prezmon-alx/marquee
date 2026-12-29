import { useEvents } from '../hooks/useEvents';
import { EventCard } from './EventCard';

export function EventList() {
  const { data: events, isPending, isError } = useEvents();

  if (isPending) return <p className="text-muted">Loading events…</p>;
  if (isError) return <p role="alert">We couldn't load the events. Please try again later.</p>;
  if (events.length === 0) return <p className="text-muted">No events yet</p>;

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {events.map((event) => (
        <li key={event.id} className="min-w-0">
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}

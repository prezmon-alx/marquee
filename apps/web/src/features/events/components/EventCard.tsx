import type { EventSummary } from '../api/events.api';

export function EventCard({ event }: { event: EventSummary }) {
  return (
    <article className="h-full rounded-xl border border-line bg-surface p-4">
      <h2 className="text-base font-semibold break-words">{event.title}</h2>
      {event.description && <p className="mt-2 text-muted break-words">{event.description}</p>}
    </article>
  );
}

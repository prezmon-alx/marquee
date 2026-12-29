import { EventList } from '../components/EventList';

export function EventsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-2xl font-bold">Upcoming events</h1>
      <p className="mt-1 mb-6 text-muted">Find and book events near you</p>
      <EventList />
    </main>
  );
}

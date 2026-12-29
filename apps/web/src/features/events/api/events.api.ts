import { getJson } from '../../../lib/api-client';

export type EventSummary = {
  id: string;
  title: string;
  description: string;
};

export function fetchEvents(signal?: AbortSignal) {
  return getJson<EventSummary[]>('/events', signal);
}

import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '../api/events.api';

export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: ({ signal }) => fetchEvents(signal),
  });
}

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from '../components/layout/Header';
import { EventsPage } from '../features/events/pages/EventsPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <EventsPage />
    </QueryClientProvider>
  );
}

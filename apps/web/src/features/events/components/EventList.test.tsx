import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { EventList } from './EventList';

function mockResponse(body: unknown, status = 200) {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json(body, { status })));
}

function renderList() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <EventList />
    </QueryClientProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('shows a loading message, then the events', async () => {
  mockResponse([{ id: '1', title: 'Jazz night', description: 'Live on the roof' }]);
  renderList();

  expect(screen.getByText('Loading events…')).toBeTruthy();
  expect(await screen.findByRole('heading', { name: 'Jazz night' })).toBeTruthy();
  expect(screen.getByText('Live on the roof')).toBeTruthy();
});

it('says when there are no events', async () => {
  mockResponse([]);
  renderList();

  expect(await screen.findByText('No events yet')).toBeTruthy();
});

it('shows an error when the API fails', async () => {
  mockResponse({}, 500);
  renderList();

  expect(await screen.findByRole('alert')).toBeTruthy();
});

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';

import { I18nProvider } from '@/shared/i18n/context';

/** Creates an isolated query client with retries and focus refetching disabled. */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
      },
    },
  });
}

type RenderWithProvidersOptions = {
  route?: string;
};

type RenderWithProvidersResult = RenderResult & {
  queryClient: QueryClient;
};

/** Renders a component inside the app's query, i18n and router providers. */
export function renderWithProviders(ui: ReactElement, { route = '/' }: RenderWithProvidersOptions = {}): RenderWithProvidersResult {
  const queryClient = createTestQueryClient();
  const result = render(
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </I18nProvider>
    </QueryClientProvider>,
  );

  return { ...result, queryClient };
}

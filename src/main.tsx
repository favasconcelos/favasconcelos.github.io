import { QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { I18nProvider } from '@/shared/i18n/context';
import { queryClient } from '@/shared/lib/query-client';
import { initSentry } from '@/shared/lib/sentry';

import { App } from './app';

import './index.css';

initSentry();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </I18nProvider>
  </QueryClientProvider>,
);

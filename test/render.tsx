import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';

import { I18nProvider } from '@/shared/i18n/context';
import { localeFromPathname } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

type RenderWithProvidersOptions = {
  route?: string;
  locale?: Locale;
};

/** Renders a component inside the app's i18n and router providers. */
export function renderWithProviders(ui: ReactElement, { route = '/', locale }: RenderWithProvidersOptions = {}): RenderResult {
  const pathname = new URL(route, 'http://localhost').pathname;
  const activeLocale = locale ?? localeFromPathname(pathname) ?? 'en';

  return render(
    <I18nProvider locale={activeLocale}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </I18nProvider>,
  );
}

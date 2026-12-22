import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';

import { I18nProvider } from '@/shared/i18n/context';
import type { Locale } from '@/shared/i18n/types';

type RenderWithProvidersOptions = {
  locale?: Locale;
};

/** Renders a component inside the synchronous i18n provider. */
export function renderWithProviders(ui: ReactElement, { locale = 'en' }: RenderWithProvidersOptions = {}): RenderResult {
  return render(<I18nProvider locale={locale}>{ui}</I18nProvider>);
}

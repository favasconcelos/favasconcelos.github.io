import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it } from 'vitest';

import { useLocale } from '@/shared/hooks/use-locale';
import { I18nProvider } from '@/shared/i18n/context';

function LocaleProbe(): JSX.Element {
  const { locale, setLocale, messages } = useLocale();

  return (
    <>
      <p>{locale}</p>
      <p>{messages.skipToContent}</p>
      <button onClick={() => setLocale('br')}>Change locale</button>
    </>
  );
}

describe('I18nProvider', () => {
  it('shows the loader while loading the stored locale, then renders its messages', async () => {
    localStorage.setItem('preferred-language', 'es');

    render(
      <I18nProvider>
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(await screen.findByText('es')).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.lang).toBe('es'));
  });

  it('falls back to the detected locale when the stored one is unsupported', async () => {
    localStorage.setItem('preferred-language', 'de');

    render(
      <I18nProvider>
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(await screen.findByText('en')).toBeInTheDocument();
  });

  it('persists locale changes and updates the document language', async () => {
    render(
      <I18nProvider>
        <LocaleProbe />
      </I18nProvider>,
    );

    fireEvent.click(await screen.findByRole('button', { name: 'Change locale' }));

    await waitFor(() => expect(localStorage.getItem('preferred-language')).toBe('br'));
    expect(await screen.findByText('br')).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.lang).toBe('pt-BR'));
  });
});

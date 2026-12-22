import { render, screen, waitFor } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it } from 'vitest';

import { useLocale } from '@/shared/hooks/use-locale';
import { I18nProvider } from '@/shared/i18n/context';

function LocaleProbe(): JSX.Element {
  const { locale, messages } = useLocale();

  return (
    <>
      <p>{locale}</p>
      <p>{messages.skipToContent}</p>
    </>
  );
}

describe('I18nProvider', () => {
  it('renders the selected locale messages synchronously without a loader', () => {
    render(
      <I18nProvider locale="es">
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByText('es')).toBeInTheDocument();
    expect(screen.getByText('Saltar al contenido')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('updates the document language for the selected locale', async () => {
    render(
      <I18nProvider locale="br">
        <LocaleProbe />
      </I18nProvider>,
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('pt-BR'));
  });

  it('renders Portuguese messages for the internal br locale', () => {
    render(
      <I18nProvider locale="br">
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByText('br')).toBeInTheDocument();
    expect(screen.getByText('Pular para o conteúdo')).toBeInTheDocument();
  });
});

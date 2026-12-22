import { render, screen } from '@testing-library/react';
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
  it('renders the selected locale messages synchronously on first render', () => {
    render(
      <I18nProvider locale="br">
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByText('br')).toBeInTheDocument();
    expect(screen.getByText('Pular para o conteúdo')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('updates messages when rerendered with another locale', () => {
    const { rerender } = render(
      <I18nProvider locale="en">
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByText('Skip to content')).toBeInTheDocument();

    rerender(
      <I18nProvider locale="es">
        <LocaleProbe />
      </I18nProvider>,
    );

    expect(screen.getByText('es')).toBeInTheDocument();
    expect(screen.getByText('Saltar al contenido')).toBeInTheDocument();
  });
});

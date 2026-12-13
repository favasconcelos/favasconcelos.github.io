import { captureException } from '@sentry/react';
import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { AppErrorBoundary } from '@/shared/components/app-error-boundary';

vi.mock('@sentry/react', () => ({ captureException: vi.fn() }));

function Boom(): JSX.Element {
  throw new Error('boom');
}

describe('AppErrorBoundary', () => {
  it('renders the translated fallback and reports the error with its component stack', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    renderWithProviders(
      <AppErrorBoundary>
        <Boom />
      </AppErrorBoundary>,
    );

    expect(await screen.findByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalled();

    const [error, context] = vi.mocked(captureException).mock.calls[0] ?? [];

    expect(error).toMatchObject({ message: 'boom' });
    expect(context).toEqual({ extra: { componentStack: expect.any(String) } });
  });
});

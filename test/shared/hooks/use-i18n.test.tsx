import { render } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { useI18n } from '@/shared/hooks/use-i18n';

function I18nProbe(): JSX.Element {
  useI18n();
  return <p>Ready</p>;
}

describe('useI18n', () => {
  it('throws when used outside the provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<I18nProbe />)).toThrow('useI18n must be used within an I18nProvider');
    consoleError.mockRestore();
  });
});

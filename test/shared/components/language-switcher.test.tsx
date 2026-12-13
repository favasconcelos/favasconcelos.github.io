import { renderWithProviders } from '@test/render';
import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { LanguageSwitcher } from '@/shared/components/language-switcher';

describe('LanguageSwitcher', () => {
  it('marks the active locale and updates the pressed state on selection', async () => {
    renderWithProviders(<LanguageSwitcher />);

    const group = await screen.findByRole('group', { name: 'Select language' });
    const english = within(group).getByRole('button', { name: 'EN — English' });
    const portuguese = within(group).getByRole('button', { name: 'PT — Portuguese (Brazil)' });
    const spanish = within(group).getByRole('button', { name: 'ES — Spanish' });

    expect(english).toHaveTextContent('EN');
    expect(english).toHaveAccessibleName('EN — English');
    expect(english).toHaveAttribute('aria-pressed', 'true');
    expect(portuguese).toHaveAttribute('aria-pressed', 'false');
    expect(spanish).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(portuguese);

    expect(portuguese).toHaveAttribute('aria-pressed', 'true');
    expect(english).toHaveAttribute('aria-pressed', 'false');
    expect(spanish).toHaveAttribute('aria-pressed', 'false');
  });

  it('keeps the current locale when the active option is clicked', async () => {
    renderWithProviders(<LanguageSwitcher />);

    const english = await screen.findByRole('button', { name: 'EN — English' });
    const setItem = vi.spyOn(Storage.prototype, 'setItem');

    fireEvent.click(english);

    expect(english).toHaveAttribute('aria-pressed', 'true');
    expect(setItem).not.toHaveBeenCalled();
  });
});

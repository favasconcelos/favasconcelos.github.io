import { renderWithProviders } from '@test/render';
import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/shared/components/language-switcher';

describe('LanguageSwitcher', () => {
  it('marks the active locale and updates the pressed state on selection', async () => {
    renderWithProviders(<LanguageSwitcher />);

    const group = await screen.findByRole('group', { name: 'Select language' });
    const english = within(group).getByRole('button', { name: 'English' });
    const portuguese = within(group).getByRole('button', { name: 'Portuguese (Brazil)' });
    const spanish = within(group).getByRole('button', { name: 'Spanish' });

    expect(english).toHaveAttribute('aria-pressed', 'true');
    expect(portuguese).toHaveAttribute('aria-pressed', 'false');
    expect(spanish).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(portuguese);

    expect(portuguese).toHaveAttribute('aria-pressed', 'true');
    expect(english).toHaveAttribute('aria-pressed', 'false');
    expect(spanish).toHaveAttribute('aria-pressed', 'false');
  });
});

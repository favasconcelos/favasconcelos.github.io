import { renderWithProviders } from '@test/render';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/shared/components/language-switcher';

describe('LanguageSwitcher', () => {
  it('links to equivalent locale URLs and moves the active state on selection', async () => {
    const { unmount } = renderWithProviders(<LanguageSwitcher />, { route: '/en/blog/hello-world?tag=meta#comments' });

    const group = await screen.findByRole('group', { name: 'Select language' });
    const english = within(group).getByRole('link', { name: 'EN — English' });
    const portuguese = within(group).getByRole('link', { name: 'PT — Portuguese (Brazil)' });
    const spanish = within(group).getByRole('link', { name: 'ES — Spanish' });

    expect(english).toHaveTextContent('EN');
    expect(english).toHaveAccessibleName('EN — English');
    expect(english).toHaveAttribute('aria-current', 'page');
    expect(portuguese).not.toHaveAttribute('aria-current');
    expect(portuguese).toHaveAttribute('href', '/br/blog/hello-world?tag=meta#comments');
    expect(spanish).not.toHaveAttribute('aria-current');

    fireEvent.click(portuguese);

    await waitFor(() => expect(portuguese).toHaveAttribute('aria-current', 'page'));
    expect(english).not.toHaveAttribute('aria-current');
    expect(spanish).not.toHaveAttribute('aria-current');
    unmount();
  });

  it('keeps the current locale when the active option is clicked', async () => {
    renderWithProviders(<LanguageSwitcher />, { route: '/en' });

    const english = await screen.findByRole('link', { name: 'EN — English' });

    fireEvent.click(english);

    expect(english).toHaveAttribute('aria-current', 'page');
    expect(english).toHaveAttribute('href', '/en');
  });
});

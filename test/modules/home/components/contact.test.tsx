import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Contact } from '@/modules/home/components/contact';

describe('Contact', () => {
  it('renders the email address plus safe external profile links', async () => {
    renderWithProviders(<Contact />);

    expect(await screen.findByRole('heading', { level: 2, name: 'Get in Touch' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'f@avasconcelos.com' })).toHaveAttribute('href', 'mailto:f@avasconcelos.com');

    const linkedIn = screen.getByRole('link', { name: /LinkedIn/ });
    const github = screen.getByRole('link', { name: /GitHub/ });
    const resume = screen.getByRole('link', { name: /Resume/ });

    expect(linkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/felipevasconcelos');
    expect(github).toHaveAttribute('href', 'https://github.com/favasconcelos');
    expect(resume).toHaveAttribute('href', expect.stringContaining('drive.google.com'));

    for (const link of [linkedIn, github, resume]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveTextContent('(opens in a new tab)');
    }

    expect(screen.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target');
  });
});

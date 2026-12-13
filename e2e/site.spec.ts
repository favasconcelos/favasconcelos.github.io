import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('site smoke', () => {
  test('renders the home page and global navigation', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toBeVisible();
    await expect(page.getByRole('main')).toHaveAttribute('id', 'main');
  });

  test('lists and filters blog posts by tag', async ({ page }) => {
    await page.goto('/blog');

    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    const tags = page.getByRole('navigation', { name: 'Tags' });

    await tags.getByRole('link', { name: 'tooling' }).click();

    await expect(page).toHaveURL(/\/blog\?tag=tooling$/);
    await expect(page.getByRole('link', { name: 'Clear filter' })).toBeVisible();
    await expect(page.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeVisible();
  });

  test('renders a post body and its metadata', async ({ page }) => {
    await page.goto('/blog/hello-world');

    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/blog');
  });

  test('renders the 404 page with noindex metadata', async ({ page }) => {
    await page.goto('/missing');

    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('persists the selected theme across reloads', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('persists the selected language across reloads', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'PT — Portuguese (Brazil)' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('moves keyboard focus to the main landmark through the skip link', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();

    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: 'Skip to content' });

    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');

    await expect(page.locator('#main')).toBeFocused();
  });
});

test.describe('accessibility', () => {
  for (const path of ['/', '/blog', '/blog/hello-world']) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

test.describe('accessibility in the dark theme', () => {
  test.use({ colorScheme: 'dark' });

  for (const path of ['/', '/blog', '/blog/hello-world']) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

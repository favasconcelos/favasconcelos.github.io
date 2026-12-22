import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('site smoke', () => {
  test('redirects the root and old blog URLs to English locale routes', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();

    await page.goto('/blog');
    await expect(page).toHaveURL(/\/en\/blog$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    await page.goto('/blog/hello-world');
    await expect(page).toHaveURL(/\/en\/blog\/hello-world$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
  });

  test('renders localized home pages with matching document language and metadata', async ({ page }) => {
    await page.goto('/en');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByText('Senior Software Engineer', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/en/blog');
    await expect(page.getByRole('main')).toHaveAttribute('id', 'main');
    await expect(page).toHaveTitle('Felipe Vasconcelos — Senior Software Engineer');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/en');
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveAttribute('href', 'https://avasconcelos.com/pt');
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', 'https://avasconcelos.com/en');

    await page.goto('/pt');

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByText('Engenheiro de Software Sênior', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/pt/blog');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/pt');

    await page.goto('/es');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByText('Ingeniero de Software Senior', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/es/blog');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/es');
  });

  test('lists and filters blog posts by tag', async ({ page }) => {
    await page.goto('/en/blog');

    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    const tags = page.getByRole('navigation', { name: 'Tags' });

    await tags.getByRole('link', { name: 'tooling' }).click();

    await expect(page).toHaveURL(/\/en\/blog\?tag=tooling$/);
    await expect(page.getByRole('link', { name: 'Clear filter' })).toBeVisible();
    await expect(page.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toBeHidden();

    await page.reload();

    await expect(page.getByRole('link', { name: 'Clear filter' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toBeHidden();

    await page.getByRole('link', { name: 'Clear filter' }).click();

    await expect(page).toHaveURL(/\/en\/blog$/);
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Clear filter' })).toBeHidden();
  });

  test('renders a post body and its metadata with no loading placeholder', async ({ page }) => {
    await page.goto('/en/blog/hello-world');

    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.getByText("Hiho, I'm Felipe.")).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/en/blog');
    await expect(page.locator('article')).toHaveAttribute('lang', 'en');
    await expect(page.getByText('Preparing the post…')).toHaveCount(0);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/en/blog/hello-world');
    await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', 'https://avasconcelos.com/es/blog/hello-world');

    await page.goto('/en/blog/one-login-at-a-time');

    await expect(page.locator('pre code.hljs.language-ts').first()).toBeVisible();
    await expect(page.locator('.hljs-keyword').first()).toBeVisible();
  });

  test('translates the surrounding blog UI while keeping posts in English', async ({ page }) => {
    await page.goto('/pt/blog/hello-world');

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Voltar para todos os posts' })).toHaveAttribute('href', '/pt/blog');
    await expect(page.locator('article')).toHaveAttribute('lang', 'en');
  });

  test('switches locale while preserving the pathname and query string', async ({ page }) => {
    await page.goto('/en/blog?tag=tooling');

    await page.getByRole('link', { name: 'PT — Portuguese (Brazil)' }).click();

    await expect(page).toHaveURL(/\/pt\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Limpar filtro' })).toBeVisible();

    await page.getByRole('link', { name: 'ES — Espanhol' }).click();

    await expect(page).toHaveURL(/\/es\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  });

  test('persists the selected theme across reloads', async ({ page }) => {
    await page.goto('/en');
    await page.locator('astro-island:not([ssr])').waitFor();

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
  });

  test('applies a stored dark theme before hydration', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark');
    });

    await page.goto('/en');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('astro-island:not([ssr])')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
  });

  test('hydrates localized header controls without hydration errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && /hydrat|mismatch/i.test(message.text())) errors.push(message.text());
    });

    await page.goto('/es/blog');

    await expect(page.locator('astro-island:not([ssr])')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cambiar a tema oscuro' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/es');
    expect(errors).toEqual([]);
  });

  test('renders the 404 page with noindex metadata', async ({ page }) => {
    const response = await page.goto('/missing');

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });

  test('moves keyboard focus to the main landmark through the skip link', async ({ page }) => {
    await page.goto('/en');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();

    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: 'Skip to content' });

    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');

    await expect(page.locator('#main')).toBeFocused();
  });

  test('serves complete static HTML for locale routes without client rendering', async ({ request }) => {
    const home = await request.get('/pt');
    const homeHtml = await home.text();

    expect(home.status()).toBe(200);
    expect(homeHtml).toContain('<html lang="pt-BR"');
    expect(homeHtml).toContain('Engenheiro de Software Sênior');
    expect(homeHtml).toContain('<link rel="alternate" hreflang="en" href="https://avasconcelos.com/en">');
    expect(homeHtml).not.toContain('<div id="root">');

    const post = await request.get('/pt/blog/hello-world');
    const postHtml = await post.text();

    expect(post.status()).toBe(200);
    expect(postHtml).toContain('<html lang="pt-BR"');
    expect(postHtml).toContain('Voltar para todos os posts');
    expect(postHtml).toContain('Why a blog');
    expect(postHtml).toContain('<article class="mt-8" lang="en">');
    expect(postHtml).not.toContain('Preparing the post');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps all home, blog and post content visible', async ({ page }) => {
    await page.goto('/en');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'About' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Skills' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeVisible();
    await expect(page.locator('.reveal').first()).toHaveCSS('opacity', '1');

    await page.goto('/pt/blog');
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toBeVisible();

    await page.goto('/pt/blog/hello-world');
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
  });
});

test.describe('accessibility', () => {
  for (const path of ['/en', '/pt', '/es', '/en/blog', '/pt/blog', '/en/blog/hello-world', '/pt/blog/hello-world', '/missing']) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function gotoHydrated(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
}

const LOCALES = [
  { segment: 'en', lang: 'en', skipLink: 'Skip to content', blogNote: 'Posts are written in English.' },
  { segment: 'pt', lang: 'pt-BR', skipLink: 'Pular para o conteúdo', blogNote: 'Os posts são escritos em inglês.' },
  { segment: 'es', lang: 'es', skipLink: 'Saltar al contenido', blogNote: 'Los posts están escritos en inglés.' },
] as const;

const POSTS = [
  { slug: 'hello-world', title: 'Hello, world ;)', bodyText: 'Why a blog' },
  { slug: 'one-login-at-a-time', title: 'One login at a time: refreshing AWS SSO inside OpenCode', bodyText: 'A long OpenCode session is going well' },
  { slug: 'the-hard-part-of-a-delete-command', title: 'The hard part of a delete command is saying no', bodyText: 'Some of us keep a lot of random projects' },
  { slug: 'git-doesnt-record-that-you-pushed', title: "Git doesn't record that you pushed", bodyText: 'Some weeks I have several projects in flight at once' },
  { slug: 'every-write-goes-through-the-same-lock-file', title: 'Every write goes through the same lock file', bodyText: 'I keep a lot of agent skills' },
] as const;

test.describe('static prerendering', () => {
  test('serves complete localized HTML for every home, blog and post route', async ({ request }) => {
    for (const locale of LOCALES) {
      const home = await request.get(`/${locale.segment}`);
      expect(home.status()).toBe(200);
      const homeHtml = await home.text();
      expect(homeHtml).toContain(`<html lang="${locale.lang}"`);
      expect(homeHtml).toContain(locale.skipLink);
      expect(homeHtml).toContain(`<link rel="canonical" href="https://avasconcelos.com/${locale.segment}"/>`);
      expect(homeHtml).toContain(`<link rel="alternate" hreflang="en" href="https://avasconcelos.com/en"/>`);
      expect(homeHtml).toContain(`<link rel="alternate" hreflang="pt-BR" href="https://avasconcelos.com/pt"/>`);
      expect(homeHtml).toContain(`<link rel="alternate" hreflang="es" href="https://avasconcelos.com/es"/>`);
      expect(homeHtml).toContain(`<link rel="alternate" hreflang="x-default" href="https://avasconcelos.com/en"/>`);
      expect(homeHtml).toContain('Felipe Vasconcelos');
      expect(homeHtml).toContain('/fonts/space-grotesk-latin.woff2');

      const blog = await request.get(`/${locale.segment}/blog`);
      expect(blog.status()).toBe(200);
      const blogHtml = await blog.text();
      expect(blogHtml).toContain(`<html lang="${locale.lang}"`);
      expect(blogHtml).toContain(locale.blogNote);
      expect(blogHtml).toContain(`<link rel="canonical" href="https://avasconcelos.com/${locale.segment}/blog"/>`);
      expect(blogHtml).toContain(`href="/${locale.segment}/blog/hello-world"`);
      expect(blogHtml).not.toContain('Loading posts');

      for (const post of POSTS) {
        const response = await request.get(`/${locale.segment}/blog/${post.slug}`);
        expect(response.status()).toBe(200);
        const html = await response.text();
        expect(html).toContain(`<html lang="${locale.lang}"`);
        expect(html).toContain(post.title.replaceAll("'", '&#x27;'));
        expect(html).toContain(post.bodyText);
        expect(html).toContain('<article class="mt-8" lang="en"');
        expect(html).toContain(`<link rel="canonical" href="https://avasconcelos.com/${locale.segment}/blog/${post.slug}"/>`);
        expect(html).toContain(`<link rel="alternate" hreflang="pt-BR" href="https://avasconcelos.com/pt/blog/${post.slug}"/>`);
        expect(html).toContain('<meta property="og:type" content="article"/>');
        expect(html).toContain('<meta property="article:published_time"');
        expect(html).not.toContain('Preparing the post');
      }
    }
  });

  test('serves a static noindex 404 page with HTTP 404', async ({ page, request }) => {
    const response = await page.goto('/missing');
    expect(response?.status()).toBe(404);

    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');

    const staticResponse = await request.get('/missing');
    expect(staticResponse.status()).toBe(404);
    expect(await staticResponse.text()).toContain('<meta name="robots" content="noindex"/>');
  });
});

test.describe('redirects', () => {
  test('redirects / and legacy /blog* URLs to the English locale paths', async ({ page, request }) => {
    const root = await request.get('/', { maxRedirects: 0 });
    expect(root.status()).toBe(302);
    expect(root.headers().location).toBe('/en');

    const legacyBlog = await request.get('/blog', { maxRedirects: 0 });
    expect(legacyBlog.status()).toBe(301);
    expect(legacyBlog.headers().location).toBe('/en/blog');

    const legacyPost = await request.get('/blog/hello-world?tag=meta', { maxRedirects: 0 });
    expect(legacyPost.status()).toBe(301);
    expect(legacyPost.headers().location).toBe('/en/blog/hello-world?tag=meta');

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
});

test.describe('site smoke', () => {
  test('renders the localized home page and global navigation', async ({ page }) => {
    await page.goto('/en');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/en/blog');
    await expect(page.getByRole('main')).toHaveAttribute('id', 'main');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('serves the Portuguese and Spanish home pages with matching html lang', async ({ page }) => {
    await page.goto('/pt');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Sobre' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeAttached();

    await page.goto('/es');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 2, name: 'Sobre mí' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeAttached();
  });

  test('lists and filters blog posts by tag', async ({ page }) => {
    await gotoHydrated(page, '/en/blog');

    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    const tags = page.getByRole('navigation', { name: 'Tags' });

    await tags.getByRole('link', { name: 'tooling' }).click();

    await expect(page).toHaveURL(/\/en\/blog\?tag=tooling$/);
    await expect(page.getByRole('link', { name: 'Clear filter' })).toBeVisible();
    await expect(page.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeVisible();
  });

  test('navigates from the blog index to a post and back on the client', async ({ page }) => {
    await gotoHydrated(page, '/en/blog');

    await page.getByRole('link', { name: 'Hello, world ;)' }).click();

    await expect(page).toHaveURL(/\/en\/blog\/hello-world$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/en/blog');

    await page.getByRole('link', { name: 'Back to all posts' }).click();
    await expect(page).toHaveURL(/\/en\/blog$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  });

  test('persists the selected theme across reloads', async ({ page }) => {
    await gotoHydrated(page, '/en');

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('language switcher navigates to the equivalent locale URL preserving query', async ({ page }) => {
    await gotoHydrated(page, '/en/blog?tag=tooling');

    await page.getByRole('link', { name: 'PT — Portuguese (Brazil)' }).click();

    await expect(page).toHaveURL(/\/pt\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByText('Os posts são escritos em inglês.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Limpar filtro' })).toBeVisible();

    await page.reload();
    await expect(page).toHaveURL(/\/pt\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByText('Os posts são escritos em inglês.')).toBeVisible();
  });

  test('language switcher preserves a post pathname and keeps the article in English', async ({ page }) => {
    await gotoHydrated(page, '/en/blog/hello-world');

    await page.getByRole('link', { name: 'ES — Spanish' }).click();

    await expect(page).toHaveURL(/\/es\/blog\/hello-world$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('article')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('link', { name: 'Volver a todos los posts' })).toHaveAttribute('href', '/es/blog');
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
  });

  test('moves keyboard focus to the main landmark through the skip link', async ({ page }) => {
    await gotoHydrated(page, '/en');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();

    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: 'Skip to content' });

    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');

    await expect(page.locator('#main')).toBeFocused();
  });

  test('hydrates without console errors', async ({ page }) => {
    const errors: string[] = [];

    let currentPath = '';
    page.on('pageerror', (error) => errors.push(`${currentPath}: ${error.message}`));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`${currentPath}: ${message.text()}`);
    });

    for (const path of ['/en', '/en/blog', '/en/blog/hello-world', '/pt/blog?tag=tooling']) {
      currentPath = path;
      await gotoHydrated(page, path);
    }

    currentPath = '/missing';
    await page.goto('/missing');

    expect(errors.filter((message) => !message.endsWith('Failed to load resource: the server responded with a status of 404 (Not Found)'))).toEqual([]);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('renders complete pages and keeps scroll-reveal sections visible', async ({ page }) => {
    await page.goto('/en');

    const reveal = page.locator('.reveal').first();

    await expect(reveal).toBeVisible();
    expect(await reveal.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');
    await expect(page.getByRole('heading', { level: 2, name: 'About' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeVisible();

    await page.goto('/es/blog/hello-world');
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
  });
});

test.describe('accessibility', () => {
  for (const path of ['/en', '/pt', '/es', '/en/blog', '/pt/blog', '/es/blog/hello-world', '/en/blog/hello-world', '/en/404', '/missing']) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

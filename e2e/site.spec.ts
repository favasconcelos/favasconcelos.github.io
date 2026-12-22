import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const DIST_DIR = join(process.cwd(), 'dist');
const POST_SLUGS = readdirSync(join(process.cwd(), 'src/modules/blog/content/posts'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''));
const LOCALES = [
  { segment: 'en', lang: 'en', about: 'About', title: 'Felipe Vasconcelos — Senior Software Engineer' },
  { segment: 'br', lang: 'pt-BR', about: 'Sobre', title: 'Felipe Vasconcelos — Engenheiro de Software Sênior' },
  { segment: 'es', lang: 'es', about: 'Sobre mí', title: 'Felipe Vasconcelos — Ingeniero de Software Senior' },
] as const;

function readDist(...parts: string[]): string {
  return readFileSync(join(DIST_DIR, ...parts), 'utf8');
}

test.describe('site smoke', () => {
  test('renders every localized home page with translated chrome', async ({ page }) => {
    for (const { segment, lang, about } of LOCALES) {
      await page.goto(`/${segment}`);

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
      await expect(page.getByRole('heading', { level: 2, name: about })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', `/${segment}/blog`);
      await expect(page.getByRole('main')).toHaveAttribute('id', 'main');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://avasconcelos.com/${segment}`);
      await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveAttribute('href', 'https://avasconcelos.com/br');
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', 'https://avasconcelos.com/en');
    }
  });

  test('redirects the root and legacy blog URLs to English locale routes', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en$/);

    await page.goto('/blog?tag=tooling');
    await expect(page).toHaveURL(/\/en\/blog\?tag=tooling$/);

    await page.goto('/blog/hello-world');
    await expect(page).toHaveURL(/\/en\/blog\/hello-world$/);
  });

  test('uses permanent 301 redirects for legacy URLs', async ({ request }) => {
    for (const [from, to] of [
      ['/', '/en'],
      ['/blog', '/en/blog'],
      ['/blog/hello-world', '/en/blog/hello-world'],
    ]) {
      const response = await request.get(from, { maxRedirects: 0 });

      expect(response.status()).toBe(301);
      expect(response.headers().location).toBe(to);
    }
  });

  test('lists and filters blog posts by tag', async ({ page }) => {
    await page.goto('/en/blog');

    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

    const tags = page.getByRole('navigation', { name: 'Tags' });

    await tags.getByRole('link', { name: 'tooling' }).click();

    await expect(page).toHaveURL(/\/en\/blog\?tag=tooling$/);
    await expect(page.getByRole('link', { name: 'Clear filter' })).toHaveAttribute('href', '/en/blog');
    await expect(page.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toHaveCount(0);
  });

  test('renders a post body and its metadata', async ({ page }) => {
    await page.goto('/en/blog/hello-world');

    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/en/blog');
    await expect(page.locator('article')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle('Hello, world ;) — Felipe Vasconcelos');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/en/blog/hello-world');
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  });

  test('keeps posts in English inside localized surrounding UI', async ({ page }) => {
    await page.goto('/br/blog/hello-world');

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('link', { name: 'Voltar para todos os posts' })).toHaveAttribute('href', '/br/blog');
    await expect(page.locator('article')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/br/blog/hello-world');
  });

  test('switches locale by URL while preserving pathname and query', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('preferred-language', 'es'));

    await page.goto('/en/blog?tag=tooling');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByRole('link', { name: /BR — Portuguese \(Brazil\)/ }).click();

    await expect(page).toHaveURL(/\/br\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('link', { name: /BR — Português \(Brasil\)/ })).toHaveAttribute('aria-current', 'page');
    await expect(page.getByText('Os posts são escritos em inglês.')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/br/blog');

    await page.reload();
    await expect(page).toHaveURL(/\/br\/blog\?tag=tooling$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('renders the hybrid 404 with noindex metadata, trace and post shelf', async ({ page }) => {
    await page.goto('/missing');

    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('.frevo-art')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByRole('heading', { level: 2, name: 'While you’re here' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/en/blog/hello-world');
    await expect(page.getByText('hint: /en is a real route.')).toBeVisible();

    await page.goto('/en/blog/typo');

    await expect(page.getByText('hint: /en/blog is a real route.')).toBeVisible();
    await page.locator('summary').click();
    await page.getByRole('textbox', { name: 'Command' }).fill('help');
    await page.getByRole('textbox', { name: 'Command' }).press('Enter');
    await expect(page.getByRole('log', { name: 'Route trace output' })).toContainText('home — go to the home page');

    await page.goto('/fr');

    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('upgrades a localized 404 to its locale after hydration', async ({ page }) => {
    await page.goto('/br/missing');

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Enquanto você está aqui' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/br/blog/hello-world');
    await expect(page.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/br');
    await expect(page.getByText('dica: /br é uma rota real.')).toBeVisible();
  });

  test('runs the 404 trace navigation commands', async ({ page }) => {
    await page.goto('/en/blog/typo');

    await page.locator('summary').click();
    const command = page.getByRole('textbox', { name: 'Command' });

    await command.fill('nope');
    await command.press('Enter');
    await expect(page.getByRole('log', { name: 'Route trace output' })).toContainText('command not found: nope. Try help.');

    await command.fill('blog');
    await command.press('Enter');
    await expect(page).toHaveURL(/\/en\/blog$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  });

  test('persists the selected theme across reloads', async ({ page }) => {
    await page.goto('/en');

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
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

  test('exposes complete content without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();

    await page.goto('/en');

    await expect(page.getByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'About' })).toBeVisible();
    await expect(page.getByText(/Senior Software Engineer with 15\+ years/)).toHaveCSS('opacity', '1');

    await page.goto('/en/blog/hello-world');

    await expect(page.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeVisible();

    await page.goto('/missing');

    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'While you’re here' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en');

    await context.close();
  });
});

test.describe('static build output', () => {
  test('prerenders complete HTML for every locale home, blog index and post', () => {
    for (const { segment, lang, title } of LOCALES) {
      const home = readDist(segment, 'index.html');

      expect(home).toContain(`<html lang="${lang}">`);
      expect(home).toContain(`<title>${title}</title>`);
      expect(home).toContain('Felipe Vasconcelos');
      expect(home).toContain('data-theme');
      expect(home).toContain(`<link rel="canonical" href="https://avasconcelos.com/${segment}"`);
      expect(home).toMatch(/<link rel="alternate" hrefLang="pt-BR" href="https:\/\/avasconcelos\.com\/br"/);
      expect(home).toMatch(/<link rel="alternate" hrefLang="x-default" href="https:\/\/avasconcelos\.com\/en"/);

      const blog = readDist(segment, 'blog', 'index.html');

      expect(blog).toContain(`<html lang="${lang}">`);
      expect(blog).toContain('<title>Blog — Felipe Vasconcelos</title>');
      expect(blog).toContain('Hello, world ;)');
      expect(blog).toContain(`href="/${segment}/blog/hello-world"`);

      for (const slug of POST_SLUGS) {
        const post = readDist(segment, 'blog', slug, 'index.html');

        expect(post).toContain(`<html lang="${lang}">`);
        expect(post).toContain('lang="en"');
        expect(post).toContain(`<link rel="canonical" href="https://avasconcelos.com/${segment}/blog/${slug}"`);
        expect(post).toContain(`<meta property="og:url" content="https://avasconcelos.com/${segment}/blog/${slug}"/>`);
        expect(post).toContain('<meta property="og:type" content="article"/>');
        expect(post).not.toContain('Preparing the post');
      }

      const hello = readDist(segment, 'blog', 'hello-world', 'index.html');

      expect(hello).toContain('<title>Hello, world ;) — Felipe Vasconcelos</title>');
      expect(hello).toContain('Why a blog');
    }
  });

  test('writes a static 404 page, redirects, feed and localized sitemap', () => {
    const notFound = readDist('404.html');

    expect(notFound).toContain('<meta name="robots" content="noindex"');
    expect(notFound).toContain('Page not found');
    expect(notFound).toContain('While you’re here');
    expect(notFound).toContain('Every write goes through the same lock file');
    expect(notFound).not.toContain('rel="canonical"');
    expect(notFound).not.toMatch(/open \/404/);

    const redirects = readDist('_redirects');

    expect(redirects).toContain('/ /en 301');
    expect(redirects).toContain('/blog /en/blog 301');
    expect(redirects).toContain('/blog/* /en/blog/:splat 301');

    const sitemap = readDist('sitemap.xml');

    expect(sitemap).toContain('<loc>https://avasconcelos.com/en</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/br/blog/hello-world</loc>');
    expect(sitemap).toContain('hreflang="pt-BR"');
    expect(sitemap).toContain('hreflang="x-default"');

    const rss = readDist('rss.xml');

    expect(rss).toContain('<link>https://avasconcelos.com/en/blog/hello-world</link>');
  });
});

test.describe('accessibility', () => {
  for (const path of ['/en', '/br', '/es', '/en/blog', '/br/blog/hello-world', '/en/blog/hello-world', '/missing', '/br/missing']) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

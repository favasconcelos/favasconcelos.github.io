import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const POSTS_DIR = join(ROOT, 'src', 'modules', 'blog', 'content', 'posts');

const LOCALES = [
  { segment: 'en', lang: 'en', role: 'Senior Software Engineer', blogTitle: 'Blog', backLabel: 'Back to all posts' },
  { segment: 'pt', lang: 'pt-BR', role: 'Engenheiro de Software Sênior', blogTitle: 'Blog', backLabel: 'Voltar para todos os posts' },
  { segment: 'es', lang: 'es', role: 'Ingeniero de Software Senior', blogTitle: 'Blog', backLabel: 'Volver a todos los posts' },
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function check(condition, message) {
  if (!condition) fail(message);
}

function read(relativePath) {
  const fullPath = join(DIST, relativePath);
  if (!existsSync(fullPath)) {
    fail(`Missing built file: ${relativePath}`);
    return '';
  }
  return readFileSync(fullPath, 'utf8');
}

function expectContains(html, needles, label) {
  for (const needle of needles) {
    if (!html.includes(needle)) fail(`${label} is missing ${JSON.stringify(needle)}`);
  }
}

function expectNotContains(html, needles, label) {
  for (const needle of needles) {
    if (html.includes(needle)) fail(`${label} should not contain ${JSON.stringify(needle)}`);
  }
}

function postSlugs() {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''))
    .sort();
}

const slugs = postSlugs();
check(slugs.length > 0, 'No blog posts found to verify');

for (const locale of LOCALES) {
  const home = read(`${locale.segment}/index.html`);
  expectContains(
    home,
    [
      `<html lang="${locale.lang}"`,
      `<link rel="canonical" href="https://avasconcelos.com/${locale.segment}"`,
      'hreflang="en" href="https://avasconcelos.com/en"',
      'hreflang="pt-BR" href="https://avasconcelos.com/pt"',
      'hreflang="es" href="https://avasconcelos.com/es"',
      'hreflang="x-default" href="https://avasconcelos.com/en"',
      locale.role,
      'Felipe Vasconcelos',
      'id="main"',
      'class="reveal',
      'href="#main"',
      `© ${new Date().getFullYear()} Felipe Vasconcelos`,
    ],
    `/${locale.segment}`,
  );
  expectNotContains(home, ['<div id="root">', 'style="opacity: 0', 'Preparing the post', 'Loading posts'], `/${locale.segment}`);

  const blog = read(`${locale.segment}/blog/index.html`);
  expectContains(blog, [`<html lang="${locale.lang}"`, `>${locale.blogTitle}</h1>`, 'data-post-item', 'data-tag-link', 'data-clear-filter'], `/${locale.segment}/blog`);
  for (const slug of slugs) {
    check(blog.includes(`href="/${locale.segment}/blog/${slug}"`), `/${locale.segment}/blog is missing link to ${slug}`);
  }

  for (const slug of slugs) {
    const post = read(`${locale.segment}/blog/${slug}/index.html`);
    expectContains(
      post,
      [
        `<html lang="${locale.lang}"`,
        `<link rel="canonical" href="https://avasconcelos.com/${locale.segment}/blog/${slug}"`,
        '<meta property="og:type" content="article">',
        'property="article:published_time"',
        '<article class="mt-8" lang="en">',
        locale.backLabel,
        'class="markdown mt-6"',
        'id="post-view-tracker"',
        'hreflang="pt-BR"',
        'hreflang="x-default"',
      ],
      `/${locale.segment}/blog/${slug}`,
    );
    expectNotContains(post, ['<div id="root">', 'Preparing the post'], `/${locale.segment}/blog/${slug}`);
  }
}

expectContains(
  read('en/blog/hello-world/index.html'),
  ['<title>Hello, world ;) — Felipe Vasconcelos</title>', '<h2 id="why-a-blog">Why a blog</h2>', "Hiho, I'm Felipe.", 'property="article:tag" content="meta"'],
  '/en/blog/hello-world',
);
expectContains(read('en/blog/one-login-at-a-time/index.html'), ['class="hljs language-ts"', 'hljs-keyword'], '/en/blog/one-login-at-a-time');
expectContains(read('en/blog/the-hard-part-of-a-delete-command/index.html'), ['<div class="table-scroll">'], '/en/blog/the-hard-part-of-a-delete-command');

const notFound = read('404.html');
expectContains(notFound, ['<meta name="robots" content="noindex">', 'Page not found', 'id="main"'], '/404.html');
expectNotContains(notFound, ['rel="canonical"'], '/404.html');

expectContains(read('_redirects'), ['/ /en 302', '/blog.html /en/blog 301', '/blog /en/blog 301', '/blog/* /en/blog/:splat 301'], '_redirects');
expectContains(read('index.html'), ['http-equiv="refresh"', 'url=/en'], '/index.html redirect');
expectContains(read('blog/index.html'), ['http-equiv="refresh"', 'url=/en/blog'], '/blog/index.html redirect');
expectContains(read('blog/hello-world/index.html'), ['http-equiv="refresh"', 'url=/en/blog/hello-world'], '/blog/hello-world/index.html redirect');
expectContains(read('_headers'), ['Document-Policy: js-profiling', '/_astro/*', '/assets/*', '/fonts/*'], '_headers');

const rss = read('rss.xml');
expectContains(rss, ['<language>en</language>', '<link>https://avasconcelos.com/en/blog</link>', '<link>https://avasconcelos.com/en/blog/hello-world</link>'], 'rss.xml');
expectNotContains(rss, ['<link>https://avasconcelos.com/blog/'], 'rss.xml');

const sitemap = read('sitemap.xml');
expectContains(
  sitemap,
  [
    '<loc>https://avasconcelos.com/en</loc>',
    '<loc>https://avasconcelos.com/pt</loc>',
    '<loc>https://avasconcelos.com/es</loc>',
    '<loc>https://avasconcelos.com/en/blog/hello-world</loc>',
    '<loc>https://avasconcelos.com/pt/blog/hello-world</loc>',
    '<xhtml:link rel="alternate" hreflang="pt-BR" href="https://avasconcelos.com/pt/blog/hello-world" />',
    '<xhtml:link rel="alternate" hreflang="x-default" href="https://avasconcelos.com/en/blog/hello-world" />',
  ],
  'sitemap.xml',
);

const cssFiles = readdirSync(join(DIST, '_astro')).filter((file) => file.endsWith('.css'));
const css = cssFiles.map((file) => readFileSync(join(DIST, '_astro', file), 'utf8')).join('\n');
check(css.includes('.has-js .reveal'), 'Built CSS does not gate reveal hiding behind the has-js class');
check(!/(^|})\s*\.reveal\s*\{[^}]*opacity:\s*0/.test(css), 'Built CSS hides .reveal elements without JavaScript');

if (failures.length > 0) {
  console.error(`Prerender verification failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Prerender verification passed: ${LOCALES.length} locales, ${slugs.length} posts, 404, redirects, feeds and asset caching.`);

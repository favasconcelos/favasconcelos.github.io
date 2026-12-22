# avasconcelos.com

Personal website for Felipe Vasconcelos — built with Astro, React islands, TypeScript, and Tailwind CSS.

**Live**: [avasconcelos.com](https://avasconcelos.com)

## Tech Stack

- **Astro 7** — static output; complete HTML is prerendered at build time
- **React 19 islands** — only the header controls hydrate on the client
- **TypeScript** — type safety
- **Tailwind CSS 4** — styling via the Vite plugin
- **Content collections** — blog posts in `src/modules/blog/content/posts/*.md`
- **rehype-highlight** — syntax highlighting in markdown posts
- **Vitest** — unit tests
- **Playwright + axe-core** — browser and accessibility tests
- **oxlint / oxfmt** — linting and formatting

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command                 | Description                                                       |
| ----------------------- | ----------------------------------------------------------------- |
| `npm run dev`           | Start the Astro dev server                                        |
| `npm run build`         | Sync content, type-check, build static output and verify the HTML |
| `npm run preview`       | Preview the production build locally                              |
| `npm test`              | Run unit tests with Vitest                                        |
| `npm run test:coverage` | Run unit tests with a coverage report                             |
| `npm run test:e2e`      | Run Playwright browser tests against the production build         |
| `npm run test:watch`    | Run Vitest in watch mode                                          |
| `npm run typecheck`     | Sync Astro types and type-check without emitting                  |
| `npm run lint`          | Lint with oxlint (warnings fail)                                  |
| `npm run fmt:check`     | Check formatting with oxfmt                                       |
| `npm run check`         | Format, lint, type-check and test                                 |

`PLAYWRIGHT_PORT` can override the default Playwright preview port (`4173`), which is useful when running worktrees in parallel.

## Routes and locales

Every public route is a static HTML file under `dist/`. Internal locale ids are `en`, `br`, and `es`; `br` is published at `/pt` with `lang="pt-BR"`.

| Route                  | Content                                                      |
| ---------------------- | ------------------------------------------------------------ |
| `/en`, `/pt`, `/es`    | Localized home page                                          |
| `/{locale}/blog`       | Post list and tag filters; surrounding UI follows the locale |
| `/{locale}/blog/:slug` | Post page; post title/body stay English (`lang="en"`)        |

- `/` redirects to `/en` with a static `_redirects` rule (302). A static redirect HTML page in `dist/index.html` is kept as a fallback for local preview and clients that ignore `_redirects`.
- Legacy URLs are preserved by `public/_redirects`: `/blog`, `/blog.html`, and `/blog/*` redirect to `/en/blog` and `/en/blog/*` with 301. Static redirect pages are also generated for `/blog` and each known post slug so `astro preview` behaves the same way; unknown `/blog/*` paths rely on the Cloudflare Pages splat rule.
- Unknown paths serve one root `404.html` with `noindex`, without a canonical URL, and in English. Cloudflare Pages supports only one 404 page; localized 404s would require a Worker or per-locale fallback route, which this $0 static deployment intentionally avoids.

## Blog

Posts are markdown files in `src/modules/blog/content/posts/`, loaded by the `blog` content collection declared in `src/content.config.ts`. To publish, add a file and push:

```md
---
title: 'Week 45: findings'
date: 2026-11-04
summary: One-line blurb shown in the post list, feed and link previews.
tags: [weekly, tooling]
draft: false
---

Markdown body (GFM tables, task lists and fenced code with syntax highlighting are supported).
```

- File name: `YYYY-MM-DD-some-slug.md`. The URL is `/{locale}/blog/some-slug` (the date prefix is dropped).
- Quote titles that contain `: `.
- `draft: true` posts show up in `npm run dev` only. They are excluded from production builds, the RSS feed and the sitemap.
- Reading time is computed from the markdown body at build time (200 words/minute, minimum 1 minute).
- The full markdown body is rendered into the static post HTML; there is no body loading placeholder or client-side body fetch.
- `rss.xml` and `sitemap.xml` are static endpoints (`src/pages/rss.xml.ts`, `src/pages/sitemap.xml.ts`). The RSS feed uses English `/en/blog/...` URLs; the sitemap lists all locale variants with `hreflang` alternates and `x-default`.
- Tag filtering uses `?tag=` on the static blog index. All posts are present in the HTML; a small client script hides non-matching posts, marks the active tag, shows the clear-filter link and handles browser history. Without JavaScript, the full unfiltered list remains visible and tag links still navigate (no filtering).

## Static rendering choices

- `src/shared/layout/base-layout.astro` owns the document head (title, description, canonical, Open Graph/Twitter, hreflang, icons, RSS link), the pre-paint theme script, skip link, header island, main landmark and footer.
- Locale messages are imported synchronously (`getMessages`), and islands receive their locale as a prop, so server-rendered HTML and hydration both start in the URL's locale with no English flash.
- The pre-paint theme script sets `data-theme` and `has-js` before styles paint. Reveal animations are hidden only under `.has-js`, so content is visible without JavaScript; reduced-motion still disables the transitions.
- The theme hook uses a deterministic server snapshot (`light`) and resolves the actual pre-paint theme after hydration, avoiding hydration mismatches and preserving the stored/OS theme.
- Heading/meta changes are build-time, so no client-side route metadata hooks or SPA router are needed.
- The home hero's daily background image is chosen at build time; it stays fixed until the next deploy instead of rotating on each visit after hydration.

## Project Structure

```
src/
  content.config.ts              # blog content collection
  pages/                         # [locale] home/blog/post pages, 404, redirects, feeds
  styles/                        # tokens, base, motion, markdown layers
  modules/
    home/                        # .astro sections + scroll reveal helper
    blog/                        # .astro pages/components, lib (content/feed/tag filter), content/posts/
  shared/
    layout/                      # base layout, redirect page, header controls, blog nav, floating control
    components/                  # button, icon-button, icon, loader, theme toggle, language switcher, error boundary
    config/                      # typed environment + site constants
    hooks/                       # shared hooks (theme, locale)
    i18n/                        # locales, sync messages, paths, types
    seo/                         # route metadata builder
    lib/                         # Sentry setup, telemetry
    utils/
public/                          # fonts, images, icons, robots.txt, llms.txt, _headers, _redirects
scripts/verify-prerender.mjs     # post-build checks for routes, metadata, feeds and redirects
test/                            # unit tests mirroring src/, plus setup + render helpers
e2e/                             # Playwright browser and accessibility tests
```

## Deployment

Deployed on Cloudflare Pages (`wrangler.jsonc`, output `dist/`). No runtime Worker or adapter is required. CI (`.github/workflows/ci.yml`) runs lint, format check, unit tests with coverage, type-check, build and Playwright browser tests on every push and PR to `main`.

## Monitoring

Errors, performance traces, logs, metrics and browser profiles are sent to Sentry (project `avasconcelos-web`, org `poco-da-panela`).

- Client initialization lives in `src/shared/lib/sentry.ts` and runs from the base layout script; it uses Sentry browser tracing and browser profiling (no router-specific integration).
- `src/shared/lib/telemetry.ts` is the single place for custom logs and metrics: theme changes, language changes, blog post views and 404s. Keep metric attributes low-cardinality; put high-cardinality details in logs.
- Browser profiling is Chromium-only and attaches profiles to sampled traces. `public/_headers` serves the required `Document-Policy: js-profiling` header in production; Astro's Vite config sets the same header locally.
- The interactive header island is wrapped in the React error boundary, which reports render errors with their component stack.
- Source maps are generated and uploaded during `npm run build` only when `SENTRY_AUTH_TOKEN` is set, then deleted from `dist/`. Set it as a Cloudflare Pages build environment variable for the production build; builds without it skip map generation entirely.
- `VITE_SENTRY_DSN` overrides the baked-in public DSN (see `.env.example`).

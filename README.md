# avasconcelos.com

Personal website for Felipe Vasconcelos — built with React, TypeScript, React Router framework mode, Vite, and Tailwind CSS.

**Live**: [avasconcelos.com](https://avasconcelos.com)

## Tech Stack

- **React 19** — UI
- **React Router 8 (framework mode)** — routing, loaders, route metadata and static prerendering (`ssr: false`)
- **TypeScript** — type safety
- **Vite** — build tool
- **Tailwind CSS 4** — styling
- **react-markdown** — blog rendering (GFM + syntax highlighting)
- **Vitest** — unit tests
- **Playwright** — browser, accessibility and static-output tests
- **oxlint / oxfmt** — linting and formatting

## Getting Started

```bash
npm install
npm run dev
```

Public routes are locale-prefixed: `/en`, `/pt` and `/es` (the internal locale id `br` is served at `/pt` with `<html lang="pt-BR">`). `/` redirects to `/en`.

## Scripts

| Command                 | Description                                                  |
| ----------------------- | ------------------------------------------------------------ |
| `npm run dev`           | Start the React Router dev server                            |
| `npm run build`         | Type-check, prerender every route and copy output to `dist/` |
| `npm run preview`       | Serve `dist/` with Wrangler Pages emulation                  |
| `npm run typegen`       | Generate React Router route types                            |
| `npm test`              | Run unit tests with Vitest                                   |
| `npm run test:coverage` | Run unit tests with a coverage report                        |
| `npm run test:e2e`      | Run Playwright browser tests against the production build    |
| `npm run test:watch`    | Run Vitest in watch mode                                     |
| `npm run typecheck`     | Generate route types and type-check without emitting         |
| `npm run lint`          | Lint with oxlint (warnings fail)                             |
| `npm run fmt:check`     | Check formatting with oxfmt                                  |
| `npm run check`         | Format, lint, type-check and test                            |

## Project Structure

```
src/
  root.tsx, routes.ts                # document shell, locale provider, route config
  entry.client.tsx, entry.server.tsx # hydration + build-time rendering entry points
  routes/                            # locale layout, home, blog, post and 404 route modules
  styles/                            # tokens, base, motion, markdown layers
  modules/
    home/                            # home-page.tsx + components/ + hooks/
    blog/                            # pages, components/, lib/ (parsing, loading), content/posts/
    not-found/
  shared/
    layout/                          # header controls, page shell, floating control, scroll-to-top
    components/                      # button, icon-button, loader, theme toggle, language switcher, icons
    config/                          # typed environment access
    hooks/                           # shared hooks (theme, locale, route locale)
    i18n/                            # synchronous locale messages, locale route helpers
    lib/                             # page metadata builder, Sentry, telemetry, theme boot script
    utils/
scripts/export-static.ts             # copies build/client to dist/, emits 404.html and clean-URL HTML
vite-plugins/                        # blog metadata, feeds, prerender paths and dev redirects
test/                                # unit tests mirroring src/, plus setup + render helpers
e2e/                                 # Playwright browser, static-output and accessibility tests
```

Each module owns its page(s) and anything only it uses. Code used by more than one module goes in `shared/`. Import with the `@/` alias (e.g. `@/modules/blog/lib/posts`). Unit tests live in `test/`, mirroring the source tree with a `.test.ts` or `.test.tsx` suffix.

## Rendering and Localization

- `react-router.config.ts` sets `ssr: false` and prerenders the home, blog index, every published post and a localized 404 page for all three locales. Route `loader`s run at build time; blog post bodies are embedded in the initial HTML and in `.data` files for client-side navigation.
- Locale messages are imported synchronously, and the active locale comes from the URL pathname. There is no async message loader or locale flash on first render.
- The language switcher links to the same pathname and query string under the target locale prefix.
- Theme initialization happens in a pre-paint inline script; `useTheme` renders a stable default during hydration and syncs the stored/system preference after mount. Scroll-reveal elements stay visible without JavaScript via the `html.js` class.

## Blog

Posts are markdown files in `src/modules/blog/content/posts/`, bundled at build time. To publish, add a file and push:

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
- Posts are English-only; article content keeps `lang="en"` while the surrounding UI follows the locale prefix.
- `rss.xml` and `sitemap.xml` are generated at build time (`vite-plugins/blog-feed.ts`). The sitemap lists every localized route with `xhtml:link` hreflang alternates; the English RSS feed points at `/en/blog/*` and includes localized alternate links.
- Localized 404 pages are prerendered at `/{locale}/404`. Cloudflare Pages serves a single root `404.html` (English, `noindex`, non-hydrating static HTML) for unknown paths; `/en/404`, `/pt/404` and `/es/404` remain available as complete localized pages.

## Deployment

Deployed on Cloudflare Pages (`wrangler.jsonc`, output `dist/`), statically with no runtime Worker. `npm run build` runs `react-router build`, then `scripts/export-static.ts` copies `build/client` to `dist/`, creates `dist/404.html` from the English 404 page, and adds flat `<route>.html` siblings so Cloudflare Pages serves clean URLs such as `/en` with HTTP 200 instead of redirecting to `/en/`.

`public/_redirects` handles legacy URLs:

- `/` → `/en` (302)
- `/blog` → `/en/blog` (301)
- `/blog/*` → `/en/blog/:splat` (301, preserving query strings)

CI (`.github/workflows/ci.yml`) runs lint, format check, unit tests with coverage, type-check, build and Playwright browser tests on every push and PR to `main`.

## Monitoring

Errors, performance traces, logs, metrics and browser profiles are sent to Sentry (project `avasconcelos-web`, org `poco-da-panela`).

- Client initialization lives in `src/entry.client.tsx` via `src/shared/lib/sentry.ts`; it runs only in the browser and uses the React Router browser tracing integration. Production samples 10% of traces, development samples all of them.
- `src/shared/lib/telemetry.ts` is the single place for custom logs and metrics: theme changes, language changes, blog post views and 404s. Keep metric attributes low-cardinality; put high-cardinality details in logs.
- Browser profiling is Chromium-only and attaches profiles to sampled traces. `public/_headers` serves the required `Document-Policy: js-profiling` header in production; the Vite dev and preview servers set the same header locally.
- The React error boundary and the root route error boundary report render and route errors with their component stack.
- Source maps are generated and uploaded during `npm run build` only when `SENTRY_AUTH_TOKEN` is set, then deleted from `dist/`. Set it as a Cloudflare Pages build environment variable for the production build; builds without it skip map generation entirely.
- `VITE_SENTRY_DSN` overrides the baked-in public DSN (see `.env.example`).

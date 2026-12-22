# avasconcelos.com

Personal website for Felipe Vasconcelos — built with React, TypeScript, TanStack Start, Vite, and Tailwind CSS.

**Live**: [avasconcelos.com](https://avasconcelos.com)

## Tech Stack

- **React 19** — UI
- **TanStack Start + TanStack Router** — file-based locale routing and static prerendering
- **TypeScript** — type safety
- **Vite** — build tool
- **Tailwind CSS 4** — styling
- **TanStack Query** — async post body cache (one query client per router/request)
- **react-markdown** — blog rendering (GFM + syntax highlighting)
- **Vitest** — unit tests
- **Playwright** — browser and accessibility tests
- **oxlint / oxfmt** — linting and formatting

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command                 | Description                                           |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Start the Vite/TanStack Start dev server              |
| `npm run build`         | Type-check + production build + static prerender      |
| `npm run preview`       | Preview the production build locally (`vite preview`) |
| `npm test`              | Run unit tests with Vitest                            |
| `npm run test:coverage` | Run unit tests with a coverage report                 |
| `npm run test:e2e`      | Run Playwright browser, static output and axe tests   |
| `npm run test:watch`    | Run Vitest in watch mode                              |
| `npm run typecheck`     | Type-check without emitting                           |
| `npm run lint`          | Lint with oxlint (warnings fail)                      |
| `npm run fmt:check`     | Check formatting with oxfmt                           |
| `npm run check`         | Format, lint, type-check and test                     |

## Routing and locales

Public routes are locale-prefixed: `/en`, `/br`, and `/es`, with home, blog index (`/{locale}/blog`) and post (`/{locale}/blog/:slug`) pages. Brazilian Portuguese uses the `br` route segment with `lang="pt-BR"`. Blog posts stay English-only (`<article lang="en">`), while the surrounding UI is translated from synchronously available locale messages. The language switcher is link-based and preserves the current pathname, query string and hash.

TanStack Start prerenders complete HTML for every public locale route at build time into `dist/` (`en/index.html`, etc.), including full post bodies, per-route title/description/canonical/Open Graph/Twitter tags and hreflang alternates. React hydrates over that HTML for client navigation and interactivity.

## Project Structure

Code is organized by module under `src/`:

```
src/
  router.tsx, routeTree.gen.ts  # TanStack Router setup (fresh QueryClient per router)
  routes/                       # file routes: __root, $locale, blog, legacy redirects, 404, splat
  index.css                     # Tailwind + style layer manifest
  styles/                       # tokens, base, motion, markdown layers
  modules/
    home/                       # home-page.tsx + components/ (hero, about, ...)
    blog/                       # pages, components/, hooks/, lib/ (parsing, loading), content/posts/
    not-found/
  shared/
    layout/                     # header controls, page shell, floating control
    components/                 # button, icon-button, loader, theme toggle, language switcher, icons, errors
    config/                     # typed environment access
    hooks/                      # shared hooks (theme, locale, active locale)
    i18n/                       # sync locale messages, provider, locale route helpers
    lib/                        # query client factory, Sentry, theme boot script
    seo/                        # per-route head metadata builder
    utils/

test/                           # unit tests mirroring src/, plus setup + render helpers
e2e/                            # Playwright browser, static output and accessibility tests
```

Each module owns its page(s) and anything only it uses. Code used by more than one module goes in `shared/`. Import with the `@/` alias (e.g. `@/modules/blog/lib/posts`). Unit tests live in `test/`, mirroring the source tree with a `.test.ts` or `.test.tsx` suffix.

## Diagrams

Two self-contained reference diagrams live in `docs/diagrams/` and open directly in a browser (no dev server, not part of the build):

- `repo-structure.html` — how `src/` is layered: router, page modules, shared layer.
- `publish-flow.html` — how a markdown post becomes a live URL: author → GitHub Actions → Vite → Cloudflare Pages.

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

- File name: `YYYY-MM-DD-some-slug.md`. The canonical URL is `/en/blog/some-slug` (the date prefix is dropped); localized copies exist at `/br/blog/some-slug` and `/es/blog/some-slug`.
- Quote titles that contain `: `.
- `draft: true` posts show up in `npm run dev` only. They are excluded from production builds, the RSS feed and the sitemap.
- Post bodies are loaded by the route loader (with a Query cache entry per router) and are present in the prerendered HTML; client navigation still works through the route tree.
- `rss.xml` (English feed) and a localized `sitemap.xml` with `xhtml:link` hreflang alternates are generated at build time (`vite-plugins/blog-feed.ts`; entries listed by `vite-plugins/prerender-routes.ts`).
- Posts are English-only; the surrounding blog UI follows the locale route.

## Deployment

Deployed as a static site on Cloudflare Pages (`wrangler.jsonc`, output `dist/`). No runtime Worker is required for the normal deployment: TanStack Start prerenders every public page at build time into `dist/`, with the SSR build emitted separately to `dist-ssr/` only for local preview/prerender tooling.

- `public/_redirects` redirects `/` → `/en`, `/blog` → `/en/blog`, and `/blog/*` → `/en/blog/:splat` (301).
- `dist/404.html` is a static noindex fallback page. Because Cloudflare Pages supports one `404.html`, not-found pages fall back to English; valid localized routes keep their translated UI.
- Clean URLs resolve from `/{locale}/.../index.html` directories.

CI (`.github/workflows/ci.yml`) runs lint, format check, unit tests with coverage, type-check, build and Playwright browser tests on every push and PR to `main`.

## Monitoring

Errors, performance traces, logs, metrics and browser profiles are sent to Sentry (project `avasconcelos-web`, org `poco-da-panela`).

- Client initialization lives in `src/shared/lib/sentry.ts` and runs from `getRouter()` in the browser, using Sentry's TanStack Router browser tracing integration; production samples 10% of traces, development samples all of them.
- `src/shared/lib/telemetry.ts` is the single place for custom logs and metrics: theme changes, language changes, blog post views and 404s. Keep metric attributes low-cardinality; put high-cardinality details in logs.
- Browser profiling is Chromium-only and attaches profiles to sampled traces. `public/_headers` serves the required `Document-Policy: js-profiling` header in production; the Vite dev and preview servers set the same header locally.
- `AppErrorBoundary` reports render errors with their component stack; route errors render a translated fallback through the router's `errorComponent`.
- Theme is applied before paint by a tiny pre-paint script emitted once through TanStack Router's `ScriptOnce` in the root document (static hosting cannot read `localStorage` on a server); `useTheme` renders deterministic markup for hydration and syncs state in effects.
- Source maps are generated and uploaded during `npm run build` only when `SENTRY_AUTH_TOKEN` is set, then deleted from `dist/`. Set it as a Cloudflare Pages build environment variable for the production build; builds without it skip map generation entirely.
- `VITE_SENTRY_DSN` overrides the baked-in public DSN (see `.env.example`).

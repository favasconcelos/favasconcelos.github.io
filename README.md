# avasconcelos.com

Personal website for Felipe Vasconcelos — built with React, TypeScript, Vite, and Tailwind CSS.

**Live**: [avasconcelos.com](https://avasconcelos.com)

## Tech Stack

- **React 19** — UI
- **React Router** — routing (`/`, `/blog`, `/blog/:slug`)
- **TypeScript** — type safety
- **Vite** — build tool
- **Tailwind CSS 4** — styling
- **TanStack Query** — async post body cache
- **react-markdown** — blog rendering (GFM + syntax highlighting)
- **Vitest** — unit tests
- **oxlint / oxfmt** — linting and formatting

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command              | Description                       |
| -------------------- | --------------------------------- |
| `npm run dev`        | Start dev server                  |
| `npm run build`      | Type-check + production build     |
| `npm run preview`    | Preview production build locally  |
| `npm test`           | Run unit tests with Vitest        |
| `npm run test:watch` | Run Vitest in watch mode          |
| `npm run typecheck`  | Type-check without emitting       |
| `npm run lint`       | Lint with oxlint (warnings fail)  |
| `npm run fmt:check`  | Check formatting with oxfmt       |
| `npm run check`      | Format, lint, type-check and test |

## Project Structure

Code is organized by module under `src/`:

```
src/
  main.tsx, app.tsx, index.css   # entry, providers + routes, global styles
  modules/
    home/                        # home-page.tsx + components/ (hero, about, ...) + hooks/
    blog/                        # pages, components/, hooks/, lib/ (parsing, loading), content/posts/
    not-found/
  shared/
    layout/                      # header controls, page shell, floating control, scroll-to-top
    components/                  # theme toggle, language switcher, icons
    hooks/                       # use-theme, use-page-meta
    i18n/                        # locales + provider
    utils/
```

Each module owns its page(s) and anything only it uses. Code used by more than one module goes in `shared/`. Import with the `@/` alias (e.g. `@/modules/blog/lib/posts`). Unit tests sit next to their source files with a `.test.ts` suffix.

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

- File name: `YYYY-MM-DD-some-slug.md`. The URL is `/blog/some-slug` (the date prefix is dropped).
- Quote titles that contain `: `.
- `draft: true` posts show up in `npm run dev` only. They are excluded from production builds, the RSS feed and the sitemap.
- `rss.xml` and `sitemap.xml` are generated at build time (`vite-plugins/blog-feed.ts`).
- `blog.html` and `blog/<slug>.html` are prerendered at build time (`vite-plugins/blog-prerender.ts`) with per-page title, description, canonical and Open Graph tags, so link previews work without JavaScript.
- Posts are English-only; the surrounding blog UI follows the site language switcher.

## Deployment

Deployed on Cloudflare Pages (`wrangler.jsonc`, output `dist/`). Unknown paths fall back to `index.html`, so `/blog/...` deep links work without extra config.

CI (`.github/workflows/ci.yml`) runs lint, format check, tests, type-check and build on every push and PR to `main`.

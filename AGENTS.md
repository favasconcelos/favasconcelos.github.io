# AGENTS.md

Repo-specific values and conventions that extend `CODE_STANDARDS.md`.

## Values

- Site URL: `https://avasconcelos.com`
- Deploy: Cloudflare Pages, output `dist/` (`wrangler.jsonc`)
- Node: 24 (`.node-version`); package manager: npm with `package-lock.json`
- Blog content: `src/modules/blog/content/posts/*.md`
- Validation: `npm run check` (format, lint, type-check, tests), then `npm run build`

## Layout conventions

- Shared hooks live in `src/shared/hooks/`. Feature-only hooks stay in
  `src/modules/<module>/hooks/` next to the feature that owns them.
- Tests live in `test/`, mirroring the source tree. The `@test` alias points at
  `test/`; `@` still points at `src/`.
- Design tokens live in `src/styles/tokens.css`. Controls use
  `h-control-*` + `rounded-control`; panels use `rounded-panel`. The two radii
  are intentional: pill controls, rounded cards.
- Shared primitives live in `src/shared/components/` (`button`, `icon-button`,
  `loader`, `icon`). Feature views compose them instead of repeating classes.
- Public pages are static Astro routes under `src/pages/`; `src/pages/[locale]`
  renders the public `en`/`pt`/`es` routes (`br` maps to `/pt`).
- `astro.config.ts`, `vitest.config.ts`, `playwright.config.ts` and
  `src/content.config.ts` use relative imports: config files load before the `@`
  alias exists, so the alias cannot be used there.

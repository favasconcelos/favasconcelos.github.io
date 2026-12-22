# 404 page proposals

Five initial directions for a 404 page that feels intentional rather than empty, plus the hybrid combining 3, 4 and 5. Each mockup uses the site's real tokens (`src/styles/tokens.css`), Space Grotesk, header controls and footer, in light and dark themes and at desktop and mobile widths.

| #   | Direction                             | Angle                                 | Effort |
| --- | ------------------------------------- | ------------------------------------- | ------ |
| H   | [Your hybrid](#hybrid)                | Frevo hero + post shelf + route trace | M      |
| 1   | [Errata](#1-errata)                   | Quiet editorial typography            | S      |
| 2   | [The Wayfinder](#2-the-wayfinder)     | Recovery-first search and links       | M      |
| 3   | [O Frevo Sumiu](#3-o-frevo-sumiu)     | Playful inline-SVG frevo umbrella     | S      |
| 4   | [The Margin Note](#4-the-margin-note) | Content-connected detour              | M      |
| 5   | [Unmatched Route](#5-unmatched-route) | Developer route-trace console         | M      |

---

## Hybrid

**The selected mix.** Option 3's centered frevo umbrella hero, option 4's “While you're here” post shelf, and option 5's developer flavor reduced to a compact, expandable route trace under the copy.

![Hybrid — light desktop](./06-hybrid-light.png)

| Dark desktop                                   | Mobile light                                     | Mobile dark                                          |
| ---------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| ![Hybrid — dark desktop](./06-hybrid-dark.png) | ![Hybrid — mobile light](./06-hybrid-mobile.png) | ![Hybrid — mobile dark](./06-hybrid-mobile-dark.png) |

Expanded trace with the working command prompt (`home`, `blog`, `help`):

![Hybrid — expanded route trace](./06-hybrid-expanded.png)

**The look.** The hero stays centered and narrow: frevo `4 ☂ 4` art, existing `h1`, body copy and actions from option 3. Between body and actions sits one compact surface strip: `$ open /en/blog/typo` with the unmatched tail wavy-underlined, a branch hint always visible (`hint: /en/blog is a real route.`), and a disclosure labelled `route trace` that reveals the error, log and interactive prompt. Below a full-width rule, option 4's shelf spreads across `max-w-5xl`: a quiet label column and one ruled card with Latest / Same shelf / First note rows and `All writing →`. One `h1`, one filled primary action.

**Copy.** Reuses option 3's `Page not found` and body, option 5's route-trace and command strings (localized in en/pt-BR/es; commands stay ASCII), and option 4's shelf labels and post metadata. With zero posts the shelf disappears; absent rows are omitted for one or two posts.

**Implementation shape.** Rework `not-found-page.tsx`; add `not-found-art.tsx`, a compact `route-trace.tsx`, `detour-reading-list.tsx`, `pick-detour-posts.ts` and `missing-route.ts`; extend the `notFound` locale keys and the frevo keyframes. The trace mounts its interactive prompt client-side with static fallback markup; post selection uses synchronous `getPosts()` metadata. Tests cover post selection counts, trace commands/history/IME, no-JS fallback, reduced motion and locales.

**Tradeoff.** Keeps personality, discovery and developer flavor without three competing heroes. Slightly taller page; the disclosure adds a little state and the shelf selection logic needs tests. Effort M.

---

## 1. Errata

**Quiet editorial typography.** Treat the missing page as a printer's errata slip: warm paper, one oversized vermillion `404` set as a folio, hairline proof-paper rules and a short, plain-spoken correction.

![Errata — light desktop](./01-errata-light.png)

| Dark desktop                                   | Mobile light                                     | Mobile dark                                          |
| ---------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| ![Errata — dark desktop](./01-errata-dark.png) | ![Errata — mobile light](./01-errata-mobile.png) | ![Errata — mobile dark](./01-errata-mobile-dark.png) |

**The look.** A 12-column grid with the decorative numeral spanning seven columns and copy spanning five. A faint six-column hairline grid sits behind it like ruled proof paper. The heading uses the existing `w-24` accent-to-vermillion rule, and the numeral baseline extends to a small vermillion registration square.

**Copy**

| String   | English                                                                               | Português (BR)                                                                            | Español                                                                                |
| -------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Kicker   | `ERRATA` / `404`                                                                      | `ERRATA` / `404`                                                                          | `ERRATA` / `404`                                                                       |
| Headline | Page not found                                                                        | Página não encontrada                                                                     | Página no encontrada                                                                   |
| Body     | The page you are looking for does not exist. It may have moved, or it was never here. | A página que você procura não existe. Ela pode ter mudado de lugar, ou nunca esteve aqui. | La página que buscas no existe. Puede que se haya movido o que nunca haya estado aquí. |
| Link     | Back to home                                                                          | Voltar para o início                                                                      | Volver al inicio                                                                       |

**Implementation.** Rewrite `src/modules/not-found/not-found-page.tsx`; update `blog.notFoundText` in the three locale files and the not-found page test. No new components, tokens or dependencies.

**Tradeoff.** Fastest to build and very cohesive with the blog. Recovery is limited to one home link plus the existing header; no search or extra destinations.

---

## 2. The Wayfinder

**Recovery-first.** Show the failed path, let people search post metadata right there, offer two clear exits, then list recent posts and a quiet contact line.

![The Wayfinder — light desktop](./02-wayfinder-light.png)

| Dark desktop                                             | Mobile light                                               | Mobile dark                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------- |
| ![The Wayfinder — dark desktop](./02-wayfinder-dark.png) | ![The Wayfinder — mobile light](./02-wayfinder-mobile.png) | ![The Wayfinder — mobile dark](./02-wayfinder-mobile-dark.png) |

**The look.** Same rhythm as the blog index: status trail with the failed path, large heading, accent-to-vermillion rule, a surface search panel, pill buttons, ruled recent-post rows and muted elsewhere links. Typing filters post metadata client-side; an empty panel shows tag chips, and a non-empty query shows up to five results with a live count or no-results sentence. A quiet "Did you mean this post?" row appears when the failed path closely matches a real post slug.

**Copy**

| Key            | English                                                                                                    | Português (BR)                                                                                                               | Español                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Headline       | This page isn't here.                                                                                      | Esta página não está aqui.                                                                                                   | Esta página no está aquí.                                                                                                 |
| Body           | The link may be old or the address may have a typo. Search the blog, or start from one of the links below. | O link pode estar desatualizado ou o endereço pode ter um erro de digitação. Busque no blog ou comece por um destes atalhos. | Puede que el enlace sea antiguo o que la dirección tenga una errata. Busca en el blog o empieza por uno de estos accesos. |
| Search label   | Search the blog                                                                                            | Buscar no blog                                                                                                               | Buscar en el blog                                                                                                         |
| Placeholder    | Title, tag, or topic                                                                                       | Título, tag ou assunto                                                                                                       | Título, etiqueta o tema                                                                                                   |
| Tags label     | Browse by tag                                                                                              | Navegar por tag                                                                                                              | Explorar por etiqueta                                                                                                     |
| Count          | Matches: {count}                                                                                           | Resultados: {count}                                                                                                          | Resultados: {count}                                                                                                       |
| No results     | No posts match “{query}”. Try a tag or browse all posts.                                                   | Nenhum post corresponde a “{query}”. Tente uma tag ou veja todos os posts.                                                   | Ningún post coincide con «{query}». Prueba con una etiqueta o mira todos los posts.                                       |
| Primary        | Back to home                                                                                               | Voltar para o início                                                                                                         | Volver al inicio                                                                                                          |
| Secondary      | All posts                                                                                                  | Todos os posts                                                                                                               | Todos los posts                                                                                                           |
| Recent heading | Recent posts                                                                                               | Posts recentes                                                                                                               | Posts recientes                                                                                                           |
| Elsewhere      | Looking for something else?                                                                                | Procurando outra coisa?                                                                                                      | ¿Buscabas otra cosa?                                                                                                      |
| Hint           | Did you mean this post?                                                                                    | Talvez seja este post?                                                                                                       | ¿Quizás sea este post?                                                                                                    |

**Implementation.** Add a `notFound` message group to the three locales; add a pure `post-index` helper (search, recent posts, closest slug), a search hook and small `post-search`, `recent-posts`, and `elsewhere-links` components. Search uses `getPosts()`/`getTags()` metadata only. The page resolves `/br/...` from the pathname after hydration and sets `document.documentElement.lang`; the static `404.html` starts in English and upgrades.

**Accessibility.** One `main` and one `h1`; tags in a labelled `nav`; visible search label, `type="search"` and plain list of links rather than a combobox; persistent polite live region for match count and no-results text; never autofocus.

**Tradeoff.** Most useful on a growing blog, but the most state and test surface. Search covers metadata only, not full post bodies; tags and "All posts" cover the fallback.

---

## 3. O Frevo Sumiu

**Playful personality, tied to the site's Recife/frevo hero imagery.** The middle zero becomes a frevo umbrella caught mid-step, using the site's gold, surface and vermillion palette.

![O Frevo Sumiu — light desktop](./03-o-frevo-sumiu-light.png)

| Dark desktop                                                 | Mobile light                                                   | Mobile dark                                                        |
| ------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![O Frevo Sumiu — dark desktop](./03-o-frevo-sumiu-dark.png) | ![O Frevo Sumiu — mobile light](./03-o-frevo-sumiu-mobile.png) | ![O Frevo Sumiu — mobile dark](./03-o-frevo-sumiu-mobile-dark.png) |

**The look.** A centered `4 ☂ 4` row in Space Grotesk with one inline-SVG umbrella, small static paper scraps and two tilted digits. Idle motion is a ±3° sway; hovering the art or primary button plays one twirl. Dark mode turns the surface gores into slate seams so the canopy reads like stained glass. No faces, bounce or "Oops!" copy.

**Copy**

| String    | English                                                                          | Português (BR)                                                       | Español                                                        |
| --------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------- |
| Headline  | Page not found                                                                   | Página não encontrada                                                | Página no encontrada                                           |
| Body      | The page you are looking for does not exist. The rest of the site is still here. | A página que você procura não existe. O resto do site continua aqui. | La página que buscas no existe. El resto del sitio sigue aquí. |
| Path chip | `GET {pathname} → 404`                                                           | same                                                                 | same                                                           |
| Primary   | Back to home                                                                     | Voltar para o início                                                 | Volver al inicio                                               |
| Secondary | Read the blog                                                                    | Ler o blog                                                           | Leer el blog                                                   |

**Implementation.** Add `src/modules/not-found/components/not-found-art.tsx` (row, SVG umbrella, scraps, decorative `aria-hidden`); rewrite the page with centered scene, path chip and primary/secondary actions; add the sway/twirl keyframes and reduced-motion guard to `src/styles/motion.css`; update the body copy and add the blog-link string in the three locales.

**Accessibility.** One `h1` with the existing accessible name; all art hidden from assistive tech; path chip is real text; global focus outline and `h-control-md` targets; sway and twirl removed under `prefers-reduced-motion`.

**Tradeoff.** Most distinctive for the least effort, and still calm. Depends on the preloaded font for the digits; more visual risk than the editorial options, but never childish.

---

## 4. The Margin Note

**Content-connected detour.** A folio-sized 404 and one obvious way home, followed by a curated shelf of actual writing instead of a dead end.

![The Margin Note — light desktop](./04-the-margin-note-light.png)

| Dark desktop                                                     | Mobile light                                                       | Mobile dark                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![The Margin Note — dark desktop](./04-the-margin-note-dark.png) | ![The Margin Note — mobile light](./04-the-margin-note-mobile.png) | ![The Margin Note — mobile dark](./04-the-margin-note-mobile-dark.png) |

**The look.** Widens to `max-w-5xl`. Giant `404.` in a left rail and copy on the right; below a full-width rule, a quiet label column and one ruled post card repeating the blog index's rhythm at smaller scale. Three rows are picked from real post metadata: newest ("Latest"), oldest ("First note"), then the remaining post sharing the most tags with newest ("Same shelf"). The error stays first and carries the only filled primary button; the detour sits below a rule in a quieter surface card.

**Copy**

| Key         | English                                                                                                            | Português (BR)                                                                                                  | Español                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Eyebrow     | 404 · Page not found                                                                                               | 404 · Página não encontrada                                                                                     | 404 · Página no encontrada                                                                                        |
| Headline    | This page wandered off.                                                                                            | Esta página se perdeu.                                                                                          | Esta página se perdió.                                                                                            |
| Body        | The link may be old, or it may never have existed. Take a short detour through the notes below, or head back home. | O link pode estar antigo ou nunca ter existido. Dê uma pequena volta pelas notas abaixo ou volte para o início. | El enlace puede ser antiguo o quizá nunca existió. Da un pequeño rodeo por las notas de abajo o vuelve al inicio. |
| Primary     | Back to home                                                                                                       | Voltar para o início                                                                                            | Volver al inicio                                                                                                  |
| Section     | While you're here                                                                                                  | Enquanto você está aqui                                                                                         | Ya que estás aquí                                                                                                 |
| Blurb       | A few notes from the blog. Posts are in English.                                                                   | Algumas notas do blog. Os posts são escritos em inglês.                                                         | Algunas notas del blog. Los posts están escritos en inglés.                                                       |
| Kickers     | Latest / Same shelf / First note                                                                                   | Mais recente / Mesma prateleira / Primeira nota                                                                 | Más reciente / Mismo estante / Primera nota                                                                       |
| All writing | All writing                                                                                                        | Todos os textos                                                                                                 | Todos los textos                                                                                                  |

**Implementation.** Add a pure `pick-detour-posts` helper and `detour-reading-list` component; rewrite the page; add a `notFound` message block to the three locales. `getPosts()` is synchronous metadata already in the bundle, so cards are in the prerendered HTML with no loader and post bodies never load. Cards use `lang="en"`; count/keyword labels are localized. With fewer than three posts, absent rows are omitted; with zero posts, the detour and "All writing" link disappear.

**Accessibility.** Decorative giant numeral while `404` stays in the eyebrow; detour is a labelled `section` with `h2`; post titles are `h3` links with unique names; each row is an `article` with `<time dateTime>`; only colour transitions, disabled under reduced motion.

**Tradeoff.** Turns a dead link into discovery and needs no loader. Selection logic and 0/1/2/3-post cases need tests; the page grows coupled to post metadata.

---

## 5. Unmatched Route

**Developer route-trace console.** A 404 that behaves like a route-resolution trace: highlights the part of the URL that missed, points to the deepest real branch, and offers a tiny working prompt.

![Unmatched Route — light desktop](./05-unmatched-route-light.png)

| Dark desktop                                                     | Mobile light                                                       | Mobile dark                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![Unmatched Route — dark desktop](./05-unmatched-route-dark.png) | ![Unmatched Route — mobile light](./05-unmatched-route-mobile.png) | ![Unmatched Route — mobile dark](./05-unmatched-route-mobile-dark.png) |

**The look.** Existing paper/ink surfaces with monospace output on a `rounded-panel` surface. The failed URL tail is marked with a vermillion wavy underline; the panel header uses the `--code-number` token for `404` and the error line. No traffic lights, scanlines, glow or fake stack frames. Commands `home`, `blog` and `help` work; unknown commands append a short error; Up/Down walks history and Escape clears. Server/static markup renders only the panel header, error and real fallback links (never `/404`); the prompt mounts after hydration. `/br/typo` resolves to `/br`.

**Copy**

| String      | English                                                                      | Português (BR)                                                                     | Español                                                                             |
| ----------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Eyebrow     | 404 · ROUTE TRACE                                                            | 404 · TRACE DA ROTA                                                                | 404 · TRAZA DE LA RUTA                                                              |
| Headline    | This route doesn't exist.                                                    | Esta rota não existe.                                                              | Esta ruta no existe.                                                                |
| Body        | The address isn't in the route tree. Pick a branch that exists:              | O endereço não está na árvore de rotas. Escolha uma rota que existe:               | La dirección no está en el árbol de rutas. Elige una ruta que exista:               |
| Panel label | route trace                                                                  | trace da rota                                                                      | traza de la ruta                                                                    |
| Error       | error: no route matches that path.                                           | erro: nenhuma rota corresponde a esse caminho.                                     | error: ninguna ruta coincide con esa dirección.                                     |
| Hint        | {branch} is a real route.                                                    | {branch} é uma rota real.                                                          | {branch} es una ruta real.                                                          |
| Prompt hint | Type home, blog, or help.                                                    | Digite home, blog ou help.                                                         | Escribe home, blog o help.                                                          |
| Help        | home — go to the home page; blog — open the blog; help — list these commands | home — ir para a página inicial; blog — abrir o blog; help — listar estes comandos | home — ir a la página de inicio; blog — abrir el blog; help — listar estos comandos |
| Unknown     | command not found: {cmd}. Try help.                                          | comando não encontrado: {cmd}. Tente help.                                         | comando no encontrado: {cmd}. Prueba help.                                          |
| Links       | Back to home, Read the blog                                                  | Voltar para o início, Ler o blog                                                   | Volver al inicio, Leer el blog                                                      |

**Implementation.** Add `route-console.tsx` and a pure `resolve-missing-route` helper (`missing-route.ts`); add a `notFound` message group to the locales; map `--color-code-number: var(--code-number)` in `tokens.css`; reuse `PageShell`, `Link`, `buttonVariants`, `font-mono` and existing focus/surface tokens. Input state keeps last six outputs; no autofocus or global key listener.

**Accessibility.** One `h1`; output is `role="log"` with a translated label; visually hidden input label plus description; `focus-within` highlights the prompt row; links remain native anchors before enhancement; no animation.

**Tradeoff.** Strongest dark mode and the most on-brand for a dev blog. Non-developers can ignore the prompt; links remain primary. The route-branch helper must track future routes.

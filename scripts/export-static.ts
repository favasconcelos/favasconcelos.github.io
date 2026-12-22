import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * Writes flat `<route>.html` siblings for every prerendered `<route>/index.html`.
 * Cloudflare Pages redirects `/route` to `/route/` when only a directory index
 * exists; the flat sibling lets the canonical clean URL respond with 200.
 */
function flattenRouteHtmlFiles(rootDir: string, dir = rootDir): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      flattenRouteHtmlFiles(rootDir, fullPath);
      continue;
    }

    if (entry.name === 'index.html' && dir !== rootDir) {
      writeFileSync(`${dir}.html`, readFileSync(fullPath));
    }
  }
}

/**
 * Removes React Router hydration scripts from the static 404 page. The page is
 * served for arbitrary unknown URLs, so hydrating prerendered `/en/404` markup
 * against a different pathname would cause mismatches.
 */
export function stripHydrationScripts(html: string): string {
  return html
    .replace(/<link rel="modulepreload"[^>]*\/?>/g, '')
    .replace(/<script type="module"[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/<script>window\.__reactRouterContext[\s\S]*?<\/script>/g, '');
}

/** Copies the React Router client build into `dist/` and writes the static 404 page. */
export function exportStaticSite(root = process.cwd()): void {
  const clientDir = resolve(root, 'build/client');
  const distDir = resolve(root, 'dist');
  const notFoundFile = join(clientDir, 'en/404/index.html');

  if (!existsSync(clientDir)) {
    throw new Error(`Expected client build at ${clientDir}`);
  }

  if (!existsSync(notFoundFile)) {
    throw new Error(`Expected prerendered 404 page at ${notFoundFile}`);
  }

  rmSync(distDir, { recursive: true, force: true });
  cpSync(clientDir, distDir, { recursive: true });
  writeFileSync(join(distDir, '404.html'), stripHydrationScripts(readFileSync(notFoundFile, 'utf8')));
  flattenRouteHtmlFiles(distDir);

  // `/` is served through `_redirects`; drop the SPA fallbacks so they cannot shadow that redirect.
  for (const fallbackName of ['index.html', '__spa-fallback.html']) {
    const fallbackFile = join(distDir, fallbackName);
    if (existsSync(fallbackFile)) {
      rmSync(fallbackFile);
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  exportStaticSite();
}

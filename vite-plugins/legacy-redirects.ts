import type { Plugin } from 'vite';

export type LegacyRedirect = {
  status: 301 | 302;
  location: string;
};

/** Mirrors the production `_redirects` rules for local dev requests. */
export function resolveLegacyRedirect(rawUrl: string): LegacyRedirect | null {
  const url = new URL(rawUrl, 'http://localhost');
  const { pathname, search } = url;

  if (pathname === '/') {
    return { status: 302, location: `/en${search}` };
  }

  if (pathname === '/blog' || pathname.startsWith('/blog/')) {
    return { status: 301, location: `/en${pathname}${search}` };
  }

  return null;
}

/** Redirects `/` and legacy `/blog*` URLs during local development. */
export function legacyRedirectsPlugin(): Plugin {
  return {
    name: 'legacy-redirects',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const redirect = req.url ? resolveLegacyRedirect(req.url) : null;

        if (!redirect) {
          next();
          return;
        }

        res.statusCode = redirect.status;
        res.setHeader('Location', redirect.location);
        res.end();
      });
    },
  };
}

import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { exportStaticSite } from '../../scripts/export-static.ts';

describe('exportStaticSite', () => {
  it('copies the client build, emits a non-hydrating 404 and flattens route HTML files', () => {
    const root = mkdtempSync(join(tmpdir(), 'rr-static-export-'));
    const clientDir = join(root, 'build/client');
    const files: Record<string, string> = {
      'index.html': '<html>fallback</html>',
      '__spa-fallback.html': '<html>fallback</html>',
      'en/index.html': '<html>home</html>',
      'en/404/index.html': '<html>not found<script type="module">hydrate()</script><script>window.__reactRouterContext = {}</script></html>',
      'en/blog/index.html': '<html>blog</html>',
      'en/blog/hello-world/index.html': '<html>post</html>',
      'en/blog.data': 'data',
      _redirects: '/ /en 302',
    };

    for (const [file, contents] of Object.entries(files)) {
      const fullPath = join(clientDir, file);
      mkdirSync(join(fullPath, '..'), { recursive: true });
      writeFileSync(fullPath, contents);
    }

    try {
      exportStaticSite(root);

      const dist = join(root, 'dist');
      expect(existsSync(join(dist, 'index.html'))).toBe(false);
      expect(existsSync(join(dist, '__spa-fallback.html'))).toBe(false);
      expect(readFileSync(join(dist, '404.html'), 'utf8')).toBe('<html>not found</html>');
      expect(readFileSync(join(dist, 'en.html'), 'utf8')).toBe('<html>home</html>');
      expect(readFileSync(join(dist, 'en/blog.html'), 'utf8')).toBe('<html>blog</html>');
      expect(readFileSync(join(dist, 'en/blog/hello-world.html'), 'utf8')).toBe('<html>post</html>');
      expect(readFileSync(join(dist, 'en/blog.data'), 'utf8')).toBe('data');
      expect(readFileSync(join(dist, '_redirects'), 'utf8')).toBe('/ /en 302');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { blogMetaPlugin } from '../../vite-plugins/blog-meta.ts';

function loadMeta(plugin: ReturnType<typeof blogMetaPlugin>, id: string): string | undefined {
  const load = plugin.load as unknown as (id: string) => string | undefined;
  return load(id);
}

describe('blogMetaPlugin', () => {
  it('turns a markdown file imported with ?meta into a metadata module', () => {
    const dir = mkdtempSync(join(tmpdir(), 'blog-meta-'));
    const file = join(dir, '2026-11-04-hello.md');

    writeFileSync(file, ['---', "title: 'Hello, world'", 'date: 2026-11-04', 'summary: A summary.', 'tags: [meta, tooling]', 'draft: false', '---', '', 'Body.'].join('\n'));

    try {
      const code = loadMeta(blogMetaPlugin(), `${file}?meta`);
      const meta = JSON.parse((code ?? '').replace(/^export default /, '').replace(/;$/, ''));

      expect(meta).toEqual({
        slug: 'hello',
        title: 'Hello, world',
        date: '2026-11-04',
        summary: 'A summary.',
        tags: ['meta', 'tooling'],
        draft: false,
        readingTimeMinutes: 1,
        filename: '2026-11-04-hello.md',
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('ignores ids that are not metadata imports', () => {
    expect(loadMeta(blogMetaPlugin(), '/src/example.ts')).toBeUndefined();
  });
});

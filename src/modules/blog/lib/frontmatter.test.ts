import { describe, expect, it } from 'vitest';

import { splitFrontmatter } from '@/modules/blog/lib/frontmatter';

describe('splitFrontmatter', () => {
  it('splits the YAML frontmatter from the body', () => {
    expect(splitFrontmatter('---\ntitle: Hello\n---\n\nBody.\n')).toEqual({ frontmatter: 'title: Hello', body: '\nBody.\n' });
  });

  it('accepts CRLF line endings', () => {
    expect(splitFrontmatter('---\r\ntitle: Hello\r\n---\r\n\r\nBody.\r\n')).toEqual({ frontmatter: 'title: Hello', body: '\r\nBody.\r\n' });
  });

  it('returns null when the frontmatter is missing', () => {
    expect(splitFrontmatter('# No frontmatter\n')).toBeNull();
  });
});

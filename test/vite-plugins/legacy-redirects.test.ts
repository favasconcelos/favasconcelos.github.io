import { describe, expect, it } from 'vitest';

import { resolveLegacyRedirect } from '../../vite-plugins/legacy-redirects.ts';

describe('resolveLegacyRedirect', () => {
  it('redirects the root to the English home page, preserving the query', () => {
    expect(resolveLegacyRedirect('/?utm=1')).toEqual({ status: 302, location: '/en?utm=1' });
  });

  it('redirects legacy blog URLs to their English locale equivalents', () => {
    expect(resolveLegacyRedirect('/blog')).toEqual({ status: 301, location: '/en/blog' });
    expect(resolveLegacyRedirect('/blog/hello-world?tag=a')).toEqual({ status: 301, location: '/en/blog/hello-world?tag=a' });
  });

  it('leaves localized and asset paths untouched', () => {
    expect(resolveLegacyRedirect('/en/blog')).toBeNull();
    expect(resolveLegacyRedirect('/pt')).toBeNull();
    expect(resolveLegacyRedirect('/assets/app.js')).toBeNull();
  });
});

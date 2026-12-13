import type { JSX } from 'react';

import { CipherPanel } from '@/modules/blog/components/cipher-panel';

type BlogPostLoadingProps = {
  /** Translated status text, passed from `messages.blog.loadingBody`. */
  label: string;
};

/**
 * Article-body placeholder: the decoding panel stretched to the article width
 * with a vertical scan bar, shown while the markdown body loads.
 */
export function BlogPostLoading({ label }: BlogPostLoadingProps): JSX.Element {
  return <CipherPanel label={label} rows={13} indicator="scan" className="min-h-[48vh] text-sm" />;
}

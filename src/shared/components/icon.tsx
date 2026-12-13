import type { JSX } from 'react';

import { Email } from '@/shared/components/icons/email';
import { Github } from '@/shared/components/icons/github';
import { IconType } from '@/shared/components/icons/icon-type';
import { LinkedIn } from '@/shared/components/icons/linked-in';
import { Resume } from '@/shared/components/icons/resume';

type IconProps = {
  type: IconType;
  size?: number;
  className?: string;
};

/** Maps an icon type to its SVG component, forwarding size and class overrides. */
export function Icon({ type, size, className }: IconProps): JSX.Element | null {
  switch (type) {
    case IconType.EMAIL:
      return <Email size={size} className={className} />;
    case IconType.GITHUB:
      return <Github size={size} className={className} />;
    case IconType.RESUME:
      return <Resume size={size} className={className} />;
    case IconType.LINKEDIN:
      return <LinkedIn size={size} className={className} />;
    default:
      return null;
  }
}

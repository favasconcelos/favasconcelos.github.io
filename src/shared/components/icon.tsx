import type { JSX } from 'react';

import { Email } from '@/shared/components/icons/email';
import { Github } from '@/shared/components/icons/github';
import { LinkedIn } from '@/shared/components/icons/linked-in';
import { Resume } from '@/shared/components/icons/resume';

export enum IconType {
  RESUME = 'Resume',
  GITHUB = 'Github',
  LINKEDIN = 'LinkedIn',
  EMAIL = 'E-mail',
}

type IconProps = {
  type: IconType;
};

/** Maps an icon type to its SVG component. */
export function Icon({ type }: IconProps): JSX.Element | null {
  switch (type) {
    case IconType.EMAIL:
      return <Email />;
    case IconType.GITHUB:
      return <Github />;
    case IconType.RESUME:
      return <Resume />;
    case IconType.LINKEDIN:
      return <LinkedIn />;
    default:
      return null;
  }
}

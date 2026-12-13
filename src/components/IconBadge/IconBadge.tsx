import type { ReactNode } from 'react';
import type { IconComponent } from '../../types';
import cx from '../../utils/cx';
import './IconBadge.css';

export type IconBadgeSize = 'md' | 'lg';

export type IconBadgeProps = {
  icon: IconComponent;
  size?: IconBadgeSize;
  className?: string;
};

export default function IconBadge({ icon: Icon, size = 'md', className }: IconBadgeProps): ReactNode {
  return (
    <span className={cx('icon-badge', `icon-badge-${size}`, className)}>
      <Icon aria-hidden="true" />
    </span>
  );
}

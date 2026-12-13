import type { ReactNode } from 'react';
import cx from '../../utils/cx';
import SectionTitle from './SectionTitle';

export type SectionProps = {
  id: string;
  children: ReactNode;
  title?: string;
  highlight?: string;
  muted?: boolean;
  className?: string;
};

export default function Section({
  id,
  children,
  title,
  highlight,
  muted = false,
  className,
}: SectionProps): ReactNode {
  return (
    <section id={id} className={cx('section', muted && 'section-muted', className)}>
      <div className="container">
        {title && <SectionTitle title={title} highlight={highlight} />}
        {children}
      </div>
    </section>
  );
}

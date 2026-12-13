import type { ReactNode } from 'react';
import useInView from '../../hooks/useInView';
import cx from '../../utils/cx';

export type FadeInProps = {
  children: ReactNode;
  className?: string;
  testId?: string;
};

export default function FadeIn({ children, className, testId }: FadeInProps): ReactNode {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-testid={testId}
      className={cx('fade-in', isVisible && 'visible', className)}
    >
      {children}
    </div>
  );
}

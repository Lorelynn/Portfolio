import type { ReactNode } from 'react';
import cx from '../../utils/cx';
import FadeIn from '../FadeIn/FadeIn';
import './Card.css';

export type CardLift = 'sm' | 'md';

export type CardProps = {
  children: ReactNode;
  className?: string;
  testId?: string;
  lift?: CardLift;
};

export default function Card({ children, className, testId, lift = 'md' }: CardProps): ReactNode {
  return (
    <FadeIn className={cx('card', `card-lift-${lift}`, className)} testId={testId}>
      {children}
    </FadeIn>
  );
}

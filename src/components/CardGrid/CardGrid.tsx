import { Children } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import cx from '../../utils/cx';
import './CardGrid.css';

export type CardGridProps = {
  children: ReactNode;
  minItemWidth?: number;
  maxVisible?: number;
};

export default function CardGrid({
  children,
  minItemWidth = 280,
  maxVisible,
}: CardGridProps): ReactNode {
  const isScrollable = maxVisible !== undefined && Children.count(children) > maxVisible;

  const style = {
    '--min-item-width': `${minItemWidth}px`,
    '--visible-count': maxVisible,
  } as CSSProperties;

  return (
    <div
      className={cx('card-grid', isScrollable && 'card-grid-scroll')}
      style={style}
      tabIndex={isScrollable ? 0 : undefined}
    >
      {children}
    </div>
  );
}

import type { ReactNode } from 'react';
import useScrollY from '../../hooks/useScrollY';
import './ScrollProgress.css';

export default function ScrollProgress(): ReactNode {
  const scrollY = useScrollY();
  const { scrollHeight, clientHeight } = document.documentElement;
  const maxScroll = scrollHeight - clientHeight;
  const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;

  return (
    <div
      className="scroll-progress"
      style={{ width: `${progress}%` }}
      role="presentation"
      data-testid="scroll-progress"
    />
  );
}

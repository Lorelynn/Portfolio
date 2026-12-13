import type { ReactNode } from 'react';
import './Timeline.css';

export type TimelineProps = {
  children: ReactNode;
};

export default function Timeline({ children }: TimelineProps): ReactNode {
  return <div className="timeline">{children}</div>;
}

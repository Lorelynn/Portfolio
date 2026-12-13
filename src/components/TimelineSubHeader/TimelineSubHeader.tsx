import type { ReactNode } from 'react';
import './TimelineSubHeader.css';

export type TimelineSubHeaderProps = {
  title: string;
  desc?: string;
};

export default function TimelineSubHeader({ title, desc }: TimelineSubHeaderProps): ReactNode {
  return (
    <div className="timeline-sub-header">
      <h4 className="timeline-sub-header-title">{title}</h4>
      {desc && <p className="timeline-sub-header-desc">{desc}</p>}
    </div>
  );
}

import type { ReactNode } from 'react';
import type { IconComponent } from '../../types';
import './TimelineHeader.css';

export type TimelineHeaderProps = {
  title: string;
  icon?: IconComponent;
  testId?: string;
};

export default function TimelineHeader({ title, icon: Icon, testId }: TimelineHeaderProps): ReactNode {
  return (
    <div className="timeline-header" data-testid={testId}>
      <span className="timeline-header-icon">{Icon && <Icon aria-hidden="true" />}</span>
      <h3 className="timeline-header-title">{title}</h3>
    </div>
  );
}

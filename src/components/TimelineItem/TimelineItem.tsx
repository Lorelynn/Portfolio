import type { ReactNode } from 'react';
import FadeIn from '../FadeIn/FadeIn';
import TimelineSubHeader from '../TimelineSubHeader/TimelineSubHeader';
import './TimelineItem.css';

export type TimelineItemProps = {
  period: string;
  title: string;
  desc?: string;
  highlights?: string[];
  testId?: string;
};

export default function TimelineItem({
  period,
  title,
  desc,
  highlights,
  testId,
}: TimelineItemProps): ReactNode {
  return (
    <FadeIn className="timeline-item" testId={testId}>
      <span className="timeline-item-marker" aria-hidden="true" />
      <p className="timeline-item-period">{period}</p>
      <div className="timeline-item-content">
        <TimelineSubHeader title={title} desc={desc} />
        {highlights && highlights.length > 0 && (
          <ul className="timeline-item-highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
      </div>
    </FadeIn>
  );
}

import type { ReactNode } from 'react';
import Section from '../components/Section/Section';
import Timeline from '../components/Timeline/Timeline';
import TimelineHeader from '../components/TimelineHeader/TimelineHeader';
import TimelineItem from '../components/TimelineItem/TimelineItem';
import { SECTIONS } from '../constants/sections';
import useTranslation from '../hooks/useTranslation';
import type { JourneyGroup, SectionConfig } from '../types';
import './JourneySection.css';

export type JourneySectionProps = {
  groups: JourneyGroup[];
  config?: SectionConfig;
};

export default function JourneySection({
  groups,
  config = SECTIONS.journey,
}: JourneySectionProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Section id={config.id} title={config.titleKey && t(config.titleKey)} muted>
      <div className="journey">
        {groups.map((group) => (
          <div key={group.id} className="journey-group">
            <TimelineHeader
              title={t(group.titleKey)}
              icon={group.icon}
              testId={`journey-group-${group.key}`}
            />
            <Timeline>
              {group.entries.map((entry) => (
                <TimelineItem
                  key={entry.id}
                  period={t(entry.periodKey)}
                  title={t(entry.titleKey)}
                  desc={t(entry.descKey)}
                  highlights={entry.highlightKeys?.map((key) => t(key))}
                  testId={`timeline-item-${entry.key}`}
                />
              ))}
            </Timeline>
          </div>
        ))}
      </div>
    </Section>
  );
}

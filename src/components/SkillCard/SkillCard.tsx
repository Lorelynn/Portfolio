import type { ReactNode } from 'react';
import type { Skill } from '../../types';
import Card from '../Card/Card';
import IconBadge from '../IconBadge/IconBadge';
import './SkillCard.css';

export type SkillCardProps = Pick<Skill, 'tools' | 'icon'> & {
  title: string;
  description: string;
  testId?: string;
};

export default function SkillCard({
  title,
  tools,
  description,
  icon,
  testId,
}: SkillCardProps): ReactNode {
  return (
    <Card className="skill-card" testId={testId}>
      <IconBadge icon={icon} size="lg" className="skill-card-icon" />
      <h3 className="skill-card-title">{title}</h3>
      <p className="skill-card-tools">{tools}</p>
      <p className="skill-card-description">{description}</p>
    </Card>
  );
}

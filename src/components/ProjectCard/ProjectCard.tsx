import type { ReactNode } from 'react';
import type { Project } from '../../types';
import Button from '../Button/Button';
import Card from '../Card/Card';
import { ExternalLink } from '../icons';
import './ProjectCard.css';

export type ProjectCardProps = Pick<Project, 'title' | 'href' | 'icon'> & {
  description: string;
  linkLabel: string;
  testId?: string;
};

export default function ProjectCard({
  title,
  description,
  href,
  icon: Icon,
  linkLabel,
  testId,
}: ProjectCardProps): ReactNode {
  return (
    <Card className="project-card" testId={testId}>
      <div className="project-card-banner">
        <Icon aria-hidden="true" />
      </div>
      <div className="project-card-body">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
        <Button
          label={linkLabel}
          href={href}
          target="_blank"
          endIcon={<ExternalLink />}
          testId={testId ? `${testId}-link` : undefined}
        />
      </div>
    </Card>
  );
}

import type { ReactNode } from 'react';
import CardGrid from '../components/CardGrid/CardGrid';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import Section from '../components/Section/Section';
import { SECTIONS } from '../constants/sections';
import useTranslation from '../hooks/useTranslation';
import type { Project, SectionConfig } from '../types';

export type ProjectsSectionProps = {
  projects: Project[];
  config?: SectionConfig;
};

export default function ProjectsSection({
  projects,
  config = SECTIONS.projects,
}: ProjectsSectionProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Section id={config.id} title={config.titleKey && t(config.titleKey)} muted>
      <CardGrid minItemWidth={300} maxVisible={3}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={t(project.descriptionKey)}
            href={project.href}
            icon={project.icon}
            linkLabel={t(project.linkLabelKey ?? 'projects.viewProject')}
            testId={`project-card-${project.key}`}
          />
        ))}
      </CardGrid>
    </Section>
  );
}

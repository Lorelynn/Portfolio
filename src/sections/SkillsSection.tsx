import type { ReactNode } from 'react';
import CardGrid from '../components/CardGrid/CardGrid';
import Section from '../components/Section/Section';
import SkillCard from '../components/SkillCard/SkillCard';
import { SECTIONS } from '../constants/sections';
import useTranslation from '../hooks/useTranslation';
import type { SectionConfig, Skill } from '../types';

export type SkillsSectionProps = {
  skills: Skill[];
  config?: SectionConfig;
};

export default function SkillsSection({
  skills,
  config = SECTIONS.skills,
}: SkillsSectionProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Section id={config.id} title={config.titleKey && t(config.titleKey)}>
      <CardGrid minItemWidth={280}>
        {skills.map((skill) => (
          <SkillCard
            key={skill.id}
            title={t(skill.titleKey)}
            tools={skill.tools}
            description={t(skill.descriptionKey)}
            icon={skill.icon}
            testId={`skill-card-${skill.key}`}
          />
        ))}
      </CardGrid>
    </Section>
  );
}

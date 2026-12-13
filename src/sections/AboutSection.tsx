import type { ReactNode } from 'react';
import FadeIn from '../components/FadeIn/FadeIn';
import Section from '../components/Section/Section';
import { SECTIONS } from '../constants/sections';
import useTranslation from '../hooks/useTranslation';
import type { AboutConfig, SectionConfig } from '../types';
import './AboutSection.css';

export type AboutSectionProps = AboutConfig & {
  config?: SectionConfig;
};

export default function AboutSection({
  photo,
  photoAlt,
  headingKey,
  descriptionKey,
  config = SECTIONS.about,
}: AboutSectionProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Section
      id={config.id}
      title={config.titleKey && t(config.titleKey)}
      highlight={config.highlightKey && t(config.highlightKey)}
    >
      <FadeIn className="about">
        <div className="about-photo">
          <img src={photo} alt={photoAlt} />
        </div>
        <div className="about-content">
          <h3 className="about-heading">{t(headingKey)}</h3>
          <p className="about-text">{t(descriptionKey)}</p>
        </div>
      </FadeIn>
    </Section>
  );
}

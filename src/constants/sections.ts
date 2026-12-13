import type { SectionConfig } from '../types';

export const SECTIONS = {
  home: { id: 'home' },
  about: {
    id: 'aboutus',
    titleKey: 'sections.about.title',
    highlightKey: 'sections.about.highlight',
  },
  journey: { id: 'journey', titleKey: 'sections.journey' },
  skills: { id: 'skills', titleKey: 'sections.skills' },
  projects: { id: 'projects', titleKey: 'sections.projects' },
  contact: { id: 'contact', titleKey: 'sections.contact' },
} satisfies Record<string, SectionConfig>;

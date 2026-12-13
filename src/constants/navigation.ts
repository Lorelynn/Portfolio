import type { NavLink } from '../types';
import { SECTIONS } from './sections';

export const LIST_NAV: NavLink[] = [
  { id: 1, key: 'home', titleKey: 'nav.home', href: `#${SECTIONS.home.id}` },
  { id: 2, key: 'about', titleKey: 'nav.about', href: `#${SECTIONS.about.id}` },
  { id: 3, key: 'journey', titleKey: 'nav.journey', href: `#${SECTIONS.journey.id}` },
  { id: 4, key: 'skills', titleKey: 'nav.skills', href: `#${SECTIONS.skills.id}` },
  { id: 5, key: 'projects', titleKey: 'nav.projects', href: `#${SECTIONS.projects.id}` },
  { id: 6, key: 'contact', titleKey: 'nav.contact', href: `#${SECTIONS.contact.id}` },
];

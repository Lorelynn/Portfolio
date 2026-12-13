import { Code, PenTool } from '../components/icons';
import type { Skill } from '../types';

export const LIST_SKILLS: Skill[] = [
  {
    id: 1,
    key: 'website-development',
    titleKey: 'skills.websiteDevelopment.title',
    tools: 'HTML, CSS, JavaScript, Laravel, MySQL',
    descriptionKey: 'skills.websiteDevelopment.description',
    icon: Code,
  },
  {
    id: 2,
    key: 'ui-ux-design',
    titleKey: 'skills.uiUxDesign.title',
    tools: 'Figma',
    descriptionKey: 'skills.uiUxDesign.description',
    icon: PenTool,
  },
];

import type { IconComponent } from './common.types';
import type { TranslationKey } from './i18n.types';

export type Skill = {
  id: number;
  key: string;
  titleKey: TranslationKey;
  tools: string;
  descriptionKey: TranslationKey;
  icon: IconComponent;
};

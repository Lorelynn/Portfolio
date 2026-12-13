import type { IconComponent } from './common.types';
import type { TranslationKey } from './i18n.types';

export type Project = {
  id: number;
  key: string;
  title: string;
  descriptionKey: TranslationKey;
  href: string;
  icon: IconComponent;
  linkLabelKey?: TranslationKey;
};

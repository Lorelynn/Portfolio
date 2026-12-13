import type { IconComponent } from './common.types';
import type { TranslationKey } from './i18n.types';

export type ContactInfo = {
  id: number;
  key: string;
  titleKey: TranslationKey;
  value: string;
  href?: string;
  icon: IconComponent;
};

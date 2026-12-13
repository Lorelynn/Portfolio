import type { TranslationKey } from './i18n.types';

export type SectionConfig = {
  id: string;
  titleKey?: TranslationKey;
  highlightKey?: TranslationKey;
};

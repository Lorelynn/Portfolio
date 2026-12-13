import type { TranslationKey } from './i18n.types';

export type NavLink = {
  id: number;
  key: string;
  titleKey: TranslationKey;
  href: string;
};

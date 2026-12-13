import type { TranslationKey } from './i18n.types';

export type HeaderConfig = {
  logoKey: TranslationKey;
};

export type HeroConfig = {
  title: string;
  subtitleKey: TranslationKey;
  ctaLabelKey: TranslationKey;
  ctaHref: string;
};

export type AboutConfig = {
  photo: string;
  photoAlt: string;
  headingKey: TranslationKey;
  descriptionKey: TranslationKey;
};

export type FooterConfig = {
  name: string;
};

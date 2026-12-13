import type en from '../locales/en';

export type Language = 'en' | 'id';

export type TranslationObject = {
  [key: string]: string | TranslationObject;
};

type LeafKeys<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : LeafKeys<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = LeafKeys<typeof en>;

export type TranslationValues = Record<string, string | number>;

export type LanguageOption = {
  id: number;
  key: Language;
  label: string;
  name: string;
};

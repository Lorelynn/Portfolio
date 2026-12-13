import type { Language, LanguageOption } from '../types';

export const DEFAULT_LANGUAGE: Language = 'en';

export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

export const LIST_LANGUAGES: LanguageOption[] = [
  { id: 1, key: 'en', label: 'EN', name: 'English' },
  { id: 2, key: 'id', label: 'ID', name: 'Bahasa Indonesia' },
];

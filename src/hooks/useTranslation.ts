import { useCallback, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { TRANSLATIONS } from '../locales';
import type { TranslationKey, TranslationObject, TranslationValues } from '../types';

const getNestedValue = (source: TranslationObject, path: string): string | undefined => {
  const value = path
    .split('.')
    .reduce<string | TranslationObject | undefined>(
      (accumulator, part) => (typeof accumulator === 'object' ? accumulator[part] : undefined),
      source,
    );

  return typeof value === 'string' ? value : undefined;
};

export default function useTranslation() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useTranslation must be used inside LanguageProvider');
  }

  const { language, setLanguage } = context;
  const translation = TRANSLATIONS[language];

  const t = useCallback(
    (key: TranslationKey, values?: TranslationValues): string => {
      let text = getNestedValue(translation, key) ?? key;

      if (values) {
        Object.entries(values).forEach(([placeholder, value]) => {
          text = text.replace(new RegExp(`{{\\s*${placeholder}\\s*}}`, 'g'), String(value));
        });
      }

      return text;
    },
    [translation],
  );

  return { t, language, setLanguage };
}

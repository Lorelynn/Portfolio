import type { ReactNode } from 'react';
import { LIST_LANGUAGES } from '../../constants/languages';
import useTranslation from '../../hooks/useTranslation';
import cx from '../../utils/cx';
import './LanguageSwitcher.css';

export default function LanguageSwitcher(): ReactNode {
  const { t, language, setLanguage } = useTranslation();

  return (
    <div className="language-switcher" role="group" aria-label={t('common.language')}>
      {LIST_LANGUAGES.map((option) => {
        const isActive = option.key === language;

        return (
          <button
            key={option.id}
            type="button"
            lang={option.key}
            aria-label={option.name}
            aria-pressed={isActive}
            data-testid={`language-${option.key}`}
            className={cx(
              'language-switcher-option',
              isActive && 'language-switcher-option-active',
            )}
            onClick={() => setLanguage(option.key)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

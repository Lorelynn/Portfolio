import type { ReactNode } from 'react';
import useTranslation from '../../hooks/useTranslation';
import './LoadingSpinner.css';

export type LoadingSpinnerProps = {
  message?: string;
  testId?: string;
};

export default function LoadingSpinner({
  message,
  testId = 'loading-spinner',
}: LoadingSpinnerProps): ReactNode {
  const { t } = useTranslation();

  return (
    <div className="loading-container" role="status" aria-live="polite" data-testid={testId}>
      <div className="loading-content">
        <div className="loading-spinner" />
        <p className="loading-text">{message ?? t('common.loading')}</p>
      </div>
    </div>
  );
}

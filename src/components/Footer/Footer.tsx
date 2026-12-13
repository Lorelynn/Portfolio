import type { ReactNode } from 'react';
import useTranslation from '../../hooks/useTranslation';
import type { FooterConfig } from '../../types';
import './Footer.css';

export type FooterProps = FooterConfig & {
  year?: number;
};

export default function Footer({ name, year = new Date().getFullYear() }: FooterProps): ReactNode {
  const { t } = useTranslation();

  return (
    <footer className="footer" data-testid="footer">
      <div className="container">
        <p>{t('footer.rights', { year, name })}</p>
      </div>
    </footer>
  );
}

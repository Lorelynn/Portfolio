import type { ReactNode } from 'react';
import useMobileMenu from '../../hooks/useMobileMenu';
import useScrollY from '../../hooks/useScrollY';
import useTranslation from '../../hooks/useTranslation';
import type { HeaderConfig, NavLink } from '../../types';
import cx from '../../utils/cx';
import { BurgerMenu, Close } from '../icons';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import './Header.css';

export type HeaderProps = HeaderConfig & {
  links: NavLink[];
};

const SCROLLED_OFFSET = 50;
const NAV_ID = 'primary-navigation';

export default function Header({ logoKey, links }: HeaderProps): ReactNode {
  const { t } = useTranslation();
  const scrollY = useScrollY();
  const { isOpen, toggle, close, containerRef } = useMobileMenu();

  return (
    <nav
      ref={containerRef}
      data-testid="header"
      className={cx('header', scrollY > SCROLLED_OFFSET && 'header-scrolled')}
    >
      <div className="header-container">
        <a href="#home" className="header-logo">
          {t(logoKey)}
        </a>
        <ul id={NAV_ID} className={cx('header-links', isOpen && 'header-links-open')}>
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="header-link"
                data-testid={`nav-link-${link.key}`}
                onClick={close}
              >
                {t(link.titleKey)}
              </a>
            </li>
          ))}
        </ul>
        <div className="header-actions">
          <LanguageSwitcher />
          <button
            type="button"
            className="header-toggle"
            aria-label={isOpen ? t('common.closeMenu') : t('common.openMenu')}
            aria-expanded={isOpen}
            aria-controls={NAV_ID}
            data-testid="header-toggle"
            onClick={toggle}
          >
            {isOpen ? <Close /> : <BurgerMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
}

import type { ReactNode } from 'react';
import { SECTIONS } from '../../constants/sections';
import useTranslation from '../../hooks/useTranslation';
import useTypewriter from '../../hooks/useTypewriter';
import type { HeroConfig } from '../../types';
import Button from '../Button/Button';
import { ArrowRight } from '../icons';
import './Hero.css';

export type HeroProps = HeroConfig & {
  id?: string;
};

const TYPING_SPEED = 100;
const TYPING_START_DELAY = 1000;

export default function Hero({
  title,
  subtitleKey,
  ctaLabelKey,
  ctaHref,
  id = SECTIONS.home.id,
}: HeroProps): ReactNode {
  const { t } = useTranslation();
  const typedTitle = useTypewriter(title, TYPING_SPEED, TYPING_START_DELAY);

  return (
    <section id={id} className="hero">
      <div className="hero-content">
        <h1 className="hero-title" aria-label={title}>
          {typedTitle}
        </h1>
        <p className="hero-subtitle">{t(subtitleKey)}</p>
        <Button
          label={t(ctaLabelKey)}
          href={ctaHref}
          variant="secondary"
          size="lg"
          shape="pill"
          endIcon={<ArrowRight />}
          className="hero-cta"
          testId="hero-cta"
        />
      </div>
    </section>
  );
}

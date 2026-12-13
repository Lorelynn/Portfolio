import type { ReactNode } from 'react';
import FadeIn from '../FadeIn/FadeIn';

export type SectionTitleProps = {
  title: string;
  highlight?: string;
};

export default function SectionTitle({ title, highlight }: SectionTitleProps): ReactNode {
  return (
    <FadeIn>
      <h2 className="section-title">
        {highlight && <span className="section-title-highlight">{highlight} </span>}
        {title}
      </h2>
    </FadeIn>
  );
}

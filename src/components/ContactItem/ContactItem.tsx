import type { ReactNode } from 'react';
import type { ContactInfo } from '../../types';
import Card from '../Card/Card';
import IconBadge from '../IconBadge/IconBadge';
import './ContactItem.css';

export type ContactItemProps = Pick<ContactInfo, 'value' | 'icon' | 'href'> & {
  title: string;
  testId?: string;
};

export default function ContactItem({
  title,
  value,
  icon,
  href,
  testId,
}: ContactItemProps): ReactNode {
  return (
    <Card className="contact-item" lift="sm" testId={testId}>
      <IconBadge icon={icon} size="md" />
      <div>
        <h3 className="contact-item-title">{title}</h3>
        {href ? (
          <a className="contact-item-value" href={href}>
            {value}
          </a>
        ) : (
          <p className="contact-item-value">{value}</p>
        )}
      </div>
    </Card>
  );
}

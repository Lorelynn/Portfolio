import type { ReactNode } from 'react';
import ContactItem from '../components/ContactItem/ContactItem';
import Section from '../components/Section/Section';
import { SECTIONS } from '../constants/sections';
import useTranslation from '../hooks/useTranslation';
import type { ContactInfo, SectionConfig } from '../types';
import './ContactSection.css';

export type ContactSectionProps = {
  contacts: ContactInfo[];
  config?: SectionConfig;
};

export default function ContactSection({
  contacts,
  config = SECTIONS.contact,
}: ContactSectionProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Section id={config.id} title={config.titleKey && t(config.titleKey)}>
      <div className="contact-list">
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            title={t(contact.titleKey)}
            value={contact.value}
            href={contact.href}
            icon={contact.icon}
            testId={`contact-item-${contact.key}`}
          />
        ))}
      </div>
    </Section>
  );
}

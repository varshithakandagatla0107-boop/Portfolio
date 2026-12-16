import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { LINKS } from '../../data/links';
import { PROFILE } from '../../data/profile';
import { isPlaceholder } from '../../utils/isPlaceholder';
import { Section } from '../layout/Section';
import './sections.css';

const CONTACT_BUTTONS = [
  {
    id: 'email',
    label: 'Email me',
    value: LINKS.email,
    type: 'email',
    icon: Mail,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: LINKS.linkedin,
    type: 'url',
    icon: Linkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: LINKS.github,
    type: 'url',
    icon: Github,
  },
  {
    id: 'resume',
    label: 'Resume',
    value: LINKS.resume,
    type: 'url',
    icon: FileText,
  },
];

/**
 * Say hello section inside a bright yellow block with large pill buttons.
 */
export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading" band="cream">
      <div className="say-hello-box">
        <p className="t-mono" style={{ marginBottom: '12px' }}>
          {PROFILE.sectionHeaders.contact.title}
        </p>

        <h2 id="contact-heading" className="t-h1 say-hello-box__title">
          {PROFILE.contact.headline}
        </h2>

        <p className="t-body say-hello-box__copy">
          {PROFILE.contact.description}
        </p>

        <div className="say-hello-actions">
          {CONTACT_BUTTONS.map((item) => {
            const Icon = item.icon;
            const placeholder = isPlaceholder(item.value);

            if (placeholder) {
              return (
                <span
                  key={item.id}
                  className="btn btn--secondary"
                  aria-disabled="true"
                  title="Coming soon"
                  style={{ opacity: 0.7, cursor: 'not-allowed' }}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label} — coming soon</span>
                </span>
              );
            }

            const href =
              item.type === 'email' && !item.value.startsWith('mailto:')
                ? `mailto:${item.value}`
                : item.value;
            const isExternal = item.type !== 'email';

            return (
              <a
                key={item.id}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="btn btn--secondary"
              >
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

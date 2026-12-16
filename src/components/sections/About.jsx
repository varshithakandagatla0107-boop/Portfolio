import { useState } from 'react';
import { LINKS } from '../../data/links';
import { PROFILE } from '../../data/profile';
import { isPlaceholder } from '../../utils/isPlaceholder';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import './sections.css';

/**
 * About me section on a soft yellow band with portrait thumbnail, first-person story,
 * ruled quick-fact strip, and personal working notes.
 */
export function About() {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = !isPlaceholder(LINKS.photo) && !imgFailed;
  const header = PROFILE.sectionHeaders.about;

  return (
    <Section id="about" labelledBy="about-heading" band="yellow">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="about-heading"
      />

      <div className="about-layout">
        {showPhoto ? (
          <div className="about-portrait">
            <img
              src={LINKS.photo}
              alt={LINKS.photoAlt || `Portrait of ${PROFILE.fullName}`}
              width={720}
              height={842}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="about-portrait__img"
            />
          </div>
        ) : (
          <div className="about-portrait" aria-hidden="true">
            <span className="t-h3">{PROFILE.initials}</span>
          </div>
        )}

        <div className="about-story">
          {PROFILE.about.paragraphs.map((paragraph, index) => (
            <p key={index} className="t-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <dl className="about-facts">
        {PROFILE.about.quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt className="about-fact__label">{fact.label}</dt>
            <dd className="t-body about-fact__value">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="about-notes">
        {PROFILE.about.personalNotes.map((note) => (
          <div key={note.id} className="about-note">
            <h3 className="t-body about-note__label">{note.label}</h3>
            <p className="t-small t-muted">{note.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

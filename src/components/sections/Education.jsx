import { EDUCATION } from '../../data/education';
import { PROFILE } from '../../data/profile';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import './sections.css';

/**
 * School section with degree, university, study years, and yellow CGPA stamp.
 */
export function Education() {
  const header = PROFILE.sectionHeaders.education;

  return (
    <Section id="education" labelledBy="education-heading" band="cream">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="education-heading"
      />

      <div className="school-block">
        <div>
          <h3 className="t-h2" style={{ marginBottom: '8px' }}>
            {EDUCATION.degree}
          </h3>
          <p className="t-body t-muted">
            {EDUCATION.institution} · {EDUCATION.location}
          </p>
          <p className="t-small" style={{ fontWeight: 700, marginTop: '8px' }}>
            {EDUCATION.years}
          </p>
        </div>

        <div className="school-cgpa-stamp">
          <p className="t-mono" style={{ marginBottom: '4px' }}>
            Current CGPA
          </p>
          <p className="school-cgpa-stamp__score">{EDUCATION.cgpa}</p>
        </div>
      </div>
    </Section>
  );
}

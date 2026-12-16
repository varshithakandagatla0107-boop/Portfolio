import { INTERESTS } from '../../data/interests';
import { LANGUAGES } from '../../data/languages';
import { PROFILE } from '../../data/profile';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import { Chip } from '../ui/Chip';
import './sections.css';

/**
 * Languages and things I love section on a soft yellow band without icons or proficiency bars.
 */
export function LanguagesInterests() {
  const header = PROFILE.sectionHeaders.languagesInterests;

  return (
    <Section id="languages-interests" labelledBy="languages-interests-heading" band="yellow">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="languages-interests-heading"
      />

      <div className="lang-int-grid">
        <div>
          <h3 className="t-h3">Languages</h3>
          <ul className="lang-list">
            {LANGUAGES.map((lang) => (
              <li key={lang.name} className="lang-row">
                <span className="t-body" style={{ fontWeight: 700 }}>
                  {lang.name}
                </span>
                <Chip variant={lang.level === 'Currently learning' ? 'yellow' : 'default'}>
                  {lang.level}
                </Chip>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="t-h3">Things I love outside & inside tech</h3>
          <div className="interests-cloud">
            {INTERESTS.map((interest) => (
              <Chip key={interest.name}>{interest.name}</Chip>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

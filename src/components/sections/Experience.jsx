import { EXPERIENCE } from '../../data/experience';
import { PROFILE } from '../../data/profile';
import { cx } from '../../utils/cx';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import { Badge } from '../ui/Badge';
import './sections.css';

/**
 * Simple vertical work history list with status stickers ("Working here now" / "Finished").
 */
export function Experience() {
  const header = PROFILE.sectionHeaders.experience;

  return (
    <Section id="experience" labelledBy="experience-heading" band="cream">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="experience-heading"
      />

      <div className="work-list">
        {EXPERIENCE.map((item) => (
          <article
            key={item.id}
            className={cx('work-entry', item.isCurrent && 'work-entry--current')}
          >
            <div className="work-entry__head">
              <h3 className="t-h2">{item.role}</h3>
              <Badge variant={item.isCurrent ? 'in-progress' : 'completed'}>
                {item.status}
              </Badge>
            </div>

            <p className="t-body" style={{ fontWeight: 700 }}>
              {item.company}
            </p>

            <div className="work-entry__meta t-small">
              <span>{item.duration}</span>
              {item.mode && <span>· {item.mode}</span>}
            </div>

            <p className="t-body">{item.summary}</p>

            <ul className="work-entry__bullets t-small">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

import { PROFILE } from '../../data/profile';
import { SKILL_GROUPS } from '../../data/skills';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import './sections.css';

/**
 * Plain-language grouped skill columns with short explanations and zero percentages.
 */
export function Skills() {
  const header = PROFILE.sectionHeaders.skills;

  return (
    <Section id="skills" labelledBy="skills-heading" band="cream">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="skills-heading"
      />

      <div className="skills-columns">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id}>
            <h3 className="t-h3 skill-group__heading">{group.title}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item.name} className="skill-item">
                  <p className="t-body skill-item__name">{item.name}</p>
                  <p className="t-small skill-item__meaning">{item.meaning}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

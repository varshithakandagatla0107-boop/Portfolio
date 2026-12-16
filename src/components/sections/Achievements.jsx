import { ACHIEVEMENTS, EXTRA_ACHIEVEMENT_NOTE } from '../../data/achievements';
import { PROFILE } from '../../data/profile';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import { Reveal } from '../ui/Reveal';
import './sections.css';

/**
 * Pink band featuring four large plain statements for key milestones.
 */
export function Achievements() {
  const header = PROFILE.sectionHeaders.achievements;

  return (
    <Section id="achievements" labelledBy="achievements-heading" band="pink">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="achievements-heading"
      />

      <Reveal className="moments-grid">
        {ACHIEVEMENTS.map((item) => (
          <div key={item.id} className="moment-block">
            <h3 className="moment-block__title">{item.highlight}</h3>
            <p className="t-body">{item.statement}</p>
          </div>
        ))}
      </Reveal>

      {EXTRA_ACHIEVEMENT_NOTE && (
        <p className="t-small moments-extra-note">{EXTRA_ACHIEVEMENT_NOTE}</p>
      )}
    </Section>
  );
}

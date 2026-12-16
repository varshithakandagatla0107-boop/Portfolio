import { PROFILE } from '../../data/profile';
import { FEATURED_PROJECTS, SKILLENTRIX_PRACTICE } from '../../data/projects';
import { Section } from '../layout/Section';
import { SectionHeader } from '../layout/SectionHeader';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import { Disclosure } from '../ui/Disclosure';
import { PlaceholderLink } from '../ui/PlaceholderLink';
import { Reveal } from '../ui/Reveal';
import './sections.css';

/**
 * Projects section with plain-language "In simple words", "The problem",
 * "My idea", "Built with", "Read more" disclosures, and Skillentrix practice row.
 */
export function Projects() {
  const header = PROFILE.sectionHeaders.projects;

  return (
    <Section id="projects" labelledBy="projects-heading" band="yellow">
      <SectionHeader
        title={header.title}
        intro={header.intro}
        headingId="projects-heading"
      />

      <div className="projects-list">
        {FEATURED_PROJECTS.map((project, idx) => {
          const hasExtra =
            project.extraFeatures?.length > 0 || project.extraContext?.length > 0;

          return (
            <Reveal key={project.id} delay={idx * 60}>
              <Card interactive as="article">
                <div className="project-card__top">
                  <div>
                    <h3 className="t-h2">{project.title}</h3>
                    <p className="t-small t-muted">{project.subtitle}</p>
                  </div>
                  <Badge variant="concept">{project.badge}</Badge>
                </div>

                <div className="project-simple-words">
                  <p className="project-label">In simple words</p>
                  <p className="t-body">{project.simpleWords}</p>
                </div>

                <div className="project-fields">
                  {project.problem && (
                    <div>
                      <p className="project-label">The problem</p>
                      <p className="t-small t-muted">{project.problem}</p>
                    </div>
                  )}

                  {project.idea && (
                    <div>
                      <p className="project-label">My idea</p>
                      <p className="t-small t-muted">{project.idea}</p>
                    </div>
                  )}
                </div>

                {project.builtWith?.length > 0 && (
                  <div className="project-built-with">
                    <span className="project-label" style={{ marginRight: '6px', marginBottom: 0 }}>
                      Built with:
                    </span>
                    {project.builtWith.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                )}

                <div className="project-links-row">
                  <PlaceholderLink
                    value={project.links.demo}
                    label="Demo"
                    disabledLabel="Demo — coming soon"
                    showArrow
                  />
                  <PlaceholderLink
                    value={project.links.github}
                    label="Code"
                    disabledLabel="Code — coming soon"
                    showArrow
                  />
                </div>

                {hasExtra && (
                  <Disclosure summaryLabel="Read more" expandedLabel="Show less">
                    <div className="project-fields">
                      {project.extraFeatures?.length > 0 && (
                        <div>
                          <p className="project-label">What it is designed to do</p>
                          <ul className="project-extra-list t-small">
                            {project.extraFeatures.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.extraContext?.length > 0 && (
                        <div>
                          <p className="project-label">Hackathon & project notes</p>
                          <ul className="project-extra-list t-small">
                            {project.extraContext.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </Disclosure>
                )}
              </Card>
            </Reveal>
          );
        })}
      </div>

      <div className="practice-row">
        <h3 className="t-h3">{SKILLENTRIX_PRACTICE.title}</h3>
        <p className="t-small t-muted" style={{ marginTop: '4px' }}>
          {SKILLENTRIX_PRACTICE.subtitle}
        </p>

        <div className="practice-row__grid">
          {SKILLENTRIX_PRACTICE.projects.map((item) => (
            <div key={item.id} className="practice-item">
              <div>
                <h4 className="t-body" style={{ fontWeight: 700 }}>
                  {item.title}
                </h4>
                <p className="t-small t-muted" style={{ marginTop: '6px' }}>
                  {item.note}
                </p>
              </div>
              <div>
                <PlaceholderLink
                  value={item.url}
                  label="View project"
                  disabledLabel="Link — coming soon"
                  showArrow
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

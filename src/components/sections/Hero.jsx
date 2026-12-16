import { Github, Linkedin, Mail } from 'lucide-react';
import { LINKS } from '../../data/links';
import { PROFILE } from '../../data/profile';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { IconLink } from '../ui/IconLink';
import { PlaceholderLink } from '../ui/PlaceholderLink';
import { HeroGraphic } from '../visuals/HeroGraphic';
import './sections.css';

/**
 * Hero section on warm cream with "Hi, I'm", yellow-underlined name,
 * friendly intro, real links, and framed portrait on a solid yellow shape.
 */
export function Hero() {
  return (
    <Section id="top" band="cream" hero>
      <div className="hero-grid">
        <div>
          <p className="hero-greeting">{PROFILE.hero.greeting}</p>

          <h1 className="hero-title">
            {PROFILE.firstName}{' '}
            <span className="hero-title__marker">{PROFILE.lastName}</span>
          </h1>

          <p className="hero-subheadline">{PROFILE.hero.subheadline}</p>

          <p className="t-body hero-supporting">
            {PROFILE.hero.supportingLine}
          </p>

          <div className="hero-ctas">
            <Button href="#projects" variant="primary" showArrow>
              {PROFILE.hero.primaryCta}
            </Button>

            <Button href="#contact" variant="secondary">
              {PROFILE.hero.secondaryCta}
            </Button>

            <PlaceholderLink
              value={LINKS.resume}
              label={PROFILE.hero.tertiaryCta}
              disabledLabel="Resume — coming soon"
              className="btn btn--ghost"
              showArrow
            />
          </div>

          <div className="hero-socials" aria-label="My social and email links">
            <IconLink
              value={LINKS.email}
              label="Email me"
              icon={Mail}
              type="email"
            />
            <IconLink
              value={LINKS.linkedin}
              label="Visit my LinkedIn profile"
              icon={Linkedin}
            />
            <IconLink
              value={LINKS.github}
              label="Visit my GitHub profile"
              icon={Github}
            />
          </div>
        </div>

        <div>
          <HeroGraphic />
        </div>
      </div>
    </Section>
  );
}

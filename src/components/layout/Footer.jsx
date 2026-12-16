import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { LINKS } from '../../data/links';
import { PROFILE } from '../../data/profile';
import { IconLink } from '../ui/IconLink';
import { PlaceholderLink } from '../ui/PlaceholderLink';
import './layout.css';

/**
 * Light editorial footer with copyright, real social/resume links, and back-to-top anchor.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="t-small" style={{ fontWeight: 700 }}>
            © {year} {PROFILE.fullName}
          </p>
          <p className="t-small t-muted" style={{ marginTop: '2px' }}>
            {PROFILE.contact.footerNote}
          </p>
        </div>

        <div className="footer-links" aria-label="Quick contact links">
          <IconLink
            value={LINKS.email}
            label="Email me"
            icon={Mail}
            type="email"
          />
          <IconLink
            value={LINKS.linkedin}
            label="LinkedIn"
            icon={Linkedin}
          />
          <IconLink
            value={LINKS.github}
            label="GitHub"
            icon={Github}
          />
          <PlaceholderLink
            value={LINKS.resume}
            label="Resume"
            disabledLabel="Resume — coming soon"
            className="footer-pill-link"
          >
            <FileText size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Resume</span>
          </PlaceholderLink>

          <a href="#top" className="footer-pill-link">
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

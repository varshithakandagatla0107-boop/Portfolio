import { Reveal } from '../ui/Reveal';
import './layout.css';

/**
 * Plain-language section header with heading and friendly one-line intro.
 */
export function SectionHeader({ title, headingId, intro }) {
  return (
    <Reveal className="section-header">
      <h2 id={headingId} className="t-h1">
        {title}
      </h2>
      {intro && <p className="t-body section-header__intro">{intro}</p>}
    </Reveal>
  );
}

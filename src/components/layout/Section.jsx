import { cx } from '../../utils/cx';
import './layout.css';

/**
 * Semantic section wrapper supporting warm cream, soft yellow, and soft pink bands.
 */
export function Section({
  id,
  labelledBy,
  band = 'cream',
  hero = false,
  className,
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        'section',
        band === 'yellow' && 'section--yellow',
        band === 'pink' && 'section--pink',
        hero && 'section--hero',
        className,
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

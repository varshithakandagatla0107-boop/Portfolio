import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Status badge for experience entries and project concepts.
 */
export function Badge({ variant = 'completed', children, className }) {
  return (
    <span className={cx('badge', `badge--${variant}`, className)}>
      {children}
    </span>
  );
}

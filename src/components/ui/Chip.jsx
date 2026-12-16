import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Simple pill chip for tags, languages, and interests.
 */
export function Chip({ variant = 'default', children, className }) {
  return (
    <span className={cx('chip', variant !== 'default' && `chip--${variant}`, className)}>
      {children}
    </span>
  );
}

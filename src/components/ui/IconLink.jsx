import { isPlaceholder } from '../../utils/isPlaceholder';
import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Accessible icon button/link that renders visibly disabled when backed by a placeholder.
 */
export function IconLink({
  value,
  label,
  icon: Icon,
  type = 'url',
  showLabel = false,
  className,
}) {
  const placeholder = isPlaceholder(value);

  if (placeholder) {
    return (
      <span
        className={cx('icon-link', 'icon-link--disabled', className)}
        aria-disabled="true"
        aria-label={`${label} (Link coming soon)`}
        title="Link coming soon"
      >
        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
        {showLabel && <span>{label}</span>}
        <span className="icon-link__status">Soon</span>
      </span>
    );
  }

  const href = type === 'email' && !value.startsWith('mailto:') ? `mailto:${value}` : value;
  const isExternal = type !== 'email' && !href.startsWith('#');

  return (
    <a
      href={href}
      className={cx('icon-link', className)}
      aria-label={label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
      {showLabel && <span>{label}</span>}
    </a>
  );
}

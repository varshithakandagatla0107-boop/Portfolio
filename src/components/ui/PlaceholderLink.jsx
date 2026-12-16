import { isPlaceholder } from '../../utils/isPlaceholder';
import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Placeholder-aware link component.
 * Renders a working <a> for real URLs/emails or a quiet non-navigating note for placeholders.
 */
export function PlaceholderLink({
  value,
  label,
  disabledLabel,
  type = 'url',
  className,
  children,
  showArrow = false,
}) {
  const placeholder = isPlaceholder(value);

  if (placeholder) {
    return (
      <span
        className={cx('placeholder-chip', className)}
        aria-disabled="true"
        title="Coming soon"
      >
        {children || disabledLabel || `${label} — coming soon`}
      </span>
    );
  }

  const href = type === 'email' && !value.startsWith('mailto:') ? `mailto:${value}` : value;
  const isExternal = type !== 'email' && !href.startsWith('#');

  return (
    <a
      href={href}
      className={className}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {children || label}
      {showArrow && isExternal && <span aria-hidden="true">↗</span>}
    </a>
  );
}

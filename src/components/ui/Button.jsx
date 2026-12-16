import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Hand-made pill action button / anchor with offset ink shadow.
 */
export function Button({
  variant = 'primary',
  href,
  children,
  showArrow = false,
  className,
  ...rest
}) {
  const classes = cx('btn', `btn--${variant}`, className);

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

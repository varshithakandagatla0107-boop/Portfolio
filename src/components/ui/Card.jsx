import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Clean white editorial card with thick dark border and gentle hover lift.
 */
export function Card({
  interactive = false,
  className,
  children,
  as: Component = 'div',
  ...rest
}) {
  return (
    <Component
      className={cx(
        'card',
        interactive && 'card--interactive',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

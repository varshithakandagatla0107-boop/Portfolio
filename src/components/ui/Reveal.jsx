import { useReveal } from '../../hooks/useReveal';
import { cx } from '../../utils/cx';

/**
 * Scroll-reveal wrapper that animates children once via IntersectionObserver.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Component = 'div',
  ...rest
}) {
  const { ref, isVisible } = useReveal();

  return (
    <Component
      ref={ref}
      className={cx('reveal', isVisible && 'is-visible', className)}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Component>
  );
}

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cx } from '../../utils/cx';
import { PROFILE } from '../../data/profile';
import './layout.css';

/**
 * Accessible full-screen mobile navigation menu with focus trap, Esc close, and scroll lock.
 */
export function MobileMenu({
  isOpen,
  onClose,
  items,
  activeId,
  returnFocusRef,
}) {
  const menuRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !menuRef.current) {
        return;
      }

      const focusable = menuRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const returnFocusEl = returnFocusRef?.current;

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusEl?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      id="mobile-navigation-menu"
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="mobile-menu__top">
        <a
          href="#top"
          className="nav-brand"
          onClick={onClose}
          aria-label={`${PROFILE.fullName} — back to top`}
        >
          <span>{PROFILE.initials}</span>
          <span className="nav-brand__dot" aria-hidden="true" />
        </a>

        <button
          ref={closeBtnRef}
          type="button"
          className="nav-hamburger"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile sections">
        <ul className="mobile-menu__list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={onClose}
                className={cx(
                  'mobile-menu__link',
                  activeId === item.id && 'mobile-menu__link--active',
                )}
              >
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mobile-menu__footer">
        <span className="t-small t-muted">{PROFILE.location}</span>
        <span className="t-small" style={{ fontWeight: 700 }}>
          {PROFILE.fullName}
        </span>
      </div>
    </div>
  );
}

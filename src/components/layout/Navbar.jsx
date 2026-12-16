import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { cx } from '../../utils/cx';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';
import './layout.css';

const ALL_MOBILE_ITEMS = [...NAV_ITEMS, { id: 'contact', label: 'Say hello' }];

/**
 * Sticky navbar with KV monogram, plain-language section links, and sliding active indicator.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition(20);
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  const navWrapRef = useRef(null);
  const linkRefs = useRef({});
  const hamburgerRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = activeId ? linkRefs.current[activeId] : null;
      const wrapEl = navWrapRef.current;
      if (!activeEl || !wrapEl) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeId]);

  return (
    <>
      <header className={cx('site-header', isScrolled && 'site-header--scrolled')}>
        <div className="container nav-inner">
          <a
            href="#top"
            className="nav-brand"
            aria-label={`${PROFILE.fullName} — back to top`}
          >
            <span>{PROFILE.initials}</span>
            <span className="nav-brand__dot" aria-hidden="true" />
          </a>

          <nav aria-label="Main navigation" className="nav-links-wrap" ref={navWrapRef}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={cx(
                  'nav-link',
                  activeId === item.id && 'nav-link--active',
                )}
              >
                {item.label}
              </a>
            ))}

            <span
              className="nav-indicator"
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translateX(${indicator.left}px)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </nav>

          <div className="nav-actions">
            <Button
              href="#contact"
              variant="primary"
              className="nav-cta-desktop"
              style={{ padding: '9px 18px', minHeight: '40px', fontSize: '0.875rem' }}
            >
              Say hello
            </Button>

            <button
              ref={hamburgerRef}
              type="button"
              className="nav-hamburger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={ALL_MOBILE_ITEMS}
        activeId={activeId}
        returnFocusRef={hamburgerRef}
      />
    </>
  );
}

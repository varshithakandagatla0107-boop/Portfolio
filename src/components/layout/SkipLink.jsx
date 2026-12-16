import './layout.css';

/**
 * Keyboard-accessible skip navigation link.
 */
export function SkipLink({ href = '#main-content' }) {
  return (
    <a href={href} className="skip-link">
      Skip to content
    </a>
  );
}

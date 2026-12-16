/**
 * Decorative abstract node-and-edge network SVG representing AI/ML & graph tracing.
 */
export function NetworkMotif({ className }) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {/* Edges */}
      <g stroke="var(--border-strong)" strokeWidth="1.2">
        <line x1="48" y1="64" x2="140" y2="96" />
        <line x1="140" y1="96" x2="228" y2="58" />
        <line x1="48" y1="64" x2="72" y2="188" />
        <line x1="140" y1="96" x2="196" y2="184" />
        <line x1="72" y1="188" x2="196" y2="184" />
        <line x1="228" y1="58" x2="220" y2="216" />
        <line x1="196" y1="184" x2="220" y2="216" />
        <line x1="72" y1="188" x2="132" y2="234" />
      </g>

      {/* Highlighted path */}
      <polyline
        points="48,64 140,96 196,184 220,216"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.7"
      />

      {/* Secondary accent path */}
      <line
        x1="228"
        y1="58"
        x2="140"
        y2="96"
        stroke="var(--accent-2)"
        strokeWidth="1.4"
        opacity="0.65"
      />

      {/* Nodes */}
      <circle cx="48" cy="64" r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="140" cy="96" r="6" fill="var(--accent)" />
      <circle cx="228" cy="58" r="4.5" fill="var(--bg)" stroke="var(--accent-2)" strokeWidth="2" />
      <circle cx="72" cy="188" r="4.5" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="196" cy="184" r="5.5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="220" cy="216" r="4" fill="var(--accent-2)" />
      <circle cx="132" cy="234" r="3.5" fill="var(--border-strong)" />
    </svg>
  );
}

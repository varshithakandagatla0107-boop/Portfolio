import './visuals.css';

/**
 * Abstract project-specific SVG compositions (no fake UI screenshots).
 */
export function ProjectArt({ type }) {
  return (
    <div className="project-art" aria-hidden="true">
      {type === 'network' && <CyberTrackArt />}
      {type === 'gauge' && <CampusRecruitArt />}
      {type === 'layers' && <IntelliStudyArt />}
    </div>
  );
}

function CyberTrackArt() {
  return (
    <svg viewBox="0 0 240 160" fill="none">
      <g stroke="var(--border-strong)" strokeWidth="1.2">
        <line x1="36" y1="80" x2="92" y2="40" />
        <line x1="36" y1="80" x2="92" y2="120" />
        <line x1="92" y1="40" x2="152" y2="62" />
        <line x1="92" y1="120" x2="152" y2="104" />
        <line x1="152" y1="62" x2="206" y2="80" />
        <line x1="152" y1="104" x2="206" y2="80" />
        <line x1="92" y1="40" x2="92" y2="120" />
      </g>
      <polyline
        points="36,80 92,40 152,62 206,80"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <line
        x1="92"
        y1="120"
        x2="152"
        y2="62"
        stroke="var(--accent-2)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx="36" cy="80" r="7" fill="var(--card)" stroke="var(--text)" strokeWidth="2" />
      <circle cx="92" cy="40" r="8" fill="var(--accent)" />
      <circle cx="92" cy="120" r="6" fill="var(--card)" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="152" cy="62" r="7" fill="var(--card)" stroke="var(--accent-2)" strokeWidth="2" />
      <circle cx="152" cy="104" r="6" fill="var(--card)" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="206" cy="80" r="8" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

function CampusRecruitArt() {
  return (
    <svg viewBox="0 0 240 160" fill="none">
      {/* Concentric score-gauge arcs */}
      <path
        d="M 48 124 A 72 72 0 0 1 192 124"
        stroke="var(--border-strong)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 48 124 A 72 72 0 0 1 168 68"
        stroke="var(--accent)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 68 124 A 52 52 0 0 1 172 124"
        stroke="var(--border)"
        strokeWidth="2"
        strokeDasharray="4 5"
      />
      {/* Indicator needle */}
      <line
        x1="120"
        y1="124"
        x2="156"
        y2="82"
        stroke="var(--accent-2)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="120" cy="124" r="6" fill="var(--text)" />
      {/* Base horizon */}
      <line x1="36" y1="124" x2="204" y2="124" stroke="var(--border)" strokeWidth="1" />
    </svg>
  );
}

function IntelliStudyArt() {
  return (
    <svg viewBox="0 0 240 160" fill="none">
      {/* Layered workflow cards motif */}
      <rect
        x="42"
        y="30"
        width="126"
        height="76"
        rx="12"
        fill="var(--card)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <rect
        x="58"
        y="44"
        width="126"
        height="76"
        rx="12"
        fill="var(--bg)"
        stroke="var(--accent-2)"
        strokeWidth="1.5"
      />
      <rect
        x="74"
        y="58"
        width="126"
        height="76"
        rx="12"
        fill="var(--card)"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <line x1="92" y1="82" x2="154" y2="82" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="92" y1="96" x2="180" y2="96" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="108" x2="144" y2="108" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="176" cy="82" r="4" fill="var(--accent)" />
    </svg>
  );
}

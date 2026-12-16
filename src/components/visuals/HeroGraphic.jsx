import { useState } from 'react';
import { LINKS } from '../../data/links';
import { PROFILE } from '../../data/profile';
import { isPlaceholder } from '../../utils/isPlaceholder';
import './visuals.css';

const STICKER_POSITIONS = [
  'hero-sticker--one',
  'hero-sticker--two',
  'hero-sticker--three',
];

/**
 * Framed portrait on a solid yellow shape with tilted true-fact stickers.
 * Falls back cleanly to the KV monogram if the photo is missing or fails to load.
 */
export function HeroGraphic() {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = !isPlaceholder(LINKS.photo) && !imgFailed;

  return (
    <div className="hero-portrait-wrap">
      {PROFILE.hero.stickers.map((label, index) => (
        <span
          key={label}
          className={`hero-sticker ${STICKER_POSITIONS[index] || ''}`}
        >
          {label}
        </span>
      ))}

      <div className="hero-portrait-backdrop">
        <div className="hero-portrait-frame">
          {showPhoto ? (
            <img
              src={LINKS.photo}
              alt={LINKS.photoAlt || `Portrait of ${PROFILE.fullName}`}
              width={720}
              height={842}
              loading="eager"
              fetchPriority="high"
              onError={() => setImgFailed(true)}
              className="hero-portrait-img"
            />
          ) : (
            <div className="hero-portrait-fallback" aria-hidden="true">
              <div className="hero-portrait-initials">{PROFILE.initials}</div>
              <span className="t-mono t-muted">{PROFILE.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

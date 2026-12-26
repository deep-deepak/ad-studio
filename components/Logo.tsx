import { useId } from 'react';

/**
 * AD Studio mark: an "A" and "D" sharing one stem, on a coral gradient tile.
 * The strokes draw themselves on load (see .mark-draw in globals.css).
 */
export function LogoMark({ size = 40, className = '' }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`mark ${className}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff9a3c" />
          <stop offset=".55" stopColor="#ff5b3a" />
          <stop offset="1" stopColor="#f0285a" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="40" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <rect width="40" height="40" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect width="40" height="40" fill={`url(#g${id})`} />
        <rect className="mark-shine" x="-40" width="22" height="40" fill={`url(#s${id})`} transform="skewX(-20)" />
      </g>
      <g className="mark-draw" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" d="M8.5 30 L15 10 H21 V30 H23.5 A10 10 0 0 0 23.5 10 H21" />
        <path pathLength="1" d="M11.3 23 H21" />
      </g>
      <circle className="mark-dot" cx="33.5" cy="33.5" r="2.4" fill="#2b2bff" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

/** Mark + wordmark + tagline, as used in the nav and footer. */
export default function Logo({ tagline = true }: { tagline?: boolean }) {
  return (
    <>
      <LogoMark />
      <span className="logo-words">
        <span className="logo-top">
          <b>AD</b>
          <i>Studio</i>
          <em aria-hidden="true">.</em>
        </span>
        {tagline && <small className="logo-tag">Design. Develop. Deliver.</small>}
      </span>
    </>
  );
}

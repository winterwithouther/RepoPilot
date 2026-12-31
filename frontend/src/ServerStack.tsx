// A decorative rack. Its LEDs follow the live API state.
export default function ServerStack() {
  return (
    <svg className="rack" viewBox="0 0 500 240" aria-hidden="true">
      <defs>
        <pattern id="mesh" width="80" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 20 40 0 80 20 40 40Z" stroke="currentColor" strokeOpacity=".16" fill="none" />
        </pattern>
        <linearGradient id="lid" x2="1" y2="1">
          <stop stopColor="var(--lid)" />
          <stop offset="1" stopColor="var(--wall)" />
        </linearGradient>
        <g id="unit" strokeLinejoin="round">
          <path d="M-84 0V23L0 65 84 23V0" fill="var(--wall)" stroke="var(--edge)" />
          <path d="M0 42V65L84 23V0" fill="var(--shadow)" stroke="var(--edge)" />
          <path d="M-84 0 0-42 84 0 0 42Z" fill="url(#lid)" stroke="var(--edge)" />
          <path d="M-83 1 0 42 83 1" stroke="currentColor" strokeOpacity=".65" fill="none" />
          <g transform="matrix(1 .5 0 1 -73 14)" fill="currentColor">
            <rect width="22" height="4" rx="2" />
            <circle cx="56" cy="2" r="2.5" /><circle cx="64" cy="2" r="2.5" />
          </g>
          <path d="M18 41v9m6-12v9m6-12v9m6-12v9m6-12v9m6-12v9m6-12v9m6-12v9m6-12v9"
            stroke="var(--edge)" strokeWidth="2.5" />
        </g>
      </defs>
      <path fill="url(#mesh)" d="M0 0h500v240H0z" />
      <g transform="translate(280 60)">
        <g stroke="currentColor" fill="none" opacity=".65">
          <path d="m-60 110-80 40-40-20h-100m340-20 80 40h110M-50 70l-90-45-60 30-90-45M50 70l100-50h90" />
          <path d="m-105 92 105 53 105-53v8L0 153l-105-53z" />
        </g>
        <g fill="currentColor">
          <circle cx="-140" cy="150" r="3" /><circle cx="-140" cy="25" r="3" />
          <circle cx="150" cy="20" r="3" /><circle cx="140" cy="150" r="3" />
        </g>
        <path d="M-105 92 0 40 105 92 0 145Z" fill="currentColor" opacity=".16" />
        <use href="#unit" y="68" /><use href="#unit" y="34" /><use href="#unit" />
        <path d="m-28 0 14 7 18-17L6 6l18-5 8 4" fill="none" stroke="currentColor"
          strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

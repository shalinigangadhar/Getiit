/**
 * FlameIcon — inline SVG re-creation of the GETIIT flame mark.
 * Scalable, themeable and dependency-free. `unique` keeps gradient IDs distinct
 * when several icons render on the same page.
 */
export default function FlameIcon({ size = 40, className = '', unique = 'a' }) {
  const cyan = `getiitCyan-${unique}`
  const blue = `getiitBlue-${unique}`
  const core = `getiitCore-${unique}`
  return (
    <svg
      className={className}
      width={size * (128 / 208)}
      height={size}
      viewBox="0 0 128 208"
      role="img"
      aria-label="GETIIT flame mark"
    >
      <defs>
        <linearGradient id={cyan} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FE0FF" />
          <stop offset="0.5" stopColor="#35C4F0" />
          <stop offset="1" stopColor="#17A6E8" />
        </linearGradient>
        <linearGradient id={blue} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#1E9BE0" />
          <stop offset="0.5" stopColor="#1478DE" />
          <stop offset="1" stopColor="#0B6FD1" />
        </linearGradient>
        <radialGradient id={core} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#10248F" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#122A9E" stopOpacity="0.45" />
          <stop offset="1" stopColor="#122A9E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path fill={`url(#${cyan})`} d="M64 6 C55 44 32 64 30 112 C28 156 44 190 64 204 C84 190 100 156 98 112 C96 64 73 44 64 6 Z" />
      <path fill={`url(#${blue})`} d="M64 10 C70 44 90 66 92 112 C93 150 80 184 66 200 C70 176 72 156 66 130 C60 104 50 74 64 10 Z" />
      <ellipse cx="66" cy="112" rx="26" ry="42" fill={`url(#${core})`} />
      <path fill="#5FD6F6" fillOpacity="0.9" d="M64 122 C68 140 74 152 70 170 C67 182 64 192 62 198 C61 188 58 178 58 164 C58 148 60 134 64 122 Z" />
      <path fill="#FFFFFF" fillOpacity="0.55" d="M72 22 C82 40 92 60 92 92 C88 64 80 44 70 28 Z" />
    </svg>
  )
}

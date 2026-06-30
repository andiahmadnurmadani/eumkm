export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="34" height="34">
          <defs>
            <linearGradient id="logoG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6d5efc" />
              <stop offset="1" stopColor="#00c2a8" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill="url(#logoG)" />
          <path
            d="M20 22h24M20 32h24M20 42h14"
            stroke="#fff"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="42" r="4" fill="#ffd166" />
        </svg>
      </span>
      <span className="logo__text">
        e<strong>UMKM</strong>
      </span>
    </span>
  )
}

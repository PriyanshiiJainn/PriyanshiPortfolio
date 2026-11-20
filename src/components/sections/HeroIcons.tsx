// Original decorative shapes (glossy dark sparkle + lightning bolt) standing in for the
// reference's 3D icons. Pure SVG so they stay crisp and weigh nothing.

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="sp-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4a4a" />
          <stop offset="0.45" stopColor="#111" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id="sp-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M50 2C53 30 70 47 98 50 70 53 53 70 50 98 47 70 30 53 2 50 30 47 47 30 50 2Z"
        fill="url(#sp-fill)"
      />
      <path d="M50 10C52 30 62 42 78 47 62 46 52 38 50 22 48 38 40 45 26 47 40 42 48 30 50 10Z" fill="url(#sp-shine)" />
    </svg>
  );
}

export function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden>
      <defs>
        <linearGradient id="bo-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#555" />
          <stop offset="0.5" stopColor="#151515" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id="bo-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M50 2 8 68h26L24 118 74 46H46L58 2Z"
        fill="url(#bo-fill)"
        stroke="#000"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M50 8 16 62h10L46 12Z" fill="url(#bo-shine)" />
    </svg>
  );
}

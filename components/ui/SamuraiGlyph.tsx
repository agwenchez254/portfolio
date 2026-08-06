export function SamuraiGlyph() {
  return (
    <svg viewBox="0 0 100 140" className="h-full w-full drop-shadow-[0_0_16px_var(--color-accent)]">
      <defs>
        <linearGradient id="samurai-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#0b0f19" />
        </linearGradient>
        <linearGradient id="samurai-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-3)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
      </defs>
      <path d="M28 18 Q50 2 72 18 L67 27 Q50 15 33 27 Z" fill="#111827" stroke="var(--color-accent)" strokeWidth="1.2" />
      <rect x="47" y="2" width="6" height="14" rx="2" fill="var(--color-accent)" />
      <circle cx="50" cy="31" r="13" fill="#1f2937" stroke="var(--color-accent)" strokeWidth="1" />
      <rect x="42" y="30" width="16" height="3" rx="1.5" fill="var(--color-accent)" opacity="0.85" />
      <path d="M32 44 L68 44 L80 132 L20 132 Z" fill="url(#samurai-robe)" stroke="rgba(255,255,255,0.08)" />
      <rect x="28" y="82" width="44" height="7" rx="2" fill="url(#samurai-blade)" />
      <path
        d="M40 92 L36 130 M50 92 L50 130 M60 92 L64 130"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.5"
        fill="none"
      />
      <path d="M60 50 L80 32 L87 38 L69 58 Z" fill="#1f2937" stroke="var(--color-accent)" strokeWidth="1" />
      <path
        d="M85 6 L94 14 L58 62 L50 55 Z"
        fill="url(#samurai-blade)"
        stroke="#ffffff"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <rect x="46" y="52" width="12" height="5" rx="2" fill="#1f2937" transform="rotate(45 52 54)" />
    </svg>
  );
}

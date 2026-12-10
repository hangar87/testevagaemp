// The Versalo monogram: a V on a cobalt tile.
export function BrandMark({ gradient = false }: { gradient?: boolean }) {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {gradient && (
        <defs>
          <linearGradient id="brand-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b6cff" />
            <stop offset="1" stopColor="#1638b0" />
          </linearGradient>
        </defs>
      )}
      <rect width="32" height="32" rx="9" fill={gradient ? "url(#brand-gradient)" : "#1f4fe0"} />
      <path
        d="M9.5 10.5 16 22l6.5-11.5"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

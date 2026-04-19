export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="gpx-g" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#00e5ff" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <polygon
        points="24,2 44,13 44,35 24,46 4,35 4,13"
        stroke="url(#gpx-g)"
        strokeWidth="2"
      />
      <polygon
        points="24,11 36,18 36,30 24,37 12,30 12,18"
        stroke="#00e5ff"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="24" r="2.6" fill="#00e5ff" />
    </svg>
  );
}

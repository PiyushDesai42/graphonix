export function HexBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="hex-mesh" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <MolecularOrb />
      </div>
      <div
        className="absolute left-[15%] top-[22%] h-40 w-40 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.22), transparent 70%)",
          animation: "float-orbit 9s ease-in-out infinite",
        }}
      />
      <div
        className="absolute right-[12%] bottom-[14%] h-56 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.22), transparent 70%)",
          animation: "float-orbit-2 11s ease-in-out infinite",
        }}
      />
    </div>
  );
}

function MolecularOrb() {
  const atoms = [
    { cx: 200, cy: 60 },
    { cx: 320, cy: 120 },
    { cx: 320, cy: 260 },
    { cx: 200, cy: 320 },
    { cx: 80, cy: 260 },
    { cx: 80, cy: 120 },
  ];

  return (
    <svg
      width="520"
      height="520"
      viewBox="0 0 400 400"
      className="animate-spin-slow opacity-60"
    >
      <defs>
        <radialGradient id="atomGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="1" />
          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bondGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <circle
        cx="200"
        cy="200"
        r="150"
        fill="none"
        stroke="url(#bondGrad)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="200"
        cy="200"
        r="100"
        fill="none"
        stroke="#00e5ff"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      <polygon
        points={atoms.map((a) => `${a.cx},${a.cy}`).join(" ")}
        fill="none"
        stroke="url(#bondGrad)"
        strokeWidth="1.3"
      />

      {atoms.map((a, i) => (
        <g key={i}>
          <circle cx={a.cx} cy={a.cy} r="14" fill="url(#atomGlow)" />
          <circle
            cx={a.cx}
            cy={a.cy}
            r="5"
            fill="#0b1120"
            stroke="#00e5ff"
            strokeWidth="1.5"
          />
        </g>
      ))}

      <circle cx="200" cy="200" r="8" fill="#7c3aed" />
      <circle
        cx="200"
        cy="200"
        r="18"
        fill="none"
        stroke="#7c3aed"
        strokeOpacity="0.5"
      />
    </svg>
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060810",
        }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <polygon
            points="24,3 43,14 43,34 24,45 5,34 5,14"
            fill="none"
            stroke="url(#g)"
            strokeWidth="3"
          />
          <circle cx="24" cy="24" r="4" fill="#00e5ff" />
        </svg>
      </div>
    ),
    size
  );
}

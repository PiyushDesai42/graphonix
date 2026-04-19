import Link from "next/link";
import type { Product } from "@prisma/client";

const CATEGORY_LABELS: Record<string, string> = {
  graphene: "Graphene",
  cno: "Carbon Nano Onion",
  functionalized: "Functionalized",
};

export function ProductCard({ product }: { product: Product }) {
  const category = CATEGORY_LABELS[product.category] ?? product.category;
  const specs = (product.specs ?? {}) as Record<string, string>;
  const specEntries = Object.entries(specs).slice(0, 2);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="card-glow group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-panel"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-2">
        <ProductArtwork category={product.category} />
        <span className="absolute left-3 top-3 chip chip-accent">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-foreground group-hover:text-accent">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-muted line-clamp-3">
          {product.description}
        </p>
        {specEntries.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4 text-xs">
            {specEntries.map(([k, v]) => (
              <div key={k}>
                <dt className="uppercase tracking-widest text-muted">
                  {k.replace(/_/g, " ")}
                </dt>
                <dd className="mt-0.5 text-foreground/90">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-accent">View details →</span>
          {product.amazonUrl && (
            <span className="text-muted">Amazon available</span>
          )}
        </div>
      </div>
    </Link>
  );
}

function ProductArtwork({ category }: { category: string }) {
  if (category === "cno") {
    return (
      <svg viewBox="0 0 200 150" className="h-full w-full">
        <defs>
          <radialGradient id="cno-g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#060810" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="200" height="150" fill="url(#cno-g)" />
        {[40, 30, 20, 10].map((r, i) => (
          <circle
            key={r}
            cx="100"
            cy="75"
            r={r}
            fill="none"
            stroke="#00e5ff"
            strokeOpacity={0.35 + i * 0.12}
          />
        ))}
        <circle cx="100" cy="75" r="4" fill="#00e5ff" />
      </svg>
    );
  }
  if (category === "functionalized") {
    return (
      <svg viewBox="0 0 200 150" className="h-full w-full">
        <defs>
          <linearGradient id="fn-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#060810" />
          </linearGradient>
        </defs>
        <rect width="200" height="150" fill="url(#fn-g)" />
        {[...Array(5)].map((_, row) =>
          [...Array(8)].map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 24 + (row % 2) * 12}
              cy={20 + row * 24}
              r="3"
              fill="#00e5ff"
              fillOpacity="0.6"
            />
          ))
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full">
      <defs>
        <linearGradient id="gr-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#060810" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="url(#gr-g)" />
      <g stroke="#00e5ff" strokeOpacity="0.55" fill="none">
        {[...Array(4)].map((_, row) =>
          [...Array(6)].map((_, col) => {
            const cx = 24 + col * 30 + (row % 2) * 15;
            const cy = 24 + row * 28;
            return (
              <polygon
                key={`${row}-${col}`}
                points={`${cx},${cy - 10} ${cx + 9},${cy - 5} ${cx + 9},${
                  cy + 5
                } ${cx},${cy + 10} ${cx - 9},${cy + 5} ${cx - 9},${cy - 5}`}
              />
            );
          })
        )}
      </g>
    </svg>
  );
}

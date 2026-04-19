import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

const CATEGORY_LABELS: Record<string, string> = {
  graphene: "Graphene",
  cno: "Carbon Nano Onion",
  functionalized: "Functionalized",
};

type Params = Promise<{ slug: string }>;

async function getProduct(slug: string) {
  try {
    return await prisma.product.findUnique({ where: { slug } });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — Graphonyx`,
      description: product.description,
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const specs = (product.specs ?? {}) as Record<string, string>;
  const specEntries = Object.entries(specs);

  return (
    <div className="relative">
      <div className="border-b border-border bg-hero-grid">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <nav className="text-xs tracking-widest text-muted">
            <Link href="/products" className="hover:text-accent">
              ← ALL PRODUCTS
            </Link>
          </nav>
          <span className="mt-4 inline-flex chip chip-accent">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
          <h1 className="mt-4 font-display text-3xl md:text-5xl">
            {product.name}
          </h1>
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-5 md:px-8 md:py-16">
        <div className="md:col-span-3">
          <div className="overflow-hidden rounded-xl border border-border bg-panel">
            <div className="aspect-[4/3] w-full bg-surface-2">
              <ArtPanel category={product.category} />
            </div>
          </div>

          <div className="mt-8 prose-dark">
            <h2 className="font-display text-2xl">Description</h2>
            <p className="mt-3 text-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          {specEntries.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl">Specifications</h2>
              <dl className="mt-4 grid gap-3 rounded-xl border border-border bg-panel p-5 md:grid-cols-2">
                {product.purity && (
                  <SpecRow label="Purity" value={product.purity} />
                )}
                {product.size && <SpecRow label="Size" value={product.size} />}
                {specEntries.map(([k, v]) => (
                  <SpecRow
                    key={k}
                    label={k.replace(/_/g, " ")}
                    value={String(v)}
                  />
                ))}
              </dl>
            </div>
          )}
        </div>

        <aside className="md:col-span-2">
          <div className="sticky top-24 rounded-xl border border-border bg-panel p-6">
            <h3 className="font-display text-lg">Order this material</h3>
            <p className="mt-2 text-sm text-muted">
              Stock quantities on Amazon. For bulk or custom specs contact our
              sales team.
            </p>

            {product.amazonUrl && (
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-primary mt-5 w-full justify-center"
              >
                Buy on Amazon
              </a>
            )}
            <Link
              href={`/contact?subject=${encodeURIComponent(
                `Inquiry — ${product.name}`
              )}`}
              className="btn-ghost mt-3 w-full justify-center"
            >
              Request a quote
            </Link>

            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">SKU</dt>
                <dd className="font-mono text-xs">{product.slug.toUpperCase()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Category</dt>
                <dd>{CATEGORY_LABELS[product.category] ?? product.category}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Lead time</dt>
                <dd>2–5 business days</dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col border-b border-border pb-2 last:border-b-0 last:pb-0">
      <dt className="text-xs uppercase tracking-widest text-muted">{label}</dt>
      <dd className="mt-1 text-foreground">{value}</dd>
    </div>
  );
}

function ArtPanel({ category }: { category: string }) {
  const stroke = category === "cno" ? "#b8a6ff" : "#00e5ff";
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="pp-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#060810" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pp-g)" />
      {category === "cno" ? (
        [90, 75, 60, 45, 30, 18].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="150"
            r={r}
            fill="none"
            stroke={stroke}
            strokeOpacity={0.25 + i * 0.1}
          />
        ))
      ) : (
        <g stroke={stroke} fill="none">
          {[...Array(6)].map((_, row) =>
            [...Array(10)].map((_, col) => {
              const cx = 40 + col * 36 + (row % 2) * 18;
              const cy = 30 + row * 40;
              return (
                <polygon
                  key={`${row}-${col}`}
                  points={`${cx},${cy - 14} ${cx + 12},${cy - 7} ${cx + 12},${
                    cy + 7
                  } ${cx},${cy + 14} ${cx - 12},${cy + 7} ${cx - 12},${cy - 7}`}
                  strokeOpacity="0.5"
                />
              );
            })
          )}
        </g>
      )}
    </svg>
  );
}

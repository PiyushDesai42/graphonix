import Link from "next/link";
import { HexBackground } from "@/components/HexBackground";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";

async function getFeatured() {
  try {
    return await prisma.product.findMany({
      where: { featured: true },
      orderBy: { createdAt: "asc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

const STATS = [
  { value: "99.8%", label: "Typical purity" },
  { value: "< 5 nm", label: "Flake thickness" },
  { value: "700 m²/g", label: "Surface area" },
  { value: "6000 S/m", label: "Conductivity" },
];

export default async function HomePage() {
  const featured = await getFeatured();

  return (
    <>
      <section className="relative bg-hero-grid overflow-hidden">
        <HexBackground />

        <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-20 md:px-8 md:pt-36 md:pb-28">
          <div className="max-w-3xl animate-fade-up">
            <span className="chip chip-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              ADVANCED CARBON NANOMATERIALS
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              Engineering the
              <br />
              <span className="bg-gradient-to-r from-[#00e5ff] via-[#6ee7ff] to-[#a78bfa] bg-clip-text text-transparent glow-text">
                carbon frontier.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-muted">
              Graphonyx produces research-grade graphene, carbon nano-onions,
              and functionalized carbon materials. Built for industrial scale.
              Verified for laboratory precision.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Explore Products
              </Link>
              <Link href="/technology" className="btn-ghost">
                Our Science
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-3 md:mt-24 md:grid-cols-4 md:gap-5">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="bg-panel rounded-xl border border-border p-5 animate-fade-up"
                style={{ animationDelay: `${120 * i}ms` }}
              >
                <div className="font-display text-2xl text-accent md:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex items-end justify-between">
          <div>
            <span className="chip chip-purple">MATERIALS CATALOG</span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Featured materials
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm text-accent hover:underline md:inline-flex"
          >
            View all →
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border bg-surface/50 p-10 text-center text-muted">
            <p>
              Product catalog will appear here once the database is connected
              and seeded.
            </p>
            <p className="mt-2 text-xs">
              Run <code className="text-accent">npm run db:push &amp;&amp; npm run db:seed</code>
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="relative border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <span className="chip chip-accent">WHO WE SERVE</span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Two audiences. One supply chain.
            </h2>
            <p className="mt-4 text-muted">
              From pilot-scale composite manufacturers to academic labs
              investigating supercapacitor electrodes, Graphonyx materials ship
              with batch-level characterization data so you can trust the
              numbers before the experiment begins.
            </p>
          </div>
          <div className="grid gap-5">
            <div className="bg-panel rounded-xl border border-border p-6 card-glow">
              <div className="font-display text-accent">INDUSTRIAL &amp; B2B</div>
              <p className="mt-2 text-sm text-muted">
                Bulk graphene, CNO lubricant additives, and thermal management
                grades. Custom functionalization available under NDA.
              </p>
            </div>
            <div className="bg-panel rounded-xl border border-border p-6 card-glow">
              <div className="font-display" style={{ color: "#b8a6ff" }}>
                RESEARCH &amp; ACADEMIC
              </div>
              <p className="mt-2 text-sm text-muted">
                Small-batch, characterized samples with SEM / TEM / Raman data.
                Academic discounts available — just write us from a .edu
                address.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";

export const metadata: Metadata = {
  title: "Products — Graphene, CNOs, Functionalized Materials",
  description:
    "Browse the Graphonyx catalog of graphene nanopowders, carbon nano-onions, and functionalized carbon materials.",
};

async function getProducts(category?: string) {
  try {
    return await prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}

type SearchParams = Promise<{ category?: string }>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category } = await searchParams;
  const products = await getProducts(category);

  return (
    <div className="relative">
      <div className="border-b border-border bg-hero-grid">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <span className="chip chip-accent">CATALOG</span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl">
            Nanomaterials &amp; carbon products
          </h1>
          <p className="mt-4 max-w-2xl text-muted">
            Every material ships with a certificate of analysis and Raman
            spectrum. Filter by chemistry below.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <Suspense fallback={<div className="h-9" />}>
          <ProductFilters />
        </Suspense>

        {products.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border bg-surface/50 p-10 text-center text-muted">
            <p>No products to display yet.</p>
            <p className="mt-2 text-xs">
              Connect a database and run
              <code className="ml-1 text-accent">npm run db:push &amp;&amp; npm run db:seed</code>
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

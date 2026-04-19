import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/ProductForm";

type Params = Promise<{ slug: string }>;

export default async function EditProductPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) notFound();

  return (
    <div>
      <nav className="text-xs tracking-widest text-muted">
        <Link href="/admin/products" className="hover:text-accent">
          ← PRODUCTS
        </Link>
      </nav>
      <h1 className="mt-3 font-display text-3xl">Edit — {product.name}</h1>

      <div className="mt-8 rounded-xl border border-border bg-panel p-6 md:p-10">
        <ProductForm
          mode="edit"
          originalSlug={product.slug}
          initial={{
            slug: product.slug,
            name: product.name,
            category: product.category,
            description: product.description,
            purity: product.purity,
            size: product.size,
            amazonUrl: product.amazonUrl,
            imageUrl: product.imageUrl,
            specs: (product.specs ?? {}) as Record<string, string>,
            featured: product.featured,
          }}
        />
      </div>
    </div>
  );
}

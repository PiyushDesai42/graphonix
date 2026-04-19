import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeleteProductButton } from "@/components/DeleteProductButton";

async function getProducts() {
  try {
    return await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">Products</h1>
          <p className="mt-2 text-muted">
            {products.length} material{products.length === 1 ? "" : "s"} in the catalog.
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          + New product
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-panel">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-2/50 text-xs uppercase tracking-widest text-muted">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Slug</th>
              <th className="px-5 py-3">Featured</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-muted">
                  No products yet. Create your first one.
                </td>
              </tr>
            )}
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="px-5 py-4 font-medium">{p.name}</td>
                <td className="px-5 py-4 text-muted">{p.category}</td>
                <td className="px-5 py-4 font-mono text-xs text-muted">{p.slug}</td>
                <td className="px-5 py-4">
                  {p.featured ? (
                    <span className="chip chip-accent">FEATURED</span>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/admin/products/${p.slug}/edit`}
                      className="btn-ghost text-xs"
                    >
                      Edit
                    </Link>
                    <DeleteProductButton slug={p.slug} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

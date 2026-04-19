import Link from "next/link";
import { ProductForm } from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <nav className="text-xs tracking-widest text-muted">
        <Link href="/admin/products" className="hover:text-accent">
          ← PRODUCTS
        </Link>
      </nav>
      <h1 className="mt-3 font-display text-3xl">New product</h1>
      <p className="mt-2 text-muted">Add a material to the Graphonyx catalog.</p>

      <div className="mt-8 rounded-xl border border-border bg-panel p-6 md:p-10">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}

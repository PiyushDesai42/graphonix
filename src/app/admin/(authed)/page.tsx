import Link from "next/link";
import { prisma } from "@/lib/prisma";

async function getCounts() {
  try {
    const [products, inquiries] = await Promise.all([
      prisma.product.count(),
      prisma.inquiry.count(),
    ]);
    return { products, inquiries };
  } catch {
    return { products: 0, inquiries: 0 };
  }
}

export default async function AdminDashboard() {
  const counts = await getCounts();

  return (
    <div>
      <h1 className="font-display text-3xl">Dashboard</h1>
      <p className="mt-2 text-muted">
        Manage the Graphonyx catalog and review customer inquiries.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <StatCard label="Products" value={counts.products} href="/admin/products" />
        <StatCard label="Inquiries" value={counts.inquiries} href="/admin/inquiries" />
        <Link
          href="/admin/products/new"
          className="rounded-xl border border-accent/40 bg-[rgba(0,229,255,0.06)] p-6 transition-colors hover:border-accent"
        >
          <div className="font-display text-accent">+ NEW PRODUCT</div>
          <p className="mt-2 text-sm text-muted">
            Add a new material to the catalog.
          </p>
        </Link>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-border bg-panel p-6 card-glow"
    >
      <div className="text-xs uppercase tracking-widest text-muted">{label}</div>
      <div className="mt-3 font-display text-4xl text-foreground">{value}</div>
      <div className="mt-3 text-sm text-accent">Manage →</div>
    </Link>
  );
}

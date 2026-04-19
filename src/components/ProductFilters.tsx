"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "graphene", label: "Graphene" },
  { value: "cno", label: "Carbon Nano Onion" },
  { value: "functionalized", label: "Functionalized" },
];

export function ProductFilters() {
  const params = useSearchParams();
  const active = params.get("category") ?? "";

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((c) => {
        const isActive = active === c.value;
        const href = c.value ? `/products?category=${c.value}` : "/products";
        return (
          <Link
            key={c.value || "all"}
            href={href}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition-colors ${
              isActive
                ? "border-accent bg-[rgba(0,229,255,0.12)] text-accent"
                : "border-border text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {c.label}
          </Link>
        );
      })}
    </div>
  );
}

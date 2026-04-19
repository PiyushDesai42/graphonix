"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="relative border-t border-border bg-[rgba(6,8,16,0.95)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8" />
            <span className="font-display text-lg tracking-widest">
              GRAPHONYX
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted">
            Engineering the next generation of carbon nanomaterials for
            industry and research. Graphene, CNOs, and functionalized variants —
            delivered with verified purity.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-widest text-foreground/80">
            EXPLORE
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li><Link href="/products" className="hover:text-accent">Products</Link></li>
            <li><Link href="/technology" className="hover:text-accent">Technology</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-widest text-foreground/80">
            BUY
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a
                href="https://www.amazon.com"
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-accent"
              >
                Amazon Store →
              </a>
            </li>
            <li><Link href="/contact" className="hover:text-accent">Bulk / B2B inquiry</Link></li>
            <li><Link href="/admin/login" className="hover:text-accent">Admin</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-5 text-xs text-muted md:flex-row md:items-center md:px-8">
          <span>© {new Date().getFullYear()} Graphonyx. All rights reserved.</span>
          <span className="font-display tracking-widest">C · 6 · CARBON</span>
        </div>
      </div>
    </footer>
  );
}

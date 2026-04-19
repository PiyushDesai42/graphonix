import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { Logo } from "@/components/Logo";

export default async function AuthedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-[rgba(6,8,16,0.85)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/admin" className="flex items-center gap-3">
            <Logo className="h-7 w-7" />
            <span className="font-display tracking-widest">GRAPHONYX · ADMIN</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/admin/products" className="text-muted hover:text-accent">
              Products
            </Link>
            <Link href="/admin/inquiries" className="text-muted hover:text-accent">
              Inquiries
            </Link>
            <Link href="/" className="text-muted hover:text-accent">
              ↗ Site
            </Link>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/admin/login" });
              }}
            >
              <button type="submit" className="btn-ghost text-xs">
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
        {children}
      </main>
    </div>
  );
}

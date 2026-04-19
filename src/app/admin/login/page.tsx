import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-hero-grid">
      <div className="hex-mesh absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex min-h-screen max-w-md items-center justify-center px-5 py-16">
        <div className="w-full rounded-xl border border-border bg-panel p-8">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-8 w-8" />
            <span className="font-display tracking-widest">GRAPHONYX</span>
          </Link>
          <h1 className="mt-6 font-display text-2xl">Admin sign-in</h1>
          <p className="mt-2 text-sm text-muted">
            Credentials are configured via <code className="text-accent">ADMIN_EMAIL</code>{" "}
            and <code className="text-accent">ADMIN_PASSWORD</code> environment variables.
          </p>

          <Suspense fallback={<div className="mt-8 h-32" />}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const from = params.get("from") ?? "/admin";
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");

    start(async () => {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (!res || res.error) {
        setError("Invalid email or password.");
        return;
      }
      router.push(from);
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Email
        </span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="field"
          placeholder="admin@graphonyx.com"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Password
        </span>
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
          className="field"
        />
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" className="btn-primary mt-2 justify-center" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

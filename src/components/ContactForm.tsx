"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") ?? "";
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Failed to send");
      }
      setStatus({ state: "success" });
      form.reset();
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Failed to send",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div className="rounded-xl border border-accent/40 bg-[rgba(0,229,255,0.06)] p-8 text-center">
        <div className="font-display text-2xl text-accent">Message received</div>
        <p className="mt-2 text-muted">
          Thanks for reaching out — we'll respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="btn-ghost mt-6"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Name *
          </span>
          <input required name="name" type="text" className="field" placeholder="Ada Lovelace" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Email *
          </span>
          <input required name="email" type="email" className="field" placeholder="you@lab.edu" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Company / Institution
        </span>
        <input name="company" type="text" className="field" placeholder="Optional" />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Subject *
        </span>
        <input
          required
          name="subject"
          type="text"
          className="field"
          defaultValue={initialSubject}
          placeholder="Bulk graphene inquiry"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Message *
        </span>
        <textarea
          required
          name="message"
          rows={6}
          className="field"
          placeholder="Tell us about your application, required quantity, and timeline."
        />
      </label>

      {status.state === "error" && (
        <p className="text-sm text-red-400">{status.message}</p>
      )}

      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          We reply within 1 business day. B2B &amp; research welcome.
        </p>
        <button
          type="submit"
          disabled={status.state === "submitting"}
          className="btn-primary disabled:opacity-60"
        >
          {status.state === "submitting" ? "Sending..." : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}

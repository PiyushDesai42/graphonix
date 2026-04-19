import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Graphonyx Sales & Research Inquiries",
  description:
    "Get in touch with Graphonyx for bulk orders, custom material specifications, or research collaboration.",
};

export default function ContactPage() {
  return (
    <div className="relative">
      <div className="border-b border-border bg-hero-grid">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <span className="chip chip-accent">GET IN TOUCH</span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl">
            Talk to the Graphonyx team
          </h1>
          <p className="mt-4 max-w-2xl text-muted">
            Bulk orders, custom functionalization, academic collaborations —
            we're happy to help. Fill out the form and we'll route you to the
            right specialist.
          </p>
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8 md:py-20">
        <aside className="space-y-5 md:col-span-1">
          <InfoBlock
            title="Industrial / B2B"
            body="Bulk quantities, custom specs, and co-development. We return quotes within 1 business day."
          />
          <InfoBlock
            title="Research / Academic"
            body="Small characterized lots with COA + Raman. Discount available for .edu inquiries."
          />
          <InfoBlock
            title="Media / Partnership"
            body="Press kits, speaking engagements, and partnership opportunities."
          />
        </aside>

        <div className="rounded-xl border border-border bg-panel p-6 md:col-span-2 md:p-10">
          <Suspense fallback={<div className="h-32" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-border bg-panel p-5">
      <div className="font-display text-sm tracking-widest text-accent">
        {title.toUpperCase()}
      </div>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </div>
  );
}

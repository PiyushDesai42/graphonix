"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export type ProductFormValues = {
  slug: string;
  name: string;
  category: string;
  description: string;
  purity?: string | null;
  size?: string | null;
  amazonUrl?: string | null;
  imageUrl?: string | null;
  specs: Record<string, string>;
  featured: boolean;
};

export function ProductForm({
  initial,
  mode,
  originalSlug,
}: {
  initial?: Partial<ProductFormValues>;
  mode: "create" | "edit";
  originalSlug?: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [specsText, setSpecsText] = useState(
    initial?.specs ? JSON.stringify(initial.specs, null, 2) : "{}"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData);

    let specs: Record<string, string>;
    try {
      specs = JSON.parse(specsText || "{}");
      if (typeof specs !== "object" || Array.isArray(specs) || !specs) {
        throw new Error("Specs must be an object");
      }
    } catch (err) {
      setError(
        `Specs must be valid JSON. ${err instanceof Error ? err.message : ""}`
      );
      return;
    }

    const payload = {
      slug: String(values.slug ?? "").trim(),
      name: String(values.name ?? "").trim(),
      category: String(values.category ?? ""),
      description: String(values.description ?? "").trim(),
      purity: String(values.purity ?? "").trim() || null,
      size: String(values.size ?? "").trim() || null,
      amazonUrl: String(values.amazonUrl ?? "").trim() || null,
      imageUrl: String(values.imageUrl ?? "").trim() || null,
      specs,
      featured: formData.get("featured") === "on",
    };

    start(async () => {
      const url =
        mode === "create"
          ? "/api/products"
          : `/api/products/${originalSlug}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Save failed");
        return;
      }
      router.push("/admin/products");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name *">
          <input
            required
            name="name"
            defaultValue={initial?.name ?? ""}
            className="field"
          />
        </Field>
        <Field label="Slug * (url segment)">
          <input
            required
            name="slug"
            pattern="[a-z0-9-]+"
            defaultValue={initial?.slug ?? ""}
            className="field font-mono"
          />
        </Field>
      </div>

      <Field label="Category *">
        <select
          required
          name="category"
          defaultValue={initial?.category ?? "graphene"}
          className="field"
        >
          <option value="graphene">Graphene</option>
          <option value="cno">Carbon Nano Onion</option>
          <option value="functionalized">Functionalized</option>
        </select>
      </Field>

      <Field label="Description *">
        <textarea
          required
          name="description"
          rows={5}
          defaultValue={initial?.description ?? ""}
          className="field"
        />
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Purity">
          <input
            name="purity"
            defaultValue={initial?.purity ?? ""}
            className="field"
            placeholder="99.8%"
          />
        </Field>
        <Field label="Size">
          <input
            name="size"
            defaultValue={initial?.size ?? ""}
            className="field"
            placeholder="1–5 nm flake"
          />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Amazon URL">
          <input
            type="url"
            name="amazonUrl"
            defaultValue={initial?.amazonUrl ?? ""}
            className="field"
            placeholder="https://www.amazon.com/..."
          />
        </Field>
        <Field label="Image URL">
          <input
            type="url"
            name="imageUrl"
            defaultValue={initial?.imageUrl ?? ""}
            className="field"
            placeholder="https://..."
          />
        </Field>
      </div>

      <Field
        label="Specs JSON"
        hint="Key-value object of string specs (e.g. {&quot;layers&quot;:&quot;1-3&quot;})"
      >
        <textarea
          value={specsText}
          onChange={(e) => setSpecsText(e.target.value)}
          rows={6}
          className="field font-mono text-sm"
        />
      </Field>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={initial?.featured ?? false}
          className="h-4 w-4 accent-[var(--accent)]"
        />
        <span>Featured on homepage</span>
      </label>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending
            ? "Saving..."
            : mode === "create"
            ? "Create product"
            : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-ghost"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

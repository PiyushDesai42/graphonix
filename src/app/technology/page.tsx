import type { Metadata } from "next";
import { HexBackground } from "@/components/HexBackground";

export const metadata: Metadata = {
  title: "Technology — Graphene & CNO Manufacturing Science",
  description:
    "How Graphonyx synthesizes, purifies, and characterizes graphene, carbon nano-onions, and functionalized carbon materials.",
};

const STEPS = [
  {
    n: "01",
    title: "Feedstock & Synthesis",
    body:
      "High-purity graphite and carbon precursors enter proprietary exfoliation and arc-discharge reactors. Process parameters are locked to batch for repeatability.",
  },
  {
    n: "02",
    title: "Purification",
    body:
      "Multi-stage solvent washes, acid treatment, and vacuum annealing remove amorphous carbon and metallic residues. Target impurity < 0.2%.",
  },
  {
    n: "03",
    title: "Functionalization",
    body:
      "Controlled oxidation and covalent chemistry tune surface groups (carboxyl, hydroxyl, amine) for dispersibility and reactivity.",
  },
  {
    n: "04",
    title: "Characterization",
    body:
      "Every lot is screened by Raman spectroscopy, XRD, SEM/TEM, BET surface area, and four-point conductivity. Data ships with the material.",
  },
];

const CERTS = [
  { label: "ISO 9001", sub: "Quality management" },
  { label: "REACH", sub: "EU chemical compliance" },
  { label: "SDS + COA", sub: "Per-lot documentation" },
  { label: "Academic QC", sub: "Raman / XRD / TEM" },
];

export default function TechnologyPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-hero-grid">
        <HexBackground />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <span className="chip chip-purple">THE SCIENCE</span>
          <h1 className="mt-5 max-w-3xl font-display text-4xl md:text-6xl">
            Precision carbon,
            <br />
            <span className="text-accent">from lattice to lot.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-muted">
            Graphene and carbon nano-onions behave differently depending on a
            dozen structural variables. Our process controls them tightly so
            your experiment — or your production run — starts from a known
            baseline.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-3xl md:text-4xl">Manufacturing pipeline</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="card-glow rounded-xl border border-border bg-panel p-6"
            >
              <div className="font-display text-sm tracking-widest text-accent">
                STEP {s.n}
              </div>
              <h3 className="mt-3 font-display text-xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <span className="chip chip-accent">MATERIALS</span>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">
                What we make
              </h2>
              <p className="mt-4 text-muted">
                Three product families, engineered for distinct applications.
              </p>
            </div>
            <div className="grid gap-5">
              <Family
                color="#00e5ff"
                name="GRAPHENE"
                desc="Few-layer flakes with high surface area and metallic conductivity. Used in coatings, EMI shielding, composite reinforcement, and battery electrodes."
              />
              <Family
                color="#b8a6ff"
                name="CARBON NANO-ONIONS"
                desc="Concentric graphitic shells offering lubrication, high charge retention, and biocompatibility. Used in supercapacitors, low-friction coatings, and medical research."
              />
              <Family
                color="#00e5ff"
                name="FUNCTIONALIZED"
                desc="Graphene oxide and amine-terminated variants for water-dispersible processing. Used in membranes, polymer nanocomposites, and biosensors."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-3xl md:text-4xl">Certifications &amp; QA</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {CERTS.map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-border bg-panel p-5 text-center"
              >
                <div className="font-display text-accent">{c.label}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted">
                  {c.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Family({
  color,
  name,
  desc,
}: {
  color: string;
  name: string;
  desc: string;
}) {
  return (
    <div
      className="rounded-xl border border-border bg-panel p-5"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="font-display tracking-widest" style={{ color }}>
        {name}
      </div>
      <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

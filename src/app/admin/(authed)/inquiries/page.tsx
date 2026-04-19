import { prisma } from "@/lib/prisma";

async function getInquiries() {
  try {
    return await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export default async function InquiriesPage() {
  const inquiries = await getInquiries();

  return (
    <div>
      <h1 className="font-display text-3xl">Inquiries</h1>
      <p className="mt-2 text-muted">
        {inquiries.length} message{inquiries.length === 1 ? "" : "s"} received.
      </p>

      <div className="mt-8 space-y-4">
        {inquiries.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-panel p-10 text-center text-muted">
            No inquiries yet.
          </div>
        )}
        {inquiries.map((i) => (
          <article
            key={i.id}
            className="rounded-xl border border-border bg-panel p-6"
          >
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg">{i.subject}</h2>
                <p className="mt-1 text-sm text-muted">
                  {i.name}
                  {i.company ? ` · ${i.company}` : ""} ·{" "}
                  <a
                    href={`mailto:${i.email}`}
                    className="text-accent hover:underline"
                  >
                    {i.email}
                  </a>
                </p>
              </div>
              <time className="text-xs text-muted">
                {new Intl.DateTimeFormat("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(i.createdAt)}
              </time>
            </header>
            <p className="mt-4 whitespace-pre-wrap text-sm text-foreground/90">
              {i.message}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

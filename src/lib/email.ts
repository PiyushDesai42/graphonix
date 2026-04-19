import { Resend } from "resend";

export async function sendInquiryNotification(inquiry: {
  name: string;
  email: string;
  company?: string | null;
  subject: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  const from = process.env.RESEND_FROM ?? "Graphonyx <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn("[email] RESEND_API_KEY or ADMIN_EMAIL not set — skipping notification");
    return { skipped: true as const };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: inquiry.email,
    subject: `New inquiry: ${inquiry.subject}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      inquiry.company ? `Company: ${inquiry.company}` : null,
      "",
      inquiry.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("[email] Resend error", error);
    return { skipped: false as const, ok: false as const, error };
  }
  return { skipped: false as const, ok: true as const };
}

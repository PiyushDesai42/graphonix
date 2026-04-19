import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactInputSchema } from "@/lib/validation";
import { sendInquiryNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = contactInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const inquiry = await prisma.inquiry.create({
    data: {
      name: data.name,
      email: data.email,
      company: data.company || null,
      subject: data.subject,
      message: data.message,
    },
  });

  await sendInquiryNotification({
    name: inquiry.name,
    email: inquiry.email,
    company: inquiry.company,
    subject: inquiry.subject,
    message: inquiry.message,
  }).catch((err) => {
    console.error("[contact] notification failed", err);
  });

  return NextResponse.json({ ok: true, id: inquiry.id });
}

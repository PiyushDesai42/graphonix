import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { productInputSchema } from "@/lib/validation";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/products/[slug]">
) {
  const { slug } = await ctx.params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PUT(
  request: NextRequest,
  ctx: RouteContext<"/api/products/[slug]">
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await ctx.params;
  const body = await request.json().catch(() => null);
  const parsed = productInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const existing = await prisma.product.findUnique({ where: { slug } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const data = parsed.data;
  const product = await prisma.product.update({
    where: { slug },
    data: {
      slug: data.slug,
      name: data.name,
      category: data.category,
      description: data.description,
      purity: data.purity || null,
      size: data.size || null,
      amazonUrl: data.amazonUrl || null,
      imageUrl: data.imageUrl || null,
      specs: data.specs,
      featured: data.featured,
    },
  });

  return NextResponse.json({ product });
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/products/[slug]">
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { slug } = await ctx.params;
  const existing = await prisma.product.findUnique({ where: { slug } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await prisma.product.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}

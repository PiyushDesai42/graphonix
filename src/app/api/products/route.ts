import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { productInputSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") ?? undefined;
  const products = await prisma.product.findMany({
    where: category ? { category } : undefined,
    orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = productInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const existing = await prisma.product.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (existing) {
    return NextResponse.json(
      { error: "A product with that slug already exists" },
      { status: 409 }
    );
  }

  const data = parsed.data;
  const product = await prisma.product.create({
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

  return NextResponse.json({ product }, { status: 201 });
}

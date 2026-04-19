import { NextResponse } from "next/server";
import { auth } from "@/auth";

const PUBLIC_ADMIN_PATHS = new Set(["/admin/login"]);

export async function proxy(request: Request) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/admin")) return NextResponse.next();
  if (PUBLIC_ADMIN_PATHS.has(url.pathname)) return NextResponse.next();

  const session = await auth();
  if (!session?.user) {
    const loginUrl = new URL("/admin/login", url);
    loginUrl.searchParams.set("from", url.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

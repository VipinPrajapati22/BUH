import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const cookieName = "buh_admin_session";

function getSecret() {
  const secret = process.env.AUTH_SECRET ?? "replace-this-secret-in-production";
  return new TextEncoder().encode(secret);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin routes (not /admin/login itself)
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const token = request.cookies.get(cookieName)?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      await jwtVerify(token, getSecret());
      return NextResponse.next();
    } catch {
      // Token is invalid or expired — clear cookie and redirect
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      response.cookies.delete(cookieName);
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};

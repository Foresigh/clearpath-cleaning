import { NextResponse, type NextRequest } from "next/server";
import { getAuthConfig, SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

/**
 * Guards /admin/* (except the login page) and /api/admin/*. Runs on the edge,
 * so it only uses Web Crypto via src/lib/auth.ts. Pages, route handlers and
 * server actions re-check the session themselves.
 */
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/admin/login") return noindex(NextResponse.next());

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (await verifySessionToken(token, getAuthConfig())) return noindex(NextResponse.next());

  if (pathname.startsWith("/api/")) {
    return noindex(NextResponse.json({ message: "Unauthorized." }, { status: 401 }));
  }

  const login = new URL("/admin/login", request.url);
  login.searchParams.set("next", `${pathname}${search}`);
  return noindex(NextResponse.redirect(login));
}

function noindex(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};

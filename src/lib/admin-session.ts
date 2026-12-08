import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAuthConfig, SESSION_COOKIE, verifySessionToken } from "./auth";

/**
 * Server-side session checks. The middleware already guards /admin and
 * /api/admin, but every page, route handler and server action checks again
 * here — middleware is a convenience, not the security boundary.
 */

export async function isAdminSession(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token, getAuthConfig());
}

/** For pages and server actions: bounce to the login page when signed out. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdminSession())) redirect("/admin/login");
}

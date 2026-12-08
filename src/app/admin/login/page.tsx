import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-session";
import { getAuthConfig } from "@/lib/auth";
import { login } from "../actions";
import { SubmitButton } from "../_components/ConfirmButton";
import { btn, input, Notice } from "../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

const errors: Record<string, string> = {
  invalid: "That password is not correct.",
  rate: "Too many attempts. Please wait 15 minutes and try again.",
  config:
    "The admin is not configured. Set ADMIN_PASSWORD (8+ characters) and ADMIN_SESSION_SECRET (32+ characters).",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : "/admin";
  if (await isAdminSession()) redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");

  const errorKey = typeof params.error === "string" ? params.error : "";
  const configured = getAuthConfig() !== null;

  return (
    <main id="main" className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm border border-warm-rule bg-ground p-8">
        <p className="font-display text-[1.5rem]">Clear Path</p>
        <h1 className="mt-1 text-small uppercase tracking-wide text-warm-grey">Admin sign in</h1>

        <div className="mt-6">
          {errors[errorKey] && <Notice tone="error">{errors[errorKey]}</Notice>}
          {!configured && !errorKey && <Notice tone="error">{errors.config}</Notice>}
        </div>

        <form action={login} className="mt-2 flex flex-col gap-4">
          <input type="hidden" name="next" value={next} />
          <div>
            <label htmlFor="password" className="block text-small font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              autoFocus
              className={`mt-2 ${input}`}
            />
          </div>
          <SubmitButton className={btn.primary} pendingLabel="Signing in…">
            Sign in
          </SubmitButton>
        </form>
      </div>
    </main>
  );
}

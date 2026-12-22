import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-session";
import { getAuthConfig } from "@/lib/auth";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { login } from "../actions";
import { AdminIcon } from "../_components/AdminIcons";
import { AmbientVideo } from "../_components/AmbientVideo";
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
    <main id="main" className="flex min-h-screen flex-col bg-ground lg:flex-row">
      {/* The room: a quiet, empty office on loop. */}
      <section
        aria-label="Clear Path"
        className="relative isolate flex min-h-[15rem] flex-col justify-between overflow-hidden bg-brand px-6 py-6 text-white sm:min-h-[18rem] md:px-10 lg:min-h-screen lg:w-[58%] lg:px-14 lg:py-12"
      >
        <AmbientVideo
          src="/video/admin-office.mp4"
          poster="/video/admin-office-poster.jpg"
          className="-z-10"
          controlClassName="bottom-6 right-6 lg:bottom-12 lg:right-14"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-brand via-brand/40 to-brand/5" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-brand/70 to-transparent" />

        <Link href="/" className="self-start" aria-label="Clear Path — back to the website">
          <Wordmark tone="ground" descriptor className="text-[1.125rem] md:text-[1.25rem]" />
        </Link>

        <div className="mt-10 max-w-xl pr-12">
          <p className="font-mono text-[0.8125rem] text-accent-light">Admin desk · Treasure Valley, Idaho</p>
          <p className="mt-4 hidden font-display text-[2.75rem] font-semibold leading-[1.02] sm:block xl:text-[3.5rem]">
            Every posting, applicant and estimate, in one clear place.
          </p>
          <dl className="mt-8 hidden grid-cols-3 border-t border-white/25 font-mono text-[0.75rem] lg:grid">
            {[
              ["01", "Post jobs"],
              ["02", "Review applicants"],
              ["03", "Answer estimates"],
            ].map(([n, label]) => (
              <div key={n} className="border-r border-white/25 py-3 pr-3 last:border-r-0 [&:not(:first-child)]:pl-3">
                <dt className="text-accent-light">{n}</dt>
                <dd className="mt-1 text-white">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The form. */}
      <section className="flex flex-1 items-center justify-center px-6 py-12 md:px-10 lg:py-16">
        <div className="w-full max-w-[26rem]">
          <span className="flex h-11 w-11 items-center justify-center border border-ink bg-white">
            <AdminIcon name="lock" className="h-5 w-5 text-accent" />
          </span>
          <p className="mt-8 font-mono text-[0.8125rem] text-accent">Secure sign in</p>
          <h1 className="mt-2 font-display text-[2.25rem] font-semibold leading-tight">Welcome back.</h1>
          <p className="mt-2 text-small text-warm-grey">
            Enter the admin password to manage jobs, applications and estimate requests.
          </p>

          <div className="mt-8">
            {errors[errorKey] && <Notice tone="error">{errors[errorKey]}</Notice>}
            {!configured && !errorKey && <Notice tone="error">{errors.config}</Notice>}
          </div>

          <form action={login} className="flex flex-col gap-5">
            <input type="hidden" name="next" value={next} />
            <div>
              <label htmlFor="password" className="block font-mono text-[0.8125rem] text-ink">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                autoFocus
                className={`mt-2 ${input} py-3 text-body`}
              />
            </div>
            <SubmitButton className={`${btn.primary} w-full py-3.5`} pendingLabel="Signing in…">
              Sign in
              <AdminIcon name="arrow" className="h-4 w-4" />
            </SubmitButton>
          </form>

          <div className="mt-10 flex items-center justify-between border-t border-warm-rule pt-5 text-small">
            <Link href="/" className={btn.link}>
              Back to the website
            </Link>
            <span className="font-mono text-[0.75rem] text-warm-grey">Staff only</span>
          </div>
        </div>
      </section>
    </main>
  );
}

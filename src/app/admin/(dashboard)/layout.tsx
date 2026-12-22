import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/Wordmark";
import { requireAdmin } from "@/lib/admin-session";
import { dashboardCounts } from "@/lib/data/applications";
import { logout } from "../actions";
import { AdminIcon } from "../_components/AdminIcons";
import { AdminNav } from "../_components/AdminNav";

export const dynamic = "force-dynamic";

const quiet =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.90625rem] text-on-dark-muted transition-colors hover:bg-white/[0.06] hover:text-white";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  // Badge counts in the sidebar. The pages report a database problem
  // themselves, so the sidebar just goes without badges.
  let counts: { applications: number; estimates: number } | null = null;
  try {
    const c = await dashboardCounts();
    counts = { applications: c.new_applications, estimates: c.new_estimates };
  } catch {
    counts = null;
  }

  return (
    <div className="lg:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-small"
      >
        Skip to content
      </a>

      <aside className="bg-brand text-on-dark lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[16.5rem] lg:shrink-0 lg:flex-col lg:gap-6 lg:px-4 lg:py-[1.375rem]">
        <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-4 lg:p-0 lg:px-2">
          <Link href="/admin" aria-label="Clear Path admin — overview" className="inline-flex items-center gap-3 rounded-lg">
            <LogoMark tone="dark" className="w-[2.625rem]" />
            <span className="flex flex-col gap-1 leading-none">
              <span className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-white">
                Clear <span className="text-accent-light">Path</span>
              </span>
              <span className="text-[0.625rem] font-semibold tracking-[0.16em] text-[#8ea3b6]">ADMIN</span>
            </span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button type="submit" className={quiet}>
              <AdminIcon name="signout" className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>

        <div className="px-3 pb-3 lg:p-0">
          <AdminNav counts={counts} />
        </div>

        <div className="mt-auto hidden flex-col gap-1 lg:flex">
          <Link
            href="/"
            target="_blank"
            className="group relative mx-1 mb-3 block h-[7.5rem] overflow-hidden rounded-2xl bg-[#13324a]"
          >
            <Image
              src="/photography/split-commercial.jpg"
              alt=""
              fill
              sizes="15rem"
              className="photo-grade object-cover opacity-55 transition-opacity duration-300 group-hover:opacity-75"
            />
            <span className="absolute inset-x-3 bottom-3 text-[0.8125rem] font-medium leading-snug text-white">
              Your website is live. <span className="text-accent-light">Open it in a new tab.</span>
            </span>
          </Link>
          <Link href="/" target="_blank" className={quiet}>
            <AdminIcon name="website" className="h-[1.1875rem] w-[1.1875rem]" />
            View website
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
          <form action={logout}>
            <button type="submit" className={`${quiet} w-full`}>
              <AdminIcon name="signout" className="h-[1.1875rem] w-[1.1875rem]" />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main id="main" className="min-w-0 flex-1 px-5 py-7 md:px-10 md:py-8">
        <div className="mx-auto max-w-[76rem]">{children}</div>
      </main>
    </div>
  );
}

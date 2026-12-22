import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { requireAdmin } from "@/lib/admin-session";
import { logout } from "../actions";
import { AdminIcon } from "../_components/AdminIcons";
import { AdminNav } from "../_components/AdminNav";

export const dynamic = "force-dynamic";

const quiet =
  "flex items-center gap-3 px-3 py-2 text-small text-on-dark-muted transition-colors hover:bg-white/[0.05] hover:text-white";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="lg:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-small"
      >
        Skip to content
      </a>

      <aside className="bg-brand text-on-dark lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 lg:py-6">
          <Link href="/admin" aria-label="Clear Path admin — overview" className="flex flex-col gap-2">
            <Wordmark tone="ground" className="text-[1.125rem]" />
            <span className="font-mono text-[0.6875rem] text-on-dark-muted">Admin desk</span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button type="submit" className={quiet}>
              <AdminIcon name="signout" className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>

        <div className="px-3 py-3 lg:py-6">
          <p className="mb-2 hidden px-3 font-mono text-[0.6875rem] text-on-dark-muted/80 lg:block">
            Manage
          </p>
          <AdminNav />
        </div>

        <div className="mt-auto hidden flex-col gap-1 border-t border-white/10 px-3 py-4 lg:flex">
          <Link href="/" className="group relative mx-0 mb-3 block overflow-hidden" target="_blank">
            <span className="relative block aspect-[16/9]">
              <Image
                src="/photography/com-hero.jpg"
                alt=""
                fill
                sizes="15rem"
                className="photo-grade object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-90"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand via-brand/40 to-transparent" />
              <span className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-small text-white">
                View website
                <AdminIcon name="website" className="h-4 w-4" />
              </span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
          <form action={logout}>
            <button type="submit" className={`${quiet} w-full`}>
              <AdminIcon name="signout" className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main id="main" className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10">
        <div className="mx-auto max-w-[76rem]">{children}</div>
      </main>
    </div>
  );
}

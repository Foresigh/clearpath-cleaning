import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { logout } from "../actions";
import { AdminNav } from "../_components/AdminNav";
import { btn } from "../_components/ui";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="lg:flex">
      <aside className="border-b border-warm-rule bg-ground px-5 py-5 lg:min-h-screen lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-4 lg:block">
          <Link href="/admin" className="font-display text-[1.25rem]">
            Clear Path <span className="text-small text-warm-grey">Admin</span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button type="submit" className={btn.link}>
              Sign out
            </button>
          </form>
        </div>
        <div className="mt-5 lg:mt-8">
          <AdminNav />
        </div>
        <div className="mt-8 hidden flex-col gap-3 lg:flex">
          <Link href="/" className={btn.link}>
            View website
          </Link>
          <form action={logout}>
            <button type="submit" className={btn.link}>
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main id="main" className="min-w-0 flex-1 px-5 py-8 md:px-10">
        {children}
      </main>
    </div>
  );
}

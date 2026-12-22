"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { AdminIcon, type AdminIconName } from "./AdminIcons";

type Counts = { applications: number; estimates: number } | null;

const items: { href: string; label: string; icon: AdminIconName; count?: keyof NonNullable<Counts> }[] = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/jobs", label: "Jobs", icon: "jobs" },
  { href: "/admin/applications", label: "Applications", icon: "applications", count: "applications" },
  { href: "/admin/estimates", label: "Estimate requests", icon: "estimates", count: "estimates" },
];

/** Sidebar links. A teal badge counts what is new and waiting. */
export function AdminNav({ counts }: { counts: Counts }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map((item) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const n = item.count && counts ? counts[item.count] : 0;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-3 text-[0.90625rem] font-medium transition-colors duration-200",
                  active ? "bg-white/10 text-white" : "text-on-dark-muted hover:bg-white/[0.06] hover:text-white",
                )}
              >
                <AdminIcon
                  name={item.icon}
                  className={cn("h-[1.1875rem] w-[1.1875rem] shrink-0", active && "text-accent-light")}
                />
                <span className="flex-1">{item.label}</span>
                {n > 0 && (
                  <span className="inline-flex h-[1.375rem] min-w-[1.375rem] items-center justify-center rounded-full bg-accent-light px-1.5 text-[0.75rem] font-bold text-ink">
                    {n}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

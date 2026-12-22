"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { AdminIcon, type AdminIconName } from "./AdminIcons";

const items: { href: string; label: string; icon: AdminIconName }[] = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/jobs", label: "Jobs", icon: "jobs" },
  { href: "/admin/applications", label: "Applications", icon: "applications" },
  { href: "/admin/estimates", label: "Estimate requests", icon: "estimates" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map((item, i) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 px-3 py-2.5 text-small transition-colors",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-on-dark-muted hover:bg-white/[0.05] hover:text-white",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-0 w-[3px]",
                    active ? "bg-accent-light" : "bg-transparent",
                  )}
                />
                <AdminIcon
                  name={item.icon}
                  className={cn("h-[1.125rem] w-[1.125rem] shrink-0", active && "text-accent-light")}
                />
                <span className="whitespace-nowrap">{item.label}</span>
                <span
                  aria-hidden="true"
                  className="ml-auto hidden font-mono text-[0.6875rem] text-on-dark-muted/70 lg:inline"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

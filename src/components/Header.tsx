"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav } from "@/config/nav";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Wordmark } from "./Wordmark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile panel on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the panel and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-ground">
      <div className="flex min-h-[4.5rem] items-center justify-between gap-6 px-(--spacing-gutter) py-3">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="shrink-0 pointer-coarse:-my-2 pointer-coarse:py-2"
        >
          <Wordmark descriptor className="text-[1.125rem] md:text-[1.25rem]" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-4 font-mono text-[0.875rem] xl:gap-8">
            {primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "link-underline whitespace-nowrap",
                      active ? "text-accent" : "text-ink hover:text-accent",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden font-mono text-[0.875rem] text-ink transition-colors duration-300 hover:text-accent sm:inline-block lg:hidden"
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="hidden whitespace-nowrap bg-accent px-5 py-3 text-small font-medium text-white transition-colors duration-300 hover:bg-accent-deep sm:inline-flex"
          >
            Request an Estimate
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-[2.875rem] w-[2.875rem] items-center justify-center border border-ink lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-[1.125rem]">
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-[1.125rem] bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-[1.125rem] bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet panel */}
      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        className="border-t border-ink bg-ground px-(--spacing-gutter) pb-10 pt-6 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {primaryNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-baseline justify-between border-b border-warm-rule py-4 font-display text-display-s text-ink"
                >
                  {item.label}
                  <span aria-hidden="true" className="font-mono text-eyebrow text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-accent px-6 py-4 text-small font-medium text-white"
          >
            Request an Estimate
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center justify-center border border-ink px-6 py-4 font-mono text-small text-ink"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

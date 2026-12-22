"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { estimate } from "@/config/copy";
import { primaryNav } from "@/config/nav";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icons";
import { Wordmark } from "./Wordmark";

/**
 * A navy utility bar (service area and phone) above a floating white header.
 * On the homepage the header floats over the hero video; everywhere else it
 * sits at the top of the page. Either way it stays in view as you scroll.
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="bg-brand text-[0.8125rem] text-on-dark-muted">
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-(--spacing-gutter) py-2">
          <span className="inline-flex items-center gap-2">
            <Icon name="pin" className="h-3.5 w-3.5 text-accent-light" />
            <span className="hidden sm:inline">Proudly serving</span>
            <span>{site.serviceAreas.join(" · ")}</span>
          </span>
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 font-semibold text-white md:inline-flex"
          >
            <Icon name="phone" className="h-3.5 w-3.5 text-accent-light" />
            {site.phone}
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 px-(--spacing-gutter) pt-3 pb-3",
          // On the homepage the hero slides up underneath the header.
          isHome && "-mb-[5.75rem]",
        )}
      >
        <div
          className={cn(
            "rounded-[1.125rem] bg-white/[0.97] text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)] backdrop-blur",
            !isHome && "ring-1 ring-line/70",
          )}
        >
          <div className="flex h-[4.25rem] items-center justify-between gap-4 pl-3.5 pr-3">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="shrink-0 rounded-lg"
            >
              <Wordmark descriptor markClassName="w-11" />
            </Link>

            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center gap-6 text-[0.90625rem] font-medium">
                {primaryNav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "whitespace-nowrap transition-colors duration-200",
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

            <div className="flex items-center gap-2.5">
              <a
                href={site.phoneHref}
                className="hidden whitespace-nowrap px-2 text-[0.90625rem] font-semibold text-ink hover:text-accent min-[1600px]:inline-block"
              >
                {site.phone}
              </a>
              <Link
                href="/contact"
                className="hidden whitespace-nowrap rounded-xl bg-accent px-5 py-3.5 text-[0.90625rem] font-semibold text-white transition-colors duration-200 hover:bg-accent-deep sm:inline-flex"
              >
                {estimate.shortCta}
              </Link>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="site-menu"
                className="flex h-[2.875rem] w-[2.875rem] items-center justify-center rounded-xl border border-line bg-white xl:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>
            </div>
          </div>

          <div
            id="site-menu"
            hidden={!open}
            className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-warm-rule px-4 pb-5 pt-2 xl:hidden"
          >
            <nav aria-label="Menu">
              <ul className="flex flex-col">
                {primaryNav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-warm-rule py-3.5 font-display text-[1.25rem] font-semibold tracking-[-0.02em]",
                          active ? "text-accent" : "text-ink",
                        )}
                      >
                        {item.label}
                        <Icon name="arrow" className="h-4 w-4 text-accent" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-4 text-small font-semibold text-white"
              >
                {estimate.cta}
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-xl border border-line px-6 py-4 text-small font-semibold text-ink"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

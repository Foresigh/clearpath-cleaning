"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";

/**
 * The secondary CTA — click-to-call, prominent on mobile only.
 *
 * On /contact the visitor is already inside the quote form, so the second
 * button would send them where they are. There it collapses to a single
 * full-width call link instead.
 */
export function MobileCallBar() {
  const pathname = usePathname();
  const onQuotePage = pathname === "/contact";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-brand-deep/40 bg-brand text-ground lg:hidden">
      <a
        href={site.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 py-4 text-small font-medium"
      >
        {onQuotePage ? `Call ${site.phone}` : "Call now"}
      </a>
      {!onQuotePage && (
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center gap-2 border-l border-ground/20 py-4 text-small font-medium"
        >
          Request a Quote
        </Link>
      )}
    </div>
  );
}

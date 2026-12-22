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
    <div className="fixed inset-x-0 bottom-0 z-40 flex bg-brand text-white shadow-[0_-10px_30px_-12px_rgb(11_31_51/0.5)] lg:hidden">
      <a
        href={site.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 py-4 text-small font-semibold"
      >
        {onQuotePage ? `Call ${site.phone}` : "Call now"}
      </a>
      {!onQuotePage && (
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center gap-2 bg-accent py-4 text-small font-semibold"
        >
          Request an Estimate
        </Link>
      )}
    </div>
  );
}

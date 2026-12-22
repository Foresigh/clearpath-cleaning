import Link from "next/link";
import { estimate, homeIntro } from "@/config/copy";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";
import { Icon } from "./Icons";
import { Wordmark } from "./Wordmark";

/** Teal column label on navy. */
function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="label-caps mb-4 text-[0.78125rem] text-accent-light">{children}</h2>;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand px-(--spacing-gutter) pb-24 text-on-dark-muted lg:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/12 pb-12 pt-16 md:pt-[4.5rem]">
        <p className="max-w-[45rem] font-display text-[clamp(1.875rem,3.6vw,3.25rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
          Discover a higher standard of{" "}
          <span className="serif-accent text-accent-light">cleaning and facility care.</span>
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 rounded-(--radius-control) bg-accent px-6 py-[1.0625rem] font-semibold text-white transition-colors duration-200 hover:bg-accent-deep"
        >
          {estimate.shortCta}
          <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Link href="/" aria-label={`${site.name} — home`} className="inline-flex rounded-lg">
            <Wordmark tone="dark" />
          </Link>
          <p className="mt-4 max-w-[18rem] text-[0.90625rem] leading-relaxed">
            {homeIntro.paragraphs[2]}
          </p>
        </div>

        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <Label>{group.heading}</Label>
            <ul className="flex flex-col gap-2.5 text-[0.9375rem]">
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-on-dark transition-colors duration-200 hover:text-accent-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <Label>Contact</Label>
          <ul className="flex flex-col gap-2.5 text-[0.9375rem]">
            <li>
              <a href={site.phoneHref} className="font-semibold text-white hover:text-accent-light">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-on-dark hover:text-accent-light">
                {site.email}
              </a>
            </li>
            <li>
              {site.metro}, {site.regionName}
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3 border-t border-white/12 pb-7 pt-5 text-[0.84375rem] text-[#a9bacb]">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.serviceAreas.join(" · ")}</span>
      </div>
    </footer>
  );
}

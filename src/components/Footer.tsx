import Link from "next/link";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";
import { Rule } from "./ui";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep px-(--spacing-gutter) pb-28 pt-(--spacing-section) text-on-dark lg:pb-20">
      <div className="grid grid-cols-4 gap-x-8 gap-y-14 md:grid-cols-12">
        <div className="col-span-4 md:col-span-5">
          <Wordmark tone="ground" className="text-[1.5rem]" />
          <p className="mt-6 max-w-[34ch] text-body text-on-dark-muted">
            {site.tagline} Commercial and residential cleaning for the {site.metro}, since{" "}
            {site.founded}.
          </p>
          <div className="mt-8 flex flex-col gap-1.5 text-small text-on-dark-muted">
            <a href={site.phoneHref} className="link-underline w-fit text-on-dark">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="link-underline w-fit text-on-dark">
              {site.email}
            </a>
          </div>
          <address className="mt-6 text-small not-italic text-on-dark-muted">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </address>
        </div>

        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={group.heading} className="col-span-2 md:col-span-3">
            <h2 className="font-sans text-eyebrow font-medium uppercase text-on-dark-muted">
              {group.heading}
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="link-underline text-small text-on-dark">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-4 md:col-span-12 lg:col-span-1">
          <h2 className="font-sans text-eyebrow font-medium uppercase text-on-dark-muted">Hours</h2>
          <ul className="mt-6 flex flex-col gap-3 text-small text-on-dark-muted">
            {site.hours.map((h) => (
              <li key={h.days}>
                <span className="block text-on-dark">{h.days}</span>
                {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Rule tone="dark" className="my-14" />

      <div className="flex flex-col gap-6 text-small text-on-dark-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {site.legalName}. {site.credentials.join(" · ")}.
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <Link href="/contact" className="link-underline">
              Request a Quote
            </Link>
          </li>
          <li>
            <a href={site.social.instagram} className="link-underline">
              Instagram
            </a>
          </li>
          <li>
            <a href={site.social.linkedin} className="link-underline">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

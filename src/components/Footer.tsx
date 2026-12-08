import Link from "next/link";
import { contact, estimate } from "@/config/copy";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";
import { Lines, Rule } from "./ui";
import { Wordmark } from "./Wordmark";

/** Mono column label, cobalt on ink — the footer's drawing annotations. */
function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="font-mono text-eyebrow font-normal text-accent-light">{children}</h2>;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep px-(--spacing-gutter) pb-28 pt-20 text-on-dark-muted md:pt-24 lg:pb-16">
      <div className="grid grid-cols-4 gap-x-8 gap-y-14 md:grid-cols-12">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <p className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] text-white">
            <Lines text={site.signOff} />
          </p>
          <div className="mt-8">
            <Label>Contact us</Label>
            <p className="mt-3 max-w-[34ch] text-small">{contact.lede}</p>
            <div className="mt-3 flex flex-col gap-1 font-mono text-small">
              <a href={site.phoneHref} className="link-underline w-fit text-white">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="link-underline w-fit text-white">
                {site.email}
              </a>
            </div>
          </div>
        </div>

        {footerNav.map((group) => (
          <nav
            key={group.heading}
            aria-label={group.heading}
            className="col-span-2 md:col-span-4 lg:col-span-2"
          >
            <Label>{group.heading}</Label>
            <ul className="mt-4 flex flex-col gap-2.5">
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

        <div className="col-span-4 md:col-span-4 lg:col-span-3">
          <Label>Service areas</Label>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-small text-white">
            {site.serviceAreas.map((town) => (
              <li key={town}>{town}</li>
            ))}
            <li className="text-on-dark-muted">+ surrounding</li>
          </ul>
          <p className="mt-4 text-small">Proudly serving the {site.metro} communities.</p>
        </div>
      </div>

      <Rule tone="dark" className="my-12" />

      <div className="flex flex-col gap-6 text-small md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Wordmark tone="ground" className="text-[1rem]" />
          <span className="font-mono text-eyebrow">
            © {year} {site.name}
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <Link href="/contact" className="link-underline text-on-dark">
              {estimate.cta}
            </Link>
          </li>
          <li>
            <Link href="/careers" className="link-underline text-on-dark">
              Careers
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

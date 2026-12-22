import Image from "next/image";
import Link from "next/link";
import { commercial, estimate, residential } from "@/config/copy";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "../Icons";

/**
 * The commercial and residential service panels from the mockup. The homepage
 * chooser shows one at a time; /commercial and /residential show their own.
 * `ctas={false}` drops the buttons where the page already has them nearby.
 */

/** One icon per commercial property type, in the order copy.ts lists them. */
export const propertyIcons: IconName[] = [
  "building",
  "retail",
  "church",
  "fitness",
  "apartment",
  "bank",
  "salon",
  "keys",
];

export function Check({ className }: { className?: string }) {
  return (
    <Icon
      name="check"
      strokeWidth={2.5}
      className={cn("mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-accent", className)}
    />
  );
}

export function CommercialServices({ ctas = true }: { ctas?: boolean }) {
  return (
    <>
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <h3 className="text-display-m">{commercial.heading}</h3>
      <p className="text-warm-grey">{commercial.intro}</p>
    </div>
    <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {commercial.propertyTypes.map((p, i) => (
        <li
          key={p}
          className="flex items-center gap-3.5 rounded-[0.875rem] bg-white px-4 py-3.5 text-[0.90625rem] font-semibold leading-snug"
        >
          <span className="inline-flex h-[2.375rem] w-[2.375rem] shrink-0 items-center justify-center rounded-[0.6875rem] bg-mint">
            <Icon name={propertyIcons[i] ?? "building"} className="h-[1.1875rem] w-[1.1875rem] text-accent" />
          </span>
          {p}
        </li>
      ))}
    </ul>
    <div className="mt-5 grid gap-5 lg:grid-cols-2">
      {[
        {
          ...commercial.janitorial,
          id: "janitorial",
          note: undefined,
          img: "/photography/svc-janitorial.jpg",
          alt: "A spotless office reception",
        },
        {
          ...commercial.specialized,
          id: "specialized",
          img: "/photography/svc-deep.jpg",
          alt: "A gleaming, freshly deep-cleaned bathroom",
        },
      ].map((card) => (
        <article key={card.heading} id={card.id} className="flex scroll-mt-28 flex-col overflow-hidden rounded-[1.375rem] bg-white">
          <div className="relative h-48 bg-warm-rule sm:h-52">
            <Image
              src={card.img}
              alt={card.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="photo-grade object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col px-6 pb-7 pt-6 sm:px-7">
            <h4 className="font-display text-[1.5rem] font-bold tracking-[-0.02em]">{card.heading}</h4>
            <ul className="mt-4 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
              {card.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-snug text-ink-soft">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
            {card.note && (
              <p className="mt-auto pt-5 text-[0.84375rem] italic text-warm-grey">{card.note}</p>
            )}
          </div>
        </article>
      ))}
    </div>
    {ctas && (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link
        href="/contact?path=commercial"
        className="inline-flex items-center gap-2.5 rounded-(--radius-control) bg-accent px-6 py-4 font-semibold text-white transition-colors hover:bg-accent-deep"
      >
        {estimate.cta}
        <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
      </Link>
      <Link href="/commercial" className="link-underline font-semibold text-ink">
        More about commercial cleaning
      </Link>
    </div>
    )}
    </>
  );
}

export function ResidentialServices({ ctas = true }: { ctas?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-12">
      <div className="relative min-w-0 flex-[1_1_20rem]">
        <div className="relative aspect-[1/1.05] overflow-hidden rounded-[999px_999px_1.5rem_1.5rem] bg-[#d6e6e3]">
          <Image
            src="/photography/res-bedroom.jpg"
            alt="A bright, freshly cleaned living space"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="photo-grade object-cover"
          />
        </div>
        <div className="absolute bottom-6 left-4 flex items-center gap-2.5 rounded-[0.875rem] bg-white px-3.5 py-3 shadow-[0_22px_44px_-22px_rgb(11_31_51/0.45)]">
          <span className="inline-flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-[0.625rem] bg-mint">
            <Icon name="refresh" className="h-[1.0625rem] w-[1.0625rem] text-accent" />
          </span>
          <span className="text-[0.875rem] font-semibold">{residential.services[2]}</span>
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_25rem]">
        <h3 className="text-display-m">{residential.heading}</h3>
        <p className="mt-3.5 font-display text-[1.3125rem] font-semibold leading-snug">
          Experience the comfort of a{" "}
          <span className="serif-accent text-accent">professionally maintained</span> home.
        </p>
        {residential.paragraphs.map((p) => (
          <p key={p} className="mt-3.5 leading-relaxed text-warm-grey">
            {p}
          </p>
        ))}
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {residential.services.map((r) => (
            <li
              key={r}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[0.90625rem] font-semibold"
            >
              <Check className="mt-0 h-4 w-4" />
              {r}
            </li>
          ))}
        </ul>
        {ctas && (
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/contact?path=residential"
            className="inline-flex items-center gap-2.5 rounded-(--radius-control) bg-accent px-6 py-4 font-semibold text-white transition-colors hover:bg-accent-deep"
          >
            {estimate.cta}
            <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
          </Link>
          <Link href="/residential" className="link-underline font-semibold text-ink">
            More about home cleaning
          </Link>
        </div>
        )}
      </div>
    </div>
  );
}

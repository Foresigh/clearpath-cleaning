"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { commercial, estimate, residential } from "@/config/copy";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "../Icons";

/** One icon per commercial property type, in the order copy.ts lists them. */
const propertyIcons: IconName[] = [
  "building",
  "retail",
  "church",
  "fitness",
  "apartment",
  "bank",
  "salon",
  "keys",
];

const choices = [
  {
    key: "com",
    title: "I manage a business or property",
    sub: "Commercial cleaning, janitorial and supply management",
    img: "/photography/split-commercial.jpg",
  },
  {
    key: "res",
    title: "I want help at home",
    sub: "Residential cleaning, one-time or recurring",
    img: "/photography/res-hero.jpg",
  },
] as const;

function Check({ className }: { className?: string }) {
  return (
    <Icon
      name="check"
      strokeWidth={2.5}
      className={cn("mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-accent", className)}
    />
  );
}

/** Two big choices; the panel below shows the services for the one chosen. */
export function ServiceChooser() {
  const [who, setWho] = useState<"com" | "res">("com");

  return (
    <>
      <div role="group" aria-label="Choose a service type" className="mt-11 grid gap-5 md:grid-cols-2">
        {choices.map((c) => {
          const on = who === c.key;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setWho(c.key)}
              aria-pressed={on}
              aria-controls="service-panel"
              className={cn(
                "media-zoom overflow-hidden rounded-[1.625rem] border-2 bg-white text-left transition-[border-color,box-shadow] duration-200 hover:border-accent",
                on
                  ? "border-accent shadow-[0_24px_50px_-28px_rgb(11_111_108/0.55)]"
                  : "border-warm-rule",
              )}
            >
              <span className="relative block h-48 overflow-hidden bg-warm-rule sm:h-[14.375rem]">
                <Image
                  src={c.img}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="photo-grade object-cover"
                />
              </span>
              <span className="flex items-center gap-4 px-6 py-5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-[1.625rem] w-[1.625rem] shrink-0 items-center justify-center rounded-full border-2",
                    on ? "border-accent" : "border-line",
                  )}
                >
                  <span className={cn("h-3 w-3 rounded-full", on ? "bg-accent" : "bg-transparent")} />
                </span>
                <span>
                  <span className="block font-display text-[1.375rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.5rem]">
                    {c.title}
                  </span>
                  <span className="mt-1 block text-[0.90625rem] text-warm-grey">{c.sub}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="service-panel" aria-live="polite" className="mt-5 rounded-(--radius-panel) bg-ground-deep p-5 sm:p-8 lg:p-11">
        {who === "com" ? (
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
                  note: undefined,
                  img: "/photography/svc-janitorial.jpg",
                  alt: "A spotless office reception",
                },
                {
                  ...commercial.specialized,
                  img: "/photography/svc-deep.jpg",
                  alt: "A gleaming, freshly deep-cleaned bathroom",
                },
              ].map((card) => (
                <article key={card.heading} className="flex flex-col overflow-hidden rounded-[1.375rem] bg-white">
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
          </>
        ) : (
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
            </div>
          </div>
        )}
      </div>
    </>
  );
}

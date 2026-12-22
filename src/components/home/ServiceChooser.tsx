"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { CommercialServices, ResidentialServices } from "./ServicePanels";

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
        {who === "com" ? <CommercialServices /> : <ResidentialServices />}
      </div>
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "../Icons";

/**
 * Pin positions as percentages of the map image (public/maps/treasure-valley.jpg,
 * OpenStreetMap tiles at zoom 12, tinted). `left` puts the name to the left of
 * the pin where it would otherwise run off the map or into a neighbour.
 */
const pins: Record<string, { x: number; y: number; left?: boolean }> = {
  Boise: { x: 81.82, y: 44.24, left: true },
  Meridian: { x: 54.79, y: 45.1, left: true },
  Eagle: { x: 60.15, y: 20.54 },
  Star: { x: 40.22, y: 21.54 },
  Nampa: { x: 30.22, y: 66.1 },
  Caldwell: { x: 12.52, y: 30.14 },
  Kuna: { x: 50.71, y: 80.46 },
};

export function CityMap() {
  const [city, setCity] = useState<string | null>(null);

  return (
    <div className="mt-10 flex flex-wrap items-stretch gap-6">
      <div className="min-w-0 flex-[3_1_32rem] rounded-[1.625rem] bg-white p-3 sm:p-4">
        <div
          role="img"
          aria-label={`Map of the ${site.metro} showing ${site.serviceAreas.join(", ")}`}
          className="relative aspect-[2039/1367] overflow-hidden rounded-[1.125rem] bg-[#eef4f6]"
        >
          <Image
            src="/maps/treasure-valley.jpg"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
          {site.serviceAreas.map((name) => {
            const p = pins[name];
            if (!p) return null;
            const on = city === name;
            return (
              <div
                key={name}
                className="absolute z-[2] h-0 w-0"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span
                  className={cn(
                    "absolute rounded-full border-[3px] border-white bg-accent transition-all duration-200",
                    on
                      ? "-left-[11px] -top-[11px] h-[22px] w-[22px] shadow-[0_0_0_10px_rgb(20_168_154/0.22)]"
                      : "-left-2 -top-2 h-4 w-4",
                  )}
                />
                <span
                  className={cn(
                    "absolute -top-3.5 whitespace-nowrap rounded-lg px-2 py-1 text-[0.71875rem] font-semibold shadow-[0_6px_16px_-8px_rgb(11_31_51/0.35)] sm:px-2.5 sm:text-[0.78125rem]",
                    p.left ? "right-3.5" : "left-3.5",
                    on ? "bg-ink text-white" : "bg-white text-ink",
                  )}
                >
                  {name}
                </span>
              </div>
            );
          })}
          <span className="absolute bottom-1.5 right-2 z-[3] rounded-md bg-white/85 px-2 py-0.5 text-[0.65625rem] font-medium text-warm-grey">
            Map data ©{" "}
            <a href="https://www.openstreetmap.org/copyright" className="text-accent underline">
              OpenStreetMap
            </a>{" "}
            contributors
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_16rem] flex-col gap-2.5">
        <p className="mb-1.5 leading-relaxed text-warm-grey">
          Commercial and residential cleaning across seven {site.metro} communities. Pick a city to
          find it on the map.
        </p>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-1">
          {site.serviceAreas.map((name) => {
            const on = city === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setCity(on ? null : name)}
                aria-pressed={on}
                className={cn(
                  "flex items-center justify-between gap-2.5 rounded-[0.875rem] border-[1.5px] px-4 py-3 text-left text-[0.9375rem] font-semibold transition-colors duration-200 hover:border-accent",
                  on ? "border-accent bg-[#e8f5f3]" : "border-[#dbe3e9] bg-white",
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon name="pin" className="h-4 w-4 text-accent" />
                  {name}
                </span>
                <Icon name="arrow" className="h-4 w-4 text-[#8597a8]" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "../Icons";

const clips = [
  {
    label: "Commercial",
    src: "/video/hero-commercial.mp4",
    poster: "/video/hero-commercial-poster.jpg",
    position: "50% 65%",
  },
  {
    label: "Residential",
    src: "/video/hero-residential.mp4",
    poster: "/video/hero-residential-poster.jpg",
    position: "60% 50%",
  },
] as const;

const CYCLE_MS = 9000;

/**
 * Two muted, looping background clips that crossfade every nine seconds.
 * Decorative (aria-hidden). The switcher picks a clip; the button pauses
 * everything (WCAG 2.2.2). With reduced motion nothing plays: the posters show.
 */
export function HeroVideo({ children }: { children: ReactNode }) {
  const [clip, setClip] = useState(0);
  const [paused, setPaused] = useState(false);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const play = () => {
    vids.current.forEach((v) => v?.play().catch(() => {}));
    stopTimer();
    timer.current = setInterval(() => setClip((c) => (c === 0 ? 1 : 0)), CYCLE_MS);
    setPaused(false);
  };

  const pause = () => {
    stopTimer();
    vids.current.forEach((v) => v?.pause());
    setPaused(true);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => (mq.matches ? pause() : play());
    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      stopTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (i: number) => {
    setClip(i);
    if (!paused) play();
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[50rem] flex-col overflow-hidden bg-brand text-white"
    >
      <div aria-hidden="true" className="absolute inset-0">
        {clips.map((c, i) => (
          <video
            key={c.src}
            ref={(el) => {
              vids.current[i] = el;
            }}
            src={c.src}
            poster={c.poster}
            muted
            loop
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out"
            style={{ objectPosition: c.position, opacity: clip === i ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_24_40/0.92)_0%,rgb(8_24_40/0.72)_42%,rgb(8_24_40/0.18)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(0deg,rgb(8_24_40/0.75),rgb(8_24_40/0))]" />
      </div>

      {/* The clear path starts here, fading in at the foot of the hero. */}
      <div
        aria-hidden="true"
        className="path-x absolute bottom-0 h-28 w-0.5 bg-[linear-gradient(180deg,rgb(95_220_203/0),#5fdccb)]"
      />

      <div className="relative z-[1] flex flex-1 flex-col justify-center px-(--spacing-gutter) pb-32 pt-[10.5rem] sm:pb-[9.375rem]">
        {children}
      <div className="mt-7 flex w-fit items-center gap-2 rounded-[0.875rem] border border-white/20 bg-[rgb(8_24_40/0.5)] p-1.5 backdrop-blur-md sm:absolute sm:bottom-[9.375rem] sm:right-(--spacing-gutter) sm:mt-0">
        {clips.map((c, i) => (
          <button
            key={c.label}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={clip === i}
            className={cn(
              "rounded-[0.625rem] px-3.5 py-2.5 text-[0.84375rem] font-semibold transition-colors duration-200",
              clip === i ? "bg-white text-ink" : "text-white hover:bg-white/10",
            )}
          >
            {c.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => (paused ? play() : pause())}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] border border-white/30 text-white hover:bg-white/10"
        >
          <Icon name={paused ? "play" : "pause"} strokeWidth={2.5} className="h-4 w-4" />
        </button>
      </div>
      </div>
    </section>
  );
}

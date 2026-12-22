"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Wraps the homepage sections in "the clear path": a pale teal line down the
 * left with a brighter line that fills as you scroll, ending in the sparkle
 * from the logo. With reduced motion the line is simply drawn in full.
 */
export function PathRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      if (mq.matches) return setProgress(1);
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / Math.max(1, r.height);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="path-x absolute inset-y-0 z-[1] w-0.5 bg-[#cfe6e2]" />
      <div
        aria-hidden="true"
        className="path-x absolute top-0 z-[1] w-0.5 origin-top bg-accent-bright"
        style={{ height: "100%", transform: `scaleY(${progress})` }}
      />
      {children}
      {/* The path ends in the sparkle from the logo. */}
      <div className="relative h-0">
        <span
          aria-hidden="true"
          className="absolute -top-11 z-[2] inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand shadow-[0_0_0_8px_#fff]"
          style={{ left: "calc(var(--spacing-gutter) + 12px - 22px)" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24">
            <path
              d="M12 1.5c.9 5.8 3.1 8 8.9 8.9-5.8.9-8 3.1-8.9 8.9-.9-5.8-3.1-8-8.9-8.9 5.8-.9 8-3.1 8.9-8.9z"
              fill="#5fdccb"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

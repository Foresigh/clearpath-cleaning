"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { AdminIcon } from "./AdminIcons";

/**
 * A muted, looping background clip. Decorative: hidden from assistive tech.
 * It does not autoplay for people who ask for reduced motion (they see the
 * poster), and it always has a pause control, since it moves for more than
 * five seconds (WCAG 2.2.2).
 */
export function AmbientVideo({
  src,
  poster,
  className,
  controlClassName,
}: {
  src: string;
  poster: string;
  className?: string;
  controlClassName?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true), () => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className={cn("photo-grade absolute inset-0 h-full w-full object-cover", className)}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className={cn(
          "absolute z-10 flex h-9 w-9 items-center justify-center border border-white/40 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50",
          controlClassName ?? "bottom-4 right-4",
        )}
      >
        <AdminIcon name={playing ? "pause" : "play"} className="h-4 w-4" />
      </button>
    </>
  );
}

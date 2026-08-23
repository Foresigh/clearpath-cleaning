"use client";

import { domAnimation, LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Loads only the DOM animation feature set instead of the whole Framer Motion
 * runtime. The site animates opacity and transform and nothing else, so the
 * layout/projection features are dead weight — this cuts a meaningful slice off
 * the JS every page ships.
 *
 * `strict` makes the full `motion.*` components throw, which is deliberate:
 * it stops anyone from importing the heavy path by accident later. Use `m.*`
 * from Motion.tsx instead.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

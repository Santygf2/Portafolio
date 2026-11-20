"use client";

import { domAnimation, LazyMotion } from "motion/react";

/**
 * Loads only the DOM animation features used by the site and lets components
 * use the smaller `m.*` primitives. `strict` makes accidental `motion.*`
 * usage fail during development.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

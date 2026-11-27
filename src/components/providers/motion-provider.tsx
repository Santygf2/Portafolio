"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

/**
 * Loads only the DOM animation features used by the site and lets components
 * use the smaller `m.*` primitives. `strict` makes accidental `motion.*`
 * usage fail during development.
 *
 * `reducedMotion="user"` makes motion honour `prefers-reduced-motion` on the
 * client. Components can therefore declare the same `initial`/`animate` props
 * on the server and the client, which keeps hydration consistent.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

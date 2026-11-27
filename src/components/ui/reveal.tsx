"use client";

import { m } from "motion/react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds; keep it short. */
  delay?: number;
};

/**
 * Fade + 14px rise, once per element. With reduced motion the `MotionConfig`
 * provider in the layout drops the transform, and `globals.css` keeps the
 * content visible. The props are identical on the server and the client so
 * hydration never mismatches.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={cn("reveal", className)}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

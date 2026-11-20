"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

const roles = ["fullstack", "backend", "apps"] as const;

export function RotatingRole() {
  const t = useTranslations("Hero");
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <>
      {/* Screen readers get the full list once, without repeated announcements. */}
      <p className="sr-only">
        {t("rolesLabel")}:{" "}
        {roles.map((role) => t(`roles.${role}`)).join(", ")}
      </p>

      <div
        aria-hidden="true"
        className="flex items-center gap-2 font-mono text-sm text-accent sm:text-base"
      >
        <span className="text-muted">/</span>
        <span className="relative block h-6 w-full overflow-hidden sm:w-[24rem]">
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={roles[index]}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="absolute inset-0 whitespace-nowrap"
            >
              {t(`roles.${roles[index]}`)}
            </m.span>
          </AnimatePresence>
        </span>
      </div>
    </>
  );
}

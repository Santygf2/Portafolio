"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { profile } from "@/data/profile";
import { sections, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const tMenu = useTranslations("Common.menu");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | "">("");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);

      // The section crossing the upper third of the viewport is the active one.
      // This still works for the last section, which may not reach the top.
      const marker = Math.min(window.innerHeight * 0.4, 360);
      let current: SectionId | "" = "";

      for (const id of sections) {
        const element = document.getElementById(id);

        if (!element) {
          continue;
        }

        const rect = element.getBoundingClientRect();

        if (rect.top <= marker && rect.bottom > marker) {
          current = id;
          break;
        }
      }

      setActive(current);
    };

    const initial = window.setTimeout(update, 0);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktopQuery.matches) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onDesktop);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-canvas/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "container-page flex items-center justify-between gap-4 transition-[height] duration-300",
          scrolled ? "h-14" : "h-16",
        )}
      >
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-control"
        >
          <span className="grid size-9 place-items-center rounded-control border border-line bg-surface font-display text-sm font-semibold tracking-tight transition-colors duration-200 hover:border-accent/40">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-medium text-fg sm:block">
            {profile.shortName}
          </span>
          <span className="sr-only"> — {t("home")}</span>
        </a>

        <nav aria-label={tMenu("label")} className="hidden items-center gap-1 lg:flex">
          {sections.map((id) => {
            const isActive = active === id;

            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors duration-200",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {t(id)}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-3 bottom-0 left-3 h-px origin-left bg-accent transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? tMenu("close") : tMenu("open")}
            className="grid size-9 place-items-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent/40 lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <Menu aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <m.div
            key="mobile-navigation"
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-line bg-canvas/95 shadow-soft backdrop-blur-xl lg:hidden"
          >
            <nav aria-label={tMenu("label")} className="container-page py-4">
              <ul className="flex flex-col">
                {sections.map((id) => {
                  const isActive = active === id;

                  return (
                    <li
                      key={id}
                      className="border-b border-line/60 last:border-0"
                    >
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex items-center gap-3 py-3 text-base transition-colors",
                          isActive ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full",
                            isActive ? "bg-accent" : "bg-transparent",
                          )}
                        />
                        {t(id)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

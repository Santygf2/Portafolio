"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

const options = [
  { value: "light", icon: Sun, labelKey: "light" },
  { value: "dark", icon: Moon, labelKey: "dark" },
  { value: "system", icon: Monitor, labelKey: "system" },
] as const;

export function ThemeToggle() {
  const t = useTranslations("Common.theme");
  const { theme, setTheme } = useTheme();
  // Hydration-safe "is the client mounted?" flag without setState in an effect.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // The server cannot know the stored theme, so dark is the stable default.
  const active = mounted ? theme : "dark";

  function select(value: "light" | "dark" | "system") {
    const root = document.documentElement;
    root.classList.add("theme-changing");
    setTheme(value);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove("theme-changing");
    }, 320);
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface/80 p-0.5 backdrop-blur"
    >
      {options.map(({ value, icon: Icon, labelKey }) => {
        const isActive = active === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => select(value)}
            aria-pressed={isActive}
            aria-label={t(labelKey)}
            title={t(labelKey)}
            className={cn(
              "grid size-7 place-items-center rounded-full transition-colors duration-200",
              isActive
                ? "bg-elevated text-fg shadow-sm"
                : "text-muted hover:text-fg",
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );
}

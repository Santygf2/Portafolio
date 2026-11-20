"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const t = useTranslations("Common.language");
  const locale = useLocale();
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  // Keep the section the visitor is reading when switching language.
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);

    syncHash();
    window.addEventListener("hashchange", syncHash);

    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <nav
      aria-label={t("label")}
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface/80 p-0.5 font-mono backdrop-blur"
    >
      {routing.locales.map((option) => {
        const isActive = option === locale;

        return (
          <Link
            key={option}
            href={`${pathname}${hash}`}
            locale={option}
            lang={option}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "grid h-7 min-w-8 place-items-center rounded-full px-1.5 text-[0.6875rem] tracking-[0.08em] transition-colors duration-200",
              isActive
                ? "bg-elevated text-fg shadow-sm"
                : "text-muted hover:text-fg",
            )}
          >
            {t(`short.${option}`)}
          </Link>
        );
      })}
    </nav>
  );
}

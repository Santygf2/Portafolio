import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import { useTranslations } from "next-intl";

import { profile } from "@/data/profile";

/**
 * Cache Components rejects `new Date()` during prerendering. `use cache`
 * opts the year into prerendering while keeping it automatic.
 */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

async function CurrentYear() {
  return <>{await getCurrentYear()}</>;
}

export function SiteFooter() {
  const t = useTranslations("Footer");
  const tCommon = useTranslations("Common");

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear /> {profile.name}. {t("rights")}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p>{t("builtWith")}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-fg transition-colors duration-200 hover:text-accent"
          >
            {tCommon("actions.backToTop")}
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

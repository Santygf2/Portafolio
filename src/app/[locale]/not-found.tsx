import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main
      id="main-content"
      className="container-page flex min-h-[70svh] flex-col items-start justify-center gap-4 py-24"
    >
      <p className="font-mono text-xs tracking-[0.22em] text-accent uppercase">
        404
      </p>
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <p className="max-w-md text-muted">{t("description")}</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t("backHome")}
      </Link>
    </main>
  );
}

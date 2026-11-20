"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

type CopyState = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations("Contact.direct");
  const [state, setState] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setState("idle");
    }, 2500);
  }

  const label =
    state === "copied"
      ? t("copied")
      : state === "error"
        ? t("copyError")
        : t("copyEmail");

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        magnetic={false}
        onClick={copyEmail}
      >
        {state === "copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
        {label}
      </Button>

      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? t("copied") : null}
        {state === "error" ? t("copyError") : null}
      </span>
    </>
  );
}

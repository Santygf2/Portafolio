"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { contactSchema } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "rateLimited";

const inputClasses =
  "mt-2 h-11 w-full rounded-control border border-line bg-canvas/40 px-3.5 text-sm text-fg transition-colors placeholder:text-muted focus:border-accent aria-invalid:border-red-500/70";

/**
 * Visible asterisk plus a screen-reader-only "required" hint, so the field is
 * not announced as required only through the `required` attribute.
 */
function RequiredMark({ label }: { label: string }) {
  return (
    <>
      <span aria-hidden="true" className="text-accent">
        *
      </span>
      <span className="sr-only"> {label}</span>
    </>
  );
}

export function ContactForm() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honeypot, setHoneypot] = useState("");

  const isSubmitting = status === "submitting";

  function clearError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleChange(field: FieldName) {
    clearError(field);

    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      let firstInvalid: FieldName | null = null;

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (
          (field === "name" || field === "email" || field === "message") &&
          !nextErrors[field]
        ) {
          nextErrors[field] = t(`form.validation.${issue.message}`);

          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      }

      setErrors(nextErrors);
      setStatus("idle");

      if (firstInvalid) {
        form
          .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
          ?.focus();
      }

      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          locale,
          website: honeypot,
        }),
      });

      if (response.status === 429) {
        setStatus("rateLimited");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        return;
      }

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (!result?.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setHoneypot("");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <h3 className="font-display text-xl font-semibold">
        {t("form.title")}
      </h3>

      <form
        onSubmit={onSubmit}
        noValidate
        aria-busy={isSubmitting}
        className="relative mt-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase"
            >
              {t("form.name")}{" "}
              <RequiredMark label={t("form.required")} />
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              placeholder={t("form.namePlaceholder")}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={() => handleChange("name")}
              className={inputClasses}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase"
            >
              {t("form.email")}{" "}
              <RequiredMark label={t("form.required")} />
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              placeholder={t("form.emailPlaceholder")}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              onChange={() => handleChange("email")}
              className={inputClasses}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-message"
              className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase"
            >
              {t("form.message")}{" "}
              <RequiredMark label={t("form.required")} />
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              maxLength={2000}
              placeholder={t("form.messagePlaceholder")}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              onChange={() => handleChange("message")}
              className={cn(inputClasses, "min-h-32 resize-y py-3")}
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="mt-1.5 text-xs text-red-700 dark:text-red-300"
              >
                {errors.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Honeypot: hidden from people, attractive to simple bots. */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">{t("form.honeypotLabel")}</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        {status === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start gap-2 rounded-control border border-teal/30 bg-teal/10 p-3 text-sm text-fg"
          >
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-teal"
            />
            {t("form.success")}
          </div>
        ) : null}

        {status === "error" || status === "rateLimited" ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-control border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            {status === "rateLimited"
              ? t("form.rateLimited")
              : t("form.error")}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2 aria-hidden="true" className="animate-spin" />
            ) : (
              <Send aria-hidden="true" />
            )}
            {isSubmitting ? t("form.sending") : t("form.submit")}
          </Button>

          <p className="text-xs text-muted">{t("privacy")}</p>
        </div>
      </form>
    </div>
  );
}

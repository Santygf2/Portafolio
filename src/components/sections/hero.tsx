import { ArrowRight, Mail, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/button";
import { RotatingRole } from "@/components/ui/rotating-role";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

function CodeKey({ children }: { children: React.ReactNode }) {
  return <span className="text-muted">{children}</span>;
}

function CodeString({ children }: { children: React.ReactNode }) {
  return <span className="text-fg">&quot;{children}&quot;</span>;
}

function CodePunct({ children }: { children: React.ReactNode }) {
  return <span className="text-muted">{children}</span>;
}

export function Hero() {
  const t = useTranslations("Hero");
  const tCommon = useTranslations("Common");
  const { terminal } = profile;

  const statusColor =
    profile.availability === "unavailable"
      ? "bg-muted ring-muted/10"
      : "bg-teal ring-teal/10";

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="hero-grid absolute inset-0" />
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
      </div>

      <div className="container-page flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="hero-enter" style={{ animationDelay: "0.02s" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.12em] uppercase backdrop-blur">
                <span
                  aria-hidden="true"
                  className={cn("size-2 rounded-full ring-4", statusColor)}
                />
                <span className="text-fg">
                  {t(`status.${profile.availability}`)}
                </span>
              </span>
            </div>

            <h1
              className="hero-enter mt-6 max-w-[10ch] text-display font-display font-semibold"
              style={{ animationDelay: "0.09s" }}
            >
              {profile.name}
            </h1>

            <div
              className="hero-enter mt-5"
              style={{ animationDelay: "0.16s" }}
            >
              <RotatingRole />
            </div>

            <p
              className="hero-enter mt-6 max-w-xl text-lg text-muted"
              style={{ animationDelay: "0.23s" }}
            >
              {t("intro")}
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.3s" }}
            >
              <ButtonLink href="#projects" size="lg">
                {tCommon("actions.projects")}
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                <Mail aria-hidden="true" />
                {tCommon("actions.contact")}
              </ButtonLink>
            </div>

            <p
              className="hero-enter mt-6 flex items-center gap-2 font-mono text-xs text-muted"
              style={{ animationDelay: "0.37s" }}
            >
              <MapPin aria-hidden="true" className="size-3.5" />
              {profile.location.city}, {profile.location.country}
            </p>
          </div>

          <div
            className="hero-enter lg:col-span-5"
            style={{ animationDelay: "0.28s" }}
          >
            <div className="relative mx-auto w-full max-w-md lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-accent/10 blur-2xl"
              />

              <div className="card-surface relative overflow-hidden rounded-card border border-line bg-surface">
                <div className="flex items-center gap-2 border-b border-line bg-elevated/60 px-4 py-3">
                  <span aria-hidden="true" className="size-2 rounded-full bg-line" />
                  <span aria-hidden="true" className="size-2 rounded-full bg-line" />
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-teal/60"
                  />
                  <span className="ml-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted">
                    {t("terminal.file")}
                  </span>
                </div>

                <div role="img" aria-label={t("terminal.label")}>
                  <pre
                    aria-hidden="true"
                    className="overflow-x-auto bg-canvas/50 px-5 py-5 font-mono text-[0.8125rem] leading-6 text-fg sm:text-sm"
                  >
                    <code>
                      <span className="text-accent">const</span> profile{" "}
                      <CodePunct>=</CodePunct> <CodePunct>{"{"}</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>name</CodeKey>
                      <CodePunct>:</CodePunct>{" "}
                      <CodeString>{profile.shortName}</CodeString>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>role</CodeKey>
                      <CodePunct>:</CodePunct>{" "}
                      <CodeString>{terminal.role}</CodeString>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>location</CodeKey>
                      <CodePunct>:</CodePunct>{" "}
                      <CodeString>{terminal.location}</CodeString>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>stack</CodeKey>
                      <CodePunct>: [</CodePunct>
                      {"\n"}
                      {terminal.stack.map((item, index) => (
                        <span key={item}>
                          {"    "}
                          <CodeString>{item}</CodeString>
                          {index < terminal.stack.length - 1 ? (
                            <CodePunct>,</CodePunct>
                          ) : null}
                          {"\n"}
                        </span>
                      ))}
                      {"  "}
                      <CodePunct>]</CodePunct>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>learning</CodeKey>
                      <CodePunct>: [</CodePunct>
                      {"\n"}
                      {terminal.learning.map((item, index) => (
                        <span key={item}>
                          {"    "}
                          <CodeString>{item}</CodeString>
                          {index < terminal.learning.length - 1 ? (
                            <CodePunct>,</CodePunct>
                          ) : null}
                          {"\n"}
                        </span>
                      ))}
                      {"  "}
                      <CodePunct>]</CodePunct>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      {"  "}
                      <CodeKey>openToWork</CodeKey>
                      <CodePunct>:</CodePunct>{" "}
                      <span
                        className={
                          terminal.openToWork ? "text-accent" : "text-muted"
                        }
                      >
                        {terminal.openToWork ? "true" : "false"}
                      </span>
                      <CodePunct>,</CodePunct>
                      {"\n"}
                      <CodePunct>{"}"}</CodePunct>
                      <CodePunct>;</CodePunct>
                      <span
                        aria-hidden="true"
                        className="cursor-blink ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-accent"
                      />
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hero-enter mt-14 hidden items-center gap-3 font-mono text-[0.6875rem] tracking-[0.2em] text-muted uppercase sm:flex"
          style={{ animationDelay: "0.44s" }}
        >
          <span
            aria-hidden="true"
            className="h-8 w-px bg-linear-to-b from-line to-transparent"
          />
          {t("scroll")}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { isTodo } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

type ProjectShowcaseProps = {
  project: Project;
};

export function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const t = useTranslations(`Projects.items.${project.id}`);
  const tProjects = useTranslations("Projects");
  const [activeId, setActiveId] = useState(project.versions[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const versions = project.versions;
  const active = versions.find((version) => version.id === activeId) ?? versions[0];

  if (!active) {
    return null;
  }

  const highlights = t.raw(`versions.${active.id}.highlights`) as string[];
  const panelId = `panel-${project.id}`;
  const isTabbed = versions.length > 1;

  const panelProps = isTabbed
    ? {
        role: "tabpanel" as const,
        id: panelId,
        "aria-labelledby": `tab-${project.id}-${active.id}`,
        tabIndex: 0,
      }
    : {};

  function select(index: number) {
    const version = versions[index];

    if (!version) {
      return;
    }

    setActiveId(version.id);
    tabRefs.current[index]?.focus();
  }

  function onTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select((index + 1) % versions.length);
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      select((index - 1 + versions.length) % versions.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      select(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      select(versions.length - 1);
    }
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-line p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            {project.featured ? (
              <Badge variant="accent">{tProjects("featured")}</Badge>
            ) : null}
            <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-muted">{t("tagline")}</p>
          </div>
          <p className="max-w-sm text-sm text-muted">{t("summary")}</p>
        </div>
      </div>

      {versions.length > 1 ? (
        <div className="border-b border-line px-4 py-3 sm:px-6">
          <div
            role="tablist"
            aria-label={tProjects("versionsLabel")}
            className="flex flex-wrap gap-1"
          >
            {versions.map((version, index) => {
              const selected = version.id === active.id;

              return (
                <button
                  key={version.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${project.id}-${version.id}`}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    "rounded-full px-3.5 py-2 font-mono text-xs transition-colors duration-200",
                    selected
                      ? "bg-elevated text-fg shadow-sm"
                      : "text-muted hover:bg-surface hover:text-fg",
                  )}
                >
                  {t(`versions.${version.id}.tab`)}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div {...panelProps}>
        <div
          key={active.id}
          className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-card border border-line bg-elevated">
                <Image
                  src={active.image}
                  alt={t(`versions.${active.id}.imageAlt`)}
                  width={1200}
                  height={800}
                  unoptimized={active.image.endsWith(".svg")}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              {active.image.endsWith(".svg") ? (
                <p className="mt-3 font-mono text-[0.625rem] leading-relaxed text-muted">
                  {tProjects("mockupNotice")}
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <p className="text-muted">
                {t(`versions.${active.id}.description`)}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase">
                    {tProjects("roleLabel")}
                  </p>
                  <p className="mt-1.5 text-sm text-fg">
                    {t(`versions.${active.id}.role`)}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase">
                    {tProjects("stackLabel")}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {active.stack.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.625rem] text-muted"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-teal"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase">
                  {tProjects("linksLabel")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <ProjectLink
                    label={tProjects("repo")}
                    href={active.repoUrl}
                    icon="code"
                    pendingLabel={tProjects("pendingLink")}
                  />
                  <ProjectLink
                    label={tProjects("demo")}
                    href={active.demoUrl}
                    icon="external"
                    pendingLabel={tProjects("pendingLink")}
                  />
                </div>
              </div>
            </div>
        </div>
      </div>
    </Card>
  );
}

type ProjectLinkProps = {
  label: string;
  href: string;
  icon: "code" | "external";
  pendingLabel: string;
};

function ProjectLink({
  label,
  href,
  icon,
  pendingLabel,
}: ProjectLinkProps) {
  const Icon = icon === "code" ? Code2 : ExternalLink;

  if (isTodo(href)) {
    return (
      <span className="inline-flex h-9 items-center gap-2 rounded-control border border-dashed border-line px-3 text-xs text-muted">
        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
        {label}: {pendingLabel}
      </span>
    );
  }

  return (
    <ButtonLink href={href} external size="sm" variant="secondary">
      <Icon aria-hidden="true" />
      {label}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
    </ButtonLink>
  );
}

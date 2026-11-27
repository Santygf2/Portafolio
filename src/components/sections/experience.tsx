import { Briefcase, GraduationCap } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import {
  timeline,
  type TimelineItem,
  type TimelinePeriod,
} from "@/data/experience";
import { TODO } from "@/lib/placeholders";

type DatedPeriod = Exclude<TimelinePeriod, typeof TODO>;

export function Experience() {
  const t = useTranslations("Experience");
  const format = useFormatter();

  const groups = [
    {
      id: "education" as const,
      icon: GraduationCap,
      items: timeline.filter((item) => item.kind === "education"),
    },
    {
      id: "work" as const,
      icon: Briefcase,
      items: timeline.filter((item) => item.kind === "work"),
    },
  ];

  function formatPeriod(period: DatedPeriod) {
    const options =
      period.precision === "day"
        ? ({ day: "2-digit", month: "short", year: "numeric" } as const)
        : ({ month: "short", year: "numeric" } as const);

    // Accept both "YYYY-MM-DD" and "YYYY-MM"; the second form assumes day 1.
    const toDate = (value: string) =>
      new Date(`${value.length === 7 ? `${value}-01` : value}T12:00:00`);

    const start = format.dateTime(toDate(period.start), options);
    const end = format.dateTime(toDate(period.end), options);

    return `${start} — ${end}`;
  }

  function Period({ period }: { period: TimelinePeriod }) {
    if (typeof period === "string") {
      return (
        <span className="rounded border border-dashed border-line px-1.5 py-0.5 font-mono text-[0.625rem] tracking-normal text-muted">
          {TODO}
        </span>
      );
    }

    return <span>{formatPeriod(period)}</span>;
  }

  function Organization({ item }: { item: TimelineItem }) {
    if (item.organization === TODO) {
      return (
        <span className="inline-flex flex-wrap items-center gap-1.5 text-muted">
          {t("companyLabel")}:
          <span className="rounded border border-dashed border-line px-1.5 py-0.5 font-mono text-[0.625rem]">
            {TODO}
          </span>
        </span>
      );
    }

    return <span className="text-muted">{item.organization}</span>;
  }

  return (
    <Section
      id="experience"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        {groups.map((group, groupIndex) => {
          const Icon = group.icon;

          return (
            <Reveal key={group.id} delay={groupIndex * 0.08}>
              <div>
                <div className="flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-4 text-accent" />
                  <h3
                    id={`experience-${group.id}`}
                    className="font-mono text-xs tracking-[0.16em] text-fg uppercase"
                  >
                    {t(`groups.${group.id}`)}
                  </h3>
                </div>

                <ol
                  aria-labelledby={`experience-${group.id}`}
                  className="mt-6"
                >
                  {group.items.map((item, index) => {
                    const tags = t.raw(`items.${item.id}.tags`) as string[];

                    return (
                      <li
                        key={item.id}
                        className="relative pb-8 pl-7 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 left-0 grid size-4 place-items-center rounded-full border border-line bg-canvas"
                        >
                          <span className="size-1.5 rounded-full bg-accent" />
                        </span>

                        {index < group.items.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="absolute top-6 left-[7px] h-[calc(100%-1.25rem)] w-px bg-line"
                          />
                        ) : null}

                        <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] text-muted uppercase">
                          <Period period={item.period} />
                        </div>

                        <h4 className="mt-2 font-display text-lg font-semibold">
                          {t(`items.${item.id}.role`)}
                        </h4>

                        <p className="mt-1 text-sm">
                          <Organization item={item} />
                        </p>

                        <p className="mt-3 text-sm text-muted">
                          {t(`items.${item.id}.description`)}
                        </p>

                        <ul
                          aria-label={t("tagsLabel")}
                          className="mt-4 flex flex-wrap gap-2"
                        >
                          {tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.08em] text-muted uppercase"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

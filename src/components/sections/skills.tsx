import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

export function Skills() {
  const t = useTranslations("Skills");
  const tCommon = useTranslations("Common");

  return (
    <Section
      id="skills"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const isLearning = group.id === "learning";

          return (
            <Reveal
              key={group.id}
              delay={index * 0.06}
              className={cn("h-full", isLearning && "sm:col-span-2")}
            >
              <Card className="h-full p-6">
                <div className="flex items-center justify-between gap-3">
                  {isLearning ? (
                    <h3>
                      <Badge variant="learning">{tCommon("learning")}</Badge>
                    </h3>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[0.625rem] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-mono text-xs tracking-[0.16em] text-fg uppercase">
                        {t(`groups.${group.id}`)}
                      </h3>
                    </div>
                  )}

                  <span className="font-mono text-[0.625rem] text-muted">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <ul
                  className={cn(
                    "mt-5 grid gap-2",
                    isLearning
                      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                      : "grid-cols-2",
                  )}
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-control border border-line/60 bg-canvas/40 px-3 py-2 transition-colors duration-200 hover:border-accent/30"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-md border border-line/70 bg-surface text-muted">
                        <TechIcon name={skill.icon} className="size-3.5" />
                      </span>
                      <span className="text-sm text-fg">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

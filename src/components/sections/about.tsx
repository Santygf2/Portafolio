import { useTranslations } from "next-intl";

import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

type ApproachItem = {
  title: string;
  description: string;
};

export function About() {
  const t = useTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];
  const approach = t.raw("approach.items") as ApproachItem[];

  const facts = [
    { label: t("facts.location"), value: t("facts.locationValue") },
    { label: t("facts.education"), value: t("facts.educationValue") },
    { label: t("facts.languages"), value: t("facts.languagesValue") },
    { label: t("facts.focus"), value: t("facts.focusValue") },
  ];

  return (
    <Section id="about" eyebrow={t("eyebrow")} title={t("title")}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "text-lg text-fg" : "text-muted"}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <Card className="p-6 sm:p-7">
            <dl className="space-y-4">
              {facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={
                    index < facts.length - 1
                      ? "border-b border-line/70 pb-4"
                      : undefined
                  }
                >
                  <dt className="font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>

      <div className="mt-16">
        <h3 className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          {t("approach.title")}
        </h3>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {approach.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="border-t border-line pt-5">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-3 font-display text-lg font-semibold">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

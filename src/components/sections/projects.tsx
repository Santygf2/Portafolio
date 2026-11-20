import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { Section } from "@/components/ui/section";
import { projects } from "@/data/projects";

const LazyProjectShowcase = dynamic(() =>
  import("@/components/projects/project-showcase").then(
    (mod) => mod.ProjectShowcase,
  ),
);

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <Section
      id="projects"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
    >
      <div className="space-y-8">
        {projects.map((project) => (
          <LazyProjectShowcase key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

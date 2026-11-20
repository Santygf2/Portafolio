import { TODO } from "@/lib/placeholders";

export type ProjectVersionId = string;

export type ProjectVersion = {
  id: ProjectVersionId;
  /** Technologies shown as pills. No database is listed: it was not specified. */
  stack: string[];
  /** [TODO] until a real URL exists. */
  repoUrl: string;
  /** [TODO] until a real URL exists. */
  demoUrl: string;
  /** Placeholder SVG mockup. Replace with a real screenshot in /public/projects. */
  image: string;
};

export type Project = {
  id: string;
  title: string;
  featured: boolean;
  versions: ProjectVersion[];
};

/**
 * Only projects with verified information belong here. The UI can add more
 * cards by appending to this array and adding the matching message keys.
 */
export const projects: Project[] = [
  {
    id: "cuidarte",
    title: "CuidArte",
    featured: true,
    versions: [
      {
        id: "node",
        stack: ["Node.js", "Express", "JavaScript", "HTML", "CSS"],
        repoUrl: TODO,
        demoUrl: TODO,
        image: "/projects/cuidarte-node.svg",
      },
      {
        id: "django",
        stack: ["Python", "Django", "JavaScript", "HTML", "CSS"],
        repoUrl: TODO,
        demoUrl: TODO,
        image: "/projects/cuidarte-django.svg",
      },
      {
        id: "flutter",
        stack: ["Flutter"],
        repoUrl: TODO,
        demoUrl: TODO,
        image: "/projects/cuidarte-flutter.svg",
      },
    ],
  },
];

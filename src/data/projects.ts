export type ProjectVersionId = string;

export type ProjectVersion = {
  id: ProjectVersionId;
  /** Technologies shown as pills. No database is listed: it was not specified. */
  stack: string[];
  /** Repository URL. Use `TODO` only when the link is genuinely unknown. */
  repoUrl: string;
  /** Live demo URL. Use `TODO` only when the link is genuinely unknown. */
  demoUrl: string;
  /** Screenshot or mockup served from /public/projects. */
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
        repoUrl: "https://github.com/Cuidartesk/CuidArte",
        demoUrl: "https://cuid-arte-rust.vercel.app/",
        image: "/projects/cuidarte-node.svg",
      },
      {
        id: "django",
        stack: ["Python", "Django", "JavaScript", "HTML", "CSS"],
        repoUrl: "https://github.com/Santygf2/CuidArte",
        demoUrl: "https://cuid-arte-gamma.vercel.app/",
        image: "/projects/cuidarte-django.svg",
      },
      {
        id: "flutter",
        stack: ["Flutter"],
        repoUrl: "https://github.com/Santygf2/CuidArte_Flutter",
        demoUrl: "https://cuidarte-flutter.vercel.app/",
        image: "/projects/cuidarte-flutter.svg",
      },
    ],
  },
];

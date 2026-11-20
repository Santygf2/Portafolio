export type SkillIcon =
  | "python"
  | "django"
  | "node"
  | "express"
  | "javascript"
  | "supabase"
  | "mysql"
  | "html"
  | "css"
  | "render"
  | "vercel"
  | "githubActions"
  | "github"
  | "typescript"
  | "react"
  | "nextjs"
  | "nestjs"
  | "docker";

export type Skill = {
  name: string;
  icon: SkillIcon;
  /** Only true for technologies the person is currently learning. */
  learning?: boolean;
};

export type SkillGroupId =
  | "backend"
  | "databases"
  | "frontend"
  | "deployment"
  | "learning";

export type SkillGroup = {
  id: SkillGroupId;
  skills: Skill[];
};

/**
 * Group titles are translated under the `Skills.groups` namespace.
 * There are no percentages on purpose: learning is shown as a badge only.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Django", icon: "django" },
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    id: "databases",
    skills: [
      { name: "Supabase", icon: "supabase" },
      { name: "MySQL", icon: "mysql" },
    ],
  },
  {
    id: "frontend",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    id: "deployment",
    skills: [
      { name: "Render", icon: "render" },
      { name: "Vercel", icon: "vercel" },
      { name: "GitHub Actions", icon: "githubActions" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    id: "learning",
    skills: [
      { name: "TypeScript", icon: "typescript", learning: true },
      { name: "React", icon: "react", learning: true },
      { name: "Next.js", icon: "nextjs", learning: true },
      { name: "NestJS", icon: "nestjs", learning: true },
      { name: "Docker", icon: "docker", learning: true },
    ],
  },
];

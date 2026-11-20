import type { IconType } from "react-icons";
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiExpress,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRender,
  SiSupabase,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import type { SkillIcon } from "@/data/skills";

const iconMap: Record<SkillIcon, IconType> = {
  python: SiPython,
  django: SiDjango,
  node: SiNodedotjs,
  express: SiExpress,
  javascript: SiJavascript,
  supabase: SiSupabase,
  mysql: SiMysql,
  html: SiHtml5,
  css: SiCss,
  render: SiRender,
  vercel: SiVercel,
  githubActions: SiGithubactions,
  github: SiGithub,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  nestjs: SiNestjs,
  docker: SiDocker,
};

type TechIconProps = {
  name: SkillIcon;
  className?: string;
};

/**
 * Brand icons are decorative: the skill name is always rendered next to them.
 */
export function TechIcon({ name, className }: TechIconProps) {
  const Icon = iconMap[name];

  return <Icon aria-hidden="true" className={className} />;
}

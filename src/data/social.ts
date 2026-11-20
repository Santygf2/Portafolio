import { profile } from "./profile";

export type SocialIcon = "github" | "gitlab" | "mail";

export type SocialLink = {
  id: "github" | "gitlab" | "email";
  href: string;
  icon: SocialIcon;
  external: boolean;
};

/**
 * Labels are translated under the `Social` namespace in messages/*.json.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "github",
    href: "https://github.com/Santygf2",
    icon: "github",
    external: true,
  },
  {
    id: "gitlab",
    href: "https://gitlab.com/santiagogf135",
    icon: "gitlab",
    external: true,
  },
  {
    id: "email",
    href: `mailto:${profile.email}`,
    icon: "mail",
    external: false,
  },
];

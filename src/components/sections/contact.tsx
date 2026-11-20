import dynamic from "next/dynamic";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { SiGithub, SiGitlab } from "react-icons/si";
import { useTranslations } from "next-intl";

import { Card } from "@/components/ui/card";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { socialLinks, type SocialLink } from "@/data/social";

const LazyContactForm = dynamic(() =>
  import("@/components/forms/contact-form").then((mod) => mod.ContactForm),
);

function SocialIcon({
  icon,
  className,
}: {
  icon: SocialLink["icon"];
  className?: string;
}) {
  if (icon === "github") {
    return <SiGithub aria-hidden="true" className={className} />;
  }

  if (icon === "gitlab") {
    return <SiGitlab aria-hidden="true" className={className} />;
  }

  return <Mail aria-hidden="true" className={className} />;
}

export function Contact() {
  const t = useTranslations("Contact");
  const tSocial = useTranslations("Social");
  const tCommon = useTranslations("Common");

  return (
    <Section
      id="contact"
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <Card className="p-6 sm:p-8 lg:col-span-7">
          <LazyContactForm />
        </Card>

        <Card className="p-6 sm:p-8 lg:col-span-5">
          <h3 className="font-display text-xl font-semibold">
            {t("direct.title")}
          </h3>

          <p className="mt-3 flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin aria-hidden="true" className="size-3.5" />
            {profile.location.city}, {profile.location.country}
          </p>

          <div className="mt-6 space-y-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center gap-3 rounded-control border border-line/70 bg-canvas/30 px-3 py-2.5 transition-colors duration-200 hover:border-accent/30 hover:bg-elevated"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line/70 bg-surface text-muted transition-colors group-hover:text-accent">
                  <SocialIcon icon={link.icon} className="size-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-fg">
                    {tSocial(link.id)}
                  </span>
                  <span className="block truncate font-mono text-[0.6875rem] text-muted">
                    {link.id === "email"
                      ? profile.email
                      : link.href.replace(/^https?:\/\//, "")}
                  </span>
                </span>

                {link.external ? (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted"
                  />
                ) : null}

                {link.external ? (
                  <span className="sr-only">
                    ({tCommon("externalLink")})
                  </span>
                ) : null}
              </a>
            ))}
          </div>

          <div className="mt-6">
            <CopyEmailButton email={profile.email} />
          </div>

          <div className="mt-8 flex items-start gap-2 border-t border-line pt-5 text-xs leading-relaxed text-muted">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-teal"
            />
            {t("privacy")}
          </div>
        </Card>
      </div>
    </Section>
  );
}

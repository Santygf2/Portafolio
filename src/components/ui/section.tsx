import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "border-t border-line/70 py-20 sm:py-28",
        className,
      )}
    >
      <div className="container-page">
        <header className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 id={`${id}-title`} className="text-3xl font-semibold">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-lg text-muted">{description}</p>
          ) : null}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

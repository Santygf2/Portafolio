import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "accent" | "learning" | "outline";

type BadgeProps = React.ComponentPropsWithoutRef<"span"> & {
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "border-line bg-surface text-muted",
  accent: "border-accent/25 bg-accent/10 text-accent",
  // Teal is decorative here; the label stays in `--fg` for AA contrast.
  learning: "border-teal/30 bg-teal/10 text-fg",
  outline: "border-line bg-transparent text-fg",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {variant === "learning" ? (
        <span
          aria-hidden="true"
          className="badge-dot size-1.5 shrink-0 rounded-full bg-teal"
        />
      ) : null}
      {children}
    </span>
  );
}

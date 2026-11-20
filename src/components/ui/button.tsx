"use client";

import { useRef } from "react";
import { useReducedMotion } from "motion/react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-on-accent shadow-soft hover:bg-accent/90 disabled:hover:bg-accent",
  secondary:
    "border border-line bg-surface text-fg hover:border-accent/40 hover:bg-elevated",
  ghost: "text-muted hover:bg-surface hover:text-fg",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out",
    "[&_svg]:size-4 [&_svg]:shrink-0",
    "disabled:pointer-events-none disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

/**
 * A very light magnetic pull (max 3px per axis). Disabled on touch devices and
 * when the user prefers reduced motion.
 */
function useMagnetic<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T | null>(null);
  const reduceMotion = useReducedMotion();

  function onPointerMove(event: React.PointerEvent<T>) {
    const node = ref.current;

    if (!enabled || reduceMotion || !node) {
      return;
    }

    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 6;

    node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  }

  function onPointerLeave() {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }

  return { ref, onPointerMove, onPointerLeave };
}

type ButtonProps = Omit<React.ComponentPropsWithoutRef<"button">, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  magnetic = true,
  className,
  children,
  ...props
}: ButtonProps) {
  const { ref, onPointerMove, onPointerLeave } =
    useMagnetic<HTMLButtonElement>(magnetic);

  return (
    <button
      ref={ref}
      className={cn(
        "will-change-transform motion-reduce:transition-none",
        buttonClasses({ variant, size, className }),
      )}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...props}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  external?: boolean;
  locale?: "es" | "en";
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function ButtonLink({
  href,
  external = false,
  locale,
  variant = "primary",
  size = "md",
  magnetic = true,
  className,
  children,
  onClick,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  const { ref, onPointerMove, onPointerLeave } =
    useMagnetic<HTMLAnchorElement>(magnetic);

  const classes = cn(
    "will-change-transform motion-reduce:transition-none",
    buttonClasses({ variant, size, className }),
  );

  const sharedProps = {
    ref,
    className: classes,
    onPointerMove,
    onPointerLeave,
    onClick,
    "aria-label": ariaLabel,
  };

  // Same-page anchors and external/mail links stay as native anchors.
  if (external || /^(#|https?:\/\/|mailto:)/.test(href)) {
    const opensNewTab = /^https?:\/\//.test(href);

    return (
      <a
        {...sharedProps}
        href={href}
        {...(opensNewTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...sharedProps} href={href} locale={locale}>
      {children}
    </Link>
  );
}

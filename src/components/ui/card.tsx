"use client";

import { useRef } from "react";

import { cn } from "@/lib/utils";

type CardProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Cursor-following glow on pointer-fine devices. */
  spotlight?: boolean;
};

export function Card({
  spotlight = true,
  className,
  children,
  ...props
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const node = ref.current;

    if (!spotlight || !node) {
      return;
    }

    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      className={cn(
        "card-surface group relative overflow-hidden rounded-card border border-line bg-surface",
        "transition-colors duration-300",
        className,
      )}
      onPointerMove={onPointerMove}
      {...props}
    >
      {spotlight ? <span aria-hidden="true" className="card-spotlight" /> : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

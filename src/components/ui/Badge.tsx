import { ReactNode } from "react";

export function Badge({
  children,
  tone = "accent",
}: {
  children: ReactNode;
  tone?: "accent" | "muted" | "danger";
}) {
  const toneClasses = {
    accent: "bg-accent text-accent-foreground",
    muted: "bg-surface-alt text-muted-foreground border border-border-subtle",
    danger: "bg-surface-alt text-accent border border-accent/40",
  }[tone];

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${toneClasses}`}
    >
      {children}
    </span>
  );
}

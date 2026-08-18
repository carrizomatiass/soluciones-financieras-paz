import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
  alt?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  alt = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`px-4 py-16 sm:py-20 ${alt ? "bg-surface" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-3xl uppercase leading-none sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

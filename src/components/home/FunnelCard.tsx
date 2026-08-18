import Link from "next/link";
import { LucideIcon, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface FunnelCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  cta: string;
  enabled?: boolean;
  tone?: "accent" | "blue";
}

export function FunnelCard({
  href,
  icon: Icon,
  title,
  description,
  cta,
  enabled = true,
  tone = "accent",
}: FunnelCardProps) {
  const toneText = tone === "blue" ? "text-accent-blue" : "text-accent";
  const toneBorder = tone === "blue" ? "group-hover:border-accent-blue" : "group-hover:border-accent";

  return (
    <Link href={href} className="group block h-full">
      <Card className={`flex h-full flex-col gap-4 transition ${toneBorder}`}>
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-surface-alt ${toneText}`}>
            <Icon className="h-6 w-6" />
          </div>
          {!enabled && <Badge tone="muted">Próximamente</Badge>}
        </div>
        <h3 className="font-display text-2xl uppercase">{title}</h3>
        <p className="flex-1 text-muted-foreground">{description}</p>
        <span className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide ${toneText}`}>
          {cta}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </Card>
    </Link>
  );
}

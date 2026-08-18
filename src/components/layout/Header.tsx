import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const navItems = [
  { href: "/alquiler", label: "Alquilá" },
  { href: "/comprar", label: "Comprá" },
  { href: "/vender", label: "Vendé" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-display text-2xl uppercase tracking-wide">
          {siteConfig.brand.name}
        </Link>
        <nav className="hidden gap-6 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold uppercase tracking-wide text-muted-foreground transition hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

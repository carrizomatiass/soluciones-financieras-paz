import { AtSign, PlayCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * En producción, cada placeholder de acá se reemplaza por el embed oficial
 * de Instagram (instagram.com/embed.js) con la URL real de cada reel.
 */
export function SobreNosotros() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-muted-foreground">
          Somos un negocio familiar dedicado a que consigas tu moto sin vueltas de banco ni
          papeleo eterno. Ya ayudamos a decenas de repartidores y trabajadores a arrancar con
          su propia moto en {siteConfig.contacto.zonaCobertura}.
        </p>
        <a
          href={siteConfig.contacto.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
        >
          <AtSign className="h-5 w-5" />
          {siteConfig.contacto.instagram}
        </a>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex aspect-9/16 items-center justify-center rounded-lg border border-border-subtle bg-surface-alt text-muted-foreground"
          >
            <PlayCircle className="h-8 w-8" />
          </div>
        ))}
      </div>
    </div>
  );
}

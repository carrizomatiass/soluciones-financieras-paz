import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppCTA } from "@/components/whatsapp/WhatsAppCTA";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface px-4 py-10 text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-display text-xl uppercase tracking-wide text-foreground">
            {siteConfig.brand.name}
          </div>
          <div className="flex gap-6">
            <Link href="/alquiler" className="hover:text-accent">Alquilá</Link>
            <Link href="/comprar" className="hover:text-accent">Comprá</Link>
            <Link href="/vender" className="hover:text-accent">Vendé</Link>
            <a href={siteConfig.contacto.instagramUrl} className="hover:text-accent" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <WhatsAppCTA message={WHATSAPP_MESSAGES.footer} location="footer" className="hover:text-accent">
              WhatsApp
            </WhatsAppCTA>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {siteConfig.brand.razonSocial} · CUIT {siteConfig.brand.cuit} · {siteConfig.contacto.zonaCobertura}
          </p>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-accent">
              Política de privacidad
            </Link>
            <Link href="/terminos" className="hover:text-accent">
              Términos
            </Link>
          </div>
        </div>
        <p className="text-xs">
          Los planes de pago, precios y disponibilidad son informativos y están sujetos a
          confirmación. Al comprar en cuotas, la financiación puede requerir la firma de un
          pagaré como garantía de pago.
        </p>
      </div>
    </footer>
  );
}

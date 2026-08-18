import { Bike, ShoppingBag, HandCoins } from "lucide-react";
import { FunnelCard } from "@/components/home/FunnelCard";
import { LinkButton } from "@/components/ui/Button";
import { DangerStripe } from "@/components/ui/DangerStripe";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <section className="px-4 pt-20 pb-16 text-center sm:pt-28">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
            Motos 110cc en {siteConfig.contacto.zonaCobertura}
          </p>
          <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
            {siteConfig.brand.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Elegí cómo querés moverte: alquilá con opción a compra, comprá con
            financiación propia sin banco, o vendé tu moto usada.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <LinkButton href="/alquiler">Ver alquiler</LinkButton>
            <LinkButton href="/comprar" variant="secondary">
              Ver motos
            </LinkButton>
          </div>
        </div>
      </section>

      <DangerStripe />

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
          <FunnelCard
            href="/alquiler"
            icon={Bike}
            title="Alquilá"
            description="Pagás una cuota semanal y a los 10 meses la moto es tuya. Sin seguro, sin trámites, sin inversión inicial."
            cta="Aplicar ahora"
            enabled={siteConfig.funnels.alquiler.enabled}
          />
          <FunnelCard
            href="/comprar"
            icon={ShoppingBag}
            title="Comprá"
            description="Financiación propia sin banco: elegí tu moto 0km o usada y pagá en cuotas fijas."
            cta="Ver catálogo"
            enabled={siteConfig.funnels.comprar.enabled}
            tone="blue"
          />
          <FunnelCard
            href="/vender"
            icon={HandCoins}
            title="Vendé"
            description="Cotizamos tu moto usada en minutos y te hacemos una oferta directa."
            cta="Cotizar mi moto"
            enabled={siteConfig.funnels.vender.enabled}
          />
        </div>
      </section>
    </>
  );
}

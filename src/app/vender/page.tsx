import type { Metadata } from "next";
import { CircleOff } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { DangerStripe } from "@/components/ui/DangerStripe";
import { Card } from "@/components/ui/Card";
import { CotizadorVender } from "@/components/vender/CotizadorVender";
import { WhatsAppCTA } from "@/components/whatsapp/WhatsAppCTA";
import { siteConfig } from "@/lib/site-config";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Vendé tu moto usada",
  description: "Cotizá tu moto usada y recibí una oferta directa, sin intermediarios.",
};

export default function VenderPage() {
  const habilitado = siteConfig.funnels.vender.enabled;

  return (
    <>
      <section className="px-4 pt-16 pb-14 text-center sm:pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Vendé</p>
          <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
            Cotizá tu moto usada
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Contanos marca, modelo, año, kilómetros y estado. Te respondemos con una propuesta
            directa, sin intermediarios.
          </p>
        </div>
      </section>

      <DangerStripe />

      <Section eyebrow="Cotizador" title="Contanos sobre tu moto" alt>
        {habilitado ? (
          <CotizadorVender />
        ) : (
          <Card className="mx-auto max-w-xl text-center">
            <CircleOff className="mx-auto h-12 w-12 text-accent" />
            <h3 className="mt-4 font-display text-2xl uppercase">
              Por el momento no estamos comprando motos usadas
            </h3>
            <p className="mt-2 text-muted-foreground">
              Este funnel está pausado temporalmente. Dejanos tu consulta por WhatsApp y te
              avisamos apenas volvamos a comprar.
            </p>
            <WhatsAppCTA
              message={WHATSAPP_MESSAGES.vender}
              location="vender_disabled"
              className="mt-6 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-accent-foreground transition hover:brightness-110"
            >
              Consultar por WhatsApp
            </WhatsAppCTA>
          </Card>
        )}
      </Section>
    </>
  );
}

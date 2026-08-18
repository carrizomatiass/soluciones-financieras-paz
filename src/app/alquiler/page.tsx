import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { DangerStripe } from "@/components/ui/DangerStripe";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { WhatsAppCTA } from "@/components/whatsapp/WhatsAppCTA";
import { ComoFunciona } from "@/components/alquiler/ComoFunciona";
import { OpcionCompra } from "@/components/alquiler/OpcionCompra";
import { FlotaGrid } from "@/components/alquiler/FlotaGrid";
import { Beneficios } from "@/components/alquiler/Beneficios";
import { Requisitos } from "@/components/alquiler/Requisitos";
import { SobreNosotros } from "@/components/alquiler/SobreNosotros";
import { WizardAlquiler } from "@/components/alquiler/WizardAlquiler";
import { faqAlquiler } from "@/lib/data/faq-alquiler";
import { siteConfig } from "@/lib/site-config";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Alquilá tu moto 110cc con opción a compra",
  description:
    "Alquilá una moto 110cc pagando por semana, sin seguro, sin trámites y con opción a compra a los 10 meses.",
};

export default function AlquilerPage() {
  return (
    <>
      <section className="px-4 pt-16 pb-14 text-center sm:pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Alquilá</p>
          <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
            Tu moto, sin comprarla todavía
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Pagás una cuota semanal fija y a los 10 meses la moto pasa a ser tuya. Sin seguro,
            sin patente, sin inversión inicial.
          </p>
          <div className="mt-8">
            <LinkButton href="#formulario">Aplicar ahora</LinkButton>
          </div>
        </div>
      </section>

      <DangerStripe />

      <Section eyebrow="El proceso" title="Cómo funciona">
        <ComoFunciona />
      </Section>

      <OpcionCompra />

      <Section eyebrow="Flota" title="Motos disponibles ahora" alt>
        <FlotaGrid />
      </Section>

      <Section eyebrow="Ventajas" title="Por qué alquilar y no comprar">
        <Beneficios />
      </Section>

      <Section eyebrow="Antes de aplicar" title="Requisitos" alt>
        <Requisitos />
      </Section>

      <Section eyebrow="Nosotros" title={`Quién está detrás de ${siteConfig.brand.name}`}>
        <SobreNosotros />
      </Section>

      <DangerStripe />

      <Section id="formulario" eyebrow="Último paso" title="Solicitá tu moto" alt>
        <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface p-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            ¿Tenés dudas antes de completar el formulario? Escribinos directo.
          </p>
          <WhatsAppCTA
            message={WHATSAPP_MESSAGES.antesDeAplicar}
            location="pre_form"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-surface-alt px-4 py-2 text-sm font-semibold text-foreground transition hover:text-accent"
          >
            <MessageCircle className="h-4 w-4" />
            Consultar por WhatsApp
          </WhatsAppCTA>
        </div>
        <WizardAlquiler />
      </Section>

      <Section eyebrow="Dudas frecuentes" title="Preguntas sobre el alquiler">
        <FAQAccordion items={faqAlquiler} />
      </Section>
    </>
  );
}

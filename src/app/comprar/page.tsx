import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { DangerStripe } from "@/components/ui/DangerStripe";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ComoFuncionaComprar } from "@/components/comprar/ComoFuncionaComprar";
import { PlanesPago } from "@/components/comprar/PlanesPago";
import { QueTeLlevas } from "@/components/comprar/QueTeLlevas";
import { ComparacionPatentamiento } from "@/components/comprar/ComparacionPatentamiento";
import { CatalogoComprar } from "@/components/comprar/CatalogoComprar";
import { RequisitosPrevios } from "@/components/comprar/RequisitosPrevios";
import { faqComprar } from "@/lib/data/faq-comprar";

export const metadata: Metadata = {
  title: "Comprá tu moto con financiación propia, sin banco",
  description:
    "Elegí tu moto 0km o usada y pagala en cuotas fijas con financiación propia, sin banco ni tarjeta de crédito.",
};

export default function ComprarPage() {
  return (
    <>
      <section className="px-4 pt-16 pb-14 text-center sm:pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Comprá</p>
          <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
            Financiación propia, sin banco
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Elegí tu moto y pagala en cuotas fijas, directo con nosotros.
          </p>
          <div className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 text-center">
            <Stat value="2" label="Planes" />
            <Stat value="0" label="Bancos" />
            <Stat value="Fijas" label="Cuotas" />
          </div>
        </div>
      </section>

      <DangerStripe />

      <Section eyebrow="El proceso" title="Cómo funciona">
        <ComoFuncionaComprar />
      </Section>

      <Section eyebrow="Financiación" title="Planes de pago" alt>
        <PlanesPago />
      </Section>

      <Section eyebrow="Documentación" title="Qué te llevás">
        <QueTeLlevas />
      </Section>

      <Section eyebrow="0km vs usada" title="¿Cuál conviene?" alt>
        <ComparacionPatentamiento />
      </Section>

      <DangerStripe />

      <Section eyebrow="Catálogo" title="Elegí tu moto">
        <CatalogoComprar />
      </Section>

      <Section eyebrow="Antes de comprar" title="Requisitos previos" alt>
        <RequisitosPrevios />
      </Section>

      <Section eyebrow="Dudas frecuentes" title="Preguntas sobre la compra">
        <FAQAccordion items={faqComprar} />
        <p className="mt-6 text-sm text-muted-foreground">
          Al financiar en cuotas, la operación puede requerir la firma de un pagaré como
          garantía de pago de las cuotas restantes.
        </p>
      </Section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface py-4">
      <p className="font-display text-2xl text-accent">{value}</p>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}

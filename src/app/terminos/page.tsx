import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Términos y condiciones",
};

export default function TerminosPage() {
  return (
    <Section eyebrow="Legal" title="Términos y condiciones">
      <div className="max-w-2xl space-y-4 text-muted-foreground">
        <p>
          Los precios, cuotas y disponibilidad publicados en este sitio son informativos y
          están sujetos a confirmación por parte de {siteConfig.brand.razonSocial}.
        </p>
        <p>
          En las operaciones de compra y alquiler con financiación propia puede requerirse la
          firma de un pagaré como garantía de pago de las cuotas restantes, además de la
          documentación correspondiente (formulario 08, verificación policial).
        </p>
        <p>
          Completar un formulario de este sitio no implica la aprobación automática de la
          solicitud: cada caso se evalúa individualmente.
        </p>
        <p className="text-sm">
          Este texto es un placeholder de ejemplo — antes de publicar el sitio, reemplazalo por
          términos y condiciones revisados por un profesional.
        </p>
      </div>
    </Section>
  );
}

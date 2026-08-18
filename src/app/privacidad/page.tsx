import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
};

export default function PrivacidadPage() {
  return (
    <Section eyebrow="Legal" title="Política de privacidad">
      <div className="max-w-2xl space-y-4 text-muted-foreground">
        <p>
          {siteConfig.brand.razonSocial} recolecta los datos que completás en nuestros
          formularios (nombre, DNI, contacto, situación económica y laboral) exclusivamente
          para evaluar tu solicitud de alquiler, compra o venta de una moto.
        </p>
        <p>
          No compartimos tus datos personales con terceros salvo que sea necesario para
          gestionar la operación (por ejemplo, verificación de documentación) o por
          requerimiento legal.
        </p>
        <p>
          Podés solicitar la baja o corrección de tus datos en cualquier momento escribiéndonos
          a {siteConfig.contacto.email}.
        </p>
        <p className="text-sm">
          Este texto es un placeholder de ejemplo — antes de publicar el sitio, reemplazalo por
          una política de privacidad revisada por un profesional, acorde a la Ley 25.326 de
          Protección de Datos Personales.
        </p>
      </div>
    </Section>
  );
}

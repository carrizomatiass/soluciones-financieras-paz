import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const requisitos = [
  "Seña para reservar la moto elegida",
  "Anticipo según el plan de cuotas",
  "Cuotas fijas en pesos, sin actualización",
  "Edad mínima requerida, o garante si no la cumplís",
  "No hace falta banco ni tarjeta de crédito",
  `Entrega disponible en ${siteConfig.contacto.zonaCobertura}`,
];

export function RequisitosPrevios() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {requisitos.map((req) => (
        <li key={req} className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <span>{req}</span>
        </li>
      ))}
    </ul>
  );
}
